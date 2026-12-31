# Approach 3 – Immutable approach using slice()

### **Approach 3 – Immutable approach using slice()**

If you don't want to modify the original array:

```javascript
function swapFirstAndLast(arr) {
  if (arr.length <= 1) return [...arr];

  const result = arr.slice();

  const lastIndex = result.length - 1;

  [result[0], result[lastIndex]] =
    [result[lastIndex], result[0]];

  return result;
}

const original = [1, 2, 3, 4, 5];

const result = swapFirstAndLast(original);

console.log(result);
// [5, 2, 3, 4, 1]

console.log(original);
// [1, 2, 3, 4, 5]
```

- Time: O(n), because copying the array takes O(n).
- Extra space: O(n).
- Does not mutate original array.

