# Approach 2: Using slice() + reverse

### **Approach 2: Using **`slice()`** + reverse**

```javascript
function toReversed(arr) {
  return arr.slice().reverse();
}

console.log(toReversed([1, 2, 3, 4]));
// [4, 3, 2, 1]
```

`slice()` without arguments creates a shallow copy.

Complexity: O(n) time, O(n) space.

