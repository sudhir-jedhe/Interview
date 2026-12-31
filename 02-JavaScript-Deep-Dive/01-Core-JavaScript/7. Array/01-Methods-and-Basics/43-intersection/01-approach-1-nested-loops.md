# Approach 1: Nested Loops

### Approach 1: Nested Loops

This approach uses **two nested loops** to compare every element of the first array with every element of the second array.

```javascript
let first_array = [1, 3, 5, 7, 9];
let second_array = [2, 3, 4, 5, 6, 9];

let res_arr = (first_array, second_array) => {
  let new_array = [];
  for (let i = 0; i < first_array.length; i++) {
    for (let j = 0; j < second_array.length; j++) {
      if (first_array[i] === second_array[j]) {
        new_array.push(first_array[i]);
      }
    }
  }
  return new_array;
};

console.log("Array obtained is :");
console.log(res_arr(first_array, second_array));
```

- **Explanation**:
  - This approach compares each element in `first_array` with each element in `second_array`. If they are equal, it adds the element to `new_array`.
- **Time Complexity**: O(n * m), where `n` is the length of the first array and `m` is the length of the second array. This can be inefficient for large arrays.

---

