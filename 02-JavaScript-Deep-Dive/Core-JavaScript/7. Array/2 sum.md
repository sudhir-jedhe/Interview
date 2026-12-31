# **Two Sum – JavaScript (Multiple Approaches)**

**Problem:** Given an array of integers `nums` and an integer `target`, return the indices of the two numbers whose sum equals the target.

You must use two different elements, and assume exactly one valid pair exists.

**Example:**

```javascript
Input: nums = [2, 7, 11, 15]
target = 9

Output: [0, 1]
```

Because `nums[0] + nums[1] = 2 + 7 = 9`.

## **1. Approach 1: Brute Force – Nested Loops**

Check every possible pair of elements.

```javascript
function twoSum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }

    return [];
}

console.log(twoSum([2, 7, 11, 15], 9));
// [0, 1]
```

**How it works:**

- First loop selects one number.
- Second loop checks every number after it.
- If their sum matches the target, return both indices.

**Dry run:**

| i   | j   | Values | Sum | Result |
| --- | --- | ------ | --- | ------ |
| 0   | 1   | 2 + 7  | 9   | Found  |

**Complexity:**

- Time: O(n²)
- Space: O(1)

**When to use:** Small arrays or when demonstrating the simplest baseline solution.

## **2. Approach 2: HashMap – Optimized Solution**

Instead of checking every pair, store previously visited numbers and their indices in a Map.

**Logic:**

For every number:

1. Calculate `complement = target - currentNumber`.
2. Check whether the complement exists in the Map.
3. If it exists, return its index and the current index.
4. Otherwise, store the current number and index.

```javascript
function twoSum(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];

        if (map.has(complement)) {
            return [map.get(complement), i];
        }

        map.set(nums[i], i);
    }

    return [];
}

console.log(twoSum([2, 7, 11, 15], 9));
// [0, 1]
```

**Dry run:**

Input: `[2, 7, 11, 15]`, target = `9`

| Iteration | Current | Complement | Map before checking | Action      |
| --------- | ------- | ---------- | ------------------- | ----------- |
| 1         | 2       | 7          | Empty               | Store 2 → 0 |
| 2         | 7       | 2          | 2 → 0               | Found!      |

Output: `[0, 1]`

**Complexity:**

- Time: O(n) average
- Space: O(n)

Recommended interview approach

**Why is this better?**

Map lookup takes O(1) average time, so we avoid the nested-loop comparison.

## **3. Approach 3: Sorting + Two Pointers**

Sort the values and use two pointers to find the target.

**Important:** Sorting changes the original positions, so we store each number's original index.

```javascript
function twoSum(nums, target) {
    const arr = nums.map((value, index) => ({
        value,
        index
    }));

    arr.sort((a, b) => a.value - b.value);

    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        const sum = arr[left].value + arr[right].value;

        if (sum === target) {
            return [arr[left].index, arr[right].index];
        }

        if (sum < target) {
            left++;
        } else {
            right--;
        }
    }

    return [];
}

console.log(twoSum([2, 7, 11, 15], 9));
// [0, 1]
```

**Dry run:**

Sorted values with original indices:

```javascript
[
    { value: 2, index: 0 },
    { value: 7, index: 1 },
    { value: 11, index: 2 },
    { value: 15, index: 3 }
]
```

- Left = 2, Right = 15 → Sum = 17.
- Sum is greater than 9 → move right pointer.
- Left = 2, Right = 11 → Sum = 13.
- Sum is greater than 9 → move right pointer.
- Left = 2, Right = 7 → Sum = 9.
- Return `[0, 1]`.

**Complexity:**

- Time: O(n log n) due to sorting.
- Space: O(n) for the mapped array.

**When to use:** When sorted data or a two-pointer strategy is useful. For the standard Two Sum problem, HashMap is generally faster.

## **4. Approach 4: HashSet – Existence Check**

If you only need to know whether a pair exists, a Set can be used.

```javascript
function hasTwoSum(nums, target) {
    const seen = new Set();

    for (const num of nums) {
        const complement = target - num;

        if (seen.has(complement)) {
            return true;
        }

        seen.add(num);
    }

    return false;
}

console.log(hasTwoSum([2, 7, 11, 15], 9));
// true
```

**Complexity:**

- Time: O(n) average.
- Space: O(n).

**Limitation:** This returns a boolean, not the original indices. Use a Map when indices are required.

## **5. Approach Comparison**

| Approach               | Time         | Extra Space | Returns indices? |
| ---------------------- | ------------ | ----------- | ---------------- |
| Brute Force            | O(n²)        | O(1)        | Yes              |
| HashMap                | O(n) average | O(n)        | Yes              |
| Sorting + Two Pointers | O(n log n)   | O(n)        | Yes              |
| HashSet                | O(n) average | O(n)        | No               |

## **6. Important Interview Edge Cases**

```javascript
// 1. Negative numbers
twoSum([-3, 4, 3, 90], 0);
// [0, 2]

// 2. Duplicate values
twoSum([3, 3], 6);
// [0, 1]

// 3. Zero values
twoSum([0, 4, 3, 0], 0);
// [0, 3]

// 4. Negative target
twoSum([-5, -2, 1, 4], -7);
// [0, 1]

// 5. No valid pair
twoSum([1, 2, 3], 10);
// []
```

## **7. Senior-Level Interview Follow-up Questions**

1. Why is HashMap better than nested loops for Two Sum?
2. Why do we check the complement before inserting the current number?
3. How do you handle duplicate numbers?
4. How would you return all unique pairs instead of the first pair?
5. How would you solve Two Sum when the input array is already sorted?
6. How would you return all index combinations when duplicate values exist?
7. How would you solve Two Sum for a continuously incoming stream of numbers?
8. What if the array contains very large integers?
9. How would you solve Two Sum without using Map or Set?
10. How would you extend Two Sum to Three Sum and Four Sum?

**Interview recommendation:** Explain the brute-force approach first, then optimize it using HashMap. This demonstrates that you understand both the straightforward solution and the time-complexity improvement.

# **Two Sum – 10 Advanced Interview Follow-up Questions and Answers**

These questions go beyond the basic HashMap solution. They cover optimization, duplicate handling, sorted arrays, streaming data, and extensions to Three Sum and Four Sum.

## **1. Why is HashMap better than nested loops for Two Sum?**

**Answer:** HashMap reduces the time complexity from O(n²) to O(n) average by allowing us to find the complement without scanning the remaining elements.

**Nested loops – O(n²):**

```javascript
function twoSumBruteForce(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }

    return [];
}
```

**HashMap – O(n) average:**

```javascript
function twoSumHashMap(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];

        if (map.has(complement)) {
            return [map.get(complement), i];
        }

        map.set(nums[i], i);
    }

    return [];
}
```

**Comparison:**

| Operation                 | Nested loops   | HashMap        |
| ------------------------- | -------------- | -------------- |
| Search for pair           | O(n²)          | O(n) average   |
| Extra space               | O(1)           | O(n)           |
| Suitable for large arrays | Less efficient | More efficient |

**Interview point:** HashMap trades additional memory for faster lookup. Its lookup and insertion operations are O(1) on average, not guaranteed O(1) in every implementation scenario.

## **2. Why do we check the complement before inserting the current number?**

**Answer:** We check first to ensure that the same array element cannot be used twice.

Consider:

```javascript
const nums = [3];
const target = 6;
```

If we insert `3` first, then search for its complement `3`, the Map would find the current element itself.

That would incorrectly use the same index twice.

Correct implementation:

```javascript
function twoSum(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];

        if (map.has(complement)) {
            return [map.get(complement), i];
        }

        map.set(nums[i], i);
    }

    return [];
}
```

**Dry run:**

Input: `[3, 3]`, target = `6`.

| Step | Current | Complement | Map   | Result        |
| ---- | ------- | ---------- | ----- | ------------- |
| 1    | 3       | 3          | Empty | Insert 3 → 0  |
| 2    | 3       | 3          | 3 → 0 | Return [0, 1] |

**Interview point:** Checking before inserting guarantees that the matching element comes from an earlier iteration.

## **3. How do you handle duplicate numbers?**

**Answer:** HashMap supports duplicate values, but the stored index determines which occurrence is returned.

Example:

```javascript
const nums = [3, 3];
const target = 6;
```

Output:

```javascript
[0, 1]
```

The basic solution works without special duplicate handling.

```javascript
function twoSum(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];

        if (map.has(complement)) {
            return [map.get(complement), i];
        }

        map.set(nums[i], i);
    }

    return [];
}
```

**What if a number appears multiple times?**

Consider:

```javascript
nums = [2, 2, 2, 7];
target = 9;
```

The first matching pair is `[0, 3]`.

If you want the most recent index for each value, you can keep updating the Map:

```javascript
map.set(nums[i], i);
```

If you want every possible index combination, a single stored index is insufficient. See question 6.

## **4. How would you return all unique pairs instead of the first pair?**

**Answer:** Use sorting and two pointers. Skip repeated values after finding a valid pair.

```javascript
function twoSumAllUniquePairs(nums, target) {
    const arr = [...nums].sort((a, b) => a - b);

    const result = [];
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        const sum = arr[left] + arr[right];

        if (sum === target) {
            result.push([arr[left], arr[right]]);

            const leftValue = arr[left];
            const rightValue = arr[right];

            while (left < right && arr[left] === leftValue) {
                left++;
            }

            while (left < right && arr[right] === rightValue) {
                right--;
            }
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }

    return result;
}

console.log(twoSumAllUniquePairs([1, 5, 3, 3, 7, 5, 2], 8));

// [[1, 7], [3, 5]]
```

**Dry run:**

Sorted array:

```javascript
[1, 2, 3, 3, 5, 5, 7]
```

- 1 + 7 = 8 → record `[1, 7]`.
- 2 + 5 = 7 → move left.
- 3 + 5 = 8 → record `[3, 5]`.
- Skip duplicate 3 and 5.

Complexity

- Time: O(n log n) including sorting.
- Space: O(n) for the copied array, excluding output.

**Important:** This returns unique value pairs, not all index combinations.

## **5. How would you solve Two Sum when the input array is already sorted?**

**Answer:** Use the two-pointer approach. Since the array is already sorted, we don't need a HashMap or sorting.

- If the sum is smaller than the target, move `left` forward.
- If the sum is greater than the target, move `right` backward.
- If the sum matches, return the indices.

```javascript
function twoSumSorted(nums, target) {
    let left = 0;
    let right = nums.length - 1;

    while (left < right) {
        const sum = nums[left] + nums[right];

        if (sum === target) {
            return [left, right];
        }

        if (sum < target) {
            left++;
        } else {
            right--;
        }
    }

    return [];
}

console.log(twoSumSorted([1, 2, 4, 7, 11, 15], 15));
// [2, 4]
```

**Dry run:**

| Left value | Right value | Sum | Action     |
| ---------- | ----------- | --- | ---------- |
| 1          | 15          | 16  | Move right |
| 1          | 11          | 12  | Move left  |
| 2          | 11          | 13  | Move left  |
| 4          | 11          | 15  | Found      |

Complexity

- Time: O(n)
- Extra space: O(1)

**Important interview distinction:**

- Standard Two Sum asks for original indices in an unsorted array: HashMap is usually preferred.
- Sorted Two Sum can use two pointers directly.
- If the sorted array must return 1-based indices, return `[left + 1, right + 1]`.

## **6. How would you return all index combinations when duplicate values exist?**

**Answer:** Store every index for each value, then find matching complements and generate valid index pairs.

Example:

```javascript
nums = [2, 2, 3, 3];
target = 5;
```

Expected output:

```javascript
[
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 3]
]
```

**Approach: HashMap of arrays**

```javascript
function twoSumAllIndices(nums, target) {
    const indicesByValue = new Map();
    const result = [];

    // Store every index for each number.
    for (let i = 0; i < nums.length; i++) {
        if (!indicesByValue.has(nums[i])) {
            indicesByValue.set(nums[i], []);
        }

        indicesByValue.get(nums[i]).push(i);
    }

    // Generate matching index combinations.
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        const matchingIndices = indicesByValue.get(complement) || [];

        for (const j of matchingIndices) {
            if (j > i) {
                result.push([i, j]);
            }
        }
    }

    return result;
}

console.log(twoSumAllIndices([2, 2, 3, 3], 5));
```

Output:

```javascript
[
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 3]
]
```

**How does it work?**

1. Build a Map where each number points to all its original indices.
2. For each index, calculate its complement.
3. Find all indices containing that complement.
4. Keep only `j > i` to avoid duplicate pairs and using the same element twice.

**Complexity:**

- Time: O(n + k), where k is the number of returned pairs.
- Space: O(n + k), including the result.

Here is another way to understand the number of pairs. If a value occurs `a` times and its complement occurs `b` times, they produce `a × b` pairs. If both values are the same and occur `a` times, they produce `a choose 2` pairs.

Draw 2 of 2Available12Group43

\\(\binom{4}{2}=\frac{4!}{2!(4-2)!}=6\\)

After all 2 draws finish, their numerical order shows one combination; changing draw order does not create a new one.

Options

Draws

Give feedback

**Senior-level point:** Returning every index combination can require O(n²) output in the worst case. No algorithm can produce that output in less than O(k) time, where k is the number of returned pairs.

## **7. How would you solve Two Sum for a continuously incoming stream of numbers?**

**Scenario:** Numbers arrive one at a time. You need to determine whether the newly received number completes a pair with an earlier number.

**Answer:** Maintain a HashSet of previously seen numbers.

```javascript
class TwoSumStream {
    constructor(target) {
        this.target = target;
        this.seen = new Set();
    }

    add(num) {
        const complement = this.target - num;

        if (this.seen.has(complement)) {
            return true;
        }

        this.seen.add(num);
        return false;
    }
}

const stream = new TwoSumStream(10);

console.log(stream.add(3)); // false
console.log(stream.add(4)); // false
console.log(stream.add(6)); // true: 4 + 6 = 10
```

**How it works:**

## **Incoming number stream**

**3**

Seen

**4**

Seen

**6**

Match!

- Target = 10
- When 6 arrives, its complement is 4.
- 4 is already in the Set, so a pair exists.

**Complexity:**

- Time: O(1) average per incoming number.
- Space: O(n) in the worst case.

**Alternative:** Use a Map from value to index if you also need the original positions.

**Real-world consideration:** For a very large or unbounded stream, define a retention policy. For example, keep only the most recent N numbers if older values should no longer participate in matching.

## **8. What if the array contains very large integers?**

**Answer:** JavaScript's `Number` type cannot precisely represent every integer beyond `Number.MAX_SAFE_INTEGER`.

```javascript
console.log(Number.MAX_SAFE_INTEGER);
// 9007199254740991
```

For larger exact integer values, use `BigInt`.

```javascript
function twoSumBigInt(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];

        if (map.has(complement)) {
            return [map.get(complement), i];
        }

        map.set(nums[i], i);
    }

    return [];
}

const nums = [
    9007199254740993n,
    7n,
    10n
];

const target = 9007199254741000n;

console.log(twoSumBigInt(nums, target));
// [0, 1]
```

**Important rules:**

- Use `n` suffix for BigInt literals, such as `10n`.
- Do not mix BigInt and Number in arithmetic.
- Convert large integer strings directly using `BigInt(string)`.
- Do not first convert an unsafe integer string into Number; precision may already be lost.

**Complexity:** O(n) average Map operations, with additional cost for arithmetic and comparisons depending on integer size.

## **9. How would you solve Two Sum without using Map or Set?**

There are two alternatives.

### **Approach A: Brute Force**

Use nested loops to check every pair.

```javascript
function twoSumWithoutMap(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }

    return [];
}
```

- Time: O(n²)
- Space: O(1)

### **Approach B: Sorting + Two Pointers**

Store original indices, sort by value, and apply two pointers.

```javascript
function twoSumWithoutMap(nums, target) {
    const sorted = nums.map((value, index) => ({
        value,
        index
    }));

    sorted.sort((a, b) => a.value - b.value);

    let left = 0;
    let right = sorted.length - 1;

    while (left < right) {
        const sum = sorted[left].value + sorted[right].value;

        if (sum === target) {
            return [
                sorted[left].index,
                sorted[right].index
            ];
        }

        if (sum < target) {
            left++;
        } else {
            right--;
        }
    }

    return [];
}
```

- Time: O(n log n)
- Space: O(n)

**Interview point:** If both Map and Set are prohibited, sorting with two pointers is generally the better approach for large arrays.

## **10. How would you extend Two Sum to Three Sum and Four Sum?**

This is a very common progression in coding interviews.

### **A. Three Sum**

**Problem:** Find all unique triplets whose sum equals zero.

Example:

```javascript
nums = [-1, 0, 1, 2, -1, -4];
target = 0;
```

Expected output:

```javascript
[
    [-1, -1, 2],
    [-1, 0, 1]
]
```

**Approach: Sorting + Two Pointers**

```javascript
function threeSum(nums, target = 0) {
    const arr = [...nums].sort((a, b) => a - b);
    const result = [];

    for (let i = 0; i < arr.length - 2; i++) {

        // Skip duplicate first elements.
        if (i > 0 && arr[i] === arr[i - 1]) {
            continue;
        }

        let left = i + 1;
        let right = arr.length - 1;

        while (left < right) {
            const sum = arr[i] + arr[left] + arr[right];

            if (sum === target) {
                result.push([
                    arr[i],
                    arr[left],
                    arr[right]
                ]);

                left++;
                right--;

                // Skip duplicate values.
                while (left < right &&
                       arr[left] === arr[left - 1]) {
                    left++;
                }

                while (left < right &&
                       arr[right] === arr[right + 1]) {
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

console.log(threeSum([-1, 0, 1, 2, -1, -4]));
```

**Complexity:**

- Time: O(n²)
- Space: O(n) for the copied array, excluding output (sorting implementation may also use extra space).

### **B. Four Sum**

**Problem:** Find all unique quadruplets whose sum equals the target.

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

**Approach: Two Fixed Pointers + Two Moving Pointers**

```javascript
function fourSum(nums, target) {
    const arr = [...nums].sort((a, b) => a - b);
    const result = [];
    const n = arr.length;

    for (let i = 0; i < n - 3; i++) {

        if (i > 0 && arr[i] === arr[i - 1]) {
            continue;
        }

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

                    while (left < right &&
                           arr[left] === arr[left - 1]) {
                        left++;
                    }

                    while (left < right &&
                           arr[right] === arr[right + 1]) {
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

- Time: O(n³)
- Space: O(n) for the copied array, excluding output and sorting workspace.

### **Three Sum vs Four Sum vs Two Sum**

| Problem        | Technique              | Time complexity |
| -------------- | ---------------------- | --------------- |
| Two Sum        | HashMap                | O(n) average    |
| Two Sum sorted | Two Pointers           | O(n)            |
| Three Sum      | Sorting + Two Pointers | O(n²)           |
| Four Sum       | Sorting + Two Pointers | O(n³)           |

## **Final senior-level interview summary**

The most important thing is to understand how the approaches evolve:

**Two Sum**

HashMap

Find a complement in one traversal.

**Three Sum**

One fixed + two pointers

Sort, fix one element, and solve the remaining Two Sum.

**Four Sum**

Two fixed + two pointers

Sort, fix two elements, and solve the remaining Two Sum.

**Key interview takeaway:** Start with brute force, explain why it is inefficient, introduce the optimized approach, and discuss duplicate handling, edge cases, and space-time trade-offs. This demonstrates problem-solving ability rather than simply memorizing code.
