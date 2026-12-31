# Implement _.unset()

### 292. Implement `_.unset()`

Removes the property at the specified path from an object and returns `true` if successful.

```javascript
function unset(obj, path) {
  if (obj === null || typeof obj !== 'object') return true;

  const keys = Array.isArray(path)
    ? path
    : path.replaceAll('[', '.').replaceAll(']', '').split('.').filter(Boolean);

  let curr = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (!(key in curr) || curr[key] === null || typeof curr[key] !== 'object') {
      return true; // Path does not exist
    }
    curr = curr[key];
  }

  const lastKey = keys[keys.length - 1];
  if (Array.isArray(curr)) {
    const index = Number(lastKey);
    if (!Number.isNaN(index) && index in curr) {
      curr.splice(index, 1);
      return true;
    }
  }

  return delete curr[lastKey];
}

```

---

