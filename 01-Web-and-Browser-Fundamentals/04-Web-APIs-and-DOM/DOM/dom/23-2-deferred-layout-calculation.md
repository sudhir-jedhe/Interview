# 2. Deferred Layout Calculation

Browsers postpone layout work until it's absolutely necessary.

Example:

```javascript
div.style.width = "300px";
div.style.height = "100px";
```

The browser marks:

```text
Layout = Dirty
```

but doesn't calculate immediately.

Only when rendering is required does it run layout. [2](https://dev.to/austinwdigital/understanding-web-rendering-reflows-repaints-and-performance-optimization-32bp)[3](https://dev.to/satyaveer_jaligama/how-browsers-render-webpages-a-deep-dive-into-reflow-paint-and-repaint-m5n)

---

