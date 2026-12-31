# Implement a JSON Key Normalizer (CamelCase to Snake_case Converter)

### 286. Implement a JSON Key Normalizer (CamelCase to Snake_case Converter)

Deeply converts all object keys from `camelCase` to `snake_case`.

```javascript
function camelToSnakeObject(data) {
  if (data === null || typeof data !== 'object') {
    return data;
  }

  if (Array.isArray(data)) {
    return data.map(camelToSnakeObject);
  }

  const result = {};
  for (const [key, value] of Object.entries(data)) {
    const snakeKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
    result[snakeKey] = camelToSnakeObject(value);
  }

  return result;
}

```

---

