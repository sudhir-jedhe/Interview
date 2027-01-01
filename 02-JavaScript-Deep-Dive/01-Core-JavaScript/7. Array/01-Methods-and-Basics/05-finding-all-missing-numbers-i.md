# **Find Missing Numbers in JavaScript – Interview Preparation**

Your explanation is correct. There are two important variations of this problem:

1. Find **all missing numbers** within a given range.
2. Find **one missing number** from a sequence containing exactly one missing value.

Let's explore the approaches, edge cases, and time/space complexities.

## **1. Problem statement**

Given an array of integers, find all missing numbers between the minimum and maximum values.

**Input:**

```javascript
[1, 2, 3, 5, 7];
```

**Output:**

```javascript
[4, 6];
```

**Explanation:**

The expected sequence is:

Expected sequence: 1 to 7

# **1**

Present

# **2**

Present

# **3**

Present

# **4**

Missing

# **5**

Present

# **6**

Missing

# **7**

Present

## **2. Approach 1: Using Set (Recommended)**

```javascript
function findMissingNumbers(arr) {
  if (arr.length === 0) return [];

  const min = Math.min(...arr);
  const max = Math.max(...arr);

  const set = new Set(arr);
  const missing = [];

  for (let i = min; i <= max; i++) {
    if (!set.has(i)) {
      missing.push(i);
    }
  }

  return missing;
}

console.log(findMissingNumbers([1, 2, 3, 5, 7]));
// [4, 6]
```

**Complexity:**

- Time: O(n + r), where `r = max - min + 1`.
- Space: O(n + k), where `k` is the number of missing values.

Why use Set?

- Fast average lookup: O(1).
- Handles duplicate values.
- Simple implementation.

**Important:** `Math.min(...arr)` and `Math.max(...arr)` can exceed argument limits for very large arrays. A loop is safer for large inputs.

## **3. Approach 2: Using Sorting**

Sort the array and compare consecutive numbers.

```javascript
function findMissingNumbers(arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  const missing = [];

  for (let i = 1; i < sorted.length; i++) {
    for (let num = sorted[i - 1] + 1; num < sorted[i]; num++) {
      missing.push(num);
    }
  }

  return missing;
}

console.log(findMissingNumbers([1, 2, 3, 5, 7]));
// [4, 6]
```

**Complexity:**

- Time: O(n log n + k).
- Space: O(n + k), including the copied array and output.

This approach is useful when you need sorted sequence processing.

## **4. Approach 3: Mathematical formula (Exactly one missing number)**

If the array contains numbers from `1` to `n`, with exactly one missing number and no duplicates:

\\[ \text{Missing} = \frac{n(n+1)}{2} - \text{Actual Sum} \\]

```javascript
function findMissingNumber(arr, n) {
  const expectedSum = (n * (n + 1)) / 2;

  const actualSum = arr.reduce((sum, num) => sum + num, 0);

  return expectedSum - actualSum;
}

console.log(findMissingNumber([1, 2, 3, 5], 5));
// 4
```

**Complexity:**

- Time: O(n).
- Space: O(1).

Limitation: JavaScript `Number` precision can become an issue for sufficiently large integer values.

## **5. Approach 4: Using XOR**

XOR is another efficient approach for exactly one missing number.

Properties:

```javascript
a ^ a = 0
a ^ 0 = a
a ^ b ^ a = b
```

```javascript
function findMissingNumber(arr, n) {
  let xor = 0;

  for (let i = 1; i <= n; i++) {
    xor ^= i;
  }

  for (const num of arr) {
    xor ^= num;
  }

  return xor;
}

console.log(findMissingNumber([1, 2, 3, 5], 5));
// 4
```

**Complexity:**

- Time: O(n).
- Space: O(1).

This works when the input contains exactly one missing number, with all other values appearing exactly once.

## **6. Edge cases to consider**

| Input             | Expected output |
| ----------------- | --------------- |
| `[1, 2, 3, 5, 7]` | `[4, 6]`        |
| `[1, 2, 3]`       | `[]`            |
| `[1, 3]`          | `[2]`           |
| `[5, 7, 9]`       | `[6, 8]`        |
| `[1, 1, 3, 3]`    | `[2]`           |
| `[]`              | `[]`            |
| `[-3, -1, 1]`     | `[-2, 0]`       |

One important clarification: If you want missing numbers from a known range such as `1` to `10`, you should accept `start` and `end` as arguments rather than infer the range from the array.

### **Improved reusable implementation**

```javascript
function findMissingNumbers(arr, start, end) {
  const set = new Set(arr);
  const missing = [];

  for (let i = start; i <= end; i++) {
    if (!set.has(i)) {
      missing.push(i);
    }
  }

  return missing;
}

console.log(findMissingNumbers([1, 2, 3, 5, 7], 1, 10));

// [4, 6, 8, 9, 10]
```

## **7. Interview comparison**

| Approach    | Time           | Extra space | Best use            |
| ----------- | -------------- | ----------- | ------------------- |
| Set         | O(n + r)       | O(n + k)    | All missing numbers |
| Sorting     | O(n log n + k) | O(n + k)    | Ordered processing  |
| Sum formula | O(n)           | O(1)        | Exactly one missing |
| XOR         | O(n)           | O(1)        | Exactly one missing |

## **8. Senior-level follow-up questions**

Try implementing these variations:

1. Find all missing numbers from `1` to `n`.
2. Find exactly two missing numbers without using a Set.
3. Find missing numbers without sorting or modifying the original array.
4. Find missing numbers in an array containing duplicates.
5. Find missing numbers in an unsorted array in O(n) time.
6. Find missing positive integers when negative values are also present.
7. Find the first missing positive integer in O(n) time and O(1) auxiliary space.
8. Find missing numbers from a very large range without allocating an array proportional to the range.
9. Find missing ranges in a sorted array.
10. Find missing numbers in a streaming sequence where values arrive one at a time.

**My recommendation for interviews:** Master the Set approach first, then the XOR and mathematical approaches. Pay particular attention to the difference between finding one missing number and finding all missing numbers.

# **Find Missing Numbers in JavaScript – 10 Interview Problems**

We'll solve all 10 variations with JavaScript implementations, examples, explanations, and time/space complexity.

The most important distinction is understanding the input constraints. Some problems allow extra space, while others require in-place algorithms.

## **1. Find all missing numbers from&#x20;**`1`**&#x20;to&#x20;**`n`

**Problem statement:** Given an array containing numbers from `1` to `n`, find all numbers that are missing.

**Input:**

```javascript
arr = [1, 2, 5, 7];
n = 7;
```

**Output:**

```javascript
[3, 4, 6];
```

### **Approach: Set**

```javascript
function findMissingNumbers(arr, n) {
  const set = new Set(arr);
  const missing = [];

  for (let i = 1; i <= n; i++) {
    if (!set.has(i)) {
      missing.push(i);
    }
  }

  return missing;
}

console.log(findMissingNumbers([1, 2, 5, 7], 7));
// [3, 4, 6]
```

**Explanation:**

1. Store all array elements in a Set.
2. Iterate from `1` to `n`.
3. Check whether each number exists.
4. If it doesn't exist, add it to the result.

**Complexity:**

- Time: O(n + m), where `m` is the input array length.
- Space: O(m + k), where `k` is the number of missing values.

## **2. Find exactly two missing numbers without using a Set**

**Problem statement:** Given numbers from `1` to `n`, exactly two numbers are missing. Find both without using a Set.

**Input:**

```javascript
arr = [1, 2, 4, 6];
n = 6;
```

**Output:**

```javascript
[3, 5];
```

### **Approach: XOR**

XOR has these useful properties:

```javascript
a ^ (a === 0);
a ^ (0 === a);
```

First XOR all numbers from `1` to `n` with all array elements.

The result is:

```plaintext
3 ^ 5
```

We need to separate the two missing numbers.

### **Implementation**

```javascript
function findTwoMissingNumbers(arr, n) {
  let xor = 0;

  // XOR all expected numbers.
  for (let i = 1; i <= n; i++) {
    xor ^= i;
  }

  // XOR all existing numbers.
  for (const num of arr) {
    xor ^= num;
  }

  // Get rightmost set bit.
  const bit = xor & -xor;

  let first = 0;
  let second = 0;

  // Separate expected numbers.
  for (let i = 1; i <= n; i++) {
    if (i & bit) {
      first ^= i;
    } else {
      second ^= i;
    }
  }

  // Separate existing numbers.
  for (const num of arr) {
    if (num & bit) {
      first ^= num;
    } else {
      second ^= num;
    }
  }

  return [first, second].sort((a, b) => a - b);
}

console.log(findTwoMissingNumbers([1, 2, 4, 6], 6));
// [3, 5]
```

**Explanation:**

- XOR cancels all numbers that appear in both sequences.
- The remaining XOR is the XOR of the two missing numbers.
- `xor & -xor` identifies a bit where the two missing numbers differ.
- Grouping numbers by that bit separates the missing values.

**Complexity:**

- Time: O(n + m).
- Auxiliary space: O(1).

**Important JavaScript limitation:** Bitwise operators use signed 32-bit integer conversions. This implementation is suitable for positive integers in the 32-bit range. For larger safe integers, use a `BigInt` XOR implementation or another algorithm.

## **3. Find missing numbers without sorting or modifying the original array**

**Problem statement:** Find every missing number from `1` to `n`, without sorting or changing the input.

**Input:**

```javascript
arr = [1, 4, 2, 6];
n = 6;
```

**Output:**

```javascript
[3, 5];
```

### **Approach: Set**

```javascript
function findMissingNumbers(arr, n) {
  const seen = new Set(arr);
  const result = [];

  for (let i = 1; i <= n; i++) {
    if (!seen.has(i)) {
      result.push(i);
    }
  }

  return result;
}

const arr = [1, 4, 2, 6];

console.log(findMissingNumbers(arr, 6));
// [3, 5]

console.log(arr);
// [1, 4, 2, 6]
```

**Why this approach?**

- No sorting.
- No mutation.
- Fast membership checking.
- Handles duplicates.

**Complexity:**

- Time: O(n + m).
- Space: O(m + k).

Here, `m` is the array length and `k` is the result size.

## **4. Find missing numbers in an array containing duplicates**

**Problem statement:** Given an array with duplicates, find missing numbers from `1` to `n`.

**Input:**

```javascript
arr = [1, 2, 2, 4, 6, 6];
n = 6;
```

**Output:**

```javascript
[3, 5];
```

### **Approach: Set**

```javascript
function findMissingNumbers(arr, n) {
  const set = new Set(arr);
  const missing = [];

  for (let i = 1; i <= n; i++) {
    if (!set.has(i)) {
      missing.push(i);
    }
  }

  return missing;
}

console.log(findMissingNumbers([1, 2, 2, 4, 6, 6], 6));
// [3, 5]
```

Duplicates don't affect the result because a Set stores unique values.

### **Alternative: Frequency array**

```javascript
function findMissingNumbers(arr, n) {
  const frequency = new Array(n + 1).fill(0);

  for (const num of arr) {
    if (Number.isInteger(num) && num >= 1 && num <= n) {
      frequency[num]++;
    }
  }

  const missing = [];

  for (let i = 1; i <= n; i++) {
    if (frequency[i] === 0) {
      missing.push(i);
    }
  }

  return missing;
}
```

**Complexity:**

- Time: O(n + m).
- Space: O(n).

## **5. Find missing numbers in an unsorted array in O(n) time**

**Problem statement:** Find all missing numbers from `1` to `n` in an unsorted array.

**Input:**

```javascript
arr = [4, 3, 2, 7, 8, 2, 3, 1];
n = 8;
```

**Output:**

```javascript
[5, 6];
```

### **Approach: In-place index marking**

This approach uses the array itself to mark which numbers have appeared.

**Important constraints:**

- Array values are integers from `1` to `n`.
- Duplicates are allowed.
- The input array can be modified.

```javascript
function findMissingNumbers(arr) {
  const n = arr.length;

  // Mark numbers that exist.
  for (let i = 0; i < n; i++) {
    const num = Math.abs(arr[i]);

    if (num >= 1 && num <= n) {
      const index = num - 1;

      if (arr[index] > 0) {
        arr[index] = -arr[index];
      }
    }
  }

  const missing = [];

  // Positive positions represent missing numbers.
  for (let i = 0; i < n; i++) {
    if (arr[i] > 0) {
      missing.push(i + 1);
    }
  }

  return missing;
}

const arr = [4, 3, 2, 7, 8, 2, 3, 1];

console.log(findMissingNumbers(arr));
// [5, 6]
```

### **Visual explanation**

Initially:

```plaintext
[4, 3, 2, 7, 8, 2, 3, 1]
```

After marking:

```plaintext
[-4, -3, -2, -7, 8, 2, -3, -1]
```

Positive positions:

```plaintext
Index:  0  1  2  3  4  5  6  7
Value: -4 -3 -2 -7  8  2 -3 -1
```

Positions 5 and 6 are positive.

Therefore, missing numbers are:

```javascript
[5, 6];
```

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1), excluding the output array.
- Input mutation: Yes.

This is a classic LeetCode problem: **448 – Find All Numbers Disappeared in an Array**.

## **6. Find missing positive integers when negative values are also present**

**Problem statement:** Given an unsorted array containing negative, zero, and positive integers, find missing positive numbers from `1` to `n`.

**Input:**

```javascript
arr = [-1, 1, 3, 5, 0];
n = 6;
```

**Output:**

```javascript
[2, 4, 6];
```

### **Approach: Set**

```javascript
function findMissingPositiveNumbers(arr, n) {
  const set = new Set(arr.filter((num) => Number.isInteger(num) && num > 0));

  const missing = [];

  for (let i = 1; i <= n; i++) {
    if (!set.has(i)) {
      missing.push(i);
    }
  }

  return missing;
}

console.log(findMissingPositiveNumbers([-1, 1, 3, 5, 0], 6));
// [2, 4, 6]
```

Negative numbers and zero are ignored.

**Complexity:**

- Time: O(m + n).
- Space: O(m + k).

### **Alternative: In-place marking**

The same index-marking technique from question 5 works if you first normalize values outside `1..n`:

```javascript
function findMissingPositiveNumbers(arr) {
  const n = arr.length;

  for (let i = 0; i < n; i++) {
    if (arr[i] <= 0 || arr[i] > n) {
      arr[i] = n + 1;
    }
  }

  for (let i = 0; i < n; i++) {
    const num = Math.abs(arr[i]);

    if (num >= 1 && num <= n) {
      arr[num - 1] = -Math.abs(arr[num - 1]);
    }
  }

  const missing = [];

  for (let i = 0; i < n; i++) {
    if (arr[i] > 0) {
      missing.push(i + 1);
    }
  }

  return missing;
}

console.log(findMissingPositiveNumbers([-1, 1, 3, 5, 0]));
// [2, 4, 6]
```

## **7. Find the first missing positive integer in O(n) time and O(1) auxiliary space**

Important interview problem

**Problem statement:** Given an unsorted integer array, find the smallest missing positive integer.

**Input:**

```javascript
[3, 4, -1, 1];
```

**Output:**

```javascript
2;
```

### **Approach: Cyclic placement**

The key observation:

For an array of length `n`, the answer must be between `1` and `n + 1`.

Try placing each number `x` at index `x - 1`.

For example:

```plaintext
Value 1 → index 0
Value 2 → index 1
Value 3 → index 2
Value 4 → index 3
```

### **Implementation**

```javascript
function firstMissingPositive(nums) {
  const n = nums.length;

  let i = 0;

  while (i < n) {
    const correctIndex = nums[i] - 1;

    if (nums[i] > 0 && nums[i] <= n && nums[i] !== nums[correctIndex]) {
      [nums[i], nums[correctIndex]] = [nums[correctIndex], nums[i]];
    } else {
      i++;
    }
  }

  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) {
      return i + 1;
    }
  }

  return n + 1;
}

console.log(firstMissingPositive([3, 4, -1, 1]));
// 2
```

### **Walkthrough**

Initial:

```plaintext
[3, 4, -1, 1]
```

After cyclic placement:

```plaintext
[1, -1, 3, 4]
```

Check indexes:

| Index | Expected | Actual |
| ----- | -------- | ------ |
| 0     | 1        | 1      |
| 1     | 2        | -1     |
| 2     | 3        | 3      |
| 3     | 4        | 4      |

At index 1, the expected number is 2, but the actual number is -1.

Therefore:

```javascript
2;
```

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).
- Input mutation: Yes.

Although there is a nested-looking `while` pattern, each successful swap puts a value into its correct position. The total number of swaps is bounded by O(n).

This is LeetCode **41 – First Missing Positive**.

## **8. Find missing numbers from a very large range without allocating an array proportional to the range**

**Problem statement:** Find missing numbers from a large numeric range without creating a Set or frequency array proportional to the entire range.

Example:

```javascript
arr = [1, 2, 5, 8, 10];
start = 1;
end = 10;
```

Output:

```javascript
[3, 4, 6, 7, 9];
```

### **Approach: Sort a copy and scan**

```javascript
function findMissingNumbers(arr, start, end) {
  const sorted = [...new Set(arr)]
    .filter((num) => Number.isSafeInteger(num) && num >= start && num <= end)
    .sort((a, b) => a - b);

  const missing = [];
  let expected = start;

  for (const num of sorted) {
    if (num > expected) {
      for (let i = expected; i < num; i++) {
        missing.push(i);
      }
    }

    if (num >= expected) {
      expected = num + 1;
    }
  }

  while (expected <= end) {
    missing.push(expected++);
  }

  return missing;
}

console.log(findMissingNumbers([1, 2, 5, 8, 10], 1, 10));
// [3, 4, 6, 7, 9]
```

**Complexity:**

- Time: O(m log m + k), where `m` is the number of input elements and `k` is the number of missing numbers.
- Auxiliary space: O(m + k).

### **Important: What if the range is enormous?**

Suppose the range is:

```javascript
1 to 1_000_000_000
```

Returning every missing number could require enormous memory.

Instead, return missing ranges.

For example:

```javascript
[1, 2, 5, 8, 10];
```

Missing ranges:

```javascript
[
  [3, 4],
  [6, 7],
  [9, 9],
];
```

This is much more memory-efficient when missing numbers form long consecutive ranges.

## **9. Find missing ranges in a sorted array**

**Problem statement:** Given a sorted array and a lower/upper bound, return the missing ranges.

**Input:**

```javascript
arr = [1, 2, 5, 8];
lower = 1;
upper = 10;
```

**Output:**

```javascript
[
  [3, 4],
  [6, 7],
  [9, 10],
];
```

### **Implementation**

```javascript
function findMissingRanges(arr, lower, upper) {
  const result = [];
  let expected = lower;

  for (const num of arr) {
    if (num < expected) {
      continue;
    }

    if (num > upper) {
      break;
    }

    if (num > expected) {
      result.push([expected, num - 1]);
    }

    expected = num + 1;
  }

  if (expected <= upper) {
    result.push([expected, upper]);
  }

  return result;
}

console.log(findMissingRanges([1, 2, 5, 8], 1, 10));

// [[3, 4], [6, 7], [9, 10]]
```

### **Convert ranges into readable strings**

```javascript
function formatRanges(ranges) {
  return ranges.map(([start, end]) => {
    return start === end ? `${start}` : `${start}->${end}`;
  });
}

console.log(
  formatRanges([
    [3, 4],
    [6, 7],
    [9, 10],
  ]),
);

// ['3->4', '6->7', '9->10']
```

**Complexity:**

- Time: O(n + k), including output construction.
- Auxiliary space: O(k), excluding the output itself.

This is related to LeetCode **163 – Missing Ranges**.

## **10. Find missing numbers in a streaming sequence**

**Problem statement:** Numbers arrive one at a time. Find missing numbers from `1` to `n` without storing every incoming number.

Example stream:

```plaintext
1 → 2 → 5 → 7
```

Expected range:

```plaintext
1 to 7
```

Missing numbers:

```javascript
[3, 4, 6];
```

### **Approach A: Track seen values**

If the range is reasonably small, use a Set.

```javascript
function createMissingNumberTracker(n) {
  const seen = new Set();

  return {
    add(num) {
      if (Number.isInteger(num) && num >= 1 && num <= n) {
        seen.add(num);
      }
    },

    getMissing() {
      const missing = [];

      for (let i = 1; i <= n; i++) {
        if (!seen.has(i)) {
          missing.push(i);
        }
      }

      return missing;
    },
  };
}

const tracker = createMissingNumberTracker(7);

tracker.add(1);
tracker.add(2);
tracker.add(5);
tracker.add(7);

console.log(tracker.getMissing());
// [3, 4, 6]
```

Complexity:

- Add: O(1) average.
- Get missing: O(n).
- Space: O(n).

### **Approach B: Bitset using typed arrays**

For a known, bounded range, a bitset can reduce memory significantly.

Each number requires only one bit instead of a full JavaScript number stored in a Set.

```javascript
function createBitSetTracker(n) {
  const bits = new Uint8Array(Math.ceil(n / 8));

  function mark(num) {
    if (!Number.isInteger(num) || num < 1 || num > n) {
      return;
    }

    const index = num - 1;
    const byteIndex = Math.floor(index / 8);
    const bitIndex = index % 8;

    bits[byteIndex] |= 1 << bitIndex;
  }

  function isMarked(num) {
    const index = num - 1;
    const byteIndex = Math.floor(index / 8);
    const bitIndex = index % 8;

    return (bits[byteIndex] & (1 << bitIndex)) !== 0;
  }

  function getMissing() {
    const result = [];

    for (let i = 1; i <= n; i++) {
      if (!isMarked(i)) {
        result.push(i);
      }
    }

    return result;
  }

  return { mark, isMarked, getMissing };
}

const tracker = createBitSetTracker(7);

[1, 2, 5, 7].forEach(tracker.mark);

console.log(tracker.getMissing());
// [3, 4, 6]
```

**Complexity:**

- Insert: O(1).
- Check: O(1).
- Find all missing: O(n).
- Space: O(n / 8) bytes, approximately one bit per number.

### **Approach C: Streaming with interval tracking**

For a very large range where values arrive in arbitrary order, maintain sorted disjoint intervals of received numbers.

For example:

```plaintext
Received: 1, 2, 5, 6, 9

Intervals:
[1, 2], [5, 6], [9, 9]

Missing:
[3, 4], [7, 8], [10, n]
```

An interval-based implementation can be more memory-efficient when received values form a small number of consecutive groups.

The trade-off is that maintaining sorted intervals requires more complex insertion and merging logic. A simple array-based implementation can take O(k) per insertion for `k` intervals; a balanced tree can improve this to O(log k).

# **Final comparison: All 10 approaches**

| #   | Problem                 | Recommended approach     | Time           | Auxiliary space |
| --- | ----------------------- | ------------------------ | -------------- | --------------- |
| 1   | Missing from 1 to n     | Set                      | O(n + m)       | O(m)            |
| 2   | Exactly two missing     | XOR                      | O(n + m)       | O(1)            |
| 3   | No sorting or mutation  | Set                      | O(n + m)       | O(m)            |
| 4   | Duplicates allowed      | Set                      | O(n + m)       | O(m)            |
| 5   | Unsorted, O(n)          | Index marking            | O(n)           | O(1)            |
| 6   | Negative values allowed | Set / marking            | O(n + m)       | Depends         |
| 7   | First missing positive  | Cyclic placement         | O(n)           | O(1)            |
| 8   | Huge range              | Sorted scan / ranges     | O(m log m + k) | O(m)            |
| 9   | Missing ranges          | Two-pointer scan         | O(n + k)       | O(k)            |
| 10  | Streaming               | Set / bitset / intervals | Depends        | Depends         |

Here, `n` is the expected range size, `m` is the input size, and `k` is the output size or number of missing ranges as applicable.

# **Important interview practice**

These are the five problems I would prioritize:

**LeetCode 448 – Find All Numbers Disappeared in an Array**

High priority

Index marking, duplicates, O(n), O(1) auxiliary space.

**LeetCode 41 – First Missing Positive**

Cyclic placement, in-place swapping, O(n), O(1).

**LeetCode 163 – Missing Ranges**

Sorted arrays, boundaries, interval construction.

**LeetCode 268 – Missing Number**

Sum formula and XOR.

**LeetCode 287 – Find the Duplicate Number**

Cycle detection, binary search, and constraints.

## **Test your understanding**

**Interview knowledge check**

0/4 answered

**1. Which approach finds all missing numbers in O(n) time and O(1) auxiliary space when values are from 1 to n and duplicates are allowed?**

Set

Sorting

In-place index marking

Sum formula

**2. Why does the XOR approach work for exactly two missing numbers?**

XOR sorts the array

Equal values cancel each other

XOR counts duplicates

XOR detects negative values

**3. What is the key observation in First Missing Positive?**

The answer must be between 1 and n+1

The answer must be the largest value

The array must be sorted

Negative values determine the answer

**4. Which approach is most suitable for representing long missing sequences in a huge range?**

Frequency array

Set of every possible number

Missing intervals

Nested loops

Check answers

**Senior interview tip:** Always clarify four things before coding: the expected range, whether duplicates exist, whether the input can be modified, and whether the output should contain individual numbers or compressed ranges. These constraints often determine the optimal algorithm.

# **Top 5 Missing Number & Duplicate Number – LeetCode Interview Preparation**

These five problems cover several important DSA patterns:

1. In-place index marking
2. Cyclic placement
3. Interval construction
4. XOR and mathematical formulas
5. Floyd's Cycle Detection and Binary Search

For each problem, we'll cover the problem statement, examples, optimized solution, alternative approaches, complexity, edge cases, and interview follow-ups.

# **1. LeetCode 448 – Find All Numbers Disappeared in an Array**

High priority

Pattern: Index marking

## **Problem statement**

Given an integer array `nums` of length `n`, containing numbers in the range `[1, n]`, some elements appear twice and others appear once.

Return all numbers in `[1, n]` that do not appear in the array.

**Input**

```javascript
nums = [4, 3, 2, 7, 8, 2, 3, 1];
```

**Output**

```javascript
[5, 6];
```

## **Approach 1: Set**

```javascript
function findDisappearedNumbers(nums) {
  const seen = new Set(nums);
  const result = [];

  for (let i = 1; i <= nums.length; i++) {
    if (!seen.has(i)) {
      result.push(i);
    }
  }

  return result;
}
```

- Time: O(n)
- Auxiliary space: O(n)

## **Approach 2: In-place index marking**

Optimal

**Core idea:** A number `x` belongs at index `x - 1`.

Use negative values to mark indexes whose corresponding numbers exist.

```javascript
function findDisappearedNumbers(nums) {
  const n = nums.length;

  for (let i = 0; i < n; i++) {
    const index = Math.abs(nums[i]) - 1;

    if (nums[index] > 0) {
      nums[index] = -nums[index];
    }
  }

  const result = [];

  for (let i = 0; i < n; i++) {
    if (nums[i] > 0) {
      result.push(i + 1);
    }
  }

  return result;
}

console.log(findDisappearedNumbers([4, 3, 2, 7, 8, 2, 3, 1]));
// [5, 6]
```

### **Visual walkthrough**

Initial array:

```plaintext
[4, 3, 2, 7, 8, 2, 3, 1]
```

After marking:

```plaintext
[-4, -3, -2, -7, 8, 2, -3, -1]
```

Positive positions indicate missing values:

```plaintext
Index:  0  1  2  3  4  5  6  7
Value: -4 -3 -2 -7  8  2 -3 -1
```

Index 4 represents number 5.

Index 5 represents number 6.

Therefore:

```javascript
[5, 6];
```

### **Complexity**

| Complexity      | Value |
| --------------- | ----- |
| Time            | O(n)  |
| Auxiliary space | O(1)  |
| Output space    | O(k)  |
| Modifies input  | Yes   |

### **Edge cases**

```javascript
[][1][(1, 1)][(2, 2)][(1, 1, 2, 2, 3, 3)][(4, 3, 2, 7, 8, 2, 3, 1)]; // [] // [] // [2] // [1] // [] // [5, 6]
```

The empty array is not a problem: both loops simply execute zero times.

### **Interview follow-up questions**

1. Why do we use `Math.abs()`?
2. Why does index marking handle duplicates?
3. Can you solve this without modifying the input?
4. Can you solve it using XOR?
5. What happens if values are outside `[1, n]`?
6. Can you return missing ranges instead of individual numbers?
7. Why is the algorithm O(n), despite accessing arbitrary indexes?

**Important:** The input constraints guarantee every value is between `1` and `n`. Without that guarantee, validate the index before accessing it.

# **2. LeetCode 41 – First Missing Positive**

High priority

Pattern: Cyclic placement

## **Problem statement**

Given an unsorted integer array `nums`, return the smallest missing positive integer.

You must implement an algorithm with O(n) time and O(1) auxiliary space.

**Input**

```javascript
nums = [3, 4, -1, 1];
```

**Output**

```javascript
2;
```

Another example:

```javascript
nums = [1, 2, 0];
```

Output:

```javascript
3;
```

## **Key observation**

For an array of length `n`, the first missing positive number must be in the range:

\\[ 1 \leq answer \leq n+1 \\]

Why?

If the array contains all numbers from `1` to `n`, the answer is `n + 1`.

Otherwise, the answer must be somewhere between `1` and `n`.

## **Approach: Cyclic placement**

Place every valid number at its correct index:

```plaintext
Number 1 → Index 0
Number 2 → Index 1
Number 3 → Index 2
Number 4 → Index 3
```

Ignore:

- Negative numbers.
- Zero.
- Numbers greater than `n`.
- Duplicate values already in their correct positions.

### **Implementation**

```javascript
function firstMissingPositive(nums) {
  const n = nums.length;

  let i = 0;

  while (i < n) {
    const correctIndex = nums[i] - 1;

    if (nums[i] > 0 && nums[i] <= n && nums[i] !== nums[correctIndex]) {
      [nums[i], nums[correctIndex]] = [nums[correctIndex], nums[i]];
    } else {
      i++;
    }
  }

  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) {
      return i + 1;
    }
  }

  return n + 1;
}

console.log(firstMissingPositive([3, 4, -1, 1]));
// 2
```

### **Visual walkthrough**

Initial:

```plaintext
[3, 4, -1, 1]
```

Place `3` at index 2:

```plaintext
[-1, 4, 3, 1]
```

Place `1` at index 0:

```plaintext
[1, 4, 3, -1]
```

Place `4` at index 3:

```plaintext
[1, -1, 3, 4]
```

Final:

```plaintext
[1, -1, 3, 4]
```

Check each index:

| Index | Expected | Actual |
| ----- | -------- | ------ |
| 0     | 1        | 1      |
| 1     | 2        | -1     |
| 2     | 3        | 3      |
| 3     | 4        | 4      |

At index 1, the value 2 is missing.

Answer:

```javascript
2;
```

### **Complexity**

| Complexity      | Value |
| --------------- | ----- |
| Time            | O(n)  |
| Auxiliary space | O(1)  |
| Modifies input  | Yes   |

### **Edge cases**

```javascript
[][1][2][(1, 2, 3)][(-1, -2, 0)][(3, 4, -1, 1)][(7, 8, 9, 11, 12)][(1, 1)]; // 1 // 2 // 1 // 4 // 1 // 2 // 1 // 2
```

### **Interview follow-up questions**

1. Why must the answer be between `1` and `n + 1`?
2. Why do we use `nums[i] !== nums[correctIndex]`?
3. What happens if we remove this duplicate check?
4. Why is the algorithm O(n), even though it uses a `while` loop?
5. Can you solve it using a Set?
6. Can you solve it using index marking?
7. How would you make the solution non-mutating?

**Senior-level explanation:** Each successful swap places at least one value in its correct position. A value that cannot be placed is skipped. Therefore, the total number of successful swaps is O(n), and the algorithm is linear.

# **3. LeetCode 163 – Missing Ranges**

Pattern: Interval construction

## **Problem statement**

Given a sorted array of unique integers `nums`, and two integers `lower` and `upper`, return the smallest sorted list of ranges that cover every missing number in the inclusive interval `[lower, upper]`.

**Input**

```javascript
nums = [0, 1, 3, 50, 75];
lower = 0;
upper = 99;
```

**Output**

```javascript
[
  [2, 2],
  [4, 49],
  [51, 74],
  [76, 99],
];
```

## **Approach: Expected next number**

Maintain a variable `expected`, representing the next number we expect to find.

For each number:

- If it equals `expected`, move forward.
- If it is greater than `expected`, the interval between them is missing.
- Ignore values outside the requested range.

### **Implementation**

```javascript
function findMissingRanges(nums, lower, upper) {
  const result = [];

  let expected = lower;

  for (const num of nums) {
    if (num < expected) {
      continue;
    }

    if (num > upper) {
      break;
    }

    if (num > expected) {
      result.push([expected, num - 1]);
    }

    expected = num + 1;
  }

  if (expected <= upper) {
    result.push([expected, upper]);
  }

  return result;
}

console.log(findMissingRanges([0, 1, 3, 50, 75], 0, 99));
```

Output:

```javascript
[
  [2, 2],
  [4, 49],
  [51, 74],
  [76, 99],
];
```

### **Visual walkthrough**

```plaintext
Range: 0 ------------------------------------ 99

Present:
0, 1, 3, 50, 75

Missing:
   2
       4 -------- 49
                      51 -------- 74
                                      76 -------- 99
```

### **Complexity**

- Time: O(n + k), including result construction.
- Auxiliary space: O(1), excluding the output.
- Output space: O(k).

### **Alternative: String output**

Some variations ask for strings such as `"2"` or `"4->49"`.

```javascript
function formatRanges(ranges) {
  return ranges.map(([start, end]) =>
    start === end ? String(start) : `${start}->${end}`,
  );
}

console.log(
  formatRanges([
    [2, 2],
    [4, 49],
    [51, 74],
  ]),
);

// ["2", "4->49", "51->74"]
```

### **Edge cases**

```javascript
[] with lower=1, upper=5
// [[1, 5]]

[1, 2, 3] with lower=1, upper=3
// []

[2, 3] with lower=1, upper=5
// [[1, 1], [4, 5]]

[1, 5] with lower=1, upper=5
// [[2, 4]]
```

### **Interview follow-up questions**

1. How would you handle duplicate values?
2. What if the input is unsorted?
3. What if the numbers are very large?
4. Can you return strings instead of pairs?
5. Can you solve this using two pointers?
6. How do you prevent integer overflow in languages with fixed-width integers?
7. What if the input is a stream rather than a complete array?

**Important:** This problem assumes a sorted array of unique integers. The implementation tolerates duplicate values and values below the current expected value, but the sorted-order requirement still matters.

# **4. LeetCode 268 – Missing Number**

Pattern: Mathematics + XOR

## **Problem statement**

Given an array `nums` containing `n` distinct numbers in the range `[0, n]`, return the only number missing from the range.

**Input**

```javascript
nums = [3, 0, 1];
```

**Output**

```javascript
2;
```

## **Approach 1: Sum formula**

Sum of numbers from `0` to `n`:

\\[ S = \frac{n(n+1)}{2} \\]

Subtract the actual array sum.

### **Implementation**

```javascript
function missingNumber(nums) {
  const n = nums.length;

  const expected = (n * (n + 1)) / 2;

  const actual = nums.reduce((sum, num) => sum + num, 0);

  return expected - actual;
}

console.log(missingNumber([3, 0, 1]));
// 2
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **Approach 2: XOR**

XOR every number from `0` through `n` with every number in the array.

Every number appearing in both cancels itself.

Only the missing number remains.

### **Implementation**

```javascript
function missingNumber(nums) {
  const n = nums.length;

  let missing = n;

  for (let i = 0; i < n; i++) {
    missing ^= i;
    missing ^= nums[i];
  }

  return missing;
}

console.log(missingNumber([3, 0, 1]));
// 2
```

### **Visual explanation**

Expected:

```plaintext
0 ^ 1 ^ 2 ^ 3
```

Actual:

```plaintext
3 ^ 0 ^ 1
```

Combined:

```plaintext
0 ^ 1 ^ 2 ^ 3 ^ 3 ^ 0 ^ 1
```

Cancel equal values:

```plaintext
2
```

### **Sum vs XOR**

| Feature                    | Sum               | XOR                             |
| -------------------------- | ----------------- | ------------------------------- |
| Time                       | O(n)              | O(n)                            |
| Auxiliary space            | O(1)              | O(1)                            |
| Risk                       | Numeric precision | 32-bit bitwise conversion in JS |
| Mutates input              | No                | No                              |
| Handles one missing number | Yes               | Yes                             |

**JavaScript consideration:** The sum formula can lose integer precision if the expected sum exceeds `Number.MAX_SAFE_INTEGER`. JavaScript bitwise operators use 32-bit integer conversions. For very large values, use `BigInt` arithmetic.

### **BigInt XOR version**

```javascript
function missingNumberBigInt(nums) {
  const n = BigInt(nums.length);

  let missing = n;

  for (let i = 0; i < nums.length; i++) {
    missing ^= BigInt(i);
    missing ^= BigInt(nums[i]);
  }

  return missing;
}

console.log(missingNumberBigInt([3, 0, 1]));
// 2n
```

### **Edge cases**

```javascript
[0][1][(0, 1)][(3, 0, 1)][(0, 1, 2)]; // 1 // 0 // 2 // 2 // 3
```

### **Interview follow-up questions**

1. Why does XOR cancel duplicate values?
2. Can you solve it without arithmetic?
3. Can you solve it without bitwise operators?
4. What if two numbers are missing?
5. What if the array contains duplicates?
6. What if the array is sorted?
7. Why can JavaScript's bitwise operations cause problems with large integers?

# **5. LeetCode 287 – Find the Duplicate Number**

High priority

Pattern: Floyd's Cycle Detection

## **Problem statement**

Given an array `nums` containing `n + 1` integers where each integer is in the range `[1, n]`, return the duplicate number.

There is only one distinct duplicated value, but it may appear more than twice.

You must:

- Not modify the array.
- Use O(1) auxiliary space.

**Input**

```javascript
nums = [1, 3, 4, 2, 2];
```

**Output**

```javascript
2;
```

## **Approach 1: Set**

```javascript
function findDuplicate(nums) {
  const seen = new Set();

  for (const num of nums) {
    if (seen.has(num)) {
      return num;
    }

    seen.add(num);
  }

  return -1;
}

console.log(findDuplicate([1, 3, 4, 2, 2]));
// 2
```

Complexity:

- Time: O(n) average.
- Space: O(n).

This violates the O(1) auxiliary-space requirement.

## **Approach 2: Floyd's Cycle Detection**

Optimal

The surprising idea is to treat array values as pointers.

For each index:

```plaintext
index → nums[index]
```

Example:

```javascript
nums = [1, 3, 4, 2, 2];
```

This produces:

```plaintext
0 → 1
1 → 3
3 → 2
2 → 4
4 → 2
```

The cycle is:

```plaintext
2 → 4 → 2
```

The duplicate value is the entrance to the cycle.

### **Step 1: Find the intersection**

Use slow and fast pointers.

```javascript
slow = nums[0];
fast = nums[0];

slow = nums[slow];
fast = nums[nums[fast]];
```

Slow moves one step, fast moves two steps.

Continue until they meet.

### **Step 2: Find the cycle entrance**

Reset one pointer to `nums[0]`.

Move both pointers one step at a time.

Their next meeting point is the duplicate.

### **Implementation**

```javascript
function findDuplicate(nums) {
  // Phase 1: Find intersection inside the cycle.
  let slow = nums[0];
  let fast = nums[0];

  do {
    slow = nums[slow];
    fast = nums[nums[fast]];
  } while (slow !== fast);

  // Phase 2: Find cycle entrance.
  slow = nums[0];

  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[fast];
  }

  return slow;
}

console.log(findDuplicate([1, 3, 4, 2, 2]));
// 2
```

### **Visual explanation**

[Programming Blog & Tutorials - Unwired Learning](https://images.openai.com/static-rsc-4/Nx5uiHg7NHPmaGKZAlNsqFVJElOKG-ciITf5tl7FSDmmCnzE-opIXam1Ap_kvIsGmOBKxAX3gaGTO88EvJgO6j7WM0XgdyONsqdviMdS_wSdOkA44Ya7uup69Ck2owz0g-W3tyurqcCCa62KdMkkVpqnYo8uAFRS7mRkQQg3Kxo?purpose=inline)

[unwiredlearning.com](https://unwiredlearning.com/blog/linked-list-cycle-2?utm_source=chatgpt.com)

The array is treated as a linked structure:

```plaintext
0 → 1 → 3 → 2 → 4
              ↑   |
              └───┘
```

The cycle starts at `2`, so the duplicate is `2`.

### **Complexity**

| Complexity      | Value |
| --------------- | ----- |
| Time            | O(n)  |
| Auxiliary space | O(1)  |
| Input mutation  | No    |

## **Approach 3: Binary Search on the value range**

Instead of sorting the array, binary search the possible duplicate value.

For a candidate `mid`:

- Count numbers less than or equal to `mid`.
- If count is greater than `mid`, the duplicate is in the lower half.
- Otherwise, it is in the upper half.

Why?

Among numbers from `1` to `mid`, there are only `mid` distinct possible values. If more than `mid` array elements fall in this range, at least one must be duplicated.

### **Implementation**

```javascript
function findDuplicate(nums) {
  let left = 1;
  let right = nums.length - 1;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);

    let count = 0;

    for (const num of nums) {
      if (num <= mid) {
        count++;
      }
    }

    if (count > mid) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;
}

console.log(findDuplicate([1, 3, 4, 2, 2]));
// 2
```

Complexity:

- Time: O(n log n).
- Auxiliary space: O(1).
- Input mutation: No.

### **Compare all three approaches**

| Approach                | Time         | Space | Mutates input |
| ----------------------- | ------------ | ----- | ------------- |
| Set                     | O(n) average | O(n)  | No            |
| Floyd's cycle detection | O(n)         | O(1)  | No            |
| Binary search on values | O(n log n)   | O(1)  | No            |

### **Edge cases**

```javascript
[1, 1][(1, 1, 2)][(1, 2, 2)][(3, 1, 3, 4, 2)][(2, 2, 2, 2, 2)]; // 1 // 1 // 2 // 3 // 2
```

### **Interview follow-up questions**

1. Why does treating the array as a linked list create a cycle?
2. Why is the duplicate the cycle entrance?
3. Why do we initialize both pointers to `nums[0]`?
4. Why does resetting slow to `nums[0]` find the entrance?
5. Can you solve this using binary search without sorting?
6. Why does binary search take O(n log n)?
7. What happens if there are multiple distinct duplicate values?
8. Can you solve it if the array contains numbers from `0` to `n - 1`?
9. Why is Floyd's algorithm not applicable to arbitrary arrays without the range constraints?

# **Final comparison: Five important patterns**

| Problem | Main pattern            | Time | Space          | Mutates input |
| ------- | ----------------------- | ---- | -------------- | ------------- |
| 448     | Index marking           | O(n) | O(1)           | Yes           |
| 41      | Cyclic placement        | O(n) | O(1)           | Yes           |
| 163     | Interval construction   | O(n) | O(1) auxiliary | No            |
| 268     | Sum / XOR               | O(n) | O(1)           | No            |
| 287     | Floyd's cycle detection | O(n) | O(1)           | No            |

# **Practice: Senior interview follow-ups**

Try these without looking at the solutions above.

**Coding practice checklist**

0/15 completed

**448 – Find All Numbers Disappeared**

Implement without modifying the original array.

Implement using index marking and handle invalid values.

Return missing intervals instead of individual numbers.

**41 – First Missing Positive**

Implement using a Set, then optimize to O(1) space.

Explain why every successful swap makes progress.

Prove the O(n) time complexity.

**163 – Missing Ranges**

Handle duplicate and out-of-range values.

Implement for an unsorted array.

Support very large safe-integer boundaries.

**268 – Missing Number**

Implement using XOR.

Implement using a BigInt sum formula.

Find two missing numbers from a known range.

**287 – Find the Duplicate Number**

Implement Floyd's algorithm from memory.

Implement binary search on the value range.

Explain why the duplicate is the cycle entrance.

**Recommended learning order:** 268 → 448 → 41 → 163 → 287. This progresses from basic missing-number logic to in-place algorithms, interval reasoning, and cycle detection.
