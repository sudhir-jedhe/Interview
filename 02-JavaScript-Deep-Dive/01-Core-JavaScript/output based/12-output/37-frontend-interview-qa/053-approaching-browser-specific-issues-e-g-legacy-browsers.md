# Approaching browser-specific issues (e.g., legacy browsers / IE8)

### 3. Approaching browser-specific issues (e.g., legacy browsers / IE8)

1. **Assess Support Matrix & Business Impact:** Check analytics to confirm active traffic volume from the target browser before allocating engineering resources.
2. **Feature Detection over User-Agent Sniffing:** Use tools like `Modernizr` or CSS `@supports` rather than fragile `navigator.userAgent` string checks.
3. **Polyfills & Shims:**

* **HTML5 tags:** Use `html5shiv` so legacy engines recognize semantic elements (`<main>`, `<article>`).
* **CSS compatibility:** Use `Respond.js` for media query support, CSS3 PIE for borders/shadows, or fallback stylesheets served via conditional comments.

1. **Graceful Degradation:** Ensure content is readable and forms function, even if advanced animations, shadows, or multi-column layouts fall back to a single-column layout.

---

