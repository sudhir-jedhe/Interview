# Solution 2: Using flatMap for Flattening

### **Solution 2: Using `flatMap` for Flattening**

This solution uses `Array.prototype.flatMap` in combination with recursion to flatten arrays. The `flatMap` method is used here to both apply a function and flatten the resulting array by one level.

#### **Explanation:**

- **`flatMap`**:
  - `flatMap` first maps each element to a new value and then flattens the result by one level.
  - In the recursive version, `flatMap` is called on each item to recursively flatten any nested arrays, continuing until all levels are flattened.

#### **Code Implementation:**

```js
type ArrayValue = any | Array<ArrayValue>;

export default function flatten(value: Array<ArrayValue>): Array<any> {
  return Array.isArray(value) ? value.flatMap((item) => flatten(item)) : value;
}
```

#### **Examples:**

1. **Flatten a simple array**:

   ```js
   flatten([1, 2, 3]);
   // Output: [1, 2, 3]
   ```

2. **Flatten an array with one level of nesting**:

   ```js
   flatten([1, [2, 3]]);
   // Output: [1, 2, 3]
   ```

3. **Flatten an array with multiple levels of nesting**:

   ```js
   flatten([1, [2, [3, [4, [5]]]]]);
   // Output: [1, 2, 3, 4, 5]
   ```

#### **Key Differences:**

- **`reduce + concat` Approach**: This is a more manual approach where we handle both the flattening and accumulation of values explicitly using `reduce` and `concat`.
- **`flatMap` Approach**: This is a more concise, modern solution that leverages the `flatMap` method to achieve the same result, with less boilerplate code. It recursively flattens the array until all levels are reduced.

---

### **Conclusion:**

Both solutions effectively flatten a nested array. The `reduce + concat` solution provides more control and might be more familiar to developers who prefer manual iteration. The `flatMap` solution is more concise and leverages modern JavaScript features to achieve the same result more elegantly.
