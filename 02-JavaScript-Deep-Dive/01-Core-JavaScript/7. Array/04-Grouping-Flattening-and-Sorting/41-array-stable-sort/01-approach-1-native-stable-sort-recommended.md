# Approach 1: Native stable sort (recommended)

### **Approach 1: Native stable sort (recommended)**

Modern JavaScript already guarantees stability.

```javascript
const result = [...employees].sort((a, b) =>
    a.department.localeCompare(b.department)
);
```

Or use `toSorted()` to avoid mutating the original array:

```javascript
const result = employees.toSorted((a, b) =>
    a.department.localeCompare(b.department)
);
```

Complexity:

- Time: typically O(n log n); exact performance depends on the engine and input.
- Space: implementation-dependent.

