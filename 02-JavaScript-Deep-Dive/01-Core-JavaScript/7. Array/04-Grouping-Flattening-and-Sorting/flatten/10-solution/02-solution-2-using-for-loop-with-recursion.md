# Solution 2: Using for Loop with Recursion

### **Solution 2: Using `for` Loop with Recursion**

This solution uses a more traditional loop along with recursion. Instead of `reduce`, it manually iterates through the array with a `for` loop and handles recursion explicitly.

#### **Explanation:**

- **Iteration**: The loop iterates over each element of the array.
- **Recursion**: If the element is an array, we call the `flatten` function recursively on it.
- **Result Accumulation**: Non-array elements are pushed into the result array.

#### **Code Implementation:**

```js
const flatten = function(arr, result = []) {
  for (let i = 0, length = arr.length; i < length; i++) {
    const value = arr[i];
    if (Array.isArray(value)) {
      flatten(value, result); // Recurse if the value is an array
    } else {
      result.push(value); // Add non-array values to the result array
    }
  }
  return result;
};
```

- **Base Case**: If the element is not an array, it is added to the `result`.
- **Recursive Case**: If the element is an array, we recursively call `flatten`.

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

### **Comparison of Both Approaches:**

1. **`reduce` + `concat` Solution**:
   - Concise and elegant.
   - Uses array methods like `reduce` and `concat` which are high-level and clean.
   - Recursively flattens arrays by checking `Array.isArray`.

2. **`for` Loop with Recursion**:
   - More explicit in terms of flow control (using a loop to iterate and recursion to handle nesting).
   - It might be more familiar to developers coming from other languages with manual loop control.
   - Less concise than `reduce` but still very readable and efficient.

Both solutions are valid, and the choice depends on personal preference or requirements of the task (e.g., recursion depth or performance considerations).
