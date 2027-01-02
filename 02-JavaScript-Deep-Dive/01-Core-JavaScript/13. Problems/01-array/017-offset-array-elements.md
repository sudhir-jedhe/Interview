# **offset-array-elements – Rotate Array Elements**

## **1. Problem Statement**

Given an array and an offset, rotate the array by moving elements from the beginning to the end.

- Positive offset: Move the first `offset` elements to the end.
- Negative offset: Move elements from the end to the beginning.

**Input:**

```javascript
const elements = [1, 2, 3, 4, 5];
const offset = 2;
```

**Output:**

```javascript
[3, 4, 5, 1, 2];
```

### **Negative offset**

**Input:**

```javascript
const elements = [1, 2, 3, 4, 5];
const offset = -2;
```

**Output:**

```javascript
[4, 5, 1, 2, 3];
```

## **2. Explanation of your code**

```javascript
const offsetArrayElements = (elements, offset) => [
  ...elements.slice(offset),
  ...elements.slice(0, offset),
];
```

There are three important operations:

1. `slice(offset)` extracts elements from the offset index to the end.
2. `slice(0, offset)` extracts elements from the beginning up to the offset index.
3. Spread syntax combines both arrays into a new array.

### **Step-by-step execution**

```javascript
const elements = [1, 2, 3, 4, 5];
const offset = 2;
```

**First operation:**

```javascript
elements.slice(2);
// [3, 4, 5]
```

**Second operation:**

```javascript
elements.slice(0, 2);
// [1, 2]
```

**Combine:**

```javascript
[...elements.slice(2), ...elements.slice(0, 2)];
// [3, 4, 5, 1, 2]
```

### **Negative offset execution**

```javascript
elements.slice(-2);
// [4, 5]

elements.slice(0, -2);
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
offsetArrayElements([1, 2, 3, 4, 5], 7);
// [3, 4, 5, 1, 2]
```

This happens because `slice(7)` returns an empty array, while `slice(0, 7)` returns the entire array.

We should normalize the offset using modulo.

## **4. Optimized solution using modulo (Recommended)**

### **Implementation**

```javascript
function offsetArrayElements(elements, offset) {
  const arrayLength = elements.length;

  if (arrayLength === 0) return [];

  const normalizedOffset = ((offset % arrayLength) + arrayLength) % arrayLength;

  return [
    ...elements.slice(normalizedOffset),
    ...elements.slice(0, normalizedOffset),
  ];
}

console.log(offsetArrayElements([1, 2, 3, 4, 5], 2));
// [3, 4, 5, 1, 2]

console.log(offsetArrayElements([1, 2, 3, 4, 5], -2));
// [4, 5, 1, 2, 3]

console.log(offsetArrayElements([1, 2, 3, 4, 5], 7));
// [3, 4, 5, 1, 2]

console.log(offsetArrayElements([1, 2, 3, 4, 5], -7));
// [4, 5, 1, 2, 3]
```

### **Understanding modulo normalization**

```javascript
const normalizedOffset = ((offset % arrayLength) + arrayLength) % arrayLength;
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

This ensures the offset always falls within the range `0` to `arrayLength - 1`.

**Complexity:**

- Time: O(n)
- Space: O(n) for the resulting array.
- Original array remains unchanged.

For production use, also validate that the offset is a finite integer if decimal values, `NaN`, or `Infinity` should be rejected.

## **5. Alternative approaches**

### **Approach 1: Using&#x20;**`splice()`

```javascript
function offsetArrayElements(elements, offset) {
  const rotatedElements = [...elements];

  if (rotatedElements.length === 0) return rotatedElements;

  const normalizedOffset =
    ((offset % rotatedElements.length) + rotatedElements.length) %
    rotatedElements.length;

  const removedElements = rotatedElements.splice(0, normalizedOffset);

  rotatedElements.push(...removedElements);

  return rotatedElements;
}
```

- Uses a copied array.
- `splice()` removes elements from the beginning.
- `push()` adds them to the end.
- Time: O(n).
- Space: O(n).

### **Approach 2: Using a loop**

```javascript
function offsetArrayElements(elements, offset) {
  const arrayLength = elements.length;

  if (arrayLength === 0) return [];

  const normalizedOffset = ((offset % arrayLength) + arrayLength) % arrayLength;
  const rotatedElements = [];

  for (let index = 0; index < arrayLength; index++) {
    rotatedElements.push(elements[(index + normalizedOffset) % arrayLength]);
  }

  return rotatedElements;
}
```

This solution calculates the source index for every output position.

For example:

```javascript
elements = [1, 2, 3, 4, 5];
normalizedOffset = 2;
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
function reverseRange(elements, leftIndex, rightIndex) {
  while (leftIndex < rightIndex) {
    [elements[leftIndex], elements[rightIndex]] = [
      elements[rightIndex],
      elements[leftIndex],
    ];

    leftIndex++;
    rightIndex--;
  }
}

function offsetArrayElementsInPlace(elements, offset) {
  const arrayLength = elements.length;

  if (arrayLength === 0) return elements;

  const normalizedOffset = ((offset % arrayLength) + arrayLength) % arrayLength;

  reverseRange(elements, 0, normalizedOffset - 1);
  reverseRange(elements, normalizedOffset, arrayLength - 1);
  reverseRange(elements, 0, arrayLength - 1);

  return elements;
}

const elements = [1, 2, 3, 4, 5];

console.log(offsetArrayElementsInPlace(elements, 2));
// [3, 4, 5, 1, 2]
```

**How does reversal work?**

Initial array:

```javascript
[1, 2, 3, 4, 5];
```

Step 1: Reverse first `normalizedOffset` elements.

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
const numbers = [1, 2, 3, 4, 5];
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

Move the first `shiftCount` elements to the end of the array.

**Input:**

```javascript
const numbers = [1, 2, 3, 4, 5];
const shiftCount = 2;
```

**Output:**

```javascript
[3, 4, 5, 1, 2];
```

### **Approach 1: Using&#x20;**`slice()`

```javascript
function rotateLeft(numbers, shiftCount) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return [];

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  return [
    ...numbers.slice(normalizedShift),
    ...numbers.slice(0, normalizedShift),
  ];
}

console.log(rotateLeft([1, 2, 3, 4, 5], 2));
// [3, 4, 5, 1, 2]
```

### **Approach 2: Using a loop**

```javascript
function rotateLeft(numbers, shiftCount) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return [];

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  const rotatedNumbers = [];

  for (let index = 0; index < arrayLength; index++) {
    rotatedNumbers.push(numbers[(index + normalizedShift) % arrayLength]);
  }

  return rotatedNumbers;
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

Modulo ensures rotation works even when `shiftCount` is larger than the array length.

## **2. How would you rotate an array to the right by K positions?**

### **Problem Statement**

Move the last `shiftCount` elements to the beginning.

**Input:**

```javascript
const numbers = [1, 2, 3, 4, 5];
const shiftCount = 2;
```

**Output:**

```javascript
[4, 5, 1, 2, 3];
```

### **Approach 1: Using&#x20;**`slice()`

```javascript
function rotateRight(numbers, shiftCount) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return [];

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  return [
    ...numbers.slice(arrayLength - normalizedShift),
    ...numbers.slice(0, arrayLength - normalizedShift),
  ];
}

console.log(rotateRight([1, 2, 3, 4, 5], 2));
// [4, 5, 1, 2, 3]
```

### **Approach 2: Using a loop**

```javascript
function rotateRight(numbers, shiftCount) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return [];

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  const rotatedNumbers = [];

  for (let index = 0; index < arrayLength; index++) {
    rotatedNumbers.push(
      numbers[(index - normalizedShift + arrayLength) % arrayLength],
    );
  }

  return rotatedNumbers;
}
```

**Complexity:**

- Time: O(n)
- Space: O(n)

**Important relationship:**

Right rotation by `shiftCount` is equivalent to left rotation by `arrayLength - normalizedShift` (after normalizing `shiftCount`).

## **3. How would you rotate an array without using&#x20;**`slice()`**&#x20;or&#x20;**`splice()`**?**

### **Problem Statement**

Rotate an array using loops and a new result array.

**Solution:**

```javascript
function rotateLeft(numbers, shiftCount) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return [];

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  const rotatedNumbers = new Array(arrayLength);

  for (let index = 0; index < arrayLength; index++) {
    rotatedNumbers[index] = numbers[(index + normalizedShift) % arrayLength];
  }

  return rotatedNumbers;
}

console.log(rotateLeft([1, 2, 3, 4, 5], 2));
// [3, 4, 5, 1, 2]
```

### **How does it work?**

For `normalizedShift = 2`:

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
function reverseRange(numbers, leftIndex, rightIndex) {
  while (leftIndex < rightIndex) {
    [numbers[leftIndex], numbers[rightIndex]] = [
      numbers[rightIndex],
      numbers[leftIndex],
    ];

    leftIndex++;
    rightIndex--;
  }
}

function rotateLeftInPlace(numbers, shiftCount) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return numbers;

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  reverseRange(numbers, 0, normalizedShift - 1);
  reverseRange(numbers, normalizedShift, arrayLength - 1);
  reverseRange(numbers, 0, arrayLength - 1);

  return numbers;
}

const numbers = [1, 2, 3, 4, 5];

rotateLeftInPlace(numbers, 2);

console.log(numbers);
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
function rotateRightInPlace(numbers, shiftCount) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return numbers;

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  reverseRange(numbers, 0, arrayLength - 1);
  reverseRange(numbers, 0, normalizedShift - 1);
  reverseRange(numbers, normalizedShift, arrayLength - 1);

  return numbers;
}

const numbers = [1, 2, 3, 4, 5];

rotateRightInPlace(numbers, 2);

console.log(numbers);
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

Rotate a singly linked list to the right by `shiftCount` positions.

**Input:**

```plaintext
1 → 2 → 3 → 4 → 5
shiftCount = 2
```

**Output:**

```plaintext
4 → 5 → 1 → 2 → 3
```

### **Solution**

```javascript
function rotateLinkedListRight(headNode, shiftCount) {
  if (!headNode || !headNode.next || shiftCount === 0) {
    return headNode;
  }

  let listLength = 1;
  let tailNode = headNode;

  // Find length and tail
  while (tailNode.next) {
    tailNode = tailNode.next;
    listLength++;
  }

  const normalizedShift = shiftCount % listLength;

  if (normalizedShift === 0) return headNode;

  // Connect tail to head
  tailNode.next = headNode;

  // Find new tail
  let stepsToNewTail = listLength - normalizedShift - 1;
  let newTailNode = headNode;

  while (stepsToNewTail > 0) {
    newTailNode = newTailNode.next;
    stepsToNewTail--;
  }

  // Find new head and break the cycle
  const newHeadNode = newTailNode.next;
  newTailNode.next = null;

  return newHeadNode;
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
const numbers = [1, 2, 2, 3, 3, 3];
const shiftCount = 2;
```

**Output for left rotation:**

```javascript
[2, 3, 3, 3, 1, 2];
```

### **Solution**

```javascript
function rotateLeft(numbers, shiftCount) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return [];

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  const rotatedNumbers = [];

  for (let index = 0; index < arrayLength; index++) {
    rotatedNumbers.push(numbers[(index + normalizedShift) % arrayLength]);
  }

  return rotatedNumbers;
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
const sparseNumbers = [1, , 3, 4];

console.log(1 in sparseNumbers); // false
```

A normal loop that reads every position and assigns its value can convert holes into explicit `undefined`.

### **Solution: Preserve property presence**

```javascript
function rotateLeftSparse(sparseArray, shiftCount) {
  const arrayLength = sparseArray.length;

  if (arrayLength === 0) return [];

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  const rotatedArray = new Array(arrayLength);

  for (let index = 0; index < arrayLength; index++) {
    const sourceIndex = (index + normalizedShift) % arrayLength;

    if (sourceIndex in sparseArray) {
      rotatedArray[index] = sparseArray[sourceIndex];
    }
  }

  return rotatedArray;
}

const sparseNumbers = [1, , 3, 4];

const rotatedNumbers = rotateLeftSparse(sparseNumbers, 2);

console.log(rotatedNumbers);
// [3, 4, 1, <empty>]

console.log(3 in rotatedNumbers);
// false
```

### **Why use&#x20;**`in`**?**

```javascript
const sparseExample = [, undefined];

console.log(0 in sparseExample); // false
console.log(1 in sparseExample); // true
```

- A hole has no property at that index.
- Explicit `undefined` is a real property.

The `in` operator also detects inherited indexed properties. If you want to preserve only own array slots, use:

```javascript
Object.hasOwn(sparseArray, sourceIndex);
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
rotateLeftInPlace(numbers, shiftCount);
```

- O(n) time.
- O(1) auxiliary space.
- No second output array.

### **Scenario B: Original array must remain unchanged**

Use direct index mapping or slice and spread.

```javascript
function rotateLeft(numbers, shiftCount) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return [];

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  const rotatedNumbers = new Array(arrayLength);

  for (let index = 0; index < arrayLength; index++) {
    rotatedNumbers[index] = numbers[(index + normalizedShift) % arrayLength];
  }

  return rotatedNumbers;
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
function createRotatedView(elements) {
  let currentOffset = 0;

  return {
    rotateRight(shiftCount) {
      if (elements.length === 0) return;

      currentOffset =
        (currentOffset + (shiftCount % elements.length)) % elements.length;
    },

    get(index) {
      if (!Number.isInteger(index) || index < 0 || index >= elements.length) {
        return undefined;
      }

      return elements[
        (index - currentOffset + elements.length) % elements.length
      ];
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
function rotateMatrixClockwise(matrix) {
  const matrixSize = matrix.length;

  // Transpose matrix
  for (let rowIndex = 0; rowIndex < matrixSize; rowIndex++) {
    for (let colIndex = rowIndex + 1; colIndex < matrixSize; colIndex++) {
      [matrix[rowIndex][colIndex], matrix[colIndex][rowIndex]] = [
        matrix[colIndex][rowIndex],
        matrix[rowIndex][colIndex],
      ];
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

console.log(rotateMatrixClockwise(matrix));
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
function rotateMatrixClockwiseCopy(matrix) {
  const rowCount = matrix.length;
  const colCount = matrix[0].length;

  const rotatedMatrix = Array.from(
    { length: colCount },
    () => new Array(rowCount),
  );

  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    for (let colIndex = 0; colIndex < colCount; colIndex++) {
      rotatedMatrix[colIndex][rowCount - 1 - rowIndex] =
        matrix[rowIndex][colIndex];
    }
  }

  return rotatedMatrix;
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
function reverseArray(elements) {
  let leftIndex = 0;
  let rightIndex = elements.length - 1;

  while (leftIndex < rightIndex) {
    [elements[leftIndex], elements[rightIndex]] = [
      elements[rightIndex],
      elements[leftIndex],
    ];

    leftIndex++;
    rightIndex--;
  }

  return elements;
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
- Normalize rotations with `normalizedShift = ((shiftCount % arrayLength) + arrayLength) % arrayLength` to handle negative and oversized values.

## **1. Rotate an array using the GCD cycle method**

### **Problem Statement**

Rotate an array to the left by `K` positions using O(1) auxiliary space.

**Input:**

```javascript
const numbers = [1, 2, 3, 4, 5, 6];
const shiftCount = 2;
```

**Output:**

```javascript
[3, 4, 5, 6, 1, 2];
```

### **Solution**

```javascript
function computeGcd(firstNumber, secondNumber) {
  while (secondNumber !== 0) {
    [firstNumber, secondNumber] = [secondNumber, firstNumber % secondNumber];
  }

  return firstNumber;
}

function rotateLeftByGcdCycles(numbers, shiftCount) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return numbers;

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  const cycleCount = computeGcd(arrayLength, normalizedShift);

  for (let startIndex = 0; startIndex < cycleCount; startIndex++) {
    let currentIndex = startIndex;
    const startValue = numbers[startIndex];

    while (true) {
      let nextIndex = (currentIndex + normalizedShift) % arrayLength;

      if (nextIndex === startIndex) break;

      numbers[currentIndex] = numbers[nextIndex];
      currentIndex = nextIndex;
    }

    numbers[currentIndex] = startValue;
  }

  return numbers;
}

const numbers = [1, 2, 3, 4, 5, 6];

console.log(rotateLeftByGcdCycles(numbers, 2));
// [3, 4, 5, 6, 1, 2]
```

### **How does it work?**

For:

```javascript
numbers = [1, 2, 3, 4, 5, 6];
normalizedShift = 2;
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
const firstArray = [1, 2, 3, 4, 5];
const secondArray = [3, 4, 5, 1, 2];
```

**Output:**

```javascript
2;
```

### **Solution**

```javascript
function findMinimumRotations(firstArray, secondArray) {
  const arrayLength = firstArray.length;

  if (arrayLength !== secondArray.length) return -1;

  if (arrayLength === 0) return 0;

  for (
    let rotationOffset = 0;
    rotationOffset < arrayLength;
    rotationOffset++
  ) {
    let allElementsMatch = true;

    for (let index = 0; index < arrayLength; index++) {
      if (
        firstArray[(index + rotationOffset) % arrayLength] !==
        secondArray[index]
      ) {
        allElementsMatch = false;
        break;
      }
    }

    if (allElementsMatch) return rotationOffset;
  }

  return -1;
}

console.log(findMinimumRotations([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]));
// 2
```

**Complexity:**

- Time: O(n²)
- Space: O(1)

### **Optimized approach: String matching with KMP**

For primitive string or number sequences, search for `secondArray` inside the doubled sequence of `firstArray`.

```javascript
function findMinimumRotations(firstArray, secondArray) {
  const arrayLength = firstArray.length;

  if (arrayLength !== secondArray.length) return -1;
  if (arrayLength === 0) return 0;

  const doubledFirstArray = [...firstArray, ...firstArray];

  for (let startIndex = 0; startIndex < arrayLength; startIndex++) {
    let allElementsMatch = true;

    for (let elementIndex = 0; elementIndex < arrayLength; elementIndex++) {
      if (
        doubledFirstArray[startIndex + elementIndex] !==
        secondArray[elementIndex]
      ) {
        allElementsMatch = false;
        break;
      }
    }

    if (allElementsMatch) return startIndex;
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
const sortedRotatedNumbers = [4, 5, 6, 7, 0, 1, 2];
const targetValue = 0;
```

**Output:**

```javascript
4;
```

### **Solution: Binary search**

```javascript
function searchRotatedSortedArray(sortedRotatedNumbers, targetValue) {
  let leftIndex = 0;
  let rightIndex = sortedRotatedNumbers.length - 1;

  while (leftIndex <= rightIndex) {
    const middleIndex = Math.floor((leftIndex + rightIndex) / 2);

    if (sortedRotatedNumbers[middleIndex] === targetValue) {
      return middleIndex;
    }

    // Left half is sorted
    if (sortedRotatedNumbers[leftIndex] <= sortedRotatedNumbers[middleIndex]) {
      if (
        targetValue >= sortedRotatedNumbers[leftIndex] &&
        targetValue < sortedRotatedNumbers[middleIndex]
      ) {
        rightIndex = middleIndex - 1;
      } else {
        leftIndex = middleIndex + 1;
      }
    } else {
      // Right half is sorted
      if (
        targetValue > sortedRotatedNumbers[middleIndex] &&
        targetValue <= sortedRotatedNumbers[rightIndex]
      ) {
        leftIndex = middleIndex + 1;
      } else {
        rightIndex = middleIndex - 1;
      }
    }
  }

  return -1;
}

console.log(searchRotatedSortedArray([4, 5, 6, 7, 0, 1, 2], 0));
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

When `sortedRotatedNumbers[leftIndex] === sortedRotatedNumbers[middleIndex] === sortedRotatedNumbers[rightIndex]`, shrink the search boundaries:

```javascript
leftIndex++;
rightIndex--;
```

This duplicate-aware version can degrade to O(n) in the worst case.

## **4. Find the rotation count of a sorted rotated array**

### **Problem Statement**

Given a sorted array that has been rotated, find how many positions it was rotated to the right.

**Input:**

```javascript
const sortedRotatedNumbers = [4, 5, 6, 7, 0, 1, 2];
```

**Output:**

```javascript
4;
```

The smallest element is `0`, located at index `4`. Therefore, the array was rotated right by 4 positions.

### **Solution: Binary search**

```javascript
function findRotationCount(sortedRotatedNumbers) {
  const arrayLength = sortedRotatedNumbers.length;

  if (arrayLength === 0) return 0;

  let leftIndex = 0;
  let rightIndex = arrayLength - 1;

  while (leftIndex <= rightIndex) {
    // Array is already sorted
    if (sortedRotatedNumbers[leftIndex] <= sortedRotatedNumbers[rightIndex]) {
      return leftIndex;
    }

    const middleIndex = Math.floor((leftIndex + rightIndex) / 2);
    const nextIndex = (middleIndex + 1) % arrayLength;
    const previousIndex = (middleIndex - 1 + arrayLength) % arrayLength;

    // Minimum element found
    if (
      sortedRotatedNumbers[middleIndex] <= sortedRotatedNumbers[nextIndex] &&
      sortedRotatedNumbers[middleIndex] <= sortedRotatedNumbers[previousIndex]
    ) {
      return middleIndex;
    }

    if (sortedRotatedNumbers[middleIndex] <= sortedRotatedNumbers[rightIndex]) {
      rightIndex = middleIndex - 1;
    } else {
      leftIndex = middleIndex + 1;
    }
  }

  return 0;
}

console.log(findRotationCount([4, 5, 6, 7, 0, 1, 2]));
// 4
```

**Complexity:**

- Time: O(log n), assuming distinct elements.
- Space: O(1).

**Important:** With duplicate values, finding the minimum can require O(n) in the worst case because binary search may not be able to determine which half contains the minimum.

## **5. Rotate an array by K positions using a deque**

### **Problem Statement**

A deque (double-ended queue) supports insertion and removal from both ends.

For right rotation by `shiftCount`:

1. Remove the last element.
2. Insert it at the beginning.
3. Repeat `shiftCount` times.

**Input:**

```javascript
const numbers = [1, 2, 3, 4, 5];
const shiftCount = 2;
```

**Output:**

```javascript
[4, 5, 1, 2, 3];
```

### **Solution: Using a simple JavaScript array**

```javascript
function rotateRightWithDeque(numbers, shiftCount) {
  const dequeItems = [...numbers];
  const arrayLength = dequeItems.length;

  if (arrayLength === 0) return [];

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  for (let stepIndex = 0; stepIndex < normalizedShift; stepIndex++) {
    const lastElement = dequeItems.pop();
    dequeItems.unshift(lastElement);
  }

  return dequeItems;
}

console.log(rotateRightWithDeque([1, 2, 3, 4, 5], 2));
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

    const backIndex = (this.front + this.size) % this.capacity;

    this.items[backIndex] = value;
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

    const backIndex = (this.front + this.size - 1) % this.capacity;
    const value = this.items[backIndex];

    this.items[backIndex] = undefined;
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
      (_unusedItem, offsetIndex) =>
        this.items[(this.front + offsetIndex) % this.capacity],
    );
  }
}
```

Now rotation can use O(1) deque operations:

```javascript
function rotateRightWithDeque(numbers, shiftCount) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return [];

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  const deque = new Deque(arrayLength);

  for (const element of numbers) {
    deque.pushBack(element);
  }

  for (let stepIndex = 0; stepIndex < normalizedShift; stepIndex++) {
    deque.pushFront(deque.popBack());
  }

  return deque.toArray();
}

console.log(rotateRightWithDeque([1, 2, 3, 4, 5], 2));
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
function rotateMatrix180(matrix) {
  const matrixSize = matrix.length;
  const totalCells = matrixSize * matrixSize;

  for (let cellIndex = 0; cellIndex < Math.floor(totalCells / 2); cellIndex++) {
    const firstRowIndex = Math.floor(cellIndex / matrixSize);
    const firstColIndex = cellIndex % matrixSize;

    const oppositeCellIndex = totalCells - 1 - cellIndex;

    const secondRowIndex = Math.floor(oppositeCellIndex / matrixSize);
    const secondColIndex = oppositeCellIndex % matrixSize;

    [
      matrix[firstRowIndex][firstColIndex],
      matrix[secondRowIndex][secondColIndex],
    ] = [
      matrix[secondRowIndex][secondColIndex],
      matrix[firstRowIndex][firstColIndex],
    ];
  }

  return matrix;
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

console.log(rotateMatrix180(matrix));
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
function rotateMatrix90Anticlockwise(matrix) {
  const matrixSize = matrix.length;

  // Step 1: Transpose
  for (let rowIndex = 0; rowIndex < matrixSize; rowIndex++) {
    for (let colIndex = rowIndex + 1; colIndex < matrixSize; colIndex++) {
      [matrix[rowIndex][colIndex], matrix[colIndex][rowIndex]] = [
        matrix[colIndex][rowIndex],
        matrix[rowIndex][colIndex],
      ];
    }
  }

  // Step 2: Reverse each column
  for (let colIndex = 0; colIndex < matrixSize; colIndex++) {
    let topRowIndex = 0;
    let bottomRowIndex = matrixSize - 1;

    while (topRowIndex < bottomRowIndex) {
      [matrix[topRowIndex][colIndex], matrix[bottomRowIndex][colIndex]] = [
        matrix[bottomRowIndex][colIndex],
        matrix[topRowIndex][colIndex],
      ];

      topRowIndex++;
      bottomRowIndex--;
    }
  }

  return matrix;
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

console.log(rotateMatrix90Anticlockwise(matrix));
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
      (_unusedItem, offsetIndex) =>
        this.queue[(this.front + offsetIndex) % this.capacity],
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
    const writeIndex = (this.head + this.size) % this.capacity;

    if (this.size === this.capacity) {
      // Overwrite oldest element
      this.buffer[this.head] = value;

      // Advance oldest-element pointer
      this.head = (this.head + 1) % this.capacity;

      return { overwritten: true };
    }

    this.buffer[writeIndex] = value;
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
      (_unusedItem, offsetIndex) =>
        this.buffer[(this.head + offsetIndex) % this.capacity],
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
const numbers = [1, 2, 3, 4, 5, 6];
const shiftCount = 2;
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
function rotateLeftByReversal(numbers, shiftCount) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return numbers;

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  function reverseSegment(leftIndex, rightIndex) {
    while (leftIndex < rightIndex) {
      [numbers[leftIndex], numbers[rightIndex]] = [
        numbers[rightIndex],
        numbers[leftIndex],
      ];

      leftIndex++;
      rightIndex--;
    }
  }

  reverseSegment(0, normalizedShift - 1);
  reverseSegment(normalizedShift, arrayLength - 1);
  reverseSegment(0, arrayLength - 1);

  return numbers;
}
```

**Complexity:**

- Time: O(n).
- Space: O(1).

### **Approach 2: Juggling algorithm**

The juggling algorithm divides the array into `gcd(n, k)` independent cycles.

```javascript
function rotateLeftByJuggling(numbers, shiftCount) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return numbers;

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  function computeGcd(firstNumber, secondNumber) {
    while (secondNumber !== 0) {
      [firstNumber, secondNumber] = [secondNumber, firstNumber % secondNumber];
    }

    return firstNumber;
  }

  const cycleCount = computeGcd(arrayLength, normalizedShift);

  for (let startIndex = 0; startIndex < cycleCount; startIndex++) {
    let currentIndex = startIndex;
    const startValue = numbers[startIndex];

    while (true) {
      const nextIndex = (currentIndex + normalizedShift) % arrayLength;

      if (nextIndex === startIndex) break;

      numbers[currentIndex] = numbers[nextIndex];
      currentIndex = nextIndex;
    }

    numbers[currentIndex] = startValue;
  }

  return numbers;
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
function rotateLeftByCyclicReplacement(numbers, shiftCount) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return numbers;

  const normalizedShift =
    ((shiftCount % arrayLength) + arrayLength) % arrayLength;

  let movedCount = 0;

  for (let startIndex = 0; movedCount < arrayLength; startIndex++) {
    let currentIndex = startIndex;
    let carriedValue = numbers[currentIndex];

    do {
      const nextIndex =
        (currentIndex - normalizedShift + arrayLength) % arrayLength;

      [numbers[nextIndex], carriedValue] = [carriedValue, numbers[nextIndex]];

      currentIndex = nextIndex;
      movedCount++;
    } while (currentIndex !== startIndex);
  }

  return numbers;
}

const numbers = [1, 2, 3, 4, 5, 6];

console.log(rotateLeftByCyclicReplacement(numbers, 2));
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
