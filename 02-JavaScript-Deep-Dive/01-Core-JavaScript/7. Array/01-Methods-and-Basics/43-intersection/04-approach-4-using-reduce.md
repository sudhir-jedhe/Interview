# Approach 4: Using reduce()

### Approach 4: Using `reduce()`

This approach uses the **`reduce()`** method to accumulate the intersection of two arrays.

```javascript
function getIntersection(arr1, arr2) {
  return arr1.reduce((res, elem) => {
    if (arr2.includes(elem) && !res.includes(elem)) res.push(elem);
    return res;
  }, []);
}

let arr1 = [1, 3, 5, 7, 9];
let arr2 = [2, 3, 4, 5, 6, 9];

console.log(getIntersection(arr1, arr2));
```

- **Explanation**:
  - The `reduce()` method iterates over the `arr1` and checks if each element is present in `arr2` using `includes()`. It also ensures the element is not added multiple times by checking `!res.includes(elem)`.
- **Time Complexity**: O(n * m), similar to the `filter()` approach.

---

