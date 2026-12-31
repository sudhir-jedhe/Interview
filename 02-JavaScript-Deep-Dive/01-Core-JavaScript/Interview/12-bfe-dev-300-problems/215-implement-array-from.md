# Implement Array.from()

### 215. Implement `Array.from()`

Creates a new, shallow-copied `Array` instance from an iterable or array-like object, with optional map function support.

```javascript
function myArrayFrom(arrayLike, mapFn, thisArg) {
  if (arrayLike === null || arrayLike === undefined) {
    throw new TypeError('Array.from requires an array-like or iterable object');
  }

  const hasMapFn = typeof mapFn === 'function';
  if (mapFn !== undefined && !hasMapFn) {
    throw new TypeError('Array.from: when provided, the second argument must be a function');
  }

  const result = [];

  // Handle iterable protocol (Set, Map, Generator, String, etc.)
  if (typeof arrayLike[Symbol.iterator] === 'function') {
    let index = 0;
    for (const item of arrayLike) {
      const val = hasMapFn ? mapFn.call(thisArg, item, index) : item;
      result.push(val);
      index++;
    }
    return result;
  }

  // Handle array-like objects with length property
  const len = arrayLike.length >>> 0;
  for (let i = 0; i < len; i++) {
    const item = arrayLike[i];
    const val = hasMapFn ? mapFn.call(thisArg, item, i) : item;
    result.push(val);
  }

  return result;
}

```

---

