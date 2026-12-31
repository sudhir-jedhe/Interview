# BigDecimal Addition

**126. BigDecimal Addition**

```javascript
function bigDecimalAdd(a, b) {
  const [iA, fA = ""] = a.split("."),
    [iB, fB = ""] = b.split(".");
  const scale = Math.max(fA.length, fB.length);
  const sum = add(iA + fA.padEnd(scale, "0"), iB + fB.padEnd(scale, "0"));
  if (!scale) return sum;
  const pad = sum.padStart(scale + 1, "0");
  const frac = pad.slice(-scale).replace(/0+$/, "");
  return frac ? `${pad.slice(0, -scale)}.${frac}` : pad.slice(0, -scale);
}
```

