# Implementation 1

### **Implementation 1**

```javascript
function isNumeric(val) {
  return /^\d+$/.test(val);
}
```

Your first implementation checks each character before replacing it.

**What is good?**

- Supports strings and numbers.
- Preserves non-digit characters.
- Uses a straightforward loop.

**What can improve?**

- The condition `i > 0` is unnecessary because the first character is already excluded by the intended masking range.
- `isNumeric()` can be replaced with a direct digit check.
- The code can be simplified using `replace()`.

