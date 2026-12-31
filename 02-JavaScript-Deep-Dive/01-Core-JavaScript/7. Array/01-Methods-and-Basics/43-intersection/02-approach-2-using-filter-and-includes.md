# Approach 2: Using filter() and includes()

### Approach 2: Using `filter()` and `includes()`

Here, we use the **`filter()`** method to iterate through the first array and check if each element is present in the second array using the **`includes()`** method.

```javascript
let first_array = [1, 3, 5, 7, 9];
let second_array = [2, 3, 4, 5, 6, 9];

let new_array = first_array.filter((element) => second_array.includes(element));

console.log("Array obtained is :");
console.log(new_array);
```

- **Explanation**:
  - The `filter()` method iterates through the `first_array`, and for each element, it checks if the element is present in `second_array` using `includes()`.
- **Time Complexity**: O(n * m), similar to the nested loop approach. This is less efficient than using a `Set`.

---

