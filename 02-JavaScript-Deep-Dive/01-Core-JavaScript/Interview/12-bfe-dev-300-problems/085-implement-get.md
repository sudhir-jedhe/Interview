# Implement _.get()

### 85. Implement `_.get()`

Safely retrieves the value at a nested path of an object.

```javascript
function get(source, path, defaultValue = undefined) {
  // Normalize string path 'a.b[0].c' -> ['a', 'b', '0', 'c']
  const segments = Array.isArray(path)
    ? path
    : path.replaceAll('[', '.').replaceAll(']', '').split('.').filter(Boolean);

  let current = source;

  for (const key of segments) {
    if (current === null || current === undefined) {
      return defaultValue;
    }
    current = current[key];
  }

  return current === undefined ? defaultValue : current;
}

```

---

