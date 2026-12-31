# Array Prototype Map

**151. `Array.prototype.map()**`

```javascript
Array.prototype.myMap = function (cb, thisArg) {
  if (typeof cb !== "function") throw new TypeError();
  const arr = Object(this),
    len = arr.length >>> 0,
    res = new Array(len);
  for (let i = 0; i < len; i++)
    if (i in arr) res[i] = cb.call(thisArg, arr[i], i, arr);
  return res;
};
```

