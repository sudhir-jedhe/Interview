# Math Pow

**109. `Math.pow()**`

```javascript
function pow(base, exp) {
  if (exp === 0) return 1;
  if (exp < 0) return 1 / pow(base, -exp);
  if (Number.isInteger(exp)) {
    let res = 1,
      b = base,
      e = exp;
    while (e > 0) {
      if (e % 2 === 1) res *= b;
      b *= b;
      e = Math.floor(e / 2);
    }
    return res;
  }
  return Math.exp(exp * Math.log(base));
}
```

