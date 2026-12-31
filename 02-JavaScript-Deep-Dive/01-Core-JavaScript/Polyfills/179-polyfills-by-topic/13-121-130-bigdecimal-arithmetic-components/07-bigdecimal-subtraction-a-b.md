# BigDecimal Subtraction (a >= b)

**127. BigDecimal Subtraction (`a >= b`)**

```javascript
function bigDecimalSubtract(a, b) {
  const [iA, fA = ""] = a.split("."),
    [iB, fB = ""] = b.split(".");
  const scale = Math.max(fA.length, fB.length);
  const diff = subtract(iA + fA.padEnd(scale, "0"), iB + fB.padEnd(scale, "0"));
  if (!scale) return diff;
  const pad = diff.padStart(scale + 1, "0");
  const frac = pad.slice(-scale).replace(/0+$/, "");
  return frac
    ? `${pad.slice(0, -scale) || "0"}.${frac}`
    : pad.slice(0, -scale) || "0";
}
```

