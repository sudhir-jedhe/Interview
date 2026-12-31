# Implement Object.values()

### 188. Implement `Object.values()`

Returns an array of a given object's own enumerable string-keyed property values.

```javascript
function myObjectValues(obj) {
  if (obj === null || obj === undefined) {
    throw new TypeError('Cannot convert undefined or null to object');
  }

  const o = Object(obj);
  const values = [];

  for (const key in o) {
    if (Object.prototype.hasOwnProperty.call(o, key)) {
      values.push(o[key]);
    }
  }

  return values;
}

```

---

