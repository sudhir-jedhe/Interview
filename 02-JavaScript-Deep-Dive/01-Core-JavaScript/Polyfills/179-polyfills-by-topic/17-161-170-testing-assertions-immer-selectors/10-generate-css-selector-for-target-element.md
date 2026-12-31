# Generate CSS Selector for Target Element

**170. Generate CSS Selector for Target Element**

```javascript
function generateSelector(root, target) {
  if (target === root) return ":root";
  const path = [];
  let cur = target;
  while (cur && cur !== root) {
    const parent = cur.parentElement;
    const idx = Array.prototype.indexOf.call(parent.children, cur) + 1;
    path.unshift(`${cur.tagName.toLowerCase()}:nth-child(${idx})`);
    cur = parent;
  }
  return path.join(" > ");
}
```

---

