# Approach 3: Using Set for Efficiency

### Approach 3: Using `Set` for Efficiency

In this approach, we convert both arrays to **`Set`** objects and then use a simple loop to check for common elements.

```javascript
let res_arr = (arr1, arr2) => {
  let first_array_set = new Set(arr1);
  let second_array_set = new Set(arr2);
  let new_array = [];
  for (let element of second_array_set) {
    if (first_array_set.has(element)) {
      new_array.push(element);
    }
  }
  return new_array;
};

let first_array = [1, 3, 5, 7, 9];
let second_array = [2, 3, 4, 5, 6, 9];

console.log("Array obtained is: ");
console.log(res_arr(first_array, second_array));
```

- **Explanation**:
  - **`Set`** is a collection of unique values, so converting the arrays to sets eliminates duplicates automatically.
  - We then iterate through `second_array_set` and check if the element is present in `first_array_set`.
- **Time Complexity**: O(n + m), where `n` and `m` are the lengths of the arrays. This approach is more efficient than the nested loop or `filter()` + `includes()` approaches because `Set.has()` operates in constant time.

---

