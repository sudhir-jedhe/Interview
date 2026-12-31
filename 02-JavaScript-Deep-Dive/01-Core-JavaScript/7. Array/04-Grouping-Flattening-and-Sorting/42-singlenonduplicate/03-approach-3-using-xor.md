# Approach 3 – Using XOR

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
