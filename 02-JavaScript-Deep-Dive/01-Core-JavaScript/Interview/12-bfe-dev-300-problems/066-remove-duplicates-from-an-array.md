# Remove Duplicates from an Array

### 66. Remove Duplicates from an Array

```javascript
function deduplicate(arr) {
  return Array.from(new Set(arr));
}

// In-place deduplication for primitive elements:
function deduplicateInPlace(arr) {
  const seen = new Set();
  let writeIndex = 0;

  for (let i = 0; i < arr.length; i++) {
    if (!seen.has(arr[i])) {
      seen.add(arr[i]);
      arr[writeIndex++] = arr[i];
    }
  }

  arr.length = writeIndex;
  return arr;
}

```

---

