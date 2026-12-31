# Find the Single Integer (XOR)

**162. Find the Single Integer (XOR)**

```javascript
function singleNumber(arr) {
  return arr.reduce((acc, n) => acc ^ n, 0);
}
```

