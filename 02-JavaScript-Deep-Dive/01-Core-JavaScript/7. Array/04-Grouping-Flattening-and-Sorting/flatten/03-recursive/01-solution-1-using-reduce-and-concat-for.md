# Solution 1: Using reduce and concat for Flattening

### **Solution 1: Using `reduce` and `concat` for Flattening**

This approach uses `Array.prototype.reduce` along with `concat` to flatten nested arrays recursively.

#### **Explanation:**

- **`reduce`**:
  - The `reduce` method is used to iterate over the array and accumulate a single result (`acc`).
  - For each `curr` element, we check if it is an array. If it is, we recursively call `flatten(curr)` to flatten it further. If it's not an array, we add it to the accumulator `acc` directly.

- **Base Case**: If an element is not an array, it is added directly to the result array.

#### **Code Implementation:**

```js
/**
 * @param {Array<*|Array>} value
 * @return {Array}
 */
export default function flatten(value) {
  return value.reduce(
    (acc, curr) => acc.concat(Array.isArray(curr) ? flatten(curr) : curr),
    []
  );
}
```

#### **Examples:**

1. **Flatten a simple array**:

   ```js
   flatten([1, 2, 3]); 
   // Output: [1, 2, 3]
   ```

   - No nesting, so it returns the same array.

2. **Flatten an array with one level of nesting**:

   ```js
   flatten([1, [2, 3]]);
   // Output: [1, 2, 3]
   ```

   - The inner array `[2, 3]` is flattened into the main array.

3. **Flatten an array with multiple levels of nesting**:

   ```js
   flatten([1, [2, [3, [4, [5]]]]]);
   // Output: [1, 2, 3, 4, 5]
   ```

   - The deeply nested arrays are flattened recursively.

---

