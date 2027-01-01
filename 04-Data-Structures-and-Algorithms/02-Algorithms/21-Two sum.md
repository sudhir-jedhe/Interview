# **Array and Hashing – Next Level**

We'll cover these six LeetCode problems using the standard structure: **Problem Statement → Input → Output → Explanation → Approach → JavaScript Code → Dry Run → Complexity → Edge Cases → Interview Follow-ups.**

## **Problem roadmap**

**1. Two Sum — #1**

Easy

Find two indices whose values add up to the target.

Pattern: Hash Map · O(n) time

**2. Container With Most Water — #11**

Medium

Find two lines that hold the maximum amount of water.

Pattern: Two Pointers · O(n) time

**3. Trapping Rain Water — #42**

Hard

Calculate how much rainwater can be trapped between elevation bars.

Pattern: Two Pointers / Prefix Maximum · O(n) time

**4. 4Sum — #18**

Medium

Find all unique quadruplets whose sum equals the target.

Pattern: Sorting + Two Pointers · O(n³) time

**5. Subarray Sum Equals K — #560**

Medium

Count continuous subarrays whose sum equals K.

Pattern: Prefix Sum + Hash Map · O(n) time

**6. Longest Consecutive Sequence — #128**

Medium

Find the length of the longest consecutive sequence in an unsorted array.

Pattern: Hash Set · O(n) expected time

## **Recommended learning order**

| Order | Problem                      | Main concept                 |
| ----- | ---------------------------- | ---------------------------- |
| 1     | Two Sum                      | Hash Map                     |
| 2     | Container With Most Water    | Greedy + Two Pointers        |
| 3     | Trapping Rain Water          | Prefix/Suffix + Two Pointers |
| 4     | 4Sum                         | Sorting + Duplicate Handling |
| 5     | Subarray Sum Equals K        | Prefix Sum Frequency         |
| 6     | Longest Consecutive Sequence | Hash Set                     |

## **Problem 1: Two Sum (#1)**

Easy

Hash Map

### **1. Problem Statement**

Given an array of integers `nums` and an integer `target`, return the indices of the two numbers whose sum equals the target.

- Each input has exactly one valid solution.
- You cannot use the same element twice.
- You can return the answer in any order.

### **2. Input**

```javascript
nums = [2, 7, 11, 15];
target = 9;
```

### **3. Output**

```javascript
[0, 1];
```

### **4. Explanation**

- `nums[0] = 2`
- `nums[1] = 7`
- `2 + 7 = 9`
- Therefore, return indices `[0, 1]`.

### **5. Approach**

**Brute Force:** Check every possible pair.

- Time: O(n²)
- Space: O(1)

**Optimized:** Use a `Map` to store previously visited numbers and their indices.

For every number:

1. Calculate `complement = target - current`.
2. Check whether the complement exists in the Map.
3. If found, return both indices.
4. Otherwise, store the current number and its index.

### **6. JavaScript Implementation**

```javascript
const twoSum = (nums, target) => {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement), i];
    }

    map.set(nums[i], i);
  }

  return [];
};
```

### **7. Dry Run**

Input:

```javascript
nums = [2, 7, 11, 15];
target = 9;
```

| i   | Current | Complement | Map before | Action      |
| --- | ------- | ---------- | ---------- | ----------- |
| 0   | 2       | 7          | `{}`       | Store 2 → 0 |
| 1   | 7       | 2          | `{2: 0}`   | Found 2!    |

Result:

```javascript
[0, 1];
```

### **8. Complexity**

- Time: O(n) expected.
- Space: O(n) for the Map.

### **9. Edge Cases**

```javascript
twoSum([3, 3], 6); // [0, 1]
twoSum([-3, 4, 3, 90], 0); // [0, 2]
twoSum([0, 4, 3, 0], 0); // [0, 3]
```

### **10. Senior Interview Follow-ups**

1. Return all unique pairs instead of the first pair.
2. Return values instead of indices.
3. Handle a sorted array using two pointers.
4. Find pairs with duplicate values.
5. What if the array contains millions of elements?
6. What if the input is streamed and cannot fit in memory?
7. Why should we check `map.has()` rather than use a truthy check on `map.get()`?

**Next problem: Container With Most Water (#11)** — we'll cover brute force, the two-pointer greedy approach, why moving the shorter line works, and a complete dry run.

# **Two Sum (#1) – 7 Interview Follow-up Variations**

We'll explore each variation with its problem statement, input, output, explanation, alternative approaches, JavaScript implementation, and complexity.

## **1. Return all unique pairs instead of the first pair**

Hash Set

### **Problem Statement**

Given an integer array and a target, return all unique value pairs whose sum equals the target.

Each pair should appear only once, even if the input contains duplicate numbers.

### **Input**

```javascript
nums = [2, 7, 11, 15, 2, 7, 3, 6];
target = 9;
```

### **Output**

```javascript
[
  [2, 7],
  [3, 6],
];
```

### **Explanation**

- `2 + 7 = 9`
- `3 + 6 = 9`
- Repeated occurrences of `[2, 7]` should not produce duplicate pairs.

### **Approach 1: Hash Set**

Maintain:

- `seen`: numbers already visited.
- `usedPairs`: unique pairs already added.

For every number, calculate its complement. If that complement exists in `seen`, create a normalized pair and add it only if it hasn't been added before.

### **JavaScript Implementation**

```javascript
function twoSumAllUniquePairs(nums, target) {
  const seen = new Set();
  const usedPairs = new Set();
  const result = [];

  for (const num of nums) {
    const complement = target - num;

    if (seen.has(complement)) {
      const pair = [Math.min(num, complement), Math.max(num, complement)];

      const key = JSON.stringify(pair);

      if (!usedPairs.has(key)) {
        usedPairs.add(key);
        result.push(pair);
      }
    }

    seen.add(num);
  }

  return result;
}

console.log(twoSumAllUniquePairs([2, 7, 11, 15, 2, 7, 3, 6], 9));
```

### **Complexity**

- Time: O(n) expected, excluding output serialization costs.
- Space: O(n).

### **Alternative Approach: Sorting + Two Pointers**

Sort a copy of the input, then move two pointers according to their sum. Skip duplicate values after finding a pair.

- Time: O(n log n).
- Auxiliary space: O(n) for the copied array, plus sorting implementation overhead.

This is often simpler when you need unique value pairs rather than original indices.

## **2. Return values instead of indices**

### **Problem Statement**

Given an array and a target, return the two values whose sum equals the target, rather than their indices.

### **Input**

```javascript
nums = [3, 5, 9, 2];
target = 7;
```

### **Output**

```javascript
[5, 2];
```

### **Explanation**

`5 + 2 = 7`.

### **Approach: Hash Set**

Store previously visited values. When the complement is found, return the two values.

### **JavaScript Implementation**

```javascript
function twoSumValues(nums, target) {
  const seen = new Set();

  for (const num of nums) {
    const complement = target - num;

    if (seen.has(complement)) {
      return [complement, num];
    }

    seen.add(num);
  }

  return [];
}

console.log(twoSumValues([3, 5, 9, 2], 7));
// [5, 2]
```

### **Complexity**

- Time: O(n) expected.
- Space: O(n).

### **Alternative Approach: Brute Force**

```javascript
function twoSumValuesBrute(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [nums[i], nums[j]];
      }
    }
  }

  return [];
}
```

- Time: O(n²).
- Space: O(1).

**Interview point:** Returning values is simpler, but if duplicate values exist, you still need two distinct elements. The Set solution handles this because it checks before inserting the current element.

## **3. Handle a sorted array using two pointers**

Optimal for sorted input

### **Problem Statement**

Given a sorted array and a target, return the indices of two numbers whose sum equals the target.

Assume the array is sorted in ascending order and indices are zero-based.

### **Input**

```javascript
nums = [1, 2, 4, 6, 8, 9];
target = 10;
```

### **Output**

```javascript
[1, 5];
```

### **Explanation**

`nums[1] + nums[5] = 2 + 8 = 10`.

### **Approach: Two Pointers**

Initialize:

- `left = 0`
- `right = nums.length - 1`

Compare the sum:

- If sum equals target: return the indices.
- If sum is smaller: move `left` forward.
- If sum is larger: move `right` backward.

Why does this work?

Because the array is sorted:

- Moving left rightward increases or preserves the candidate value.
- Moving right leftward decreases or preserves the candidate value.

### **JavaScript Implementation**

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

console.log(twoSumSorted([1, 2, 4, 6, 8, 9], 10));
// [1, 5]
```

### **Complexity**

- Time: O(n).
- Space: O(1).

### **Alternative Approach: Hash Map**

Use the standard Two Sum Map solution.

- Time: O(n) expected.
- Space: O(n).

**When to use which?**

| Condition                               | Best approach |
| --------------------------------------- | ------------- |
| Array already sorted                    | Two pointers  |
| Array unsorted                          | Hash Map      |
| Need constant extra space               | Two pointers  |
| Need original indices in unsorted input | Hash Map      |

**Important:** If you sort an unsorted array first, the original indices change. To preserve them, sort `{ value, index }` objects.

## **4. Find pairs with duplicate values**

### **Problem Statement**

Given an array containing duplicate values, find all unique value pairs that sum to the target.

A pair can use two different occurrences of the same number.

### **Input**

```javascript
nums = [3, 3, 3, 3, 4, 4, 5];
target = 6;
```

### **Output**

```javascript
[[3, 3]];
```

### **Explanation**

Although there are four occurrences of `3`, the unique value pair `[3, 3]` is returned only once.

### **Approach: Frequency Map**

A frequency Map tracks how many times each value occurs.

This makes it easy to distinguish between:

- A pair such as `[3, 3]`, which requires at least two occurrences.
- A pair such as `[2, 4]`, which requires at least one occurrence of each.

### **JavaScript Implementation**

```javascript
function twoSumWithDuplicates(nums, target) {
  const frequency = new Map();
  const result = [];
  const added = new Set();

  for (const num of nums) {
    frequency.set(num, (frequency.get(num) || 0) + 1);
  }

  for (const num of frequency.keys()) {
    const complement = target - num;

    if (!frequency.has(complement)) {
      continue;
    }

    // A number must occur at least twice
    // to form a pair with itself.
    if (num === complement && frequency.get(num) < 2) {
      continue;
    }

    const pair = [Math.min(num, complement), Math.max(num, complement)];

    const key = JSON.stringify(pair);

    if (!added.has(key)) {
      added.add(key);
      result.push(pair);
    }
  }

  return result;
}

console.log(twoSumWithDuplicates([3, 3, 3, 3, 4, 4, 5], 6));
// [[3, 3]]
```

### **Complexity**

- Time: O(n) expected.
- Space: O(n).

### **Alternative Approach: Sorting + Two Pointers**

Sort the array, find matching pairs, and skip repeated values after each match.

- Time: O(n log n).
- Space: O(n) if making a copy.

**Senior interview distinction:** There are two different requirements:

1. Unique value pairs: `[3, 3]` appears once.
2. All index pairs: return every valid combination of distinct indices.

For `[3, 3, 3]` and target `6`, all index pairs are:

```javascript
[
  [0, 1],
  [0, 2],
  [1, 2],
];
```

The number of such pairs can be O(n²), so output size matters.

## **5. What if the array contains millions of elements?**

### **Problem Statement**

Find two indices whose values sum to the target in a very large array containing millions of elements.

### **Input**

```javascript
nums = [12, 25, 7, 30, 18, 42, 5];
target = 37;
```

### **Output**

```javascript
[1, 2];
```

### **Explanation**

`25 + 12 = 37`.

For millions of elements, a nested loop is expensive because its runtime grows quadratically.

### **Approach 1: Hash Map**

Use the standard optimized Two Sum algorithm.

```javascript
function twoSumLarge(nums, target) {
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

- Time: O(n) expected.
- Space: O(n).

### **Alternative Approach 1: Sort + Two Pointers**

Create `{ value, index }` records, sort by value, then use two pointers.

```javascript
function twoSumLargeSorted(nums, target) {
  const sorted = nums.map((value, index) => ({
    value,
    index,
  }));

  sorted.sort((a, b) => a.value - b.value);

  let left = 0;
  let right = sorted.length - 1;

  while (left < right) {
    const sum = sorted[left].value + sorted[right].value;

    if (sum === target) {
      return [sorted[left].index, sorted[right].index];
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

- Time: O(n log n).
- Space: O(n).

### **Alternative Approach 2: Memory-Constrained Processing**

If storing a full Map is too expensive:

- Process the input in chunks.
- Store data in an external database or disk-backed index.
- Partition values into buckets based on their complement relationships.
- Use external sorting when necessary.

These approaches trade memory usage for disk I/O and additional processing.

**Senior interview considerations:**

- How much memory is available?
- Are duplicate values common?
- Does the input fit in memory?
- Is the array already sorted?
- Do we need one pair or all pairs?
- Is the input static or continuously changing?

## **6. What if the input is streamed and cannot fit in memory?**

### **Problem Statement**

Numbers arrive one at a time. Find two different elements whose sum equals the target without storing the entire input array.

### **Input**

```javascript
stream = [10, 5, 3, 7, 12];
target = 10;
```

### **Output**

```javascript
[3, 7];
```

### **Explanation**

When `3` arrives, its complement is `7`, which has not arrived yet.

When `7` arrives, its complement `3` is already stored. We can return the pair.

### **Approach: Streaming Hash Set**

Maintain previously seen numbers. Process each new number immediately.

### **JavaScript Implementation**

```javascript
function twoSumStream(stream, target) {
  const seen = new Set();

  for (const num of stream) {
    const complement = target - num;

    if (seen.has(complement)) {
      return [complement, num];
    }

    seen.add(num);
  }

  return [];
}

function* numberStream() {
  yield 10;
  yield 5;
  yield 3;
  yield 7;
  yield 12;
}

console.log(twoSumStream(numberStream(), 10));
// [3, 7]
```

### **Complexity**

- Time: O(n) expected.
- Space: O(n) worst case.

### **Alternative Approach: Bounded Integer Domain**

If the possible numbers belong to a small, known integer range, a frequency array or bitset may use less memory than a general-purpose Set.

For example, if all values are between 0 and 100,000, a typed array can track occurrences efficiently.

### **Important Interview Discussion**

A one-pass streaming algorithm still needs to retain information about previously seen values.

If the stream is unbounded and arbitrary, exact Two Sum cannot generally be solved with constant memory.

Possible alternatives:

- External storage.
- Distributed key-value stores.
- Domain-specific bounded frequency structures.
- Approximate data structures, if false positives or probabilistic answers are acceptable.

## **7. Why use&#x20;**`map.has()`**&#x20;instead of a truthy check on&#x20;**`map.get()`**?**

### **Problem Statement**

Understand why checking whether a Map contains a key is different from checking whether the value returned by `map.get()` is truthy.

### **Input**

```javascript
const map = new Map();

map.set(5, 0);
map.set(10, undefined);
```

### **Output**

```javascript
map.has(5); // true
map.get(5); // 0

map.has(10); // true
map.get(10); // undefined

map.has(20); // false
map.get(20); // undefined
```

### **Explanation**

`Map.get()` returns `undefined` when a key does not exist.

However, a key can also exist with a value of `undefined`.

Likewise, a valid stored index can be `0`, which is falsy in JavaScript.

### **Incorrect Implementation**

```javascript
const map = new Map();

map.set(5, 0);

if (map.get(5)) {
  console.log("Found");
} else {
  console.log("Not found");
}
```

Output:

```plaintext
Not found
```

This is incorrect because index `0` is a valid value.

### **Correct Implementation**

```javascript
const map = new Map();

map.set(5, 0);

if (map.has(5)) {
  console.log("Found:", map.get(5));
}
```

Output:

```plaintext
Found: 0
```

### **Comparison**

| Method                       | Purpose                                             |
| ---------------------------- | --------------------------------------------------- |
| `map.has(key)`               | Checks whether key exists                           |
| `map.get(key)`               | Returns the stored value                            |
| `map.get(key) !== undefined` | Checks for a non-undefined value, not key existence |
| `map.size`                   | Returns number of entries                           |

**Interview takeaway:** Use `map.has()` when checking key existence. Use `map.get()` when retrieving the associated value.

# **Final Interview Revision**

| Variation            | Main technique     | Time          | Space |
| -------------------- | ------------------ | ------------- | ----- |
| All unique pairs     | Hash Set           | O(n) expected | O(n)  |
| Return values        | Hash Set           | O(n) expected | O(n)  |
| Sorted array         | Two Pointers       | O(n)          | O(1)  |
| Duplicate values     | Frequency Map      | O(n) expected | O(n)  |
| Millions of elements | Hash Map           | O(n) expected | O(n)  |
| Stream input         | Streaming Hash Set | O(n) expected | O(n)  |
| Map key existence    | `map.has()`        | O(1) expected | O(1)  |

## **Important senior-level distinctions**

1. **Unique pairs vs index pairs:** They have different output sizes and duplicate-handling requirements.
2. **Sorted vs unsorted:** Sorting enables two pointers but may change original indices.
3. **Streaming vs in-memory:** Streaming avoids storing the entire input, but a Set can still grow with the number of distinct values.
4. **Memory vs runtime:** Hashing usually improves runtime at the cost of additional memory.
5. **JavaScript correctness:** Never use truthiness to determine whether a Map key exists.

Next, we can apply the same seven-part interview approach to **Container With Most Water (#11)**, including its alternative algorithms and the proof behind the two-pointer technique.
