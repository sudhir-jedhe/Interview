# Flatten Thunk

### 54. Flatten Thunk

Unwraps nested callback-based asynchronous thunk functions sequentially until the final result is obtained.

```javascript
function flattenThunk(thunk) {
  return function (callback) {
    function wrapper(err, result) {
      if (err) {
        return callback(err);
      }
      if (typeof result === 'function') {
        result(wrapper);
      } else {
        callback(null, result);
      }
    }

    thunk(wrapper);
  };
}

```

---

