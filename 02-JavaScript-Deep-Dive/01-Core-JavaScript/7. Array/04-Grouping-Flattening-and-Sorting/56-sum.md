Given an integer array nums, return all the triplets [nums[i], nums[j],
nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.

Notice that the solution set must not contain duplicate triplets.

Example 1:

Input: nums = [-1,0,1,2,-1,-4]
Output: [[-1,-1,2],[-1,0,1]]
Explanation:
nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.
nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.
nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.
The distinct triplets are [-1,0,1] and [-1,-1,2].
Notice that the order of the output and the order of the triplets does not matter.
Example 2:

Input: nums = [0,1,1]
Output: []
Explanation: The only possible triplet does not sum up to 0.
Example 3:

Input: nums = [0,0,0]
Output: [[0,0,0]]
Explanation: The only possible triplet sums up to 0.

Sure! Here’s the code you provided, converted into markdown format for better readability:

```javascript
// Function to find all unique triplets that sum up to zero
function threeSum(nums) {
    nums.sort((a, b) => a - b); // Sort the array in ascending order
    
    const result = [];
    
    for (let i = 0; i < nums.length - 2; i++) {
        // Skip duplicates for nums[i]
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        
        let left = i + 1;
        let right = nums.length - 1;
        
        while (left < right) {
            let sum = nums[i] + nums[left] + nums[right];
            
            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]]);
                
                // Skip duplicates for nums[left]
                while (left < right && nums[left] === nums[left + 1]) left++;
                // Skip duplicates for nums[right]
                while (left < right && nums[right] === nums[right - 1]) right--;
                
                left++;
                right--;
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }
    }
    
    return result;
}

// Test cases
console.log(threeSum([-1, 0, 1, 2, -1, -4])); // Output: [[-1,-1,2], [-1,0,1]]
console.log(threeSum([0, 1, 1])); // Output: []
console.log(threeSum([0, 0, 0])); // Output: [[0, 0, 0]]
```

### Explanation

- **Sorting**: The array is first sorted to help efficiently find the triplets and avoid duplicate triplets.
- **Skipping Duplicates**: We skip duplicate elements to ensure we don't process the same triplet multiple times.
- **Two Pointer Technique**: For each element `nums[i]`, the `left` and `right` pointers are used to find the remaining two elements that sum up to `-nums[i]`. The pointers move inward until they find a valid triplet or determine that no valid triplet exists for that element.
- **Return Value**: The function returns all unique triplets that sum up to zero.

### Example Test Cases

1. **Test Case 1**:  

   ```javascript
   console.log(threeSum([-1, 0, 1, 2, -1, -4]));
   // Output: [[-1,-1,2], [-1,0,1]]
   ```

   Explanation: Two triplets sum up to zero: `[-1, -1, 2]` and `[-1, 0, 1]`.

2. **Test Case 2**:  

   ```javascript
   console.log(threeSum([0, 1, 1]));
   // Output: []
   ```

   Explanation: No triplets sum up to zero.

3. **Test Case 3**:  

   ```javascript
   console.log(threeSum([0, 0, 0]));
   // Output: [[0, 0, 0]]
   ```

   Explanation: One triplet sums up to zero: `[0, 0, 0]`.

---

### Alternative Version with Clarified Comments

```javascript
function threeSum(nums) {
    const triplets = [];
    nums.sort((a, b) => a - b); // Sort the array in ascending order
  
    for (let i = 0; i < nums.length - 2; i++) {
      // Skip duplicates (avoid processing the same starting element multiple times)
      if (i > 0 && nums[i] === nums[i - 1]) continue;
  
      let left = i + 1;
      let right = nums.length - 1;
  
      while (left < right) {
        const sum = nums[i] + nums[left] + nums[right];
        if (sum === 0) {
          triplets.push([nums[i], nums[left], nums[right]]);
          left++;
          right--;
          // Skip duplicates while moving left or right pointers
          while (left < right && nums[left] === nums[left - 1]) left++;
          while (left < right && nums[right] === nums[right + 1]) right--;
        } else if (sum < 0) {
          left++;
        } else {
          right--;
        }
      }
    }
  
    return triplets;
  }
  
  // Examples
  console.log(threeSum([-1, 0, 1, 2, -1, -4])); // Output: [[-1,-1,2],[-1,0,1]]
  console.log(threeSum([0, 1, 1])); // Output: []
  console.log(threeSum([0, 0, 0])); // Output: [[0,0,0]]
```

### Key Changes

- **Simplified Function Name**: `triplets` is used instead of `result`.
- **Additional Comments**: Comments added for clarity in the second version.

*******************************

# **3Sum – JavaScript Interview Problem Review**

Your solution uses the correct **sorting + two-pointer technique**. It is an efficient and commonly expected solution in senior JavaScript interviews.

There are two versions in your notes. Both are correct, but I recommend the first version because its duplicate-skipping logic is straightforward.

## **1. Recommended solution**

Optimal approach – O(n²)

```javascript
function threeSum(nums) {
  nums.sort((a, b) => a - b);

  const result = [];

  for (let i = 0; i < nums.length - 2; i++) {

    // Skip duplicate starting elements
    if (i > 0 && nums[i] === nums[i - 1]) {
      continue;
    }

    let left = i + 1;
    let right = nums.length - 1;

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];

      if (sum === 0) {
        result.push([
          nums[i],
          nums[left],
          nums[right]
        ]);

        // Skip duplicate left values
        while (
          left < right &&
          nums[left] === nums[left + 1]
        ) {
          left++;
        }

        // Skip duplicate right values
        while (
          left < right &&
          nums[right] === nums[right - 1]
        ) {
          right--;
        }

        left++;
        right--;

      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
}
```

## **2. Dry run with an example**

Input:

```javascript
[-1, 0, 1, 2, -1, -4]
```

After sorting:

```javascript
[-4, -1, -1, 0, 1, 2]
```

We fix one element using `i`, then search for the other two elements using `left` and `right`.

**Iteration 1: i = 0**

i = -4

Target = 4

**-4**

i

**-1**

L

**-1**

**0**

**1**

**2**

R

-4 + (-1) + 2 = -3. Sum is negative, so move left forward.

**Iteration 2: i = 1**

i = -1

Target = 1

**-4**

**-1**

i

**-1**

L

**0**

**1**

**2**

R

-1 + (-1) + 2 = 0 → Found [-1, -1, 2]

**Continue with left = 3, right = 4**

**-4**

**-1**

i

**-1**

**0**

L

**1**

R

**2**

-1 + 0 + 1 = 0 → Found [-1, 0, 1]

Final result

```javascript
[
  [-1, -1, 2],
  [-1, 0, 1]
]
```

## **3. Why do we sort the array?**

Sorting provides two advantages:

1. We can use two pointers to efficiently find the target sum.
2. We can skip duplicate values to avoid duplicate triplets.

For example:

```javascript
[-1, 0, 1, 2, -1, -4]
```

Becomes:

```javascript
[-4, -1, -1, 0, 1, 2]
```

Because the array is sorted:

- If the sum is less than zero, increase `left`.
- If the sum is greater than zero, decrease `right`.
- If the sum is zero, save the triplet.

## **4. Why do we skip duplicates?**

Consider:

```javascript
[-2, 0, 0, 2, 2]
```

Without duplicate handling, the same triplet could be added more than once.

There are three duplicate checks:

**A. Skip duplicate **`i`** values**

```javascript
if (i > 0 && nums[i] === nums[i - 1]) continue;
```

**B. Skip duplicate left values**

```javascript
while (
  left < right &&
  nums[left] === nums[left + 1]
) {
  left++;
}
```

**C. Skip duplicate right values**

```javascript
while (
  left < right &&
  nums[right] === nums[right - 1]
) {
  right--;
}
```

This guarantees unique triplets.

## **5. Time and space complexity**

| Operation          | Complexity                                                     |
| ------------------ | -------------------------------------------------------------- |
| Sorting            | O(n log n)                                                     |
| Outer loop         | O(n)                                                           |
| Two-pointer search | O(n) per iteration                                             |
| Overall time       | **O(n²)**                                                      |
| Auxiliary space    | O(log n) typically for sorting stack, implementation-dependent |

The result array is not counted as auxiliary space. Sorting with `sort()` also modifies the original input array.

If you need to preserve the original input:

```javascript
const sorted = [...nums].sort((a, b) => a - b);
```

## **6. Important interview follow-up questions**

1. Why is the brute-force approach O(n³)?
2. Why does the two-pointer approach work only after sorting?
3. Why do we use `nums[i] === nums[i - 1]`?
4. What happens if the array contains all zeros?
5. How would you solve 3Sum without modifying the original array?
6. How would you modify the solution to return the indices instead of values?
7. How would you solve 4Sum?
8. How would you find the triplet whose sum is closest to a target?
9. How would you handle very large integer values?
10. Can you solve this problem using a HashSet?

## **7. Related coding interview problems**

These are useful follow-ups because they build on the same two-pointer and sorting concepts.

| Problem                   | Main technique         | Expected time |
| ------------------------- | ---------------------- | ------------- |
| Two Sum                   | HashMap                | O(n)          |
| 3Sum                      | Sorting + two pointers | O(n²)         |
| 3Sum Closest              | Sorting + two pointers | O(n²)         |
| 4Sum                      | Sorting + two pointers | O(n³)         |
| Container With Most Water | Two pointers           | O(n)          |
| Trapping Rain Water       | Two pointers           | O(n)          |

**My interview recommendation:** Understand why each pointer moves, rather than memorizing the code. That is usually where interviewers ask deeper follow-up questions.

# **3Sum – 10 Advanced JavaScript Interview Questions and Answers**

These are important follow-ups to the classic 3Sum problem. I'll explain the reasoning, implementation, and complexity for each.

## **1. Why is the brute-force approach O(n³)?**

The brute-force solution checks every possible combination of three different indices.

```javascript
function threeSumBruteForce(nums) {
  const result = [];

  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      for (let k = j + 1; k < nums.length; k++) {
        if (nums[i] + nums[j] + nums[k] === 0) {
          result.push([nums[i], nums[j], nums[k]]);
        }
      }
    }
  }

  return result;
}
```

There are three nested loops:

- First loop: O(n)
- Second loop: O(n)
- Third loop: O(n)

Therefore:

\\[ O(n \times n \times n) = O(n^3) \\]

**Example:** For an array containing 100 elements, the number of possible triplets is:

\\[ \binom{100}{3} = 161700 \\]

The optimized two-pointer solution reduces the time complexity to O(n²).

## **2. Why does the two-pointer approach work only after sorting?**

Sorting makes it possible to determine which pointer should move based on the current sum.

Suppose:

```javascript
const nums = [-4, -1, 0, 2, 3];
```

Fix `-1`:

```javascript
left = 0; // 0
right = 4; // 3
```

Calculate:

```javascript
-1 + 0 + 3 = 2
```

The sum is greater than zero.

Because the array is sorted, moving `right` left gives us a smaller or equal value. Therefore, the sum can decrease.

Similarly:

```javascript
-4 + (-1) + 3 = -2
```

The sum is negative, so move `left` right to increase the sum.

**Two-pointer decision**

Sum = 0

Found triplet → move both pointers.

Sum less than 0

Move left pointer right → increase sum.

Sum greater than 0

Move right pointer left → decrease sum.

Without sorting, moving a pointer does not guarantee that the sum will increase or decrease.

**Interview point:** Sorting provides the ordering property that makes the greedy pointer movement correct.

## **3. Why do we use **`nums[i] === nums[i - 1]`**?**

To avoid processing the same starting value more than once.

Example:

```javascript
const nums = [-1, -1, 0, 1, 2];
```

After sorting:

```javascript
[-1, -1, 0, 1, 2]
```

When `i = 0`, we process the first `-1`.

When `i = 1`, the value is also `-1`. Processing it again could generate duplicate triplets.

Therefore:

```javascript
if (i > 0 && nums[i] === nums[i - 1]) {
  continue;
}
```

This skips the second occurrence as a starting value.

**Important:** We do not remove all duplicate numbers from the input. Duplicates are necessary for valid triplets such as:

```javascript
[-1, -1, 2]
[0, 0, 0]
```

## **4. What happens if the array contains all zeros?**

Example:

```javascript
const nums = [0, 0, 0, 0, 0];
```

Expected result:

```javascript
[[0, 0, 0]]
```

Explanation:

1. First iteration uses `i = 0`.
2. `left = 1`, `right = 4`.
3. Sum is zero.
4. Add `[0, 0, 0]`.
5. Skip duplicate left and right values.
6. Move both pointers.
7. Skip duplicate starting values in subsequent outer iterations.

Only one unique triplet is returned.

**Interview point:** Duplicate handling ensures that multiple combinations of the same values do not create duplicate output.

## **5. How would you solve 3Sum without modifying the original array?**

Use the spread operator to create a shallow copy before sorting.

```javascript
function threeSum(nums) {
  const sorted = [...nums].sort((a, b) => a - b);

  const result = [];

  for (let i = 0; i < sorted.length - 2; i++) {
    if (i > 0 && sorted[i] === sorted[i - 1]) {
      continue;
    }

    let left = i + 1;
    let right = sorted.length - 1;

    while (left < right) {
      const sum =
        sorted[i] + sorted[left] + sorted[right];

      if (sum === 0) {
        result.push([
          sorted[i],
          sorted[left],
          sorted[right]
        ]);

        left++;
        right--;

        while (
          left < right &&
          sorted[left] === sorted[left - 1]
        ) {
          left++;
        }

        while (
          left < right &&
          sorted[right] === sorted[right + 1]
        ) {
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
```

Test:

```javascript
const input = [-1, 0, 1, 2, -1, -4];

const result = threeSum(input);

console.log(result);
// [[-1, -1, 2], [-1, 0, 1]]

console.log(input);
// [-1, 0, 1, 2, -1, -4]
```

**Complexity:**

- Time: O(n²)
- Additional space: O(n) for the copied array, excluding sorting implementation details and output.

## **6. How would you modify the solution to return indices instead of values?**

This changes the requirement slightly.

Instead of returning:

```javascript
[[-1, -1, 2]]
```

Return the original array indices that form the triplet.

We must preserve the original indices while sorting.

**Approach: Store value and original index together.**

```javascript
function threeSumIndices(nums) {
  const sorted = nums
    .map((value, index) => ({ value, index }))
    .sort((a, b) => a.value - b.value);

  const result = [];

  for (let i = 0; i < sorted.length - 2; i++) {
    if (
      i > 0 &&
      sorted[i].value === sorted[i - 1].value
    ) {
      continue;
    }

    let left = i + 1;
    let right = sorted.length - 1;

    while (left < right) {
      const sum =
        sorted[i].value +
        sorted[left].value +
        sorted[right].value;

      if (sum === 0) {
        result.push([
          sorted[i].index,
          sorted[left].index,
          sorted[right].index
        ]);

        left++;
        right--;

        while (
          left < right &&
          sorted[left].value === sorted[left - 1].value
        ) {
          left++;
        }

        while (
          left < right &&
          sorted[right].value === sorted[right + 1].value
        ) {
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

console.log(
  threeSumIndices([-1, 0, 1, 2, -1, -4])
);
```

Possible output:

```javascript
[
  [0, 4, 3],
  [0, 1, 2]
]
```

Each returned index refers to the original input array.

**Important interview clarification:**

There are two possible requirements:

- Return one representative index triplet for each unique value triplet.
- Return every possible combination of original indices.

The code above implements the first requirement. Returning every index combination requires different duplicate handling.

**Complexity:** O(n²) time and O(n) additional space, excluding output.

## **7. How would you solve 4Sum?**

The 4Sum problem asks us to find unique quadruplets whose sum equals a target.

Example:

```javascript
nums = [1, 0, -1, 0, -2, 2];
target = 0;
```

Expected output:

```javascript
[
  [-2, -1, 1, 2],
  [-2, 0, 0, 2],
  [-1, 0, 0, 1]
]
```

**Approach:**

1. Sort the array.
2. Fix the first element using `i`.
3. Fix the second element using `j`.
4. Use two pointers for the remaining two elements.
5. Skip duplicates at every level.

```javascript
function fourSum(nums, target) {
  const arr = [...nums].sort((a, b) => a - b);
  const result = [];

  const n = arr.length;

  for (let i = 0; i < n - 3; i++) {
    if (i > 0 && arr[i] === arr[i - 1]) continue;

    for (let j = i + 1; j < n - 2; j++) {
      if (j > i + 1 && arr[j] === arr[j - 1]) {
        continue;
      }

      let left = j + 1;
      let right = n - 1;

      while (left < right) {
        const sum =
          arr[i] + arr[j] + arr[left] + arr[right];

        if (sum === target) {
          result.push([
            arr[i],
            arr[j],
            arr[left],
            arr[right]
          ]);

          left++;
          right--;

          while (
            left < right &&
            arr[left] === arr[left - 1]
          ) {
            left++;
          }

          while (
            left < right &&
            arr[right] === arr[right + 1]
          ) {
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

console.log(
  fourSum([1, 0, -1, 0, -2, 2], 0)
);
```

**Complexity:**

- Sorting: O(n log n)
- Two nested loops: O(n²)
- Two-pointer search: O(n) per pair
- Overall: **O(n³)**
- Additional space: O(n) for the copied array, excluding output and sorting details.

## **8. How would you find the triplet whose sum is closest to a target?**

This is called **3Sum Closest**.

Example:

```javascript
nums = [-1, 2, 1, -4];
target = 1;
```

Expected output:

```javascript
2
```

Explanation:

```javascript
-1 + 2 + 1 = 2
```

The sum 2 is closest to target 1.

**Implementation:**

```javascript
function threeSumClosest(nums, target) {
  const arr = [...nums].sort((a, b) => a - b);

  if (arr.length < 3) {
    throw new Error("At least 3 numbers are required");
  }

  let closestSum = arr[0] + arr[1] + arr[2];

  for (let i = 0; i < arr.length - 2; i++) {
    let left = i + 1;
    let right = arr.length - 1;

    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];

      if (
        Math.abs(sum - target) <
        Math.abs(closestSum - target)
      ) {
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

console.log(
  threeSumClosest([-1, 2, 1, -4], 1)
);
// 2
```

**Complexity:**

- Time: O(n²)
- Additional space: O(n) for copied array, excluding sorting details.

Interview follow-up: If two sums are equally close to the target, clarify which one should be returned. This implementation keeps the first one encountered.

## **9. How would you handle very large integer values?**

JavaScript's `Number` type cannot represent every integer exactly.

The maximum safe integer is:

```javascript
Number.MAX_SAFE_INTEGER;
// 9007199254740991
```

For values beyond this limit, ordinary number arithmetic can produce incorrect results.

Example:

```javascript
console.log(9007199254740992 === 9007199254740993);
// true
```

**Solution: Use BigInt.**

```javascript
function threeSumBigInt(nums) {
  const arr = nums.map(BigInt);
  arr.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

  const result = [];

  for (let i = 0; i < arr.length - 2; i++) {
    if (i > 0 && arr[i] === arr[i - 1]) continue;

    let left = i + 1;
    let right = arr.length - 1;

    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];

      if (sum === 0n) {
        result.push([
          arr[i].toString(),
          arr[left].toString(),
          arr[right].toString()
        ]);

        left++;
        right--;

        while (
          left < right &&
          arr[left] === arr[left - 1]
        ) left++;

        while (
          left < right &&
          arr[right] === arr[right + 1]
        ) right--;

      } else if (sum < 0n) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
}

console.log(
  threeSumBigInt([
    "9007199254740993",
    "-9007199254740993",
    "0"
  ])
);

// [
//   ["-9007199254740993", "0", "9007199254740993"]
// ]
```

**Important points:**

- BigInt and Number cannot be mixed directly in arithmetic.
- Use `0n` instead of `0` for BigInt comparisons.
- Convert large integer strings directly to BigInt, not through Number.
- BigInt cannot be serialized directly using `JSON.stringify()` without a conversion strategy.

## **10. Can you solve 3Sum using a HashSet?**

Yes. We can use a HashSet to track previously visited numbers.

**Approach:**

1. Fix the first element.
2. Create a new Set for each first element.
3. Calculate the required third value.
4. Check whether that value already exists in the Set.
5. Store the current second value in the Set.
6. Use another Set to avoid duplicate triplets.

```javascript
function threeSumHashSet(nums) {
  const result = [];
  const uniqueTriplets = new Set();

  for (let i = 0; i < nums.length - 2; i++) {
    const seen = new Set();

    for (let j = i + 1; j < nums.length; j++) {
      const complement = -(nums[i] + nums[j]);

      if (seen.has(complement)) {
        const triplet = [
          nums[i],
          nums[j],
          complement
        ].sort((a, b) => a - b);

        const key = triplet.join(",");

        if (!uniqueTriplets.has(key)) {
          uniqueTriplets.add(key);
          result.push(triplet);
        }
      }

      seen.add(nums[j]);
    }
  }

  return result;
}

console.log(
  threeSumHashSet([-1, 0, 1, 2, -1, -4])
);

// [
//   [-1, 0, 1],
//   [-1, -1, 2]
// ]
```

**How does the HashSet work?**

Suppose:

```javascript
nums = [-1, 0, 1, 2, -1, -4];
```

Fix `nums[i] = -1`.

| Current value | Required complement | Set contains it?    |
| ------------- | ------------------- | ------------------- |
| 0             | 1                   | No                  |
| 1             | 0                   | Yes → triplet found |
| 2             | -1                  | No                  |
| -1            | -1                  | No                  |

The Set allows us to find a previously visited value in expected O(1) time.

**Complexity:**

- Time: O(n²) expected, assuming average constant-time Set operations.
- Auxiliary space: O(n) for the per-iteration Set, plus O(u) for unique triplets, where `u` is the number of results.

## **Final comparison: 3Sum approaches**

| Approach               | Time complexity | Extra space | Main idea              |
| ---------------------- | --------------- | ----------- | ---------------------- |
| Brute force            | O(n³)           | O(1)\*      | Three loops            |
| Sorting + two pointers | O(n²)           | O(1)\*      | Sort and move pointers |
| HashSet                | O(n²) expected  | O(n + u)    | Complement lookup      |

\*Excludes output storage and sorting implementation details. The two-pointer version may use O(n) if it copies the input.

**Which solution should you choose in an interview?**

- Choose **sorting + two pointers** as the standard optimal solution. It is efficient and handles duplicate triplets elegantly.
- Choose **HashSet** when you want to demonstrate complement lookup and understand the trade-offs of hashing.
- Choose **BigInt** when the input domain exceeds JavaScript's safe integer range.

## **Practice: 5 related senior-level coding challenges**

1. 3Sum Closest – find the closest triplet sum.
2. 4Sum – find unique quadruplets for a target.
3. 3Sum Smaller – count triplets whose sum is smaller than a target.
4. Two Sum II – solve two-sum on a sorted array.
5. Count Unique Triplets – count distinct value triplets without returning them.

These problems build on the same patterns: sorting, two pointers, HashSet, duplicate handling, and complexity analysis.
