# Implement Object.entries()

### 189. Implement `Object.entries()`

Returns an array of a given object's own enumerable string-keyed property `[key, value]` pairs.

```javascript
function myObjectEntries(obj) {
  if (obj === null || obj === undefined) {
    throw new TypeError('Cannot convert undefined or null to object');
  }

  const o = Object(obj);
  const entries = [];

  for (const key in o) {
    if (Object.prototype.hasOwnProperty.call(o, key)) {
      entries.push([String(key), o[key]]);
    }
  }

  return entries;
}

```

---

