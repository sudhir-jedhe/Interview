# 1. Render Queue (Batching)

When JavaScript changes the DOM:

```javascript
div.style.width = "200px";
div.style.height = "100px";
div.style.margin = "10px";
```

The browser usually does **not** perform:

```text
Reflow
Reflow
Reflow
```

Instead it delays work and batches updates.

```text
DOM Changes
     ↓
Render Queue
     ↓
Single Layout Pass
```

This reduces expensive layout calculations. [1](https://bing.com/search?q=browser+optimize+reflow+repaint+virtual+DOM+diffing)[2](https://dev.to/austinwdigital/understanding-web-rendering-reflows-repaints-and-performance-optimization-32bp)

---

