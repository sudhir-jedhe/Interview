# **Print All Unique 2-Digit Combinations of Given Numbers**

Your implementation is correct. It generates all unique pairs from the input array without repeating the same number or reversing pair order.

Let's understand it step by step.

## **1. Problem Statement**

Given an array of numbers:

- Remove duplicate numbers.
- Generate all possible pairs of two different numbers.
- Do not generate duplicate combinations.
- Print each pair only once.

**Input 1:**

```javascript
[1, 2, 3];
```

**Output 1:**

```plaintext
1 2
1 3
2 3
```

**Input 2:**

```javascript
[1, 2, 3, 4, 5];
```

**Output 2:**

```plaintext
1 2
1 3
1 4
1 5
2 3
2 4
2 5
3 4
3 5
4 5
```

## **2. Explanation of your code**

```javascript
function combinations(arr) {
  // Remove duplicate numbers
  let set = new Set(arr);

  // Convert Set back to array
  arr = [...set];

  // Generate combinations
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      console.log(arr[i], arr[j]);
    }
  }
}
```

### **Step 1: Remove duplicates**

```javascript
let set = new Set(arr);
arr = [...set];
```

Example:

```javascript
[1, 2, 2, 3, 3];
```

After using `Set`:

```javascript
[1, 2, 3];
```

`Set` preserves insertion order and removes duplicate primitive values.

### **Step 2: Outer loop**

```javascript
for (let i = 0; i < arr.length - 1; i++)
```

Selects the first number of the pair.

### **Step 3: Inner loop**

```javascript
for (let j = i + 1; j < arr.length; j++)
```

Selects the second number.

Starting at `i + 1` ensures:

- A number is never paired with itself.
- Previously generated pairs are not repeated in reverse order.

### **Step 4: Print the combination**

```javascript
console.log(arr[i], arr[j]);
```

For `[1, 2, 3]`:

| i   | j   | Combination |
| --- | --- | ----------- |
| 0   | 1   | 1, 2        |
| 0   | 2   | 1, 3        |
| 1   | 2   | 2, 3        |

Draw 1 of 2Available1235Group4

\\(\binom{5}{2}=\frac{5!}{2!(5-2)!}=10\\)

After all 2 draws finish, their numerical order shows one combination; changing draw order does not create a new one.

Options

Draws

Give feedback

The total number of unique pairs from `n` distinct numbers is:

\\[ C(n,2)=\frac{n(n-1)}{2} \\]

For 5 numbers:

\\[ C(5,2)=\frac{5\times4}{2}=10 \\]

## **3. Improved implementation: Return combinations instead of printing**

Returning results makes the function reusable and easier to test.

```javascript
function combinations(arr) {
  const unique = [...new Set(arr)];
  const result = [];

  for (let i = 0; i < unique.length - 1; i++) {
    for (let j = i + 1; j < unique.length; j++) {
      result.push([unique[i], unique[j]]);
    }
  }

  return result;
}

console.log(combinations([1, 2, 3]));
```

Output:

```javascript
[
  [1, 2],
  [1, 3],
  [2, 3],
];
```

## **4. Alternative: Sort numbers before generating combinations**

Your original implementation preserves insertion order. If the requirement is to always print pairs in ascending numerical order, sort the unique numbers first.

```javascript
function combinations(arr) {
  const unique = [...new Set(arr)].sort((a, b) => a - b);

  for (let i = 0; i < unique.length - 1; i++) {
    for (let j = i + 1; j < unique.length; j++) {
      console.log(unique[i], unique[j]);
    }
  }
}

combinations([3, 1, 2, 1]);
```

Output:

```plaintext
1 2
1 3
2 3
```

Use this approach when pair ordering must be canonical.

## **5. Alternative: Generate combinations using recursion**

Recursion is useful when you want to generalize the problem to combinations of K elements.

```javascript
function combinations(arr, k = 2) {
  const unique = [...new Set(arr)];
  const result = [];

  function backtrack(start, current) {
    if (current.length === k) {
      result.push([...current]);
      return;
    }

    for (let i = start; i < unique.length; i++) {
      current.push(unique[i]);

      backtrack(i + 1, current);

      current.pop();
    }
  }

  backtrack(0, []);

  return result;
}

console.log(combinations([1, 2, 3, 4], 2));
```

Output:

```javascript
[
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 3],
  [2, 4],
  [3, 4],
];
```

The important part is:

```javascript
backtrack(i + 1, current);
```

Starting from `i + 1` prevents reusing earlier elements.

## **6. Complexity Analysis**

Let `n` be the original array length and `u` be the number of unique elements.

| Operation            | Complexity    |
| -------------------- | ------------- |
| Create Set           | O(n) expected |
| Convert Set to array | O(u)          |
| Generate pairs       | O(u²)         |
| Total time           | O(n + u²)     |
| Output space         | O(u²)         |
| Auxiliary space      | O(u)          |

The number of generated pairs is:

\\[ \frac{u(u-1)}{2} \\]

## **7. Important Edge Cases**

| Input          | Expected combinations      |
| -------------- | -------------------------- |
| `[]`           | `[]`                       |
| `[1]`          | `[]`                       |
| `[1, 1, 1]`    | `[]`                       |
| `[1, 2]`       | `[[1, 2]]`                 |
| `[1, 2, 2, 3]` | `[[1, 2], [1, 3], [2, 3]]` |

**Important:** `Set` removes duplicate primitive numbers, but objects are compared by reference, not by their contents.

## **8. Senior JavaScript Interview Follow-up Questions**

1. Generate all unique combinations of three numbers.
2. Generate combinations of K elements from an array.
3. Generate all permutations instead of combinations.
4. Find all pairs whose sum equals a target.
5. Find pairs whose difference equals a target.
6. Generate combinations without using nested loops.
7. Generate combinations lazily using a generator.
8. Handle duplicate values while preserving their frequencies.
9. Find the total number of combinations without generating them.
10. Generate combinations from a very large array efficiently.

**Key interview distinction:**

- Combinations: `[1, 2]` and `[2, 1]` are the same.
- Permutations: `[1, 2]` and `[2, 1]` are different.

Your original nested-loop approach is the best simple solution for generating all unique pairs.&#x20;

# **10 Advanced JavaScript Combination and Permutation Problems**

These problems build on your original unique-pairs implementation.

We'll use these conventions:

- **Combination:** Order does not matter. `[1, 2]` and `[2, 1]` are the same.
- **Permutation:** Order matters. `[1, 2]` and `[2, 1]` are different.
- Unless stated otherwise, combinations select elements without replacement.
- Duplicate primitive values are removed when the problem asks for unique combinations.

## **1. Generate all unique combinations of three numbers**

### **Problem Statement**

Given an array, generate every unique combination containing exactly three distinct numbers.

**Input:**

```javascript
const arr = [1, 2, 3, 4, 5];
```

**Output:**

```javascript
[
  [1, 2, 3],
  [1, 2, 4],
  [1, 2, 5],
  [1, 3, 4],
  [1, 3, 5],
  [1, 4, 5],
  [2, 3, 4],
  [2, 3, 5],
  [2, 4, 5],
  [3, 4, 5],
];
```

### **Solution: Three nested loops**

```javascript
function combinationsOfThree(arr) {
  const unique = [...new Set(arr)];
  const result = [];

  for (let i = 0; i < unique.length - 2; i++) {
    for (let j = i + 1; j < unique.length - 1; j++) {
      for (let k = j + 1; k < unique.length; k++) {
        result.push([unique[i], unique[j], unique[k]]);
      }
    }
  }

  return result;
}

console.log(combinationsOfThree([1, 2, 3, 4, 5]));
```

### **Explanation**

The loops use increasing indexes:

```javascript
i < j < k;
```

This guarantees:

- No element is selected twice.
- No combination is repeated in a different order.
- Every possible three-element combination is generated.

Draw 1 of 3Available2345Group1

\\(\binom{5}{3}=\frac{5!}{3!(5-3)!}=10\\)

After all 3 draws finish, their numerical order shows one combination; changing draw order does not create a new one.

Options

Draws

Give feedback

**Complexity:**

- Time: O(n³) including the output generation, plus O(n) expected for deduplication.
- Output space: O(n³).
- Auxiliary space excluding output: O(n).

More precisely, the number of combinations is \\(\binom{u}{3}\\), where `u` is the number of unique elements.

## **2. Generate combinations of K elements from an array**

### **Problem Statement**

Generate all combinations containing exactly `k` elements.

**Input:**

```javascript
const arr = [1, 2, 3, 4];
const k = 2;
```

**Output:**

```javascript
[
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 3],
  [2, 4],
  [3, 4],
];
```

### **Solution: Backtracking**

```javascript
function combinations(arr, k) {
  const unique = [...new Set(arr)];
  const result = [];
  const current = [];

  function backtrack(start) {
    if (current.length === k) {
      result.push([...current]);
      return;
    }

    for (let i = start; i < unique.length; i++) {
      current.push(unique[i]);

      backtrack(i + 1);

      current.pop();
    }
  }

  if (!Number.isInteger(k) || k < 0 || k > unique.length) {
    return [];
  }

  if (k === 0) return [[]];

  backtrack(0);

  return result;
}

console.log(combinations([1, 2, 3, 4], 2));
```

### **How backtracking works**

Suppose:

```javascript
arr = [1, 2, 3];
k = 2;
```

**Combination decision tree**

Start

**1**

**2**

**3**

Choose the first element

[1, 2]

[1, 3]

[2, 3]

Each pair is generated once.

The important operations are:

```javascript
current.push(unique[i]);
backtrack(i + 1);
current.pop();
```

- `push()` selects an element.
- Recursive call explores the next choices.
- `pop()` removes the selected element when backtracking.

**Complexity:**

- Time: O(k × C(u,k)) for generating and copying the combinations.
- Output space: O(k × C(u,k)).
- Recursion space: O(k).

Here, \\(C(u,k)\\) is the number of combinations.

**Edge cases:**

| Input           | Output          |
| --------------- | --------------- |
| `([1,2,3], 0)`  | `[[]]`          |
| `([1,2,3], 1)`  | `[[1],[2],[3]]` |
| `([1,2,3], 3)`  | `[[1,2,3]]`     |
| `([1,2,3], 4)`  | `[]`            |
| `([1,2,3], -1)` | `[]`            |

## **3. Generate all permutations instead of combinations**

### **Problem Statement**

Generate all possible arrangements of the given numbers.

Unlike combinations, order matters.

**Input:**

```javascript
const arr = [1, 2, 3];
```

**Output:**

```javascript
[
  [1, 2, 3],
  [1, 3, 2],
  [2, 1, 3],
  [2, 3, 1],
  [3, 1, 2],
  [3, 2, 1],
];
```

### **Solution: Backtracking with used array**

```javascript
function permutations(arr) {
  const result = [];
  const current = [];
  const used = new Array(arr.length).fill(false);

  function backtrack() {
    if (current.length === arr.length) {
      result.push([...current]);
      return;
    }

    for (let i = 0; i < arr.length; i++) {
      if (used[i]) continue;

      used[i] = true;
      current.push(arr[i]);

      backtrack();

      current.pop();
      used[i] = false;
    }
  }

  backtrack();

  return result;
}

console.log(permutations([1, 2, 3]));
```

### **Explanation**

For `[1, 2, 3]`:

1. Select `1`.
2. Select `2`.
3. Select `3`.
4. Store `[1, 2, 3]`.
5. Backtrack and generate `[1, 3, 2]`.
6. Continue with `2` and `3` as starting elements.

Draw 3 of 3Available1Arrangement243

\\({}^{4}P_3=\frac{4!}{(4-3)!}=24\\)

This run constructs the arrangement 2, 4, and 3. Drawing the same tokens in another order gives a different permutation.

Options

Draws

Give feedback

**Complexity:**

- Time: O(n × n!).
- Output space: O(n × n!).
- Auxiliary space: O(n) for recursion and `used`.

### **Alternative: In-place swapping**

```javascript
function permutations(arr) {
  const result = [];

  function backtrack(start) {
    if (start === arr.length) {
      result.push([...arr]);
      return;
    }

    for (let i = start; i < arr.length; i++) {
      [arr[start], arr[i]] = [arr[i], arr[start]];

      backtrack(start + 1);

      [arr[start], arr[i]] = [arr[i], arr[start]];
    }
  }

  backtrack(0);

  return result;
}
```

This approach modifies the input temporarily, then restores it through swapping.

## **4. Find all pairs whose sum equals a target**

### **Problem Statement**

Find all unique pairs whose sum equals the target.

**Input:**

```javascript
const arr = [1, 2, 3, 4, 5, 6, 2];
const target = 7;
```

**Output:**

```javascript
[
  [1, 6],
  [2, 5],
  [3, 4],
];
```

Here, we want unique value pairs, not every pair of indexes.

### **Solution: Set**

```javascript
function findPairs(arr, target) {
  const seen = new Set();
  const pairs = [];
  const added = new Set();

  for (const num of arr) {
    const complement = target - num;

    if (seen.has(complement)) {
      const a = Math.min(num, complement);
      const b = Math.max(num, complement);
      const key = `${a},${b}`;

      if (!added.has(key)) {
        pairs.push([a, b]);
        added.add(key);
      }
    }

    seen.add(num);
  }

  return pairs;
}

console.log(findPairs([1, 2, 3, 4, 5, 6, 2], 7));
```

### **Explanation**

For every number:

1. Calculate its complement: `target - num`.
2. Check whether the complement has already appeared.
3. If it has, a valid pair exists.
4. Store the pair only once.

**Complexity:**

- Expected time: O(n).
- Space: O(n).

### **Alternative: Sorting + two pointers**

```javascript
function findPairs(arr, target) {
  const nums = [...new Set(arr)].sort((a, b) => a - b);

  const result = [];
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const sum = nums[left] + nums[right];

    if (sum === target) {
      result.push([nums[left], nums[right]]);
      left++;
      right--;
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return result;
}
```

- Time: O(n log n).
- Space: O(n).

**Interview follow-up:** If the question asks for pairs of indexes rather than unique value pairs, don't deduplicate the input. The implementation and expected output will be different.

## **5. Find pairs whose difference equals a target**

### **Problem Statement**

Find all unique pairs where the larger number minus the smaller number equals the target.

**Input:**

```javascript
const arr = [1, 3, 4, 6, 8, 9];
const target = 3;
```

**Output:**

```javascript
[
  [1, 4],
  [3, 6],
  [6, 9],
];
```

### **Solution: Set**

```javascript
function findDifferencePairs(arr, target) {
  if (target < 0) return [];

  const values = new Set(arr);
  const result = [];

  for (const num of values) {
    if (values.has(num + target)) {
      result.push([num, num + target]);
    }
  }

  return result;
}

console.log(findDifferencePairs([1, 3, 4, 6, 8, 9], 3));
```

### **Explanation**

We use:

\\[ larger-smaller=target \\]

Rearranging:

\\[ larger=smaller+target \\]

For every number, check whether `num + target` exists in the Set.

**Complexity:**

- Expected time: O(n).
- Space: O(n).

**Important edge case:**

When `target === 0`, each distinct number forms a pair with itself:

```javascript
findDifferencePairs([1, 1, 2, 3], 0);
```

Output:

```javascript
[
  [1, 1],
  [2, 2],
  [3, 3],
];
```

This represents value pairs, not two distinct array positions. If the requirement is to select two different occurrences, frequency counting is necessary.

## **6. Generate combinations without using nested loops**

### **Problem Statement**

Generate all combinations of K elements without writing nested `for` loops.

We can use recursion and backtracking.

**Input:**

```javascript
const arr = [1, 2, 3, 4];
const k = 2;
```

**Output:**

```javascript
[
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 3],
  [2, 4],
  [3, 4],
];
```

### **Solution: Recursive backtracking**

```javascript
function combinations(arr, k) {
  const result = [];
  const current = [];

  function generate(start) {
    if (current.length === k) {
      result.push([...current]);
      return;
    }

    if (arr.length - start < k - current.length) {
      return;
    }

    for (let i = start; i < arr.length; i++) {
      current.push(arr[i]);

      generate(i + 1);

      current.pop();
    }
  }

  if (!Number.isInteger(k) || k < 0 || k > arr.length) {
    return [];
  }

  if (k === 0) return [[]];

  generate(0);

  return result;
}

console.log(combinations([1, 2, 3, 4], 2));
```

This uses one loop inside a recursive function, rather than writing a separate nested loop for each combination size.

### **Can we avoid&#x20;**`for`**&#x20;loops entirely?**

Yes. Use a choose-or-skip recursive strategy:

```javascript
function combinations(arr, k) {
  const result = [];
  const current = [];

  function generate(index) {
    if (current.length === k) {
      result.push([...current]);
      return;
    }

    if (index === arr.length) return;

    if (current.length + arr.length - index < k) {
      return;
    }

    // Choose current element
    current.push(arr[index]);
    generate(index + 1);

    // Skip current element
    current.pop();
    generate(index + 1);
  }

  if (!Number.isInteger(k) || k < 0 || k > arr.length) {
    return [];
  }

  if (k === 0) return [[]];

  generate(0);

  return result;
}
```

**Complexity:**

- Time: O(k × C(n,k)) for the generated output, with additional recursive search work.
- Output space: O(k × C(n,k)).
- Recursion space: O(n).

The choose-or-skip approach explores a binary decision at each index, but pruning avoids branches that cannot produce a combination of the required size.

## **7. Generate combinations lazily using a generator**

### **Problem Statement**

Generate combinations one at a time instead of storing all combinations in memory.

This is useful when:

- There are many possible combinations.
- You only need the first few results.
- You want to process each combination immediately.
- You want to stop generation early.

### **Solution: Generator function**

```javascript
function* combinations(arr, k) {
  const current = [];

  function* generate(start) {
    if (current.length === k) {
      yield [...current];
      return;
    }

    for (let i = start; i < arr.length; i++) {
      current.push(arr[i]);

      yield* generate(i + 1);

      current.pop();
    }
  }

  if (!Number.isInteger(k) || k < 0 || k > arr.length) {
    return;
  }

  if (k === 0) {
    yield [];
    return;
  }

  yield* generate(0);
}
```

### **Usage**

```javascript
const generator = combinations([1, 2, 3, 4], 2);

console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
```

Output:

```javascript
{ value: [1, 2], done: false }
{ value: [1, 3], done: false }
{ value: [1, 4], done: false }
```

To process all combinations:

```javascript
for (const combination of combinations([1, 2, 3, 4], 2)) {
  console.log(combination);
}
```

To stop after the first two:

```javascript
let count = 0;

for (const combination of combinations([1, 2, 3, 4], 2)) {
  console.log(combination);

  if (++count === 2) break;
}
```

### **Why use&#x20;**`yield`**&#x20;instead of&#x20;**`return`**?**

- `return` finishes the generator.
- `yield` pauses execution and returns one result.
- The next `.next()` resumes execution from where it paused.

**Complexity:**

- Total time to generate everything: O(k × C(n,k)).
- Auxiliary space per generation path: O(k), excluding the input.
- All combinations are not stored in memory.

The generator still takes time proportional to the number of combinations actually requested.

## **8. Handle duplicate values while preserving their frequencies**

### **Problem Statement**

Generate unique combinations of values without using more occurrences of a value than are present in the original array.

This is different from simply removing duplicates with `Set`.

**Input:**

```javascript
const arr = [1, 1, 2, 2, 3];
const k = 2;
```

**Output:**

```javascript
[
  [1, 1],
  [1, 2],
  [1, 3],
  [2, 2],
  [2, 3],
];
```

Notice:

- `[1, 1]` is allowed because the input contains two `1`s.
- `[2, 2]` is allowed because the input contains two `2`s.
- `[1, 1, 1]` would not be allowed because only two `1`s exist.

### **Solution: Frequency map + backtracking**

```javascript
function combinationsWithDuplicates(arr, k) {
  const frequency = new Map();

  for (const num of arr) {
    frequency.set(num, (frequency.get(num) ?? 0) + 1);
  }

  const unique = [...frequency.keys()];
  const result = [];
  const current = [];

  function backtrack(index) {
    if (current.length === k) {
      result.push([...current]);
      return;
    }

    if (index === unique.length) return;

    const value = unique[index];
    const count = frequency.get(value);

    const maxTake = Math.min(count, k - current.length);

    for (let take = 0; take <= maxTake; take++) {
      for (let j = 0; j < take; j++) {
        current.push(value);
      }

      backtrack(index + 1);

      for (let j = 0; j < take; j++) {
        current.pop();
      }
    }
  }

  if (!Number.isInteger(k) || k < 0 || k > arr.length) {
    return [];
  }

  if (k === 0) return [[]];

  backtrack(0);

  return result;
}

console.log(combinationsWithDuplicates([1, 1, 2, 2, 3], 2));
```

### **Explanation**

First, count occurrences:

```javascript
Map {
  1 => 2,
  2 => 2,
  3 => 1
}
```

Then, for each distinct value, choose how many occurrences to include.

For example:

| Value | Available occurrences | Possible choices |
| ----- | --------------------- | ---------------- |
| 1     | 2                     | 0, 1, 2          |
| 2     | 2                     | 0, 1, 2          |
| 3     | 1                     | 0, 1             |

The algorithm explores these counts while ensuring exactly `k` elements are selected.

**Complexity:**

- Frequency counting: O(n) expected.
- Generation: proportional to the number of valid combinations and their output size.
- Auxiliary space: O(u + k), excluding output.
- Output space: O(k × R), where `R` is the number of unique combinations generated.

**Important distinction:**

- `new Set(arr)` discards duplicate occurrences.
- Frequency counting preserves how many times each value can be selected.

## **9. Find the total number of combinations without generating them**

### **Problem Statement**

Calculate how many combinations are possible when selecting `k` elements from `n` elements, without actually generating the combinations.

The mathematical formula is:

\\[ C(n,k)=\frac{n!}{k!(n-k)!} \\]

**Input:**

```javascript
const n = 5;
const k = 2;
```

**Output:**

```javascript
10;
```

### **Solution: Optimized calculation**

Instead of calculating factorials separately, use:

\\[ C(n,k)=\prod\_{i=1}^{k}\frac{n-k+i}{i} \\]

```javascript
function countCombinations(n, k) {
  if (
    !Number.isSafeInteger(n) ||
    !Number.isSafeInteger(k) ||
    n < 0 ||
    k < 0 ||
    k > n
  ) {
    return 0n;
  }

  k = Math.min(k, n - k);

  let result = 1n;

  for (let i = 1; i <= k; i++) {
    result = (result * BigInt(n - k + i)) / BigInt(i);
  }

  return result;
}

console.log(countCombinations(5, 2));
// 10n

console.log(countCombinations(100, 50));
// Large exact BigInt result
```

### **Why use BigInt?**

JavaScript's `Number` cannot represent every integer exactly beyond:

```javascript
Number.MAX_SAFE_INTEGER;
// 9007199254740991
```

`BigInt` allows exact integer calculations for much larger combinations.

**Complexity:**

- Time: O(min(k, n-k)) BigInt arithmetic operations.
- Auxiliary space: O(1) BigInt variables, excluding the storage required for large integer values.

### **Important distinction**

If the array contains duplicate values and you want unique value combinations, the formula above needs adjustment.

For example:

```javascript
arr = [1, 1, 2, 2, 3];
k = 2;
```

There are 10 index-based combinations, but only 5 unique value combinations:

```javascript
[
  [1, 1],
  [1, 2],
  [1, 3],
  [2, 2],
  [2, 3],
];
```

## **10. Generate combinations from a very large array efficiently**

### **Problem Statement**

Suppose an array contains millions of elements. Generating and storing every possible combination could consume a huge amount of memory.

We need to:

- Generate combinations incrementally.
- Avoid storing all combinations.
- Allow early termination.
- Avoid unnecessary recursive branches.

### **Solution: Lazy generator with pruning**

```javascript
function* largeCombinations(arr, k) {
  if (!Number.isInteger(k) || k < 0 || k > arr.length) {
    return;
  }

  const current = [];

  function* backtrack(start) {
    if (current.length === k) {
      yield [...current];
      return;
    }

    const remaining = k - current.length;

    // Stop if not enough elements remain
    if (arr.length - start < remaining) {
      return;
    }

    const lastStart = arr.length - remaining;

    for (let i = start; i <= lastStart; i++) {
      current.push(arr[i]);

      yield* backtrack(i + 1);

      current.pop();
    }
  }

  if (k === 0) {
    yield [];
    return;
  }

  yield* backtrack(0);
}
```

### **Usage: Process one combination at a time**

```javascript
const arr = Array.from({ length: 100000 }, (_, i) => i + 1);

let count = 0;

for (const combination of largeCombinations(arr, 2)) {
  console.log(combination);

  count++;

  if (count === 5) {
    break;
  }
}
```

Only the first five combinations are generated.

Output:

```javascript
[1, 2][(1, 3)][(1, 4)][(1, 5)][(1, 6)];
```

### **Explanation**

The generator uses three important techniques:

**1. Lazy generation**

```javascript
yield [...current];
```

Returns one combination at a time instead of storing every combination.

**2. Early termination**

```javascript
if (count === 5) break;
```

Stops generating more combinations when the consumer has enough results.

**3. Pruning**

```javascript
if (arr.length - start < remaining) {
  return;
}
```

Stops searching when there are not enough remaining elements to complete the combination.

### **Complexity**

For `n` elements and combinations of size `k`:

- Total possible combinations: \\(\binom{n}{k}\\).
- Time to generate all combinations: O(k × C(n,k)).
- Auxiliary space: O(k) for the recursion path and current combination.
- Output storage: O(k) per yielded combination, assuming the consumer processes it and doesn't retain it.

### **What if the array is extremely large?**

Consider these practical strategies:

| Strategy          | When to use                       |
| ----------------- | --------------------------------- |
| Generator         | Need combinations one at a time   |
| Early termination | Need only the first few           |
| Pagination        | Need combinations in batches      |
| Pruning           | Can eliminate invalid branches    |
| Sampling          | Need a representative subset      |
| Streaming input   | Input itself cannot fit in memory |

**Important:** Lazy generation reduces memory consumption, but it cannot eliminate the combinatorial explosion.

For example, selecting 50 elements from 1000 produces an astronomically large number of combinations. No implementation can practically enumerate all of them.

## **Final interview revision**

| #   | Problem             | Main technique               | Time complexity  |
| --- | ------------------- | ---------------------------- | ---------------- |
| 1   | Combinations of 3   | Three loops                  | O(n³)            |
| 2   | Combinations of K   | Backtracking                 | O(k × C(n,k))    |
| 3   | All permutations    | Backtracking                 | O(n × n!)        |
| 4   | Pair sum            | Set                          | O(n) expected    |
| 5   | Pair difference     | Set                          | O(n) expected    |
| 6   | No nested loops     | Recursion                    | Output-dependent |
| 7   | Lazy combinations   | Generator                    | Output-dependent |
| 8   | Preserve duplicates | Frequency Map + backtracking | Output-dependent |
| 9   | Count combinations  | Mathematical formula         | O(min(k,n-k))    |
| 10  | Very large arrays   | Generator + pruning          | Output-dependent |

## **Important concepts to remember**

1. **Combination:** Order does not matter.
2. **Permutation:** Order matters.
3. **Backtracking:** Choose, explore, undo.
4. **Set:** Removes duplicate primitive values.
5. **Map:** Tracks duplicate frequencies.
6. **Generator:** Produces results lazily.
7. **Pruning:** Avoids exploring branches that cannot produce valid results.
8. **BigInt:** Supports exact large integer combination counts.

### **Recommended interview practice**

Try implementing these three without looking at the solutions:

- Question 2: K combinations using backtracking.
- Question 3: Permutations using swapping.
- Question 8: Unique combinations while preserving duplicate frequencies.

These three cover recursion, backtracking, state management, and combinatorial complexity.&#x20;
