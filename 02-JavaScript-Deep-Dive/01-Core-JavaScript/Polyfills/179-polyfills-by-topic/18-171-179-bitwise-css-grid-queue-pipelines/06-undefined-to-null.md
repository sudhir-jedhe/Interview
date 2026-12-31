# Undefined To Null

**176. `undefined` to `null**`

```javascript
function undefinedToNull(obj) {
  if (obj === undefined) return null;
  if (obj === null || typeof obj !== "object") return obj;
  for (const key of Object.keys(obj)) {
    obj[key] = undefinedToNull(obj[key]);
  }
  return obj;
}
```

