# Classnames

**125. `classNames()**`

```javascript
function classNames(...args) {
  const list = [];
  for (const a of args) {
    if (!a) continue;
    if (typeof a === "string" || typeof a === "number") list.push(a);
    else if (Array.isArray(a)) {
      const inner = classNames(...a);
      if (inner) list.push(inner);
    } else if (typeof a === "object") {
      Object.entries(a).forEach(([k, v]) => {
        if (v) list.push(k);
      });
    }
  }
  return list.join(" ");
}
```

