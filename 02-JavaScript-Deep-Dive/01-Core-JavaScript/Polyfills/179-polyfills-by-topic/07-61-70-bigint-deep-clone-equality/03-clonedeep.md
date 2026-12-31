# Clonedeep

**63. `\_.cloneDeep()**`

```javascript
function cloneDeep(data, map = new WeakMap()) {
  if (data === null || typeof data !== "object") return data;
  if (data instanceof Date) return new Date(data);
  if (data instanceof RegExp) return new RegExp(data.source, data.flags);
  if (map.has(data)) return map.get(data);
  const copy = Array.isArray(data)
    ? []
    : Object.create(Object.getPrototypeOf(data));
  map.set(data, copy);
  Reflect.ownKeys(data).forEach((k) => {
    copy[k] = cloneDeep(data[k], map);
  });
  return copy;
}
```

