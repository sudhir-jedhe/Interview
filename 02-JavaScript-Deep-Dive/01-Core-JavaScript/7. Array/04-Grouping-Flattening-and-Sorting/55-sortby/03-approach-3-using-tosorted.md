# Approach 3 – Using toSorted()

### **Approach 3 – Using **`toSorted()`

Modern JavaScript provides a non-mutating sorting method.

```javascript
function sortBy(arr, fn) {
  return arr.toSorted((a, b) => fn(a) - fn(b));
}
```

`toSorted()` is available in ES2023 and later environments.

