# **Binary Search – JavaScript Interview Preparation**

Your three implementations use the correct binary search approach. Binary Search is an efficient searching algorithm that repeatedly divides a **sorted search space into two halves**.

There are a few improvements to make, particularly around boundary conditions, consistent return values, and JavaScript implementation details.

## **1. Problem Statement**

Given a sorted array of integers and a target value, return the index of the target if it exists. Otherwise, return `-1`.

**Important:** The input array must be sorted in ascending order for these implementations to work correctly.

## **2. Input**

```javascript
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const target = 5;
```

## **3. Output**

```javascript
4;
```

The target `5` is present at index `4` (zero-based indexing).

If the target is `85`:

```javascript
-1;
```

## **4. Explanation**

Binary Search repeatedly divides the search range into two halves.

For example:

```plaintext
Array:  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
Target: 5

Step 1:
start = 0
end   = 9
mid   = 4

arr[mid] = 5

Target found at index 4.
```

**Binary search visualization**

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

## **6**

5

## **7**

6

## **8**

7

## **9**

8

## **10**

9

Start: index 0

Target found: index 4

End: index 9

If the middle element is:

- Equal to target: return its index.
- Greater than target: search the left half.
- Smaller than target: search the right half.

## **5. Review your three implementations**

### **Implementation 1: Recursive binary search**

Your code:

```javascript
function bsearch(arr, l, r, x) {
  if (r >= l) {
    let mid = l + Math.floor((r - l) / 2);

    if (arr[mid] == x) return mid;

    if (arr[mid] > x) return bsearch(arr, l, mid - 1, x);

    return bsearch(arr, mid + 1, r, x);
  }

  return -1;
}
```

**Issue in your driver code:**

```javascript
bsearch(num, 0, num.length, 85);
```

You are passing `num.length` as the last index.

The correct last index is:

```javascript
num.length - 1;
```

Otherwise, the first search range includes an invalid array index.

**Corrected implementation:**

```javascript
function bsearch(arr, left, right, target) {
  if (left > right) return -1;

  const mid = left + Math.floor((right - left) / 2);

  if (arr[mid] === target) return mid;

  if (arr[mid] > target) {
    return bsearch(arr, left, mid - 1, target);
  }

  return bsearch(arr, mid + 1, right, target);
}

const num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log(bsearch(num, 0, num.length - 1, 85)); // -1
console.log(bsearch(num, 0, num.length - 1, 1)); // 0
```

Other improvement: use `===` instead of `==` to avoid unintended type coercion.

### **Implementation 2: Iterative binary search**

Your implementation is correct, but there is one inconsistency:

```javascript
return false;
```

You return an index when found, but `false` when not found.

Prefer returning `-1` consistently.

Also, use `else if` because only one comparison branch can apply after the equality check.

**Improved implementation:**

```javascript
function binarySearch(arr, target) {
  let start = 0;
  let end = arr.length - 1;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      start = mid + 1;
    } else {
      end = mid - 1;
    }
  }

  return -1;
}
```

### **Implementation 3: Recursive helper**

Your recursive helper is also correct.

However, this is unnecessary:

```javascript
if (start > end) {
  return false;
}
```

Use `-1` instead.

**Improved version:**

```javascript
function binarySearch(arr, target) {
  return binarySearchHelper(arr, target, 0, arr.length - 1);
}

function binarySearchHelper(arr, target, start, end) {
  if (start > end) return -1;

  const mid = start + Math.floor((end - start) / 2);

  if (arr[mid] === target) return mid;

  if (arr[mid] < target) {
    return binarySearchHelper(arr, target, mid + 1, end);
  }

  return binarySearchHelper(arr, target, start, mid - 1);
}
```

## **6. Iterative vs Recursive Binary Search**

| Feature         | Iterative                     | Recursive                                |
| --------------- | ----------------------------- | ---------------------------------------- |
| Time            | O(log N)                      | O(log N)                                 |
| Auxiliary space | O(1)                          | O(log N)                                 |
| Call stack      | No recursion                  | Uses recursion                           |
| Performance     | Generally preferable in JS    | Function-call overhead                   |
| Stack overflow  | Avoids recursive stack growth | Possible for sufficiently deep recursion |

**Interview recommendation:** Prefer iterative binary search for production JavaScript code unless recursion is specifically requested.

## **7. Time and Space Complexity**

For an array containing N elements:

| Complexity      | Iterative | Recursive |
| --------------- | --------- | --------- |
| Best-case time  | O(1)      | O(1)      |
| Average time    | O(log N)  | O(log N)  |
| Worst-case time | O(log N)  | O(log N)  |
| Auxiliary space | O(1)      | O(log N)  |

Why O(log N)?

Each iteration halves the remaining search space:

\\[ N \rightarrow \frac{N}{2} \rightarrow \frac{N}{4} \rightarrow \frac{N}{8} \\]

After approximately \\(\log_2 N\\) iterations, the search space becomes empty or contains the target.

# **8. Important Binary Search Variations**

These are common senior JavaScript and DSA interview problems.

## **1. Find the first occurrence of a duplicate element**

Input:

```javascript
arr = [1, 2, 2, 2, 3, 4, 5];
target = 2;
```

Output:

```javascript
1;
```

```javascript
function firstOccurrence(arr, target) {
  let start = 0;
  let end = arr.length - 1;
  let result = -1;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);

    if (arr[mid] === target) {
      result = mid;
      end = mid - 1;
    } else if (arr[mid] < target) {
      start = mid + 1;
    } else {
      end = mid - 1;
    }
  }

  return result;
}
```

**Key idea:** When you find the target, save its index and continue searching left.

## **2. Find the last occurrence of a duplicate element**

Input:

```javascript
arr = [1, 2, 2, 2, 3, 4, 5];
target = 2;
```

Output:

```javascript
3;
```

```javascript
function lastOccurrence(arr, target) {
  let start = 0;
  let end = arr.length - 1;
  let result = -1;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);

    if (arr[mid] === target) {
      result = mid;
      start = mid + 1;
    } else if (arr[mid] < target) {
      start = mid + 1;
    } else {
      end = mid - 1;
    }
  }

  return result;
}
```

**Key idea:** When you find the target, save its index and continue searching right.

## **3. Find the lower bound**

The lower bound is the first index where:

\\[ arr[i] \geq target \\]

Input:

```javascript
arr = [1, 2, 2, 2, 3, 5, 7];
target = 2;
```

Output:

```javascript
1;
```

```javascript
function lowerBound(arr, target) {
  let start = 0;
  let end = arr.length;

  while (start < end) {
    const mid = start + Math.floor((end - start) / 2);

    if (arr[mid] < target) {
      start = mid + 1;
    } else {
      end = mid;
    }
  }

  return start;
}
```

Notice that `end = arr.length`, because the answer may be the insertion position after the final element.

## **4. Find the upper bound**

The upper bound is the first index where:

\\[ arr[i] > target \\]

```javascript
function upperBound(arr, target) {
  let start = 0;
  let end = arr.length;

  while (start < end) {
    const mid = start + Math.floor((end - start) / 2);

    if (arr[mid] <= target) {
      start = mid + 1;
    } else {
      end = mid;
    }
  }

  return start;
}
```

For:

```javascript
arr = [1, 2, 2, 2, 3, 5, 7];
target = 2;
```

Output:

```javascript
4;
```

## **5. Find the insertion position**

Return the index where the target should be inserted to preserve sorted order.

```javascript
function searchInsert(arr, target) {
  return lowerBound(arr, target);
}
```

Example:

```javascript
console.log(searchInsert([1, 3, 5, 6], 2));
// 1
```

## **6. Search in a rotated sorted array**

Input:

```javascript
arr = [4, 5, 6, 7, 0, 1, 2];
target = 0;
```

Output:

```javascript
4;
```

```javascript
function searchRotated(arr, target) {
  let start = 0;
  let end = arr.length - 1;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);

    if (arr[mid] === target) return mid;

    if (arr[start] <= arr[mid]) {
      if (target >= arr[start] && target < arr[mid]) {
        end = mid - 1;
      } else {
        start = mid + 1;
      }
    } else {
      if (target > arr[mid] && target <= arr[end]) {
        start = mid + 1;
      } else {
        end = mid - 1;
      }
    }
  }

  return -1;
}
```

Time: O(log N) when elements are distinct.

## **7. Find the minimum element in a rotated sorted array**

Input:

```javascript
arr = [4, 5, 6, 7, 0, 1, 2];
```

Output:

```javascript
0;
```

```javascript
function findMinimum(arr) {
  if (arr.length === 0) return undefined;

  let start = 0;
  let end = arr.length - 1;

  while (start < end) {
    const mid = start + Math.floor((end - start) / 2);

    if (arr[mid] > arr[end]) {
      start = mid + 1;
    } else {
      end = mid;
    }
  }

  return arr[start];
}
```

Time: O(log N) for distinct elements.

# **9. Senior-level binary search interview questions**

Here are 15 variations worth practicing next.

| #   | Problem                                        | Key concept                        |
| --- | ---------------------------------------------- | ---------------------------------- |
| 1   | Find first and last position of target         | Two binary searches                |
| 2   | Count occurrences of a target                  | Upper bound − lower bound          |
| 3   | Search in rotated sorted array with duplicates | Handle ambiguous boundaries        |
| 4   | Find peak element                              | Binary search on slope             |
| 5   | Find square root of an integer                 | Binary search on answer            |
| 6   | Find the smallest element in rotated array     | Modified binary search             |
| 7   | Search a 2D matrix                             | Flattened index mapping            |
| 8   | Find minimum eating speed                      | Binary search on answer            |
| 9   | Split array to minimize largest sum            | Feasibility predicate              |
| 10  | Find the Kth missing positive number           | Binary search on missing count     |
| 11  | Find the smallest capacity to ship packages    | Binary search on answer            |
| 12  | Find median of two sorted arrays               | Partition-based binary search      |
| 13  | Search an infinite sorted array                | Exponential search + binary search |
| 14  | Find the first bad version                     | Monotonic predicate                |
| 15  | Find the maximum minimum distance              | Binary search on answer            |

## **10. Important JavaScript interview details**

**1. Why use this midpoint calculation?**

```javascript
const mid = start + Math.floor((end - start) / 2);
```

It avoids potential overflow in languages with fixed-width integer arithmetic when using `(start + end) / 2`. JavaScript `Number` has different numeric behavior, but this remains a good general habit.

**2. Why use&#x20;**`start <= end`**?**

Because the search range is inclusive. When `start === end`, one element remains to be checked.

**3. Why use&#x20;**`start < end`**&#x20;for lower bound?**

Because lower bound uses a half-open interval `[start, end)`, where `end` is an exclusive boundary.

**4. Does binary search work on an unsorted array?**

No. Its elimination logic depends on sorted ordering or another monotonic property.

**5. What if the array contains duplicates?**

Ordinary binary search can return any matching index. Use first-occurrence or last-occurrence variants when the requirement specifies which match.

**My recommendation:** Master these four patterns before moving to harder binary search problems:

1. Standard binary search: `start <= end`.
2. Lower/upper bound: `start < end`.
3. Search in rotated arrays.
4. Binary search on answer using a monotonic feasibility condition.

These four patterns cover a large portion of interview-level binary search questions.

# **Binary Search – 15 Important Interview Problems in JavaScript**

These 15 problems cover the most important Binary Search patterns, from standard searching to advanced **Binary Search on Answer** and partition-based searching.

I'll explain each problem with its statement, input, output, approach, JavaScript implementation, complexity, and important interview points.

# **1. Find First and Last Position of Target**

LeetCode 34

Medium

### **Problem Statement**

Given a sorted array that may contain duplicates, find the first and last occurrence of a target.

Return `[-1, -1]` if the target does not exist.

**Input**

```javascript
arr = [5, 7, 7, 8, 8, 10];
target = 8;
```

**Output**

```javascript
[3, 4];
```

### **Approach**

Perform two binary searches:

- First search finds the leftmost occurrence.
- Second search finds the rightmost occurrence.

```javascript
function searchRange(arr, target) {
  function findFirst() {
    let left = 0,
      right = arr.length - 1;
    let result = -1;

    while (left <= right) {
      const mid = left + Math.floor((right - left) / 2);

      if (arr[mid] === target) {
        result = mid;
        right = mid - 1;
      } else if (arr[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    return result;
  }

  function findLast() {
    let left = 0,
      right = arr.length - 1;
    let result = -1;

    while (left <= right) {
      const mid = left + Math.floor((right - left) / 2);

      if (arr[mid] === target) {
        result = mid;
        left = mid + 1;
      } else if (arr[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    return result;
  }

  return [findFirst(), findLast()];
}
```

**Complexity:** O(log N) time, O(1) auxiliary space.

**Interview point:** When a target is found, don't return immediately. Continue searching in the required direction.

# **2. Count Occurrences of a Target**

Binary Search Pattern

### **Problem Statement**

Count how many times a target appears in a sorted array.

**Input**

```javascript
arr = [1, 2, 2, 2, 3, 4, 5];
target = 2;
```

**Output**

```javascript
3;
```

### **Approach**

Use:

\\[ Count = UpperBound - LowerBound \\]

- Lower bound: first index where `arr[i] >= target`.
- Upper bound: first index where `arr[i] > target`.

```javascript
function countOccurrences(arr, target) {
  function lowerBound() {
    let left = 0,
      right = arr.length;

    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);

      if (arr[mid] < target) left = mid + 1;
      else right = mid;
    }

    return left;
  }

  function upperBound() {
    let left = 0,
      right = arr.length;

    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);

      if (arr[mid] <= target) left = mid + 1;
      else right = mid;
    }

    return left;
  }

  return upperBound() - lowerBound();
}
```

**Complexity:** O(log N) time, O(1) space.

**Interview point:** This pattern is useful for frequency queries on sorted data.

# **3. Search in Rotated Sorted Array with Duplicates**

LeetCode 81

Medium

### **Problem Statement**

Search for a target in a rotated sorted array containing duplicates.

Return `true` if found, otherwise `false`.

**Input**

```javascript
arr = [2, 5, 6, 0, 0, 1, 2];
target = 0;
```

**Output**

```javascript
true;
```

### **Approach**

At least one half is normally sorted.

However, when:

```javascript
arr[left] === arr[mid] && arr[mid] === arr[right];
```

we cannot determine which half is sorted. Shrink both boundaries.

```javascript
function searchRotatedWithDuplicates(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (arr[mid] === target) return true;

    if (arr[left] === arr[mid] && arr[mid] === arr[right]) {
      left++;
      right--;
    } else if (arr[left] <= arr[mid]) {
      if (target >= arr[left] && target < arr[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (target > arr[mid] && target <= arr[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return false;
}
```

**Complexity:**

- Average: O(log N).
- Worst case: O(N), because duplicates can force boundary shrinking.
- Space: O(1).

**Interview point:** Duplicates can destroy the ability to eliminate half the search space.

# **4. Find Peak Element**

LeetCode 162

Medium

### **Problem Statement**

A peak element is an element strictly greater than its neighbors.

Find any peak index.

Assume virtual boundaries are negative infinity.

**Input**

```javascript
arr = [1, 2, 3, 1];
```

**Output**

```javascript
2;
```

The peak element is `3`.

### **Approach**

Compare the middle element with its right neighbor.

- If `arr[mid] < arr[mid + 1]`, a peak exists to the right.
- Otherwise, a peak exists at `mid` or to the left.

```javascript
function findPeakElement(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (arr[mid] < arr[mid + 1]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
}
```

**Complexity:** O(log N) time, O(1) space.

**Interview point:** This is binary search on the slope, not on a target value.

# **5. Find Square Root of an Integer**

LeetCode 69

Easy

### **Problem Statement**

Given a non-negative integer `x`, return the integer square root, rounded down.

**Input**

```javascript
x = 27;
```

**Output**

```javascript
5;
```

Because:

\\[ 5^2 \leq 27 < 6^2 \\]

### **Approach**

Search for the largest integer whose square is less than or equal to `x`.

```javascript
function mySqrt(x) {
  if (x < 2) return x;

  let left = 1;
  let right = Math.floor(x / 2);
  let result = 0;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (mid <= Math.floor(x / mid)) {
      result = mid;
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return result;
}
```

**Complexity:** O(log X) time, O(1) space.

**Interview point:** Using `mid <= x / mid` avoids multiplying large values and potentially overflowing fixed-width integer types.

# **6. Find the Smallest Element in Rotated Sorted Array**

LeetCode 153

Medium

### **Problem Statement**

Find the minimum element in a rotated sorted array with distinct elements.

**Input**

```javascript
arr = [4, 5, 6, 7, 0, 1, 2];
```

**Output**

```javascript
0;
```

### **Approach**

Compare the middle element with the rightmost element.

```javascript
function findMin(arr) {
  if (arr.length === 0) return undefined;

  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (arr[mid] > arr[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return arr[left];
}
```

**Complexity:** O(log N) time, O(1) space.

**Interview point:** For duplicates, use a separate condition when `arr[mid] === arr[right]`, decrementing `right`. Worst-case complexity becomes O(N).

# **7. Search a 2D Matrix**

LeetCode 74

Medium

### **Problem Statement**

Given a matrix where:

- Each row is sorted.
- The first element of each row is greater than the last element of the previous row.

Search for a target.

**Input**

```javascript
matrix = [
  [1, 3, 5, 7],
  [10, 11, 16, 20],
  [23, 30, 34, 60],
];

target = 3;
```

**Output**

```javascript
true;
```

### **Approach**

Treat the matrix as one sorted array without actually flattening it.

For a matrix with `cols` columns:

\\[ row = \lfloor mid / cols \rfloor \\]

\\[ col = mid \bmod cols \\]

```javascript
function searchMatrix(matrix, target) {
  if (!matrix.length || !matrix[0].length) return false;

  const rows = matrix.length;
  const cols = matrix[0].length;

  let left = 0;
  let right = rows * cols - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    const row = Math.floor(mid / cols);
    const col = mid % cols;

    const value = matrix[row][col];

    if (value === target) return true;
    if (value < target) left = mid + 1;
    else right = mid - 1;
  }

  return false;
}
```

**Complexity:** O(log(R × C)) time, O(1) space.

**Interview point:** This approach depends on the matrix having a globally sorted flattened order. A matrix where only rows and columns are individually sorted is a different problem.

# **8. Find Minimum Eating Speed**

LeetCode 875

Medium

### **Problem Statement**

A person must finish all piles of bananas within `h` hours.

Each hour, they eat at a fixed speed `k`. If a pile has fewer than `k` bananas, they finish that pile and cannot use the remaining time on another pile during that hour.

Find the minimum possible eating speed.

**Input**

```javascript
piles = [3, 6, 7, 11];
h = 8;
```

**Output**

```javascript
4;
```

### **Approach**

Binary search the possible eating speed.

Search range:

```plaintext
Minimum speed = 1
Maximum speed = maximum pile size
```

For each speed, calculate the hours needed.

```javascript
function minEatingSpeed(piles, h) {
  let left = 1;
  let right = Math.max(...piles);

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    let hours = 0;

    for (const pile of piles) {
      hours += Math.ceil(pile / mid);
    }

    if (hours <= h) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;
}
```

**Complexity:** O(N log M) time, O(1) space, where M is the largest pile.

**Interview point:** If a speed works, every larger speed also works. This is a monotonic feasibility condition.

# **9. Split Array to Minimize Largest Sum**

LeetCode 410

Hard

### **Problem Statement**

Split an array into exactly `k` non-empty contiguous subarrays.

Minimize the largest sum among those subarrays.

**Input**

```javascript
nums = [7, 2, 5, 10, 8];
k = 2;
```

**Output**

```javascript
18;
```

Optimal split:

```plaintext
[7, 2, 5] = 14
[10, 8]   = 18

Largest sum = 18
```

### **Approach**

Binary search the answer.

- Minimum possible largest sum = maximum array element.
- Maximum possible largest sum = sum of all elements.

For a candidate maximum, greedily count how many subarrays are required.

```javascript
function splitArray(nums, k) {
  let left = Math.max(...nums);
  let right = nums.reduce((sum, value) => sum + value, 0);

  function canSplit(maxSum) {
    let parts = 1;
    let currentSum = 0;

    for (const num of nums) {
      if (currentSum + num > maxSum) {
        parts++;
        currentSum = num;
      } else {
        currentSum += num;
      }
    }

    return parts <= k;
  }

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (canSplit(mid)) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;
}
```

**Complexity:** O(N log S) time, O(1) auxiliary space, where S is the sum of the elements.

**Important:** This implementation assumes non-negative array values.

**Interview point:** If you can split into fewer than `k` parts, you can split some non-empty parts further to reach exactly `k`, provided `k <= nums.length`.

# **10. Find the Kth Missing Positive Number**

LeetCode 1539

Easy

### **Problem Statement**

Given a sorted array of positive integers, find the kth missing positive number.

**Input**

```javascript
arr = [2, 3, 4, 7, 11];
k = 5;
```

**Output**

```javascript
9;
```

Missing numbers:

```plaintext
1, 5, 6, 8, 9, 10, ...
```

### **Approach**

At index `i`, the number of missing positive integers before `arr[i]` is:

\\[ missing(i) = arr[i] - (i + 1) \\]

Binary search for the first index where missing count is at least `k`.

```javascript
function findKthPositive(arr, k) {
  let left = 0;
  let right = arr.length;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    const missing = arr[mid] - (mid + 1);

    if (missing < k) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left + k;
}
```

**Complexity:** O(log N) time, O(1) space.

**Interview point:** Instead of searching the missing numbers themselves, search the index where the missing count reaches the required value.

# **11. Find the Smallest Capacity to Ship Packages**

LeetCode 1011

Medium

### **Problem Statement**

Ship packages in their original order within `days` days.

Find the minimum ship capacity required.

**Input**

```javascript
weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
days = 5;
```

**Output**

```javascript
15;
```

### **Approach**

Binary search the capacity.

- Minimum capacity = maximum package weight.
- Maximum capacity = sum of all weights.

```javascript
function shipWithinDays(weights, days) {
  let left = Math.max(...weights);
  let right = weights.reduce((sum, weight) => sum + weight, 0);

  function canShip(capacity) {
    let requiredDays = 1;
    let currentLoad = 0;

    for (const weight of weights) {
      if (currentLoad + weight > capacity) {
        requiredDays++;
        currentLoad = weight;
      } else {
        currentLoad += weight;
      }
    }

    return requiredDays <= days;
  }

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (canShip(mid)) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;
}
```

**Complexity:** O(N log S) time, O(1) auxiliary space.

**Interview point:** This is the same pattern as splitting an array to minimize its largest subarray sum.

# **12. Find Median of Two Sorted Arrays**

LeetCode 4

Hard

### **Problem Statement**

Given two sorted arrays, find their combined median without merging them.

**Input**

```javascript
nums1 = [1, 3];
nums2 = [2];
```

**Output**

```javascript
2;
```

### **Approach**

Binary search the smaller array to find a partition such that:

- All elements on the left are less than or equal to all elements on the right.
- The left partition contains half the total elements.

```javascript
function findMedianSortedArrays(nums1, nums2) {
  if (nums1.length > nums2.length) {
    return findMedianSortedArrays(nums2, nums1);
  }

  const m = nums1.length;
  const n = nums2.length;

  let left = 0;
  let right = m;

  while (left <= right) {
    const partitionX = left + Math.floor((right - left) / 2);
    const partitionY = Math.floor((m + n + 1) / 2) - partitionX;

    const maxLeftX = partitionX === 0 ? -Infinity : nums1[partitionX - 1];

    const minRightX = partitionX === m ? Infinity : nums1[partitionX];

    const maxLeftY = partitionY === 0 ? -Infinity : nums2[partitionY - 1];

    const minRightY = partitionY === n ? Infinity : nums2[partitionY];

    if (maxLeftX <= minRightY && maxLeftY <= minRightX) {
      if ((m + n) % 2 === 1) {
        return Math.max(maxLeftX, maxLeftY);
      }

      return (
        (Math.max(maxLeftX, maxLeftY) + Math.min(minRightX, minRightY)) / 2
      );
    }

    if (maxLeftX > minRightY) {
      right = partitionX - 1;
    } else {
      left = partitionX + 1;
    }
  }

  throw new Error("Input arrays must be sorted");
}
```

**Complexity:** O(log(min(M, N))) time, O(1) space.

**Interview point:** This is a partition-based binary search. Understanding the partition conditions is more important than memorizing the code.

# **13. Search an Infinite Sorted Array**

Interview Pattern

### **Problem Statement**

Imagine an array that is sorted but has no known end.

Find the index of a target.

In JavaScript, we'll simulate this with an array and treat out-of-range access as unavailable.

**Input**

```javascript
arr = [1, 3, 5, 7, 9, 11, 13, 15, 17];
target = 13;
```

**Output**

```javascript
6;
```

### **Approach**

First use exponential search to find a range containing the target.

Then perform ordinary binary search inside that range.

```javascript
function searchInfiniteArray(arr, target) {
  if (arr.length === 0) return -1;

  let left = 0;
  let right = 1;

  while (right < arr.length && arr[right] < target) {
    left = right;
    right *= 2;
  }

  right = Math.min(right, arr.length - 1);

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (arr[mid] === target) return mid;

    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return -1;
}
```

**Complexity:** O(log P) time, where P is the target's position, O(1) space.

**Interview point:** Exponential search is useful when the search boundary is unknown.

# **14. Find the First Bad Version**

LeetCode 278

Easy

### **Problem Statement**

Versions are numbered from `1` to `n`.

Once a version is bad, every subsequent version is also bad.

Find the first bad version.

**Input**

```javascript
n = 5;
badVersion = 4;
```

**Output**

```javascript
4;
```

### **Approach**

The condition is monotonic:

```plaintext
Good Good Good Bad Bad
```

Binary search for the first version where the predicate returns `true`.

```javascript
function firstBadVersion(n, isBadVersion) {
  let left = 1;
  let right = n;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (isBadVersion(mid)) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;
}
```

Example:

```javascript
const badVersion = 4;

const isBadVersion = (version) => version >= badVersion;

console.log(firstBadVersion(5, isBadVersion));
// 4
```

**Complexity:** O(log N) time, O(1) space.

**Interview point:** You don't need to know the exact values in the search space. You only need a monotonic true/false condition.

# **15. Find Maximum Minimum Distance**

Aggressive Cows Pattern

Medium

### **Problem Statement**

Given positions of stalls and `k` cows, place the cows in stalls such that the minimum distance between any two cows is maximized.

**Input**

```javascript
positions = [1, 2, 4, 8, 9];
k = 3;
```

**Output**

```javascript
3;
```

One optimal placement:

```plaintext
Cow 1: position 1
Cow 2: position 4
Cow 3: position 8

Minimum distance = 3
```

### **Approach**

Sort positions and binary search the minimum distance.

For each candidate distance, greedily check whether all cows can be placed.

```javascript
function maxMinDistance(positions, k) {
  if (k < 1 || k > positions.length) {
    throw new Error("Invalid number of cows");
  }

  const stalls = [...positions].sort((a, b) => a - b);

  let left = 0;
  let right = stalls[stalls.length - 1] - stalls[0];

  function canPlace(distance) {
    let count = 1;
    let lastPosition = stalls[0];

    for (let i = 1; i < stalls.length; i++) {
      if (stalls[i] - lastPosition >= distance) {
        count++;
        lastPosition = stalls[i];

        if (count >= k) return true;
      }
    }

    return count >= k;
  }

  while (left < right) {
    const mid = left + Math.ceil((right - left) / 2);

    if (canPlace(mid)) {
      left = mid;
    } else {
      right = mid - 1;
    }
  }

  return left;
}
```

**Complexity:**

- Sorting: O(N log N).
- Binary search: O(N log R).
- Space: O(N) for the copied and sorted array.

Here, R is the difference between the maximum and minimum positions.

**Interview point:** This is a maximization problem. When a candidate distance is feasible, try a larger distance.

# **16. Summary: All 15 Binary Search Patterns**

| #   | Problem                       | Time complexity      | Main pattern         |
| --- | ----------------------------- | -------------------- | -------------------- |
| 1   | First and last occurrence     | O(log N)             | Boundary search      |
| 2   | Count occurrences             | O(log N)             | Lower/upper bound    |
| 3   | Rotated array with duplicates | O(N) worst           | Modified search      |
| 4   | Peak element                  | O(log N)             | Slope                |
| 5   | Integer square root           | O(log X)             | Search on answer     |
| 6   | Minimum in rotated array      | O(log N)             | Pivot search         |
| 7   | Search 2D matrix              | O(log(RC))           | Index mapping        |
| 8   | Minimum eating speed          | O(N log M)           | Feasibility          |
| 9   | Split array largest sum       | O(N log S)           | Feasibility          |
| 10  | Kth missing positive          | O(log N)             | Missing count        |
| 11  | Ship packages                 | O(N log S)           | Feasibility          |
| 12  | Median of two arrays          | O(log min(M,N))      | Partition            |
| 13  | Infinite sorted array         | O(log P)             | Exponential + binary |
| 14  | First bad version             | O(log N)             | Monotonic predicate  |
| 15  | Maximum minimum distance      | O(N log N + N log R) | Maximization         |

## **17. Test your understanding**

Try these questions before looking at the implementations again.

**Binary Search mini quiz**

0/5 answered

**1. For first occurrence, what should happen after finding the target?**

Return immediately

Move right boundary left

Move left boundary right

**2. What is the worst-case time complexity of rotated-array search with duplicates?**

O(log N)

O(N)

O(N log N)

**3. Why does binary search on eating speed work?**

Piles are sorted

Feasibility is monotonic

The answer is always a power of two

**4. For lower bound, what does the returned index represent?**

Last value smaller than target

First value greater than target

First value greater than or equal to target

**5. In the maximum-minimum-distance problem, what happens when a distance is feasible?**

Try a smaller distance

Try a larger distance

Stop searching

Submit answers

**Recommended learning order:** Problems 1–7 first, then 8–11 (binary search on answer), followed by 12–15 (advanced patterns). This builds the patterns progressively rather than memorizing 15 separate solutions.
