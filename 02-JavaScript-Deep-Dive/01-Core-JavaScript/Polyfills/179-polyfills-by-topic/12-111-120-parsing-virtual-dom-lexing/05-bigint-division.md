# BigInt Division

**115. BigInt Division**

```javascript
function divide(n1, n2) {
  const cmp = (a, b) =>
    a.length !== b.length ? (a.length > b.length ? 1 : -1) : a.localeCompare(b);
  if (n2 === "0") throw new RangeError();
  if (cmp(n1, n2) < 0) return "0";
  let quotient = "",
    rem = "";
  for (let i = 0; i < n1.length; i++) {
    rem = (rem + n1[i]).replace(/^0+/, "") || "0";
    let c = 0;
    while (cmp(rem, n2) >= 0) {
      rem = subtract(rem, n2);
      c++;
    }
    quotient += c;
  }
  return quotient.replace(/^0+/, "") || "0";
}
```

