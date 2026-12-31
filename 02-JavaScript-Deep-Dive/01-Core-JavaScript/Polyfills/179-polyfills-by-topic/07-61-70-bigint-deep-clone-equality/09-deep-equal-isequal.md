# Deep Equal Isequal

**69. Deep Equal `\_.isEqual()**`

```javascript
function isEqual(a, b, map = new WeakMap()) {
  if (Object.is(a, b)) return true;
  if (typeof a !== "object" || !a || typeof b !== "object" || !b) return false;
  if (a.constructor !== b.constructor) return false;
  if (a instanceof Date) return a.getTime() === b.getTime();
  if (a instanceof RegExp) return a.source === b.source && a.flags === b.flags;
  if (map.has(a) && map.get(a) === b) return true;
  map.set(a, b);
  const kA = Reflect.ownKeys(a),
    kB = Reflect.ownKeys(b);
  if (kA.length !== kB.length) return false;
  return kA.every((k) => kB.includes(k) && isEqual(a[k], b[k], map));
}
```

