# Approach 1 – Using a switch statement

### **Approach 1 – Using a switch statement**

```javascript
function collectionSize(collection) {
  switch (true) {
    case Array.isArray(collection):
      return collection.length;

    case collection instanceof Set:
    case collection instanceof Map:
      return collection.size;

    default:
      throw new TypeError("Unsupported collection type");
  }
}
```

Useful when more collection types are added later.

