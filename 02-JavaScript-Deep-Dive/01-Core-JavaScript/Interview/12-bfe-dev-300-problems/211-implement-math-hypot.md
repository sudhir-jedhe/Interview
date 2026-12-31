# Implement Math.hypot()

### 211. Implement `Math.hypot()`

Calculates the square root of the sum of squares of its arguments ($\sqrt{\sum x_i^2}$) with protection against underflow/overflow for extreme values.

```javascript
function myMathHypot(...args) {
  const numbers = args.map(Number);
  let max = 0;

  for (const n of numbers) {
    if (Number.isNaN(n)) return NaN;
    if (n === Infinity || n === -Infinity) return Infinity;
    const abs = Math.abs(n);
    if (abs > max) max = abs;
  }

  if (max === 0) return 0;

  // Scale down by max to avoid intermediate numeric overflow
  let sumOfSquares = 0;
  for (const n of numbers) {
    const normalized = n / max;
    sumOfSquares += normalized * normalized;
  }

  return max * Math.sqrt(sumOfSquares);
}

```

---

