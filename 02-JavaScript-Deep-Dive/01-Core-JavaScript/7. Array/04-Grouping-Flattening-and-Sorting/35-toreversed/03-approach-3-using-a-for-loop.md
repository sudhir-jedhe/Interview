# Approach 3: Using a for loop

### **Approach 3: Using a **`for`** loop**

```javascript
function toReversed(arr) {
  const result = [];

  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }

  return result;
}

console.log(toReversed([1, 2, 3, 4]));
// [4, 3, 2, 1]
```

**Advantages:**

- Easy to understand.
- No dependency on `reverse()`.
- Explicit iteration.

Complexity: O(n) time, O(n) space.

