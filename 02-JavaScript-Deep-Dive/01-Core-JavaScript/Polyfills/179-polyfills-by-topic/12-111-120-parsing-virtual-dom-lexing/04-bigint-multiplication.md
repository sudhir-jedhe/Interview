# BigInt Multiplication

**114. BigInt Multiplication**

```javascript
function multiply(n1, n2) {
  if (n1 === "0" || n2 === "0") return "0";
  const pos = new Array(n1.length + n2.length).fill(0);
  for (let i = n1.length - 1; i >= 0; i--) {
    for (let j = n2.length - 1; j >= 0; j--) {
      const sum = +n1[i] * +n2[j] + pos[i + j + 1];
      pos[i + j + 1] = sum % 10;
      pos[i + j] += Math.floor(sum / 10);
    }
  }
  while (pos[0] === 0) pos.shift();
  return pos.join("");
}
```

