# Implement Object.create() (myObjectCreate)

### 94. Implement `Object.create()` (`myObjectCreate`)

```javascript
function myObjectCreate(proto, propertiesObject) {
  if (typeof proto !== 'object' && typeof proto !== 'function') {
    throw new TypeError('Object prototype may only be an Object or null');
  }

  function F() {}
  F.prototype = proto;
  const obj = new F();

  if (proto === null) {
    Object.setPrototypeOf(obj, null);
  }

  if (propertiesObject !== undefined) {
    Object.defineProperties(obj, propertiesObject);
  }

  return obj;
}

```

---

