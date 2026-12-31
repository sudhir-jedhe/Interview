# Approach 5: Using Set with a Map for More Efficiency

### Approach 5: Using `Set` with a Map for More Efficiency

In this approach, we use a **`Set`** and **`Map`** to improve efficiency further by reducing redundant checks.

```javascript
function getIntersection(arr1, arr2) {
  const op = new Set();
  const map = {};
  for (let i of arr1) map[i] = true;
  for (let i of arr2) if (map[i]) op.add(i);
  return [...op];
}

let arr1 = [1, 3, 5, 7, 9];
let arr2 = [2, 3, 4, 5, 6, 9];

console.log(getIntersection(arr1, arr2));
```

- **Explanation**:
  - First, we create a map of all the elements in `arr1`. Then, we check if each element in `arr2` exists in the map.
  - This approach ensures we don't repeatedly call `includes()`, and the use of `Set` ensures uniqueness.
- **Time Complexity**: O(n + m), which is efficient for large arrays.

---

### Conclusion

- **Most Efficient Approach**: Using a **`Set`** with a **`Map`** (Approach 5) or using **two `Set` objects** (Approach 3) gives the best performance with **O(n + m)** time complexity.
- **Simpler Approaches**: Approaches using `filter()` and `includes()` (Approach 2) or nested loops (Approach 1) work fine for smaller arrays but become inefficient as the array size grows.

For large datasets, it is recommended to use **`Set`** to efficiently find the intersection of two arrays.
