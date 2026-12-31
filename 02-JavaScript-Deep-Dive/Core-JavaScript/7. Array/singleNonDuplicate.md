***singleNonDuplicate.md***

The function `singleNonDuplicate` is designed to solve the problem where you are given a sorted array where every element appears exactly twice except for one element that appears once. The goal is to find that single element.

The approach uses **binary search**, which significantly improves the time complexity to **O(log n)**, compared to a brute-force solution that would take **O(n)** time.

### Explanation of the Algorithm

1. **Initial Setup**:  
   You are given a sorted array `nums`, and the goal is to find the unique element that appears only once. All other elements appear exactly twice. You use a binary search approach to locate this element.

2. **Binary Search**:  
   We initialize `left` to 0 and `right` to `nums.length - 1`. The idea is to repeatedly divide the search space in half based on the index `mid`:

   - For each mid element, we check whether it is at an even or odd index and whether it is paired with its neighbor.

   - **Even Index**: If `mid` is even, the element at `mid` should ideally be paired with the next element (i.e., `nums[mid] === nums[mid + 1]`).
     - If they are paired, the single element must be on the right side, so we move `left = mid + 2`.
     - If they are not paired, the single element is on the left side, so we move `right = mid`.

   - **Odd Index**: If `mid` is odd, the element at `mid` should ideally be paired with the previous element (i.e., `nums[mid] === nums[mid - 1]`).
     - If they are paired, the single element must be on the right side, so we move `left = mid + 1`.
     - If they are not paired, the single element is on the left side, so we move `right = mid`.

3. **Termination**:  
   The loop continues until `left` equals `right`, at which point `nums[left]` will be the single non-duplicate element.

### Code Walkthrough

#### First Example

```javascript
console.log(singleNonDuplicate([1, 1, 2, 3, 3, 4, 4, 8, 8])); // Output: 2
```

- **Step-by-step**:
  1. **mid = 4** (`nums[4] = 3`), since `mid` is even, we check if `nums[4] === nums[5]`. It is `false`, so the single element is to the left of `mid`, hence `right = 4`.
  2. **mid = 2** (`nums[2] = 2`), since `mid` is even, we check if `nums[2] === nums[3]`. It is `false`, so the single element is to the left of `mid`, hence `right = 2`.
  3. Finally, `left = right = 2`, so the unique element is `nums[2] = 2`.

#### Second Example

```javascript
console.log(singleNonDuplicate([3, 3, 7, 7, 10, 11, 11])); // Output: 10
```

- **Step-by-step**:
  1. **mid = 3** (`nums[3] = 7`), since `mid` is odd, we check if `nums[3] === nums[2]`. It is `true`, so the single element is to the right of `mid`, hence `left = 4`.
  2. **mid = 5** (`nums[5] = 11`), since `mid` is odd, we check if `nums[5] === nums[4]`. It is `false`, so the single element is to the left of `mid`, hence `right = 5`.
  3. **mid = 4** (`nums[4] = 10`), since `mid` is even, we check if `nums[4] === nums[5]`. It is `false`, so the single element is to the left of `mid`, hence `right = 4`.
  4. Finally, `left = right = 4`, so the unique element is `nums[4] = 10`.

### Time and Space Complexity

- **Time Complexity**:  
  The time complexity is **O(log n)** because we are using a binary search, which halves the search space in each iteration.

- **Space Complexity**:  
  The space complexity is **O(1)**, as we are only using a few additional variables (`left`, `right`, `mid`) and not using extra space proportional to the input size.

### Final Code

```javascript
function singleNonDuplicate(nums) {
    let left = 0;
    let right = nums.length - 1;
  
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
  
      // Check if the middle element is paired with its expected neighbor based on its position (even or odd index)
      if (mid % 2 === 0) { // Even index (should be paired with left neighbor)
        if (nums[mid] === nums[mid + 1]) {
          left = mid + 2; // If paired, move left to search the right half
        } else {
          right = mid; // If not paired, the single element is in the left half
        }
      } else { // Odd index (should be paired with right neighbor)
        if (nums[mid] === nums[mid - 1]) {
          left = mid + 1; // If paired, move left to search the right half
        } else {
          right = mid; // If not paired, the single element is in the left half
        }
      }
    }
  
    return nums[left];
}

// Examples
console.log(singleNonDuplicate([1, 1, 2, 3, 3, 4, 4, 8, 8])); // Output: 2
console.log(singleNonDuplicate([3, 3, 7, 7, 10, 11, 11])); // Output: 10
```

### Conclusion

The `singleNonDuplicate` function is an optimal solution to find the single element in a sorted array where all other elements appear exactly twice. It efficiently uses binary search with a time complexity of **O(log n)** and a space complexity of **O(1)**, making it well-suited for large input arrays.

# `singleNonDuplicate.md`**&#x20;– Find the Single Element in a Sorted Array**

Your binary search approach is correct and optimal for this problem (LeetCode 540).

**Problem requirements:**

- The array is sorted.
- Every element appears exactly twice.
- Exactly one element appears once.
- Find the single element in O(log n) time and O(1) extra space.

One small correction in your explanation: at an even index, the expected pair is the **next element**, not the left neighbor. Your actual code handles this correctly.

## **1. Recommended approach – Binary search**

I recommend a slightly simpler implementation: always make `mid` even, then compare it with the next element.

```javascript
function singleNonDuplicate(nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    let mid = Math.floor((left + right) / 2);

    // Ensure mid is even.
    if (mid % 2 === 1) {
      mid--;
    }

    if (nums[mid] === nums[mid + 1]) {
      // Pair is correct. Single element is on the right.
      left = mid + 2;
    } else {
      // Pair is broken. Single element is here or on the left.
      right = mid;
    }
  }

  return nums[left];
}

console.log(singleNonDuplicate([1, 1, 2, 3, 3, 4, 4, 8, 8]));
// 2

console.log(singleNonDuplicate([3, 3, 7, 7, 10, 11, 11]));
// 10

console.log(singleNonDuplicate([1, 1, 2]));
// 2

console.log(singleNonDuplicate([0, 1, 1]));
// 0
```

### **Why do we make&#x20;**`mid`**&#x20;even?**

Before the single element, pairs occupy:

```plaintext
Index:  0  1  2  3  4  5  6  7
Value:  1  1  3  3  5  5  7  7
```

After the single element shifts the pairing:

```plaintext
Index:  0  1  2  3  4  5  6  7  8
Value:  1  1  2  3  3  4  4  8  8
```

The pairing pattern is:

- Before the single element: pairs start at even indices.
- After the single element: pairs start at odd indices.

Therefore, we always compare an even index with the next index.

## **2. Dry run**

Input:

```javascript
[1, 1, 2, 3, 3, 4, 4, 8, 8]
```

**Binary search iterations**

| **Step** | **mid** | **Comparison**                               | **Decision** |
| -------- | ------- | -------------------------------------------- | ------------ |
| 1        | 4       | `3 !== 3`? Actually `nums[4]=3`, `nums[5]=4` | `right = 4`  |
| 2        | 2       | `2 !== 3`                                    | `right = 2`  |
| 3        | 0       | `1 === 1`                                    | `left = 2`   |

**Final answer**

# **2**

The search finishes when `left === right`.

## **3. Alternative approaches**

### **Approach 1 – Original binary search using even/odd conditions**

Your original implementation is also correct. It explicitly handles both possible positions of `mid`.

```javascript
function singleNonDuplicate(nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (mid % 2 === 0) {
      if (nums[mid] === nums[mid + 1]) {
        left = mid + 2;
      } else {
        right = mid;
      }
    } else {
      if (nums[mid] === nums[mid - 1]) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
  }

  return nums[left];
}
```

Both binary search implementations have the same complexity:

- Time: O(log n)
- Extra space: O(1)

The even-index version is slightly easier to explain because it uses only one pair comparison.

### **Approach 2 – Linear search using a loop**

Compare adjacent elements. If they match, skip both. Otherwise, the current element is the answer.

```javascript
function singleNonDuplicate(nums) {
  for (let i = 0; i < nums.length; i += 2) {
    if (nums[i] !== nums[i + 1]) {
      return nums[i];
    }
  }
}
```

Example:

```javascript
singleNonDuplicate([1, 1, 2, 3, 3, 4, 4]);
// 2
```

Dry run:

```plaintext
i = 0 → 1 === 1 → skip
i = 2 → 2 !== 3 → return 2
```

- Time: O(n)
- Extra space: O(1)

**When useful:** When the array is small or the O(log n) constraint is not required.

### **Approach 3 – Using XOR**

The XOR approach from the previous problem also works here.

```javascript
function singleNonDuplicate(nums) {
  let result = 0;

  for (const num of nums) {
    result ^= num;
  }

  return result;
}
```

- Time: O(n)
- Extra space: O(1)

**Limitation:** It does not take advantage of the sorted array. It also inherits JavaScript's 32-bit bitwise limitation for `Number` values.

### **Approach comparison**

| Approach         | Time         | Extra space | Uses sorted order? |
| ---------------- | ------------ | ----------- | ------------------ |
| Binary search    | O(log n)     | O(1)        | Yes                |
| Linear pair scan | O(n)         | O(1)        | Yes                |
| XOR              | O(n)         | O(1)        | No                 |
| Map frequency    | O(n) average | O(n)        | No                 |

**Best interview choice:** Binary search, because it meets the required O(log n) time complexity.

## **4. Edge cases**

| Input             | Output | Explanation                 |
| ----------------- | ------ | --------------------------- |
| `[1]`             | `1`    | Only one element            |
| `[1, 1, 2]`       | `2`    | Single element at end       |
| `[1, 2, 2]`       | `1`    | Single element at beginning |
| `[1, 1, 2, 2, 3]` | `3`    | Single element at end       |
| `[0, 1, 1]`       | `0`    | Supports zero               |
| `[-5, -5, -2]`    | `-2`   | Supports negative numbers   |
| `[1, 1, 2, 3, 3]` | `2`    | Single element in middle    |

The algorithm assumes a nonempty, sorted array of odd length where exactly one element occurs once and all others occur twice.

For an empty array, the function needs a separate guard:

```javascript
if (nums.length === 0) {
  throw new Error("Input array cannot be empty");
}
```

Do not validate every pair or verify sorting in the production version if you must preserve O(log n) time. Such full validation would take O(n).

## **5. Common mistakes in binary search**

| Mistake                                                           | Why it is incorrect                              |
| ----------------------------------------------------------------- | ------------------------------------------------ |
| `left = mid + 1` when an even-index pair matches                  | Skips the next element of the pair               |
| Forgetting to make `mid` even                                     | Can break the pair-comparison logic              |
| Using `while (left <= right)` without adjusting the algorithm     | Can cause incorrect boundaries or infinite loops |
| Comparing `nums[mid]` with the wrong neighbor                     | Pair alignment depends on index parity           |
| Using `right = mid - 1` when the single element could be at `mid` | May discard the answer                           |
| Using binary search on an unsorted array                          | The pairing pattern is no longer guaranteed      |

**Correction to the first dry-run row above:** At `mid = 4`, the comparison is `nums[4] = 3` against `nums[5] = 4`, so they are unequal and `right = 4`.

## **6. Senior JavaScript interview questions**

**Interview practice**

12/12 revealed

1.Why does binary search work for this problem?

Because the sorted array has a predictable pair-alignment pattern. Before the single element, pairs start at even indices; after it, pairs start at odd indices.

2.Why must the array length be odd?

Every duplicated element contributes two positions, and the single element contributes one. Therefore, the total length is odd.

3.Why do we make mid even in the simplified solution?

An even index is the expected starting position of a pair before the single element, so we can consistently compare nums[mid] with nums[mid + 1].

4.What happens if nums[mid] equals nums[mid + 1]?

The pair is intact, so the single element must be to the right. Move left to mid + 2.

5.What happens if nums[mid] does not equal nums[mid + 1]?

The pair alignment has changed or the single element is at mid. Keep the left half by setting right = mid.

6.Why do we use left < right instead of left <= right?

The search maintains a candidate interval. Once both boundaries meet, the remaining element is the answer.

7.Can we solve this problem using XOR?

Yes, in O(n) time and O(1) extra space, but XOR does not exploit the sorted order and JavaScript Number bitwise operations use 32-bit integers.

8.What is the difference between LeetCode 136 and LeetCode 540?

LeetCode 136 uses XOR without requiring sorted input. LeetCode 540 uses binary search on sorted input to achieve O(log n) time.

9.Can this binary search work if the array is not sorted?

No. The pair-alignment pattern depends on sorted, adjacent duplicate pairs.

10.Why is right = mid safer than right = mid - 1?

The single element could be at mid itself, so removing mid could discard the answer.

11.How would you find the single element if every other number appeared three times?

That is a different problem. Bit counting modulo three or a state-machine bitwise approach can solve it under suitable integer constraints.

12.How would you verify the input assumptions?

Check that the array is nonempty, sorted, odd in length, and contains exactly one single value with all others paired. Full verification takes O(n), so it should be separate from the O(log n) search when complexity is strict.

Hide all answers

## **7. Final interview takeaway**

Remember this pairing pattern:

**Before the single element**

**A**

0

**A**

1

**B**

2

**B**

3

**C**

4

**C**

5

**After the single element shifts pairing**

**A**

0

**A**

1

**X**

2

**B**

3

**B**

4

**C**

5

**C**

6

X = single element

**Best solution to remember:**

```javascript
function singleNonDuplicate(nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    let mid = Math.floor((left + right) / 2);

    if (mid % 2 === 1) mid--;

    if (nums[mid] === nums[mid + 1]) {
      left = mid + 2;
    } else {
      right = mid;
    }
  }

  return nums[left];
}
```

**Interview takeaway:** Use the sorted array's pair-index pattern to eliminate half the search space in every iteration. This achieves O(log n) time and O(1) extra space.
