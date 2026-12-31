# Number.MAX_SAFE_INTEGER Precision Limit (4.11.42 AM.png)

### 5. `Number.MAX_SAFE_INTEGER` Precision Limit (`4.11.42 AM.png`)

```javascript
console.log(888888888888888888);

```

* **Concept:** JavaScript numbers are 64-bit floating point with a safe integer limit of $2^{53} - 1$ (`9007199254740991`, 16 digits).
* The 18-digit literal `888888888888888888` exceeds this limit and loses precision, rounding to the nearest representable double-precision float: `888888888888888800` (or `888888888888888900`).
* **Fix:** Append `n` to use a `BigInt` (`888888888888888888n`).

---

