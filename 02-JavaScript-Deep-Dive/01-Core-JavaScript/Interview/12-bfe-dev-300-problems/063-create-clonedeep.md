# Create _.cloneDeep()

### 63. Create `_.cloneDeep()`

Deep clones values including primitive wrappers, dates, regexes, arrays, objects, symbols, and handles circular references.

```javascript
function cloneDeep(data, map = new WeakMap()) {
  if (data === null || typeof data !== 'object') {
    return data;
  }

  if (data instanceof Date) return new Date(data.getTime());
  if (data instanceof RegExp) return new RegExp(data.source, data.flags);

  if (map.has(data)) {
    return map.get(data);
  }

  const result = Array.isArray(data) ? [] : Object.create(Object.getPrototypeOf(data));
  map.set(data, result);

  for (const key of Reflect.ownKeys(data)) {
    result[key] = cloneDeep(data[key], map);
  }

  return result;
}

```

---

