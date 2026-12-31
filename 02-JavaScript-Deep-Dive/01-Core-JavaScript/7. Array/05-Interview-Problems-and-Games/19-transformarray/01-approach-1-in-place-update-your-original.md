# Approach 1: In-place update (your original approach)

### **Approach 1: In-place update (your original approach)**

```javascript
function transformArray(arr) {
  let changed = true;

  while (changed) {
    changed = false;

    for (let i = 1; i < arr.length - 1; i++) {
      const prev = arr[i - 1];
      const curr = arr[i];
      const next = arr[i + 1];

      if (
        (curr < prev && curr < next) ||
        (curr > prev && curr > next)
      ) {
        arr[i] = (prev + next) / 2;
        changed = true;
      }
    }
  }

  return arr;
}
```

**Advantages**

- O(1) auxiliary space.
- Simple implementation.
- No additional array allocation.

**Disadvantages**

- Updates are immediately visible to subsequent iterations in the same pass.
- Results depend on traversal order.
- Does not implement simultaneous updates.

Use this only if sequential updates are part of the required specification.

