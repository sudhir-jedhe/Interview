# GreatFrontEnd 283 Quiz Questions — Batch 15 (Questions 281–283)

This final file covers quiz questions **281 to 283** with detailed explanations, comparisons, and code examples.

## 281. Explain what a single page app is and how to make one SEO-friendly

**Meta:** JavaScript, HTML · Hard

### Answer & Detail

A **Single-Page Application (SPA)** loads a single HTML shell initially and dynamically updates the page content via JavaScript (using the History API and `fetch`) as the user navigates—providing smooth, app-like transitions without full page reloads.

**Why SPAs can hurt SEO:** The initial HTML response is often an almost-empty `<div id="root"></div>`, forcing search engine crawlers to execute JavaScript before seeing content or metadata.

**How to make an SPA SEO-friendly:**

1. **Server-Side Rendering (SSR) / Static Site Generation (SSG):** Use frameworks like **Next.js**, **Remix**, or **Astro** to send complete HTML directly from the server.
2. **Dynamic Metadata:** Set unique `<title>`, `<meta name="description">`, canonical URLs, and Open Graph tags per route.
3. **Clean URLs & Sitemaps:** Use the History API (avoid `#hash` URLs), return proper HTTP status codes (`404`, `301`), and provide a `sitemap.xml` and `robots.txt`.
4. **Performance (Core Web Vitals):** Optimize LCP, INP, and CLS with code splitting, image optimization, and caching.
5. **Semantic HTML & Structured Data:** Use proper headings (`<h1>`–`<h6>`), `<nav>`, `<main>`, `<article>`, and JSON-LD schema markup.

## 282. Explain why the following doesn't work as an IIFE: `function foo(){}();`. What needs to be changed to properly make it an IIFE?

**Meta:** JavaScript · Hard

### Answer & Detail

When the JavaScript parser sees a statement starting with the `function` keyword, it parses it as a **function declaration**, not a **function expression**.

Function declarations **cannot be immediately invoked** with trailing `()`. The parser reads:
1. `function foo() {}` as a complete function declaration.
2. `()` as a separate, empty grouping operator—which throws a **`SyntaxError: Unexpected token ')'`**.

**How to fix it:** Convert it into a **function expression** by wrapping it in parentheses (or prefixing with a unary operator like `!` or `void`):

### Example

```javascript
// Standard IIFE (preferred)
(function foo() {
  console.log('Runs immediately!');
})();

// Alternative valid grouping
(function foo() {
  console.log('Also works!');
}());

// Arrow function IIFE
(() => {
  console.log('Modern IIFE!');
})();
```

## 283. When would you use `document.write()`?

**Meta:** Web APIs, JavaScript, HTML · Hard

### Answer & Detail

In modern web development, you should **almost never** use `document.write()`.

**Why it is discouraged:**
* **Blocks HTML parsing** and slows down page rendering.
* Calling it **after** the document has finished loading (`DOMContentLoaded` / `load`) **wipes out and overwrites the entire page**.
* Fails on XHTML documents and is blocked/intervened against by modern browsers on slow connections (e.g., Chrome intervenes on parser-blocking `document.write()` scripts).
* Increases **XSS risk** when used with dynamic input.

**Better alternatives:** Use `document.createElement()`, `appendChild()` / `append()`, `textContent`, or a UI framework like React.
