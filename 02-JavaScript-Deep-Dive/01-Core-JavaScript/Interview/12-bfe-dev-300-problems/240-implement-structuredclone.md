# Implement structuredClone()

### 240. Implement `structuredClone()`

Deep clones structured objects with support for circular references, `Date`, `RegExp`, `Map`, `Set`, and typed arrays.

```javascript
function myStructuredClone(value, map = new WeakMap()) {
  if (value === null || typeof value !== 'object') {
    return value;
  }

  if (value instanceof Date) return new Date(value.getTime());
  if (value instanceof RegExp) return new RegExp(value.source, value.flags);

  if (value instanceof Map) {
    if (map.has(value)) return map.get(value);
    const clonedMap = new Map();
    map.set(value, clonedMap);

    for (const [k, v] of value.entries()) {
      clonedMap.set(myStructuredClone(k, map), myStructuredClone(v, map));
    }
    return clonedMap;
  }

  if (value instanceof Set) {
    if (map.has(value)) return map.get(value);
    const clonedSet = new Set();
    map.set(value, clonedSet);

    for (const item of value) {
      clonedSet.add(myStructuredClone(item, map));
    }
    return clonedSet;
  }

  if (map.has(value)) {
    return map.get(value);
  }

  const copy = Array.isArray(value) ? [] : Object.create(Object.getPrototypeOf(value));
  map.set(value, copy);

  for (const key of Reflect.ownKeys(value)) {
    copy[key] = myStructuredClone(value[key], map);
  }

  return copy;
}

```

