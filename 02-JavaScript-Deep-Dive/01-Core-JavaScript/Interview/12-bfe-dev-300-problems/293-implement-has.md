# Implement _.has()

### 293. Implement `_.has()`

Checks if a path is a direct property of an object (not inherited).

```javascript
function has(obj, path) {
  if (obj === null || obj === undefined) return false;

  const keys = Array.isArray(path)
    ? path
    : path.replaceAll('[', '.').replaceAll(']', '').split('.').filter(Boolean);

  let curr = obj;

  for (const key of keys) {
    if (curr === null || curr === undefined || !Object.prototype.hasOwnProperty.call(curr, key)) {
      return false;
    }
    curr = curr[key];
  }

  return true;
}

```

---

