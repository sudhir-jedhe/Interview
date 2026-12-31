# Math.sqrt() (Newton-Raphson)

**103. `Math.sqrt()` (Newton-Raphson)**

```javascript
function mySqrt(x) {
  if (x < 0 || isNaN(x)) return NaN;
  if (x === 0 || x === Infinity) return x;
  let g = x / 2;
  while (Math.abs(g * g - x) > 1e-12) g = (g + x / g) / 2;
  return g;
}
```

