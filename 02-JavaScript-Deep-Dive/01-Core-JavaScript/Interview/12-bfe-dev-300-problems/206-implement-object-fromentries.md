# Implement Object.fromEntries()

### 206. Implement `Object.fromEntries()`

Transforms a list of key-value pairs (iterable or array) into an object.

```javascript
function myObjectFromEntries(iterable) {
  if (iterable === null || iterable === undefined) {
    throw new TypeError('Object.fromEntries requires an iterable object');
  }

  const result = {};

  for (const entry of iterable) {
    if (entry === null || typeof entry !== 'object') {
      throw new TypeError(`Iterator value ${entry} is not an entry object`);
    }
    const [key, value] = entry;
    result[key] = value;
  }

  return result;
}

```

---

