***search-in-rotated-sorted-array.md***

=The code you've provided implements a solution for searching an element (`target`) in a rotated sorted array, and it does so with a time complexity of O(log n), which meets the problem's requirement. Let's break down how the algorithm works and its logic.

### Problem Recap

Given a rotated sorted array and a target value, we need to find the index of the target using an O(log n) approach. The array was originally sorted but might have been rotated at an unknown pivot.

### Key Insights

1. **Binary Search**: The core idea is to leverage binary search, as it provides a time complexity of O(log n). However, the array isn't simply sorted—it has been rotated.
2. **Identifying Sorted Half**: In any rotation, one half of the array will be sorted, while the other half will be unsorted. By checking the left and right halves of the array, we can decide which half to discard in order to narrow down the search.
3. **Conditions to Adjust Search Range**:
   - If the left half is sorted, we check if the target lies within this range.
   - If not, we check if the right half is sorted, and similarly adjust the search range.

### Code Walkthrough

```javascript
function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    // If the target is found at the middle element
    if (nums[mid] === target) {
      return mid;
    }

    // Check if the left half is sorted (based on the first and middle elements)
    if (nums[left] <= nums[mid]) {
      // If the target is within the sorted left half
      if (target >= nums[left] && target < nums[mid]) {
        right = mid - 1;
      } else {
        // Search in the unsorted right half
        left = mid + 1;
      }
    } else {
      // Check if the right half is sorted (based on the middle and last elements)
      if (target > nums[mid] && target <= nums[right]) {
        left = mid + 1;
      } else {
        // Search in the unsorted left half
        right = mid - 1;
      }
    }
  }

  // Target not found
  return -1;
}
```

### Detailed Explanation

1. **Initialize pointers**:
   - `left` starts at the beginning of the array (`0`).
   - `right` starts at the end of the array (`nums.length - 1`).

2. **Binary Search Loop**:
   - While `left <= right`, we calculate the middle index: `mid = Math.floor((left + right) / 2)`.
   - If `nums[mid] === target`, we immediately return the index `mid` as the target is found.

3. **Check for Sorted Half**:
   - If the left half is sorted (i.e., `nums[left] <= nums[mid]`):
     - If the target lies within the range of the sorted half (`nums[left] <= target < nums[mid]`), move the `right` pointer to `mid - 1` to search in the left half.
     - If the target doesn't lie in the sorted left half, move the `left` pointer to `mid + 1` to search in the right half.
   - If the right half is sorted (i.e., `nums[mid] < nums[right]`):
     - If the target lies within the range of the sorted right half (`nums[mid] < target <= nums[right]`), move the `left` pointer to `mid + 1` to search in the right half.
     - Otherwise, move the `right` pointer to `mid - 1` to search in the left half.

4. **If the target is not found**:
   - If we exit the loop (i.e., `left > right`), it means the target is not present in the array, and we return `-1`.

### Example Walkthrough

#### Example 1

```javascript
console.log(search([4, 5, 6, 7, 0, 1, 2], 0)); // Output: 4
```

1. The array is `[4, 5, 6, 7, 0, 1, 2]`, rotated at index `3`.
2. Target is `0`, and we perform binary search:
   - Initially, `left = 0` and `right = 6`.
   - `mid = 3` (`nums[mid] = 7`).
   - Since `nums[left] = 4 <= nums[mid] = 7`, the left half is sorted. Since `0` is not in the range `[4, 7]`, we search the right half by setting `left = mid + 1 = 4`.
   - Now, `left = 4`, `right = 6`. `mid = 5` (`nums[mid] = 1`).
   - The left half `[0, 1]` is sorted. Since `0` is in the range `[0, 1]`, we search the left half by setting `right = mid - 1 = 4`.
   - Finally, `left = 4`, `right = 4`, `mid = 4` (`nums[mid] = 0`), and we find the target at index `4`.

#### Example 2

```javascript
console.log(search([4, 5, 6, 7, 0, 1, 2], 3)); // Output: -1
```

1. The target `3` is not in the array, so after running the binary search, the result is `-1`.

#### Example 3

```javascript
console.log(search([1], 0)); // Output: -1
```

1. The target `0` is not in the array, so the result is `-1`.

### Edge Cases

- If the array has only one element, the algorithm will correctly return the index if the target matches or `-1` if it doesn't.
- The algorithm works efficiently even when the array is not rotated (i.e., no pivot).

### Time Complexity

- **Time Complexity**: O(log n). This is due to the binary search approach, where in each iteration we halve the search space.
- **Space Complexity**: O(1). We only use a constant amount of extra space for the variables `left`, `right`, and `mid`.

### Conclusion

This solution effectively and efficiently solves the problem by using binary search and leveraging the properties of a rotated sorted array. It ensures a logarithmic time complexity, which is optimal for this problem.

Your solution correctly implements **Search in Rotated Sorted Array (LeetCode 33)** using modified binary search.

It achieves the required **O(log n) time and O(1) space complexity**, provided the array contains distinct values.

The key interview concept is:

> At every iteration, at least one half of the rotated sorted array is guaranteed to be sorted. Identify that half, check whether the target belongs to its range, and discard the other half.

There is one important assumption to mention: this implementation is for arrays with **distinct elements**. If duplicates are allowed, additional handling is required and the worst-case complexity can become O(n).

# **1. Recommended implementation**

Your implementation is correct. Here is a slightly refined version with a safer midpoint calculation:

```javascript
function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] === target) {
      return mid;
    }

    // Left half is sorted
    if (nums[left] <= nums[mid]) {
      if (target >= nums[left] && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    }
    // Right half is sorted
    else {
      if (target > nums[mid] && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return -1;
}
```

# **2. Understand the two possible cases**

**Case A: Left half is sorted**

Example: target = 5

**4**

**5**

**6**

**7**

**0**

**1**

**2**

Green = sorted left half

Since 5 belongs to the range [4, 7], search the left half.

**Case B: Right half is sorted**

Example: target = 1

**6**

**7**

**0**

**1**

**2**

**3**

**4**

Green = sorted right half

Since 1 belongs to the range [1, 4], search the right half.

# **3. Dry run**

Input:

```javascript
nums = [4, 5, 6, 7, 0, 1, 2];
target = 0;
```

| Iteration | Left | Mid | Right | Mid value | Decision                  |
| --------- | ---- | --- | ----- | --------- | ------------------------- |
| 1         | 0    | 3   | 6     | 7         | Left sorted; search right |
| 2         | 4    | 5   | 6     | 1         | Left sorted; search left  |
| 3         | 4    | 4   | 4     | 0         | Target found              |

Result: index 4

# **4. Alternative approaches**

There are several ways to solve this problem. In interviews, explain why you choose one over another.

## **Approach A: Find pivot, then perform normal binary search**

First find the smallest element (rotation pivot), then determine which sorted portion can contain the target.

```javascript
function searchWithPivot(nums, target) {
  if (nums.length === 0) return -1;

  let left = 0;
  let right = nums.length - 1;

  // Find index of the smallest element
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  const pivot = left;

  // Choose the correct sorted section
  if (target >= nums[pivot] && target <= nums[nums.length - 1]) {
    left = pivot;
    right = nums.length - 1;
  } else {
    left = 0;
    right = pivot - 1;
  }

  // Standard binary search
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

console.log(searchWithPivot([4, 5, 6, 7, 0, 1, 2], 0));
// 4
```

**Complexity:** O(log n) time, O(1) space.

**When useful:** When you want to understand the rotation pivot separately or reuse the pivot to search multiple targets in the same array.

## **Approach B: Linear search**

```javascript
function linearSearch(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === target) {
      return i;
    }
  }

  return -1;
}
```

- Time: O(n).
- Space: O(1).
- Simple, but does not satisfy the O(log n) requirement for this problem.

**When useful:** Small arrays or unsorted arrays where binary search cannot be applied.

## **Approach C: Search using&#x20;**`findIndex()`

```javascript
function searchUsingFindIndex(nums, target) {
  return nums.findIndex(value => value === target);
}
```

- Time: O(n).
- Space: O(1) auxiliary space.
- Concise, but performs a linear scan.

This is not the expected interview solution when O(log n) is required.

# **5. Important variation: What if duplicates are allowed?**

Consider:

```javascript
const nums = [2, 5, 6, 0, 0, 1, 2];
```

The original algorithm uses this condition:

```javascript
nums[left] <= nums[mid]
```

With duplicates, both halves can appear sorted without revealing which half contains the rotation point.

For example:

```javascript
nums = [1, 0, 1, 1, 1];
```

When the left, middle, and right values are all equal, we cannot determine which side to discard safely.

Use this variation (LeetCode 81):

```javascript
function searchWithDuplicates(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] === target) return true;

    // Cannot determine which half is sorted
    if (
      nums[left] === nums[mid] &&
      nums[mid] === nums[right]
    ) {
      left++;
      right--;
    } else if (nums[left] <= nums[mid]) {
      // Left half is sorted
      if (target >= nums[left] && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      // Right half is sorted
      if (target > nums[mid] && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return false;
}

console.log(searchWithDuplicates([2, 5, 6, 0, 0, 1, 2], 0));
// true
```

**Complexity:**

- Average / typical case: O(log n).
- Worst case: O(n), when duplicates prevent us from identifying the sorted half.

# **6. Edge cases**

| Input             | Target | Expected |
| ----------------- | ------ | -------- |
| `[]`              | 5      | `-1`     |
| `[1]`             | 1      | `0`      |
| `[1]`             | 2      | `-1`     |
| `[1,2,3,4,5]`     | 4      | `3`      |
| `[4,5,1,2,3]`     | 2      | `3`      |
| `[3,1]`           | 1      | `1`      |
| `[5,1,3]`         | 5      | `0`      |
| `[4,5,6,7,0,1,2]` | 3      | `-1`     |

# **7. Common interview mistakes**

1. Using `left < right` instead of `left <= right` in the original binary search. The final remaining element must also be checked.
2. Forgetting to exclude `mid` after confirming it is not the target.
3. Using incorrect boundary conditions:
   - Left sorted: `target >= nums[left] && target < nums[mid]`.
   - Right sorted: `target > nums[mid] && target <= nums[right]`.
4. Assuming the array always contains a rotation. It may be completely sorted.
5. Claiming the distinct-elements implementation works for duplicates.
6. Sorting the array before searching. That changes the original indices and costs O(n log n).

# **8. Senior JavaScript interview questions**

Try answering before revealing the solutions.

**Interview practice**

15/15 revealed

1.Why does binary search still work on a rotated sorted array?

Because at least one half of the current search interval is sorted when all elements are distinct. We can use its boundaries to determine whether the target belongs there.

2.Why do we check nums[left] <= nums[mid]?

This identifies the sorted left half, including the case where the interval has only one element.

3.Why is the left-half target condition target < nums[mid], not <=?

We already checked whether nums[mid] equals the target. Therefore, the remaining left-side search must exclude mid.

4.Why do we use target > nums[mid] for the right half?

The middle element has already been checked, so the right-side range starts strictly after mid.

5.What is the time complexity of the modified binary search?

O(log n), because each iteration eliminates approximately half of the remaining search interval.

6.What is the space complexity?

O(1), because the iterative implementation uses only a fixed number of variables.

7.Does this algorithm work when the array is not rotated?

Yes. The entire array is sorted, so the left-half condition and range checks still correctly guide the search.

8.What changes when duplicate elements are allowed?

Both halves can appear sorted or indistinguishable. When left, mid, and right values are equal, increment left and decrement right. Worst-case time can become O(n).

9.What is the difference between LeetCode 33 and LeetCode 81?

LeetCode 33 assumes distinct elements and returns the target index. LeetCode 81 allows duplicates and asks whether the target exists.

10.How can you find the rotation pivot?

Use binary search to find the minimum element. With distinct elements, compare nums[mid] against nums[right] and narrow the interval accordingly.

11.Can you search multiple targets efficiently in the same rotated array?

Find the pivot once, then perform ordinary binary search in the appropriate sorted segment for each target. Pivot discovery costs O(log n), and each search costs O(log n).

12.Why is linear search not preferred here?

It takes O(n) time and does not meet the problem's required O(log n) complexity.

13.What happens if the target is smaller than every element?

The search interval keeps shrinking until left exceeds right, and the function returns -1.

14.Why calculate mid as left + Math.floor((right - left) / 2)?

It avoids the potential overflow of adding left and right in languages with fixed-width integer arithmetic. JavaScript Number has different limits, but this is a portable binary-search convention.

15.How would you return all matching indices when duplicates exist?

The problem becomes different: finding all occurrences may require O(n) in the worst case. A Boolean search alone does not identify every matching position.

Hide all answers

# **9. Final comparison**

| Approach                      | Time            | Space | Recommended use            |
| ----------------------------- | --------------- | ----- | -------------------------- |
| Modified binary search        | O(log n)        | O(1)  | Best for distinct elements |
| Pivot + binary search         | O(log n)        | O(1)  | Repeated searches          |
| Linear search                 | O(n)            | O(1)  | Simple fallback            |
| Binary search with duplicates | O(n) worst case | O(1)  | Duplicate elements allowed |

**Senior interview takeaway:** Don't memorize the conditions alone. Explain why one half must be sorted, how the target range determines which half to discard, and why duplicates change the complexity guarantee.
