# **Swap Variable in JavaScript**

Swapping means exchanging the values of two variables or two array elements.

Your examples demonstrate four approaches:

1. Temporary variable.
2. Array destructuring.
3. Addition and subtraction.
4. XOR bitwise operator.

Let's understand each approach and their interview trade-offs.

## **1. Problem Statement**

Given two variables or two array elements, exchange their values without losing either original value.

**Input:**

```javascript
let firstValue = 3;
let secondValue = 5;
```

**Output:**

```javascript
firstValue = 5;
secondValue = 3;
```

## **2. Approach 1: Using a temporary variable**

Recommended for general logic

```javascript
let firstValue = 3;
let secondValue = 5;

let temporaryValue = firstValue;

firstValue = secondValue;
secondValue = temporaryValue;

console.log(firstValue); // 5
console.log(secondValue); // 3
```

**Explanation:**

| Step                            | firstValue | secondValue | temporaryValue |
| ------------------------------- | ---------- | ----------- | -------------- |
| Initial                         | 3          | 5           | -              |
| `temporaryValue = firstValue`   | 3          | 5           | 3              |
| `firstValue = secondValue`      | 5          | 5           | 3              |
| `secondValue = temporaryValue`  | 5          | 3           | 3              |

**Complexity:**

- Time: O(1).
- Auxiliary space: O(1).

## **3. Approach 2: Using array destructuring**

Recommended modern JavaScript approach

```javascript
let firstValue = 3;
let secondValue = 5;

[firstValue, secondValue] = [secondValue, firstValue];

console.log(firstValue); // 5
console.log(secondValue); // 3
```

**Explanation:**

JavaScript evaluates the right-hand array first and then assigns its values to the left-hand variables.

The same technique works for array elements:

```javascript
let numbers = [10, 2, 5, 12, 7];

[numbers[0], numbers[1]] = [numbers[1], numbers[0]];

console.log(numbers);
// [2, 10, 5, 12, 7]
```

**Complexity:**

- Time: O(1).
- Auxiliary space: O(1) for a fixed-size swap (conceptually, a temporary pair of values is used).

## **4. Approach 3: Using addition and subtraction**

```javascript
let firstValue = 3;
let secondValue = 5;

firstValue = firstValue + secondValue; // 8
secondValue = firstValue - secondValue; // 3
firstValue = firstValue - secondValue; // 5

console.log(firstValue); // 5
console.log(secondValue); // 3
```

**Dry run:**

| Operation                              | firstValue | secondValue |
| -------------------------------------- | ---------- | ----------- |
| Initial                                | 3          | 5           |
| `firstValue = firstValue + secondValue` | 8          | 5           |
| `secondValue = firstValue - secondValue` | 8          | 3           |
| `firstValue = firstValue - secondValue` | 5          | 3           |

**Limitations:**

- Can lose precision with large JavaScript Numbers.
- Does not work as intended for strings.
- Can produce unexpected results with floating-point values.
- BigInt requires both operands to be BigInt.

**Complexity:**

- Time: O(1).
- Auxiliary space: O(1).

This approach is mainly useful as an arithmetic interview exercise, not as a production recommendation.

## **5. Approach 4: Using XOR bitwise operator**

```javascript
let firstValue = 20;
let secondValue = 60;

firstValue = firstValue ^ secondValue;
secondValue = firstValue ^ secondValue;
firstValue = firstValue ^ secondValue;

console.log(firstValue); // 60
console.log(secondValue); // 20
```

**Explanation:**

XOR has three important properties:

```javascript
firstValue ^ (firstValue === 0);
firstValue ^ (0 === firstValue);
firstValue ^ secondValue ^ (secondValue === firstValue);
```

Dry run:

| Operation                              | firstValue | secondValue |
| -------------------------------------- | ---------- | ----------- |
| Initial                                | 20         | 60          |
| `firstValue = firstValue ^ secondValue` | 40         | 60          |
| `secondValue = firstValue ^ secondValue` | 40         | 20          |
| `firstValue = firstValue ^ secondValue` | 60         | 20          |

**Important JavaScript limitation:**

JavaScript bitwise operators convert Number operands to signed 32-bit integers.

Therefore, XOR swapping is unsuitable for arbitrary JavaScript Numbers, decimal values, or large integers.

For BigInt, XOR works with BigInt operands:

```javascript
let firstBigInt = 20n;
let secondBigInt = 60n;

firstBigInt ^= secondBigInt;
secondBigInt ^= firstBigInt;
firstBigInt ^= secondBigInt;

console.log(firstBigInt); // 60n
console.log(secondBigInt); // 20n
```

**Complexity:**

- Time: O(1).
- Auxiliary space: O(1).

## **6. Compare all four approaches**

| Approach             | Time | Extra space | Recommendation      |
| -------------------- | ---- | ----------- | ------------------- |
| Temporary variable   | O(1) | O(1)        | Excellent           |
| Destructuring        | O(1) | O(1)        | Excellent           |
| Addition/subtraction | O(1) | O(1)        | Avoid in production |
| XOR                  | O(1) | O(1)        | Avoid in production |

**My recommendation:** Use a temporary variable when explaining the basic algorithm and destructuring in modern JavaScript.

## **7. Important interview follow-up questions**

### **Q1. How would you swap two array elements dynamically?**

```javascript
function swapElements(items, firstIndex, secondIndex) {
  if (
    !Number.isInteger(firstIndex) ||
    !Number.isInteger(secondIndex) ||
    firstIndex < 0 ||
    secondIndex < 0 ||
    firstIndex >= items.length ||
    secondIndex >= items.length
  ) {
    return items;
  }

  [items[firstIndex], items[secondIndex]] = [
    items[secondIndex],
    items[firstIndex],
  ];

  return items;
}

console.log(swapElements([10, 20, 30, 40], 1, 3));
// [10, 40, 30, 20]
```

### **Q2. How would you swap the first and last elements?**

```javascript
function swapFirstAndLast(items) {
  if (items.length < 2) return items;

  [items[0], items[items.length - 1]] = [items[items.length - 1], items[0]];

  return items;
}

console.log(swapFirstAndLast([10, 20, 30, 40]));
// [40, 20, 30, 10]
```

### **Q3. How would you reverse an array using swapping?**

Use two pointers.

```javascript
function reverseArray(items) {
  let leftPointer = 0;
  let rightPointer = items.length - 1;

  while (leftPointer < rightPointer) {
    [items[leftPointer], items[rightPointer]] = [
      items[rightPointer],
      items[leftPointer],
    ];

    leftPointer++;
    rightPointer--;
  }

  return items;
}

console.log(reverseArray([1, 2, 3, 4, 5]));
// [5, 4, 3, 2, 1]
```

Complexity: O(n) time and O(1) auxiliary space.

### **Q4. How would you swap two variables without destructuring or a temporary variable?**

You can use addition/subtraction or XOR, but both have type and precision limitations in JavaScript.

For general values, a temporary variable is the safer solution.

### **Q5. What happens when both indexes are the same?**

```javascript
let numbers = [10, 20, 30];

[numbers[1], numbers[1]] = [numbers[1], numbers[1]];

console.log(numbers);
// [10, 20, 30]
```

Nothing changes.

### **Q6. How would you swap two object property values?**

```javascript
const user = {
  firstName: "John",
  lastName: "Smith",
};

[user.firstName, user.lastName] = [user.lastName, user.firstName];

console.log(user);

// {
//   firstName: "Smith",
//   lastName: "John"
// }
```

### **Q7. How would you swap two variables containing objects?**

```javascript
let firstObject = { id: 1 };
let secondObject = { id: 2 };

[firstObject, secondObject] = [secondObject, firstObject];

console.log(firstObject); // { id: 2 }
console.log(secondObject); // { id: 1 }
```

This swaps references, not the contents of the objects.

## **8. Practice problems**

Try implementing these without looking at the solutions.

**Practice checklist**

0/8 completed

1\. Swap two variables without using destructuring.

2\. Swap two array elements using a temporary variable.

3\. Swap the first and last elements without mutating the original array.

4\. Reverse an array using two-pointer swapping.

5\. Move all zeros to the end using swapping.

6\. Sort an array using selection sort and swapping.

7\. Implement bubble sort using swapping.

8\. Rotate an array using reversal and swapping.

**Senior interview takeaway:** Swapping is a fundamental operation used in reverse arrays, selection sort, bubble sort, partitioning in quicksort, and two-pointer algorithms. Understand both the operation and when in-place mutation is appropriate.

# **8 JavaScript Coding Problems – Swap Variable**

These problems build from basic swapping to two-pointer techniques and sorting algorithms.

For each problem, we'll cover the problem statement, input, output, explanation, JavaScript solution, and complexity.

## **1. Swap two variables without using destructuring**

**Problem Statement:** Exchange two variable values without using array destructuring.

**Input:**

```javascript
let firstValue = 10;
let secondValue = 20;
```

**Output:**

```javascript
firstValue = 20;
secondValue = 10;
```

**Solution:**

```javascript
function swapValues(firstValue, secondValue) {
  let temporaryValue = firstValue;
  firstValue = secondValue;
  secondValue = temporaryValue;

  return [firstValue, secondValue];
}

console.log(swapValues(10, 20));
// [20, 10]
```

**Explanation:**

1. Store `firstValue` in `temporaryValue`.
2. Assign `secondValue` to `firstValue`.
3. Assign `temporaryValue` to `secondValue`.

**Complexity:**

- Time: O(1).
- Auxiliary space: O(1).

**Interview point:** This works with numbers, strings, booleans, and object references.

## **2. Swap two array elements using a temporary variable**

**Problem Statement:** Swap two elements at given indexes without using destructuring.

**Input:**

```javascript
const numbers = [10, 20, 30, 40, 50];

swapElements(numbers, 1, 3);
```

**Output:**

```javascript
[10, 40, 30, 20, 50];
```

**Solution:**

```javascript
function swapElements(numbers, firstIndex, secondIndex) {
  if (
    !Number.isInteger(firstIndex) ||
    !Number.isInteger(secondIndex) ||
    firstIndex < 0 ||
    secondIndex < 0 ||
    firstIndex >= numbers.length ||
    secondIndex >= numbers.length
  ) {
    return numbers;
  }

  const temporaryValue = numbers[firstIndex];
  numbers[firstIndex] = numbers[secondIndex];
  numbers[secondIndex] = temporaryValue;

  return numbers;
}

const numbers = [10, 20, 30, 40, 50];

console.log(swapElements(numbers, 1, 3));
// [10, 40, 30, 20, 50]
```

**Explanation:**

- `temporaryValue = numbers[1]` stores `20`.
- `numbers[1] = numbers[3]` assigns `40`.
- `numbers[3] = temporaryValue` assigns `20`.

**Complexity:**

- Time: O(1).
- Auxiliary space: O(1).

**Important:** This modifies the original array.

## **3. Swap the first and last elements without mutating the original array**

**Problem Statement:** Create a new array with the first and last elements exchanged.

**Input:**

```javascript
const numbers = [10, 20, 30, 40, 50];
```

**Output:**

```javascript
[50, 20, 30, 40, 10];
```

**Solution:**

```javascript
function swapFirstAndLast(numbers) {
  if (numbers.length < 2) {
    return [...numbers];
  }

  const copiedNumbers = [...numbers];

  const temporaryValue = copiedNumbers[0];
  copiedNumbers[0] = copiedNumbers[copiedNumbers.length - 1];
  copiedNumbers[copiedNumbers.length - 1] = temporaryValue;

  return copiedNumbers;
}

const numbers = [10, 20, 30, 40, 50];

console.log(swapFirstAndLast(numbers));
// [50, 20, 30, 40, 10]

console.log(numbers);
// [10, 20, 30, 40, 50]
```

**Explanation:**

1. Copy the original array using spread syntax.
2. Swap the first and last elements in the copy.
3. Return the copied array.

**Complexity:**

- Time: O(n).
- Auxiliary space: O(n) for the new array.

**Interview follow-up:** Why is spread syntax a shallow copy?

Because nested objects and arrays still share references with the original array.

## **4. Reverse an array using two-pointer swapping**

**Problem Statement:** Reverse an array in place using two pointers.

**Input:**

```javascript
[1, 2, 3, 4, 5];
```

**Output:**

```javascript
[5, 4, 3, 2, 1];
```

**Solution:**

```javascript
function reverseArray(numbers) {
  let leftPointer = 0;
  let rightPointer = numbers.length - 1;

  while (leftPointer < rightPointer) {
    const temporaryValue = numbers[leftPointer];

    numbers[leftPointer] = numbers[rightPointer];
    numbers[rightPointer] = temporaryValue;

    leftPointer++;
    rightPointer--;
  }

  return numbers;
}

console.log(reverseArray([1, 2, 3, 4, 5]));
// [5, 4, 3, 2, 1]
```

**Dry run:**

Compare 7 and 6 → swap

Scan → left to right: positions 1–7Fixed suffix grows ← from the right edge

Pass 1Comparison 1 of 61 swap

6

7

5

4

3

2

1

1

2

3

4

5

6

7

Swap

Result: 6, 7; 7 moves one place right

Sorting step

ShufflePlayStepFinish pass

Give feedback

The visualization above illustrates adjacent swaps in bubble sort; for this problem, the actual two-pointer swaps are:

| Step    | Left | Right | Array         |
| ------- | ---- | ----- | ------------- |
| Initial | 0    | 4     | `[1,2,3,4,5]` |
| 1       | 0    | 4     | `[5,2,3,4,1]` |
| 2       | 1    | 3     | `[5,4,3,2,1]` |
| End     | 2    | 2     | `[5,4,3,2,1]` |

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).

**Interview point:** This is an in-place reversal using constant extra space.

## **5. Move all zeros to the end using swapping**

**Problem Statement:** Move all zeros to the end while maintaining the relative order of non-zero elements.

**Input:**

```javascript
[0, 1, 0, 3, 12];
```

**Output:**

```javascript
[1, 3, 12, 0, 0];
```

**Approach: Two pointers**

- `insertPosition` tracks the position where the next non-zero element belongs.
- `scanIndex` scans the array.
- When a non-zero element is found, swap it with the element at `insertPosition`.

**Solution:**

```javascript
function moveZerosToEnd(numbers) {
  let insertPosition = 0;

  for (let scanIndex = 0; scanIndex < numbers.length; scanIndex++) {
    if (numbers[scanIndex] !== 0) {
      const temporaryValue = numbers[insertPosition];
      numbers[insertPosition] = numbers[scanIndex];
      numbers[scanIndex] = temporaryValue;

      insertPosition++;
    }
  }

  return numbers;
}

console.log(moveZerosToEnd([0, 1, 0, 3, 12]));
// [1, 3, 12, 0, 0]
```

**Dry run:**

| Step    | insertPosition | scanIndex | Array          |
| ------- | -------------- | --------- | -------------- |
| Initial | 0              | -         | `[0,1,0,3,12]` |
| Find 1  | 1              | 1         | `[1,0,0,3,12]` |
| Find 3  | 2              | 3         | `[1,3,0,0,12]` |
| Find 12 | 3              | 4         | `[1,3,12,0,0]` |

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).

**Important:** This solution preserves the order of non-zero elements and modifies the original array.

## **6. Sort an array using selection sort and swapping**

**Problem Statement:** Sort an array in ascending order using selection sort.

**Input:**

```javascript
[64, 25, 12, 22, 11];
```

**Output:**

```javascript
[11, 12, 22, 25, 64];
```

**Approach:**

1. Find the minimum element in the unsorted portion.
2. Swap it with the first element of the unsorted portion.
3. Repeat until the array is sorted.

**Solution:**

```javascript
function selectionSort(numbers) {
  const arrayLength = numbers.length;

  for (let currentIndex = 0; currentIndex < arrayLength - 1; currentIndex++) {
    let minimumIndex = currentIndex;

    for (
      let searchIndex = currentIndex + 1;
      searchIndex < arrayLength;
      searchIndex++
    ) {
      if (numbers[searchIndex] < numbers[minimumIndex]) {
        minimumIndex = searchIndex;
      }
    }

    if (minimumIndex !== currentIndex) {
      const temporaryValue = numbers[currentIndex];
      numbers[currentIndex] = numbers[minimumIndex];
      numbers[minimumIndex] = temporaryValue;
    }
  }

  return numbers;
}

console.log(selectionSort([64, 25, 12, 22, 11]));
// [11, 12, 22, 25, 64]
```

Pass 1: scan the unsorted suffix

Comparison 1 of 7 comparisons0 sortedMinimum 6Comparing 3

6

3

8

2

7

1

5

4

1

2

3

4

5

6

7

8

Compare 3 with 6; the bars stay fixed while this pass scans

Drag to inspect

Shuffle + restartPlay throughStep onceFinish this pass

Give feedback

**Dry run:**

| Pass | Minimum | Array              |
| ---- | ------- | ------------------ |
| 1    | 11      | `[11,25,12,22,64]` |
| 2    | 12      | `[11,12,25,22,64]` |
| 3    | 22      | `[11,12,22,25,64]` |
| 4    | 25      | `[11,12,22,25,64]` |

**Complexity:**

- Best case: O(n²).
- Average case: O(n²).
- Worst case: O(n²).
- Auxiliary space: O(1).
- Maximum swaps: O(n).

**Interview point:** Selection sort performs at most `n - 1` swaps, making it useful when minimizing writes is important. Standard selection sort is not stable.

## **7. Implement bubble sort using swapping**

**Problem Statement:** Sort an array in ascending order by repeatedly comparing adjacent elements and swapping them when they are in the wrong order.

**Input:**

```javascript
[5, 1, 4, 2, 8];
```

**Output:**

```javascript
[1, 2, 4, 5, 8];
```

**Solution:**

```javascript
function bubbleSort(numbers) {
  const arrayLength = numbers.length;

  for (let passIndex = 0; passIndex < arrayLength - 1; passIndex++) {
    let hasSwapped = false;

    for (
      let currentIndex = 0;
      currentIndex < arrayLength - 1 - passIndex;
      currentIndex++
    ) {
      if (numbers[currentIndex] > numbers[currentIndex + 1]) {
        const temporaryValue = numbers[currentIndex];

        numbers[currentIndex] = numbers[currentIndex + 1];
        numbers[currentIndex + 1] = temporaryValue;

        hasSwapped = true;
      }
    }

    // Already sorted
    if (!hasSwapped) break;
  }

  return numbers;
}

console.log(bubbleSort([5, 1, 4, 2, 8]));
// [1, 2, 4, 5, 8]
```

**Explanation:**

- Compare adjacent elements.
- Swap when the left element is greater.
- After each pass, the largest remaining element reaches its correct position at the end.
- Stop early if no swaps occur.

Compare 5 and 2 → swap

Scan → left to right: positions 1–7Fixed suffix grows ← from the right edge

Pass 1Comparison 1 of 61 swap

2

5

7

1

6

3

4

1

2

3

4

5

6

7

Swap

Result: 2, 5; 5 moves one place right

Sorting step

ShufflePlayStepFinish pass

Give feedback

**Dry run:**

| Pass    | Array         |
| ------- | ------------- |
| Initial | `[5,1,4,2,8]` |
| 1       | `[1,4,2,5,8]` |
| 2       | `[1,2,4,5,8]` |
| 3       | `[1,2,4,5,8]` |

**Complexity:**

| Case                  | Time  |
| --------------------- | ----- |
| Best (already sorted) | O(n)  |
| Average               | O(n²) |
| Worst                 | O(n²) |

- Auxiliary space: O(1).
- Stable: Yes, when swapping only strictly greater adjacent values.

## **8. Rotate an array using reversal and swapping**

**Problem Statement:** Rotate an array to the right by `k` positions without creating another array.

**Input:**

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7];
const rotationSteps = 3;
```

**Output:**

```javascript
[5, 6, 7, 1, 2, 3, 4];
```

**Approach: Reversal algorithm**

For right rotation by `rotationSteps`:

1. Reverse the entire array.
2. Reverse the first `rotationSteps` elements.
3. Reverse the remaining elements.

**Solution:**

```javascript
function reverseRange(numbers, leftPointer, rightPointer) {
  while (leftPointer < rightPointer) {
    const temporaryValue = numbers[leftPointer];

    numbers[leftPointer] = numbers[rightPointer];
    numbers[rightPointer] = temporaryValue;

    leftPointer++;
    rightPointer--;
  }
}

function rotateArrayRight(numbers, rotationSteps) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return numbers;

  rotationSteps = ((rotationSteps % arrayLength) + arrayLength) % arrayLength;

  if (rotationSteps === 0) return numbers;

  // Step 1: Reverse entire array
  reverseRange(numbers, 0, arrayLength - 1);

  // Step 2: Reverse first rotationSteps elements
  reverseRange(numbers, 0, rotationSteps - 1);

  // Step 3: Reverse remaining elements
  reverseRange(numbers, rotationSteps, arrayLength - 1);

  return numbers;
}

console.log(rotateArrayRight([1, 2, 3, 4, 5, 6, 7], 3));
// [5, 6, 7, 1, 2, 3, 4]
```

**Dry run:**

**Initial array**

1

2

3

4

5

6

7

**Step 1: Reverse entire array**

7

6

5

4

3

2

1

**Step 2: Reverse first 3 elements**

5

6

7

4

3

2

1

**Step 3: Reverse remaining elements**

5

6

7

1

2

3

4

Final result

`[5, 6, 7, 1, 2, 3, 4]`

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).

**Important edge cases:**

```javascript
rotateArrayRight([1, 2, 3], 0);
// [1, 2, 3]

rotateArrayRight([1, 2, 3], 3);
// [1, 2, 3]

rotateArrayRight([1, 2, 3], 5);
// [2, 3, 1]

rotateArrayRight([1, 2, 3], -1);
// [2, 3, 1]
```

The modulo normalization handles rotations larger than the array length and negative rotations.

## **9. Comparison and interview revision**

| #   | Problem                          | Technique           | Time  | Extra space |
| --- | -------------------------------- | ------------------- | ----- | ----------- |
| 1   | Swap variables                   | Temporary variable  | O(1)  | O(1)        |
| 2   | Swap array elements              | Temporary variable  | O(1)  | O(1)        |
| 3   | Swap first/last without mutation | Shallow copy + swap | O(n)  | O(n)        |
| 4   | Reverse array                    | Two pointers        | O(n)  | O(1)        |
| 5   | Move zeros                       | Two pointers + swap | O(n)  | O(1)        |
| 6   | Selection sort                   | Minimum + swap      | O(n²) | O(1)        |
| 7   | Bubble sort                      | Adjacent swaps      | O(n²) | O(1)        |
| 8   | Rotate array                     | Three reversals     | O(n)  | O(1)        |

**Note:** The visual shown alongside problem 4 is a bubble-sort visualization, not a reversal visualization. Use the two-pointer dry run in the explanation for that problem.

### **Additional interview questions**

1. How would you move all negative numbers to the beginning of an array?
2. How would you partition an array around a pivot using swapping?
3. How would you sort an array containing only `0`, `1`, and `2` using the Dutch National Flag algorithm?
4. How would you find the kth-largest element using quickselect?
5. How would you rotate an array to the left using reversal?
6. How would you reverse a string using two pointers?
7. How would you check whether an array is a palindrome using swapping?
8. How would you implement quicksort using in-place partitioning?

**Key takeaway:** Master temporary-variable swapping, two-pointer swapping, and reversal. These techniques appear repeatedly in array manipulation, sorting, partitioning, and many DSA interview problems.

# **8 JavaScript DSA Problems – Swapping, Partitioning and Sorting**

These problems build on the swapping and two-pointer techniques from the previous exercises.

We'll cover:

1. Moving negative numbers.
2. Partitioning around a pivot.
3. Dutch National Flag algorithm.
4. Quickselect for kth-largest.
5. Left rotation using reversal.
6. String reversal using two pointers.
7. Array palindrome checking.
8. Quicksort using in-place partitioning.

## **1. How would you move all negative numbers to the beginning of an array?**

**Problem Statement:** Rearrange an array so that all negative numbers appear before non-negative numbers.

The order of elements does not need to be preserved.

**Input:**

```javascript
[1, -2, 3, -4, 5, -6];
```

**Output:**

```javascript
[-6, -2, -4, 1, 5, 3];
```

### **Approach: Two pointers**

- `leftPointer` searches for a non-negative number.
- `rightPointer` searches for a negative number.
- Swap them when both are found.

**Solution:**

```javascript
function moveNegativesToFront(numbers) {
  let leftPointer = 0;
  let rightPointer = numbers.length - 1;

  while (leftPointer < rightPointer) {
    // Find a non-negative value from the left
    while (leftPointer < rightPointer && numbers[leftPointer] < 0) {
      leftPointer++;
    }

    // Find a negative value from the right
    while (leftPointer < rightPointer && numbers[rightPointer] >= 0) {
      rightPointer--;
    }

    if (leftPointer < rightPointer) {
      const temporaryValue = numbers[leftPointer];
      numbers[leftPointer] = numbers[rightPointer];
      numbers[rightPointer] = temporaryValue;

      leftPointer++;
      rightPointer--;
    }
  }

  return numbers;
}

console.log(moveNegativesToFront([1, -2, 3, -4, 5, -6]));
// [-6, -2, -4, 3, 5, 1]
```

**Explanation:**

The algorithm places negative numbers on the left and non-negative numbers on the right.

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).
- In-place: Yes.
- Stable: No.

**Alternative: Preserve original order**

If the interviewer requires stable partitioning:

```javascript
function moveNegativesStable(numbers) {
  return [
    ...numbers.filter((number) => number < 0),
    ...numbers.filter((number) => number >= 0),
  ];
}

console.log(moveNegativesStable([1, -2, 3, -4, 5, -6]));
// [-2, -4, -6, 1, 3, 5]
```

Complexity: O(n) time and O(n) extra space.

**Interview follow-up:** How would you move zeros to the end while preserving the relative order of all non-zero elements? Use the same stable two-pointer idea as the earlier move-zeros problem.

## **2. How would you partition an array around a pivot using swapping?**

**Problem Statement:** Rearrange an array so that:

- Values smaller than the pivot appear on the left.
- Values greater than or equal to the pivot appear on the right.

**Input:**

```javascript
const numbers = [9, 3, 7, 1, 8, 2, 5];
const pivotValue = 5;
```

**Output (one possible result):**

```javascript
[3, 1, 2, 5, 8, 7, 9];
```

### **Approach: Lomuto partition**

Use two pointers:

- `smallerBoundaryIndex` tracks the boundary of values smaller than the pivot.
- `scanIndex` scans the array.

**Solution:**

```javascript
function partitionAroundPivot(numbers, pivotValue) {
  let smallerBoundaryIndex = 0;

  for (let scanIndex = 0; scanIndex < numbers.length; scanIndex++) {
    if (numbers[scanIndex] < pivotValue) {
      const temporaryValue = numbers[smallerBoundaryIndex];
      numbers[smallerBoundaryIndex] = numbers[scanIndex];
      numbers[scanIndex] = temporaryValue;

      smallerBoundaryIndex++;
    }
  }

  return smallerBoundaryIndex;
}

const numbers = [9, 3, 7, 1, 8, 2, 5];

const partitionIndex = partitionAroundPivot(numbers, 5);

console.log(numbers);
// [3, 1, 2, 9, 8, 7, 5]

console.log(partitionIndex);
// 3
```

**Explanation:**

After partitioning:

- Indexes `0` through `2` contain values smaller than `5`.
- Index `3` onward contains values greater than or equal to `5`.
- The pivot itself is not necessarily placed at the boundary.

If you want the pivot itself placed in its final sorted position, use a Lomuto partition with the pivot at the end:

```javascript
function partitionAroundLastElement(numbers, lowIndex, highIndex) {
  const pivotValue = numbers[highIndex];
  let smallerBoundaryIndex = lowIndex;

  for (let scanIndex = lowIndex; scanIndex < highIndex; scanIndex++) {
    if (numbers[scanIndex] <= pivotValue) {
      [numbers[smallerBoundaryIndex], numbers[scanIndex]] = [
        numbers[scanIndex],
        numbers[smallerBoundaryIndex],
      ];
      smallerBoundaryIndex++;
    }
  }

  [numbers[smallerBoundaryIndex], numbers[highIndex]] = [
    numbers[highIndex],
    numbers[smallerBoundaryIndex],
  ];

  return smallerBoundaryIndex;
}

const sampleNumbers = [9, 3, 7, 1, 8, 2, 5];

const partitionBoundaryIndex = partitionAroundLastElement(
  sampleNumbers,
  0,
  sampleNumbers.length - 1
);

console.log(sampleNumbers);
// [3, 1, 2, 5, 8, 9, 7]

console.log(partitionBoundaryIndex);
// 3
```

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).

**Interview point:** Partitioning is the key operation behind Quickselect and Quicksort.

## **3. How would you sort an array containing only 0, 1, and 2 using the Dutch National Flag algorithm?**

**Problem Statement:** Sort an array containing only `0`, `1`, and `2` in ascending order without using a built-in sorting method.

**Input:**

```javascript
[2, 0, 2, 1, 1, 0];
```

**Output:**

```javascript
[0, 0, 1, 1, 2, 2];
```

### **Approach: Three pointers**

Maintain three regions:

| Pointer       | Purpose           |
| ------------- | ----------------- |
| `lowPointer`  | Boundary of zeros |
| `midPointer`  | Current element   |
| `highPointer` | Boundary of twos  |

The rules:

1. If `numbers[midPointer] === 0`, swap `lowPointer` and `midPointer`, then increment both.
2. If `numbers[midPointer] === 1`, increment `midPointer`.
3. If `numbers[midPointer] === 2`, swap `midPointer` and `highPointer`, then decrement `highPointer`.

**Solution:**

```javascript
function sortZeroOneTwo(numbers) {
  let lowPointer = 0;
  let midPointer = 0;
  let highPointer = numbers.length - 1;

  while (midPointer <= highPointer) {
    if (numbers[midPointer] === 0) {
      [numbers[lowPointer], numbers[midPointer]] = [
        numbers[midPointer],
        numbers[lowPointer],
      ];

      lowPointer++;
      midPointer++;
    } else if (numbers[midPointer] === 1) {
      midPointer++;
    } else if (numbers[midPointer] === 2) {
      [numbers[midPointer], numbers[highPointer]] = [
        numbers[highPointer],
        numbers[midPointer],
      ];

      highPointer--;
    } else {
      throw new Error("Array must contain only 0, 1, and 2");
    }
  }

  return numbers;
}

console.log(sortZeroOneTwo([2, 0, 2, 1, 1, 0]));
// [0, 0, 1, 1, 2, 2]
```

**Dry run:**

| Step      | lowPointer | midPointer | highPointer | Array           |
| --------- | ---------- | ---------- | ----------- | --------------- |
| Initial   | 0          | 0          | 5           | `[2,0,2,1,1,0]` |
| Swap 2    | 0          | 0          | 4           | `[0,0,2,1,1,2]` |
| Process 0 | 1          | 1          | 4           | `[0,0,2,1,1,2]` |
| Process 0 | 2          | 2          | 4           | `[0,0,2,1,1,2]` |
| Swap 2    | 2          | 2          | 3           | `[0,0,1,1,2,2]` |
| Process 1 | 2          | 3          | 3           | `[0,0,1,1,2,2]` |
| Process 1 | 2          | 4          | 3           | `[0,0,1,1,2,2]` |

At the final step, `midPointer` exceeds `highPointer`, so the algorithm stops.

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).
- In-place: Yes.
- Stable: No.

**Interview takeaway:** This is better than comparison sorting for this restricted input because it sorts in one pass.

## **4. How would you find the kth-largest element using Quickselect?**

**Problem Statement:** Find the kth-largest element without fully sorting the array.

**Input:**

```javascript
const numbers = [3, 2, 1, 5, 6, 4];
const kthPosition = 2;
```

**Output:**

```plaintext
5
```

Sorted descending:

```javascript
[6, 5, 4, 3, 2, 1];
```

The second-largest element is `5`.

### **Approach: Quickselect**

Quickselect uses the partitioning technique from Quicksort but only processes the partition containing the required element.

For kth-largest, convert the position to an ascending-order index:

\\[ targetIndex = n-k \\]

For `n = 6` and `k = 2`:

\\[ targetIndex = 6-2=4 \\]

**Solution:**

```javascript
function findKthLargest(numbers, kthPosition) {
  const arrayLength = numbers.length;

  if (
    !Number.isInteger(kthPosition) ||
    kthPosition < 1 ||
    kthPosition > arrayLength
  ) {
    throw new Error("Invalid kthPosition");
  }

  const targetIndex = arrayLength - kthPosition;

  let leftPointer = 0;
  let rightPointer = arrayLength - 1;

  while (leftPointer <= rightPointer) {
    const partitionIndex = partitionRange(numbers, leftPointer, rightPointer);

    if (partitionIndex === targetIndex) {
      return numbers[partitionIndex];
    }

    if (partitionIndex < targetIndex) {
      leftPointer = partitionIndex + 1;
    } else {
      rightPointer = partitionIndex - 1;
    }
  }
}

function partitionRange(numbers, lowIndex, highIndex) {
  const pivotValue = numbers[highIndex];
  let smallerBoundaryIndex = lowIndex;

  for (let scanIndex = lowIndex; scanIndex < highIndex; scanIndex++) {
    if (numbers[scanIndex] <= pivotValue) {
      [numbers[smallerBoundaryIndex], numbers[scanIndex]] = [
        numbers[scanIndex],
        numbers[smallerBoundaryIndex],
      ];
      smallerBoundaryIndex++;
    }
  }

  [numbers[smallerBoundaryIndex], numbers[highIndex]] = [
    numbers[highIndex],
    numbers[smallerBoundaryIndex],
  ];

  return smallerBoundaryIndex;
}

const numbers = [3, 2, 1, 5, 6, 4];

console.log(findKthLargest(numbers, 2));
// 5
```

**Explanation:**

1. Convert kth-largest into an ascending target index.
2. Partition the array around a pivot.
3. If the pivot reaches the target index, return it.
4. Otherwise, continue searching only the relevant side.

**Complexity:**

| Case    | Time  |
| ------- | ----- |
| Average | O(n)  |
| Worst   | O(n²) |

- Auxiliary space: O(1) for this iterative implementation.
- The input array is modified.

**Important interview variation:**

What if duplicate values exist?

```javascript
[3, 2, 3, 1, 2, 4, 5, 5, 6];
```

For `k = 4`, counting duplicates, the answer is `4`.

For the fourth-largest _distinct_ value, the answer is `3`.

These are different problems. Clarify whether duplicates count.

**Optimization:** Randomized pivot selection helps avoid consistently poor partitions. Three-way partitioning can also improve performance when many duplicate values exist.

## **5. How would you rotate an array to the left using reversal?**

**Problem Statement:** Rotate an array to the left by `k` positions using the reversal algorithm.

**Input:**

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7];
const rotationSteps = 2;
```

**Output:**

```javascript
[3, 4, 5, 6, 7, 1, 2];
```

### **Approach: Three reversals**

For left rotation by `rotationSteps`:

1. Reverse the first `rotationSteps` elements.
2. Reverse the remaining elements.
3. Reverse the entire array.

**Solution:**

```javascript
function reverseRange(numbers, leftPointer, rightPointer) {
  while (leftPointer < rightPointer) {
    [numbers[leftPointer], numbers[rightPointer]] = [
      numbers[rightPointer],
      numbers[leftPointer],
    ];

    leftPointer++;
    rightPointer--;
  }
}

function rotateArrayLeft(numbers, rotationSteps) {
  const arrayLength = numbers.length;

  if (arrayLength === 0) return numbers;

  rotationSteps = ((rotationSteps % arrayLength) + arrayLength) % arrayLength;

  if (rotationSteps === 0) return numbers;

  // Reverse first rotationSteps elements
  reverseRange(numbers, 0, rotationSteps - 1);

  // Reverse remaining elements
  reverseRange(numbers, rotationSteps, arrayLength - 1);

  // Reverse entire array
  reverseRange(numbers, 0, arrayLength - 1);

  return numbers;
}

console.log(rotateArrayLeft([1, 2, 3, 4, 5, 6, 7], 2));
// [3, 4, 5, 6, 7, 1, 2]
```

**Dry run:**

**Initial**

1

2

3

4

5

6

7

**1. Reverse first 2**

2

1

3

4

5

6

7

**2. Reverse remaining**

2

1

7

6

5

4

3

**3. Reverse entire array**

3

4

5

6

7

1

2

Result

`[3, 4, 5, 6, 7, 1, 2]`

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).
- In-place: Yes.

**Edge cases:**

```javascript
rotateArrayLeft([1, 2, 3], 0);
// [1, 2, 3]

rotateArrayLeft([1, 2, 3], 3);
// [1, 2, 3]

rotateArrayLeft([1, 2, 3], 5);
// [3, 1, 2]

rotateArrayLeft([1, 2, 3], -1);
// [3, 1, 2]
```

## **6. How would you reverse a string using two pointers?**

**Problem Statement:** Reverse a string using two pointers and swapping.

**Input:**

```javascript
"javascript";
```

**Output:**

```javascript
"tpircsavaj";
```

JavaScript strings are immutable, so convert the string into an array first.

**Solution:**

```javascript
function reverseString(inputText) {
  const characters = Array.from(inputText);

  let leftPointer = 0;
  let rightPointer = characters.length - 1;

  while (leftPointer < rightPointer) {
    const temporaryValue = characters[leftPointer];

    characters[leftPointer] = characters[rightPointer];
    characters[rightPointer] = temporaryValue;

    leftPointer++;
    rightPointer--;
  }

  return characters.join("");
}

console.log(reverseString("javascript"));
// "tpircsavaj"
```

**Explanation:**

- Convert the string into an array of Unicode code points using `Array.from`.
- Swap the first and last elements.
- Move pointers inward.
- Join the array back into a string.

**Complexity:**

- Time: O(n).
- Auxiliary space: O(n), because a new array is created.

**Important JavaScript interview edge case:**

```javascript
console.log("😀".length);
// 2

console.log(Array.from("😀").length);
// 1
```

`Array.from` handles Unicode code points, but it does not necessarily preserve complete user-perceived characters (grapheme clusters).

For example, some accented characters and family emoji consist of multiple code points.

For grapheme-aware reversal, use `Intl.Segmenter`:

```javascript
function reverseGraphemes(inputText) {
  const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

  const graphemes = [...segmenter.segment(inputText)].map(
    (segmentData) => segmentData.segment
  );

  let leftPointer = 0;
  let rightPointer = graphemes.length - 1;

  while (leftPointer < rightPointer) {
    [graphemes[leftPointer], graphemes[rightPointer]] = [
      graphemes[rightPointer],
      graphemes[leftPointer],
    ];

    leftPointer++;
    rightPointer--;
  }

  return graphemes.join("");
}
```

## **7. How would you check whether an array is a palindrome using swapping?**

**Problem Statement:** Determine whether an array reads the same forward and backward.

**Input:**

```javascript
[1, 2, 3, 2, 1];
```

**Output:**

```plaintext
true
```

### **Approach: Two pointers**

- Start one pointer at the beginning.
- Start another pointer at the end.
- Compare both values.
- If they differ, return `false`.
- Move both pointers inward.

**Solution:**

```javascript
function isArrayPalindrome(items) {
  let leftPointer = 0;
  let rightPointer = items.length - 1;

  while (leftPointer < rightPointer) {
    if (!Object.is(items[leftPointer], items[rightPointer])) {
      return false;
    }

    leftPointer++;
    rightPointer--;
  }

  return true;
}

console.log(isArrayPalindrome([1, 2, 3, 2, 1]));
// true

console.log(isArrayPalindrome([1, 2, 3, 4]));
// false
```

**Why use&#x20;**`Object.is`**?**

It treats `NaN` as equal to itself, unlike `===`.

For ordinary numeric arrays, `===` is also a valid choice.

**Dry run:**

| Step | Left value | Right value | Result |
| ---- | ---------- | ----------- | ------ |
| 1    | 1          | 1           | Match  |
| 2    | 2          | 2           | Match  |
| 3    | 3          | 3           | Match  |

All comparisons match, so the array is a palindrome.

**Complexity:**

- Best case: O(1), if the first comparison fails.
- Worst case: O(n).
- Auxiliary space: O(1).

**Important:** Objects are compared by reference, not by their contents.

```javascript
const objectItems = [{ id: 1 }, { id: 2 }, { id: 1 }];

console.log(isArrayPalindrome(objectItems));
// false
```

To compare objects by `id`, change the comparison:

```javascript
if (items[leftPointer].id !== items[rightPointer].id) {
  return false;
}
```

## **8. How would you implement Quicksort using in-place partitioning?**

**Problem Statement:** Sort an array in ascending order using Quicksort without creating additional arrays for left and right partitions.

**Input:**

```javascript
[10, 7, 8, 9, 1, 5];
```

**Output:**

```javascript
[1, 5, 7, 8, 9, 10];
```

### **Approach: Lomuto partition + recursion**

Quicksort works in three steps:

1. Select a pivot.
2. Partition the array around the pivot.
3. Recursively sort the left and right partitions.

**Solution:**

```javascript
function partitionRange(numbers, lowIndex, highIndex) {
  const pivotValue = numbers[highIndex];

  let smallerBoundaryIndex = lowIndex;

  for (let scanIndex = lowIndex; scanIndex < highIndex; scanIndex++) {
    if (numbers[scanIndex] <= pivotValue) {
      [numbers[smallerBoundaryIndex], numbers[scanIndex]] = [
        numbers[scanIndex],
        numbers[smallerBoundaryIndex],
      ];
      smallerBoundaryIndex++;
    }
  }

  // Place pivot in its correct position
  [numbers[smallerBoundaryIndex], numbers[highIndex]] = [
    numbers[highIndex],
    numbers[smallerBoundaryIndex],
  ];

  return smallerBoundaryIndex;
}

function quickSort(numbers, lowIndex = 0, highIndex = numbers.length - 1) {
  if (lowIndex < highIndex) {
    const partitionIndex = partitionRange(numbers, lowIndex, highIndex);

    quickSort(numbers, lowIndex, partitionIndex - 1);
    quickSort(numbers, partitionIndex + 1, highIndex);
  }

  return numbers;
}

console.log(quickSort([10, 7, 8, 9, 1, 5]));
// [1, 5, 7, 8, 9, 10]
```

### **Explanation**

Suppose the input is:

```javascript
[10, 7, 8, 9, 1, 5];
```

The pivot is `5`.

After partitioning:

```javascript
[1, 5, 8, 9, 10, 7];
```

The pivot `5` is now at its correct sorted position.

Next:

- Left partition: `[1]`
- Right partition: `[8, 9, 10, 7]`

Quicksort recursively sorts both partitions.

Final result:

```javascript
[1, 5, 7, 8, 9, 10];
```

### **Complexity**

| Case    | Time complexity |
| ------- | --------------- |
| Best    | O(n log n)      |
| Average | O(n log n)      |
| Worst   | O(n²)           |

Space complexity:

- Average recursion stack: O(log n).
- Worst recursion stack: O(n).
- Partitioning itself: O(1) auxiliary space.

### **Interview follow-up: How can you reduce worst-case behavior?**

Choose a randomized pivot instead of always selecting the last element.

```javascript
function partitionWithRandomPivot(numbers, lowIndex, highIndex) {
  const randomIndex =
    lowIndex + Math.floor(Math.random() * (highIndex - lowIndex + 1));

  [numbers[randomIndex], numbers[highIndex]] = [
    numbers[highIndex],
    numbers[randomIndex],
  ];

  return partitionRange(numbers, lowIndex, highIndex);
}
```

Use this partition function inside Quicksort:

```javascript
function quickSortWithRandomPivot(
  numbers,
  lowIndex = 0,
  highIndex = numbers.length - 1
) {
  if (lowIndex < highIndex) {
    const partitionIndex = partitionWithRandomPivot(
      numbers,
      lowIndex,
      highIndex
    );

    quickSortWithRandomPivot(numbers, lowIndex, partitionIndex - 1);
    quickSortWithRandomPivot(numbers, partitionIndex + 1, highIndex);
  }

  return numbers;
}
```

Randomization makes consistently poor partitions less likely, although the theoretical worst case remains O(n²).

For production-quality implementations, also consider:

- Three-way partitioning when many duplicate values exist.
- Smaller-partition recursion to reduce stack depth.
- Insertion sort for small partitions.
- An introsort-style fallback to guarantee O(n log n) worst-case sorting time.

## **9. Quick comparison of all eight problems**

| #   | Problem                | Main technique        | Time               | Extra space            |
| --- | ---------------------- | --------------------- | ------------------ | ---------------------- |
| 1   | Move negatives         | Two pointers          | O(n)               | O(1)                   |
| 2   | Partition around pivot | Lomuto partition      | O(n)               | O(1)                   |
| 3   | Sort 0, 1, 2           | Dutch National Flag   | O(n)               | O(1)                   |
| 4   | Kth-largest            | Quickselect           | Average O(n)       | O(1) iterative         |
| 5   | Left rotation          | Three reversals       | O(n)               | O(1)                   |
| 6   | Reverse string         | Two pointers          | O(n)               | O(n)                   |
| 7   | Array palindrome       | Two pointers          | O(n)               | O(1)                   |
| 8   | Quicksort              | Partition + recursion | Average O(n log n) | O(log n) average stack |

## **10. Important interview concepts to remember**

**Three partitioning techniques**

**Lomuto partition**

One boundary pointer and one scanning pointer. Commonly used in Quickselect and Quicksort.

**Hoare partition**

Two pointers move inward from opposite ends. Often performs fewer swaps than Lomuto.

**Dutch National Flag**

Three pointers divide the array into three regions. Useful for sorting three categories in one pass.

**My suggested practice order:**

1. Two-pointer swapping.
2. Negative number partitioning.
3. Dutch National Flag.
4. Array rotation using reversal.
5. Lomuto partition.
6. Quickselect.
7. Quicksort.
8. String reversal and palindrome edge cases.

The most important connection is that **partitioning is the foundation of Quickselect and Quicksort**, while **two-pointer swapping is the foundation of reversal, rotation, and many array rearrangement problems**.
