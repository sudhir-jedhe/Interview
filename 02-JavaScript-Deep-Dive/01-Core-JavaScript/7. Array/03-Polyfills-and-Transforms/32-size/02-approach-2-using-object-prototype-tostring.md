# Approach 2 – Using Object.prototype.toString()

### **Approach 2 – Using Object.prototype.toString()**

```javascript
function collectionSize(collection) {
  const type = Object.prototype.toString.call(collection);

  switch (type) {
    case "[object Array]":
      return collection.length;

    case "[object Set]":
    case "[object Map]":
      return collection.size;

    default:
      throw new TypeError("Unsupported collection type");
  }
}
```

This can recognize some collections across JavaScript realms, unlike ordinary `instanceof`.

However, `Object.prototype.toString()` can be influenced by `Symbol.toStringTag`, so it is not a foolproof type check for untrusted objects.

