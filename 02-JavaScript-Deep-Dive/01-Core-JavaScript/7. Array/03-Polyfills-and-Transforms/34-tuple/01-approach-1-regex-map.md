# Approach 1: Regex + map

### **Approach 1: Regex + map**

This is close to your original implementation.

```javascript
function tuple(input) {
  const regex = /\(\s*([^()]+)\s*\)/g;

  return [...input.matchAll(regex)].map((match) =>
    match[1].split(",").map(Number)
  );
}
```

- Simple and concise.
- Good for controlled input.
- Doesn't validate the complete input.
- `Number()` can convert unexpected values in ways you may not intend.

**Complexity:** O(n), where n is the input length.

