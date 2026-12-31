# Implement BigInt Multiplication

### 77. Implement BigInt Multiplication

Multiplies two arbitrary-length non-negative integer strings.

```javascript
function multiply(num1, num2) {
  if (num1 === '0' || num2 === '0') return '0';

  const len1 = num1.length;
  const len2 = num2.length;
  const pos = new Array(len1 + len2).fill(0);

  for (let i = len1 - 1; i >= 0; i--) {
    for (let j = len2 - 1; j >= 0; j--) {
      const mul = Number(num1[i]) * Number(num2[j]);
      const p1 = i + j;
      const p2 = i + j + 1;
      const sum = mul + pos[p2];

      pos[p2] = sum % 10;
      pos[p1] += Math.floor(sum / 10);
    }
  }

  // Skip leading zeros
  let start = 0;
  while (start < pos.length && pos[start] === 0) {
    start++;
  }

  return pos.slice(start).join('');
}

```

---

