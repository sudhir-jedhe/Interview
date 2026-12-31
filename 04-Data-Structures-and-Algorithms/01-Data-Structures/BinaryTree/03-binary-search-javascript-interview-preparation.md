# **Binary Search – JavaScript (Interview Preparation)**

Binary Search is an efficient searching algorithm used to find an element in a **sorted array**.

- Time Complexity: O(log n)
- Space Complexity: O(1) for iterative implementation.
- Requirement: Sorted data.

## **1. Basic Binary Search – LeetCode #704**

**Problem:** Given a sorted array and a target, return its index. If not found, return `-1`.

```javascript
var search = function(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);

    if (nums[mid] === target) {
      return mid;
    }

    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
};
```

**Example:**

```javascript
nums = [-1, 0, 3, 5, 9, 12];
target = 9;

// Output: 4
```

## **2. How Binary Search Works**

**Example:** Search for `9`

Step 1 of 3

Compare middle

**1**

LEFT

**3**

**5**

**7**

MID

**9**

**11**

**13**

RIGHT

Middle = 7. Since 7 is less than 9, search the right half.

PreviousNext stepReset

## **3. Important Binary Search Variations**

| LeetCode | Problem                                 | Main concept            |
| -------- | --------------------------------------- | ----------------------- |
| #704     | Binary Search                           | Basic search            |
| #35      | Search Insert Position                  | Lower bound             |
| #34      | Find First and Last Position            | Boundary search         |
| #33      | Search in Rotated Sorted Array          | Modified binary search  |
| #81      | Search in Rotated Sorted Array II       | Duplicates              |
| #153     | Find Minimum in Rotated Sorted Array    | Find minimum            |
| #154     | Find Minimum in Rotated Sorted Array II | Duplicates              |
| #162     | Find Peak Element                       | Binary search on slope  |
| #278     | First Bad Version                       | Search answer space     |
| #69      | Sqrt(x)                                 | Binary search on answer |
| #74      | Search a 2D Matrix                      | Matrix binary search    |
| #875     | Koko Eating Bananas                     | Minimum feasible answer |
| #1011    | Capacity to Ship Packages               | Minimum capacity        |
| #1482    | Minimum Number of Days to Make Bouquets | Feasibility search      |
| #4       | Median of Two Sorted Arrays             | Partition-based search  |

## **4. Important Templates**

### **A. Find an exact target**

```javascript
function binarySearch(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] === target) return mid;

    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}
```

### **B. Find first occurrence (lower bound)**

```javascript
function lowerBound(nums, target) {
  let left = 0;
  let right = nums.length;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
}
```

### **C. Find last occurrence**

```javascript
function upperBound(nums, target) {
  let left = 0;
  let right = nums.length;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] <= target) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left - 1;
}
```

## **5. Common Interview Questions**

1. Why does binary search require sorted data?
2. Why do we use `left <= right` in standard binary search?
3. What is the difference between `left < right` and `left <= right`?
4. Why calculate middle using `left + (right - left) / 2`?
5. How do you find the first occurrence of a duplicate?
6. How do you find the last occurrence?
7. How do you search in a rotated sorted array?
8. How do you find the minimum element in a rotated array?
9. Can binary search work on answers instead of array indices?
10. How would you implement binary search recursively?

## **6. Recommended Practice Order**

**Binary search progress**

# **0/12**

**#704** – Binary Search

**#35** – Search Insert Position

**#34** – Find First and Last Position

**#69** – Sqrt(x)

**#278** – First Bad Version

**#33** – Search in Rotated Sorted Array

**#153** – Find Minimum in Rotated Sorted Array

**#162** – Find Peak Element

**#74** – Search a 2D Matrix

**#875** – Koko Eating Bananas

**#1011** – Capacity to Ship Packages

**#4** – Median of Two Sorted Arrays

Reset progress

**My recommendation:** Master #704, #35, #34, and #33 first. These four teach the core binary search patterns used in many senior JavaScript coding interviews.

# **Binary Search – 15 LeetCode Solutions + 10 Senior Interview Questions (JavaScript)**

Binary Search is one of the most important coding interview patterns. The key is to understand the different templates rather than memorizing individual solutions.

# **Part 1: 15 LeetCode problems with JavaScript solutions**

## **1. #704 – Binary Search**

**Concept:** Basic binary search.

```javascript
var search = function(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] === target) return mid;

    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
};
```

- Time: O(log n)
- Space: O(1)

## **2. #35 – Search Insert Position**

**Concept:** Find the lower bound: first index where the value is greater than or equal to target.

```javascript
var searchInsert = function(nums, target) {
  let left = 0;
  let right = nums.length;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
};
```

Example:

```javascript
nums = [1, 3, 5, 6];
target = 2;

// Output: 1
```

- Time: O(log n)
- Space: O(1)

## **3. #34 – Find First and Last Position of Element**

**Concept:** Two binary searches – first occurrence and last occurrence.

```javascript
var searchRange = function(nums, target) {
  function findFirst() {
    let left = 0;
    let right = nums.length - 1;
    let answer = -1;

    while (left <= right) {
      const mid = left + Math.floor((right - left) / 2);

      if (nums[mid] === target) {
        answer = mid;
        right = mid - 1;
      } else if (nums[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    return answer;
  }

  function findLast() {
    let left = 0;
    let right = nums.length - 1;
    let answer = -1;

    while (left <= right) {
      const mid = left + Math.floor((right - left) / 2);

      if (nums[mid] === target) {
        answer = mid;
        left = mid + 1;
      } else if (nums[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    return answer;
  }

  return [findFirst(), findLast()];
};
```

- Time: O(log n)
- Space: O(1)

## **4. #33 – Search in Rotated Sorted Array**

**Concept:** Identify which half is sorted, then decide where to search.

```javascript
var search = function(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] === target) return mid;

    // Left half is sorted.
    if (nums[left] <= nums[mid]) {
      if (target >= nums[left] && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      // Right half is sorted.
      if (target > nums[mid] && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return -1;
};
```

- Time: O(log n)
- Space: O(1)

## **5. #81 – Search in Rotated Sorted Array II**

**Concept:** Handle duplicates. When both boundaries equal the middle, discard one boundary.

```javascript
var search = function(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] === target) return true;

    // Cannot identify which half is sorted.
    if (
      nums[left] === nums[mid] &&
      nums[mid] === nums[right]
    ) {
      left++;
      right--;
      continue;
    }

    if (nums[left] <= nums[mid]) {
      if (target >= nums[left] && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (target > nums[mid] && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return false;
};
```

- Average: O(log n) in typical cases
- Worst case: O(n), due to duplicates.
- Space: O(1)

## **6. #153 – Find Minimum in Rotated Sorted Array**

**Concept:** Compare middle element with the rightmost element.

```javascript
var findMin = function(nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return nums[left];
};
```

- Time: O(log n)
- Space: O(1)

## **7. #154 – Find Minimum in Rotated Sorted Array II**

**Concept:** Same as #153, but handle duplicates.

```javascript
var findMin = function(nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else if (nums[mid] < nums[right]) {
      right = mid;
    } else {
      right--;
    }
  }

  return nums[left];
};
```

- Average: O(log n)
- Worst case: O(n)
- Space: O(1)

## **8. #162 – Find Peak Element**

**Concept:** Binary search on the slope.

```javascript
var findPeakElement = function(nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] > nums[mid + 1]) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;
};
```

- Time: O(log n)
- Space: O(1)

**Why it works:** If the slope is descending, a peak exists at the middle or to its left. Otherwise, a peak exists to its right.

## **9. #278 – First Bad Version**

**Concept:** Find the first position satisfying a monotonic condition.

```javascript
var solution = function(isBadVersion) {
  return function(n) {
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
  };
};
```

- Time: O(log n)
- Space: O(1), excluding the supplied API.

## **10. #69 – Sqrt(x)**

**Concept:** Binary search on the answer.

```javascript
var mySqrt = function(x) {
  let left = 0;
  let right = x;
  let answer = 0;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (mid <= Math.floor(x / mid || 1)) {
      answer = mid;
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return answer;
};
```

A cleaner version that avoids division by zero:

```javascript
var mySqrt = function(x) {
  let left = 0;
  let right = x;
  let answer = 0;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (mid === 0 || mid <= x / mid) {
      answer = mid;
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return answer;
};
```

- Time: O(log x)
- Space: O(1)

## **11. #74 – Search a 2D Matrix**

**Concept:** Treat the matrix as one sorted array.

```javascript
var searchMatrix = function(matrix, target) {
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

    if (value < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return false;
};
```

- Time: O(log(m × n))
- Space: O(1)

For robust handling of an empty matrix, add:

```javascript
if (!matrix.length || !matrix[0].length) return false;
```

## **12. #875 – Koko Eating Bananas**

**Concept:** Binary search for the minimum feasible eating speed.

```javascript
var minEatingSpeed = function(piles, h) {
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
};
```

- Time: O(n log M), where M is the largest pile.
- Space: O(1)

**Interview point:** As speed increases, the required hours never increase. This is a monotonic feasibility condition.

## **13. #1011 – Capacity to Ship Packages Within D Days**

**Concept:** Binary search for minimum feasible capacity.

```javascript
var shipWithinDays = function(weights, days) {
  let left = Math.max(...weights);
  let right = weights.reduce((sum, weight) => sum + weight, 0);

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    let requiredDays = 1;
    let currentLoad = 0;

    for (const weight of weights) {
      if (currentLoad + weight > mid) {
        requiredDays++;
        currentLoad = 0;
      }

      currentLoad += weight;
    }

    if (requiredDays <= days) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;
};
```

- Time: O(n log S), where S is the sum of weights.
- Space: O(1)

## **14. #1482 – Minimum Number of Days to Make Bouquets**

**Concept:** Binary search over days and check feasibility.

```javascript
var minDays = function(bloomDay, m, k) {
  if (m * k > bloomDay.length) return -1;

  let left = Math.min(...bloomDay);
  let right = Math.max(...bloomDay);

  function canMakeBouquets(day) {
    let bouquets = 0;
    let flowers = 0;

    for (const bloom of bloomDay) {
      if (bloom <= day) {
        flowers++;

        if (flowers === k) {
          bouquets++;
          flowers = 0;
        }
      } else {
        flowers = 0;
      }
    }

    return bouquets >= m;
  }

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (canMakeBouquets(mid)) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;
};
```

- Time: O(n log D), where D is the range of bloom days.
- Space: O(1)

**Interview point:** Flowers must be adjacent. You cannot combine flowers from separate groups.

## **15. #4 – Median of Two Sorted Arrays**

**Concept:** Binary search on the smaller array to find a correct partition.

```javascript
var findMedianSortedArrays = function(nums1, nums2) {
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

    const maxLeftX =
      partitionX === 0 ? -Infinity : nums1[partitionX - 1];

    const minRightX =
      partitionX === m ? Infinity : nums1[partitionX];

    const maxLeftY =
      partitionY === 0 ? -Infinity : nums2[partitionY - 1];

    const minRightY =
      partitionY === n ? Infinity : nums2[partitionY];

    if (maxLeftX <= minRightY && maxLeftY <= minRightX) {
      if ((m + n) % 2 === 1) {
        return Math.max(maxLeftX, maxLeftY);
      }

      return (
        Math.max(maxLeftX, maxLeftY) +
        Math.min(minRightX, minRightY)
      ) / 2;
    }

    if (maxLeftX > minRightY) {
      right = partitionX - 1;
    } else {
      left = partitionX + 1;
    }
  }

  return 0;
};
```

- Time: O(log(min(m, n)))
- Space: O(1)

**Interview point:** This is a difficult problem. Understand how the partition ensures every left-side value is less than or equal to every right-side value.

# **Part 2: 10 senior interview questions and answers**

## **1. Why does binary search require sorted data?**

Binary search eliminates half of the search range after each comparison.

For example:

```javascript
const nums = [10, 20, 30, 40, 50, 60, 70];
const target = 60;
```

If the middle value is 40:

- If target is greater than 40, search right.
- If target is smaller than 40, search left.

This decision is reliable because the array is sorted.

Without sorted data, we cannot safely eliminate either half.

**Interview answer:** Binary search requires sorted data or another monotonic property that allows us to discard half the search space.

## **2. Why do we use **`left <= right`** in standard binary search?**

Because the search range is inclusive.

```javascript
while (left <= right)
```

When `left === right`, one element remains and must still be checked.

Example:

```javascript
nums = [10];
target = 10;
```

If we use `left < right`, the loop never executes and we miss the target.

## **3. Difference between **`left < right`** and **`left <= right`**?**

| Condition       | Typical use                |
| --------------- | -------------------------- |
| `left <= right` | Inclusive search range     |
| `left < right`  | Converging boundary search |

**Inclusive template:**

```javascript
while (left <= right) {
  const mid = Math.floor((left + right) / 2);

  if (nums[mid] === target) return mid;

  if (nums[mid] < target) {
    left = mid + 1;
  } else {
    right = mid - 1;
  }
}
```

**Converging template:**

```javascript
while (left < right) {
  const mid = Math.floor((left + right) / 2);

  if (nums[mid] < target) {
    left = mid + 1;
  } else {
    right = mid;
  }
}

return left;
```

The second template finds the first index whose value is at least the target.

## **4. Why calculate middle using **`left + (right - left) / 2`**?**

The expression:

```javascript
const mid = left + Math.floor((right - left) / 2);
```

avoids potential integer overflow in languages with fixed-width integer types, such as Java and C++.

In JavaScript, Number arithmetic is different, but this is still a good standard habit.

## **5. How do you find the first occurrence of a duplicate?**

Use binary search and continue searching left after finding the target.

```javascript
function firstOccurrence(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  let answer = -1;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);

    if (nums[mid] === target) {
      answer = mid;
      right = mid - 1;
    } else if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return answer;
}
```

Example:

```javascript
nums = [1, 2, 2, 2, 3, 4];
target = 2;

// Output: 1
```

## **6. How do you find the last occurrence?**

When the target is found, continue searching right.

```javascript
function lastOccurrence(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  let answer = -1;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);

    if (nums[mid] === target) {
      answer = mid;
      left = mid + 1;
    } else if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return answer;
}
```

Example:

```javascript
nums = [1, 2, 2, 2, 3, 4];
target = 2;

// Output: 3
```

## **7. How do you search in a rotated sorted array?**

First determine which half is sorted.

Example:

```javascript
nums = [4, 5, 6, 7, 0, 1, 2];
target = 0;
```

Steps:

1. Calculate middle.
2. Check whether the left half is sorted.
3. If the target belongs to that half, search left.
4. Otherwise, search right.
5. Repeat until found or the range is empty.

This gives O(log n) time when there are no duplicates.

## **8. How do you find the minimum element in a rotated array?**

Compare `nums[mid]` with `nums[right]`.

```javascript
if (nums[mid] > nums[right]) {
  left = mid + 1;
} else {
  right = mid;
}
```

Why?

- If middle is greater than right, minimum must be on the right.
- Otherwise, the minimum is at middle or to its left.

Time complexity: O(log n) without duplicates.

## **9. Can binary search work on answers instead of array indices?**

Yes. This is called **Binary Search on Answer**.

Examples:

- Koko Eating Bananas (#875)
- Capacity to Ship Packages (#1011)
- Minimum Days to Make Bouquets (#1482)

Example: Koko Eating Bananas.

We search for the minimum eating speed that allows all bananas to be eaten within the available hours.

The important condition is monotonic:

```plaintext
Speed 1 → Not possible
Speed 2 → Not possible
Speed 3 → Possible
Speed 4 → Possible
Speed 5 → Possible
```

Once an answer becomes possible, all larger speeds are also possible.

Therefore, binary search can find the smallest valid speed.

## **10. How would you implement binary search recursively?**

```javascript
function binarySearch(nums, target) {
  function search(left, right) {
    if (left > right) return -1;

    const mid = Math.floor(left + (right - left) / 2);

    if (nums[mid] === target) {
      return mid;
    }

    if (nums[mid] < target) {
      return search(mid + 1, right);
    }

    return search(left, mid - 1);
  }

  return search(0, nums.length - 1);
}
```

- Time: O(log n)
- Auxiliary space: O(log n) because of the recursive call stack.

# **Part 3: Important patterns to remember**

| Pattern                  | Problems                |
| ------------------------ | ----------------------- |
| Basic binary search      | #704                    |
| Lower bound              | #35                     |
| First/last occurrence    | #34                     |
| Rotated array            | #33, #81                |
| Minimum in rotated array | #153, #154              |
| Binary search on slope   | #162                    |
| First true / boundary    | #278                    |
| Binary search on answer  | #69, #875, #1011, #1482 |
| Matrix binary search     | #74                     |
| Partition binary search  | #4                      |

## **Part 4: Interview practice checklist**

**15 problem tracker**

# **0/15**

**#704** – Binary Search

**#35** – Search Insert Position

**#34** – Find First and Last Position

**#33** – Search in Rotated Sorted Array

**#81** – Search in Rotated Sorted Array II

**#153** – Find Minimum in Rotated Sorted Array

**#154** – Find Minimum in Rotated Sorted Array II

**#162** – Find Peak Element

**#278** – First Bad Version

**#69** – Sqrt(x)

**#74** – Search a 2D Matrix

**#875** – Koko Eating Bananas

**#1011** – Capacity to Ship Packages

**#1482** – Minimum Number of Days to Make Bouquets

**#4** – Median of Two Sorted Arrays

Reset progress

**Senior React/JavaScript interview tip:** Don't just memorize the code. Be prepared to explain the search-space invariant, why each pointer moves, why the loop terminates, and how duplicates or empty input affect complexity.
