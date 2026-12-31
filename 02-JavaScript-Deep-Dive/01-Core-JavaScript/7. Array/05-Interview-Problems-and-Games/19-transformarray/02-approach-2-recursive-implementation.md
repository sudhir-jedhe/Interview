# Approach 2: Recursive implementation

### **Approach 2: Recursive implementation**

```javascript
function transformArrayRecursive(arr) {
  const next = [...arr];
  let changed = false;

  for (let i = 1; i < arr.length - 1; i++) {
    const prev = arr[i - 1];
    const curr = arr[i];
    const right = arr[i + 1];

    if (
      (curr < prev && curr < right) ||
      (curr > prev && curr > right)
    ) {
      next[i] = (prev + right) / 2;
      changed = true;
    }
  }

  return changed
    ? transformArrayRecursive(next)
    : arr;
}
```

**Advantages**

- Clean recursive structure.
- Each recursive call represents one transformation round.

**Disadvantages**

- Uses call-stack memory.
- Can cause stack overflow if many iterations are required.
- Less suitable for large arrays.

