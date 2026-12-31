# Implement _.chunk()

### 131. Implement `_.chunk()`

Splits an array into groups the length of `size`. If the array cannot be split evenly, the final chunk will be the remaining elements.

```javascript
function chunk(arr, size = 1) {
  if (size <= 0) return [];
  
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  
  return result;
}

```

---

