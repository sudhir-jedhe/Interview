# Implement Object.is()

### 186. Implement `Object.is()`

Replicates `SameValue` equality comparison (distinguishing `+0` from `-0` and treating `NaN` as equal to `NaN`).

```javascript
function myObjectIs(a, b) {
  if (a === b) {
    // Distinguish +0 and -0: 1 / +0 === Infinity, 1 / -0 === -Infinity
    return a !== 0 || 1 / a === 1 / b;
  }
  // Handles NaN comparison: NaN !== NaN
  return Number.isNaN(a) && Number.isNaN(b);
}

```

---

