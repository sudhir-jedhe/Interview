# BigInt Addition

**62. BigInt Addition**

```javascript
function add(n1, n2) {
  let i = n1.length - 1,
    j = n2.length - 1,
    carry = 0,
    res = [];
  while (i >= 0 || j >= 0 || carry) {
    const sum = (i >= 0 ? +n1[i--] : 0) + (j >= 0 ? +n2[j--] : 0) + carry;
    res.push(sum % 10);
    carry = Math.floor(sum / 10);
  }
  return res.reverse().join("");
}
```

