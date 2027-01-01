Your **Three Number Sum** solution uses the correct two-pointer approach. This is a classic array problem frequently asked in JavaScript and senior frontend interviews.

There are **two bugs/important improvements** in your implementation.

## **1. Code review**

Your original code:

```javascript
arr.sort((a, b) => a - b);
```

**Issue 1:** You're sorting `arr`, but the function parameter is `array`.

Correct:

```javascript
array.sort((a, b) => a - b);
```

**Issue 2:** `sort()` mutates the original array.

If you don't want to modify the input:

```javascript
const sortedArray = [...array].sort((a, b) => a - b);
```

## **2. Correct implementation**

Recommended approach

```javascript
// Time: O(n²)
// Space: O(n) including sorted copy and output
const threeNumberSum = (array, targetSum) => {
  const triplets = [];

  const sortedArray = [...array].sort((a, b) => a - b);

  for (let i = 0; i < sortedArray.length - 2; i++) {
    let left = i + 1;
    let right = sortedArray.length - 1;

    while (left < right) {
      const currentSum =
        sortedArray[i] + sortedArray[left] + sortedArray[right];

      if (currentSum === targetSum) {
        triplets.push([sortedArray[i], sortedArray[left], sortedArray[right]]);

        left++;
        right--;
      } else if (currentSum < targetSum) {
        left++;
      } else {
        right--;
      }
    }
  }

  return triplets;
};

const arr = [12, 3, 1, 2, -6, 5, -8, 6];

console.log(threeNumberSum(arr, 0));
```

Output:

```javascript
[
  [-8, 2, 6],
  [-8, 3, 5],
  [-6, 1, 5],
];
```

## **3. How the two-pointer approach works**

First, sort the array.

```javascript
[-8, -6, 1, 2, 3, 5, 6, 12];
```

Then fix one element and use two pointers to find the remaining two elements.

**Example: Target = 0**

First fixed element = -8

### **-8**

i

### **-6**

L

### **1**

### **2**

### **3**

### **5**

### **6**

### **12**

R

-8 + (-6) + 12 = -2. Sum is too small, so move left.

**Move left pointer**

L →

-8 + 1 + 12 = 5. Sum is too large, so move right.

**Continue until a match**

-8 + 2 + 6 = 0

Triplet found

### **Why does moving pointers work?**

Because the array is sorted:

- Sum smaller than target → increase the left pointer.
- Sum larger than target → decrease the right pointer.
- Sum equal to target → save the triplet and move both pointers.

This avoids checking every possible pair for each fixed element.

## **4. Complexity analysis**

| Operation             | Complexity                          |
| --------------------- | ----------------------------------- |
| Sorting               | O(n log n)                          |
| Outer loop            | O(n)                                |
| Two-pointer traversal | O(n) per iteration                  |
| Overall time          | O(n²)                               |
| Sorted copy           | O(n)                                |
| Output                | O(t), where t is number of triplets |

Total auxiliary space excluding output is O(n) because of the sorted copy.

If sorting the original array in place, the algorithm uses O(1) auxiliary space excluding sorting implementation details and output.

# **5. Important edge cases**

Your implementation should be tested against these cases.

| Input                   | Target | Expected                                               |
| ----------------------- | ------ | ------------------------------------------------------ |
| `[]`                    | 0      | `[]`                                                   |
| `[1, 2]`                | 3      | `[]`                                                   |
| `[1, 2, 3]`             | 6      | `[[1,2,3]]`                                            |
| `[-1, 0, 1, 2, -1, -4]` | 0      | `[[-1,-1,2],[-1,0,1]]`                                 |
| `[0, 0, 0, 0]`          | 0      | `[[0,0,0]]`                                            |
| `[-5, -2, -1, 1, 2, 5]` | 0      | `[[-5,1,4]]` is not applicable; no such triplet exists |

**Important:** The last example returns `[]` because the array does not contain `4`.

## **6. Senior interview improvement: Avoid duplicate triplets**

Your current implementation can return duplicate triplets when the input contains duplicate numbers.

Example:

```javascript
const arr = [-2, -2, -1, 0, 1, 2, 2];
```

Add duplicate checks:

```javascript
const threeNumberSumUnique = (array, targetSum) => {
  const result = [];

  const sorted = [...array].sort((a, b) => a - b);

  for (let i = 0; i < sorted.length - 2; i++) {
    // Skip duplicate first elements
    if (i > 0 && sorted[i] === sorted[i - 1]) {
      continue;
    }

    let left = i + 1;
    let right = sorted.length - 1;

    while (left < right) {
      const sum = sorted[i] + sorted[left] + sorted[right];

      if (sum === targetSum) {
        result.push([sorted[i], sorted[left], sorted[right]]);

        left++;
        right--;

        // Skip duplicate left values
        while (left < right && sorted[left] === sorted[left - 1]) {
          left++;
        }

        // Skip duplicate right values
        while (left < right && sorted[right] === sorted[right + 1]) {
          right--;
        }
      } else if (sum < targetSum) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
};
```

# **7. Senior JavaScript interview follow-up questions**

Here are 10 variations worth practising.

**Practice set**

10 questions

**1. Find four numbers whose sum equals a target (Four Number Sum).**

Hide hint

Fix two elements and use two pointers, or use a pair-sum Map.

**2. Find three numbers whose sum is closest to a target.**

Hide hint

Sort, fix one element and update the closest sum.

**3. Find the number of unique triplets whose sum equals a target.**

Hide hint

Use sorting and duplicate skipping; count instead of storing.

**4. Return all unique triplets whose sum is zero (3Sum).**

Hide hint

Same algorithm, targetSum = 0.

**5. Find whether any triplet sums to a target in an unsorted array.**

Hide hint

Sorting + two pointers, or a Set-based approach.

**6. Solve Three Number Sum without modifying the original array.**

Hide hint

Create a sorted copy.

**7. Can you solve Three Number Sum using hashing?**

Hide hint

Fix one number and use a Set for the remaining pair.

**8. What changes when the input contains many duplicate values?**

Hide hint

Skip duplicate fixed elements and duplicate pointer values.

**9. How would you optimize Four Number Sum for a large input?**

Hide hint

Consider pair sums and the time/space trade-off.

**10. What happens when JavaScript integer sums exceed Number.MAX_SAFE_INTEGER?**

Hide hint

Discuss Number precision and BigInt.

**Interview takeaway:** Three Number Sum is a combination of sorting + fixing one element + two-pointer traversal. The most important senior-level considerations are duplicate handling, input mutation, negative numbers, integer precision, and time-space trade-offs.

# **Three Number Sum – 10 Interview Follow-up Variations**

These questions build on **Three Number Sum** and extend the same patterns to 3Sum, 4Sum, hashing, duplicate handling, and JavaScript number precision.

For every variation, we'll cover the problem statement, input, output, explanation, approaches (including alternatives), JavaScript implementation, dry run where useful, complexity, and edge cases.

## **1. Find four numbers whose sum equals a target (Four Number Sum)**

Medium

Sorting + Two Pointers

### **Problem Statement**

Given an array of integers and a target, return all unique quadruplets whose sum equals the target.

Each quadruplet must contain four different array elements. Return value combinations, not indices.

### **Input**

```javascript
array = [7, 6, 4, -1, 1, 2];
target = 16;
```

### **Output**

```javascript
[
  [1, 2, 6, 7],
  [2, 4, 4, 6], // Not valid for this input
];
```

The correct output for this input is:

```javascript
[[1, 2, 6, 7]];
```

### **Explanation**

`1 + 2 + 6 + 7 = 16`.

### **Approach 1: Sorting + Two Pointers**

1. Sort the array.
2. Fix the first element using `i`.
3. Fix the second element using `j`.
4. Use `left` and `right` to find the remaining two values.
5. Skip duplicate values to avoid duplicate quadruplets.

### **JavaScript Implementation**

```javascript
function fourNumberSum(array, target) {
  const nums = [...array].sort((a, b) => a - b);
  const result = [];
  const n = nums.length;

  for (let i = 0; i < n - 3; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    for (let j = i + 1; j < n - 2; j++) {
      if (j > i + 1 && nums[j] === nums[j - 1]) continue;

      let left = j + 1;
      let right = n - 1;

      while (left < right) {
        const sum = nums[i] + nums[j] + nums[left] + nums[right];

        if (sum === target) {
          result.push([nums[i], nums[j], nums[left], nums[right]]);

          left++;
          right--;

          while (left < right && nums[left] === nums[left - 1]) {
            left++;
          }

          while (left < right && nums[right] === nums[right + 1]) {
            right--;
          }
        } else if (sum < target) {
          left++;
        } else {
          right--;
        }
      }
    }
  }

  return result;
}

console.log(fourNumberSum([7, 6, 4, -1, 1, 2], 16));
// [[1, 2, 6, 7]]
```

### **Dry Run**

Sorted array:

```javascript
[-1, 1, 2, 4, 6, 7];
```

Target: `16`

| i   | j   | left | right | Values     | Sum |
| --- | --- | ---- | ----- | ---------- | --- |
| 1   | 2   | 3    | 5     | 1, 2, 4, 7 | 14  |
| 1   | 2   | 4    | 5     | 1, 2, 6, 7 | 16  |

Found:

```javascript
[1, 2, 6, 7];
```

### **Alternative Approach: Pair Sum Map**

Store pairs and their sums. For each pair, look for previously stored pairs whose sum equals `target - currentPairSum`.

Important: Only combine pairs with four distinct indices.

A safe strategy is to process pairs grouped by their ending index:

- For each new ending index `j`, first query pairs `(j, k)` against previously stored pairs.
- Then insert pairs `(i, j)` for `i < j`.
- This ordering prevents reusing indices.

### **Complexity Comparison**

| Approach               | Time                    | Space                                 |
| ---------------------- | ----------------------- | ------------------------------------- |
| Sorting + two pointers | O(n³)                   | O(n) including copy, excluding output |
| Pair sum Map           | O(n² + output) expected | O(n²)                                 |

**When to use:** Sorting + two pointers is usually easier to implement and reason about. Pair sum hashing can be useful when trading memory for faster pair-combination processing.

## **2. Find three numbers whose sum is closest to a target (3Sum Closest)**

Medium

Sorting + Two Pointers

### **Problem Statement**

Given an integer array and a target, find the sum of three integers that is closest to the target.

Assume at least three elements exist. If two sums are equally close, this implementation keeps the first one encountered.

### **Input**

```javascript
nums = [-1, 2, 1, -4];
target = 1;
```

### **Output**

```javascript
2;
```

### **Explanation**

Possible triplets include:

- `-1 + 2 + 1 = 2`
- `-1 + 1 + (-4) = -4`
- `2 + 1 + (-4) = -1`

The sum `2` is closest to target `1`.

### **Approach 1: Sorting + Two Pointers**

1. Sort the array.
2. Fix one number.
3. Use two pointers to find the other two numbers.
4. Update the closest sum whenever the current sum is closer.
5. If the sum is smaller than the target, move left forward; otherwise, move right backward.

### **JavaScript Implementation**

```javascript
function threeSumClosest(nums, target) {
  const arr = [...nums].sort((a, b) => a - b);

  let closestSum = arr[0] + arr[1] + arr[2];

  for (let i = 0; i < arr.length - 2; i++) {
    let left = i + 1;
    let right = arr.length - 1;

    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];

      if (Math.abs(sum - target) < Math.abs(closestSum - target)) {
        closestSum = sum;
      }

      if (sum === target) {
        return sum;
      }

      if (sum < target) {
        left++;
      } else {
        right--;
      }
    }
  }

  return closestSum;
}

console.log(threeSumClosest([-1, 2, 1, -4], 1));
// 2
```

### **Dry Run**

Sorted array:

```javascript
[-4, -1, 1, 2];
```

Target: `1`

| Fixed | Left | Right | Sum | Closest |
| ----- | ---- | ----- | --- | ------- |
| -4    | -1   | 2     | -3  | -3      |
| -4    | 1    | 2     | -1  | -1      |
| -1    | 1    | 2     | 2   | 2       |

Result: `2`.

### **Alternative Approaches**

**Brute force:** Check every combination of three elements.

- Time: O(n³).
- Space: O(1), excluding output.

**Sorting + Binary Search:** Fix two elements and binary-search for the third value closest to the remaining target.

- Time: O(n² log n).
- Space: O(n) for a copied array.

### **Complexity**

| Approach                | Time        | Space               |
| ----------------------- | ----------- | ------------------- |
| Brute force             | O(n³)       | O(1)                |
| Sorting + two pointers  | O(n²)       | O(n) including copy |
| Sorting + binary search | O(n² log n) | O(n) including copy |

### **Edge Cases**

```javascript
threeSumClosest([0, 0, 0], 1); // 0
threeSumClosest([1, 1, 1, 1], 0); // 3
threeSumClosest([-5, -2, 0, 1, 4], -1);
```

## **3. Find the number of unique triplets whose sum equals a target**

Medium

Sorting + Two Pointers

### **Problem Statement**

Given an integer array and a target, count the number of unique value triplets whose sum equals the target.

A triplet is considered unique based on its values, not its indices.

### **Input**

```javascript
nums = [1, 1, 2, 2, 3, 4, 5];
target = 6;
```

### **Output**

```javascript
3;
```

### **Explanation**

The unique triplets are:

```javascript
[
  [1, 1, 4],
  [1, 2, 3],
  [2, 2, 2], // Not valid: only two 2s exist
];
```

The correct unique triplets are:

```javascript
[
  [1, 1, 4],
  [1, 2, 3],
];
```

Therefore, the correct output is **2**, not 3.

### **Approach: Sorting + Two Pointers**

We don't need to store the triplets. We only increment a counter when a unique triplet is found.

### **JavaScript Implementation**

```javascript
function countUniqueTriplets(nums, target) {
  const arr = [...nums].sort((a, b) => a - b);
  let count = 0;

  for (let i = 0; i < arr.length - 2; i++) {
    if (i > 0 && arr[i] === arr[i - 1]) continue;

    let left = i + 1;
    let right = arr.length - 1;

    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];

      if (sum === target) {
        count++;

        left++;
        right--;

        while (left < right && arr[left] === arr[left - 1]) {
          left++;
        }

        while (left < right && arr[right] === arr[right + 1]) {
          right--;
        }
      } else if (sum < target) {
        left++;
      } else {
        right--;
      }
    }
  }

  return count;
}

console.log(countUniqueTriplets([1, 1, 2, 2, 3, 4, 5], 6));
// 2
```

### **Dry Run**

Sorted array:

```javascript
[1, 1, 2, 2, 3, 4, 5];
```

Target: `6`

Unique matches:

- `[1, 1, 4]`
- `[1, 2, 3]`

Count: `2`.

### **Alternative Approaches**

**Hash Set:** Fix one element and use a Set to find complement pairs. Use a canonical triplet key to avoid duplicates.

- Time: O(n²) expected.
- Space: O(n + number of unique triplets).

**Brute force:** Check all three-element combinations and store normalized triplets in a Set.

- Time: O(n³) expected.
- Space: O(number of unique triplets).

### **Complexity**

- Sorting + two pointers: O(n²) time.
- Auxiliary space: O(n) for the copied array; O(1) additional working space.
- The algorithm does not store the triplets.

### **Edge Cases**

```javascript
countUniqueTriplets([0, 0, 0], 0); // 1
countUniqueTriplets([1, 2, 3], 6); // 1
countUniqueTriplets([1, 2, 3], 10); // 0
countUniqueTriplets([-1, 0, 1, 2, -1], 0); // 2
```

## **4. Return all unique triplets whose sum is zero (3Sum – #15)**

Medium

Sorting + Two Pointers

### **Problem Statement**

Given an integer array, return all unique triplets `[a, b, c]` such that:

\\[ a+b+c=0 \\]

Do not return duplicate triplets.

### **Input**

```javascript
nums = [-1, 0, 1, 2, -1, -4];
```

### **Output**

```javascript
[
  [-1, -1, 2],
  [-1, 0, 1],
];
```

### **Explanation**

- `-1 + -1 + 2 = 0`
- `-1 + 0 + 1 = 0`

Duplicate triplets are excluded.

### **Approach: Sorting + Two Pointers**

This is the Three Number Sum problem with `target = 0`.

### **JavaScript Implementation**

```javascript
function threeSum(nums) {
  const arr = [...nums].sort((a, b) => a - b);
  const result = [];

  for (let i = 0; i < arr.length - 2; i++) {
    if (i > 0 && arr[i] === arr[i - 1]) continue;

    // No possible zero-sum triplet from this point.
    if (arr[i] > 0) break;

    let left = i + 1;
    let right = arr.length - 1;

    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];

      if (sum === 0) {
        result.push([arr[i], arr[left], arr[right]]);

        left++;
        right--;

        while (left < right && arr[left] === arr[left - 1]) {
          left++;
        }

        while (left < right && arr[right] === arr[right + 1]) {
          right--;
        }
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
}

console.log(threeSum([-1, 0, 1, 2, -1, -4]));
// [[-1, -1, 2], [-1, 0, 1]]
```

### **Dry Run**

Sorted array:

```javascript
[-4, -1, -1, 0, 1, 2];
```

| Fixed | Left | Right | Sum | Action        |
| ----- | ---- | ----- | --- | ------------- |
| -4    | -1   | 2     | -3  | Move left     |
| -4    | 0    | 2     | -2  | Move left     |
| -4    | 1    | 2     | -1  | Move left     |
| -1    | -1   | 2     | 0   | Store triplet |
| -1    | 0    | 1     | 0   | Store triplet |

### **Alternative Approaches**

1. **Hash Set:** Fix one number, then find complement pairs using a Set. O(n²) expected time, O(n) auxiliary space excluding output.
2. **Brute Force:** Check every triple. O(n³) time.

### **Complexity**

- Time: O(n²).
- Auxiliary space: O(n) for the copied array.
- Output space depends on the number of unique triplets.

### **Edge Cases**

```javascript
threeSum([]);
threeSum([0, 0, 0]); // [[0, 0, 0]]
threeSum([0, 0, 0, 0]); // [[0, 0, 0]]
threeSum([1, 2, 3]); // []
threeSum([-2, 0, 1, 1, 2]);
```

## **5. Find whether any triplet sums to a target in an unsorted array**

### **Problem Statement**

Given an unsorted integer array and a target, determine whether any three different elements sum to the target.

Return `true` if a triplet exists; otherwise, return `false`.

### **Input**

```javascript
nums = [12, 3, 4, 1, 6, 9];
target = 24;
```

### **Output**

```javascript
true;
```

### **Explanation**

`12 + 3 + 9 = 24`.

### **Approach 1: Sorting + Two Pointers**

Fix one element and search for the remaining pair.

### **JavaScript Implementation**

```javascript
function hasTripletSum(nums, target) {
  const arr = [...nums].sort((a, b) => a - b);

  for (let i = 0; i < arr.length - 2; i++) {
    let left = i + 1;
    let right = arr.length - 1;

    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];

      if (sum === target) return true;

      if (sum < target) {
        left++;
      } else {
        right--;
      }
    }
  }

  return false;
}

console.log(hasTripletSum([12, 3, 4, 1, 6, 9], 24));
// true
```

### **Alternative Approach: Fix One + Hash Set**

For each fixed element, use a Set to find whether the remaining two numbers exist.

```javascript
function hasTripletSumHash(nums, target) {
  for (let i = 0; i < nums.length - 2; i++) {
    const seen = new Set();

    for (let j = i + 1; j < nums.length; j++) {
      const complement = target - nums[i] - nums[j];

      if (seen.has(complement)) {
        return true;
      }

      seen.add(nums[j]);
    }
  }

  return false;
}
```

### **Complexity Comparison**

| Approach               | Time           | Auxiliary space     |
| ---------------------- | -------------- | ------------------- |
| Sorting + two pointers | O(n²)          | O(n) including copy |
| Fix one + Set          | O(n²) expected | O(n)                |
| Brute force            | O(n³)          | O(1)                |

### **Edge Cases**

```javascript
hasTripletSum([1, 2], 3); // false
hasTripletSum([0, 0, 0], 0); // true
hasTripletSum([-1, 0, 1], 0); // true
hasTripletSum([1, 2, 4], 20); // false
```

## **6. Solve Three Number Sum without modifying the original array**

### **Problem Statement**

Given an array and a target, return all unique triplets whose sum equals the target, without modifying the original input array.

### **Input**

```javascript
nums = [12, 3, 1, 2, -6, 5, -8, 6];
target = 0;
```

### **Output**

```javascript
[
  [-8, 2, 6],
  [-8, 3, 5],
  [-6, 1, 5],
  [1, 2, -3], // Not valid: -3 is not in the input
];
```

The correct output is:

```javascript
[
  [-8, 2, 6],
  [-8, 3, 5],
  [-6, 1, 5],
  [-6, 1, 5], // Duplicate: include only once
];
```

After duplicate removal, the correct unique result is:

```javascript
[
  [-8, 2, 6],
  [-8, 3, 5],
  [-6, 1, 5],
];
```

### **Explanation**

The original array must remain unchanged. We can create a sorted copy and perform the usual two-pointer algorithm on that copy.

### **Approach: Copy + Sort + Two Pointers**

### **JavaScript Implementation**

```javascript
function threeNumberSumImmutable(array, target) {
  const nums = [...array].sort((a, b) => a - b);
  const result = [];

  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let left = i + 1;
    let right = nums.length - 1;

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];

      if (sum === target) {
        result.push([nums[i], nums[left], nums[right]]);

        left++;
        right--;

        while (left < right && nums[left] === nums[left - 1]) {
          left++;
        }

        while (left < right && nums[right] === nums[right + 1]) {
          right--;
        }
      } else if (sum < target) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
}

const input = [12, 3, 1, 2, -6, 5, -8, 6];

console.log(threeNumberSumImmutable(input, 0));

console.log(input);
// Original array remains unchanged.
```

### **Alternative Approaches**

1. Use a hash-based approach without sorting. This avoids sorting but requires additional Set memory.
2. Sort the original array and restore its original order afterward. This is generally not recommended because restoring the array introduces unnecessary complexity and can be unsafe if errors occur.

### **Complexity**

- Time: O(n²).
- Space: O(n) for the copied array, excluding output.

### **Edge Cases**

```javascript
const nums = [0, 0, 0, 0];

threeNumberSumImmutable(nums, 0);
// [[0, 0, 0]]

console.log(nums);
// [0, 0, 0, 0]
```

**Interview point:** `array.sort()` mutates the original array. Use `[...array].sort()` when immutability is required.

## **7. Can you solve Three Number Sum using hashing?**

Hash Set

### **Problem Statement**

Given an unsorted array and a target, return all unique triplets whose sum equals the target using hashing instead of sorting and two pointers.

### **Input**

```javascript
nums = [12, 3, 1, 2, -6, 5, -8, 6];
target = 0;
```

### **Output**

```javascript
[
  [-8, 2, 6],
  [-8, 3, 5],
  [-6, 1, 5],
];
```

### **Explanation**

Fix one number and use a Set to search for the other two numbers.

For a fixed number:

\\[ complement = target - fixed - current \\]

If the complement exists in the Set, we have found a triplet.

### **Approach: Fix One + Hash Set**

### **JavaScript Implementation**

```javascript
function threeSumHash(nums, target) {
  const result = [];
  const unique = new Set();

  for (let i = 0; i < nums.length - 2; i++) {
    const seen = new Set();

    for (let j = i + 1; j < nums.length; j++) {
      const complement = target - nums[i] - nums[j];

      if (seen.has(complement)) {
        const triplet = [nums[i], nums[j], complement].sort((a, b) => a - b);

        const key = JSON.stringify(triplet);

        if (!unique.has(key)) {
          unique.add(key);
          result.push(triplet);
        }
      }

      seen.add(nums[j]);
    }
  }

  return result;
}

console.log(threeSumHash([12, 3, 1, 2, -6, 5, -8, 6], 0));
```

### **Dry Run**

For fixed number `12`:

- Current number: `3`
- Required complement: `0 - 12 - 3 = -15`
- Not found.

For fixed number `-8`:

- Current number: `2`
- Required complement: `6`
- If `6` was previously seen in the current scan, the triplet is found.

The algorithm checks every fixed element and uses the Set to find matching pairs.

### **Alternative Approaches**

| Approach               | Time           | Space                  |
| ---------------------- | -------------- | ---------------------- |
| Brute force            | O(n³)          | O(1), excluding output |
| Sorting + two pointers | O(n²)          | O(n) including copy    |
| Fix one + hash Set     | O(n²) expected | O(n + output)          |

### **Complexity**

- Time: O(n²) expected, excluding the cost of sorting each matched triplet and serializing its key.
- Space: O(n + output).

### **Edge Cases**

```javascript
threeSumHash([0, 0, 0, 0], 0);
// [[0, 0, 0]]

threeSumHash([1, 2, 3], 10);
// []

threeSumHash([-1, 0, 1, 2, -1], 0);
// [[-1, 0, 1], [-1, -1, 2]]
// Order can vary.
```

**Interview point:** Hashing removes the need to sort the entire array, but you need a separate mechanism to prevent duplicate triplets.

## **8. What changes when the input contains many duplicate values?**

### **Problem Statement**

Given an array containing many duplicate values, return all unique triplets whose sum equals the target.

The algorithm should avoid generating duplicate results and unnecessary repeated work.

### **Input**

```javascript
nums = [1, 1, 1, 2, 2, 2, 3, 3, 3];
target = 6;
```

### **Output**

```javascript
[
  [1, 2, 3],
  [2, 2, 2],
];
```

### **Explanation**

- `1 + 2 + 3 = 6`
- `2 + 2 + 2 = 6`

Even though multiple occurrences of these values exist, each unique triplet is returned only once.

### **Approach: Sorting + Duplicate Skipping**

There are three important duplicate checks:

1. Skip duplicate fixed elements.
2. Skip duplicate left-pointer values after finding a triplet.
3. Skip duplicate right-pointer values after finding a triplet.

### **JavaScript Implementation**

```javascript
function threeSumWithDuplicates(nums, target) {
  const arr = [...nums].sort((a, b) => a - b);
  const result = [];

  for (let i = 0; i < arr.length - 2; i++) {
    // Skip duplicate fixed elements.
    if (i > 0 && arr[i] === arr[i - 1]) continue;

    let left = i + 1;
    let right = arr.length - 1;

    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];

      if (sum === target) {
        result.push([arr[i], arr[left], arr[right]]);

        left++;
        right--;

        // Skip duplicate left values.
        while (left < right && arr[left] === arr[left - 1]) {
          left++;
        }

        // Skip duplicate right values.
        while (left < right && arr[right] === arr[right + 1]) {
          right--;
        }
      } else if (sum < target) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
}

console.log(threeSumWithDuplicates([1, 1, 1, 2, 2, 2, 3, 3, 3], 6));
// [[1, 2, 3], [2, 2, 2]]
```

### **Alternative Approaches**

**Frequency Map:**

Count occurrences of each value and generate only combinations whose frequencies are sufficient.

This can be useful when the number of distinct values is much smaller than the total number of elements.

**Hash Set + canonical keys:**

Use a Set to track previously generated triplets. This works without sorting, but still needs to normalize each triplet before constructing its key.

### **Complexity**

- Sorting + two pointers: O(n²) time.
- Auxiliary space: O(n) for copied array.
- Hashing alternative: O(n²) expected time, O(n + output) space.

### **Edge Cases**

```javascript
threeSumWithDuplicates([0, 0, 0, 0, 0], 0);
// [[0, 0, 0]]

threeSumWithDuplicates([1, 1, 1, 1], 3);
// [[1, 1, 1]]

threeSumWithDuplicates([2, 2, 2, 2], 7);
// []
```

**Senior interview point:** Duplicate skipping is not just a correctness optimization. It also prevents unnecessary repeated searches when the input contains many repeated values.

## **9. How would you optimize Four Number Sum for a large input?**

Advanced

Pair Sum Hash Map

### **Problem Statement**

Given a large integer array and a target, find all unique quadruplets whose sum equals the target.

We want to improve on the O(n³) sorting + two-pointer approach by using pair sums.

### **Input**

```javascript
nums = [7, 6, 4, -1, 1, 2];
target = 16;
```

### **Output**

```javascript
[[1, 2, 6, 7]];
```

### **Explanation**

Instead of searching for four values simultaneously, divide the problem into two pairs:

\\[ a+b+c+d=target \\]

Rearrange:

\\[ (a+b)+(c+d)=target \\]

We can store sums of previously encountered pairs in a Map.

### **Approach: Pair Sum Map**

Important implementation detail: ensure the two pairs have four different indices.

We'll process pairs by their second index:

1. For each `j`, query pairs `(j, k)` against previously stored pairs.
2. The stored pairs must have both indices less than `j`.
3. After querying, store pairs `(i, j)` for future iterations.
4. Normalize and deduplicate output quadruplets.

This ordering prevents an element from being reused.

### **JavaScript Implementation**

```javascript
function fourSumHash(nums, target) {
  const pairMap = new Map();
  const result = [];
  const unique = new Set();

  for (let j = 1; j < nums.length - 1; j++) {
    // First query pairs ending after j.
    for (let k = j + 1; k < nums.length; k++) {
      const required = target - nums[j] - nums[k];

      const previousPairs = pairMap.get(required) || [];

      for (const [i, l] of previousPairs) {
        const quadruplet = [nums[i], nums[l], nums[j], nums[k]].sort(
          (a, b) => a - b,
        );

        const key = JSON.stringify(quadruplet);

        if (!unique.has(key)) {
          unique.add(key);
          result.push(quadruplet);
        }
      }
    }

    // Now store pairs ending at j.
    for (let i = 0; i < j; i++) {
      const sum = nums[i] + nums[j];

      if (!pairMap.has(sum)) {
        pairMap.set(sum, []);
      }

      pairMap.get(sum).push([i, j]);
    }
  }

  return result;
}

console.log(fourSumHash([7, 6, 4, -1, 1, 2], 16));
// [[1, 2, 6, 7]]
```

### **Alternative Approaches**

**Sorting + Two Pointers:**

Fix two elements, then use two pointers to find the remaining pair.

- Time: O(n³).
- Space: O(n) including the copied array.

**Brute Force:**

Check all combinations of four elements.

- Time: O(n⁴).
- Auxiliary space: O(1), excluding output.

### **Complexity Comparison**

| Approach               | Time                     | Space               |
| ---------------------- | ------------------------ | ------------------- |
| Brute force            | O(n⁴)                    | O(1)                |
| Sorting + two pointers | O(n³)                    | O(n) including copy |
| Pair sum Map           | O(n² + matches) expected | O(n²)               |

Here, `matches` represents the number of pair combinations that produce matching quadruplets before duplicate removal. Sorting and serializing each emitted candidate also adds work proportional to the number of matches.

### **Important Trade-off**

Pair-sum hashing can use substantial memory because there can be O(n²) index pairs.

For very large arrays, the O(n²) memory requirement may become impractical. Sorting + two pointers can be preferable even though its runtime is O(n³).

### **Edge Cases**

```javascript
fourSumHash([0, 0, 0, 0, 0], 0);
// [[0, 0, 0, 0]]

fourSumHash([1, 2, 3], 6);
// []

fourSumHash([-2, -1, 0, 0, 1, 2], 0);
// Multiple unique quadruplets
```

**Senior interview point:** The best algorithm is not always the one with the lowest theoretical time complexity. Memory constraints, output size, and duplicate frequency matter too.

## **10. What happens when JavaScript integer sums exceed Number.MAX_SAFE_INTEGER?**

JavaScript Precision

### **Problem Statement**

Find triplets whose sum equals a target when integer values may exceed JavaScript's safe integer range.

JavaScript's `Number` type uses IEEE 754 double-precision floating-point representation.

The largest safe integer is:

```javascript
Number.MAX_SAFE_INTEGER;
// 9007199254740991
```

Beyond this range, integers cannot all be represented exactly.

### **Input**

```javascript
const a = 9007199254740992;
const b = 9007199254740993;

console.log(a === b);
// true
```

### **Output**

```plaintext
true
```

### **Explanation**

These are mathematically different integers, but JavaScript `Number` cannot represent both distinctly.

This can cause incorrect comparisons, sums, and hash lookups.

### **Approach 1: Use BigInt**

Use `BigInt` when working with integer values beyond the safe integer range.

### **JavaScript Implementation**

```javascript
function threeSumBigInt(nums, target) {
  const arr = [...nums].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

  const result = [];

  for (let i = 0; i < arr.length - 2; i++) {
    if (i > 0 && arr[i] === arr[i - 1]) continue;

    let left = i + 1;
    let right = arr.length - 1;

    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];

      if (sum === target) {
        result.push([arr[i], arr[left], arr[right]]);

        left++;
        right--;

        while (left < right && arr[left] === arr[left - 1]) {
          left++;
        }

        while (left < right && arr[right] === arr[right + 1]) {
          right--;
        }
      } else if (sum < target) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
}

const nums = [
  9007199254740992n,
  9007199254740993n,
  -9007199254740992n,
  5n,
  10n,
];

const target = 9007199254740998n;

console.log(threeSumBigInt(nums, target));
```

### **Important BigInt Rules**

**1. Use BigInt literals**

```javascript
const a = 9007199254740993n;
const b = 10n;
```

Do not first create an unsafe Number and then convert it:

```javascript
BigInt(9007199254740993);
// Too late: precision may already be lost.
```

**2. Don't mix Number and BigInt arithmetic**

```javascript
10n + 5;
// TypeError
```

Correct:

```javascript
10n + 5n;
// 15n
```

**3. Don't subtract BigInts in sort comparators**

Incorrect:

```javascript
nums.sort((a, b) => a - b);
```

Correct:

```javascript
nums.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
```

**4. JSON serialization**

```javascript
JSON.stringify(10n);
// TypeError
```

Use a string key:

```javascript
const key = `${10n}`;
```

### **Alternative Approaches**

| Approach                | When to use                                                            |
| ----------------------- | ---------------------------------------------------------------------- |
| Number                  | Values and intermediate sums remain safe integers                      |
| BigInt                  | Exact integer arithmetic beyond safe integer range                     |
| String-based arithmetic | Specialized arbitrary-precision processing, when BigInt is unavailable |

### **Complexity**

For the BigInt three-sum algorithm:

- Time: O(n²), excluding the bit complexity of BigInt arithmetic.
- Space: O(n) for the copied array, excluding output.

BigInt arithmetic can be more expensive than Number arithmetic because its cost depends on the number of bits in the operands.

### **Edge Cases**

```javascript
const a = 9007199254740993n;
const b = 9007199254740992n;

console.log(a === b); // false

console.log(10n + 20n); // 30n
```

# **Final Interview Revision**

| #   | Problem                   | Main pattern                      | Time                        |
| --- | ------------------------- | --------------------------------- | --------------------------- |
| 1   | Four Number Sum           | Sorting + Two Pointers / Pair Map | O(n³) / O(n² + matches)     |
| 2   | Three Sum Closest         | Sorting + Two Pointers            | O(n²)                       |
| 3   | Count Unique Triplets     | Sorting + Two Pointers            | O(n²)                       |
| 4   | 3Sum                      | Sorting + Two Pointers            | O(n²)                       |
| 5   | Triplet Exists            | Two Pointers / Hash Set           | O(n²)                       |
| 6   | Immutable Three Sum       | Copy + Sorting                    | O(n²)                       |
| 7   | Hashing Three Sum         | Set                               | O(n²) expected              |
| 8   | Duplicate-heavy Three Sum | Duplicate Skipping                | O(n²)                       |
| 9   | Optimized Four Sum        | Pair Sum Map                      | O(n² + matches) expected    |
| 10  | Large Integer Sums        | BigInt                            | O(n²) arithmetic operations |

## **Senior interview concepts to remember**

1. **Sorting + Two Pointers:** Usually the simplest optimized solution for 3Sum and 4Sum.
2. **Hashing:** Can avoid sorting, but needs additional memory and duplicate management.
3. **Duplicate handling:** Skip repeated fixed values and pointer values, or use normalized keys.
4. **Input immutability:** Use a sorted copy when the original array must remain unchanged.
5. **Pair Sum Map:** Can reduce Four Sum's search time but may require O(n²) memory.
6. **Number precision:** Use BigInt when exact integer calculations exceed `Number.MAX_SAFE_INTEGER`.
7. **Output complexity:** Returning all unique combinations can itself require substantial time and memory.

**Important distinction:** O(n²) or O(n³) describes the core search work. When an algorithm returns many combinations, output generation and storage must also be included in the practical complexity analysis.
