# **Find First or Last Occurrence of a Number in a Sorted Array**

This is a classic **Binary Search** problem. Because the array is sorted, we can find the first and last occurrences in **O(log n)** time instead of scanning the entire array.

Your four implementations are logically correct for ordinary sorted numeric arrays. There is one improvement worth making: use `Math.floor()` instead of `Math.ceil()` for calculating the midpoint. Both can work with your current search boundaries, but `Math.floor()` is the conventional binary-search choice.

## **1. Problem Statement**

Given a sorted array containing duplicate values and a target number, find:

1. The index of the first occurrence of the target.
2. The index of the last occurrence of the target.

Return `-1` if the target does not exist.

### **Input**

```javascript
const sortedNumbers = [1, 2, 3, 4, 5, 5, 6, 6, 7, 8, 9, 10];

findFirstOccurrence(sortedNumbers, 5);
findLastOccurrence(sortedNumbers, 5);
```

### **Output**

```plaintext
4
5
```

### **Explanation**

The number `5` appears twice:

**Array index**

0-based indexing

## **1**

0

## **2**

1

## **3**

2

## **4**

3

## **5**

4

## **5**

5

## **6**

6

## **6**

7

## **7**

8

## **8**

9

## **9**

10

## **10**

11

First: index 4

Last: index 5

## **2. Iterative approach – First occurrence**

```javascript
function findFirstOccurrence(sortedNumbers, targetNumber) {
  let leftIndex = 0;
  let rightIndex = sortedNumbers.length - 1;
  let firstMatchIndex = -1;

  while (leftIndex <= rightIndex) {
    const middleIndex = Math.floor((leftIndex + rightIndex) / 2);

    if (sortedNumbers[middleIndex] === targetNumber) {
      firstMatchIndex = middleIndex;

      // Continue searching left.
      rightIndex = middleIndex - 1;
    } else if (targetNumber < sortedNumbers[middleIndex]) {
      rightIndex = middleIndex - 1;
    } else {
      leftIndex = middleIndex + 1;
    }
  }

  return firstMatchIndex;
}
```

### **Step-by-step execution**

Input:

```javascript
const sortedNumbers = [1, 2, 3, 4, 5, 5, 6, 6, 7, 8, 9, 10];
findFirstOccurrence(sortedNumbers, 5);
```

| Iteration | leftIndex | rightIndex | middleIndex | sortedNumbers[middleIndex] | Action                     |
| --------- | --------- | ---------- | ----------- | -------------------------- | -------------------------- |
| 1         | 0         | 11         | 5           | 5                          | Found; save 5, search left |
| 2         | 0         | 4          | 2           | 3                          | Search right               |
| 3         | 3         | 4          | 3           | 4                          | Search right               |
| 4         | 4         | 4          | 4           | 5                          | Found; save 4, search left |
| 5         | 4         | 3          | —           | —                          | Stop                       |

Result: `4`

**Why do we continue searching left after finding the target?**

Because finding a matching element doesn't guarantee it is the first occurrence. There might be another duplicate before it.

## **3. Recursive approach – First occurrence**

Your recursive implementation follows the same logic.

```javascript
function findFirstOccurrenceRecursive(
  sortedNumbers,
  targetNumber,
  leftIndex = 0,
  rightIndex = sortedNumbers.length - 1,
  firstMatchIndex = -1,
) {
  if (leftIndex > rightIndex) {
    return firstMatchIndex;
  }

  const middleIndex = Math.floor((leftIndex + rightIndex) / 2);

  if (sortedNumbers[middleIndex] === targetNumber) {
    firstMatchIndex = middleIndex;

    // Search left for an earlier occurrence.
    return findFirstOccurrenceRecursive(
      sortedNumbers,
      targetNumber,
      leftIndex,
      middleIndex - 1,
      firstMatchIndex,
    );
  }

  if (targetNumber < sortedNumbers[middleIndex]) {
    return findFirstOccurrenceRecursive(
      sortedNumbers,
      targetNumber,
      leftIndex,
      middleIndex - 1,
      firstMatchIndex,
    );
  }

  return findFirstOccurrenceRecursive(
    sortedNumbers,
    targetNumber,
    middleIndex + 1,
    rightIndex,
    firstMatchIndex,
  );
}
```

### **Important recursive concept**

When a match is found:

```javascript
firstMatchIndex = middleIndex;
return findFirstOccurrenceRecursive(
  sortedNumbers,
  targetNumber,
  leftIndex,
  middleIndex - 1,
  firstMatchIndex,
);
```

We save the current matching index and continue searching the left half.

If no earlier match exists, the recursive calls eventually reach:

```javascript
if (leftIndex > rightIndex) {
  return firstMatchIndex;
}
```

The previously saved index is returned.

## **4. Iterative approach – Last occurrence**

```javascript
function findLastOccurrence(sortedNumbers, targetNumber) {
  let leftIndex = 0;
  let rightIndex = sortedNumbers.length - 1;
  let lastMatchIndex = -1;

  while (leftIndex <= rightIndex) {
    const middleIndex = Math.floor((leftIndex + rightIndex) / 2);

    if (sortedNumbers[middleIndex] === targetNumber) {
      lastMatchIndex = middleIndex;

      // Continue searching right.
      leftIndex = middleIndex + 1;
    } else if (targetNumber < sortedNumbers[middleIndex]) {
      rightIndex = middleIndex - 1;
    } else {
      leftIndex = middleIndex + 1;
    }
  }

  return lastMatchIndex;
}
```

### **Step-by-step execution**

Input:

```javascript
const sortedNumbers = [1, 2, 3, 4, 5, 5, 6, 6, 7, 8, 9, 10];

findLastOccurrence(sortedNumbers, 5);
```

| Iteration | leftIndex | rightIndex | middleIndex | sortedNumbers[middleIndex] | Action                      |
| --------- | --------- | ---------- | ----------- | -------------------------- | --------------------------- |
| 1         | 0         | 11         | 5           | 5                          | Found; save 5, search right |
| 2         | 6         | 11         | 8           | 7                          | Search left                 |
| 3         | 6         | 7          | 6           | 6                          | Search left                 |
| 4         | 6         | 5          | —           | —                          | Stop                        |

Result: `5`

**Why do we continue searching right?**

Because the current matching element might not be the last occurrence. We need to check whether another duplicate exists after it.

## **5. Recursive approach – Last occurrence**

```javascript
function findLastOccurrenceRecursive(
  sortedNumbers,
  targetNumber,
  leftIndex = 0,
  rightIndex = sortedNumbers.length - 1,
  lastMatchIndex = -1,
) {
  if (leftIndex > rightIndex) {
    return lastMatchIndex;
  }

  const middleIndex = Math.floor((leftIndex + rightIndex) / 2);

  if (sortedNumbers[middleIndex] === targetNumber) {
    lastMatchIndex = middleIndex;

    // Search right for a later occurrence.
    return findLastOccurrenceRecursive(
      sortedNumbers,
      targetNumber,
      middleIndex + 1,
      rightIndex,
      lastMatchIndex,
    );
  }

  if (targetNumber < sortedNumbers[middleIndex]) {
    return findLastOccurrenceRecursive(
      sortedNumbers,
      targetNumber,
      leftIndex,
      middleIndex - 1,
      lastMatchIndex,
    );
  }

  return findLastOccurrenceRecursive(
    sortedNumbers,
    targetNumber,
    middleIndex + 1,
    rightIndex,
    lastMatchIndex,
  );
}
```

## **6. Complexity analysis**

| Approach        | Time complexity | Auxiliary space |
| --------------- | --------------- | --------------- |
| Iterative first | O(log n)        | O(1)            |
| Recursive first | O(log n)        | O(log n)        |
| Iterative last  | O(log n)        | O(1)            |
| Recursive last  | O(log n)        | O(log n)        |

Recursive solutions use additional call-stack space. Iterative solutions are generally preferred when optimizing memory.

## **7. Best optimized approach – Find both occurrences using one reusable function**

Instead of maintaining four separate implementations, we can create one reusable binary-search function.

```javascript
function findOccurrence(sortedNumbers, targetNumber, findFirst = true) {
  let leftIndex = 0;
  let rightIndex = sortedNumbers.length - 1;
  let matchedIndex = -1;

  while (leftIndex <= rightIndex) {
    const middleIndex = Math.floor((leftIndex + rightIndex) / 2);

    if (sortedNumbers[middleIndex] === targetNumber) {
      matchedIndex = middleIndex;

      if (findFirst) {
        rightIndex = middleIndex - 1;
      } else {
        leftIndex = middleIndex + 1;
      }
    } else if (targetNumber < sortedNumbers[middleIndex]) {
      rightIndex = middleIndex - 1;
    } else {
      leftIndex = middleIndex + 1;
    }
  }

  return matchedIndex;
}

const sortedNumbers = [1, 2, 3, 4, 5, 5, 6, 6, 7, 8, 9, 10];

console.log(findOccurrence(sortedNumbers, 5, true)); // 4
console.log(findOccurrence(sortedNumbers, 5, false)); // 5

console.log(findOccurrence(sortedNumbers, 6, true)); // 6
console.log(findOccurrence(sortedNumbers, 6, false)); // 7
```

This avoids duplicating the binary-search logic.

## **8. Alternative approach – Linear search**

For comparison, we can solve the problem using a simple loop.

```javascript
function findFirstLinear(numbers, targetNumber) {
  for (let index = 0; index < numbers.length; index++) {
    if (numbers[index] === targetNumber) {
      return index;
    }
  }

  return -1;
}

function findLastLinear(numbers, targetNumber) {
  for (let index = numbers.length - 1; index >= 0; index--) {
    if (numbers[index] === targetNumber) {
      return index;
    }
  }

  return -1;
}
```

| Approach                | Time     | Space    | Suitable when              |
| ----------------------- | -------- | -------- | -------------------------- |
| Linear search           | O(n)     | O(1)     | Array is small or unsorted |
| Binary search           | O(log n) | O(1)     | Array is sorted            |
| Recursive binary search | O(log n) | O(log n) | Recursion is preferred     |

## **9. Important edge cases**

Test your implementation against these cases:

| Input array       | Target | First | Last |
| ----------------- | ------ | ----- | ---- |
| `[1, 2, 3, 4]`    | 3      | 2     | 2    |
| `[1, 2, 3, 4]`    | 5      | -1    | -1   |
| `[5, 5, 5, 5]`    | 5      | 0     | 3    |
| `[1, 2, 3, 4]`    | 1      | 0     | 0    |
| `[1, 2, 3, 4]`    | 4      | 3     | 3    |
| `[]`              | 5      | -1    | -1   |
| `[5]`             | 5      | 0     | 0    |
| `[1, 2, 2, 2, 3]` | 2      | 1     | 3    |

Additional considerations:

- The array must be sorted in ascending order for these implementations.
- The algorithms assume ordinary numeric values, not `NaN`.
- If the array is sorted descending, the comparison directions must be reversed.
- Avoid modifying the original array.

## **10. Common interview follow-up questions**

Try answering these without looking at the solutions.

**Test your understanding**

8/8 revealed

**1. Why do we update rightIndex = middleIndex - 1 after finding the target when searching for the first occurrence?**

Because we need to investigate whether an earlier duplicate exists in the left half. We save the current match before continuing.

Hide answer

**2. Why do we update leftIndex = middleIndex + 1 when searching for the last occurrence?**

Because a later duplicate might exist in the right half. We save the current matching index and continue right.

Hide answer

**3. Why do we initialize firstMatchIndex = -1?**

It represents the not-found case. If no matching value is found, the function returns -1.

Hide answer

**4. Why is binary search O(log n)?**

Each iteration eliminates approximately half of the remaining search range.

Hide answer

**5. What happens if we return immediately after finding the target?**

We get some occurrence, but it is not guaranteed to be the first or last occurrence.

Hide answer

**6. How can we find the total number of occurrences?**

Calculate lastIndex - firstIndex + 1, provided the target exists. Otherwise return 0.

Hide answer

**7. Can binary search work on an unsorted array?**

Not correctly in general. Binary search relies on sorted ordering to eliminate half of the search space.

Hide answer

**8. Why is Math.floor commonly used for middleIndex?**

It selects the lower middle index and keeps the midpoint calculation consistent with the usual leftIndex/rightIndex binary-search boundaries.

Hide answer

## **11. Senior-level extension: Find the count of occurrences**

```javascript
function countOccurrences(sortedNumbers, targetNumber) {
  const firstIndex = findOccurrence(sortedNumbers, targetNumber, true);

  if (firstIndex === -1) {
    return 0;
  }

  const lastIndex = findOccurrence(sortedNumbers, targetNumber, false);

  return lastIndex - firstIndex + 1;
}

console.log(countOccurrences([1, 2, 2, 2, 3, 4], 2));
// 3
```

**Final interview takeaway:** The key idea is not simply finding a matching element. It is modifying binary search to find the boundary of a group of duplicate values. This same technique is useful for lower bound, upper bound, insertion position, and counting occurrences problems.
