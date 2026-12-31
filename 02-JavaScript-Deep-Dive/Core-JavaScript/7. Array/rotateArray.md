***rotateArray.md***

Your implementation for rotating arrays is correct, but let's break down the two approaches you've shown for rotating an array and ensure both methods are understood well. I'll also discuss possible optimizations and improvements.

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

### **Approach 2**: Using Index Calculation

```javascript
function rotateArray(array, k) {
  // Check if the array is empty or k is 0
  if (array.length === 0 || k === 0) {
    return array;
  }

  // Calculate the new index of each element
  const newIndex = (index) => (index + k) % array.length;

  // Create a new array to store the rotated elements
  const rotatedArray = new Array(array.length);

  // Iterate over the original array and populate the rotated array
  for (let i = 0; i < array.length; i++) {
    rotatedArray[newIndex(i)] = array[i];
  }

  // Return the rotated array
  return rotatedArray;
}
```

### Explanation

1. **Early Exit**:
   - If the array is empty or `k` is 0, there's no need to do any operations, so we return the array as-is.

2. **Index Calculation**:
   - For each index `i`, the new index is computed using `(i + k) % array.length`. This ensures that the rotation wraps around and the array stays within bounds.

3. **Rotated Array**:
   - A new array is created (`rotatedArray`) to hold the rotated values.
   - We loop through the original array, calculate the new index for each element, and place it in the new array.

### Example

```javascript
rotateArray([1, 2, 3, 4, 5], 2);
// Output: [3, 4, 5, 1, 2]
```

### **Comparing the Two Approaches**

- **Time Complexity**:
  - Both approaches run in **O(n)** time, where `n` is the length of the array. This is because both approaches require iterating through the array (once for slicing and once for index calculation).
  
- **Space Complexity**:
  - **Approach 1 (Slice and Concatenate)**:
    - This approach creates two slices, each of size `n`, and concatenates them, which requires **O(n)** extra space.
  - **Approach 2 (Index Calculation)**:
    - This approach creates only one new array, which also requires **O(n)** extra space.

- **Efficiency**:
  - **Approach 1**: This might be less efficient for large arrays because slicing and concatenating two arrays may involve copying elements multiple times.
  - **Approach 2**: This method is potentially more efficient since we only calculate indices and don't need to create intermediate arrays.

### **Edge Cases**

Here are some edge cases you might want to test:

1. **Empty Array**:

   ```javascript
   console.log(rotateArray([], 3)); // Output: []
   ```

2. **Rotation by Array Length**:

   ```javascript
   console.log(rotateArray([1, 2, 3, 4, 5], 5)); // Output: [1, 2, 3, 4, 5]
   ```

3. **Rotation by Zero**:

   ```javascript
   console.log(rotateArray([1, 2, 3, 4, 5], 0)); // Output: [1, 2, 3, 4, 5]
   ```

4. **Large `k` Value**:

   ```javascript
   console.log(rotateArray([1, 2, 3, 4, 5], 100)); // Output: [1, 2, 3, 4, 5] (since 100 % 5 == 0)
   ```

5. **Negative Rotation**:
   - If you want to support negative rotations (which rotate the array to the left instead of the right), you can handle this by adjusting the rotation step:

   ```javascript
   export const rotateArray = (arr, n) => {
     const len = arr.length;
     const steps = ((n % len) + len) % len; // Handles negative n values
     return [...arr.slice(steps), ...arr.slice(0, steps)];
   };
   ```

   Now, calling `rotateArray([1, 2, 3, 4, 5], -2)` would return `[4, 5, 1, 2, 3]`.

---

### Conclusion

- **Approach 1** is clean and simple but may be slightly less efficient for large arrays due to the use of slice and array concatenation.
- **Approach 2** is efficient and directly calculates the new positions of elements, offering a potentially better performance for large arrays.

Both approaches are correct, and the choice between them depends on the specific use case and performance needs.

Your two approaches correctly implement **left rotation** of an array.

However, there are two important improvements:

1. Handle empty arrays before performing modulo, because `n % 0` produces `NaN`.
2. Clarify whether the requirement is left rotation or right rotation. Your examples implement left rotation, while many interview problems (including LeetCode 189) ask for right rotation.

Let's cover the different approaches, including an optimal in-place solution.

# **1. Understand left vs. right rotation**

Given:

```javascript
const arr = [1, 2, 3, 4, 5];
```

**Left rotation by 2**

**3**

**4**

**5**

**1**

**2**

First two elements move to the end.

**Right rotation by 2**

**4**

**5**

**1**

**2**

**3**

Last two elements move to the beginning.

| Rotation   | Result        |
| ---------- | ------------- |
| Left by 1  | `[2,3,4,5,1]` |
| Left by 2  | `[3,4,5,1,2]` |
| Right by 1 | `[5,1,2,3,4]` |
| Right by 2 | `[4,5,1,2,3]` |

# **2. Approach 1: Slice and concatenation**

Your original implementation:

```javascript
function rotateLeft(arr, k) {
  const len = arr.length;

  if (len === 0) return [];

  const steps = ((k % len) + len) % len;

  return [...arr.slice(steps), ...arr.slice(0, steps)];
}
```

This version supports:

- Large rotation values.
- Negative rotation values.
- Empty arrays.
- Non-mutating rotation.

Example:

```javascript
rotateLeft([1, 2, 3, 4, 5], 2);
// [3, 4, 5, 1, 2]

rotateLeft([1, 2, 3, 4, 5], -2);
// [4, 5, 1, 2, 3]
```

**Complexity:** O(n) time and O(n) extra space.

# **3. Approach 2: Index calculation**

Your second approach is also correct for left rotation when `k` is non-negative and the array is nonempty.

A generalized version:

```javascript
function rotateLeftByIndex(arr, k) {
  const n = arr.length;

  if (n === 0) return [];

  const steps = ((k % n) + n) % n;
  const result = new Array(n);

  for (let i = 0; i < n; i++) {
    const newIndex = (i - steps + n) % n;
    result[newIndex] = arr[i];
  }

  return result;
}
```

Why `i - steps`?

For left rotation, each element moves toward a smaller index. If it moves past index zero, it wraps around to the end.

For right rotation, use `i + steps` instead.

# **4. Approach 3: Optimal in-place reversal algorithm**

Recommended for interviews

This is one of the most important array rotation techniques.

For left rotation by `k`:

1. Reverse the first `k` elements.
2. Reverse the remaining elements.
3. Reverse the entire array.

Example:

```javascript
[1, 2, 3, 4, 5]
```

**Step 1: Reverse first two**

```javascript
[2, 1, 3, 4, 5]
```

**Step 2: Reverse remaining elements**

```javascript
[2, 1, 5, 4, 3]
```

**Step 3: Reverse the entire array**

```javascript
[3, 4, 5, 1, 2]
```

Implementation:

```javascript
function rotateLeftInPlace(arr, k) {
  const n = arr.length;

  if (n === 0) return arr;

  k = ((k % n) + n) % n;

  function reverse(left, right) {
    while (left < right) {
      [arr[left], arr[right]] = [arr[right], arr[left]];
      left++;
      right--;
    }
  }

  reverse(0, k - 1);
  reverse(k, n - 1);
  reverse(0, n - 1);

  return arr;
}

const arr = [1, 2, 3, 4, 5];

console.log(rotateLeftInPlace(arr, 2));
// [3, 4, 5, 1, 2]
```

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).
- Mutates the original array.

# **5. Approach 4: Right rotation using reversal**

For right rotation, reverse the entire array first, then reverse the first `k` elements, and finally reverse the remaining elements.

Example:

```javascript
[1, 2, 3, 4, 5]
```

Right rotation by 2:

**Step 1: Reverse entire array**

```javascript
[5, 4, 3, 2, 1]
```

**Step 2: Reverse first two elements**

```javascript
[4, 5, 3, 2, 1]
```

**Step 3: Reverse remaining elements**

```javascript
[4, 5, 1, 2, 3]
```

Implementation:

```javascript
function rotateRightInPlace(arr, k) {
  const n = arr.length;

  if (n === 0) return arr;

  k = ((k % n) + n) % n;

  function reverse(left, right) {
    while (left < right) {
      [arr[left], arr[right]] = [arr[right], arr[left]];
      left++;
      right--;
    }
  }

  reverse(0, n - 1);
  reverse(0, k - 1);
  reverse(k, n - 1);

  return arr;
}

console.log(rotateRightInPlace([1, 2, 3, 4, 5], 2));
// [4, 5, 1, 2, 3]
```

# **6. Approach 5: Using splice**

Another approach is to extract the elements that need to move and insert them at the beginning or end.

**Left rotation:**

```javascript
function rotateLeftSplice(arr, k) {
  const n = arr.length;

  if (n === 0) return arr;

  k = ((k % n) + n) % n;

  const removed = arr.splice(0, k);
  arr.push(...removed);

  return arr;
}
```

**Right rotation:**

```javascript
function rotateRightSplice(arr, k) {
  const n = arr.length;

  if (n === 0) return arr;

  k = ((k % n) + n) % n;

  const removed = arr.splice(n - k, k);
  arr.unshift(...removed);

  return arr;
}
```

These approaches mutate the original array.

**Complexity:** O(n) time and O(k) additional space for the extracted elements. Large spread operations can also hit argument-count limits, so this isn't my preferred production approach for very large arrays.

# **7. Approach 6: Cycle replacement (Juggling algorithm)**

This is another interesting senior-level interview approach.

Instead of reversing portions of the array, we move each element directly to its destination using cycles.

For left rotation:

```javascript
function rotateLeftJuggling(arr, k) {
  const n = arr.length;

  if (n === 0) return arr;

  k = ((k % n) + n) % n;

  if (k === 0) return arr;

  function gcd(a, b) {
    while (b !== 0) {
      [a, b] = [b, a % b];
    }
    return a;
  }

  const cycles = gcd(n, k);

  for (let start = 0; start < cycles; start++) {
    let current = start;
    const temp = arr[start];

    while (true) {
      let next = (current + k) % n;

      if (next === start) break;

      arr[current] = arr[next];
      current = next;
    }

    arr[current] = temp;
  }

  return arr;
}

console.log(rotateLeftJuggling([1, 2, 3, 4, 5, 6], 2));
// [3, 4, 5, 6, 1, 2]
```

**Why GCD?**

The number of independent cycles is:

\\[ \text{cycles} = \gcd(n,k) \\]

For an array of length 6 rotated by 2:

\\[ \gcd(6,2)=2 \\]

So the algorithm performs two independent cycles.

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).
- Mutates the original array.

# **8. Approach comparison**

| Approach          | Time | Extra space | Mutates input? |
| ----------------- | ---- | ----------- | -------------- |
| Slice + concat    | O(n) | O(n)        | No             |
| Index calculation | O(n) | O(n)        | No             |
| Reversal          | O(n) | O(1)        | Yes            |
| Splice            | O(n) | O(k)        | Yes            |
| Juggling          | O(n) | O(1)        | Yes            |

**My recommendation:**

- React state or immutable data: Slice or index calculation.
- Coding interviews requiring O(1) extra space: Reversal algorithm.
- Advanced algorithm discussion: Juggling algorithm.

# **9. Important edge cases**

| Input         | Rotation | Expected left rotation |
| ------------- | -------- | ---------------------- |
| `[]`          | 2        | `[]`                   |
| `[1]`         | 5        | `[1]`                  |
| `[1,2,3]`     | 0        | `[1,2,3]`              |
| `[1,2,3]`     | 3        | `[1,2,3]`              |
| `[1,2,3,4,5]` | 7        | `[3,4,5,1,2]`          |
| `[1,2,3,4,5]` | -2       | `[4,5,1,2,3]`          |

Important assumptions:

- `k` should be a finite integer.
- `n` must be greater than zero before using modulo.
- Negative `k` is normalized using `((k % n) + n) % n`.
- Rotation should preserve the original relative order of elements.

# **10. Senior JavaScript interview questions**

Try answering before revealing the answers.

**Interview practice**

15/15 revealed

1.What is the difference between left and right rotation?

Left rotation moves the first k elements to the end. Right rotation moves the last k elements to the beginning.

2.Why do we use k % n?

A complete rotation by n positions restores the original array. Modulo removes unnecessary full rotations.

3.Why is ((k % n) + n) % n used instead of k % n?

JavaScript remainder can be negative. This expression normalizes the rotation count into the range 0 through n-1.

4.What happens when the array is empty?

Modulo by zero produces NaN, so the empty-array case must be handled before calculating k % n.

5.How does the reversal algorithm rotate an array?

It reverses selected sections in a specific order so that the elements end up in their rotated positions.

6.Why is the reversal algorithm O(1) auxiliary space?

It swaps elements in place using a fixed number of temporary variables rather than allocating another array.

7.What is the difference between slice and splice?

slice returns a shallow copy without changing the original array. splice changes the original array by removing, replacing, or inserting elements.

8.How do you rotate an array without modifying the original?

Use slice and concatenation or allocate a new array and place each element at its calculated destination index.

9.What is the Juggling algorithm?

It moves elements through independent cycles. The number of cycles is gcd(n,k), and it achieves O(n) time with O(1) auxiliary space.

10.Why is GCD used in the Juggling algorithm?

GCD determines the number of independent movement cycles required to complete the rotation.

11.Can rotation be performed in O(1) time?

Not when physically rearranging an arbitrary array of n elements. In general, the transformation requires O(n) element operations.

12.How would you rotate an array by 100000 positions?

Normalize the rotation count with modulo before performing the rotation.

13.How would you rotate an array by 270 degrees in a two-dimensional context?

For a square matrix, rotate it 270 degrees clockwise, equivalent to a 90-degree anti-clockwise rotation.

14.What is the best approach for React state?

Create a new rotated array rather than mutating the existing state array. Use a functional state update if the next value depends on the previous state.

15.What is the difference between rotation and reversal?

Reversal changes the order of all elements. Rotation moves elements cyclically while preserving their relative order.

Hide all answers

# **11. Final interview takeaway**

Remember these three things:

1. **Modulo:** Normalize rotation count.
2. **Reversal:** Best general-purpose in-place interview solution.
3. **Juggling:** Understand cycles and GCD for advanced interviews.

One important distinction in your original notes: both original implementations perform **left rotation**, not right rotation. Always clarify the rotation direction before writing code.
