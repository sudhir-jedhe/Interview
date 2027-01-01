# React & Web Security Vulnerabilities — Senior Interview Checklist

## 1. Top Frontend Security Threats

| Vulnerability | How It Happens in React | Primary Defense |
| :--- | :--- | :--- |
| **XSS (Cross-Site Scripting)** | `dangerouslySetInnerHTML`, unsanitized `href="javascript:..."`, third-party widgets | Rely on React JSX escaping; sanitize rich HTML with **DOMPurify**; enforce strict **CSP** |
| **CSRF (Cross-Site Request Forgery)** | Browser auto-sends cookies on forged cross-origin POSTs | `SameSite=Lax/Strict`, CSRF token, verify `Origin` header |
| **Token Theft (JWT in `localStorage`)** | Any XSS script reads `localStorage.getItem("token")` | Store refresh token in **`HttpOnly; Secure; SameSite`** cookie |
| **Open Redirect** | `window.location = params.get("next")` without validation | Allowlist relative paths starting with `/` (reject `//evil.com`!) |
| **Broken Access Control (Client-only)** | Hiding admin button in UI without server check | **Always** enforce RBAC/ownership on the backend API |
| **Dependency Supply Chain** | Compromised npm package | Lockfile (`npm ci`), `npm audit`, pinned versions, Dependabot |

## 2. Safe Rich-HTML Rendering Example

```jsx
import DOMPurify from "dompurify";

function SafeBio({ html }) {
  const clean = DOMPurify.sanitize(html, { USE_PROFILES: { html: true } });
  return <div dangerouslySetInnerHTML={{ __html: clean }} />;
}
```

## 3. Interview Q&A

**Q1. Does React automatically prevent ALL XSS vulnerabilities?**

> **Answer:** No. React escapes JSX text content by default, but **does not** protect `dangerouslySetInnerHTML`, untrusted `href="javascript:..."` URLs, `eval()`, or server-injected raw `<script>` tags.
