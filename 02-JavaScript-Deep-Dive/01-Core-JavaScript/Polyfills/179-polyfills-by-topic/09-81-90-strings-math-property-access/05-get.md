# Get

**85. `\_.get()**`

```javascript
function get(obj, path, defVal = undefined) {
  if (obj == null) return defVal;
  const segs = Array.isArray(path)
    ? path
    : path
        .replace(/\[(\w+)\]/g, ".$1")
        .split(".")
        .filter(Boolean);
  let cur = obj;
  for (const key of segs) {
    if (cur == null) return defVal;
    cur = cur[key];
  }
  return cur === undefined ? defVal : cur;
}
```

