# Set

**156. `\_.set()**`

```javascript
function set(obj, path, value) {
  const segs = Array.isArray(path)
    ? path
    : path
        .replace(/\[(\w+)\]/g, ".$1")
        .split(".")
        .filter(Boolean);
  let cur = obj;
  for (let i = 0; i < segs.length - 1; i++) {
    const key = segs[i];
    if (!(key in cur)) cur[key] = /^\d+$/.test(segs[i + 1]) ? [] : {};
    cur = cur[key];
  }
  cur[segs[segs.length - 1]] = value;
  return obj;
}
```

