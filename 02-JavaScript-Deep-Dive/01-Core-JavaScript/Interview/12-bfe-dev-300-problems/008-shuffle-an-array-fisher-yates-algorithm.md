# Shuffle an Array (Fisher–Yates Algorithm)

### 8. Shuffle an Array (Fisher–Yates Algorithm)

```javascript
function shuffle(arr) {
  // In-place uniform O(n) shuffle
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

```

---

