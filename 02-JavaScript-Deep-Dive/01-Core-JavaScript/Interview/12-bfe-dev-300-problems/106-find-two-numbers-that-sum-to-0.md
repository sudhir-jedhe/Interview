# Find Two Numbers that Sum to 0

### 106. Find Two Numbers that Sum to 0

Returns a pair of distinct indices whose elements sum to `0`, or `null` if none exists.

```javascript
function findTwo(arr) {
  const map = new Map();

  for (let i = 0; i < arr.length; i++) {
    const complement = -arr[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(arr[i], i);
  }

  return null;
}

```

---

