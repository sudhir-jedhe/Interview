# Array Prototype Reduce

**146. `Array.prototype.reduce()**`

```javascript
Array.prototype.myReduce = function (cb, initVal) {
  const arr = Object(this);
  const len = arr.length >>> 0;
  let idx = 0,
    acc;
  if (arguments.length >= 2) acc = initVal;
  else {
    while (idx < len && !(idx in arr)) idx++;
    if (idx >= len)
      throw new TypeError("Reduce of empty array with no initial value");
    acc = arr[idx++];
  }
  for (; idx < len; idx++) if (idx in arr) acc = cb(acc, arr[idx], idx, arr);
  return acc;
};
```

