# Approach 1 – Destructuring assignment

### **Approach 1 – Destructuring assignment**

This is the cleanest syntax for swapping two positions.

```javascript
function swapFirstAndLast(arr) {
  if (arr.length <= 1) return arr;

  const lastIndex = arr.length - 1;

  [arr[0], arr[lastIndex]] =
    [arr[lastIndex], arr[0]];

  return arr;
}

console.log(swapFirstAndLast([1, 2, 3, 4, 5]));
// [5, 2, 3, 4, 1]
```

JavaScript evaluates the right-hand side before assigning the left-hand side, so no temporary variable is needed in your code.

- Time: O(1)
- Extra space: O(1) auxiliary, ignoring the small temporary array used by the destructuring expression.
- Mutates original array.

