# Implementation 2

### **Implementation 2**

```javascript
function isDigit(char) {
  return /[0-9]/i.test(char);
}
```

**Problems:**

- `!cardNumber` rejects numeric `0` and an empty string together, without explicitly defining the desired behavior.
- `length < 6` differs from the other implementations.
- It replaces digits in the middle but keeps letters and spaces.
- The `isDigit()` function is defined but never used.

The core slicing logic is reasonable.

