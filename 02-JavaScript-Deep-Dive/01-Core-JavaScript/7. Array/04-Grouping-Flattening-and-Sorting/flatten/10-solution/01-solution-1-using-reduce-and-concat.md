# Solution 1: Using reduce and concat

### **Solution 1: Using `reduce` and `concat`**

This approach leverages `Array.prototype.reduce` and `concat` to recursively flatten the array.

#### **Explanation:**

- **`reduce`**: It iterates over each element of the array and accumulates a result.
- **`concat`**: It is used to concatenate arrays. If the element is an array, we recursively flatten it; otherwise, we directly add the value to the result.

#### **Code Implementation:**

```js
const flatten = (arr) => {
  return arr.reduce((flat, toFlatten) => {
    return flat.concat(Array.isArray(toFlatten) ? flatten(toFlatten) : toFlatten);
  }, []);
};
```

- **Base Case**: If the element is not an array, it is directly added to the `flat` result array.
- **Recursive Case**: If the element is an array, it is recursively flattened.

#### **Examples:**

1. **Flatten a simple array:**

   ```js
   flatten([1, 2, 3]); 
   // Output: [1, 2, 3]
   ```

2. **Flatten an array with one level of nesting:**

   ```js
   flatten([1, [2, 3]]); 
   // Output: [1, 2, 3]
   ```

3. **Flatten an array with multiple levels of nesting:**

   ```js
   flatten([1, [2, [3, [4, [5]]]]]); 
   // Output: [1, 2, 3, 4, 5]
   ```

---

