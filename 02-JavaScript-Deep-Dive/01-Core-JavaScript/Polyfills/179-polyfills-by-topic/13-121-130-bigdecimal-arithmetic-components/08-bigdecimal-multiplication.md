# BigDecimal Multiplication

**128. BigDecimal Multiplication**

```javascript
function bigDecimalMultiply(a, b) {
  const [iA, fA = ""] = a.split("."),
    [iB, fB = ""] = b.split(".");
  const scale = fA.length + fB.length;
  const mul = multiply(iA + fA, iB + fB);
  if (!scale) return mul;
  const pad = mul.padStart(scale + 1, "0");
  const frac = pad.slice(-scale).replace(/0+$/, "");
  return frac
    ? `${pad.slice(0, -scale) || "0"}.${frac}`
    : pad.slice(0, -scale) || "0";
}
```

