# Approach 2: Split + map

### **Approach 2: Split + map**

```javascript
function tuple(input) {
  return input
    .split(/\)\s*,\s*\(/)
    .map((item) =>
      item
        .replace(/[()]/g, "")
        .split(",")
        .map((value) => Number(value.trim()))
    );
}
```

- Easy to understand.
- Avoids regular expressions for tuple extraction.
- Requires additional validation for malformed parentheses and numbers.

**Complexity:** O(n).

