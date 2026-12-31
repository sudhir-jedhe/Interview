# BigInt Addition with Sign

**76. BigInt Addition with Sign**

```javascript
function addWithSign(a, b) {
  const cmp = (x, y) =>
    x.length !== y.length ? (x.length > y.length ? 1 : -1) : x.localeCompare(y);
  const sA = a[0] === "-",
    sB = b[0] === "-";
  const uA = a.replace(/^[+-]/, ""),
    uB = b.replace(/^[+-]/, "");
  if (sA === sB) return (sA && add(uA, uB) !== "0" ? "-" : "") + add(uA, uB);
  if (cmp(uA, uB) >= 0) {
    const res = subtract(uA, uB);
    return (sA && res !== "0" ? "-" : "") + res;
  }
  const res = subtract(uB, uA);
  return (sB && res !== "0" ? "-" : "") + res;
}
```

