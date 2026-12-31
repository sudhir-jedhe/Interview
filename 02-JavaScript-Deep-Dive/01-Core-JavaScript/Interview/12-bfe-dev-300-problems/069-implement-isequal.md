# Implement _.isEqual()

### 69. Implement `_.isEqual()`

Performs a deep comparison between two values to determine if they are equivalent.

```javascript
function isEqual(a, b, map = new Map()) {
  if (Object.is(a, b)) return true;

  if (typeof a !== 'object' || a === null || typeof b !== 'object' || b === null) {
    return false;
  }

  if (a.constructor !== b.constructor) return false;

  if (a instanceof Date) return a.getTime() === b.getTime();
  if (a instanceof RegExp) return a.toString() === b.toString();

  // Circular reference handling
  if (map.has(a) && map.get(a) === b) return true;
  map.set(a, b);

  const keysA = Reflect.ownKeys(a);
  const keysB = Reflect.ownKeys(b);

  if (keysA.length !== keysB.length) return false;

  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key) || !isEqual(a[key], b[key], map)) {
      return false;
    }
  }

  return true;
}

```

---

