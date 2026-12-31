# Implement Math.sign() & Math.trunc()

### 210. Implement `Math.sign()` & `Math.trunc()`

```javascript
function myMathSign(x) {
  const n = Number(x);

  if (Number.isNaN(n) || n === 0) {
    return n; // Preserves NaN, +0, and -0
  }

  return n > 0 ? 1 : -1;
}

function myMathTrunc(x) {
  const n = Number(x);

  if (Number.isNaN(n) || !isFinite(n) || n === 0) {
    return n;
  }

  return n > 0 ? Math.floor(n) : Math.ceil(n);
}

```

