# BigDecimal Division

**129. BigDecimal Division**

```javascript
function bigDecimalDivide(a, b, prec = 20) {
  const [iA, fA = ""] = a.split("."),
    [iB, fB = ""] = b.split(".");
  let sA = iA + fA,
    sB = iB + fB;
  const diff = fB.length - fA.length;
  if (diff > 0) sA = sA.padEnd(sA.length + diff, "0");
  if (diff < 0) sB = sB.padEnd(sB.length - diff, "0");
  sA = sA.padEnd(sA.length + prec, "0");
  const raw = divide(sA, sB);
  const pad = raw.padStart(prec + 1, "0");
  const frac = pad.slice(-prec).replace(/0+$/, "");
  return frac
    ? `${pad.slice(0, -prec) || "0"}.${frac}`
    : pad.slice(0, -prec) || "0";
}
```

