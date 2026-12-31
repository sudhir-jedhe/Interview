# Extract All Numbers in a String

### 116. Extract All Numbers in a String

Finds all integer sequences in a string and returns them as an array of numbers.

```javascript
function extract(str) {
  const matches = str.match(/\d+/g);
  return matches ? matches.map(Number) : [];
}

```

---

