# Question 55: What is the difference between script async, script defer, and type="module" 

### Question 55: What is the difference between script `async`, script `defer`, and `type="module"` in the browser?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** Classic `async` scripts download in parallel and execute immediately upon arrival (out of order); `defer` scripts download in parallel and execute in document order after HTML parsing completes; `type="module"` scripts behave like `defer` by default.
- **Detailed Explanation:**
- **Plain `<script>`:** Blocks HTML parsing during both fetch and execution.
- **`<script async>`:** Non-blocking fetch, executes immediately when ready (before or after `DOMContentLoaded`), order not guaranteed. Best for independent analytics scripts.
- **`<script defer>`:** Non-blocking fetch, runs in source order after HTML parsing finishes and right before `DOMContentLoaded`.
- **`<script type="module">`:** Deferred automatically (unless `async` is added), strict mode enabled, isolated module scope, supports `import`/`export`.

- **Example:**

```html
<script src="analytics.js" async></script>
<script src="vendor.js" defer></script>
<script src="app.js" type="module"></script>
```

- **Practical Choice:** Use `type="module"` or `defer` for application code that depends on the DOM and script ordering; reserve `async` for standalone third-party tags.

---

