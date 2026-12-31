# Find Top K Elements (Min-Heap Strategy)

**152. Find Top K Elements (Min-Heap Strategy)**

```javascript
function topK(arr, k) {
  return arr.sort((a, b) => b - a).slice(0, k);
}
```

