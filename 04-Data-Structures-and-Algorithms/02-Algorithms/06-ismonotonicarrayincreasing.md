# **Monotonic Array – JavaScript Interview Explanation**

Your **first implementation is correct and optimized**. Your second implementation is also correct, but it performs two separate traversals in the worst case.

Let's review both and explore senior-level interview variations.

## **1. Problem Statement**

Determine whether an array is monotonic.

An array is monotonic if it is either:

1. **Monotonically increasing (non-decreasing):** Every next element is greater than or equal to the previous element.
2. **Monotonically decreasing (non-increasing):** Every next element is less than or equal to the previous element.

Equal adjacent values are allowed.

## **2. Input**

```javascript
const arr = [-1, -5, -10, -1100, -1100, -1101, -1102, -9001];
```

## **3. Output**

```javascript
true;
```

## **4. Explanation**

Compare adjacent elements:

```plaintext
-1 >= -5
-5 >= -10
-10 >= -1100
-1100 >= -1100
-1100 >= -1101
-1101 >= -1102
-1102 >= -9001
```

Every element is less than or equal to the previous element.

Therefore, the array is monotonically decreasing.

## **5. Review of your first implementation**

Your implementation:

```javascript
function isMonotonic(array) {
  let isNonIncreasing = true;
  let isNonDecreasing = true;

  for (let i = 1; i < array.length; i++) {
    if (array[i] > array[i - 1]) {
      isNonIncreasing = false;
    }

    if (array[i] < array[i - 1]) {
      isNonDecreasing = false;
    }
  }

  return isNonIncreasing || isNonDecreasing;
}
```

Correct and optimized

### **How it works**

Initially, we assume both conditions are true.

| Current comparison   | Non-increasing | Non-decreasing |
| -------------------- | -------------- | -------------- |
| Current > Previous   | false          | unchanged      |
| Current < Previous   | unchanged      | false          |
| Current === Previous | unchanged      | unchanged      |

At the end:

```javascript
return isNonIncreasing || isNonDecreasing;
```

If either condition remains true, the array is monotonic.

### **Complexity**

- Time: `O(N)`
- Space: `O(1)`

**Small optimization:** You can stop checking as soon as both flags become false.

```javascript
function isMonotonic(array) {
  let isNonIncreasing = true;
  let isNonDecreasing = true;

  for (let i = 1; i < array.length; i++) {
    if (array[i] > array[i - 1]) {
      isNonIncreasing = false;
    }

    if (array[i] < array[i - 1]) {
      isNonDecreasing = false;
    }

    if (!isNonIncreasing && !isNonDecreasing) {
      return false;
    }
  }

  return true;
}
```

## **6. Review of your second implementation**

Your second implementation:

```javascript
const monotonicArray2 = (arr) => {
  const isIncreasing = checkIncreasing(arr);
  const isDecreasing = checkDecreasing(arr);

  return isIncreasing || isDecreasing;
};
```

This is also correct.

However, consider:

```javascript
const arr = [1, 3, 2, 4, 5];
```

- `checkIncreasing()` traverses until it finds `3 > 2`.
- `checkDecreasing()` traverses until it finds `1 < 3`.

Both functions perform separate traversals.

Your complexity comment:

```javascript
// Time: O(N + N)
```

Can be simplified to:

```plaintext
O(2N) = O(N)
```

| Implementation        | Time            | Space |
| --------------------- | --------------- | ----- |
| First implementation  | O(N)            | O(1)  |
| Second implementation | O(N)            | O(1)  |
| First with early exit | O(N) worst case | O(1)  |

The first implementation is preferable because it checks both conditions in one traversal.

## **7. Alternative approach: Direction-based solution**

Instead of maintaining two Boolean flags, determine the direction of the array from its first unequal pair.

```javascript
function isMonotonic(arr) {
  let direction = 0;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] === arr[i - 1]) continue;

    const currentDirection = arr[i] > arr[i - 1] ? 1 : -1;

    if (direction === 0) {
      direction = currentDirection;
    } else if (direction !== currentDirection) {
      return false;
    }
  }

  return true;
}
```

### **Explanation**

- `direction = 0`: Direction not established.
- `direction = 1`: Increasing.
- `direction = -1`: Decreasing.
- If the direction changes, return `false`.

Example:

```javascript
console.log(isMonotonic([1, 2, 3, 4])); // true
console.log(isMonotonic([4, 3, 2, 1])); // true
console.log(isMonotonic([1, 2, 2, 3])); // true
console.log(isMonotonic([1, 3, 2])); // false
console.log(isMonotonic([5, 5, 5])); // true
console.log(isMonotonic([])); // true
```

Complexity:

- Time: `O(N)`
- Space: `O(1)`

## **8. Important edge cases**

| Input          | Expected | Reason            |
| -------------- | -------- | ----------------- |
| `[]`           | `true`   | Empty array       |
| `[5]`          | `true`   | Single element    |
| `[1, 2, 3]`    | `true`   | Increasing        |
| `[3, 2, 1]`    | `true`   | Decreasing        |
| `[1, 1, 1]`    | `true`   | All equal         |
| `[1, 2, 2, 3]` | `true`   | Non-decreasing    |
| `[3, 2, 2, 1]` | `true`   | Non-increasing    |
| `[1, 3, 2, 4]` | `false`  | Direction changes |
| `[-1, -2, -3]` | `true`   | Negative values   |
| `[1, 2, 2, 1]` | `false`  | Direction changes |

## **9. Senior-level interview follow-up questions**

Try implementing these variations:

1. How would you check whether an array is strictly increasing?
2. How would you check whether an array is strictly decreasing?
3. How would you find the first index where monotonicity breaks?
4. How would you find whether an array is monotonic after removing at most one element?
5. How would you check monotonicity in a stream of incoming numbers?
6. How would you handle `NaN`, `Infinity`, and non-numeric values?
7. How would you determine whether an array is monotonic using recursion?
8. How would you validate monotonicity for a very large array without modifying it?
9. How would you support custom comparison functions for strings or objects?
10. How would you find the longest monotonic contiguous subarray?

**Important interview distinction:** Monotonic increasing generally means non-decreasing, so `[1, 1, 2, 3]` is valid. Strictly increasing means every next value must be greater, so the same array is invalid.

My recommendation: understand both the two-Boolean approach and the direction-based approach. Both are `O(N)` time and `O(1)` space, and both are strong interview solutions.

# **Monotonic Array – 10 Advanced JavaScript Interview Variations**

We will build on the original `isMonotonic()` problem and explore different requirements, optimized implementations, edge cases, and interview considerations.

## **1. How would you check whether an array is strictly increasing?**

### **Problem Statement**

An array is strictly increasing when every element is greater than the previous element.

Unlike non-decreasing arrays, duplicate values are not allowed.

### **Input**

```javascript
const arr = [1, 2, 3, 4, 5];
```

### **Output**

```javascript
true;
```

### **Implementation**

```javascript
function isStrictlyIncreasing(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] <= arr[i - 1]) {
      return false;
    }
  }

  return true;
}

console.log(isStrictlyIncreasing([1, 2, 3, 4])); // true
console.log(isStrictlyIncreasing([1, 2, 2, 3])); // false
console.log(isStrictlyIncreasing([4, 3, 2])); // false
```

### **Explanation**

We compare every element with its previous element.

If the current element is less than or equal to the previous element, the array is not strictly increasing.

**Complexity**

- Time: `O(N)`
- Space: `O(1)`

## **2. How would you check whether an array is strictly decreasing?**

### **Problem Statement**

An array is strictly decreasing when every element is smaller than the previous element.

### **Input**

```javascript
const arr = [10, 8, 6, 4, 2];
```

### **Output**

```javascript
true;
```

### **Implementation**

```javascript
function isStrictlyDecreasing(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] >= arr[i - 1]) {
      return false;
    }
  }

  return true;
}

console.log(isStrictlyDecreasing([10, 8, 6, 4])); // true
console.log(isStrictlyDecreasing([10, 8, 8, 4])); // false
console.log(isStrictlyDecreasing([1, 2, 3])); // false
```

### **Complexity**

- Time: `O(N)`
- Space: `O(1)`

**Interview distinction**

| Type                | Condition              |
| ------------------- | ---------------------- |
| Non-decreasing      | `arr[i] >= arr[i - 1]` |
| Strictly increasing | `arr[i] > arr[i - 1]`  |
| Non-increasing      | `arr[i] <= arr[i - 1]` |
| Strictly decreasing | `arr[i] < arr[i - 1]`  |

## **3. How would you find the first index where monotonicity breaks?**

### **Problem Statement**

Find the index of the first element that violates the established monotonic direction.

If the array is monotonic, return `-1`.

For this implementation, equal values are allowed.

### **Input**

```javascript
const arr = [1, 2, 3, 5, 4, 6, 7];
```

### **Output**

```javascript
4;
```

### **Explanation**

```plaintext
Index:  0  1  2  3  4  5  6
Array:  1  2  3  5  4  6  7
                    ↑
              First violation
```

The initial direction is increasing. At index `4`, the value `4` is smaller than `5`.

### **Implementation**

```javascript
function findFirstMonotonicBreak(arr) {
  let direction = 0;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] === arr[i - 1]) continue;

    const currentDirection = arr[i] > arr[i - 1] ? 1 : -1;

    if (direction === 0) {
      direction = currentDirection;
    } else if (direction !== currentDirection) {
      return i;
    }
  }

  return -1;
}

console.log(findFirstMonotonicBreak([1, 2, 3, 5, 4, 6])); // 4
console.log(findFirstMonotonicBreak([1, 2, 3, 4])); // -1
console.log(findFirstMonotonicBreak([5, 4, 3, 2])); // -1
```

### **Complexity**

- Time: `O(N)`
- Space: `O(1)`

**Important:** This finds the first violation relative to the initial direction. For an array that starts with `[3, 2, 1]` and then increases, the first violation is where the increasing pair appears.

## **4. How would you find whether an array is monotonic after removing at most one element?**

### **Problem Statement**

Determine whether removing zero or one element can make an array non-decreasing or non-increasing.

### **Input**

```javascript
const arr = [1, 2, 5, 3, 4];
```

### **Output**

```javascript
true;
```

### **Explanation**

Remove `5`:

```javascript
[1, 2, 3, 4];
```

The resulting array is non-decreasing.

### **Implementation**

We can use a greedy two-direction approach.

```javascript
function isMonotonicAfterOneRemoval(arr) {
  return canBeNonDecreasing(arr) || canBeNonIncreasing(arr);
}

function canBeNonDecreasing(arr) {
  let removed = false;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] >= arr[i - 1]) continue;

    if (removed) return false;

    removed = true;

    // Conceptually remove arr[i] or arr[i - 1].
    if (i === 1 || arr[i] >= arr[i - 2]) {
      // Ignore previous element.
    } else {
      // Ignore current element.
      // The next iteration will compare against
      // the previous retained element.
      // Use a separate implementation below instead.
      return canBeNonDecreasingBySkipping(arr, i);
    }
  }

  return true;
}

function canBeNonDecreasingBySkipping(arr, skipIndex) {
  let previous;

  for (let i = 0; i < arr.length; i++) {
    if (i === skipIndex) continue;

    if (previous !== undefined && arr[i] < previous) {
      return false;
    }

    previous = arr[i];
  }

  return true;
}

function canBeNonIncreasing(arr) {
  const reversedComparison = arr.map((value) => value);

  return canBeNonDecreasing(reversedComparison.map((value) => value).reverse());
}
```

The above illustrates the idea, but it is unnecessarily complicated and creates copies. Here is a cleaner, reliable implementation using a direction parameter and one allowed removal.

```javascript
function canBeMonotonic(arr, increasing) {
  let removed = false;
  let previous = 0;
  let hasPrevious = false;

  for (let i = 0; i < arr.length; i++) {
    const valid =
      !hasPrevious || (increasing ? arr[i] >= previous : arr[i] <= previous);

    if (valid) {
      previous = arr[i];
      hasPrevious = true;
      continue;
    }

    if (removed) return false;

    removed = true;

    // Try skipping the current element.
    const next = arr[i + 1];

    if (
      i === arr.length - 1 ||
      (increasing ? next >= previous : next <= previous)
    ) {
      continue;
    }

    // Otherwise skip the previous retained element.
    // Re-evaluate using a straightforward helper.
    return canBeMonotonicSkipping(arr, increasing, i - 1);
  }

  return true;
}

function canBeMonotonicSkipping(arr, increasing, skipIndex) {
  let hasPrevious = false;
  let previous;

  for (let i = 0; i < arr.length; i++) {
    if (i === skipIndex) continue;

    const valid =
      !hasPrevious || (increasing ? arr[i] >= previous : arr[i] <= previous);

    if (!valid) return false;

    previous = arr[i];
    hasPrevious = true;
  }

  return true;
}

function isMonotonicAfterOneRemoval(arr) {
  return canBeMonotonic(arr, true) || canBeMonotonic(arr, false);
}
```

### **Test cases**

```javascript
console.log(isMonotonicAfterOneRemoval([1, 2, 5, 3, 4])); // true
console.log(isMonotonicAfterOneRemoval([1, 3, 2, 4])); // true
console.log(isMonotonicAfterOneRemoval([3, 2, 1])); // true
console.log(isMonotonicAfterOneRemoval([1, 5, 3, 2])); // false
console.log(isMonotonicAfterOneRemoval([1, 2, 3])); // true
```

**Complexity**

- Time: `O(N)` — at most a constant number of traversals.
- Space: `O(1)`.

**Senior interview point:** This is related to the classic _Remove One Element to Make the Array Strictly Increasing_ problem, but here we allow either non-decreasing or non-increasing order.

## **5. How would you check monotonicity in a stream of incoming numbers?**

### **Problem Statement**

Numbers arrive one at a time. We need to determine whether the entire sequence remains monotonic without storing the complete array.

### **Input**

```plaintext
1 → 2 → 3 → 3 → 5
```

### **Output**

```plaintext
true
```

### **Implementation**

```javascript
class MonotonicStream {
  constructor() {
    this.previous = undefined;
    this.direction = 0;
    this.isValid = true;
    this.hasPrevious = false;
  }

  add(value) {
    if (!this.isValid) return false;

    if (!this.hasPrevious) {
      this.previous = value;
      this.hasPrevious = true;
      return true;
    }

    if (value > this.previous) {
      if (this.direction === -1) {
        this.isValid = false;
      } else {
        this.direction = 1;
      }
    } else if (value < this.previous) {
      if (this.direction === 1) {
        this.isValid = false;
      } else {
        this.direction = -1;
      }
    }

    this.previous = value;
    return this.isValid;
  }

  result() {
    return this.isValid;
  }
}

const stream = new MonotonicStream();

[1, 2, 3, 3, 5].forEach((value) => {
  stream.add(value);
});

console.log(stream.result()); // true
```

### **Explanation**

We maintain only three important pieces of information:

- Previous number.
- Current direction.
- Whether the sequence is still valid.

No need to retain the entire stream.

**Complexity**

- Time: `O(1)` per incoming number.
- Space: `O(1)`.

**Senior interview follow-up:** What if the stream is initially increasing but later becomes decreasing?

Once the direction changes, the sequence is invalid. We can stop processing comparisons if the only requirement is to determine validity.

## **6. How would you handle NaN, Infinity, and non-numeric values?**

### **Problem Statement**

JavaScript has some special numeric values that can affect comparisons.

Consider:

```javascript
console.log(NaN > 10); // false
console.log(NaN < 10); // false
console.log(NaN === 10); // false
```

A basic monotonic function could incorrectly treat an array containing `NaN` as monotonic.

### **Recommended approach: Validate input first**

Define the policy:

- Finite numbers are allowed.
- `Infinity` and `-Infinity` are allowed.
- `NaN` is rejected.
- Strings, objects, and other non-numeric values are rejected.

```javascript
function isMonotonicSafe(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Input must be an array");
  }

  for (const value of arr) {
    if (typeof value !== "number" || Number.isNaN(value)) {
      throw new TypeError("Array must contain valid numbers");
    }
  }

  let increasing = true;
  let decreasing = true;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > arr[i - 1]) {
      decreasing = false;
    }

    if (arr[i] < arr[i - 1]) {
      increasing = false;
    }

    if (!increasing && !decreasing) {
      return false;
    }
  }

  return true;
}
```

### **Test cases**

```javascript
console.log(isMonotonicSafe([1, 2, 3])); // true
console.log(isMonotonicSafe([-Infinity, 0, Infinity])); // true
console.log(isMonotonicSafe([1, NaN, 3])); // Throws
console.log(isMonotonicSafe([1, "2", 3])); // Throws
```

**Important distinction:**

| Value       | Behavior     |
| ----------- | ------------ |
| `NaN`       | Reject       |
| `Infinity`  | Valid number |
| `-Infinity` | Valid number |
| `"10"`      | Reject       |
| `null`      | Reject       |
| `undefined` | Reject       |

If the application requires only finite numbers, use `Number.isFinite()` instead.

## **7. How would you determine whether an array is monotonic using recursion?**

### **Problem Statement**

Check whether the array is non-decreasing or non-increasing using recursive calls.

### **Input**

```javascript
const arr = [1, 2, 2, 3, 4];
```

### **Output**

```javascript
true;
```

### **Implementation**

```javascript
function isMonotonicRecursive(arr) {
  function check(index, increasing, decreasing) {
    if (index >= arr.length) {
      return increasing || decreasing;
    }

    if (arr[index] > arr[index - 1]) {
      decreasing = false;
    }

    if (arr[index] < arr[index - 1]) {
      increasing = false;
    }

    if (!increasing && !decreasing) {
      return false;
    }

    return check(index + 1, increasing, decreasing);
  }

  if (arr.length <= 1) return true;

  return check(1, true, true);
}

console.log(isMonotonicRecursive([1, 2, 2, 3])); // true
console.log(isMonotonicRecursive([1, 3, 2])); // false
```

### **Explanation**

Each recursive call checks one adjacent pair.

The recursion stops when:

- All elements have been checked.
- Both possible directions become invalid.

**Complexity**

- Time: `O(N)`
- Space: `O(N)` due to recursive call stack.

**Interview point:** JavaScript does not guarantee tail-call optimization in typical execution environments. For very large arrays, prefer iteration.

## **8. How would you validate monotonicity for a very large array without modifying it?**

### **Problem Statement**

Validate a large array containing millions of elements without sorting or modifying the original array.

### **Recommended approach**

Use a single-pass loop.

```javascript
function isMonotonicLarge(arr) {
  let increasing = true;
  let decreasing = true;

  for (let i = 1; i < arr.length; i++) {
    const previous = arr[i - 1];
    const current = arr[i];

    if (current > previous) {
      decreasing = false;
    } else if (current < previous) {
      increasing = false;
    }

    if (!increasing && !decreasing) {
      return false;
    }
  }

  return true;
}
```

### **Why not sort?**

```javascript
arr.sort((a, b) => a - b);
```

Sorting would:

1. Modify the original array.
2. Destroy the original ordering information.
3. Require `O(N log N)` time.

Our algorithm:

- Does not modify the input.
- Uses `O(N)` time.
- Uses `O(1)` auxiliary space.
- Can return early when monotonicity is disproved.

### **Important large-data considerations**

If the data is stored in a file or arrives in chunks, preserve the previous chunk's last value and the established direction.

For each new chunk:

1. Compare its first value with the previous chunk's last value.
2. Check adjacent values inside the chunk.
3. Update the last value and direction.

This allows validation without loading the entire dataset into memory.

## **9. How would you support custom comparison functions for strings or objects?**

### **Problem Statement**

Build a reusable monotonic checker that works with different data types.

For example:

- Numbers.
- Strings.
- Objects with an `age` property.
- Objects with a `salary` property.

### **Implementation**

```javascript
function isMonotonicBy(arr, compare) {
  let increasing = true;
  let decreasing = true;

  for (let i = 1; i < arr.length; i++) {
    const result = compare(arr[i], arr[i - 1]);

    if (result > 0) {
      decreasing = false;
    } else if (result < 0) {
      increasing = false;
    }

    if (!increasing && !decreasing) {
      return false;
    }
  }

  return true;
}
```

### **Example 1: Numbers**

```javascript
const numbers = [1, 2, 3, 4];

console.log(isMonotonicBy(numbers, (a, b) => a - b)); // true
```

### **Example 2: Strings**

```javascript
const names = ["Apple", "Banana", "Cherry"];

console.log(isMonotonicBy(names, (a, b) => a.localeCompare(b))); // true
```

### **Example 3: Objects**

```javascript
const users = [
  { name: "A", age: 20 },
  { name: "B", age: 25 },
  { name: "C", age: 30 },
];

console.log(isMonotonicBy(users, (a, b) => a.age - b.age)); // true
```

### **Explanation**

The comparator returns:

- Positive number: current element is greater.
- Negative number: current element is smaller.
- Zero: both are equivalent for ordering.

**Complexity**

- Time: `O(N × C)`, where `C` is comparator cost.
- Auxiliary space: `O(1)`.

**Senior interview consideration:** A comparator should provide a consistent ordering. If it returns `NaN` or inconsistent results, monotonicity cannot be reliably established. Validate comparator output when necessary.

## **10. How would you find the longest monotonic contiguous subarray?**

### **Problem Statement**

Find the longest contiguous subarray that is either non-decreasing or non-increasing.

Return the subarray and its length.

### **Input**

```javascript
const arr = [1, 2, 3, 2, 1, 0, 4, 5];
```

### **Output**

```javascript
{
  length: 4,
  subarray: [3, 2, 1, 0]
}
```

### **Explanation**

Possible monotonic contiguous sections include:

```plaintext
[1, 2, 3]       Length 3
[3, 2, 1, 0]    Length 4
[0, 4, 5]       Length 3
```

The longest is `[3, 2, 1, 0]`.

### **Implementation**

```javascript
function longestMonotonicSubarray(arr) {
  if (arr.length === 0) {
    return {
      length: 0,
      subarray: [],
    };
  }

  let increasingLength = 1;
  let decreasingLength = 1;

  let maxLength = 1;
  let bestStart = 0;

  let increasingStart = 0;
  let decreasingStart = 0;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] >= arr[i - 1]) {
      increasingLength++;
    } else {
      increasingLength = 1;
      increasingStart = i;
    }

    if (arr[i] <= arr[i - 1]) {
      decreasingLength++;
    } else {
      decreasingLength = 1;
      decreasingStart = i;
    }

    if (increasingLength > maxLength) {
      maxLength = increasingLength;
      bestStart = increasingStart;
    }

    if (decreasingLength > maxLength) {
      maxLength = decreasingLength;
      bestStart = decreasingStart;
    }
  }

  return {
    length: maxLength,
    subarray: arr.slice(bestStart, bestStart + maxLength),
  };
}

console.log(longestMonotonicSubarray([1, 2, 3, 2, 1, 0, 4, 5]));
```

### **Output**

```javascript
{
  length: 4,
  subarray: [3, 2, 1, 0]
}
```

### **Complexity**

- Time: `O(N)` for scanning and identifying the best range.
- Space: `O(K)` for the returned subarray, where `K` is its length.
- Auxiliary space excluding the output: `O(1)`.

# **Final interview revision**

| #   | Problem                     | Approach                      | Time          | Auxiliary space |
| --- | --------------------------- | ----------------------------- | ------------- | --------------- |
| 1   | Strictly increasing         | Adjacent comparison           | O(N)          | O(1)            |
| 2   | Strictly decreasing         | Adjacent comparison           | O(N)          | O(1)            |
| 3   | First monotonic break       | Direction tracking            | O(N)          | O(1)            |
| 4   | Monotonic after one removal | Greedy validation             | O(N)          | O(1)            |
| 5   | Streaming monotonicity      | Maintain previous + direction | O(1) per item | O(1)            |
| 6   | Special numeric values      | Input validation + comparison | O(N)          | O(1)            |
| 7   | Recursive monotonicity      | Recursion                     | O(N)          | O(N)            |
| 8   | Very large arrays           | Single-pass iteration         | O(N)          | O(1)            |
| 9   | Custom comparator           | Generic comparison            | O(N × C)      | O(1)            |
| 10  | Longest monotonic subarray  | Sliding-window-style counters | O(N)          | O(1) auxiliary  |

## **Important concepts for senior interviews**

1. **Single-pass algorithms:** Prefer one traversal when multiple conditions can be tracked together.
2. **Early termination:** Stop when the result is already known.
3. **Streaming:** Store only the minimum state needed to process the next element.
4. **Input validation:** JavaScript comparison behavior around `NaN` requires explicit handling.
5. **Generic algorithms:** Comparators make implementations reusable across data types.
6. **Space complexity:** Distinguish auxiliary memory from memory used to return the result.

**One correction worth remembering:** For Question 4, the cleanest production-quality implementation is a two-pointer/greedy check with at most one skipped element. The final implementation above uses a constant number of passes, so it remains `O(N)` time and `O(1)` auxiliary space, but a dedicated one-pass greedy solution is a useful further optimization exercise.
