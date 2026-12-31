# Discuss the benefits of using spread syntax and differentiate it from rest syntax.

### 32. **Discuss the benefits of using spread syntax and differentiate it from rest syntax.**

- **Spread syntax**: Expands elements of an array or object into individual elements or properties.
- **Rest syntax**: Collects remaining elements into an array or object.

**Example:**

```javascript
// Spread
const arr1 = [1, 2];
const arr2 = [...arr1, 3]; // [1, 2, 3]

// Rest
function sum(...args) {
  return args.reduce((a, b) => a + b, 0);
}
```

---

