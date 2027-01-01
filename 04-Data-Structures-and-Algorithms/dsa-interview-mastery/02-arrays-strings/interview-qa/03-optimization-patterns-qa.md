# **Review — Interview Q&A: Optimization Patterns**

Your four answers are conceptually strong. I'd make a few refinements to improve technical accuracy and senior-interview depth.

## **1. Nested loop with&#x20;**`.includes()`**&#x20;— actual complexity?**

Correct approach

Your analysis is correct for two arrays of approximately N elements.

**Original implementation:**

```javascript
function findCommon(arr1, arr2) {
  const result = [];

  for (const value of arr1) {
    if (arr2.includes(value)) {
      result.push(value);
    }
  }

  return result;
}
```

- Outer loop: O(N)
- `includes()`: O(M)
- Total: O(N × M)
- If N = M: O(N²)

**Optimized implementation:**

```javascript
function findCommon(arr1, arr2) {
  const lookup = new Set(arr2);
  const result = [];

  for (const value of arr1) {
    if (lookup.has(value)) {
      result.push(value);
    }
  }

  return result;
}
```

- Building Set: O(M) expected
- Iteration: O(N) expected
- Total: O(N + M) expected
- Additional space: O(M)

**Important interview nuance:**

JavaScript specifies average sublinear access requirements for Set implementations, not a guaranteed O(1) lookup. O(1) average is the conventional complexity assumption.

Also, this implementation preserves duplicates from `arr1`.

```javascript
findCommon([1, 1, 2], [1, 2]);
// [1, 1, 2]
```

If you need unique common values, use a result Set as well.

## **2. Two pointers vs Hash Map for pair-finding problems**

Correct with one qualification

| Factor             | Two Pointers               | Hash Map               |
| ------------------ | -------------------------- | ---------------------- |
| Input              | Sorted                     | Unsorted allowed       |
| Time               | O(N) if sorted             | O(N) expected          |
| Auxiliary space    | O(1)                       | O(N)                   |
| Original order     | Usually changes if sorting | Preserved              |
| Duplicate handling | Requires careful logic     | Requires careful logic |

**Two-pointer implementation:**

```javascript
function twoSumSorted(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];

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
```

**Hash Map implementation:**

```javascript
function twoSum(numbers, target) {
  const seen = new Map();

  for (let i = 0; i < numbers.length; i++) {
    const complement = target - numbers[i];

    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }

    seen.set(numbers[i], i);
  }

  return [];
}
```

**Senior-level qualification:**

If sorting is necessary, the cost is generally O(N log N), not O(N). Also, sorting may destroy original indexes.

For example, if the question requires original indexes, retain the indexes before sorting:

```javascript
const sorted = numbers
  .map((value, index) => ({ value, index }))
  .sort((a, b) => a.value - b.value);
```

**Decision rule:**

- Already sorted + memory constrained → two pointers.
- Unsorted + original indexes required → Hash Map.
- Unsorted + sorting acceptable → compare sorting cost and memory requirements.
- Multiple pair queries on the same data → preprocessing may be worthwhile.

## **3. General strategy for reducing O(N²) to O(N)**

Strong interview answer

Your three strategies are good. I'd expand them into five common optimization patterns.

### **Pattern 1: Hash Map / Set**

Replace repeated searches.

```javascript
// O(N²)
for (const value of arr1) {
  if (arr2.includes(value)) {
    // ...
  }
}

// O(N + M) expected
const lookup = new Set(arr2);

for (const value of arr1) {
  if (lookup.has(value)) {
    // ...
  }
}
```

### **Pattern 2: Running aggregate**

Avoid recalculating a result from scratch.

```javascript
// O(N²)
for (let i = 0; i < numbers.length; i++) {
  let sum = 0;

  for (let j = 0; j <= i; j++) {
    sum += numbers[j];
  }
}
```

Optimized:

```javascript
// O(N)
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}
```

### **Pattern 3: Sliding Window**

Avoid repeatedly processing overlapping subarrays or substrings.

For example, finding the maximum sum of a contiguous subarray of fixed size K.

```javascript
function maxWindowSum(numbers, k) {
  if (k <= 0 || k > numbers.length) {
    return null;
  }

  let sum = 0;

  for (let i = 0; i < k; i++) {
    sum += numbers[i];
  }

  let maxSum = sum;

  for (let i = k; i < numbers.length; i++) {
    sum += numbers[i] - numbers[i - k];
    maxSum = Math.max(maxSum, sum);
  }

  return maxSum;
}
```

Complexity: O(N) time, O(1) auxiliary space.

### **Pattern 4: Two Pointers**

Useful for sorted arrays, pair sums, removing duplicates, and partitioning.

### **Pattern 5: Prefix Sum**

Precompute cumulative sums to answer repeated range-sum queries efficiently.

```javascript
function buildPrefixSum(numbers) {
  const prefix = [0];

  for (const value of numbers) {
    prefix.push(prefix[prefix.length - 1] + value);
  }

  return prefix;
}

function rangeSum(prefix, left, right) {
  return prefix[right + 1] - prefix[left];
}
```

- Preprocessing: O(N)
- Each range query: O(1)
- Space: O(N)

**Senior interview takeaway:** Don't optimize based only on the visible loop count. Identify repeated work, overlapping work, and unnecessary data movement.

## **4. Why isn't in-place string manipulation achievable in JavaScript?**

Correct concept, refine the terminology

JavaScript strings are immutable.

```javascript
let text = "hello";

text[0] = "H";

console.log(text);
// hello
```

The indexed assignment does not modify the string.

**Array-based approach:**

```javascript
function reverseString(text) {
  const chars = text.split("");

  let left = 0;
  let right = chars.length - 1;

  while (left < right) {
    [chars[left], chars[right]] = [chars[right], chars[left]];

    left++;
    right--;
  }

  return chars.join("");
}

console.log(reverseString("hello"));
// olleh
```

Complexity:

- Time: O(N)
- Auxiliary space: O(N) for the character array.
- Output: O(N) for the resulting string.

**Important correction:** This is not truly O(1) extra space. The mutable character array itself requires O(N) space.

Also, `split("")` operates on UTF-16 code units, not necessarily Unicode code points or user-perceived characters.

For Unicode code points:

```javascript
const chars = Array.from("A😀B");

console.log(chars);
// ["A", "😀", "B"]
```

For user-perceived grapheme clusters, use `Intl.Segmenter`:

```javascript
const segmenter = new Intl.Segmenter("en", {
  granularity: "grapheme",
});

const chars = [...segmenter.segment("A😀B")].map((item) => item.segment);
```

## **Additional senior-level optimization questions**

These are natural follow-ups to your four questions:

1. Why can converting an array to a Set be slower for very small arrays?
2. How do you optimize repeated `.filter()` calls inside nested loops?
3. When does sorting become more efficient than using a Hash Map?
4. How would you optimize duplicate detection in a stream of millions of values?
5. What is the difference between time complexity and amortized time complexity?
6. How do you identify hidden O(N²) operations in JavaScript?
7. How can you optimize repeated string concatenation?
8. How do sliding windows differ from two-pointer techniques?
9. When does memoization improve an algorithm?
10. How do you evaluate an optimization without relying only on Big-O notation?

**Key senior-level principle:** Always discuss the trade-off, not just the optimized complexity. Consider input size, memory, mutation, ordering, runtime behavior, and whether preprocessing costs can be amortized across multiple operations.

# **JavaScript Optimization Patterns — 10 Senior Interview Answers**

These questions go beyond choosing a faster method. The important part is understanding the trade-offs between CPU time, memory, data size, and runtime behavior.

## **1. Why can converting an array to a Set be slower for very small arrays?**

Although `Set.has()` is generally faster on average than `Array.includes()`, creating a Set has an upfront cost.

**Example:**

```javascript
const values = [10, 20, 30];

const result = values.includes(20);
```

Alternative:

```javascript
const lookup = new Set(values);
const result = lookup.has(20);
```

The Set approach involves:

- Allocating a new Set.
- Inserting every element.
- Computing and managing its internal lookup structure.
- Performing the lookup.

For a tiny array and only one lookup, `includes()` may be faster because it has very little setup overhead.

**When does Set become worthwhile?**

Suppose you perform K lookups against an array of N elements.

| Approach                 | Expected total cost |
| ------------------------ | ------------------- |
| Repeated `includes()`    | O(K × N)            |
| Build Set once + lookups | O(N + K)            |

For example:

```javascript
const allowedIds = [10, 20, 30, 40];

const lookup = new Set(allowedIds);

const results = userIds.filter((id) => lookup.has(id));
```

Build the Set once and reuse it for all lookups.

**Senior interview takeaway:** Big-O describes growth, not actual runtime for every input size. Benchmark realistic workloads before optimizing tiny collections.

## **2. How do you optimize repeated&#x20;**`.filter()`**&#x20;calls inside nested loops?**

The main strategy is to avoid repeatedly scanning the same collection.

**Inefficient implementation:**

```javascript
const users = [
  { id: 1, departmentId: 10 },
  { id: 2, departmentId: 20 },
  { id: 3, departmentId: 10 },
];

const departments = [
  { id: 10, name: "IT" },
  { id: 20, name: "HR" },
];

const result = departments.map((department) => ({
  ...department,
  users: users.filter((user) => user.departmentId === department.id),
}));
```

If there are D departments and U users, this costs O(D × U).

**Optimized approach: Build an index once.**

```javascript
function groupUsersByDepartment(users) {
  const grouped = new Map();

  for (const user of users) {
    if (!grouped.has(user.departmentId)) {
      grouped.set(user.departmentId, []);
    }

    grouped.get(user.departmentId).push(user);
  }

  return grouped;
}

const userGroups = groupUsersByDepartment(users);

const result = departments.map((department) => ({
  ...department,
  users: userGroups.get(department.id) ?? [],
}));
```

Expected complexity:

- Build index: O(U).
- Process departments: O(D).
- Total: O(U + D).
- Additional space: O(U).

Optimization pattern

&#x20;Precompute once, reuse many times.

Other possible approaches include:

- Grouping by key using `Map`.
- Using a `Set` for membership checks.
- Sorting and merging when both collections are already sorted.

## **3. When does sorting become more efficient than using a Hash Map?**

Sorting can be preferable when the problem benefits from ordered data or when memory usage matters.

| Factor              | Sorting                      | Hash Map              |
| ------------------- | ---------------------------- | --------------------- |
| Typical time        | O(N log N)                   | O(N) expected         |
| Extra space         | Depends on algorithm/runtime | O(N)                  |
| Ordered output      | Yes                          | Not inherently sorted |
| Pair finding        | Two pointers after sorting   | Complement lookup     |
| Duplicate detection | Adjacent comparison          | Set lookup            |

**Example: Find duplicates using sorting**

```javascript
function hasDuplicates(numbers) {
  const sorted = [...numbers].sort((a, b) => a - b);

  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) {
      return true;
    }
  }

  return false;
}
```

Time: O(N log N). Extra space: O(N) for the copied array, excluding sort implementation workspace.

**Hash Set alternative:**

```javascript
function hasDuplicates(numbers) {
  const seen = new Set();

  for (const number of numbers) {
    if (seen.has(number)) {
      return true;
    }

    seen.add(number);
  }

  return false;
}
```

Expected time: O(N). Additional space: O(N).

**When sorting may be preferable:**

1. You need ordered output anyway.
2. You want to use two pointers after sorting.
3. You need to process duplicates in groups.
4. You want to avoid maintaining a separate hash-based lookup structure.
5. The input is already sorted.

**Important:** Sorting is not automatically more memory-efficient. JavaScript does not guarantee a particular sorting algorithm or auxiliary-space complexity.

## **4. How would you optimize duplicate detection in a stream of millions of values?**

First clarify whether the stream is finite or continuous, whether exact answers are required, and how much memory is available.

### **Approach 1: Set — exact duplicate detection**

```javascript
function detectDuplicates(stream) {
  const seen = new Set();
  const duplicates = new Set();

  for (const value of stream) {
    if (seen.has(value)) {
      duplicates.add(value);
    } else {
      seen.add(value);
    }
  }

  return duplicates;
}
```

- Expected time: O(N).
- Space: O(U), where U is the number of unique values.
- Exact results.

For millions of values, this can consume substantial memory.

### **Approach 2: Partition the data**

If values can be partitioned by a stable key:

1. Hash each value into a partition.
2. Process each partition separately.
3. Maintain a Set within that partition.
4. Persist results if necessary.

This reduces peak in-memory working-set size, although total storage requirements remain.

### **Approach 3: Bloom Filter — probabilistic detection**

A Bloom filter uses a bit array and multiple hash functions.

**Conceptual Bloom filter**

**Incoming value**

**Hash functions**

**Bit array**

- All relevant bits set: possibly seen before.
- At least one bit unset: definitely not seen before.

Advantages:

- Much less memory than storing every value.
- Fast membership checks.

Limitations:

- False positives are possible.
- Standard Bloom filters do not produce false negatives for inserted values, assuming no deletion and no implementation errors.
- They cannot identify which exact value was previously seen.
- Standard Bloom filters do not support straightforward deletion.

**Senior interview takeaway:** Use a Set when exactness is essential and memory allows it. Consider probabilistic structures when memory is constrained and occasional false positives are acceptable.

## **5. What is the difference between time complexity and amortized time complexity?**

**Time complexity** describes how an algorithm's operation count grows with input size.

**Amortized complexity** describes the average cost per operation across a sequence of operations, even when individual operations have different costs.

### **Example: JavaScript array&#x20;**`push()`

Most pushes are typically inexpensive:

```javascript
const numbers = [];

numbers.push(10);
numbers.push(20);
numbers.push(30);
```

But when the underlying storage needs to grow, an implementation may allocate larger storage and copy existing elements.

Illustrative costs:

| Operation       | Cost |
| --------------- | ---- |
| Normal push     | O(1) |
| Resize and copy | O(N) |
| Amortized push  | O(1) |

Why is amortized O(1) possible?

If capacity grows geometrically, expensive resizing happens less frequently. The total copying across N pushes is O(N), so the average cost per push is O(1).

**Three common analysis techniques:**

- Aggregate method: calculate total cost across all operations.
- Accounting method: assign credits to inexpensive operations to pay for future expensive ones.
- Potential method: track stored potential that can pay for future work.

O(1)

O(log n)

O(n)

O(n log n)

O(n²)

O(2ⁿ)

10203040506050100150200Input size nGrowth

\\(O(1):\\;\text{1},\quad O(\log_2 n):\\;\text{4}\\)

\\(O(n):\\;\text{16},\quad O(n\log_2 n):\\;\text{64}\\)

\\(O(n^2):\\;\text{256},\quad O(2^n):\\;\text{65,536}\\)

View

\\(\text{All curves}\\)\\(O(1)\\)\\(O(\log_2 n)\\)\\(O(n)\\)\\(O(n\log_2 n)\\)\\(O(n^2)\\)\\(O(2^n)\\)

\\(n\\)

48163264

Give feedback

**Interview distinction:**

Amortized complexity is not the same as average-case complexity.

- Average-case analysis considers a probability distribution over inputs.
- Amortized analysis considers a sequence of operations and bounds its total cost.

## **6. How do you identify hidden O(N²) operations in JavaScript?**

Look beyond visible loops. Many built-in methods perform their own iterations.

**Common examples:**

| Operation inside a loop                 | Potential total complexity |
| --------------------------------------- | -------------------------- |
| `array.includes()`                      | O(N²)                      |
| `array.indexOf()`                       | O(N²)                      |
| `array.filter()`                        | O(N²)                      |
| `array.find()`                          | O(N²)                      |
| `array.splice(0, 1)` repeatedly         | O(N²)                      |
| Repeated object spreading in `reduce()` | O(N²)                      |

Example:

```javascript
const result = [];

for (const item of items) {
  const found = otherItems.find((value) => value.id === item.id);

  if (found) {
    result.push(found);
  }
}
```

If both arrays have N elements, this is O(N²) in the worst case.

**Optimization:**

```javascript
const lookup = new Map(otherItems.map((item) => [item.id, item]));

const result = [];

for (const item of items) {
  const found = lookup.get(item.id);

  if (found) {
    result.push(found);
  }
}
```

Expected complexity: O(N).

**Code-review checklist:**

1. Is there a search operation inside a loop?
2. Is an array repeatedly copied or spread?
3. Is an object repeatedly rebuilt?
4. Is `splice()` shifting many elements repeatedly?
5. Is a calculation recomputed unnecessarily?
6. Is a nested loop actually avoidable through indexing or precomputation?

Also distinguish worst-case complexity from expected complexity. For example, `Map` lookup is generally expected O(1), not a universal worst-case guarantee.

## **7. How can you optimize repeated string concatenation?**

JavaScript strings are immutable, so concatenation produces a new string value.

Consider:

```javascript
let result = "";

for (let i = 0; i < 10000; i++) {
  result += i;
}
```

Conceptually, repeated copying could result in quadratic work if each concatenation copies the entire accumulated string.

However, modern JavaScript engines may use internal optimizations such as ropes or deferred concatenation. Therefore, do not claim that every repeated `+=` loop is necessarily O(N²).

**Alternative: Build an array and join once.**

```javascript
function buildString(values) {
  const parts = [];

  for (const value of values) {
    parts.push(String(value));
  }

  return parts.join("");
}
```

This is a useful pattern when assembling many pieces.

**For structured output:**

```javascript
const rows = users.map((user) => `<li>${user.name}</li>`);

const html = `<ul>${rows.join("")}</ul>`;
```

For large output, also consider:

- Streaming output rather than building one huge string.
- Writing chunks to a file or stream.
- Avoiding unnecessary intermediate strings.
- Using a `TextEncoder` when bytes are required.

**Interview takeaway:** Array plus `join()` is a clear and useful construction pattern, but benchmark before claiming it is always faster than `+=`.

## **8. How do sliding windows differ from two-pointer techniques?**

Both use two indexes, but they solve different patterns of problems.

**Two pointers**

Uses two indexes that move according to a condition. They may move toward each other or in the same direction.

Example: Find a pair in a sorted array.

```javascript
function twoSumSorted(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];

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
```

**Sliding window**

Maintains a contiguous range and updates its state as the window expands or contracts.

Example: Maximum sum of a subarray of size K.

```javascript
function maxSum(numbers, k) {
  if (k <= 0 || k > numbers.length) {
    return null;
  }

  let sum = 0;

  for (let i = 0; i < k; i++) {
    sum += numbers[i];
  }

  let max = sum;

  for (let right = k; right < numbers.length; right++) {
    sum += numbers[right];
    sum -= numbers[right - k];

    max = Math.max(max, sum);
  }

  return max;
}
```

**Two pointers — move toward each other**

**1**

L

**3**

**5**

**7**

**9**

R

**Sliding window — maintain a contiguous range**

**1**

**3**

L

**5**

**7**

R

**9**

Illustrative pointer positions, not a complete algorithm execution.

| Feature            | Two pointers                    | Sliding window                    |
| ------------------ | ------------------------------- | --------------------------------- |
| Main purpose       | Compare or coordinate positions | Maintain contiguous range         |
| Typical input      | Often sorted, but not always    | Array or string                   |
| Window state       | Not required                    | Usually maintained                |
| Examples           | Two Sum II, 3Sum                | Minimum Window, longest substring |
| Typical complexity | O(N)                            | O(N)                              |

**Important:** Sliding window is a specialized two-pointer technique. Not every two-pointer problem is a sliding-window problem.

Also, the common variable-size sliding-window approach often relies on a condition that changes monotonically as the window expands or contracts. Negative numbers can invalidate some familiar sum-based window strategies.

## **9. When does memoization improve an algorithm?**

Memoization stores previously computed results so that repeated inputs do not require repeated computation.

It is especially useful when:

- The same function inputs occur repeatedly.
- There are overlapping subproblems.
- The computation is expensive relative to cache lookup.
- The cache can be kept within acceptable memory limits.

**Example: Fibonacci without memoization**

```javascript
function fib(n) {
  if (n <= 1) return n;

  return fib(n - 1) + fib(n - 2);
}
```

This has exponential time complexity, approximately O(2ⁿ).

**With memoization:**

```javascript
function fib(n, memo = new Map()) {
  if (n <= 1) return n;

  if (memo.has(n)) {
    return memo.get(n);
  }

  const result = fib(n - 1, memo) + fib(n - 2, memo);

  memo.set(n, result);

  return result;
}
```

- Time: O(N).
- Space: O(N), including memoization and recursion stack.

**Senior-level considerations:**

1. Cache invalidation: when does stored data become stale?
2. Memory growth: can the cache become unbounded?
3. Cache key: does it uniquely represent all relevant inputs?
4. Object identity: are two equivalent objects considered the same key?
5. Async calls: should concurrent identical requests share one promise?
6. Side effects: is the function safe to cache?

**Example: Simple memoization utility**

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn.apply(this, args);

    cache.set(key, result);

    return result;
  };
}
```

This is only a simplified implementation. `JSON.stringify()` is not a universally safe cache-key strategy: it can collide for different inputs, fail on circular references, and mishandle some value types.

For production use, define cache-key semantics explicitly.

## **10. How do you evaluate an optimization without relying only on Big-O notation?**

Big-O is important, but it does not tell you actual execution time, memory consumption, or browser responsiveness.

Consider these factors:

| Metric             | What to measure                                             |
| ------------------ | ----------------------------------------------------------- |
| Execution time     | How long does the operation take?                           |
| Memory usage       | How much additional memory is allocated?                    |
| Garbage collection | Does the implementation create excessive temporary objects? |
| CPU usage          | How much processing does it require?                        |
| Scalability        | How does performance change as input grows?                 |
| Responsiveness     | Does it block the browser main thread?                      |
| Throughput         | How many operations can complete per second?                |
| Latency            | How long does an individual operation take?                 |

### **Example: Benchmark two approaches**

```javascript
const numbers = Array.from({ length: 100000 }, (_, i) => i);

function usingIncludes(arr, target) {
  return target.filter((value) => arr.includes(value));
}

function usingSet(arr, target) {
  const lookup = new Set(arr);

  return target.filter((value) => lookup.has(value));
}

console.time("includes");

usingIncludes(numbers, [100, 500, 900]);

console.timeEnd("includes");

console.time("set");

usingSet(numbers, [100, 500, 900]);

console.timeEnd("set");
```

This benchmark illustrates the approaches, but three lookups are not enough to establish that Set is universally faster.

For a meaningful benchmark:

1. Test different input sizes.
2. Test different lookup counts.
3. Include Set construction time.
4. Run multiple iterations.
5. Warm up the JavaScript engine.
6. Avoid logging inside the measured code.
7. Compare results across realistic data distributions.

### **Senior React / frontend performance considerations**

For frontend applications, also consider:

- React Profiler: identify expensive component renders.
- Chrome Performance panel: identify long tasks and main-thread blocking.
- Memory panel: investigate memory leaks and allocation patterns.
- Network panel: identify unnecessary API requests.
- Web Vitals: evaluate real user experience.

**Example:** A React dashboard with 50,000 transactions might need more than algorithm optimization:

- Virtualization to render only visible rows.
- Debouncing expensive search operations.
- Memoization where repeated computation justifies caching.
- Web Workers for CPU-intensive processing.
- Pagination or server-side filtering.
- Avoiding unnecessary component re-renders.

## **Final revision — optimization patterns**

| Pattern        | Best suited for                           |
| -------------- | ----------------------------------------- |
| Set / Map      | Fast membership and lookup                |
| Two pointers   | Pair finding and sorted data              |
| Sliding window | Contiguous subarray/substring             |
| Prefix sum     | Repeated range queries                    |
| Memoization    | Overlapping subproblems                   |
| Sorting        | Ordering and grouping                     |
| Bloom filter   | Memory-efficient probabilistic membership |
| Streaming      | Processing large datasets incrementally   |
| Virtualization | Large frontend lists                      |
| Web Workers    | CPU-intensive browser work                |

## **Interview practice challenge**

Try solving these without looking at the previous answers:

1. Find common elements between two arrays in O(N + M) expected time.
2. Group 100,000 transactions by account ID efficiently.
3. Find the longest substring without repeating characters.
4. Find duplicates in a large stream with limited memory.
5. Implement a memoization utility that supports concurrent asynchronous calls.
6. Optimize a React table containing 50,000 rows.
7. Find the maximum sum of a contiguous subarray of size K.
8. Implement an LRU cache using `Map`.

**Recommended next topic:** JavaScript Data Structures — `Map`, `Set`, `WeakMap`, `WeakSet`, LRU Cache, and practical memory-management scenarios.

# **8 JavaScript / React Senior Interview Coding Challenges**

Each solution includes the problem statement, input/output, implementation, explanation, complexity, and important edge cases.

# **1. Find common elements between two arrays in O(N + M) expected time**

## **Problem statement**

Given two arrays, return their common elements while preserving the order and duplicates from the first array.

**Input:**

```javascript
const arr1 = [1, 2, 2, 3, 4, 5];
const arr2 = [2, 3, 5, 6];
```

**Output:**

```javascript
[2, 2, 3, 5];
```

## **Optimized approach — Set**

```javascript
function findCommonElements(arr1, arr2) {
  const lookup = new Set(arr2);
  const result = [];

  for (const value of arr1) {
    if (lookup.has(value)) {
      result.push(value);
    }
  }

  return result;
}

console.log(findCommonElements([1, 2, 2, 3, 4, 5], [2, 3, 5, 6]));
// [2, 2, 3, 5]
```

**Explanation:**

1. Convert the second array into a Set.
2. Iterate through the first array.
3. Check whether each element exists in the Set.
4. Add matching elements to the result.

**Dry run:**

| Value from arr1 | In Set? | Result       |
| --------------- | ------- | ------------ |
| 1               | No      | []           |
| 2               | Yes     | [2]          |
| 2               | Yes     | [2, 2]       |
| 3               | Yes     | [2, 2, 3]    |
| 4               | No      | [2, 2, 3]    |
| 5               | Yes     | [2, 2, 3, 5] |

**Complexity:**

- Time: O(N + M) expected.
- Auxiliary space: O(M).
- Output space: O(K), where K is the number of matches.

**Alternative — unique intersection:**

```javascript
function uniqueIntersection(arr1, arr2) {
  const lookup = new Set(arr2);
  const result = new Set();

  for (const value of arr1) {
    if (lookup.has(value)) {
      result.add(value);
    }
  }

  return [...result];
}
```

This returns each common value only once.

**Senior follow-ups:**

- How would you handle object elements?
- How would you preserve the minimum frequency of duplicates from both arrays?
- How would you process arrays that cannot fit into memory?

For object elements, define a key or equality strategy because two separate objects with identical properties are not equal by reference.

# **2. Group 100,000 transactions by account ID efficiently**

## **Problem statement**

Given transactions, group them by `accountId` without repeatedly filtering the complete array.

**Input:**

```javascript
const transactions = [
  { id: 1, accountId: "A101", amount: 100 },
  { id: 2, accountId: "A102", amount: 200 },
  { id: 3, accountId: "A101", amount: 300 },
  { id: 4, accountId: "A103", amount: 400 },
  { id: 5, accountId: "A102", amount: 500 },
];
```

**Output:**

```javascript
{
    A101: [
        { id: 1, accountId: "A101", amount: 100 },
        { id: 3, accountId: "A101", amount: 300 }
    ],
    A102: [
        { id: 2, accountId: "A102", amount: 200 },
        { id: 5, accountId: "A102", amount: 500 }
    ],
    A103: [
        { id: 4, accountId: "A103", amount: 400 }
    ]
}
```

## **Optimized approach — Map**

```javascript
function groupTransactions(transactions) {
  const groups = new Map();

  for (const transaction of transactions) {
    const accountId = transaction.accountId;

    if (!groups.has(accountId)) {
      groups.set(accountId, []);
    }

    groups.get(accountId).push(transaction);
  }

  return groups;
}

const grouped = groupTransactions(transactions);

console.log(grouped.get("A101"));
```

**Why is this efficient?**

Instead of filtering 100,000 transactions for every account, we process each transaction once and append it to its group.

**Complexity:**

- Time: O(N) expected.
- Space: O(N) for grouped transaction references.
- No new transaction objects are created.

## **Alternative — Aggregate while grouping**

For a financial dashboard, you may need total transaction amounts per account rather than all transaction objects.

```javascript
function summarizeTransactions(transactions) {
  const accounts = new Map();

  for (const transaction of transactions) {
    const { accountId, amount } = transaction;

    if (!accounts.has(accountId)) {
      accounts.set(accountId, {
        count: 0,
        totalAmount: 0,
      });
    }

    const account = accounts.get(accountId);

    account.count++;
    account.totalAmount += amount;
  }

  return accounts;
}
```

Expected complexity: O(N) time and O(A) space, where A is the number of distinct accounts.

**Senior-level considerations:**

- Validate missing account IDs.
- Consider whether amounts need decimal-safe financial arithmetic.
- Avoid retaining all transactions if only aggregates are needed.
- For datasets larger than memory, use streaming or database-side grouping.
- Preserve ordering if the business requirement needs chronological transactions.

# **3. Find the longest substring without repeating characters**

## **Problem statement**

Given a string, find the length of its longest substring containing no repeated characters.

**Input:**

```javascript
const str = "abcabcbb";
```

**Output:**

```javascript
3;
```

**Explanation:**

The longest substring without repeating characters is `"abc"`, whose length is 3.

## **Optimized approach — Sliding Window + Map**

```javascript
function longestSubstring(str) {
  const lastSeen = new Map();

  let left = 0;
  let maxLength = 0;

  for (let right = 0; right < str.length; right++) {
    const char = str[right];

    if (lastSeen.has(char)) {
      left = Math.max(left, lastSeen.get(char) + 1);
    }

    lastSeen.set(char, right);

    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

console.log(longestSubstring("abcabcbb")); // 3
console.log(longestSubstring("bbbbb")); // 1
console.log(longestSubstring("pwwkew")); // 3
```

**How it works:**

- `left` represents the beginning of the current valid window.
- `right` expands the window.
- `lastSeen` remembers the last index of each character.
- If a character repeats inside the current window, move `left` past its previous occurrence.
- Update the maximum window length.

**Dry run:**

Input: `"abcabcbb"`

| Character | Left | Right | Current window | Max |
| --------- | ---- | ----- | -------------- | --- |
| a         | 0    | 0     | a              | 1   |
| b         | 0    | 1     | ab             | 2   |
| c         | 0    | 2     | abc            | 3   |
| a         | 1    | 3     | bca            | 3   |
| b         | 2    | 4     | cab            | 3   |
| c         | 3    | 5     | abc            | 3   |
| b         | 5    | 6     | cb             | 3   |
| b         | 7    | 7     | b              | 3   |

**Complexity:**

- Time: O(N) expected.
- Auxiliary space: O(min(N, character-set size)).

**Important edge case:**

```javascript
console.log(longestSubstring(""));
// 0
```

**Unicode consideration:** JavaScript string indexing uses UTF-16 code units. If the problem defines characters as Unicode code points, use `Array.from(str)` and run the algorithm on that array. For user-perceived characters such as combined emoji sequences, use `Intl.Segmenter` with grapheme segmentation.

# **4. Find duplicates in a large stream with limited memory**

## **Problem statement**

Given a stream of values, identify values that occur more than once without retaining every input value in memory.

This question has an important constraint: **limited memory does not automatically mean exact duplicate detection is possible.** The right solution depends on whether false positives are acceptable.

## **Approach 1 — Exact detection using Set**

```javascript
function* findDuplicates(stream) {
  const seen = new Set();
  const reported = new Set();

  for (const value of stream) {
    if (seen.has(value)) {
      if (!reported.has(value)) {
        reported.add(value);
        yield value;
      }
    } else {
      seen.add(value);
    }
  }
}

const values = [10, 20, 30, 20, 40, 10, 10];

console.log([...findDuplicates(values)]);
// [20, 10]
```

**Complexity:**

- Expected time: O(N).
- Space: O(U + D), where U is unique values and D is reported duplicates.

This is exact, but memory grows with the number of distinct values.

## **Approach 2 — Bloom Filter**

A Bloom filter uses a bit array and multiple hash functions.

It answers membership questions approximately:

- Definitely not present.
- Possibly present.

```javascript
// Conceptual API; a production Bloom filter needs
// a bit array and suitable hash functions.

class BloomFilter {
  constructor(size, hashFunctions) {
    this.bits = new Uint8Array(size);
    this.hashFunctions = hashFunctions;
  }

  add(value) {
    for (const hash of this.hashFunctions) {
      this.bits[hash(value) % this.bits.length] = 1;
    }
  }

  mightContain(value) {
    return this.hashFunctions.every(
      (hash) => this.bits[hash(value) % this.bits.length] === 1,
    );
  }
}
```

Usage:

```javascript
const filter = new BloomFilter(10000, [
  (value) => simpleHash(value, 1),
  (value) => simpleHash(value, 2),
]);

for (const value of stream) {
  if (filter.mightContain(value)) {
    console.log("Possibly seen:", value);
  }

  filter.add(value);
}
```

`simpleHash` is intentionally left as a hash-function dependency; it must be implemented with appropriate distribution and input handling.

**Important:** A Bloom filter can report false positives. It cannot establish that a value is definitely a duplicate.

## **Approach 3 — Partitioning**

For exact detection when the full dataset does not fit into memory:

1. Hash values into disk-backed partitions.
2. Write each value to its corresponding partition.
3. Load one partition at a time.
4. Use a Set to detect duplicates within that partition.
5. Combine the results.

This trades disk I/O and additional processing for a smaller memory requirement.

**Senior interview question:** Can you guarantee exact duplicate detection with bounded memory for an unbounded stream of arbitrary values?

Not in general. Exact detection requires retaining sufficient information about previously seen values, or relying on an external store or constraints on the value domain.

# **5. Implement memoization that supports concurrent asynchronous calls**

## **Problem statement**

Suppose several components request the same API data simultaneously.

Without coordination, the application might send duplicate requests.

We want to:

- Cache completed results.
- Reuse an in-flight Promise.
- Prevent duplicate concurrent requests.
- Remove failed requests from the cache so they can retry.

## **Optimized approach — Promise memoization**

```javascript
function memoizeAsync(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const promise = Promise.resolve().then(() => fn.apply(this, args));

    cache.set(key, promise);

    promise.catch(() => {
      if (cache.get(key) === promise) {
        cache.delete(key);
      }
    });

    return promise;
  };
}
```

**Example:**

```javascript
let requestCount = 0;

async function fetchUser(userId) {
  requestCount++;

  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    id: userId,
    name: "User " + userId,
  };
}

const memoizedFetchUser = memoizeAsync(fetchUser);

const [user1, user2, user3] = await Promise.all([
  memoizedFetchUser(1),
  memoizedFetchUser(1),
  memoizedFetchUser(1),
]);

console.log(user1);
console.log(user2);
console.log(user3);

console.log(requestCount); // 1
```

All three callers share the same in-flight Promise.

**How it works:**

1. Create a cache key.
2. Check whether a Promise already exists.
3. Return the existing Promise if available.
4. Otherwise, invoke the original function and cache its Promise immediately.
5. If it rejects, remove that Promise from the cache.
6. If it resolves, retain it as a cached result.

**Complexity:** Expected O(1) cache lookup, excluding key serialization and the underlying operation.

**Important production improvements:**

- Use TTL expiration.
- Add maximum cache size or LRU eviction.
- Define cache-key behavior explicitly.
- Consider cancellation semantics when multiple callers share a request.
- Avoid caching rejected Promises indefinitely.
- Handle stale data and invalidation.
- Consider whether `this` should be part of the cache key.

The `JSON.stringify()` key here is a simplified choice, not a universal solution. For APIs, an explicit key function is usually safer.

# **6. Optimize a React table containing 50,000 rows**

## **Problem statement**

A React application displays 50,000 transaction records.

The table must support:

- Search.
- Sorting.
- Filtering.
- Pagination.
- Row selection.
- Efficient rendering.
- Responsive user interaction.

Rendering all 50,000 rows at once can create significant DOM, memory, and rendering overhead.

## **Recommended architecture**

**50,000 transaction records**

**Search / Filter**

**Sorting**

**Pagination or Virtualization**

**Render visible rows only**

## **Step 1 — Avoid rendering every row**

Use list virtualization.

Instead of rendering all 50,000 rows, render only the rows visible in the viewport, plus a small overscan region.

For example:

- Total rows: 50,000.
- Visible rows: 20.
- Overscan: 5 above and below.
- Actual rendered rows: approximately 30.

Popular libraries include:

- `@tanstack/react-virtual`
- `react-window`

## **Step 2 — Separate filtering and sorting**

```javascript
function getVisibleTransactions(
  transactions,
  search,
  sortField,
  sortDirection,
) {
  const query = search.trim().toLowerCase();

  const filtered = transactions.filter((transaction) =>
    transaction.description.toLowerCase().includes(query),
  );

  return filtered.sort((a, b) => {
    const comparison =
      a[sortField] < b[sortField] ? -1 : a[sortField] > b[sortField] ? 1 : 0;

    return sortDirection === "asc" ? comparison : -comparison;
  });
}
```

Note: `filter()` creates a new array, so sorting this filtered array does not mutate the original transaction array.

## **Step 3 — Memoize expensive derived data**

```javascript
const visibleTransactions = useMemo(() => {
  return getVisibleTransactions(transactions, search, sortField, sortDirection);
}, [transactions, search, sortField, sortDirection]);
```

Memoization helps when dependencies remain unchanged. It does not eliminate the cost of filtering or sorting when dependencies change.

## **Step 4 — Debounce search**

```javascript
function useDebouncedValue(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
```

This avoids recalculating the entire filtered result on every keystroke.

## **Step 5 — Avoid unnecessary row rendering**

```javascript
const TransactionRow = React.memo(function TransactionRow({
  transaction,
  selected,
  onSelect,
}) {
  return (
    <div>
      <span>{transaction.description}</span>

      <input
        type="checkbox"
        checked={selected}
        onChange={() => onSelect(transaction.id)}
      />
    </div>
  );
});
```

Use stable callbacks and appropriate props so memoization can work effectively.

## **Step 6 — Move expensive computation off the main thread**

If filtering, grouping, or aggregation becomes CPU-intensive, consider a Web Worker.

This keeps expensive calculations away from the browser's main UI thread.

## **Performance strategy**

| Problem               | Solution                               |
| --------------------- | -------------------------------------- |
| Too many DOM nodes    | Virtualization                         |
| Repeated search       | Debouncing                             |
| Expensive filtering   | Memoization / indexing                 |
| Expensive sorting     | Efficient sorting, server-side sorting |
| Excessive rendering   | React.memo, stable props               |
| CPU-heavy processing  | Web Workers                            |
| Large initial dataset | Server-side pagination                 |
| Large API responses   | Pagination / incremental loading       |

**Senior interview takeaway:** Do not automatically combine every optimization. Measure first. For 50,000 records, server-side filtering and pagination may be better than downloading and processing the entire dataset in the browser.

# **7. Find the maximum sum of a contiguous subarray of size K**

## **Problem statement**

Given an array and an integer K, find the maximum sum of any contiguous subarray containing exactly K elements.

**Input:**

```javascript
const numbers = [2, 1, 5, 1, 3, 2];
const k = 3;
```

**Output:**

```javascript
9;
```

**Explanation:**

Contiguous subarrays of size 3:

| Subarray  | Sum |
| --------- | --- |
| [2, 1, 5] | 8   |
| [1, 5, 1] | 7   |
| [5, 1, 3] | 9   |
| [1, 3, 2] | 6   |

Maximum sum is 9.

## **Approach 1 — Brute force**

```javascript
function maxSubarraySumBrute(numbers, k) {
  if (k <= 0 || k > numbers.length) {
    return null;
  }

  let maxSum = -Infinity;

  for (let i = 0; i <= numbers.length - k; i++) {
    let sum = 0;

    for (let j = i; j < i + k; j++) {
      sum += numbers[j];
    }

    maxSum = Math.max(maxSum, sum);
  }

  return maxSum;
}
```

- Time: O(N × K).
- Auxiliary space: O(1).

## **Approach 2 — Sliding Window**

```javascript
function maxSubarraySum(numbers, k) {
  if (k <= 0 || k > numbers.length) {
    return null;
  }

  let windowSum = 0;

  // Calculate first window
  for (let i = 0; i < k; i++) {
    windowSum += numbers[i];
  }

  let maxSum = windowSum;

  // Slide the window
  for (let right = k; right < numbers.length; right++) {
    windowSum += numbers[right];
    windowSum -= numbers[right - k];

    maxSum = Math.max(maxSum, windowSum);
  }

  return maxSum;
}

console.log(maxSubarraySum([2, 1, 5, 1, 3, 2], 3));
// 9
```

**Dry run:**

| Window  | Calculation | Sum | Maximum |
| ------- | ----------- | --- | ------- |
| [2,1,5] | 2+1+5       | 8   | 8       |
| [1,5,1] | 8+1-2       | 7   | 8       |
| [5,1,3] | 7+3-1       | 9   | 9       |
| [1,3,2] | 9+2-5       | 6   | 9       |

Optimized

**Complexity:**

- Time: O(N).
- Auxiliary space: O(1).

**Important edge cases:**

```javascript
maxSubarraySum([-5, -2, -8, -1], 2);
// -3

maxSubarraySum([10, 20], 3);
// null

maxSubarraySum([5, 10], 0);
// null
```

Do not initialize `maxSum` to zero because the array may contain only negative values.

**Senior follow-ups:**

- Find the subarray indexes, not just its sum.
- Handle variable-sized windows.
- Find the minimum sum window.
- Find the longest subarray satisfying a condition.

# **8. Implement an LRU Cache using Map**

## **Problem statement**

Implement a Least Recently Used (LRU) cache with:

- `get(key)`: Return the value and mark the key recently used.
- `put(key, value)`: Insert or update a value.
- When capacity is exceeded, remove the least recently used entry.

## **Example**

```javascript
const cache = new LRUCache(2);

cache.put(1, 100);
cache.put(2, 200);

cache.get(1); // 100

cache.put(3, 300); // Evicts key 2

cache.get(2); // -1
cache.get(3); // 300
```

## **Optimized approach — Map insertion order**

JavaScript `Map` preserves insertion order.

We can use this behavior:

- Oldest entry = first entry.
- Most recently used entry = last entry.
- Delete and reinsert a key to mark it recently used.

**Implementation:**

```javascript
class LRUCache {
  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity < 0) {
      throw new Error("Capacity must be a non-negative integer");
    }

    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) {
      return -1;
    }

    const value = this.cache.get(key);

    // Move key to most recently used position
    this.cache.delete(key);
    this.cache.set(key, value);

    return value;
  }

  put(key, value) {
    if (this.capacity === 0) {
      return;
    }

    // Remove existing key before reinserting
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    this.cache.set(key, value);

    // Remove least recently used entry
    if (this.cache.size > this.capacity) {
      const oldestKey = this.cache.keys().next().value;

      this.cache.delete(oldestKey);
    }
  }
}
```

**Dry run:**

Capacity = 2.

| Operation     | Cache order (oldest → newest) |
| ------------- | ----------------------------- |
| `put(1, 100)` | 1                             |
| `put(2, 200)` | 1, 2                          |
| `get(1)`      | 2, 1                          |
| `put(3, 300)` | 1, 3                          |
| `get(2)`      | 1, 3 — returns -1             |
| `get(3)`      | 1, 3 — returns 300            |

**Complexity:**

| Operation | Expected complexity |
| --------- | ------------------- |
| `get()`   | O(1)                |
| `put()`   | O(1)                |
| Eviction  | O(1)                |
| Space     | O(C)                |

JavaScript Map operations have average sublinear access requirements; O(1) is the conventional expected-performance assumption.

## **Additional LRU interview follow-ups**

**1. What if a cached value is&#x20;**`undefined`**?**

Use `Map.has()` rather than checking the return value of `get()` to distinguish a missing key from a stored `undefined`.

**2. What if the cached value is&#x20;**`-1`**?**

Returning `-1` for a cache miss becomes ambiguous. A production API can return `null` or a structured result:

```javascript
{
    found: true,
    value: -1
}
```

**3. Can we implement LRU using a Hash Map and Doubly Linked List?**

Yes. This is the traditional implementation.

- Hash Map provides direct access to nodes.
- Doubly linked list maintains recency.
- Move a node to the head on access.
- Remove the tail when capacity is exceeded.

Both approaches provide O(1) expected operations, but the linked-list implementation gives explicit control over node movement and eviction.

## **Final complexity revision**

| Problem              | Optimized approach        | Time                  | Auxiliary space                 |
| -------------------- | ------------------------- | --------------------- | ------------------------------- |
| Common elements      | Set                       | O(N + M) expected     | O(M)                            |
| Group transactions   | Map                       | O(N) expected         | O(A)                            |
| Longest substring    | Sliding window + Map      | O(N) expected         | O(N)                            |
| Stream duplicates    | Set / Bloom Filter        | O(N) expected         | Depends on approach             |
| Async memoization    | Promise cache             | O(1) expected lookup  | O(C)                            |
| React 50K table      | Virtualization + indexing | Depends on operations | Depends on visible rows/indexes |
| Maximum K-window sum | Sliding window            | O(N)                  | O(1)                            |
| LRU cache            | Map                       | O(1) expected         | O(C)                            |

## **What to emphasize in a senior interview**

1. Explain the brute-force solution first.
2. Identify exactly where repeated work happens.
3. Explain why the optimized data structure helps.
4. Discuss time and auxiliary space separately.
5. Address mutation, duplicate handling, and edge cases.
6. Explain trade-offs and production constraints.
7. Discuss how you would test and benchmark the solution.

**Next recommended topic:** JavaScript Data Structures and System Design — `Map`, `Set`, `WeakMap`, `WeakSet`, LRU Cache, caching strategies, and memory leaks.
