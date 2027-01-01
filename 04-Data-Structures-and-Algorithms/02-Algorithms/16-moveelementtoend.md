# **Move Element To End – JavaScript Code Review**

You have provided **8 different implementations** of the same problem. Several are correct, but they differ in time complexity, space complexity, whether they mutate the original array, and whether they preserve the order of other elements.

The most important interview distinction is:

- **Unstable approach:** Move target elements to the end; the order of other elements may change.
- **Stable approach:** Move target elements to the end while preserving the relative order of all non-target elements.

The problem does not explicitly require stable ordering, so your first two-pointer solution is a valid optimized solution.

## **1. Problem Statement**

Given an array and a target value, move every occurrence of that target to the end of the array.

The other elements must remain in the array.

## **2. Input**

```javascript
const array = [2, 1, 2, 2, 2, 3, 4, 2];
const target = 2;
```

## **3. Output**

One valid output:

```javascript
[4, 1, 3, 2, 2, 2, 2, 2];
```

## **4. Explanation**

All occurrences of `2` are moved to the end.

The relative order of `1`, `3`, and `4` is not required to remain unchanged in the standard version of this problem.

## **5. Review of your implementations**

### **Approach 1: Two pointers – Swap**

Correct – Recommended

Your implementation:

```javascript
const moveElementToEnd = (arr, val) => {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    if (arr[left] === val) {
      let temp = arr[left];
      arr[left] = arr[right];
      arr[right] = temp;
      right--;
    } else {
      left++;
    }
  }

  return arr;
};
```

**How it works:**

- `left` searches for target elements.
- `right` searches from the end.
- When `left` points to the target, swap it with the right element.
- Move `right` backward because its position is now finalized.
- Otherwise, move `left` forward.

One important detail: You correctly do not increment `left` after swapping. The element moved from the right might also be the target, so it needs to be checked.

**Complexity:**

- Time: O(N).
- Auxiliary space: O(1).
- Mutates the original array.
- Does not guarantee stable ordering.

**Minor improvement:** Use destructuring assignment for swapping.

```javascript
function moveElementToEnd(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    if (arr[left] === target) {
      [arr[left], arr[right]] = [arr[right], arr[left]];
      right--;
    } else {
      left++;
    }
  }

  return arr;
}
```

### **Approach 2: Using&#x20;**`splice()`**&#x20;and&#x20;**`push()`

Not recommended

```javascript
const moveToEnd = (arr, element) => {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    if (arr[left] === element) {
      arr.splice(left, 1);
      arr.push(element);
      left++;
      right++;
    } else {
      left++;
    }
  }
};
```

**Problems:**

1. `splice()` shifts subsequent array elements.
2. Each removal can cost O(N).
3. Repeated removals can make the total complexity O(N²).
4. Increasing `right` is unnecessary because the array length remains unchanged after the subsequent `push()`.
5. The function does not return the array.

This approach can be simplified, but the repeated shifting makes it inefficient.

### **Approach 3:&#x20;**`filter()`**&#x20;and spread**

Correct – Good immutable approach

```javascript
const moveToEnd = (array, value) => {
  const filteredArray = array.filter((item) => item !== value);

  const count = array.length - filteredArray.length;

  return [...filteredArray, ...Array(count).fill(value)];
};
```

**Explanation:**

- `filter()` collects all non-target elements.
- The difference in lengths gives the target count.
- `Array(count).fill(value)` creates the target elements.
- Spread combines both arrays.

**Complexity:**

- Time: O(N).
- Space: O(N).
- Does not mutate the original array.
- Preserves the relative order of non-target elements.

One improvement: Even when no target exists, this returns a new array. That is often desirable for immutable programming, but it is worth knowing.

### **Approach 4: Count and shift elements in place**

Correct – Best stable in-place approach

```javascript
const moveToEnd = (arr, element) => {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === element) {
      count++;
    } else {
      arr[i - count] = arr[i];
    }
  }

  for (let i = arr.length - count; i < arr.length; i++) {
    arr[i] = element;
  }

  return arr;
};
```

This is a particularly good solution.

**How it works:**

Suppose:

```javascript
[2, 1, 2, 3, 4];
```

First pass:

| Index | Value | Count | Action           |
| ----- | ----- | ----- | ---------------- |
| 0     | 2     | 1     | Skip             |
| 1     | 1     | 1     | Write at index 0 |
| 2     | 2     | 2     | Skip             |
| 3     | 3     | 2     | Write at index 1 |
| 4     | 4     | 2     | Write at index 2 |

After the first pass:

```javascript
[1, 3, 4, 3, 4];
```

The first three positions now contain the non-target elements in their original order.

Second pass fills the remaining positions:

```javascript
[1, 3, 4, 2, 2];
```

**Complexity:**

- Time: O(N).
- Auxiliary space: O(1).
- Mutates the original array.
- Preserves relative order of non-target elements.

The temporary duplicate values during the first pass are harmless because the remaining positions are overwritten.

### **Approach 5: Using&#x20;**`reduce()`

Correct

```javascript
const moveToEnd = (arr, element) => {
  const result = arr.reduce(
    (acc, curr) => {
      if (curr === element) {
        acc.count++;
      } else {
        acc.nonElementItems.push(curr);
      }

      return acc;
    },
    {
      nonElementItems: [],
      count: 0,
    },
  );

  return [...result.nonElementItems, ...Array(result.count).fill(element)];
};
```

**Explanation:**

- `reduce()` collects non-target elements.
- It counts target occurrences.
- Finally, it appends the target elements.

**Complexity:**

- Time: O(N).
- Space: O(N).
- Does not mutate the original array.
- Preserves non-target element order.

This is correct, but `filter()` is simpler when you only need to separate matching and non-matching elements.

### **Approach 6: Using&#x20;**`forEach()`

Correct

```javascript
const moveToEnd = (arr, element) => {
  const nonElementItems = [];
  const targetItems = [];

  arr.forEach((item) => {
    if (item === element) {
      targetItems.push(item);
    } else {
      nonElementItems.push(item);
    }
  });

  return [...nonElementItems, ...targetItems];
};
```

**Explanation:**

We create two arrays:

1. Non-target elements.
2. Target elements.

Then concatenate them.

**Complexity:**

- Time: O(N).
- Space: O(N).
- Does not mutate the original array.
- Preserves the order of both groups.

This is readable and easy to maintain.

### **Approach 7: Using&#x20;**`map()`**&#x20;and&#x20;**`filter()`

Has a correctness bug

Your implementation:

```javascript
const moveToEnd = (arr, element) => {
  let nonElementItems = arr
    .map((item) => (item === element ? null : item))
    .filter((item) => item !== null);

  let targetItems = arr.filter((item) => item === element);

  return nonElementItems.concat(targetItems);
};
```

**Problem:** You use `null` as a marker for target elements.

What if the original array contains `null`?

```javascript
const arr = [1, null, 2, 2, 3];
```

Your implementation removes the original `null`, even though it is not the target.

A corrected version:

```javascript
function moveToEnd(arr, target) {
  const nonTarget = arr.filter((item) => item !== target);
  const targets = arr.filter((item) => item === target);

  return [...nonTarget, ...targets];
}
```

This is correct but traverses the array twice.

- Time: O(N).
- Space: O(N).
- Does not mutate the original array.
- Preserves non-target order.

### **Approach 8: Using&#x20;**`splice()`**&#x20;and&#x20;**`push()`

Not recommended

```javascript
const moveToEnd = (arr, element) => {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === element) {
      arr.splice(i, 1);
      count++;
      i--;
    }
  }

  while (count--) {
    arr.push(element);
  }
};
```

**Problems:**

- `splice()` shifts array elements after every removal.
- Repeated removals can make the algorithm O(N²).
- The function does not return the modified array.

Your `i--` correctly compensates for the shifting caused by `splice()`, but it does not solve the performance issue.

The two-pointer swap or count-and-shift implementation is preferable.

## **6. Comparison of all approaches**

| Approach            | Time  | Auxiliary space | Stable?             | Mutates input? |
| ------------------- | ----- | --------------- | ------------------- | -------------- |
| Two pointers / swap | O(N)  | O(1)            | No                  | Yes            |
| Splice + push       | O(N²) | O(1)            | Generally no        | Yes            |
| Filter + spread     | O(N)  | O(N)            | Yes                 | No             |
| Count + shift       | O(N)  | O(1)            | Yes                 | Yes            |
| Reduce              | O(N)  | O(N)            | Yes                 | No             |
| ForEach             | O(N)  | O(N)            | Yes                 | No             |
| Map + filter        | O(N)  | O(N)            | Yes, when corrected | No             |
| Repeated splice     | O(N²) | O(1)            | Yes for non-targets | Yes            |

## **7. Which implementation should you choose?**

Best for the original problem

**Two-pointer swap**

O(N) time and O(1) auxiliary space. Use when non-target ordering does not matter.

Best stable in-place solution

**Count and shift**

O(N) time and O(1) auxiliary space. Preserves the order of non-target elements.

Best immutable solution

**Filter and spread**

O(N) time and O(N) space. Easy to read and does not modify the original array.

# **8. Important edge cases**

| Input         | Target | Expected output |
| ------------- | ------ | --------------- |
| `[]`          | `2`    | `[]`            |
| `[2]`         | `2`    | `[2]`           |
| `[1]`         | `2`    | `[1]`           |
| `[2,2,2]`     | `2`    | `[2,2,2]`       |
| `[1,2,3]`     | `2`    | `[1,3,2]`       |
| `[1,3,4]`     | `2`    | `[1,3,4]`       |
| `[2,1,2,3,2]` | `2`    | `[1,3,2,2,2]`   |

Remember: With the unstable two-pointer solution, the order of non-target elements can differ from the examples in this table. The table shows valid outputs.

# **9. Senior-level interview follow-ups**

These are useful extensions of the problem:

1. Preserve the relative order of all non-target elements.
2. Return a new array without modifying the original.
3. Move multiple target values to the end.
4. Move target elements to the beginning instead.
5. Move all zeroes to the end while preserving order.
6. Perform the operation on a very large array.
7. Move elements based on a custom comparison function.
8. Return the number of target elements moved.
9. Handle `NaN`, `null`, and `undefined` correctly.
10. Implement the operation as a streaming transformation.

## **10. Interview takeaways**

- Two pointers are ideal when order does not matter.
- Count-and-shift is ideal when stable ordering and in-place mutation are required.
- `filter()` is ideal for immutable transformations.
- Avoid repeated `splice()` inside loops when processing large arrays.
- Always clarify whether the interviewer requires stable ordering.
- Use strict equality (`===`) when comparing target values unless different equality semantics are explicitly required.

**My recommendation:** Practise both the two-pointer swap and count-and-shift implementations. The difference between O(1) auxiliary space and stable ordering is the most important interview concept in this problem.

# **Move Element To End – 10 Advanced Interview Variations**

We'll cover each variation with the problem statement, key idea, JavaScript implementation, complexity, and important edge cases.

## **1. Preserve the relative order of all non-target elements**

**Problem:** Move all occurrences of the target to the end while keeping the remaining elements in their original order.

**Input:**

```javascript
const arr = [2, 1, 2, 3, 4, 2, 5];
const target = 2;
```

**Output:**

```javascript
[1, 3, 4, 5, 2, 2, 2];
```

**Approach:** Count target occurrences and shift non-target elements toward the beginning.

```javascript
function moveElementToEnd(arr, target) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      count++;
    } else {
      arr[i - count] = arr[i];
    }
  }

  for (let i = arr.length - count; i < arr.length; i++) {
    arr[i] = target;
  }

  return arr;
}
```

**Complexity:**

- Time: O(N).
- Auxiliary space: O(1).
- Mutates the original array.

**Interview takeaway:** This is the optimal stable in-place solution for this problem.

## **2. Return a new array without modifying the original**

**Problem:** Move target elements to the end, but preserve the original array.

**Input:**

```javascript
const arr = [2, 1, 2, 3, 4, 2];
const target = 2;
```

**Output:**

```javascript
[1, 3, 4, 2, 2, 2];
```

**Approach:** Use `filter()` to separate matching and non-matching elements.

```javascript
function moveElementToEndImmutable(arr, target) {
  const nonTargets = arr.filter((item) => item !== target);
  const targets = arr.filter((item) => item === target);

  return [...nonTargets, ...targets];
}
```

**Complexity:**

- Time: O(N).
- Auxiliary space: O(N).
- Original array remains unchanged.

**Interview takeaway:** This is useful in React and Redux because immutable updates help make state changes predictable.

## **3. Move multiple target values to the end**

**Problem:** Move multiple specified values to the end.

**Input:**

```javascript
const arr = [1, 2, 3, 4, 2, 5, 3, 6];
const targets = [2, 3];
```

**Output:**

```javascript
[1, 4, 5, 6, 2, 3, 2, 3];
```

**Approach:** Use a `Set` for efficient target lookup.

```javascript
function moveMultipleElementsToEnd(arr, targets) {
  const targetSet = new Set(targets);

  const nonTargets = [];
  const matchedTargets = [];

  for (const item of arr) {
    if (targetSet.has(item)) {
      matchedTargets.push(item);
    } else {
      nonTargets.push(item);
    }
  }

  return [...nonTargets, ...matchedTargets];
}
```

**Complexity:**

- Time: O(N + M) expected, where M is the number of specified targets.
- Space: O(N + M).

**Important:** `Set` uses SameValueZero equality. This means it treats `NaN` as equal to `NaN`, unlike `===`.

## **4. Move target elements to the beginning instead**

**Problem:** Move all target occurrences to the beginning while preserving the relative order of both groups.

**Input:**

```javascript
const arr = [1, 2, 3, 2, 4, 2];
const target = 2;
```

**Output:**

```javascript
[2, 2, 2, 1, 3, 4];
```

**Approach:** Collect target and non-target elements separately.

```javascript
function moveElementToBeginning(arr, target) {
  const targets = [];
  const nonTargets = [];

  for (const item of arr) {
    if (item === target) {
      targets.push(item);
    } else {
      nonTargets.push(item);
    }
  }

  return [...targets, ...nonTargets];
}
```

**Complexity:**

- Time: O(N).
- Space: O(N).
- Preserves relative ordering.
- Does not mutate the original.

**In-place alternative:** You can adapt the count-and-shift approach, but preserving the order of both groups in-place is more complicated. A simple two-array implementation is usually clearer.

## **5. Move all zeroes to the end while preserving order**

**Problem:** Move all zeroes to the end without changing the relative order of non-zero elements.

**Input:**

```javascript
const arr = [0, 1, 0, 3, 12];
```

**Output:**

```javascript
[1, 3, 12, 0, 0];
```

**Approach:** Use a write pointer.

```javascript
function moveZeroes(arr) {
  let write = 0;

  for (let read = 0; read < arr.length; read++) {
    if (arr[read] !== 0) {
      arr[write] = arr[read];
      write++;
    }
  }

  while (write < arr.length) {
    arr[write] = 0;
    write++;
  }

  return arr;
}
```

**Dry run:**

Input: `[0, 1, 0, 3, 12]`

**0**

Index 0

**1**

Index 1

**0**

Index 2

**3**

Index 3

**12**

Index 4

After moving non-zero values forward

**1**

Index 0

**3**

Index 1

**12**

Index 2

**0**

Index 3

**0**

Index 4

**Complexity:**

- Time: O(N).
- Auxiliary space: O(1).
- Mutates the original array.
- Stable for non-zero elements.

**Important:** Use `!== 0` rather than a truthiness check. Negative numbers and other non-zero values must be preserved.

## **6. Perform the operation on a very large array**

**Problem:** Move target elements to the end of an array containing millions of elements.

**Key considerations:**

- Avoid `splice()` inside a loop.
- Avoid unnecessary intermediate arrays.
- Prefer a single pass.
- Consider whether stable ordering is required.
- Consider memory usage and whether the array can be modified.

### **In-place solution**

```javascript
function moveElementToEndLarge(arr, target) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      count++;
    } else {
      arr[i - count] = arr[i];
    }
  }

  for (let i = arr.length - count; i < arr.length; i++) {
    arr[i] = target;
  }

  return arr;
}
```

**Complexity:**

- Time: O(N).
- Auxiliary space: O(1).

### **If the array cannot fit in memory**

Use chunked processing:

1. Read input chunks.
2. Write non-target values to one output stream.
3. Count target values.
4. After the input ends, append the counted targets.

This requires temporary storage or a two-pass source when the output must contain non-targets before targets.

**Senior interview takeaway:** For large datasets, algorithmic complexity is only one consideration. Memory limits, disk I/O, backpressure, and whether the source can be read twice also matter.

## **7. Move elements based on a custom comparison function**

**Problem:** Move elements matching a custom condition to the end.

For example, move all even numbers to the end.

**Input:**

```javascript
const arr = [1, 2, 3, 4, 5, 6];
```

**Output:**

```javascript
[1, 3, 5, 2, 4, 6];
```

**Approach:** Accept a predicate function.

```javascript
function moveMatchingToEnd(arr, predicate) {
  const nonMatches = [];
  const matches = [];

  for (const item of arr) {
    if (predicate(item)) {
      matches.push(item);
    } else {
      nonMatches.push(item);
    }
  }

  return [...nonMatches, ...matches];
}

const result = moveMatchingToEnd([1, 2, 3, 4, 5, 6], (num) => num % 2 === 0);

console.log(result);
```

You can also use it for strings:

```javascript
const result = moveMatchingToEnd(
  ["apple", "banana", "avocado", "orange"],
  (str) => str.startsWith("a"),
);

// ["banana", "orange", "apple", "avocado"]
```

**Complexity:**

- Time: O(N × P), where P is predicate execution cost.
- Space: O(N).

**Senior interview consideration:** A predicate can throw an exception or have side effects. Ideally, it should be deterministic and side-effect-free.

## **8. Return the number of target elements moved**

**Problem:** Move target elements to the end and also return how many were moved.

**Input:**

```javascript
const arr = [2, 1, 2, 3, 2, 4];
const target = 2;
```

**Output:**

```javascript
{
  array: [1, 3, 4, 2, 2, 2],
  movedCount: 3
}
```

**Approach:**

```javascript
function moveElementToEndWithCount(arr, target) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      count++;
    } else {
      arr[i - count] = arr[i];
    }
  }

  for (let i = arr.length - count; i < arr.length; i++) {
    arr[i] = target;
  }

  return {
    array: arr,
    movedCount: count,
  };
}
```

**Complexity:**

- Time: O(N).
- Auxiliary space: O(1), excluding the returned wrapper object.

**Important:** Here, `movedCount` means the number of matching occurrences, not the number of elements whose physical index changed.

## **9. Handle&#x20;**`NaN`**,&#x20;**`null`**, and&#x20;**`undefined`**&#x20;correctly**

**Problem:** Move target values while handling JavaScript's special equality cases correctly.

Consider:

```javascript
const arr = [NaN, 1, null, undefined, NaN, 2];
```

If we want to move `NaN` to the end, this won't work:

```javascript
NaN === NaN; // false
```

### **Solution A: Use&#x20;**`Object.is()`

```javascript
function moveElementToEndByObjectIs(arr, target) {
  const nonTargets = [];
  const targets = [];

  for (const item of arr) {
    if (Object.is(item, target)) {
      targets.push(item);
    } else {
      nonTargets.push(item);
    }
  }

  return [...nonTargets, ...targets];
}
```

Example:

```javascript
moveElementToEndByObjectIs([NaN, 1, NaN, 2], NaN);

// [1, 2, NaN, NaN]
```

### **Solution B: Use&#x20;**`Object.is()`**&#x20;or a custom equality function**

```javascript
function moveElementToEndBy(arr, target, equals = Object.is) {
  const nonTargets = [];
  const targets = [];

  for (const item of arr) {
    if (equals(item, target)) {
      targets.push(item);
    } else {
      nonTargets.push(item);
    }
  }

  return [...nonTargets, ...targets];
}
```

Example:

```javascript
const result = moveElementToEndBy([NaN, null, undefined, 1, NaN], NaN);
```

**Equality comparison differences:**

| Comparison           | `NaN` matches itself? | `+0` equals `-0`? |
| -------------------- | --------------------- | ----------------- |
| `===`                | No                    | Yes               |
| `Object.is()`        | Yes                   | No                |
| `Set` / `includes()` | Yes                   | Yes               |

**Important:** `null` and `undefined` remain separate values under `Object.is()`.

## **10. Implement the operation as a streaming transformation**

**Problem:** Process a large or continuously arriving sequence without loading the entire input into memory.

Suppose values arrive one at a time:

```javascript
const input = [2, 1, 3, 2, 4, 2];
```

We want non-target elements first and target elements afterward.

**Key challenge:** We cannot immediately emit target elements because more non-target elements may arrive later.

For example:

```plaintext
Input: 2 → 1 → 3 → 2 → 4
```

We cannot safely output the first `2` until we know that no more non-target values will arrive.

### **Approach A: Async generator with buffering**

```javascript
async function* moveElementToEndStream(source, target) {
  const targets = [];

  for await (const item of source) {
    if (Object.is(item, target)) {
      targets.push(item);
    } else {
      yield item;
    }
  }

  for (const item of targets) {
    yield item;
  }
}
```

Usage:

```javascript
async function* source() {
  yield 2;
  yield 1;
  yield 3;
  yield 2;
  yield 4;
  yield 2;
}

async function main() {
  for await (const value of moveElementToEndStream(source(), 2)) {
    console.log(value);
  }
}

main();
```

Output:

```plaintext
1
3
4
2
2
2
```

**Complexity:**

- Time: O(N).
- Additional memory: O(K), where K is the number of target elements.
- Non-target elements can be emitted immediately.
- Target elements are buffered until the source finishes.

### **Approach B: Two-pass streaming**

If the source can be read twice:

1. First pass: output non-target elements.
2. Second pass: output target elements.

This avoids storing all matching elements in memory, but requires a replayable source.

### **Senior interview considerations**

- What happens if the stream never ends?
- What if the target buffer grows beyond available memory?
- How should backpressure be handled?
- What if the stream fails halfway through?
- Can the input be replayed?
- Is writing to temporary storage acceptable?

**Key limitation:** For an arbitrary one-pass stream, you cannot emit target elements immediately and still guarantee that every non-target element appears before them. You must buffer targets, delay output, or use external storage.

# **11. Final comparison**

| Variation         | Approach            | Time              | Auxiliary space |
| ----------------- | ------------------- | ----------------- | --------------- |
| Stable in-place   | Count and shift     | O(N)              | O(1)            |
| Immutable         | Filter              | O(N)              | O(N)            |
| Multiple targets  | Set + partition     | O(N + M) expected | O(N + M)        |
| Move to beginning | Two arrays          | O(N)              | O(N)            |
| Move zeroes       | Write pointer       | O(N)              | O(1)            |
| Very large array  | In-place compaction | O(N)              | O(1)            |
| Custom predicate  | Partition           | O(N × P)          | O(N)            |
| Return count      | Count and shift     | O(N)              | O(1)            |
| Special values    | Object.is           | O(N)              | O(N)            |
| Streaming         | Async generator     | O(N)              | O(K)            |

# **12. Senior interview questions to practise**

**Interview practice**

0/10 explored

1\. Why can't we immediately emit matching elements in a one-pass stream?

2\. How would you implement stable partitioning in-place?

3\. What is the difference between Object.is(), ===, and SameValueZero?

4\. How would you handle a target buffer that exceeds available memory?

5\. How would you support multiple predicates with a defined priority?

6\. How would you implement this for an asynchronous Node.js Readable stream?

7\. How would you preserve ordering across parallel processing workers?

8\. How would you handle a predicate that throws an exception?

9\. How would you implement this for millions of records stored in a database?

10\. How would you benchmark the swap and stable-compaction approaches?

**Most important concepts to master:** two pointers, stable partitioning, in-place compaction, equality semantics in JavaScript, and streaming/backpressure. These ideas transfer to many array, data-processing, and frontend interview problems.

# **Move Element To End – 10 Senior-Level Interview Follow-ups**

These questions go beyond basic array manipulation. They test algorithm design, streaming, memory management, concurrency, database processing, and JavaScript internals.

For each question, we'll cover:

1. Problem statement
2. Key concept
3. Algorithm and correctness
4. JavaScript implementation
5. Time and space complexity
6. Production trade-offs

## **1. Why can't we immediately emit matching elements in a one-pass stream?**

### **Problem statement**

Suppose values arrive continuously:

```javascript
[2, 1, 3, 2, 4, 2];
```

Target is `2`.

Expected output:

```javascript
[1, 3, 4, 2, 2, 2];
```

Why can't we immediately emit `2` when we encounter it?

### **Explanation**

Imagine processing this input:

```plaintext
Input: 2 → 1 → 3 → 2 → 4
```

When we receive the first `2`, we don't know whether another non-target value will arrive later.

If we immediately emit `2`, the output might become:

```plaintext
2 → 1 → 3 → 4
```

This violates the requirement that all non-target elements appear before target elements.

**Key concept: Deferred output**

- Emit non-target elements immediately.
- Store target elements temporarily.
- After the stream finishes, emit the buffered targets.

### **Implementation**

```javascript
async function* moveElementToEndStream(source, target) {
  const targets = [];

  for await (const item of source) {
    if (Object.is(item, target)) {
      targets.push(item);
    } else {
      yield item;
    }
  }

  for (const item of targets) {
    yield item;
  }
}
```

Usage:

```javascript
async function* source() {
  yield 2;
  yield 1;
  yield 3;
  yield 2;
  yield 4;
}

for await (const value of moveElementToEndStream(source(), 2)) {
  console.log(value);
}
```

Output:

```plaintext
1
3
4
2
2
```

### **Complexity**

- Time: O(N).
- Space: O(K), where K is the number of target elements.

### **Production trade-offs**

| Strategy               | Advantage                  | Disadvantage                                                            |
| ---------------------- | -------------------------- | ----------------------------------------------------------------------- |
| Buffer targets         | Simple, preserves ordering | Memory grows with target count                                          |
| Two-pass processing    | Low memory                 | Source must be replayable                                               |
| Temporary disk storage | Handles large buffers      | Disk I/O and cleanup                                                    |
| Unbounded stream       | Processes incrementally    | Cannot guarantee final ordering without potentially unbounded buffering |

**Senior interview takeaway:** This is a fundamental streaming constraint. Without buffering, replay, or external storage, you cannot guarantee stable partitioning for an arbitrary one-pass stream.

## **2. How would you implement stable partitioning in-place?**

### **Problem statement**

Move target elements to the end while preserving the order of non-target elements, without creating another array.

Input:

```javascript
[2, 1, 2, 3, 4, 2, 5];
```

Output:

```javascript
[1, 3, 4, 5, 2, 2, 2];
```

### **Key concept: Write pointer and compaction**

Use two variables:

- `read`: Reads each original element.
- `write`: Tracks where the next non-target element should be written.

Also maintain a count of targets.

### **Implementation**

```javascript
function stableMoveToEnd(arr, target) {
  let write = 0;
  let targetCount = 0;

  for (let read = 0; read < arr.length; read++) {
    if (arr[read] === target) {
      targetCount++;
    } else {
      arr[write++] = arr[read];
    }
  }

  while (write < arr.length) {
    arr[write++] = target;
  }

  return {
    array: arr,
    movedCount: targetCount,
  };
}
```

### **Dry run**

Input:

```javascript
[2, 1, 2, 3, 4];
```

| Read | Value | Write | Target count |
| ---- | ----- | ----- | ------------ |
| 0    | 2     | 0     | 1            |
| 1    | 1     | 1     | 1            |
| 2    | 2     | 1     | 2            |
| 3    | 3     | 2     | 2            |
| 4    | 4     | 3     | 2            |

After compaction:

```javascript
[1, 3, 4, 3, 4];
```

After filling the remaining positions:

```javascript
[1, 3, 4, 2, 2];
```

The temporary duplicate values are overwritten.

### **Why is it correct?**

At every iteration:

1. All positions before `write` contain the non-target elements encountered so far.
2. Their relative order is unchanged.
3. Every target encountered is counted.
4. After processing all elements, the remaining positions can safely be filled with the target.

### **Complexity**

- Time: O(N).
- Auxiliary space: O(1).

### **Production trade-offs**

- Mutates the input array.
- Requires writable array positions.
- Not suitable when another part of the application relies on the original array.
- A copy-based solution is preferable when immutability is required.

**Senior interview takeaway:** Stable in-place compaction is a reusable technique for removing duplicates, filtering arrays, moving zeroes, and compacting buffers.

## **3. What is the difference between&#x20;**`Object.is()`**,&#x20;**`===`**, and SameValueZero?**

This question tests JavaScript equality semantics.

### **Comparison**

| Values                   | `===` | `Object.is()` | SameValueZero |
| ------------------------ | ----- | ------------- | ------------- |
| `NaN`, `NaN`             | false | true          | true          |
| `+0`, `-0`               | true  | false         | true          |
| `null`, `null`           | true  | true          | true          |
| `undefined`, `undefined` | true  | true          | true          |
| `1`, `"1"`               | false | false         | false         |

### **A. Strict equality (**`===`**)**

```javascript
console.log(NaN === NaN); // false
console.log(+0 === -0); // true
console.log(5 === 5); // true
```

This is the usual choice for comparing primitive values when ordinary strict equality is intended.

### **B. Object.is()**

```javascript
console.log(Object.is(NaN, NaN)); // true
console.log(Object.is(+0, -0)); // false
console.log(Object.is(5, 5)); // true
```

Useful when you specifically need to distinguish positive and negative zero or recognize `NaN`.

### **C. SameValueZero**

This equality algorithm is used by:

- `Set`
- `Map` key comparison
- `Array.prototype.includes()`

Example:

```javascript
const values = new Set([NaN, +0]);

console.log(values.has(NaN)); // true
console.log(values.has(-0)); // true

console.log([NaN].includes(NaN)); // true
```

### **Applying it to our problem**

If we want to move `NaN` to the end:

```javascript
function moveTargetToEnd(arr, target) {
  const nonTargets = [];
  const targets = [];

  for (const item of arr) {
    if (Object.is(item, target)) {
      targets.push(item);
    } else {
      nonTargets.push(item);
    }
  }

  return [...nonTargets, ...targets];
}

console.log(moveTargetToEnd([NaN, 1, NaN, 2], NaN));

// [1, 2, NaN, NaN]
```

### **Production trade-offs**

Choose equality semantics deliberately:

- `===`: Most ordinary application comparisons.
- `Object.is()`: Special handling for `NaN` and signed zero.
- SameValueZero: Natural fit for `Set` and `Map`.

**Senior interview takeaway:** Never assume all JavaScript equality operations behave identically.

## **4. How would you handle a target buffer that exceeds available memory?**

### **Problem statement**

Suppose a stream contains 100 million records, and 60 million match the target.

Buffering every target in a JavaScript array could exhaust memory.

### **Key concept: External storage**

Instead of storing matching elements in RAM, write them to temporary storage.

Architecture:

**Input stream**

**Partition**

**Non-targets**

Output stream

**Targets**

Temporary storage

**Append stored targets**

**Final output**

### **Node.js implementation concept**

The following example uses two file streams and assumes the input records are newline-delimited text.

```javascript
const fs = require("node:fs");
const readline = require("node:readline");
const { once } = require("node:events");

async function writeWithBackpressure(stream, chunk) {
  if (!stream.write(chunk)) {
    await once(stream, "drain");
  }
}

async function partitionFile(inputPath, outputPath, target) {
  const targetPath = `${outputPath}.targets.tmp`;

  const input = fs.createReadStream(inputPath);
  const output = fs.createWriteStream(outputPath);
  const targets = fs.createWriteStream(targetPath);

  const rl = readline.createInterface({
    input,
    crlfDelay: Infinity,
  });

  try {
    for await (const line of rl) {
      if (line === target) {
        await writeWithBackpressure(targets, `${line}\n`);
      } else {
        await writeWithBackpressure(output, `${line}\n`);
      }
    }

    targets.end();
    await once(targets, "finish");

    const storedTargets = fs.createReadStream(targetPath);

    for await (const chunk of storedTargets) {
      await writeWithBackpressure(output, chunk);
    }

    output.end();
    await once(output, "finish");
  } catch (error) {
    rl.close();
    input.destroy(error);
    targets.destroy();
    output.destroy();
    throw error;
  }
}
```

This illustrates the approach; a production implementation should also coordinate stream errors, cleanup, cancellation, atomic publication, and temporary-file permissions.

### **Complexity**

- Time: O(N).
- RAM: O(B), where B is the bounded stream buffer size.
- Disk: O(K × average record size), where K is the number of matching records.

### **Production trade-offs**

| Option                 | Benefit                | Cost                       |
| ---------------------- | ---------------------- | -------------------------- |
| RAM buffer             | Fast                   | Memory exhaustion risk     |
| Temporary files        | Handles large datasets | Disk I/O                   |
| Database staging table | Durable and queryable  | Database overhead          |
| Two-pass source        | Little buffering       | Requires replayable source |

**Senior interview takeaway:** When data exceeds memory, change the storage strategy rather than trying to optimize the array further.

## **5. How would you support multiple predicates with a defined priority?**

### **Problem statement**

Move elements into different groups based on priority.

Example rules:

1. Negative numbers: first.
2. Positive even numbers: second.
3. Positive odd numbers: third.
4. Zero: last.

Input:

```javascript
[-2, 3, 0, 4, -1, 5, 2];
```

Output:

```javascript
[-2, -1, 4, 2, 3, 5, 0];
```

### **Key concept: Stable multi-way partitioning**

Evaluate predicates in priority order. Put each element into the first matching group.

### **Implementation**

```javascript
function stableMultiPartition(arr, rules) {
  const groups = rules.map(() => []);
  const unmatched = [];

  for (const item of arr) {
    let matched = false;

    for (let i = 0; i < rules.length; i++) {
      if (rules[i].predicate(item)) {
        groups[i].push(item);
        matched = true;
        break;
      }
    }

    if (!matched) {
      unmatched.push(item);
    }
  }

  return groups.flat().concat(unmatched);
}
```

Usage:

```javascript
const rules = [
  { predicate: (n) => n < 0 },
  { predicate: (n) => n > 0 && n % 2 === 0 },
  { predicate: (n) => n > 0 && n % 2 !== 0 },
  { predicate: (n) => n === 0 },
];

console.log(stableMultiPartition([-2, 3, 0, 4, -1, 5, 2], rules));
```

Output:

```javascript
[-2, -1, 4, 2, 3, 5, 0];
```

### **Why does it preserve order?**

Each item is appended to its group in input order. Flattening the groups in priority order preserves the relative order within each group.

### **Complexity**

Let:

- N = number of elements.
- P = number of predicates.

Time: O(N × P) in the worst case.

Space: O(N + P).

### **Production trade-offs**

- Predicate order matters.
- Predicates should ideally be pure and deterministic.
- A single element belongs to the first matching group.
- For many fixed categories, a lookup table or classification function may be more efficient.

**Senior interview takeaway:** Stable multi-way partitioning generalizes the two-group partitioning problem.

## **6. How would you implement this for an asynchronous Node.js Readable stream?**

### **Problem statement**

Process data arriving asynchronously through a Node.js `Readable` stream.

Requirements:

- Don't load the entire input into memory.
- Preserve non-target order.
- Emit targets after all non-target elements.
- Respect backpressure.

### **Key concept**

Use async iteration over the readable stream and a writable stream for target storage.

For simplicity, the following implementation accepts an async iterable and returns an async generator:

```javascript
async function* moveReadableToEnd(readable, target) {
  const targets = [];

  for await (const item of readable) {
    if (Object.is(item, target)) {
      targets.push(item);
    } else {
      yield item;
    }
  }

  for (const item of targets) {
    yield item;
  }
}
```

Usage with a Node.js `Readable`:

```javascript
const { Readable } = require("node:stream");

async function main() {
  const readable = Readable.from([2, 1, 3, 2, 4, 2]);

  for await (const value of moveReadableToEnd(readable, 2)) {
    console.log(value);
  }
}

main().catch(console.error);
```

### **What about backpressure?**

Async iteration naturally allows the consumer to control how quickly it requests the next item.

For a production pipeline, use `stream.pipeline()` and bounded intermediate storage rather than collecting an unlimited number of targets.

### **Complexity**

- Time: O(N).
- Target buffer: O(K).
- Output buffering: controlled by the consumer and stream implementation.

### **Production trade-offs**

- Async iteration simplifies error propagation.
- A slow consumer naturally slows input consumption.
- An unbounded target buffer remains a memory risk.
- Use temporary storage for high-volume streams.
- Handle cancellation using stream destruction or an `AbortSignal`.

**Senior interview takeaway:** Backpressure controls the rate of data flow; it does not eliminate the memory needed to defer target elements.

## **7. How would you preserve ordering across parallel processing workers?**

### **Problem statement**

Suppose 100,000 records are processed by four workers.

Workers may finish at different speeds.

Input:

```plaintext
A, B, C, D
```

Completion order:

```plaintext
Worker 2: B
Worker 4: D
Worker 1: A
Worker 3: C
```

If results are emitted immediately, the original order is lost.

### **Key concept: Sequence numbers**

Assign each record its original index.

```javascript
const jobs = [
  { index: 0, value: "A" },
  { index: 1, value: "B" },
  { index: 2, value: "C" },
  { index: 3, value: "D" },
];
```

Workers return:

```javascript
[
  { index: 1, result: "B" },
  { index: 3, result: "D" },
  { index: 0, result: "A" },
  { index: 2, result: "C" },
];
```

Restore order:

```javascript
function restoreOrder(results) {
  return results.sort((a, b) => a.index - b.index).map((item) => item.result);
}
```

Output:

```javascript
["A", "B", "C", "D"];
```

### **Applying this to target partitioning**

You need two independent ordering guarantees:

1. Preserve original order among non-target elements.
2. Preserve original order among target elements.

Classify each item and attach its original index:

```javascript
function stablePartitionParallelResults(results) {
  return results
    .sort((a, b) => a.index - b.index)
    .reduce(
      (groups, item) => {
        if (item.isTarget) {
          groups.targets.push(item.value);
        } else {
          groups.nonTargets.push(item.value);
        }

        return groups;
      },
      {
        nonTargets: [],
        targets: [],
      },
    );
}
```

Then:

```javascript
const groups = stablePartitionParallelResults(results);

const output = [...groups.nonTargets, ...groups.targets];
```

### **Complexity**

- Sorting: O(N log N).
- Space: O(N).

An optimized coordinator can use a bounded reorder buffer and a sequence counter instead of sorting all results.

### **Production trade-offs**

- Sequence numbers allow deterministic output.
- Workers must report completion or failure for each assigned job.
- A slow worker can delay output behind later completed jobs.
- Bound the number of outstanding jobs and buffered results.
- For retries, use job IDs and idempotent processing to avoid duplicate results.

**Senior interview takeaway:** Parallel execution does not guarantee ordered completion. Ordering must be explicitly coordinated.

## **8. How would you handle a predicate that throws an exception?**

### **Problem statement**

Consider:

```javascript
const values = [1, 2, 3, 4, 5];

const predicate = (value) => {
  if (value === 3) {
    throw new Error("Invalid value");
  }

  return value % 2 === 0;
};
```

What should happen if the predicate fails halfway through?

### **Key concept: Define failure semantics**

There are three common policies:

1. Fail fast: Stop immediately and propagate the error.
2. Collect errors: Continue processing and return errors separately.
3. Treat errors as non-matches: Continue, but record the failure.

For predictable production behavior, I prefer collecting errors when processing independent records.

### **Implementation: Collect errors**

```javascript
function partitionWithErrors(arr, predicate) {
  const matches = [];
  const nonMatches = [];
  const errors = [];

  for (let i = 0; i < arr.length; i++) {
    try {
      if (predicate(arr[i], i)) {
        matches.push(arr[i]);
      } else {
        nonMatches.push(arr[i]);
      }
    } catch (error) {
      errors.push({
        index: i,
        value: arr[i],
        error,
      });
    }
  }

  return {
    matches,
    nonMatches,
    errors,
  };
}
```

Usage:

```javascript
const result = partitionWithErrors([1, 2, 3, 4, 5], (value) => {
  if (value === 3) {
    throw new Error("Invalid value");
  }

  return value % 2 === 0;
});
```

Result conceptually:

```javascript
{
  matches: [2, 4],
  nonMatches: [1, 5],
  errors: [
    {
      index: 2,
      value: 3,
      error: Error("Invalid value")
    }
  ]
}
```

### **Complexity**

- Time: O(N × P), where P is predicate cost.
- Space: O(N) worst case, including error records.

### **Production trade-offs**

| Policy              | Suitable situation               |
| ------------------- | -------------------------------- |
| Fail fast           | Financial or critical validation |
| Collect errors      | Batch imports                    |
| Skip failed records | Non-critical data pipelines      |
| Retry               | Temporary external failures      |

**Important:** A predicate with side effects may partially change external state before throwing. Catching an exception does not automatically roll back those side effects.

**Senior interview takeaway:** Error handling is part of algorithm design. Define whether partial results are valid before implementing recovery.

## **9. How would you implement this for millions of records stored in a database?**

### **Problem statement**

Suppose a database contains 10 million records.

Move all records matching a condition to the end of the result set.

For example:

```plaintext
Records:
1, 2, 3, 4, 5, 6

Target:
status = 'ARCHIVED'
```

### **Key concept: Database ordering**

A database does not guarantee row order unless you explicitly specify `ORDER BY`.

If you need to preserve the original order, use a stable ordering column such as:

- `created_at` plus a unique ID.
- A sequence number.
- An existing position column.

### **SQL solution**

```sql
SELECT *
FROM records
ORDER BY
  CASE
    WHEN status = 'ARCHIVED' THEN 1
    ELSE 0
  END,
  created_at,
  id;
```

This does three things:

1. Non-archived records appear first.
2. Archived records appear afterward.
3. Within each group, records preserve the specified order.

### **Alternative: Separate queries**

```sql
SELECT *
FROM records
WHERE status <> 'ARCHIVED'
ORDER BY created_at, id;
```

Then:

```sql
SELECT *
FROM records
WHERE status = 'ARCHIVED'
ORDER BY created_at, id;
```

The application can consume the two result streams sequentially.

### **Important database considerations**

- Add suitable indexes for filter and ordering columns.
- Use cursor-based pagination for large result sets.
- Avoid loading all records into application memory.
- Use a stable snapshot or transaction when consistency matters.
- Consider how concurrent inserts and updates affect the result.
- Use `IS DISTINCT FROM` or explicit null handling when SQL NULL semantics matter.

### **Complexity**

The exact cost depends on indexes and the query plan.

- With a suitable index: potentially close to O(N) for reading ordered records.
- Without suitable indexes: sorting may require O(N log N) work and temporary storage.
- Application memory: bounded by the page or stream buffer.

### **Production trade-offs**

For a read-only requirement, `ORDER BY CASE` is usually preferable.

If the requirement is to physically reorder records in the database, that is a different problem. Updating a position column introduces concurrency, uniqueness, and transaction concerns.

**Senior interview takeaway:** For database-sized datasets, push filtering and ordering to the database rather than transferring millions of rows to JavaScript unnecessarily.

## **10. How would you benchmark the swap and stable-compaction approaches?**

### **Problem statement**

Compare:

- Two-pointer swap.
- Stable count-and-shift.

Both have O(N) time complexity, but their actual performance may differ.

### **Implementations**

```javascript
function moveBySwap(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    if (arr[left] === target) {
      [arr[left], arr[right]] = [arr[right], arr[left]];
      right--;
    } else {
      left++;
    }
  }

  return arr;
}

function moveByCompaction(arr, target) {
  let write = 0;
  let count = 0;

  for (let read = 0; read < arr.length; read++) {
    if (arr[read] === target) {
      count++;
    } else {
      arr[write++] = arr[read];
    }
  }

  while (write < arr.length) {
    arr[write++] = target;
  }

  return arr;
}
```

### **Benchmark methodology**

Test different input distributions:

| Dataset             | Target frequency |
| ------------------- | ---------------- |
| No targets          | 0%               |
| Few targets         | 1%               |
| Balanced            | 50%              |
| Mostly targets      | 90%              |
| All targets         | 100%             |
| Random distribution | Variable         |

Why?

The two-pointer approach performs different numbers of swaps depending on where targets appear. The compaction approach always performs a forward scan and a fill phase.

### **Benchmark code**

```javascript
const { performance } = require("node:perf_hooks");

function benchmark(fn, input, target, iterations = 5) {
  // Warm-up
  for (let i = 0; i < 3; i++) {
    fn(input.slice(), target);
  }

  const times = [];

  for (let i = 0; i < iterations; i++) {
    const copy = input.slice();

    const start = performance.now();

    fn(copy, target);

    const end = performance.now();

    times.push(end - start);
  }

  times.sort((a, b) => a - b);

  return {
    medianMs: times[Math.floor(times.length / 2)],
    minMs: times[0],
    maxMs: times[times.length - 1],
  };
}

const input = Array.from({ length: 1_000_000 }, (_, i) =>
  i % 4 === 0 ? 2 : i,
);

console.log("Swap:", benchmark(moveBySwap, input, 2));
console.log("Compaction:", benchmark(moveByCompaction, input, 2));
```

### **What should we measure?**

1. Median execution time.
2. Minimum and maximum execution time.
3. Memory allocation and garbage collection.
4. CPU utilization.
5. Behavior across different target frequencies.
6. Correctness and stability.

### **Important benchmarking rules**

- Use the same input distribution.
- Give each run a fresh copy.
- Warm up functions before measuring.
- Run multiple iterations.
- Avoid logging inside the measured loop.
- Benchmark in the same Node.js version and environment.
- Don't assume the fastest result from one run is representative.

### **Production trade-offs**

| Factor          | Two-pointer swap | Stable compaction   |
| --------------- | ---------------- | ------------------- |
| Time complexity | O(N)             | O(N)                |
| Auxiliary space | O(1)             | O(1)                |
| Stable ordering | No               | Yes                 |
| Memory writes   | Swaps            | Compaction and fill |
| Best use        | Order irrelevant | Order matters       |

**Senior interview takeaway:** Complexity tells you how an algorithm scales; benchmarking tells you how it behaves on actual workloads.

# **Final revision sheet**

| #   | Question                   | Main concept                              |
| --- | -------------------------- | ----------------------------------------- |
| 1   | Immediate streaming output | Deferred output and buffering             |
| 2   | Stable in-place partition  | Read/write pointers                       |
| 3   | JavaScript equality        | SameValue, strict equality, SameValueZero |
| 4   | Memory exhaustion          | External storage                          |
| 5   | Multiple predicates        | Stable multi-way partition                |
| 6   | Node.js Readable           | Async iteration and backpressure          |
| 7   | Parallel workers           | Sequence numbers and reorder buffer       |
| 8   | Predicate exceptions       | Failure policies                          |
| 9   | Database records           | SQL ordering and pagination               |
| 10  | Benchmarking               | Workload-based performance measurement    |

## **Five concepts worth remembering for senior interviews**

1. **Algorithm correctness:** Explain the invariant before writing code.
2. **Memory management:** O(N) memory can be unacceptable for large streams.
3. **Ordering:** Parallel execution and streaming do not automatically preserve order.
4. **JavaScript behavior:** Equality semantics can introduce subtle bugs.
5. **Production engineering:** Backpressure, retries, cancellation, errors, and observability matter as much as Big-O complexity.

A particularly useful interview distinction is that **stable in-place partitioning, parallel ordered processing, and one-pass streaming partitioning are three different challenges**. They share the same goal but have different memory and coordination constraints.

# **Common Characters in Two Strings — 8 Interview Follow-ups**

We'll use these definitions:

- **Unique common characters:** Each common character appears once.
- **Preserve original order:** Follow the order in the first string unless stated otherwise.
- **Frequency intersection:** Include each character the minimum number of times it occurs in either string.

## **1. Find all common unique characters**

**Problem:** Return every distinct character that appears in both strings.

**Input:**

```javascript
s1 = "programming";
s2 = "gaming";
```

**Output:**

```javascript
["g", "a", "m", "i", "n"];
```

### **Optimized solution**

```javascript
function commonUniqueChars(s1, s2) {
  const set2 = new Set(s2);
  const result = new Set();

  for (const char of s1) {
    if (set2.has(char)) {
      result.add(char);
    }
  }

  return [...result];
}

console.log(commonUniqueChars("programming", "gaming"));
```

**Explanation:**

1. Create a Set from the second string.
2. Iterate through the first string.
3. Check whether each character exists in the Set.
4. Add matching characters to the result Set.
5. Convert the result Set into an array.

The result Set automatically removes duplicates.

**Complexity:**

- Time: O(N + M) expected.
- Auxiliary space: O(M + K), where K is the number of unique common characters.

## **2. Find common characters while preserving original order**

**Problem:** Return common characters in the order they appear in the first string.

**Input:**

```javascript
s1 = "banana";
s2 = "ananas";
```

**Output:**

```javascript
["a", "n"];
```

Here, we want unique common characters while preserving their first occurrence in `s1`.

### **Implementation**

```javascript
function commonCharsInOrder(s1, s2) {
  const set2 = new Set(s2);
  const seen = new Set();
  const result = [];

  for (const char of s1) {
    if (set2.has(char) && !seen.has(char)) {
      result.push(char);
      seen.add(char);
    }
  }

  return result;
}

console.log(commonCharsInOrder("banana", "ananas"));
// ["b"]?
```

**Correction to the example:** `b` is not present in `"ananas"`. The actual output is:

```javascript
["a", "n"];
```

Why?

- First `b`: not common.
- First `a`: common, add it.
- First `n`: common, add it.
- Remaining occurrences are duplicates.

**Complexity:**

- Time: O(N + M) expected.
- Auxiliary space: O(M + K).

**Important interview distinction:** If the interviewer wants every matching occurrence rather than unique characters, remove the `seen` Set.

## **3. Find common characters including their minimum frequencies**

**Problem:** Return common characters with the minimum frequency found in either string.

This is called a **multiset intersection**.

**Input:**

```javascript
s1 = "aabbbc";
s2 = "abbdd";
```

**Output:**

```javascript
["a", "b", "b"];
```

Frequency comparison:

| Character | s1 frequency | s2 frequency | Result |
| --------- | ------------ | ------------ | ------ |
| a         | 2            | 1            | 1      |
| b         | 3            | 2            | 2      |
| c         | 1            | 0            | 0      |
| d         | 0            | 2            | 0      |

### **Implementation**

```javascript
function commonCharsWithFrequency(s1, s2) {
  const frequency = new Map();

  // Count characters in the first string.
  for (const char of s1) {
    frequency.set(char, (frequency.get(char) || 0) + 1);
  }

  const result = [];

  // Consume matching occurrences from the frequency map.
  for (const char of s2) {
    const count = frequency.get(char) || 0;

    if (count > 0) {
      result.push(char);
      frequency.set(char, count - 1);
    }
  }

  return result;
}

console.log(commonCharsWithFrequency("aabbbc", "abbdd"));
// ["a", "b", "b"]
```

**Why does this work?**

Each matching occurrence consumes one available occurrence from the first string.

Once its frequency reaches zero, additional occurrences cannot match.

**Complexity:**

- Time: O(N + M) expected.
- Auxiliary space: O(K), where K is the number of distinct characters in `s1`.
- Output space: O(R), where R is the number of matching occurrences.

**Alternative:** Build frequency maps for both strings, then iterate over one map and append `Math.min(count1, count2)` occurrences. That is useful when you need to report the frequencies explicitly.

## **4. Handle case-insensitive Unicode comparison**

**Problem:** Compare characters without case sensitivity while handling Unicode normalization.

For example:

```javascript
s1 = "École";
s2 = "éCOLE";
```

Expected result:

```javascript
["é", "c", "o", "l", "e"];
```

Unicode has an important complication: visually identical characters can have different underlying representations.

For example, `é` can be represented as:

- One code point: `\u00E9`
- Two code points: `e` followed by `\u0301` (combining acute accent)

### **Implementation**

```javascript
function normalizeChar(char) {
  return char.normalize("NFC").toLowerCase().normalize("NFC");
}

function commonUnicodeChars(s1, s2) {
  const set2 = new Set(Array.from(s2, normalizeChar));

  const result = new Set();

  for (const char of Array.from(s1, normalizeChar)) {
    if (set2.has(char)) {
      result.add(char);
    }
  }

  return [...result];
}

console.log(commonUnicodeChars("École", "éCOLE"));
```

**Explanation:**

1. Normalize characters using NFC.
2. Convert characters to lowercase.
3. Normalize again.
4. Compare normalized values using a Set.

**Important Unicode considerations:**

- `toLowerCase()` is not full Unicode case folding.
- Some languages have context-sensitive or multi-character case mappings.
- `Intl.Segmenter` can be used when comparison must operate on user-perceived characters (grapheme clusters), rather than Unicode code points.
- Locale-specific rules may require `toLocaleLowerCase(locale)`.

For production-grade multilingual matching, define the normalization and case-folding rules explicitly rather than assuming lowercase conversion handles every language.

**Complexity:** O(N + M) expected, excluding the implementation-dependent cost of Unicode normalization and case conversion.

## **5. Solve this when both strings are extremely large**

**Problem:** Suppose each string contains billions of characters and cannot fit comfortably in memory.

A normal solution:

```javascript
const set = new Set(s1);
```

might consume too much memory.

### **Approach A: Process data in chunks**

If one string can be processed and stored in a compact representation, build a frequency index or character-presence index incrementally.

For a known, bounded character alphabet, a fixed-size bitmap or frequency array can be sufficient.

For an unrestricted Unicode alphabet, use an external index such as a disk-backed database or partitioned files.

### **Approach B: External partitioning**

1. Read the first string in chunks.
2. Partition characters by a deterministic hash.
3. Write partitions to disk.
4. Process the second string using the same partitioning scheme.
5. Compare matching partitions independently.
6. Combine the results.

This avoids holding both entire strings in memory.

### **Approach C: Distributed processing**

For data distributed across machines:

- Partition characters using a consistent hash function.
- Send matching partitions to the same worker.
- Compute the intersection locally.
- Combine worker results.

### **Complexity considerations**

| Approach                 | Memory                    | Main trade-off                     |
| ------------------------ | ------------------------- | ---------------------------------- |
| JavaScript Set           | O(K)                      | Fast, potentially memory-intensive |
| Fixed bitmap             | O(1) for bounded alphabet | Requires known character range     |
| Disk partitioning        | Bounded RAM               | Disk I/O overhead                  |
| Distributed partitioning | Distributed memory        | Network and coordination overhead  |

**Senior-level takeaway:** When data exceeds memory, change the processing architecture rather than merely optimizing the inner loop.

## **6. Find common characters across 100 strings**

**Problem:** Find characters that appear in every one of 100 strings.

Example:

```javascript
const strings = ["programming", "gaming", "amazing", "diagram"];
```

Output:

```javascript
["a", "g", "m", "i"];
```

### **Optimized approach: Set intersection**

Instead of repeatedly comparing every pair, start with the unique characters from the first string and progressively remove characters absent from subsequent strings.

```javascript
function commonAcrossStrings(strings) {
  if (strings.length === 0) return [];

  const common = new Set(strings[0]);

  for (let i = 1; i < strings.length; i++) {
    const current = new Set(strings[i]);

    for (const char of common) {
      if (!current.has(char)) {
        common.delete(char);
      }
    }

    if (common.size === 0) {
      break;
    }
  }

  return [...common];
}

const strings = ["programming", "gaming", "amazing", "diagram"];

console.log(commonAcrossStrings(strings));
```

Output:

```javascript
["a", "g", "m", "i"];
```

### **Optimization**

If strings have very different lengths, start with the shortest string:

```javascript
function commonAcrossStrings(strings) {
  if (strings.length === 0) return [];

  const sorted = [...strings].sort((a, b) => a.length - b.length);

  const common = new Set(sorted[0]);

  for (let i = 1; i < sorted.length; i++) {
    const current = new Set(sorted[i]);

    for (const char of common) {
      if (!current.has(char)) {
        common.delete(char);
      }
    }

    if (common.size === 0) break;
  }

  return [...common];
}
```

**Complexity:**

- Time: O(total characters + sorting cost).
- Auxiliary space: O(K + maximum distinct characters in a processed string).
- Sorting 100 strings costs O(100 log 100) comparisons, with string comparison costs depending on the data.

**Interview takeaway:** Starting with the smallest candidate set can reduce unnecessary work.

## **7. Solve using bitwise operations for lowercase English letters**

**Problem:** Find whether two strings have at least one common character, assuming only lowercase English letters (`a`–`z`).

We can represent the 26 possible characters using 26 bits in a JavaScript 32-bit bitwise integer.

### **Character-to-bit mapping**

```plaintext
a → bit 0
b → bit 1
c → bit 2
...
z → bit 25
```

### **Implementation**

```javascript
function hasCommonCharacter(s1, s2) {
  let mask = 0;

  // Mark characters from s1.
  for (const char of s1) {
    const bit = char.charCodeAt(0) - 97;
    mask |= 1 << bit;
  }

  // Check characters from s2.
  for (const char of s2) {
    const bit = char.charCodeAt(0) - 97;

    if ((mask & (1 << bit)) !== 0) {
      return true;
    }
  }

  return false;
}

console.log(hasCommonCharacter("geeks", "for")); // false
console.log(hasCommonCharacter("hello", "world")); // true
```

### **Understanding the bitwise operations**

**Set a bit:**

```javascript
mask |= 1 << bit;
```

Marks a character as present.

**Check a bit:**

```javascript
(mask & (1 << bit)) !== 0;
```

Checks whether that character was previously marked.

**Why is this efficient?**

- No Set or Map allocation.
- Fixed-size representation.
- Constant-time membership checks.

**Complexity:**

| Metric          | Complexity               |
| --------------- | ------------------------ |
| Time            | O(N + M)                 |
| Auxiliary space | O(1)                     |
| Storage         | One 32-bit bitwise value |

**Important:** JavaScript bitwise operators use signed 32-bit integers. This particular implementation works for bit positions 0–25, but it must validate its input:

```javascript
function hasCommonLowercase(s1, s2) {
  const isLowercase = (str) => /^[a-z]*$/.test(str);

  if (!isLowercase(s1) || !isLowercase(s2)) {
    throw new Error("Only lowercase English letters are supported");
  }

  let mask = 0;

  for (const char of s1) {
    mask |= 1 << (char.charCodeAt(0) - 97);
  }

  for (const char of s2) {
    const bit = char.charCodeAt(0) - 97;

    if (mask & (1 << bit)) return true;
  }

  return false;
}
```

For larger alphabets, use a `Set`, `Map`, or a multiword bitmap.

## **8. Implement when the second string is a continuous stream**

**Problem:** The first string is available, but the second string arrives gradually from a stream.

For example:

```plaintext
First string: "javascript"

Incoming stream:
"p"
"y"
"t"
"h"
"o"
"n"
```

We should detect a common character as soon as it arrives, without waiting for the entire stream.

### **Implementation using an async iterable**

```javascript
async function hasCommonCharacterStream(s1, stream) {
  const charSet = new Set(s1);

  for await (const chunk of stream) {
    for (const char of chunk) {
      if (charSet.has(char)) {
        return true;
      }
    }
  }

  return false;
}
```

### **Example**

```javascript
async function* generateChunks() {
  yield "p";
  yield "y";
  yield "t";
  yield "h";
  yield "o";
  yield "n";
}

async function main() {
  const result = await hasCommonCharacterStream("javascript", generateChunks());

  console.log(result); // true
}

main();
```

The function returns `true` when it receives `p`, without consuming the remaining stream.

### **Important production considerations**

1. **Early termination:** Returning from `for await...of` requests iterator cleanup, where supported.
2. **Backpressure:** Process chunks as they arrive instead of buffering the entire stream.
3. **Cancellation:** If the stream is backed by a network request, connect early termination to an `AbortController` where appropriate.
4. **Memory:** Store only the first string's distinct characters.
5. **Chunk boundaries:** A Unicode surrogate pair can be split between chunks. If chunks contain arbitrary UTF-16 text, use a streaming decoder or retain incomplete trailing code units between chunks. If you need grapheme-level matching, also account for grapheme clusters spanning chunks.

**Complexity:**

- Time: O(N + P) expected, where P is the number of streamed characters consumed.
- Auxiliary space: O(K), for the Set built from the first string.
- Streaming buffer: Depends on the chunk-processing and decoding strategy.

## **Final comparison — all 8 approaches**

| Problem                     | Recommended technique        | Time                         |
| --------------------------- | ---------------------------- | ---------------------------- |
| 1. Unique common characters | Set + result Set             | O(N + M)                     |
| 2. Preserve original order  | Set + iteration              | O(N + M)                     |
| 3. Minimum frequencies      | Frequency Map                | O(N + M)                     |
| 4. Unicode case-insensitive | Normalize + Set              | O(N + M) expected\*          |
| 5. Extremely large strings  | External partitioning        | Depends on I/O               |
| 6. 100 strings              | Progressive Set intersection | O(total characters) expected |
| 7. Lowercase English only   | Bitwise mask                 | O(N + M)                     |
| 8. Continuous stream        | Set + async iteration        | O(N + P)                     |

\*Unicode normalization and case conversion have additional processing costs.

## **Additional senior interview challenges**

These are useful extensions of the same problem:

1. Find the longest contiguous substring common to two strings.
2. Find common characters across 100 strings while preserving the first string's order.
3. Find common characters with minimum frequencies, but return a frequency Map instead of an array.
4. Find common characters in a stream where the first string is also too large to fit in memory.
5. Find common characters across distributed datasets without sending raw strings between workers.

**Key interview distinction:** Set intersection solves character existence, frequency maps solve multiplicity, and streaming algorithms solve incremental processing. Choosing the right representation is often more important than changing the loop.
