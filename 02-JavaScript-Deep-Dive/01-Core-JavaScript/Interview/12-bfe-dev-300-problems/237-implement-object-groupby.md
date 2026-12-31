# Implement Object.groupBy()

### 237. Implement `Object.groupBy()`

Groups elements of an iterable according to string/symbol keys returned by a callback function, returning a null-prototype object.

```javascript
Object.myGroupBy = function (items, callback) {
  if (items === null || items === undefined) {
    throw new TypeError('Object.groupBy requires an iterable object');
  }

  const result = Object.create(null);
  let index = 0;

  for (const item of items) {
    const key = callback(item, index++);
    const propKey = typeof key === 'symbol' ? key : String(key);

    if (!result[propKey]) {
      result[propKey] = [];
    }
    result[propKey].push(item);
  }

  return result;
};

```

---

