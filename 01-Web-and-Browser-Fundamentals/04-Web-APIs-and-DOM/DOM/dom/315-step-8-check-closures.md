# Step 8: Check Closures

Example:

```javascript
function createChart() {
  const hugeData = new Array(500000);

  return function () {
    console.log(hugeData.length);
  };
}
```

Question:

```text
Who owns this closure?
```

If the closure survives:

```text
hugeData survives
```

Closures can unintentionally retain large objects and DOM references.

---

