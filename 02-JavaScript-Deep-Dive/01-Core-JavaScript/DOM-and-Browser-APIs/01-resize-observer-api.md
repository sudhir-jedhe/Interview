# `ResizeObserver` API — Complete Interview Guide

> React to **element** dimension changes (not just `window.resize`) — essential for responsive charts, split panes, virtual lists & container-aware widgets.

---

## 1. Basic Usage & Cleanup

```js
const observer = new ResizeObserver((entries) => {
  for (const entry of entries) {
    const { width, height } = entry.contentRect;
    console.log("Resized:", Math.round(width), "x", Math.round(height));
  }
});

const box = document.querySelector(".chart-container");
observer.observe(box);

// Always disconnect on unmount / teardown:
// observer.disconnect();
```

## 2. `ResizeObserver` vs `window.resize` vs CSS Container Queries

| Approach | Tracks | Use When |
| :--- | :--- | :--- |
| `window.resize` | Viewport only | Rarely — misses sidebar/drawer toggles! |
| `ResizeObserver` | Specific DOM element(s) | Canvas/SVG charts, JS layout math, virtualizers |
| CSS `@container` | Parent container width | Pure CSS layout/styling (zero JS!) |

## 3. Classic Pitfall: Loop Limit Exceeded
Modifying the observed element's own size synchronously inside the callback triggers another observation in the same frame → browser throws `"ResizeObserver loop completed with undelivered notifications"`. Defer size writes with `requestAnimationFrame()` or measure a wrapper and resize its child.

## 4. Self-Check Question
### Q1. Why can a sidebar collapsing break a chart that only listens to `window.resize`?
<details><summary>Show Answer</summary>

The browser viewport width never changed—only the chart container's width changed. `ResizeObserver` fires whenever the observed **element box** changes size.
</details>
