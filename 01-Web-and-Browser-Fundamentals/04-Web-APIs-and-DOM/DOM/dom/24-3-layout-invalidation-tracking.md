# 3. Layout Invalidation Tracking

Browsers track which parts of the page changed.

Instead of:

```text
Recalculate Entire DOM Tree
```

they try:

```text
Recalculate Only Impacted Subtree
```

Example:

```javascript
sidebar.style.width = "400px";
```

Browser may only update:

```text
Sidebar
Children
Affected Neighbours
```

rather than the whole page. [1](https://bing.com/search?q=browser+optimize+reflow+repaint+virtual+DOM+diffing)[2](https://dev.to/austinwdigital/understanding-web-rendering-reflows-repaints-and-performance-optimization-32bp)

---

