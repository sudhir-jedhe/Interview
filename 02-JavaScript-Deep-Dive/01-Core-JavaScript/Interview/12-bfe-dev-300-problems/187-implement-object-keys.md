# Implement Object.keys()

### 187. Implement `Object.keys()`

Returns an array of a given object's own enumerable string-keyed property names.

```javascript
function myObjectKeys(obj) {
  if (obj === null || obj === undefined) {
    throw new TypeError('Cannot convert undefined or null to object');
  }

  const o = Object(obj);
  const keys = [];

  for (const key in o) {
    if (Object.prototype.hasOwnProperty.call(o, key)) {
      keys.push(String(key));
    }
  }

  return keys;
}

```

---

