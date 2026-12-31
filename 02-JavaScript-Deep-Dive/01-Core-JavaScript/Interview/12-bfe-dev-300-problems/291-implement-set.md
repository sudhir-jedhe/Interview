# Implement _.set()

### 291. Implement `_.set()`

Sets the value at a nested path of an object. If a portion of the path does not exist, it creates objects or arrays as needed.

```javascript
function set(obj, path, value) {
  if (obj === null || typeof obj !== 'object') return obj;

  const keys = Array.isArray(path)
    ? path
    : path.replaceAll('[', '.').replaceAll(']', '').split('.').filter(Boolean);

  let curr = obj;

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const isLast = i === keys.length - 1;

    if (isLast) {
      curr[key] = value;
    } else {
      const nextKey = keys[i + 1];
      const nextIsArrayIndex = /^\d+$/.test(nextKey);

      if (!(key in curr) || curr[key] === null || typeof curr[key] !== 'object') {
        curr[key] = nextIsArrayIndex ? [] : {};
      }
      curr = curr[key];
    }
  }

  return obj;
}

```

---

