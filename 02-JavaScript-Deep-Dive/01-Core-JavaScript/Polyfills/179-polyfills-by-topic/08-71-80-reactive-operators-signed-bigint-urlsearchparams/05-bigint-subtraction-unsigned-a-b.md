# BigInt Subtraction (Unsigned a >= b)

**75. BigInt Subtraction (Unsigned `a >= b`)**

```javascript
function subtract(n1, n2) {
  let i = n1.length - 1,
    j = n2.length - 1,
    borrow = 0,
    res = [];
  while (i >= 0) {
    let diff = +n1[i--] - borrow - (j >= 0 ? +n2[j--] : 0);
    borrow = diff < 0 ? 1 : 0;
    res.push(diff < 0 ? diff + 10 : diff);
  }
  while (res.length > 1 && res[res.length - 1] === 0) res.pop();
  return res.reverse().join("");
}
```

