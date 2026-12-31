# Solution 2: Use WeakMap

### **Solution 2: Use WeakMap**

```javascript
const cache = new WeakMap();

function getCachedObject(obj) {
  if (cache.has(obj)) {
    return cache.get(obj);
  }

  const result = {
    processed: true
  };

  cache.set(obj, result);

  return result;
}
```

WeakMap uses object keys and does not keep those keys alive solely because they are in the map. It cannot be iterated or manually cleared.

