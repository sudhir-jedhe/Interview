# Implement async sequence()

### 29. Implement `async sequence()`

Executes async functions in pipeline order, where output passes to next.

```javascript
function sequence(funcs) {
  return function (callback, initialData) {
    let index = 0;

    function next(err, data) {
      if (err || index === funcs.length) {
        return callback(err, data);
      }

      const fn = funcs[index++];
      try {
        fn(next, data);
      } catch (e) {
        callback(e, undefined);
      }
    }

    next(null, initialData);
  };
}

```

---

