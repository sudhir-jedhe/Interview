# Implement Map.groupBy()

### 238. Implement `Map.groupBy()`

Groups elements of an iterable into a `Map` where keys can be arbitrary values (objects, primitives, functions).

```javascript
Map.myGroupBy = function (items, callback) {
  if (items === null || items === undefined) {
    throw new TypeError('Map.groupBy requires an iterable object');
  }

  const result = new Map();
  let index = 0;

  for (const item of items) {
    const key = callback(item, index++);

    if (!result.has(key)) {
      result.set(key, []);
    }
    result.get(key).push(item);
  }

  return result;
};

```

---

