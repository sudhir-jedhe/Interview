# Approach 5 – Using spread and slice()

### **Approach 5 – Using spread and slice()**

Your original immutable approach is also valid:

```javascript
function swapFirstAndLast(arr) {
  if (arr.length <= 1) return [...arr];

  const [first, ...middle] = arr;
  const last = arr[arr.length - 1];

  return [
    last,
    ...middle.slice(0, -1),
    first
  ];
}

console.log(swapFirstAndLast([1, 2, 3, 4, 5]));
// [5, 2, 3, 4, 1]
```

- Time: O(n).
- Extra space: O(n).
- Does not mutate the original.

For performance and readability, the `slice()` copy followed by destructuring is generally easier to maintain.

