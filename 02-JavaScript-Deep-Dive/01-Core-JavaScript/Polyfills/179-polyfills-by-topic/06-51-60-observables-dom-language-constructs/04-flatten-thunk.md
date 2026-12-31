# Flatten Thunk

**54. Flatten Thunk**

```javascript
function flattenThunk(thunk) {
  return function (cb) {
    function wrapper(err, res) {
      if (err) return cb(err);
      if (typeof res === "function") res(wrapper);
      else cb(null, res);
    }
    thunk(wrapper);
  };
}
```

