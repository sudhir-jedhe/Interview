# **offset-array-elements – Rotate Array Elements**

## **1. Problem Statement**

Given an array and an offset, rotate the array by moving elements from the beginning to the end.

- Positive offset: Move the first `offset` elements to the end.
- Negative offset: Move elements from the end to the beginning.

**Input:**

```javascript
const arr = [1, 2, 3, 4, 5];
const offset = 2;
```

**Output:**

```javascript
[3, 4, 5, 1, 2];
```

### **Negative offset**

**Input:**

```javascript
const arr = [1, 2, 3, 4, 5];
const offset = -2;
```

**Output:**

```javascript
[4, 5, 1, 2, 3];
```

## **2. Explanation of your code**

```javascript
const offset = (arr, offset) => [...arr.slice(offset), ...arr.slice(0, offset)];
```

There are three important operations:

1. `slice(offset)` extracts elements from the offset index to the end.
2. `slice(0, offset)` extracts elements from the beginning up to the offset index.
3. Spread syntax combines both arrays into a new array.

### **Step-by-step execution**

```javascript
const arr = [1, 2, 3, 4, 5];
const offset = 2;
```

**First operation:**

```javascript
arr.slice(2);
// [3, 4, 5]
```

**Second operation:**

```javascript
arr.slice(0, 2);
// [1, 2]
```

**Combine:**

```javascript
[...arr.slice(2), ...arr.slice(0, 2)];
// [3, 4, 5, 1, 2]
```

### **Negative offset execution**

```javascript
arr.slice(-2);
// [4, 5]

arr.slice(0, -2);
// [1, 2, 3]
```

Combine:

```javascript
[4, 5, 1, 2, 3];
```

**Visual explanation: positive offset = 2**

**1**

**2**

**3**

**4**

**5**

Moved to end: [1, 2]Remaining: [3, 4, 5]

**3**

**4**

**5**

**1**

**2**

Final array: [3, 4, 5, 1, 2]

## **3. Important edge cases in your implementation**

Your implementation works for the provided examples, but it needs normalization for production use.

| Input                      | Current behavior                |
| -------------------------- | ------------------------------- |
| Offset = 0                 | Original order                  |
| Offset = array length      | Original order                  |
| Offset greater than length | May produce unexpected rotation |
| Negative offset            | Rotates from the end            |
| Empty array                | Empty array                     |
| Decimal offset             | Slice truncates the index       |
| Offset is a string         | Slice coerces it to a number    |

For example:

```javascript
offset([1, 2, 3, 4, 5], 7);
// [3, 4, 5, 1, 2]
```

This happens because `slice(7)` returns an empty array, while `slice(0, 7)` returns the entire array.

We should normalize the offset using modulo.

## **4. Optimized solution using modulo (Recommended)**

### **Implementation**

```javascript
function offset(arr, offset) {
  const length = arr.length;

  if (length === 0) return [];

  const normalizedOffset = ((offset % length) + length) % length;

  return [...arr.slice(normalizedOffset), ...arr.slice(0, normalizedOffset)];
}

console.log(offset([1, 2, 3, 4, 5], 2));
// [3, 4, 5, 1, 2]

console.log(offset([1, 2, 3, 4, 5], -2));
// [4, 5, 1, 2, 3]

console.log(offset([1, 2, 3, 4, 5], 7));
// [3, 4, 5, 1, 2]

console.log(offset([1, 2, 3, 4, 5], -7));
// [4, 5, 1, 2, 3]
```

### **Understanding modulo normalization**

```javascript
const normalizedOffset = ((offset % length) + length) % length;
```

For an array of length 5:

| Offset | Normalized offset |
| ------ | ----------------- |
| 2      | 2                 |
| 5      | 0                 |
| 7      | 2                 |
| -2     | 3                 |
| -5     | 0                 |
| -7     | 3                 |

This ensures the offset always falls within the range `0` to `length - 1`.

**Complexity:**

- Time: O(n)
- Space: O(n) for the resulting array.
- Original array remains unchanged.

For production use, also validate that the offset is a finite integer if decimal values, `NaN`, or `Infinity` should be rejected.

## **5. Alternative approaches**

### **Approach 1: Using&#x20;**`splice()`

```javascript
function offset(arr, offset) {
  const result = [...arr];

  if (result.length === 0) return result;

  const k = ((offset % result.length) + result.length) % result.length;

  const removed = result.splice(0, k);

  result.push(...removed);

  return result;
}
```

- Uses a copied array.
- `splice()` removes elements from the beginning.
- `push()` adds them to the end.
- Time: O(n).
- Space: O(n).

### **Approach 2: Using a loop**

```javascript
function offset(arr, offset) {
  const n = arr.length;

  if (n === 0) return [];

  const k = ((offset % n) + n) % n;
  const result = [];

  for (let i = 0; i < n; i++) {
    result.push(arr[(i + k) % n]);
  }

  return result;
}
```

This solution calculates the source index for every output position.

For example:

```javascript
arr = [1, 2, 3, 4, 5];
k = 2;
```

| Output index | Source index    | Value |
| ------------ | --------------- | ----- |
| 0            | (0 + 2) % 5 = 2 | 3     |
| 1            | (1 + 2) % 5 = 3 | 4     |
| 2            | (2 + 2) % 5 = 4 | 5     |
| 3            | (3 + 2) % 5 = 0 | 1     |
| 4            | (4 + 2) % 5 = 1 | 2     |

Time: O(n).

Space: O(n).

### **Approach 3: In-place reversal algorithm**

This approach rotates the original array without creating another array.

```javascript
function reverse(arr, left, right) {
  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];

    left++;
    right--;
  }
}

function offsetInPlace(arr, offset) {
  const n = arr.length;

  if (n === 0) return arr;

  const k = ((offset % n) + n) % n;

  reverse(arr, 0, k - 1);
  reverse(arr, k, n - 1);
  reverse(arr, 0, n - 1);

  return arr;
}

const arr = [1, 2, 3, 4, 5];

console.log(offsetInPlace(arr, 2));
// [3, 4, 5, 1, 2]
```

**How does reversal work?**

Initial array:

```javascript
[1, 2, 3, 4, 5];
```

Step 1: Reverse first `k` elements.

```javascript
[2, 1, 3, 4, 5];
```

Step 2: Reverse remaining elements.

```javascript
[2, 1, 5, 4, 3];
```

Step 3: Reverse the entire array.

```javascript
[3, 4, 5, 1, 2];
```

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1)
- Mutates original array.

### **Approach comparison**

| Approach           | Time | Extra space | Mutates original?    |
| ------------------ | ---- | ----------- | -------------------- |
| Slice + spread     | O(n) | O(n)        | No                   |
| Splice + push      | O(n) | O(n)        | No, operates on copy |
| Loop + modulo      | O(n) | O(n)        | No                   |
| Reversal algorithm | O(n) | O(1)        | Yes                  |

## **6. Interview follow-up questions**

1. How would you rotate an array to the left by K positions?
2. How would you rotate an array to the right by K positions?
3. How would you rotate an array without using `slice()` or `splice()`?
4. How would you rotate an array in place with O(1) extra space?
5. How would you rotate a linked list?
6. How would you rotate an array containing duplicate values?
7. How would you rotate a sparse array while preserving holes?
8. How would you rotate a very large array efficiently?
9. How would you rotate a matrix by 90 degrees?
10. What is the difference between array rotation and array reversal?

**Interview recommendation:** Know both the simple slice-and-spread solution and the in-place reversal algorithm. The first demonstrates clean JavaScript; the second demonstrates algorithmic optimization.

# **Array Rotation – 10 Advanced JavaScript / DSA Interview Questions**

Array rotation means moving elements circularly without losing any elements.

For example:

```javascript
const arr = [1, 2, 3, 4, 5];
```

Left rotation by 2:

```javascript
[3, 4, 5, 1, 2];
```

Right rotation by 2:

```javascript
[4, 5, 1, 2, 3];
```

## **1. How would you rotate an array to the left by K positions?**

### **Problem Statement**

Move the first `k` elements to the end of the array.

**Input:**

```javascript
const arr = [1, 2, 3, 4, 5];
const k = 2;
```

**Output:**

```javascript
[3, 4, 5, 1, 2];
```

### **Approach 1: Using&#x20;**`slice()`

```javascript
function rotateLeft(arr, k) {
  const n = arr.length;

  if (n === 0) return [];

  k = ((k % n) + n) % n;

  return [...arr.slice(k), ...arr.slice(0, k)];
}

console.log(rotateLeft([1, 2, 3, 4, 5], 2));
// [3, 4, 5, 1, 2]
```

### **Approach 2: Using a loop**

```javascript
function rotateLeft(arr, k) {
  const n = arr.length;

  if (n === 0) return [];

  k = ((k % n) + n) % n;

  const result = [];

  for (let i = 0; i < n; i++) {
    result.push(arr[(i + k) % n]);
  }

  return result;
}
```

**Complexity:**

- Time: O(n)
- Space: O(n)

### **Understanding modulo**

For an array of length 5:

| K   | Normalized K |
| --- | ------------ |
| 2   | 2            |
| 5   | 0            |
| 7   | 2            |
| -2  | 3            |

Modulo ensures rotation works even when `k` is larger than the array length.

## **2. How would you rotate an array to the right by K positions?**

### **Problem Statement**

Move the last `k` elements to the beginning.

**Input:**

```javascript
const arr = [1, 2, 3, 4, 5];
const k = 2;
```

**Output:**

```javascript
[4, 5, 1, 2, 3];
```

### **Approach 1: Using&#x20;**`slice()`

```javascript
function rotateRight(arr, k) {
  const n = arr.length;

  if (n === 0) return [];

  k = ((k % n) + n) % n;

  return [...arr.slice(n - k), ...arr.slice(0, n - k)];
}

console.log(rotateRight([1, 2, 3, 4, 5], 2));
// [4, 5, 1, 2, 3]
```

### **Approach 2: Using a loop**

```javascript
function rotateRight(arr, k) {
  const n = arr.length;

  if (n === 0) return [];

  k = ((k % n) + n) % n;

  const result = [];

  for (let i = 0; i < n; i++) {
    result.push(arr[(i - k + n) % n]);
  }

  return result;
}
```

**Complexity:**

- Time: O(n)
- Space: O(n)

**Important relationship:**

Right rotation by `k` is equivalent to left rotation by `n - k` (after normalizing `k`).

## **3. How would you rotate an array without using&#x20;**`slice()`**&#x20;or&#x20;**`splice()`**?**

### **Problem Statement**

Rotate an array using loops and a new result array.

**Solution:**

```javascript
function rotateLeft(arr, k) {
  const n = arr.length;

  if (n === 0) return [];

  k = ((k % n) + n) % n;

  const result = new Array(n);

  for (let i = 0; i < n; i++) {
    result[i] = arr[(i + k) % n];
  }

  return result;
}

console.log(rotateLeft([1, 2, 3, 4, 5], 2));
// [3, 4, 5, 1, 2]
```

### **How does it work?**

For `k = 2`:

| Destination index | Source index    | Value |
| ----------------- | --------------- | ----- |
| 0                 | (0 + 2) % 5 = 2 | 3     |
| 1                 | (1 + 2) % 5 = 3 | 4     |
| 2                 | (2 + 2) % 5 = 4 | 5     |
| 3                 | (3 + 2) % 5 = 0 | 1     |
| 4                 | (4 + 2) % 5 = 1 | 2     |

**Complexity:**

- Time: O(n)
- Space: O(n)

This approach uses neither `slice()` nor `splice()`.

## **4. How would you rotate an array in place with O(1) extra space?**

### **Problem Statement**

Rotate the original array without creating another array.

The recommended approach is the **reversal algorithm**.

### **Left rotation by K**

```javascript
function reverse(arr, left, right) {
  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];

    left++;
    right--;
  }
}

function rotateLeftInPlace(arr, k) {
  const n = arr.length;

  if (n === 0) return arr;

  k = ((k % n) + n) % n;

  reverse(arr, 0, k - 1);
  reverse(arr, k, n - 1);
  reverse(arr, 0, n - 1);

  return arr;
}

const arr = [1, 2, 3, 4, 5];

rotateLeftInPlace(arr, 2);

console.log(arr);
// [3, 4, 5, 1, 2]
```

### **Step-by-step explanation**

Initial array:

```javascript
[1, 2, 3, 4, 5];
```

**Step 1: Reverse the first K elements.**

```javascript
[2, 1, 3, 4, 5];
```

**Step 2: Reverse the remaining elements.**

```javascript
[2, 1, 5, 4, 3];
```

**Step 3: Reverse the entire array.**

```javascript
[3, 4, 5, 1, 2];
```

**Reversal algorithm visualization**

1\. Original

**1**

**2**

**3**

**4**

**5**

2\. Reverse first 2

**2**

**1**

**3**

**4**

**5**

3\. Reverse remaining

**2**

**1**

**5**

**4**

**3**

4\. Reverse all

**3**

**4**

**5**

**1**

**2**

### **Right rotation using reversal**

```javascript
function rotateRightInPlace(arr, k) {
  const n = arr.length;

  if (n === 0) return arr;

  k = ((k % n) + n) % n;

  reverse(arr, 0, n - 1);
  reverse(arr, 0, k - 1);
  reverse(arr, k, n - 1);

  return arr;
}

const arr = [1, 2, 3, 4, 5];

rotateRightInPlace(arr, 2);

console.log(arr);
// [4, 5, 1, 2, 3]
```

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1)
- Mutates original array.

### **Alternative: Cyclic replacements**

Another in-place solution uses cycle decomposition based on `gcd(n, k)`.

It moves each element directly to its destination and requires O(1) extra space.

This is useful when discussing array rotation at a deeper algorithmic level.

## **5. How would you rotate a linked list?**

### **Problem Statement**

Rotate a singly linked list to the right by `k` positions.

**Input:**

```plaintext
1 → 2 → 3 → 4 → 5
k = 2
```

**Output:**

```plaintext
4 → 5 → 1 → 2 → 3
```

### **Solution**

```javascript
function rotateRight(head, k) {
  if (!head || !head.next || k === 0) {
    return head;
  }

  let length = 1;
  let tail = head;

  // Find length and tail
  while (tail.next) {
    tail = tail.next;
    length++;
  }

  k = k % length;

  if (k === 0) return head;

  // Connect tail to head
  tail.next = head;

  // Find new tail
  let steps = length - k - 1;
  let newTail = head;

  while (steps > 0) {
    newTail = newTail.next;
    steps--;
  }

  // Find new head and break the cycle
  const newHead = newTail.next;
  newTail.next = null;

  return newHead;
}
```

### **How does it work?**

Original:

```plaintext
1 → 2 → 3 → 4 → 5
```

Connect tail to head:

```plaintext
1 → 2 → 3 → 4 → 5
↑               ↓
└───────────────┘
```

Find the new tail (`3`) and break the cycle:

```plaintext
4 → 5 → 1 → 2 → 3 → null
```

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1)

**Interview follow-up:** How would you rotate a doubly linked list? The same general idea applies, but both `next` and `prev` links must be updated consistently.

## **6. How would you rotate an array containing duplicate values?**

Duplicates do not require any special algorithm. Rotation changes positions, not values.

**Input:**

```javascript
const arr = [1, 2, 2, 3, 3, 3];
const k = 2;
```

**Output for left rotation:**

```javascript
[2, 3, 3, 3, 1, 2];
```

### **Solution**

```javascript
function rotateLeft(arr, k) {
  const n = arr.length;

  if (n === 0) return [];

  k = ((k % n) + n) % n;

  const result = [];

  for (let i = 0; i < n; i++) {
    result.push(arr[(i + k) % n]);
  }

  return result;
}
```

**Complexity:**

- Time: O(n)
- Space: O(n)

### **Important point**

Do not use a Set to rotate an array.

```javascript
[...new Set([1, 2, 2, 3])];
// [1, 2, 3]
```

This removes duplicates, which is not part of rotation.

## **7. How would you rotate a sparse array while preserving holes?**

### **Problem Statement**

A sparse array contains empty slots rather than values at every index.

**Input:**

```javascript
const arr = [1, , 3, 4];

console.log(1 in arr); // false
```

A normal loop that reads every position and assigns its value can convert holes into explicit `undefined`.

### **Solution: Preserve property presence**

```javascript
function rotateLeftSparse(arr, k) {
  const n = arr.length;

  if (n === 0) return [];

  k = ((k % n) + n) % n;

  const result = new Array(n);

  for (let i = 0; i < n; i++) {
    const sourceIndex = (i + k) % n;

    if (sourceIndex in arr) {
      result[i] = arr[sourceIndex];
    }
  }

  return result;
}

const arr = [1, , 3, 4];

const result = rotateLeftSparse(arr, 2);

console.log(result);
// [3, 4, 1, <empty>]

console.log(3 in result);
// false
```

### **Why use&#x20;**`in`**?**

```javascript
const arr = [, undefined];

console.log(0 in arr); // false
console.log(1 in arr); // true
```

- A hole has no property at that index.
- Explicit `undefined` is a real property.

The `in` operator also detects inherited indexed properties. If you want to preserve only own array slots, use:

```javascript
Object.hasOwn(arr, sourceIndex);
```

**Complexity:**

- Time: O(n)
- Space: O(n)

**Important:** The in-place reversal algorithm in question 4 is intended for dense arrays. For sparse arrays, swapping values must also preserve whether each index is a hole or an existing property.

## **8. How would you rotate a very large array efficiently?**

The right solution depends on whether you can mutate the original array and whether a new output array is required.

### **Scenario A: Original array can be modified**

Use the reversal algorithm.

```javascript
rotateLeftInPlace(arr, k);
```

- O(n) time.
- O(1) auxiliary space.
- No second output array.

### **Scenario B: Original array must remain unchanged**

Use direct index mapping or slice and spread.

```javascript
function rotateLeft(arr, k) {
  const n = arr.length;

  if (n === 0) return [];

  k = ((k % n) + n) % n;

  const result = new Array(n);

  for (let i = 0; i < n; i++) {
    result[i] = arr[(i + k) % n];
  }

  return result;
}
```

- O(n) time.
- O(n) output space.

### **Scenario C: Data arrives as a stream**

If the full array does not need to be materialized, use a circular-buffer or iterator-based design.

For example, a circular buffer stores elements in a fixed-size buffer and changes a logical starting position instead of physically shifting all elements.

### **Comparison**

| Requirement               | Recommended approach                |
| ------------------------- | ----------------------------------- |
| Minimum extra memory      | Reversal algorithm                  |
| Preserve original array   | New output array                    |
| Repeated rotations        | Circular buffer / logical offset    |
| Streaming input           | Iterator or streaming buffer        |
| Very large stored dataset | Chunked processing where applicable |

**Senior-level consideration:** If an application performs thousands of rotations, physically rearranging the array each time may be wasteful. Keep a logical rotation offset and calculate the actual index when reading elements.

For example:

```javascript
function createRotatedView(arr) {
  let offset = 0;

  return {
    rotateRight(k) {
      if (arr.length === 0) return;

      offset = (offset + (k % arr.length)) % arr.length;
    },

    get(index) {
      if (!Number.isInteger(index) || index < 0 || index >= arr.length) {
        return undefined;
      }

      return arr[(index - offset + arr.length) % arr.length];
    },
  };
}
```

Each rotation and indexed read takes O(1) time. This is a logical view, not a physically rotated array.

## **9. How would you rotate a matrix by 90 degrees?**

### **Problem Statement**

Rotate a square matrix 90 degrees clockwise.

**Input:**

```javascript
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
```

**Output:**

```javascript
[
  [7, 4, 1],
  [8, 5, 2],
  [9, 6, 3],
];
```

### **Approach 1: Transpose + reverse rows**

```javascript
function rotateMatrix(matrix) {
  const n = matrix.length;

  // Transpose matrix
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }

  // Reverse each row
  for (const row of matrix) {
    row.reverse();
  }

  return matrix;
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

console.log(rotateMatrix(matrix));
```

### **Step 1: Transpose**

Swap rows and columns.

```javascript
[
  [1, 4, 7],
  [2, 5, 8],
  [3, 6, 9],
];
```

### **Step 2: Reverse each row**

```javascript
[
  [7, 4, 1],
  [8, 5, 2],
  [9, 6, 3],
];
```

**Matrix rotation**

**1**

**2**

**3**

**4**

**5**

**6**

**7**

**8**

**9**

**7**

**4**

**1**

**8**

**5**

**2**

**9**

**6**

**3**

Clockwise 90-degree rotation.

**Complexity:**

- Time: O(n²)
- Auxiliary space: O(1), excluding temporary swap variables.
- Mutates the matrix.

### **Approach 2: Create a new matrix**

```javascript
function rotateMatrix(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;

  const result = Array.from({ length: cols }, () => new Array(rows));

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      result[j][rows - 1 - i] = matrix[i][j];
    }
  }

  return result;
}
```

This version also works for rectangular matrices, assuming a nonempty rectangular matrix.

- Time: O(rows × cols).
- Space: O(rows × cols).

### **Bonus: Rotate 90 degrees anticlockwise**

For a square matrix:

1. Transpose the matrix.
2. Reverse each column.

Alternatively, reverse each row first and then transpose.

## **10. What is the difference between array rotation and array reversal?**

| Feature           | Array rotation              | Array reversal            |
| ----------------- | --------------------------- | ------------------------- |
| Meaning           | Circularly shifts elements  | Reverses element order    |
| Relative order    | Preserved circularly        | Completely reversed       |
| Element count     | Unchanged                   | Unchanged                 |
| Example           | `[1,2,3,4]` → `[3,4,1,2]`   | `[1,2,3,4]` → `[4,3,2,1]` |
| Common algorithm  | Modulo / reversal algorithm | Two pointers              |
| Time complexity   | O(n)                        | O(n)                      |
| In-place possible | Yes                         | Yes                       |

### **Array reversal**

```javascript
function reverseArray(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];

    left++;
    right--;
  }

  return arr;
}

console.log(reverseArray([1, 2, 3, 4, 5]));
// [5, 4, 3, 2, 1]
```

### **Array rotation**

```javascript
console.log(rotateLeftInPlace([1, 2, 3, 4, 5], 2));
// [3, 4, 5, 1, 2]
```

Reversal is also an important building block for efficient in-place rotation.

## **Final interview revision**

| Problem              | Best approach             | Time                              | Space |
| -------------------- | ------------------------- | --------------------------------- | ----- |
| Left rotation        | Slice / modulo            | O(n)                              | O(n)  |
| Right rotation       | Slice / modulo            | O(n)                              | O(n)  |
| Without slice/splice | Index mapping             | O(n)                              | O(n)  |
| In-place rotation    | Three reversals           | O(n)                              | O(1)  |
| Linked list rotation | Circular connection       | O(n)                              | O(1)  |
| Duplicate elements   | Normal rotation           | O(n)                              | O(n)  |
| Sparse array         | Property-presence checks  | O(n)                              | O(n)  |
| Very large array     | Reversal / logical offset | O(n) / O(1) per logical operation | O(1)  |
| Matrix rotation      | Transpose + reverse rows  | O(n²)                             | O(1)  |
| Array reversal       | Two pointers              | O(n)                              | O(1)  |

## **Additional senior-level interview challenges**

1. Rotate an array using the GCD cycle method and explain why it works.
2. Find the minimum number of rotations needed to make two arrays equal.
3. Search for an element in a rotated sorted array using binary search.
4. Find the rotation count of a sorted rotated array.
5. Rotate an array by K positions using a deque.
6. Rotate a matrix by 180 degrees in place.
7. Rotate a matrix by 90 degrees anticlockwise in place.
8. Implement a circular queue using an array.
9. Design a circular buffer that supports O(1) insertion and removal.
10. Compare reversal, juggling, and cyclic replacement algorithms.

**Most important for interviews:** Master the modulo formula, three-reversal algorithm, linked-list rotation, and rotated sorted-array binary search. These concepts frequently connect to other DSA problems.

# **Advanced Array Rotation – 10 DSA Interview Problems**

We'll use the following conventions:

- **Left rotation by K:** Move the first `K` elements to the end.
- **Right rotation by K:** Move the last `K` elements to the beginning.
- Normalize rotations with `k = ((k % n) + n) % n` to handle negative and oversized values.

## **1. Rotate an array using the GCD cycle method**

### **Problem Statement**

Rotate an array to the left by `K` positions using O(1) auxiliary space.

**Input:**

```javascript
const arr = [1, 2, 3, 4, 5, 6];
const k = 2;
```

**Output:**

```javascript
[3, 4, 5, 6, 1, 2];
```

### **Solution**

```javascript
function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }

  return a;
}

function rotateLeftGCD(arr, k) {
  const n = arr.length;

  if (n === 0) return arr;

  k = ((k % n) + n) % n;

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

const arr = [1, 2, 3, 4, 5, 6];

console.log(rotateLeftGCD(arr, 2));
// [3, 4, 5, 6, 1, 2]
```

### **How does it work?**

For:

```javascript
arr = [1, 2, 3, 4, 5, 6];
k = 2;
```

The destination/source relationship forms cycles.

**Cycle 1: indices 0 → 2 → 4 → 0**

**0**

**2**

**4**

**Cycle 2: indices 1 → 3 → 5 → 1**

**1**

**3**

**5**

Each cycle moves elements to their left-rotation destinations.

The number of independent cycles is:

\\[ \gcd(n,k) \\]

Here:

\\[ \gcd(6,2)=2 \\]

Each cycle is processed by temporarily saving one element and moving the others into their new positions.

### **Why does it work?**

The next index is:

\\[ (i+k)\bmod n \\]

After repeatedly adding `k`, an index returns to its starting position when:

\\[ mk \equiv 0 \pmod n \\]

The smallest positive `m` satisfying this is:

\\[ m=\frac{n}{\gcd(n,k)} \\]

Therefore, there are exactly `gcd(n,k)` independent cycles, each containing `n / gcd(n,k)` elements.

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1)
- Mutates original array.

## **2. Find the minimum number of rotations needed to make two arrays equal**

### **Problem Statement**

Given two arrays, determine the minimum number of left rotations needed to transform the first array into the second.

**Input:**

```javascript
const a = [1, 2, 3, 4, 5];
const b = [3, 4, 5, 1, 2];
```

**Output:**

```javascript
2;
```

### **Solution**

```javascript
function minimumRotations(a, b) {
  const n = a.length;

  if (n !== b.length) return -1;

  if (n === 0) return 0;

  for (let k = 0; k < n; k++) {
    let matches = true;

    for (let i = 0; i < n; i++) {
      if (a[(i + k) % n] !== b[i]) {
        matches = false;
        break;
      }
    }

    if (matches) return k;
  }

  return -1;
}

console.log(minimumRotations([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]));
// 2
```

**Complexity:**

- Time: O(n²)
- Space: O(1)

### **Optimized approach: String matching with KMP**

For primitive string or number sequences, search for `b` inside the doubled sequence of `a`.

```javascript
function minimumRotations(a, b) {
  const n = a.length;

  if (n !== b.length) return -1;
  if (n === 0) return 0;

  const doubled = [...a, ...a];

  for (let start = 0; start < n; start++) {
    let matches = true;

    for (let j = 0; j < n; j++) {
      if (doubled[start + j] !== b[j]) {
        matches = false;
        break;
      }
    }

    if (matches) return start;
  }

  return -1;
}
```

This is still O(n²) in the worst case. A KMP pattern-matching implementation can reduce the time to O(n), using O(n) extra space.

**Important:** If duplicate elements exist, multiple rotations may produce the same array. This solution returns the smallest left-rotation count.

## **3. Search for an element in a rotated sorted array using binary search**

### **Problem Statement**

A sorted array has been rotated. Find the index of a target element in O(log n) time.

**Input:**

```javascript
const arr = [4, 5, 6, 7, 0, 1, 2];
const target = 0;
```

**Output:**

```javascript
4;
```

### **Solution: Binary search**

```javascript
function searchRotated(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    }

    // Left half is sorted
    if (arr[left] <= arr[mid]) {
      if (target >= arr[left] && target < arr[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      // Right half is sorted
      if (target > arr[mid] && target <= arr[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return -1;
}

console.log(searchRotated([4, 5, 6, 7, 0, 1, 2], 0));
// 4
```

### **How does it work?**

At every iteration, at least one half is sorted when all elements are distinct.

1. Find the middle element.
2. If it matches the target, return its index.
3. Identify which half is sorted.
4. Check whether the target lies inside that half.
5. Discard the other half.

**Complexity:**

- Time: O(log n) for distinct elements.
- Space: O(1).

**Senior-level edge case:** With duplicates, identifying the sorted half can become ambiguous.

For example:

```javascript
[2, 2, 2, 3, 4, 2];
```

When `arr[left] === arr[mid] === arr[right]`, shrink the search boundaries:

```javascript
left++;
right--;
```

This duplicate-aware version can degrade to O(n) in the worst case.

## **4. Find the rotation count of a sorted rotated array**

### **Problem Statement**

Given a sorted array that has been rotated, find how many positions it was rotated to the right.

**Input:**

```javascript
const arr = [4, 5, 6, 7, 0, 1, 2];
```

**Output:**

```javascript
4;
```

The smallest element is `0`, located at index `4`. Therefore, the array was rotated right by 4 positions.

### **Solution: Binary search**

```javascript
function rotationCount(arr) {
  const n = arr.length;

  if (n === 0) return 0;

  let left = 0;
  let right = n - 1;

  while (left <= right) {
    // Array is already sorted
    if (arr[left] <= arr[right]) {
      return left;
    }

    const mid = Math.floor((left + right) / 2);
    const next = (mid + 1) % n;
    const prev = (mid - 1 + n) % n;

    // Minimum element found
    if (arr[mid] <= arr[next] && arr[mid] <= arr[prev]) {
      return mid;
    }

    if (arr[mid] <= arr[right]) {
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }

  return 0;
}

console.log(rotationCount([4, 5, 6, 7, 0, 1, 2]));
// 4
```

**Complexity:**

- Time: O(log n), assuming distinct elements.
- Space: O(1).

**Important:** With duplicate values, finding the minimum can require O(n) in the worst case because binary search may not be able to determine which half contains the minimum.

## **5. Rotate an array by K positions using a deque**

### **Problem Statement**

A deque (double-ended queue) supports insertion and removal from both ends.

For right rotation by `k`:

1. Remove the last element.
2. Insert it at the beginning.
3. Repeat `k` times.

**Input:**

```javascript
const arr = [1, 2, 3, 4, 5];
const k = 2;
```

**Output:**

```javascript
[4, 5, 1, 2, 3];
```

### **Solution: Using a simple JavaScript array**

```javascript
function rotateRightDeque(arr, k) {
  const deque = [...arr];
  const n = deque.length;

  if (n === 0) return [];

  k = ((k % n) + n) % n;

  for (let i = 0; i < k; i++) {
    const last = deque.pop();
    deque.unshift(last);
  }

  return deque;
}

console.log(rotateRightDeque([1, 2, 3, 4, 5], 2));
// [4, 5, 1, 2, 3]
```

**Complexity:**

- `pop()`: O(1).
- `unshift()`: O(n).
- Total: O(n × k) after normalization.
- Space: O(n).

This demonstrates deque operations, but JavaScript arrays are not efficient deques because `unshift()` shifts existing elements.

### **Better approach: Implement a circular deque**

A circular array lets us change the logical front position without shifting elements.

```javascript
class Deque {
  constructor(capacity) {
    this.items = new Array(capacity);
    this.capacity = capacity;
    this.front = 0;
    this.size = 0;
  }

  isEmpty() {
    return this.size === 0;
  }

  isFull() {
    return this.size === this.capacity;
  }

  pushBack(value) {
    if (this.isFull()) return false;

    const index = (this.front + this.size) % this.capacity;

    this.items[index] = value;
    this.size++;

    return true;
  }

  pushFront(value) {
    if (this.isFull()) return false;

    this.front = (this.front - 1 + this.capacity) % this.capacity;

    this.items[this.front] = value;
    this.size++;

    return true;
  }

  popBack() {
    if (this.isEmpty()) return undefined;

    const index = (this.front + this.size - 1) % this.capacity;
    const value = this.items[index];

    this.items[index] = undefined;
    this.size--;

    return value;
  }

  popFront() {
    if (this.isEmpty()) return undefined;

    const value = this.items[this.front];

    this.items[this.front] = undefined;
    this.front = (this.front + 1) % this.capacity;
    this.size--;

    return value;
  }

  toArray() {
    return Array.from(
      { length: this.size },
      (_, i) => this.items[(this.front + i) % this.capacity],
    );
  }
}
```

Now rotation can use O(1) deque operations:

```javascript
function rotateRightDeque(arr, k) {
  const n = arr.length;

  if (n === 0) return [];

  k = ((k % n) + n) % n;

  const deque = new Deque(n);

  for (const value of arr) {
    deque.pushBack(value);
  }

  for (let i = 0; i < k; i++) {
    deque.pushFront(deque.popBack());
  }

  return deque.toArray();
}

console.log(rotateRightDeque([1, 2, 3, 4, 5], 2));
// [4, 5, 1, 2, 3]
```

**Complexity:**

- Building deque: O(n).
- Rotation: O(k).
- Creating output: O(n).
- Total: O(n + k), with O(n) storage.

## **6. Rotate a matrix by 180 degrees in place**

### **Problem Statement**

Rotate a square matrix by 180 degrees without creating another matrix.

**Input:**

```javascript
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
```

**Output:**

```javascript
[
  [9, 8, 7],
  [6, 5, 4],
  [3, 2, 1],
];
```

### **Solution: Swap opposite elements**

```javascript
function rotate180(matrix) {
  const n = matrix.length;
  const total = n * n;

  for (let i = 0; i < Math.floor(total / 2); i++) {
    const row1 = Math.floor(i / n);
    const col1 = i % n;

    const opposite = total - 1 - i;

    const row2 = Math.floor(opposite / n);
    const col2 = opposite % n;

    [matrix[row1][col1], matrix[row2][col2]] = [
      matrix[row2][col2],
      matrix[row1][col1],
    ];
  }

  return matrix;
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

console.log(rotate180(matrix));
```

### **How does it work?**

The opposite position of `(row, col)` in an `n × n` matrix is:

\\[ (n-1-row,\ n-1-col) \\]

For example:

| Original position | Opposite position |
| ----------------- | ----------------- |
| (0, 0)            | (2, 2)            |
| (0, 1)            | (2, 1)            |
| (0, 2)            | (2, 0)            |
| (1, 0)            | (1, 2)            |

**Complexity:**

- Time: O(n²).
- Auxiliary space: O(1).
- Mutates the original matrix.

Another simple way is to reverse the order of the rows and then reverse every row. Both approaches take O(n²) time.

## **7. Rotate a matrix by 90 degrees anticlockwise in place**

### **Problem Statement**

Rotate a square matrix 90 degrees counterclockwise.

**Input:**

```javascript
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
```

**Output:**

```javascript
[
  [3, 6, 9],
  [2, 5, 8],
  [1, 4, 7],
];
```

### **Solution: Transpose + reverse each column**

```javascript
function rotate90Anticlockwise(matrix) {
  const n = matrix.length;

  // Step 1: Transpose
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }

  // Step 2: Reverse each column
  for (let col = 0; col < n; col++) {
    let top = 0;
    let bottom = n - 1;

    while (top < bottom) {
      [matrix[top][col], matrix[bottom][col]] = [
        matrix[bottom][col],
        matrix[top][col],
      ];

      top++;
      bottom--;
    }
  }

  return matrix;
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

console.log(rotate90Anticlockwise(matrix));
```

### **Step-by-step explanation**

**Step 1: Original matrix**

```javascript
[
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
```

**Step 2: Transpose**

```javascript
[
  [1, 4, 7],
  [2, 5, 8],
  [3, 6, 9],
];
```

**Step 3: Reverse each column**

```javascript
[
  [3, 6, 9],
  [2, 5, 8],
  [1, 4, 7],
];
```

**Complexity:**

- Time: O(n²).
- Auxiliary space: O(1).
- Mutates the original matrix.

**Remember:**

| Rotation          | Operations                         |
| ----------------- | ---------------------------------- |
| 90° clockwise     | Transpose + reverse each row       |
| 90° anticlockwise | Transpose + reverse each column    |
| 180°              | Reverse the complete element order |

These in-place techniques assume a square matrix with independently mutable rows.

## **8. Implement a circular queue using an array**

### **Problem Statement**

A circular queue follows FIFO (First In, First Out), but reuses empty positions at the beginning of the array.

A normal queue implemented using `shift()` can require O(n) time because remaining elements are shifted.

A circular queue avoids this by maintaining:

- `front`: Index of the next element to remove.
- `rear`: Index where the next element will be inserted.
- `size`: Number of stored elements.
- `capacity`: Maximum number of elements.

### **Implementation**

```javascript
class CircularQueue {
  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity <= 0) {
      throw new Error("Capacity must be a positive integer");
    }

    this.capacity = capacity;
    this.queue = new Array(capacity);

    this.front = 0;
    this.rear = 0;
    this.size = 0;
  }

  enqueue(value) {
    if (this.isFull()) {
      return false;
    }

    this.queue[this.rear] = value;

    this.rear = (this.rear + 1) % this.capacity;
    this.size++;

    return true;
  }

  dequeue() {
    if (this.isEmpty()) {
      return { success: false };
    }

    const value = this.queue[this.front];

    this.queue[this.front] = undefined;
    this.front = (this.front + 1) % this.capacity;

    this.size--;

    return {
      success: true,
      value,
    };
  }

  peek() {
    if (this.isEmpty()) {
      return { success: false };
    }

    return {
      success: true,
      value: this.queue[this.front],
    };
  }

  isEmpty() {
    return this.size === 0;
  }

  isFull() {
    return this.size === this.capacity;
  }

  getSize() {
    return this.size;
  }

  getValues() {
    return Array.from(
      { length: this.size },
      (_, i) => this.queue[(this.front + i) % this.capacity],
    );
  }
}
```

### **Usage**

```javascript
const queue = new CircularQueue(3);

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log(queue.getValues());
// [10, 20, 30]

console.log(queue.isFull());
// true

console.log(queue.dequeue());
// { success: true, value: 10 }

queue.enqueue(40);

console.log(queue.getValues());
// [20, 30, 40]
```

### **Visual explanation**

**Circular queue – capacity 3**

# **20**

Index 0

# **30**

Index 1

# **40**

Index 2

Front → 20

Rear → next insertion

After removing 10 and inserting 40, the freed slot is reused.

### **Complexity**

| Operation | Time |
| --------- | ---- |
| enqueue   | O(1) |
| dequeue   | O(1) |
| peek      | O(1) |
| isEmpty   | O(1) |
| isFull    | O(1) |

Space: O(capacity).

**Interview follow-up:** Why maintain `size`?

Because `front === rear` can mean either an empty queue or a full queue, depending on the implementation. Tracking `size` distinguishes these states.

## **9. Design a circular buffer that supports O(1) insertion and removal**

### **Problem Statement**

A circular buffer is a fixed-capacity data structure that reuses storage positions after elements are removed.

Unlike a queue that rejects insertion when full, a circular buffer can optionally overwrite the oldest element.

This is useful for:

- Recent application logs.
- Performance metrics.
- Sensor readings.
- Fixed-size event history.
- Sliding windows.

### **Implementation: Overwrite oldest element when full**

```javascript
class CircularBuffer {
  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity <= 0) {
      throw new Error("Capacity must be a positive integer");
    }

    this.capacity = capacity;
    this.buffer = new Array(capacity);

    this.head = 0;
    this.size = 0;
  }

  write(value) {
    const index = (this.head + this.size) % this.capacity;

    if (this.size === this.capacity) {
      // Overwrite oldest element
      this.buffer[this.head] = value;

      // Advance oldest-element pointer
      this.head = (this.head + 1) % this.capacity;

      return { overwritten: true };
    }

    this.buffer[index] = value;
    this.size++;

    return { overwritten: false };
  }

  read() {
    if (this.size === 0) {
      return { success: false };
    }

    const value = this.buffer[this.head];

    this.buffer[this.head] = undefined;

    this.head = (this.head + 1) % this.capacity;
    this.size--;

    return {
      success: true,
      value,
    };
  }

  peek() {
    if (this.size === 0) {
      return { success: false };
    }

    return {
      success: true,
      value: this.buffer[this.head],
    };
  }

  toArray() {
    return Array.from(
      { length: this.size },
      (_, i) => this.buffer[(this.head + i) % this.capacity],
    );
  }

  getSize() {
    return this.size;
  }

  isFull() {
    return this.size === this.capacity;
  }

  isEmpty() {
    return this.size === 0;
  }
}
```

### **Usage**

```javascript
const buffer = new CircularBuffer(3);

buffer.write(10);
buffer.write(20);
buffer.write(30);

console.log(buffer.toArray());
// [10, 20, 30]

buffer.write(40);

console.log(buffer.toArray());
// [20, 30, 40]

console.log(buffer.read());
// { success: true, value: 20 }

console.log(buffer.toArray());
// [30, 40]
```

### **How does it work?**

**Circular buffer – capacity 3**

After writing 10, 20, 30

**10**

Index 0

**20**

Index 1

**30**

Index 2

After writing 40

**40**

Index 0

**20**

Index 1

**30**

Index 2

10 is overwritten by 40. The oldest element is now 20.

### **Circular queue vs circular buffer**

| Feature       | Circular queue   | Overwriting circular buffer |
| ------------- | ---------------- | --------------------------- |
| Full capacity | Reject insertion | Overwrite oldest            |
| FIFO removal  | Yes              | Yes                         |
| Fixed storage | Yes              | Yes                         |
| Insertion     | O(1)             | O(1)                        |
| Removal       | O(1)             | O(1)                        |
| Typical use   | Task processing  | Logs and recent history     |

**Senior-level consideration:** Decide the overflow policy explicitly:

1. Reject new data.
2. Overwrite oldest data.
3. Block the producer until space is available.

The third policy is particularly relevant in concurrent producer-consumer systems.

## **10. Compare reversal, juggling, and cyclic replacement algorithms**

All three algorithms can rotate an array in place using O(1) auxiliary space.

Consider:

```javascript
const arr = [1, 2, 3, 4, 5, 6];
const k = 2;
```

Expected left rotation:

```javascript
[3, 4, 5, 6, 1, 2];
```

### **Approach 1: Reversal algorithm**

Reverse three sections:

1. First K elements.
2. Remaining elements.
3. Entire array.

```javascript
function rotateLeftReversal(arr, k) {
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
```

**Complexity:**

- Time: O(n).
- Space: O(1).

### **Approach 2: Juggling algorithm**

The juggling algorithm divides the array into `gcd(n, k)` independent cycles.

```javascript
function rotateLeftJuggling(arr, k) {
  const n = arr.length;

  if (n === 0) return arr;

  k = ((k % n) + n) % n;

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
      const next = (current + k) % n;

      if (next === start) break;

      arr[current] = arr[next];
      current = next;
    }

    arr[current] = temp;
  }

  return arr;
}
```

**Complexity:**

- Time: O(n).
- Space: O(1).

### **Approach 3: Cyclic replacement**

Cyclic replacement moves elements directly to their destination indices.

For left rotation:

\\[ destination(i)=(i-k+n)\bmod n \\]

```javascript
function rotateLeftCyclic(arr, k) {
  const n = arr.length;

  if (n === 0) return arr;

  k = ((k % n) + n) % n;

  let moved = 0;

  for (let start = 0; moved < n; start++) {
    let current = start;
    let carried = arr[current];

    do {
      const next = (current - k + n) % n;

      [arr[next], carried] = [carried, arr[next]];

      current = next;
      moved++;
    } while (current !== start);
  }

  return arr;
}

const arr = [1, 2, 3, 4, 5, 6];

console.log(rotateLeftCyclic(arr, 2));
// [3, 4, 5, 6, 1, 2]
```

This version follows the destination-index mapping and processes each cycle once.

**Complexity:**

- Time: O(n).
- Space: O(1).

### **Algorithm comparison**

| Feature         | Reversal                  | Juggling                          | Cyclic replacement                         |
| --------------- | ------------------------- | --------------------------------- | ------------------------------------------ |
| Time            | O(n)                      | O(n)                              | O(n)                                       |
| Auxiliary space | O(1)                      | O(1)                              | O(1)                                       |
| Uses GCD        | No                        | Yes                               | No, but cycles arise from same mathematics |
| Operations      | Three reversals           | Cycle shifting                    | Direct destination placement               |
| Implementation  | Simple                    | Moderate                          | Moderate                                   |
| Best for        | General in-place rotation | Understanding cycle decomposition | Direct index mapping                       |

### **Which one should you choose?**

- **Reversal:** Best general-purpose interview answer because it is easy to explain and implement.
- **Juggling:** Excellent when the interviewer specifically asks about GCD and cycle decomposition.
- **Cyclic replacement:** Useful for understanding how each element moves directly to its destination.

All three perform O(n) element movements in the general case. None is asymptotically faster than the others.

## **Final interview revision**

| Topic                 | Key concept to remember                |
| --------------------- | -------------------------------------- |
| GCD rotation          | Number of cycles = gcd(n, k)           |
| Minimum rotations     | Compare circular sequences             |
| Rotated binary search | Identify the sorted half               |
| Rotation count        | Find minimum element's index           |
| Deque rotation        | Efficient operations at both ends      |
| 180° matrix rotation  | Swap opposite positions                |
| 90° anticlockwise     | Transpose + reverse columns            |
| Circular queue        | Front, rear, size                      |
| Circular buffer       | Wraparound + overflow policy           |
| Rotation algorithms   | Reversal, juggling, cyclic replacement |

**Important senior interview distinction:** A circular queue and a circular buffer are related but not identical in their overflow behavior. Also, a logical rotation offset can make repeated rotations O(1) without physically moving array elements.
