# Approach 1: Spread + reverse

### **Approach 1: Spread + reverse**

Your original approach.

```javascript
function toReversed(arr) {
  return [...arr].reverse();
}

console.log(toReversed([1, 2, 3, 4]));
// [4, 3, 2, 1]
```

**How it works:**

1. Spread creates a shallow copy.
2. `reverse()` modifies the copied array.
3. The copied array is returned.

Complexity: O(n) time, O(n) space.

