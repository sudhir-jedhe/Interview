# Implement Object.hasOwn()

### 218. Implement `Object.hasOwn()`

Convenient, safe alternative to `Object.prototype.hasOwnProperty.call(obj, prop)`.

```javascript
function myObjectHasOwn(obj, prop) {
  if (obj === null || obj === undefined) {
    throw new TypeError('Cannot convert undefined or null to object');
  }

  return Object.prototype.hasOwnProperty.call(Object(obj), prop);
}

```

---

