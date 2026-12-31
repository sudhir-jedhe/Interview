#!/usr/bin/env python3
"""
Zero-dependency offline W3Schools-style local viewer for this Markdown course repo.
Serves ALL 18,000+ .md files, images, PDFs, and code files over http://localhost:8080/
so every relative link (Start ->, Cheat Sheet, Index, Prev/Next, #anchors, <details>)
works reliably in Chrome, Safari, Firefox, and Edge — zero extensions or CDN needed!

Usage:
    python3 course_server.py
Then open: http://localhost:8080/
"""
import html
import http.server
import mimetypes
import os
import re
import socketserver
import sys
import urllib.parse

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080

CSS = """
:root { --bg: #0f172a; --panel: #1e293b; --text: #e2e8f0; --muted: #94a3b8; --accent: #38bdf8; --border: #334155; --code: #0b1120; }
@media (prefers-color-scheme: light) {
  :root { --bg: #ffffff; --panel: #f8fafc; --text: #0f172a; --muted: #475569; --accent: #0284c7; --border: #cbd5e1; --code: #f1f5f9; }
}
* { box-sizing: border-box; }
body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: var(--bg); color: var(--text); line-height: 1.65; }
.topbar { position: sticky; top: 0; z-index: 10; background: var(--panel); border-bottom: 1px solid var(--border); padding: 10px 24px; display: flex; gap: 14px; align-items: center; flex-wrap: wrap; }
.topbar a { color: var(--accent); text-decoration: none; font-weight: 600; font-size: 14px; }
.topbar .crumb { color: var(--muted); font-size: 13px; overflow-wrap: anywhere; }
main { max-width: 1040px; margin: 24px auto 80px; padding: 0 24px; }
h1, h2, h3, h4 { line-height: 1.3; margin-top: 1.5em; }
h1 { font-size: 2rem; border-bottom: 2px solid var(--border); padding-bottom: 8px; }
h2 { font-size: 1.45rem; border-bottom: 1px solid var(--border); padding-bottom: 4px; }
a { color: var(--accent); text-decoration: none; }
a:hover { text-decoration: underline; }
blockquote { margin: 16px 0; padding: 10px 16px; border-left: 4px solid var(--accent); background: var(--panel); border-radius: 0 8px 8px 0; }
pre { background: var(--code); border: 1px solid var(--border); border-radius: 8px; padding: 14px 16px; overflow-x: auto; font-size: 13.5px; }
code { background: var(--code); padding: 2px 5px; border-radius: 4px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.9em; }
pre code { background: none; padding: 0; }
table { width: 100%; border-collapse: collapse; margin: 18px 0; font-size: 14px; display: block; overflow-x: auto; }
th, td { border: 1px solid var(--border); padding: 8px 12px; text-align: left; vertical-align: top; }
th { background: var(--panel); font-weight: 600; }
details { background: var(--panel); border: 1px solid var(--border); border-radius: 8px; padding: 10px 14px; margin: 12px 0; }
summary { cursor: pointer; font-weight: 600; color: var(--accent); }
img { max-width: 100%; height: auto; border-radius: 8px; }
hr { border: none; border-top: 1px solid var(--border); margin: 24px 0; }
.dir-list { list-style: none; padding: 0; }
.dir-list li { padding: 6px 10px; border-bottom: 1px solid var(--border); }
.mermaid-note { font-family: ui-monospace, monospace; white-space: pre-wrap; }
"""


def slugify(text: str) -> str:
    s = re.sub(r"<[^>]+>", "", text)
    s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)
    s = s.replace("`", "").replace("*", "").strip().lower()
    s = re.sub(r"[^\w\s\-]", "", s)
    return re.sub(r"\s+", "-", s).strip("-")


def render_inline(text: str, rel_dir: str) -> str:
    # Protect inline code first
    codes = []
    def save_code(m):
        codes.append(f"<code>{html.escape(m.group(1))}</code>")
        return f"\x00CODE{len(codes)-1}\x00"
    text = re.sub(r"`([^`]+)`", save_code, text)

    # Preserve safe HTML tags (<details>, </details>, <summary>, </summary>, <br>, <b>, </b>, <em>, </em>)
    raw_tags = []
    def save_tag(m):
        raw_tags.append(m.group(0))
        return f"\x00TAG{len(raw_tags)-1}\x00"
    text = re.sub(r"</?(?:details|summary|br|b|strong|i|em|sup|sub|kbd)\b[^>]*>", save_tag, text, flags=re.I)

    # Escape remaining HTML
    text = html.escape(text, quote=False)
    text = text.replace("&amp;nbsp;", "&nbsp;").replace("&amp;lt;", "&lt;").replace("&amp;gt;", "&gt;")

    # Images and links
    def fmt_url(raw_u: str) -> str:
        u = html.unescape(raw_u.strip())
        if u.startswith("<") and u.endswith(">"):
            u = u[1:-1]
        if u.startswith(("http://", "https://", "mailto:", "data:", "#")):
            return html.escape(u, quote=True)
        # Resolve relative URL against current directory from ROOT
        if "#" in u:
            p, frag = u.split("#", 1)
            frag = "#" + frag
        else:
            p, frag = u, ""
        decoded_p = urllib.parse.unquote(p)
        joined = os.path.normpath(os.path.join(rel_dir, decoded_p)).replace(os.sep, "/")
        if joined == ".":
            joined = ""
        return "/" + urllib.parse.quote(joined, safe="/._~:-@") + frag

    def repl_img(m):
        alt, u = m.group(1), m.group(2)
        return f'<img alt="{alt}" src="{fmt_url(u)}">'
    def repl_link(m):
        lbl, u = m.group(1), m.group(2)
        return f'<a href="{fmt_url(u)}">{lbl}</a>'

    text = re.sub(r"!\[([^\]]*)\]\((<[^>]+>|(?:[^()]|\([^()]*\))+)\)", repl_img, text)
    text = re.sub(r"\[([^\]]*)\]\((<[^>]+>|(?:[^()]|\([^()]*\))+)\)", repl_link, text)

    # Bold & italic
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<em>\1</em>", text)

    # Restore saved tags and code spans
    for i, t in enumerate(raw_tags):
        text = text.replace(f"\x00TAG{i}\x00", t)
    for i, c in enumerate(codes):
        text = text.replace(f"\x00CODE{i}\x00", c)
    return text


def split_row(line: str):
    s = line.strip()
    if s.startswith("|"): s = s[1:]
    if s.endswith("|"): s = s[:-1]
    return [c.strip() for c in re.split(r"(?<!\\)\|", s)]


def md_to_html(md: str, rel_dir: str) -> str:
    lines = md.splitlines()
    out = []
    i = 0
    n = len(lines)
    in_ul = in_ol = False

    def close_lists():
        nonlocal in_ul, in_ol
        if in_ul: out.append("</ul>"); in_ul = False
        if in_ol: out.append("</ol>"); in_ol = False

    while i < n:
        ln = lines[i]
        st = ln.strip()

        # Fenced code block
        mf = re.match(r"^(```|~~~)\s*([\w+-]*)", st)
        if mf:
            close_lists()
            fence, lang = mf.group(1), mf.group(2)
            buf = []
            i += 1
            while i < n and not lines[i].strip().startswith(fence):
                buf.append(lines[i])
                i += 1
            i += 1
            code_txt = html.escape("\n".join(buf))
            if lang == "mermaid":
                out.append(f'<pre class="mermaid-note"><strong>Flowchart ({lang}):</strong>\n{code_txt}</pre>')
            else:
                out.append(f'<pre><code class="lang-{html.escape(lang)}">{code_txt}</code></pre>')
            continue

        if not st:
            close_lists()
            i += 1
            continue

        # Raw HTML block lines (<details>, </details>, <summary>)
        if re.match(r"^</?(?:details|summary)\b", st, re.I):
            close_lists()
            out.append(render_inline(ln, rel_dir))
            i += 1
            continue

        # HR
        if re.match(r"^([-*_])\1{2,}$", st):
            close_lists()
            out.append("<hr>")
            i += 1
            continue

        # Heading
        mh = re.match(r"^(#{1,6})\s+(.+)", st)
        if mh:
            close_lists()
            lvl = len(mh.group(1))
            raw_h = mh.group(2).strip()
            aid = slugify(raw_h)
            out.append(f'<h{lvl} id="{aid}">{render_inline(raw_h, rel_dir)}</h{lvl}>')
            i += 1
            continue

        # Table
        if "|" in st and i + 1 < n and re.match(r"^\|?[\s:\-]+\|[\s:\-|]+\|?$", lines[i + 1].strip()):
            close_lists()
            headers = split_row(lines[i])
            i += 2
            out.append("<table><thead><tr>" + "".join(f"<th>{render_inline(h, rel_dir)}</th>" for h in headers) + "</tr></thead><tbody>")
            while i < n and "|" in lines[i] and lines[i].strip():
                cells = split_row(lines[i])
                out.append("<tr>" + "".join(f"<td>{render_inline(c, rel_dir)}</td>" for c in cells) + "</tr>")
                i += 1
            out.append("</tbody></table>")
            continue

        # Blockquote
        if st.startswith(">"):
            close_lists()
            qbuf = []
            while i < n and lines[i].strip().startswith(">"):
                qbuf.append(re.sub(r"^>\s?", "", lines[i].strip()))
                i += 1
            out.append("<blockquote>" + "<br>".join(render_inline(q, rel_dir) for q in qbuf) + "</blockquote>")
            continue

        # Unordered list
        mu = re.match(r"^[-*+]\s+(.+)", st)
        if mu:
            if in_ol: out.append("</ol>"); in_ol = False
            if not in_ul: out.append("<ul>"); in_ul = True
            out.append(f"<li>{render_inline(mu.group(1), rel_dir)}</li>")
            i += 1
            continue

        # Ordered list
        mo = re.match(r"^\d+\.\s+(.+)", st)
        if mo:
            if in_ul: out.append("</ul>"); in_ul = False
            if not in_ol: out.append("<ol>"); in_ol = True
            out.append(f"<li>{render_inline(mo.group(1), rel_dir)}</li>")
            i += 1
            continue

        # Paragraph
        close_lists()
        pbuf = [ln.strip()]
        i += 1
        while i < n and lines[i].strip() and not re.match(r"^(#{1,6}\s|>|[-*+]\s|\d+\.\s|```|~~~|</?(?:details|summary)|\|)", lines[i].strip()):
            pbuf.append(lines[i].strip())
            i += 1
        out.append("<p>" + " ".join(render_inline(p, rel_dir) for p in pbuf) + "</p>")

    close_lists()
    return "\n".join(out)


def page(title: str, rel_path: str, body: str) -> bytes:
    doc = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title>
<style>{CSS}</style>
</head>
<body>
<div class="topbar">
  <a href="/">Home</a>
  <a href="/14-Interview-Preparation-and-Mastery/00-INTERVIEW-HUB.md">Interview Hub</a>
  <a href="/14-Interview-Preparation-and-Mastery/00-ALL-QUESTIONS-BY-TOPIC.md">All Questions</a>
  <a href="/14-Interview-Preparation-and-Mastery/00-SCENARIO-BASED-QUESTIONS.md">Scenarios</a>
  <span class="crumb">/{html.escape(rel_path)}</span>
</div>
<main>{body}</main>
</body>
</html>"""
    return doc.encode("utf-8")


class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        rel = urllib.parse.unquote(parsed.path).lstrip("/")
        if rel == "favicon.ico":
            self.send_response(204); self.end_headers(); return
        abs_p = os.path.normpath(os.path.join(ROOT, rel))
        if not abs_p.startswith(ROOT):
            self.send_error(403); return

        if os.path.isdir(abs_p):
            rm = os.path.join(abs_p, "README.md")
            if os.path.isfile(rm):
                abs_p = rm
                rel = os.path.relpath(rm, ROOT).replace(os.sep, "/")
            else:
                entries = sorted(e for e in os.listdir(abs_p) if e not in (".git", ".DS_Store", "node_modules"))
                items = []
                if rel:
                    parent = os.path.dirname(rel)
                    items.append(f'<li><a href="/{urllib.parse.quote(parent, safe="/")}">.. (Parent Folder)</a></li>')
                for e in entries:
                    ep = os.path.join(abs_p, e)
                    url = "/" + urllib.parse.quote(os.path.join(rel, e).replace(os.sep, "/"), safe="/._~:-@")
                    icon = "📁" if os.path.isdir(ep) else "📄"
                    items.append(f'<li>{icon} <a href="{url}">{html.escape(e)}</a></li>')
                body = f"<h1>/{html.escape(rel)}</h1><ul class=\"dir-list\">{''.join(items)}</ul>"
                data = page(rel or "Course Home", rel, body)
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
                return

        if not os.path.isfile(abs_p):
            self.send_error(404, f"Not found: {rel}")
            return

        if abs_p.lower().endswith((".md", ".mdx")):
            txt = open(abs_p, encoding="utf-8", errors="replace").read()
            rel_dir = os.path.dirname(rel)
            body = md_to_html(txt, rel_dir)
            data = page(os.path.basename(abs_p), rel, body)
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return

        # Serve static assets (images, PDFs, JS, CSS, etc.)
        ctype, _ = mimetypes.guess_type(abs_p)
        data = open(abs_p, "rb").read()
        self.send_response(200)
        self.send_header("Content-Type", ctype or "application/octet-stream")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, fmt, *args):
        pass


if __name__ == "__main__":
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("127.0.0.1", PORT), Handler) as httpd:
        print(f"Course viewer running at http://127.0.0.1:{PORT}/  (Ctrl+C to stop)")
        httpd.serve_forever()
