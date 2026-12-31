# Approach 1: Using Slice and Concatenation

### **Approach 1**: Using Slice and Concatenation

```javascript
export const rotateArray = (arr, n) => {
  const len = arr.length;
  const steps = n % len;  // Avoid unnecessary rotations if n is greater than the array length.

  return [...arr.slice(steps), ...arr.slice(0, steps)];
};
```

### Explanation

1. **Modular Arithmetic**:
   - Since rotating an array by its length doesn't change the array, the modulo operation (`n % len`) ensures we handle cases where `n` is greater than the array length. For example, rotating by 7 steps on a 5-element array is equivalent to rotating by 2 steps (`7 % 5 = 2`).

2. **Slice**:
   - `arr.slice(steps)` returns the sub-array from index `steps` to the end of the array.
   - `arr.slice(0, steps)` returns the sub-array from the start of the array up to index `steps`.

3. **Concatenation**:
   - The result is the concatenation of these two slices, which gives the rotated array.

### Example

```javascript
rotateArray([1, 2, 3, 4, 5], 2);
// Output: [3, 4, 5, 1, 2]
```

This approach is **clean and simple**, but it creates two new sub-arrays and then concatenates them, which can be less efficient for large arrays.

