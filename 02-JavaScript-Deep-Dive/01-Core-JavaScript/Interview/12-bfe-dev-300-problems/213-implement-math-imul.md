# Implement Math.imul()

### 213. Implement `Math.imul()`

Calculates the 32-bit integer multiplication of two numbers in the exact manner C-level arithmetic computes it.

```javascript
function myMathImul(a, b) {
  const u = a >>> 0;
  const v = b >>> 0;

  // Split into 16-bit halves to prevent 53-bit float precision truncation
  const uHigh = (u >>> 16) & 0xffff;
  const uLow = u & 0xffff;
  const vHigh = (v >>> 16) & 0xffff;
  const vLow = v & 0xffff;

  const lowProduct = uLow * vLow;
  const crossProduct = ((uHigh * vLow + uLow * vHigh) << 16) >>> 0;

  return (lowProduct + crossProduct) | 0;
}

```

---

