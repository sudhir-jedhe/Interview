# **JavaScript&#x20;**`sortedIndex()`**&#x20;– Find the Correct Insertion Position**

Your implementation is correct. It uses **Binary Search** to find the index where a value should be inserted into a sorted array while maintaining ascending order.

One important detail: your implementation returns the **first index where the existing element is greater than or equal to the target**. This is also called the _lower bound_.

## **1. Problem Statement**

Given a sorted array and a target value, find the index where the target should be inserted to maintain sorted order.

- If the value already exists, return its first occurrence.
- If the value doesn't exist, return its correct insertion position.
- Do not modify the original array.

## **2. Input and Output**

**Input:**

```javascript
const sortedNumbers = [10, 20, 30, 40, 50];
```

| Target | Output | Explanation              |
| ------ | ------ | ------------------------ |
| 25     | 2      | Insert between 20 and 30 |
| 35     | 3      | Insert between 30 and 40 |
| 10     | 0      | Insert at the beginning  |
| 50     | 4      | Existing value           |
| 60     | 5      | Insert at the end        |

**Correction:** In your example, `targetValue = 35` should return **3**, not 4.

## **3. Explanation of Your Code**

```javascript
export const sortedIndex = (sortedNumbers, targetValue) => {
  let lowIndex = 0;
  let highIndex = sortedNumbers.length;

  while (lowIndex < highIndex) {
    const middleIndex = Math.floor((lowIndex + highIndex) / 2);

    if (sortedNumbers[middleIndex] < targetValue) {
      lowIndex = middleIndex + 1;
    } else {
      highIndex = middleIndex;
    }
  }

  return lowIndex;
};
```

### **Step 1: Initialize boundaries**

```javascript
let lowIndex = 0;
let highIndex = sortedNumbers.length;
```

- `lowIndex`: First possible insertion index.
- `highIndex`: Exclusive upper boundary.

We use `sortedNumbers.length` rather than `sortedNumbers.length - 1` because insertion at the end is valid.

### **Step 2: Calculate middle index**

```javascript
const middleIndex = Math.floor((lowIndex + highIndex) / 2);
```

Find the middle element of the current search range.

### **Step 3: Compare the middle element**

```javascript
if (sortedNumbers[middleIndex] < targetValue) {
  lowIndex = middleIndex + 1;
} else {
  highIndex = middleIndex;
}
```

There are two possibilities:

- If `sortedNumbers[middleIndex]` is smaller than the target, the insertion position must be after `middleIndex`.
- Otherwise, `middleIndex` could be the correct insertion position, so keep searching the left half.

### **Step 4: Return insertion index**

```javascript
return lowIndex;
```

When `lowIndex === highIndex`, the correct insertion position has been found.

## **4. Step-by-step dry run**

Input:

```javascript
sortedNumbers = [10, 20, 30, 40, 50];
targetValue = 35;
```

| Iteration | lowIndex | highIndex | middleIndex | sortedNumbers[middleIndex] | Decision      |
| --------- | -------- | --------- | ----------- | -------------------------- | ------------- |
| 1         | 0        | 5         | 2           | 30                         | lowIndex = 3  |
| 2         | 3        | 5         | 4           | 50                         | highIndex = 4 |
| 3         | 3        | 4         | 3           | 40                         | highIndex = 3 |

Now:

```javascript
lowIndex = 3;
highIndex = 3;
```

Return:

```javascript
3;
```

**Insertion position for 35**

**10**

0

**20**

1

**30**

2

**40**

3

**50**

4

**Insert 35 at index 3**

Result: [10, 20, 30, 35, 40, 50]

## **5. Alternative: Find the upper bound**

Your implementation finds the first element greater than or equal to the target.

Sometimes we need the first element strictly greater than the target. This is called the **upper bound**.

```javascript
function sortedIndexAfter(sortedNumbers, targetValue) {
  let lowIndex = 0;
  let highIndex = sortedNumbers.length;

  while (lowIndex < highIndex) {
    const middleIndex = Math.floor((lowIndex + highIndex) / 2);

    if (sortedNumbers[middleIndex] <= targetValue) {
      lowIndex = middleIndex + 1;
    } else {
      highIndex = middleIndex;
    }
  }

  return lowIndex;
}
```

Example:

```javascript
const sortedNumbers = [10, 20, 20, 20, 30];

sortedIndex(sortedNumbers, 20); // 1
sortedIndexAfter(sortedNumbers, 20); // 4
```

| Method                           | Returns                             |
| -------------------------------- | ----------------------------------- |
| `sortedIndex` (lower bound)      | First index where element >= target |
| `sortedIndexAfter` (upper bound) | First index where element > target  |

## **6. Alternative: Insert the value into a new array**

```javascript
function insertSorted(sortedNumbers, targetValue) {
  const insertionIndex = sortedIndex(sortedNumbers, targetValue);

  return [
    ...sortedNumbers.slice(0, insertionIndex),
    targetValue,
    ...sortedNumbers.slice(insertionIndex),
  ];
}

console.log(insertSorted([10, 20, 30, 40], 25));
```

Output:

```javascript
[10, 20, 25, 30, 40];
```

This does not mutate the original array.

## **7. Complexity Analysis**

| Operation                  | Complexity |
| -------------------------- | ---------- |
| Binary search              | O(log n)   |
| Return insertion index     | O(1)       |
| Insert into a new array    | O(n)       |
| Auxiliary space for search | O(1)       |
| New array space            | O(n)       |

**Important:** Binary search requires the input array to already be sorted according to the same comparison rule.

## **8. Edge Cases**

| Input              | Target | Expected index |
| ------------------ | ------ | -------------- |
| `[]`               | 10     | 0              |
| `[10]`             | 5      | 0              |
| `[10]`             | 15     | 1              |
| `[10, 20]`         | 20     | 1              |
| `[10, 20, 20, 30]` | 20     | 1              |
| `[10, 20, 30]`     | 100    | 3              |

## **9. Senior JavaScript Interview Follow-up Questions**

1. Implement `sortedLastIndex()` to find the last insertion position.
2. Find the first and last occurrence of a target.
3. Count occurrences of a target using binary search.
4. Search in a rotated sorted array.
5. Find the smallest element greater than or equal to a target.
6. Find the largest element smaller than or equal to a target.
7. Implement binary search recursively.
8. Find the insertion position in a descending sorted array.
9. Find the insertion position of objects using a key, such as `age`.
10. Explain why binary search uses `lowIndex < highIndex` instead of `lowIndex <= highIndex`.

**Key interview takeaway:** Your implementation is a lower-bound binary search. It runs in O(log n) time and handles duplicate values by returning the first valid insertion position.&#x20;

# **10 Binary Search Interview Problems –&#x20;**`sortedIndex()`**&#x20;Follow-ups**

These problems build on your `sortedIndex()` implementation.

First, remember two important concepts:

- **Lower bound:** First index where `sortedNumbers[index] >= targetValue`.
- **Upper bound:** First index where `sortedNumbers[index] > targetValue`.

Both can be implemented using binary search in O(log n).

## **1. Implement&#x20;**`sortedLastIndex()`**&#x20;to find the last insertion position**

### **Problem Statement**

Find the position after the last occurrence of the target in a sorted array.

**Input:**

```javascript
const sortedNumbers = [10, 20, 20, 20, 30, 40];
const targetValue = 20;
```

**Output:**

```javascript
4;
```

### **Solution**

```javascript
function sortedLastIndex(sortedNumbers, targetValue) {
  let lowIndex = 0;
  let highIndex = sortedNumbers.length;

  while (lowIndex < highIndex) {
    const middleIndex = Math.floor((lowIndex + highIndex) / 2);

    if (sortedNumbers[middleIndex] <= targetValue) {
      lowIndex = middleIndex + 1;
    } else {
      highIndex = middleIndex;
    }
  }

  return lowIndex;
}

console.log(sortedLastIndex([10, 20, 20, 20, 30, 40], 20));
// 4
```

### **Explanation**

The key difference from `sortedIndex()` is:

```javascript
sortedNumbers[middleIndex] <= targetValue;
```

This moves `lowIndex` past equal values, finding the position after the last occurrence.

**Complexity:** O(log n) time, O(1) space.

## **2. Find the first and last occurrence of a target**

### **Problem Statement**

Find the first and last indexes of a target in a sorted array containing duplicates.

**Input:**

```javascript
const sortedNumbers = [1, 2, 2, 2, 2, 3, 4];
const targetValue = 2;
```

**Output:**

```javascript
[1, 4];
```

### **Solution**

Reuse lower-bound and upper-bound searches.

```javascript
function lowerBound(sortedNumbers, targetValue) {
  let lowIndex = 0;
  let highIndex = sortedNumbers.length;

  while (lowIndex < highIndex) {
    const middleIndex = Math.floor((lowIndex + highIndex) / 2);

    if (sortedNumbers[middleIndex] < targetValue) {
      lowIndex = middleIndex + 1;
    } else {
      highIndex = middleIndex;
    }
  }

  return lowIndex;
}

function upperBound(sortedNumbers, targetValue) {
  let lowIndex = 0;
  let highIndex = sortedNumbers.length;

  while (lowIndex < highIndex) {
    const middleIndex = Math.floor((lowIndex + highIndex) / 2);

    if (sortedNumbers[middleIndex] <= targetValue) {
      lowIndex = middleIndex + 1;
    } else {
      highIndex = middleIndex;
    }
  }

  return lowIndex;
}

function searchRange(sortedNumbers, targetValue) {
  const firstOccurrenceIndex = lowerBound(sortedNumbers, targetValue);

  if (
    firstOccurrenceIndex === sortedNumbers.length ||
    sortedNumbers[firstOccurrenceIndex] !== targetValue
  ) {
    return [-1, -1];
  }

  const lastOccurrenceIndex = upperBound(sortedNumbers, targetValue) - 1;

  return [firstOccurrenceIndex, lastOccurrenceIndex];
}

console.log(searchRange([1, 2, 2, 2, 2, 3, 4], 2));
// [1, 4]
```

### **Explanation**

- `lowerBound()` finds the first occurrence.
- `upperBound() - 1` finds the last occurrence.
- If the target doesn't exist, return `[-1, -1]`.

**Complexity:**

- Time: O(log n), using two binary searches.
- Space: O(1).

## **3. Count occurrences of a target using binary search**

### **Problem Statement**

Count how many times a target appears in a sorted array.

**Input:**

```javascript
const sortedNumbers = [1, 2, 2, 2, 2, 3, 4];
const targetValue = 2;
```

**Output:**

```javascript
4;
```

### **Solution**

```javascript
function countOccurrences(sortedNumbers, targetValue) {
  const firstOccurrenceIndex = lowerBound(sortedNumbers, targetValue);
  const upperBoundIndex = upperBound(sortedNumbers, targetValue);

  return upperBoundIndex - firstOccurrenceIndex;
}
```

This uses the `lowerBound()` and `upperBound()` functions from problem 2.

### **Explanation**

For the input:

```javascript
lowerBound(sortedNumbers, 2); // 1
upperBound(sortedNumbers, 2); // 5
```

Therefore:

```javascript
5 - 1 = 4
```

**Complexity:**

- Time: O(log n).
- Space: O(1).

## **4. Search in a rotated sorted array**

### **Problem Statement**

An ascending sorted array is rotated at an unknown position. Find the target index.

**Input:**

```javascript
const rotatedNumbers = [40, 50, 60, 10, 20, 30];
const targetValue = 20;
```

**Output:**

```javascript
4;
```

### **Solution: Modified binary search**

```javascript
function searchRotated(rotatedNumbers, targetValue) {
  let lowIndex = 0;
  let highIndex = rotatedNumbers.length - 1;

  while (lowIndex <= highIndex) {
    const middleIndex = Math.floor((lowIndex + highIndex) / 2);

    if (rotatedNumbers[middleIndex] === targetValue) {
      return middleIndex;
    }

    // Left half is sorted
    if (rotatedNumbers[lowIndex] <= rotatedNumbers[middleIndex]) {
      if (
        targetValue >= rotatedNumbers[lowIndex] &&
        targetValue < rotatedNumbers[middleIndex]
      ) {
        highIndex = middleIndex - 1;
      } else {
        lowIndex = middleIndex + 1;
      }
    }

    // Right half is sorted
    else {
      if (
        targetValue > rotatedNumbers[middleIndex] &&
        targetValue <= rotatedNumbers[highIndex]
      ) {
        lowIndex = middleIndex + 1;
      } else {
        highIndex = middleIndex - 1;
      }
    }
  }

  return -1;
}

console.log(searchRotated([40, 50, 60, 10, 20, 30], 20));
// 4
```

### **Explanation**

At least one half of the rotated array is sorted when all values are distinct.

1. Calculate the middle index.
2. Check whether the left half is sorted.
3. If the target belongs to that half, search there.
4. Otherwise, search the right half.
5. Repeat until found or the search range is empty.

**Complexity:**

- Time: O(log n) when elements are distinct.
- Space: O(1).

**Interview edge case:** With duplicates, such as `[2, 2, 2, 3, 1, 2]`, the sorted half may be ambiguous. Shrinking boundaries can be necessary, and worst-case time becomes O(n).

## **5. Find the smallest element greater than or equal to a target**

### **Problem Statement**

Find the smallest value in a sorted array that is greater than or equal to the target.

**Input:**

```javascript
const sortedNumbers = [10, 20, 30, 40, 50];
const targetValue = 25;
```

**Output:**

```javascript
30;
```

### **Solution**

This is exactly the lower-bound problem.

```javascript
function findCeiling(sortedNumbers, targetValue) {
  let lowIndex = 0;
  let highIndex = sortedNumbers.length;

  while (lowIndex < highIndex) {
    const middleIndex = Math.floor((lowIndex + highIndex) / 2);

    if (sortedNumbers[middleIndex] < targetValue) {
      lowIndex = middleIndex + 1;
    } else {
      highIndex = middleIndex;
    }
  }

  return lowIndex < sortedNumbers.length ? sortedNumbers[lowIndex] : -1;
}

console.log(findCeiling([10, 20, 30, 40, 50], 25));
// 30
```

### **Explanation**

The lower bound returns the first index where the element is greater than or equal to the target.

If the returned index equals the array length, no such element exists.

**Complexity:** O(log n) time, O(1) space.

## **6. Find the largest element smaller than or equal to a target**

### **Problem Statement**

Find the largest value that is less than or equal to the target.

**Input:**

```javascript
const sortedNumbers = [10, 20, 30, 40, 50];
const targetValue = 35;
```

**Output:**

```javascript
30;
```

### **Solution**

Use upper bound and subtract one from the resulting index.

```javascript
function findFloor(sortedNumbers, targetValue) {
  let lowIndex = 0;
  let highIndex = sortedNumbers.length;

  while (lowIndex < highIndex) {
    const middleIndex = Math.floor((lowIndex + highIndex) / 2);

    if (sortedNumbers[middleIndex] <= targetValue) {
      lowIndex = middleIndex + 1;
    } else {
      highIndex = middleIndex;
    }
  }

  return lowIndex > 0 ? sortedNumbers[lowIndex - 1] : -1;
}

console.log(findFloor([10, 20, 30, 40, 50], 35));
// 30
```

### **Explanation**

The search finds the first element strictly greater than the target.

The previous element is therefore the largest element less than or equal to the target.

**Complexity:** O(log n) time, O(1) space.

### **Ceiling vs Floor**

| Target | Ceiling   | Floor     |
| ------ | --------- | --------- |
| 5      | 10        | Not found |
| 25     | 30        | 20        |
| 30     | 30        | 30        |
| 55     | Not found | 50        |

For production code, consider returning `undefined` instead of `-1`, because `-1` could itself be a valid array value.

## **7. Implement binary search recursively**

### **Problem Statement**

Search for a target in a sorted array using recursion instead of a loop.

**Input:**

```javascript
const sortedNumbers = [10, 20, 30, 40, 50];
const targetValue = 30;
```

**Output:**

```javascript
2;
```

### **Solution**

```javascript
function binarySearchRecursive(sortedNumbers, targetValue) {
  function searchRangeRecursive(lowIndex, highIndex) {
    if (lowIndex > highIndex) {
      return -1;
    }

    const middleIndex = Math.floor((lowIndex + highIndex) / 2);

    if (sortedNumbers[middleIndex] === targetValue) {
      return middleIndex;
    }

    if (sortedNumbers[middleIndex] < targetValue) {
      return searchRangeRecursive(middleIndex + 1, highIndex);
    }

    return searchRangeRecursive(lowIndex, middleIndex - 1);
  }

  return searchRangeRecursive(0, sortedNumbers.length - 1);
}

console.log(binarySearchRecursive([10, 20, 30, 40, 50], 30));
// 2
```

### **Explanation**

Each recursive call searches half of the previous search range.

For example:

```plaintext
[10, 20, 30, 40, 50]
          |
    middleIndex = 2
```

The middle element is `30`, so the search returns index `2`.

If the middle element is smaller than the target, search the right half. Otherwise, search the left half.

**Complexity:**

- Time: O(log n).
- Recursion stack: O(log n).

### **Iterative vs Recursive**

| Feature          | Iterative         | Recursive                     |
| ---------------- | ----------------- | ----------------------------- |
| Technique        | While loop        | Function calls                |
| Time             | O(log n)          | O(log n)                      |
| Auxiliary space  | O(1)              | O(log n)                      |
| Call stack       | No recursion      | Uses stack                    |
| Practical choice | Usually preferred | Useful for recursion practice |

## **8. Find the insertion position in a descending sorted array**

### **Problem Statement**

Find the correct insertion position when the array is sorted in descending order.

**Input:**

```javascript
const descendingNumbers = [50, 40, 30, 20, 10];
const targetValue = 35;
```

**Output:**

```javascript
2;
```

The resulting array would be:

```javascript
[50, 40, 35, 30, 20, 10];
```

### **Solution**

```javascript
function sortedIndexDescending(descendingNumbers, targetValue) {
  let lowIndex = 0;
  let highIndex = descendingNumbers.length;

  while (lowIndex < highIndex) {
    const middleIndex = Math.floor((lowIndex + highIndex) / 2);

    if (descendingNumbers[middleIndex] > targetValue) {
      lowIndex = middleIndex + 1;
    } else {
      highIndex = middleIndex;
    }
  }

  return lowIndex;
}

console.log(sortedIndexDescending([50, 40, 30, 20, 10], 35));
// 2
```

### **Explanation**

For ascending order, we use:

```javascript
sortedNumbers[middleIndex] < targetValue;
```

For descending order, we reverse the comparison:

```javascript
descendingNumbers[middleIndex] > targetValue;
```

This implementation returns the first position where the existing element is less than or equal to the target.

**Complexity:** O(log n) time, O(1) space.

### **Duplicate example**

```javascript
sortedIndexDescending([50, 40, 40, 30, 20], 40);
// 1
```

It returns the first occurrence of `40`.

## **9. Find the insertion position of objects using a key, such as age**

### **Problem Statement**

Given an array of objects sorted by age, find the insertion position for a new object based on its age.

**Input:**

```javascript
const users = [
  { name: "A", age: 20 },
  { name: "B", age: 25 },
  { name: "C", age: 30 },
  { name: "D", age: 40 },
];

const newUser = {
  name: "E",
  age: 28,
};
```

**Output:**

```javascript
3;
```

### **Solution: Generic lower-bound function**

```javascript
function sortedIndexBy(sortedItems, targetItem, propertyKey) {
  let lowIndex = 0;
  let highIndex = sortedItems.length;

  while (lowIndex < highIndex) {
    const middleIndex = Math.floor((lowIndex + highIndex) / 2);

    if (sortedItems[middleIndex][propertyKey] < targetItem[propertyKey]) {
      lowIndex = middleIndex + 1;
    } else {
      highIndex = middleIndex;
    }
  }

  return lowIndex;
}

const users = [
  { name: "A", age: 20 },
  { name: "B", age: 25 },
  { name: "C", age: 30 },
  { name: "D", age: 40 },
];

const newUser = { name: "E", age: 28 };

const insertionIndex = sortedIndexBy(users, newUser, "age");

console.log(insertionIndex);
// 2
```

**Correction:** The correct index is `2`, not `3`, because `28` belongs between ages `25` and `30`.

### **Explanation**

Instead of comparing complete objects:

```javascript
sortedItems[middleIndex] < targetItem;
```

We compare a specific property:

```javascript
sortedItems[middleIndex][propertyKey] < targetItem[propertyKey];
```

### **Generic version using a selector**

A selector function makes this reusable for different properties.

```javascript
function sortedIndexBy(sortedItems, targetItem, valueSelector) {
  let lowIndex = 0;
  let highIndex = sortedItems.length;

  while (lowIndex < highIndex) {
    const middleIndex = Math.floor((lowIndex + highIndex) / 2);

    if (valueSelector(sortedItems[middleIndex]) < valueSelector(targetItem)) {
      lowIndex = middleIndex + 1;
    } else {
      highIndex = middleIndex;
    }
  }

  return lowIndex;
}

const insertionIndex = sortedIndexBy(users, newUser, (user) => user.age);

console.log(insertionIndex); // 2
```

To insert without mutating the original:

```javascript
function insertSortedBy(sortedItems, targetItem, valueSelector) {
  const insertionIndex = sortedIndexBy(sortedItems, targetItem, valueSelector);

  return [
    ...sortedItems.slice(0, insertionIndex),
    targetItem,
    ...sortedItems.slice(insertionIndex),
  ];
}
```

**Complexity:**

- Finding index: O(log n).
- Inserting into a new array: O(n).
- Search auxiliary space: O(1).

**Important:** The array must already be sorted using the same selector and comparison logic.

## **10. Explain why binary search uses&#x20;**`lowIndex < highIndex`**&#x20;instead of&#x20;**`lowIndex <= highIndex`

This is an important senior interview question.

The answer depends on the binary search variant.

### **A. Lower-bound binary search**

Your original implementation uses:

```javascript
while (lowIndex < highIndex)
```

Because `highIndex` is an **exclusive boundary**.

Initially:

```javascript
let lowIndex = 0;
let highIndex = sortedNumbers.length;
```

The search interval is:

```plaintext
[lowIndex, highIndex)
```

This means:

- `lowIndex` is included.
- `highIndex` is excluded.

When:

```javascript
lowIndex === highIndex;
```

The search interval is empty, and the insertion position has been found.

Example:

```javascript
sortedNumbers = [10, 20, 30];
targetValue = 25;
```

Eventually:

```javascript
lowIndex = 2;
highIndex = 2;
```

The loop stops and returns `2`.

### **B. Traditional binary search**

Traditional binary search commonly uses:

```javascript
while (lowIndex <= highIndex)
```

Because `highIndex` is an **inclusive boundary**.

```javascript
function binarySearch(sortedNumbers, targetValue) {
  let lowIndex = 0;
  let highIndex = sortedNumbers.length - 1;

  while (lowIndex <= highIndex) {
    const middleIndex = Math.floor((lowIndex + highIndex) / 2);

    if (sortedNumbers[middleIndex] === targetValue) {
      return middleIndex;
    }

    if (sortedNumbers[middleIndex] < targetValue) {
      lowIndex = middleIndex + 1;
    } else {
      highIndex = middleIndex - 1;
    }
  }

  return -1;
}
```

When:

```javascript
lowIndex === highIndex;
```

There is still one element left to check.

Therefore, the loop must execute.

### **Comparison**

| Feature             | Lower bound                | Traditional binary search  |
| ------------------- | -------------------------- | -------------------------- |
| Loop                | `lowIndex < highIndex`     | `lowIndex <= highIndex`    |
| High initialization | `sortedNumbers.length`     | `sortedNumbers.length - 1` |
| High boundary       | Exclusive                  | Inclusive                  |
| Empty range         | `lowIndex === highIndex`   | `lowIndex > highIndex`     |
| Typical result      | Insertion index            | Found index or -1          |

**Visual difference**

Lower bound: `[lowIndex, highIndex)`

Included

...

Excluded

When lowIndex equals highIndex, no search elements remain.

Traditional: `[lowIndex, highIndex]`

Included

...

Included

When lowIndex equals highIndex, one element remains to check.

**Interview takeaway:** Neither condition is universally better. Choose the loop condition based on whether your upper boundary is inclusive or exclusive, and keep the boundary updates consistent.

## **Quick practice tests**

You can use these to validate your implementations.

```javascript
const sortedNumbers = [10, 20, 20, 20, 30, 40];

console.log(sortedIndex(sortedNumbers, 20)); // 1
console.log(sortedLastIndex(sortedNumbers, 20)); // 4
console.log(searchRange(sortedNumbers, 20)); // [1, 3]
console.log(countOccurrences(sortedNumbers, 20)); // 3

console.log(findCeiling(sortedNumbers, 25)); // 30
console.log(findFloor(sortedNumbers, 25)); // 20

console.log(sortedIndexDescending([50, 40, 30, 20, 10], 35)); // 2
```

**One important distinction:** `searchRange()` returns the last matching index, whereas `sortedLastIndex()` returns the insertion position _after_ all matching elements.

## **Recommended interview revision order**

1. Lower bound and upper bound.
2. First and last occurrence.
3. Count occurrences.
4. Floor and ceiling.
5. Rotated sorted array.
6. Recursive binary search.
7. Custom comparison using object properties.

These patterns are useful foundations for many binary-search problems, including finding minimum values, searching answer spaces, and handling duplicate elements.&#x20;
