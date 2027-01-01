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
const arr = [10, 20, 30, 40, 50];
```

| Target | Output | Explanation              |
| ------ | ------ | ------------------------ |
| 25     | 2      | Insert between 20 and 30 |
| 35     | 3      | Insert between 30 and 40 |
| 10     | 0      | Insert at the beginning  |
| 50     | 4      | Existing value           |
| 60     | 5      | Insert at the end        |

**Correction:** In your example, `value2 = 35` should return **3**, not 4.

## **3. Explanation of Your Code**

```javascript
export const sortedIndex = (arr, value) => {
  let low = 0;
  let high = arr.length;

  while (low < high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid] < value) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  return low;
};
```

### **Step 1: Initialize boundaries**

```javascript
let low = 0;
let high = arr.length;
```

- `low`: First possible insertion index.
- `high`: Exclusive upper boundary.

We use `arr.length` rather than `arr.length - 1` because insertion at the end is valid.

### **Step 2: Calculate middle index**

```javascript
const mid = Math.floor((low + high) / 2);
```

Find the middle element of the current search range.

### **Step 3: Compare the middle element**

```javascript
if (arr[mid] < value) {
  low = mid + 1;
} else {
  high = mid;
}
```

There are two possibilities:

- If `arr[mid]` is smaller than the target, the insertion position must be after `mid`.
- Otherwise, `mid` could be the correct insertion position, so keep searching the left half.

### **Step 4: Return insertion index**

```javascript
return low;
```

When `low === high`, the correct insertion position has been found.

## **4. Step-by-step dry run**

Input:

```javascript
arr = [10, 20, 30, 40, 50];
value = 35;
```

| Iteration | low | high | mid | arr[mid] | Decision |
| --------- | --- | ---- | --- | -------- | -------- |
| 1         | 0   | 5    | 2   | 30       | low = 3  |
| 2         | 3   | 5    | 4   | 50       | high = 4 |
| 3         | 3   | 4    | 3   | 40       | high = 3 |

Now:

```javascript
low = 3;
high = 3;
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
function sortedIndexAfter(arr, value) {
  let low = 0;
  let high = arr.length;

  while (low < high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid] <= value) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  return low;
}
```

Example:

```javascript
const arr = [10, 20, 20, 20, 30];

sortedIndex(arr, 20); // 1
sortedIndexAfter(arr, 20); // 4
```

| Method                           | Returns                             |
| -------------------------------- | ----------------------------------- |
| `sortedIndex` (lower bound)      | First index where element >= target |
| `sortedIndexAfter` (upper bound) | First index where element > target  |

## **6. Alternative: Insert the value into a new array**

```javascript
function insertSorted(arr, value) {
  const index = sortedIndex(arr, value);

  return [...arr.slice(0, index), value, ...arr.slice(index)];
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
10. Explain why binary search uses `low < high` instead of `low <= high`.

**Key interview takeaway:** Your implementation is a lower-bound binary search. It runs in O(log n) time and handles duplicate values by returning the first valid insertion position.&#x20;

# **10 Binary Search Interview Problems –&#x20;**`sortedIndex()`**&#x20;Follow-ups**

These problems build on your `sortedIndex()` implementation.

First, remember two important concepts:

- **Lower bound:** First index where `arr[i] >= target`.
- **Upper bound:** First index where `arr[i] > target`.

Both can be implemented using binary search in O(log n).

## **1. Implement&#x20;**`sortedLastIndex()`**&#x20;to find the last insertion position**

### **Problem Statement**

Find the position after the last occurrence of the target in a sorted array.

**Input:**

```javascript
const arr = [10, 20, 20, 20, 30, 40];
const target = 20;
```

**Output:**

```javascript
4;
```

### **Solution**

```javascript
function sortedLastIndex(arr, target) {
  let low = 0;
  let high = arr.length;

  while (low < high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid] <= target) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  return low;
}

console.log(sortedLastIndex([10, 20, 20, 20, 30, 40], 20));
// 4
```

### **Explanation**

The key difference from `sortedIndex()` is:

```javascript
arr[mid] <= target;
```

This moves `low` past equal values, finding the position after the last occurrence.

**Complexity:** O(log n) time, O(1) space.

## **2. Find the first and last occurrence of a target**

### **Problem Statement**

Find the first and last indexes of a target in a sorted array containing duplicates.

**Input:**

```javascript
const arr = [1, 2, 2, 2, 2, 3, 4];
const target = 2;
```

**Output:**

```javascript
[1, 4];
```

### **Solution**

Reuse lower-bound and upper-bound searches.

```javascript
function lowerBound(arr, target) {
  let low = 0;
  let high = arr.length;

  while (low < high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid] < target) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  return low;
}

function upperBound(arr, target) {
  let low = 0;
  let high = arr.length;

  while (low < high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid] <= target) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  return low;
}

function searchRange(arr, target) {
  const first = lowerBound(arr, target);

  if (first === arr.length || arr[first] !== target) {
    return [-1, -1];
  }

  const last = upperBound(arr, target) - 1;

  return [first, last];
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
const arr = [1, 2, 2, 2, 2, 3, 4];
const target = 2;
```

**Output:**

```javascript
4;
```

### **Solution**

```javascript
function countOccurrences(arr, target) {
  const first = lowerBound(arr, target);
  const last = upperBound(arr, target);

  return last - first;
}
```

This uses the `lowerBound()` and `upperBound()` functions from problem 2.

### **Explanation**

For the input:

```javascript
lowerBound(arr, 2); // 1
upperBound(arr, 2); // 5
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
const arr = [40, 50, 60, 10, 20, 30];
const target = 20;
```

**Output:**

```javascript
4;
```

### **Solution: Modified binary search**

```javascript
function searchRotated(arr, target) {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid] === target) {
      return mid;
    }

    // Left half is sorted
    if (arr[low] <= arr[mid]) {
      if (target >= arr[low] && target < arr[mid]) {
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    }

    // Right half is sorted
    else {
      if (target > arr[mid] && target <= arr[high]) {
        low = mid + 1;
      } else {
        high = mid - 1;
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
const arr = [10, 20, 30, 40, 50];
const target = 25;
```

**Output:**

```javascript
30;
```

### **Solution**

This is exactly the lower-bound problem.

```javascript
function findCeiling(arr, target) {
  let low = 0;
  let high = arr.length;

  while (low < high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid] < target) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  return low < arr.length ? arr[low] : -1;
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
const arr = [10, 20, 30, 40, 50];
const target = 35;
```

**Output:**

```javascript
30;
```

### **Solution**

Use upper bound and subtract one from the resulting index.

```javascript
function findFloor(arr, target) {
  let low = 0;
  let high = arr.length;

  while (low < high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid] <= target) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  return low > 0 ? arr[low - 1] : -1;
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
const arr = [10, 20, 30, 40, 50];
const target = 30;
```

**Output:**

```javascript
2;
```

### **Solution**

```javascript
function binarySearchRecursive(arr, target) {
  function search(low, high) {
    if (low > high) {
      return -1;
    }

    const mid = Math.floor((low + high) / 2);

    if (arr[mid] === target) {
      return mid;
    }

    if (arr[mid] < target) {
      return search(mid + 1, high);
    }

    return search(low, mid - 1);
  }

  return search(0, arr.length - 1);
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
        mid = 2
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
const arr = [50, 40, 30, 20, 10];
const target = 35;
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
function sortedIndexDescending(arr, target) {
  let low = 0;
  let high = arr.length;

  while (low < high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid] > target) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  return low;
}

console.log(sortedIndexDescending([50, 40, 30, 20, 10], 35));
// 2
```

### **Explanation**

For ascending order, we use:

```javascript
arr[mid] < target;
```

For descending order, we reverse the comparison:

```javascript
arr[mid] > target;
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
function sortedIndexBy(arr, value, key) {
  let low = 0;
  let high = arr.length;

  while (low < high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid][key] < value[key]) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  return low;
}

const users = [
  { name: "A", age: 20 },
  { name: "B", age: 25 },
  { name: "C", age: 30 },
  { name: "D", age: 40 },
];

const newUser = { name: "E", age: 28 };

const index = sortedIndexBy(users, newUser, "age");

console.log(index);
// 2
```

**Correction:** The correct index is `2`, not `3`, because `28` belongs between ages `25` and `30`.

### **Explanation**

Instead of comparing complete objects:

```javascript
arr[mid] < value;
```

We compare a specific property:

```javascript
arr[mid][key] < value[key];
```

### **Generic version using a selector**

A selector function makes this reusable for different properties.

```javascript
function sortedIndexBy(arr, value, selector) {
  let low = 0;
  let high = arr.length;

  while (low < high) {
    const mid = Math.floor((low + high) / 2);

    if (selector(arr[mid]) < selector(value)) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  return low;
}

const index = sortedIndexBy(users, newUser, (user) => user.age);

console.log(index); // 2
```

To insert without mutating the original:

```javascript
function insertSortedBy(arr, value, selector) {
  const index = sortedIndexBy(arr, value, selector);

  return [...arr.slice(0, index), value, ...arr.slice(index)];
}
```

**Complexity:**

- Finding index: O(log n).
- Inserting into a new array: O(n).
- Search auxiliary space: O(1).

**Important:** The array must already be sorted using the same selector and comparison logic.

## **10. Explain why binary search uses&#x20;**`low < high`**&#x20;instead of&#x20;**`low <= high`

This is an important senior interview question.

The answer depends on the binary search variant.

### **A. Lower-bound binary search**

Your original implementation uses:

```javascript
while (low < high)
```

Because `high` is an **exclusive boundary**.

Initially:

```javascript
let low = 0;
let high = arr.length;
```

The search interval is:

```plaintext
[low, high)
```

This means:

- `low` is included.
- `high` is excluded.

When:

```javascript
low === high;
```

The search interval is empty, and the insertion position has been found.

Example:

```javascript
arr = [10, 20, 30];
target = 25;
```

Eventually:

```javascript
low = 2;
high = 2;
```

The loop stops and returns `2`.

### **B. Traditional binary search**

Traditional binary search commonly uses:

```javascript
while (low <= high)
```

Because `high` is an **inclusive boundary**.

```javascript
function binarySearch(arr, target) {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid] === target) {
      return mid;
    }

    if (arr[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return -1;
}
```

When:

```javascript
low === high;
```

There is still one element left to check.

Therefore, the loop must execute.

### **Comparison**

| Feature             | Lower bound     | Traditional binary search |
| ------------------- | --------------- | ------------------------- |
| Loop                | `low < high`    | `low <= high`             |
| High initialization | `arr.length`    | `arr.length - 1`          |
| High boundary       | Exclusive       | Inclusive                 |
| Empty range         | `low === high`  | `low > high`              |
| Typical result      | Insertion index | Found index or -1         |

**Visual difference**

Lower bound: `[low, high)`

Included

...

Excluded

When low equals high, no search elements remain.

Traditional: `[low, high]`

Included

...

Included

When low equals high, one element remains to check.

**Interview takeaway:** Neither condition is universally better. Choose the loop condition based on whether your upper boundary is inclusive or exclusive, and keep the boundary updates consistent.

## **Quick practice tests**

You can use these to validate your implementations.

```javascript
const arr = [10, 20, 20, 20, 30, 40];

console.log(sortedIndex(arr, 20)); // 1
console.log(sortedLastIndex(arr, 20)); // 4
console.log(searchRange(arr, 20)); // [1, 3]
console.log(countOccurrences(arr, 20)); // 3

console.log(findCeiling(arr, 25)); // 30
console.log(findFloor(arr, 25)); // 20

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
