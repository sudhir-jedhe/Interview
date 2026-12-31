# Support Negative Array Indexing (Proxy)

### 88. Support Negative Array Indexing (Proxy)

Wraps an array in a Proxy so that `arr[-1]` accesses the last item, while supporting mutation and methods.

```javascript
function wrap(arr) {
  return new Proxy(arr, {
    get(target, prop, receiver) {
      if (typeof prop === 'string' && !isNaN(Number(prop))) {
        let index = Number(prop);
        if (index < 0) {
          index += target.length;
        }
        return target[index];
      }
      return Reflect.get(target, prop, receiver);
    },
    set(target, prop, value, receiver) {
      if (typeof prop === 'string' && !isNaN(Number(prop))) {
        let index = Number(prop);
        if (index < 0) {
          index += target.length;
          if (index < 0) {
            throw new RangeError('Invalid array index');
          }
        }
        target[index] = value;
        return true;
      }
      return Reflect.set(target, prop, value, receiver);
    }
  });
}

```

---

