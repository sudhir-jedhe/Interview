Your explanation is correct. These are the four most useful array methods for this problem. One small addition: `some()` checks existence, while `find()` returns the matching value.

## **1. Problem statement**

Given an array of numbers, identify negative numbers using different JavaScript array methods.

**Input:**

```javascript
const numbers = [10, -5, 3, -12, 8, -1, 0];
```

**Expected outputs:**

| Requirement           | Output          |
| --------------------- | --------------- |
| All negative numbers  | `[-5, -12, -1]` |
| First negative number | `-5`            |
| First negative index  | `1`             |
| Any negative exists?  | `true`          |
| Last negative number  | `-1`            |
| All numbers negative? | `false`         |

## **2. Implementation**

```javascript
const numbers = [10, -5, 3, -12, 8, -1, 0];

// 1. All negative numbers
const negatives = numbers.filter((n) => n < 0);

// 2. First negative number
const firstNegative = numbers.find((n) => n < 0);

// 3. First negative index
const firstIndex = numbers.findIndex((n) => n < 0);

// 4. Check whether any negative exists
const hasNegative = numbers.some((n) => n < 0);

// 5. Last negative number
const lastNegative = numbers.findLast((n) => n < 0);

// 6. Check whether every number is negative
const allNegative = numbers.every((n) => n < 0);

console.log(negatives); // [-5, -12, -1]
console.log(firstNegative); // -5
console.log(firstIndex); // 1
console.log(hasNegative); // true
console.log(lastNegative); // -1
console.log(allNegative); // false
```

## **3. Time and space complexity**

Let `n` be the array length.

| Method        | Time complexity | Extra space              |
| ------------- | --------------- | ------------------------ |
| `filter()`    | O(n)            | O(k), where k is matches |
| `find()`      | O(n) worst case | O(1)                     |
| `findIndex()` | O(n) worst case | O(1)                     |
| `some()`      | O(n) worst case | O(1)                     |
| `findLast()`  | O(n) worst case | O(1)                     |
| `every()`     | O(n) worst case | O(1)                     |

## **4. Important interview edge cases**

**Case 1: Empty array**

```javascript
[].filter((n) => n < 0); // []
[].find((n) => n < 0); // undefined
[].findIndex((n) => n < 0); // -1
[].some((n) => n < 0); // false
[].every((n) => n < 0); // true
```

**Case 2: Zero is not negative**

```javascript
[-10, 0, 10].filter((n) => n < 0);
// [-10]
```

**Case 3: Negative zero**

```javascript
const value = -0;

console.log(value < 0); // false
console.log(Object.is(value, -0)); // true
```

**Case 4: Sparse arrays**

```javascript
const numbers = [10, , -5, , -20];

console.log(numbers.filter((n) => n < 0));
// [-5, -20]
```

`filter()`, `find()`, and `some()` have different hole-handling behavior: `filter()` and `some()` skip holes, while `find()` visits them as `undefined`.

## **5. Senior JavaScript interview follow-up questions**

1. Implement `filter()` without using the native method.
2. Find all negative numbers without modifying the original array.
3. Find negative numbers using `reduce()`.
4. Find the last negative number without using `findLast()`.
5. Return negative numbers along with their original indexes.
6. Count negative numbers using a single loop.
7. Separate positive, negative, and zero values in one pass.
8. Find the first negative number in a very large array and stop immediately.
9. How do sparse arrays affect `filter()`, `find()`, and `some()`?
10. How would you handle `NaN`, strings, `null`, and other non-number values?

**Key interview distinction:** Use `filter()` when you need all matches, `find()` when you need one match, and `some()` when you only need to know whether a match exists.

# **Find Negative Numbers – 10 JavaScript Interview Questions**

We'll use this array for the examples:

```javascript
const numbers = [10, -5, 3, -12, 8, -1, 0];
```

Expected negative numbers:

```javascript
[-5, -12, -1];
```

## **1. Implement&#x20;**`filter()`**&#x20;without using the native method**

**Problem statement:** Implement a custom `filter()` that returns a new array containing elements that satisfy a callback condition.

**Input:**

```javascript
[10, -5, 3, -12, 8];
```

**Output:**

```javascript
[-5, -12];
```

### **Implementation**

```javascript
function customFilter(arr, callback, thisArg) {
  if (arr == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const object = Object(arr);
  const length = object.length >>> 0;
  const result = [];

  for (let i = 0; i < length; i++) {
    if (i in object) {
      const value = object[i];

      if (callback.call(thisArg, value, i, object)) {
        result.push(value);
      }
    }
  }

  return result;
}
```

### **Usage**

```javascript
const numbers = [10, -5, 3, -12, 8];

const result = customFilter(numbers, (num) => num < 0);

console.log(result);
// [-5, -12]
```

**Important interview details:**

- Does not modify the original array.
- Skips sparse holes.
- Checks inherited indexed properties because it uses `in`.
- Passes value, index, and original object to the callback.
- Supports `thisArg`.

Complexity: O(n) time, O(k) output space, where k is the number of matching elements.

## **2. Find all negative numbers without modifying the original array**

The simplest solution is `filter()`.

```javascript
function getNegativeNumbers(arr) {
  return arr.filter((num) => num < 0);
}
```

Without using native `filter()`:

```javascript
function getNegativeNumbers(arr) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (i in arr && arr[i] < 0) {
      result.push(arr[i]);
    }
  }

  return result;
}
```

### **Example**

```javascript
const numbers = [10, -5, 3, -12];

const result = getNegativeNumbers(numbers);

console.log(result);
// [-5, -12]

console.log(numbers);
// [10, -5, 3, -12]
```

Complexity: O(n) time and O(k) space.

## **3. Find negative numbers using&#x20;**`reduce()`

**Problem statement:** Collect all negative numbers into an accumulator without using `filter()`.

### **Implementation**

```javascript
function getNegativeNumbers(arr) {
  return arr.reduce((result, num) => {
    if (num < 0) {
      result.push(num);
    }

    return result;
  }, []);
}
```

### **Example**

```javascript
const numbers = [10, -5, 3, -12, 8, -1];

console.log(getNegativeNumbers(numbers));
// [-5, -12, -1]
```

### **How it works**

| Current value | Condition | Accumulator     |
| ------------- | --------- | --------------- |
| 10            | Positive  | `[]`            |
| -5            | Negative  | `[-5]`          |
| 3             | Positive  | `[-5]`          |
| -12           | Negative  | `[-5, -12]`     |
| 8             | Positive  | `[-5, -12]`     |
| -1            | Negative  | `[-5, -12, -1]` |

Complexity: O(n) time and O(k) space.

**Interview follow-up:** Why return the accumulator?

Because `reduce()` uses the callback's return value as the accumulator for the next iteration.

## **4. Find the last negative number without using&#x20;**`findLast()`

**Problem statement:** Search from right to left and return the first negative number encountered.

### **Implementation**

```javascript
function getLastNegative(arr) {
  for (let i = arr.length - 1; i >= 0; i--) {
    if (i in arr && arr[i] < 0) {
      return arr[i];
    }
  }

  return undefined;
}
```

### **Example**

```javascript
const numbers = [10, -5, 3, -12, 8, -1];

console.log(getLastNegative(numbers));
// -1
```

### **Why use a reverse loop?**

Once a matching value is found, we return immediately.

We don't need to inspect the remaining elements.

Complexity:

- Best case: O(1).
- Worst case: O(n).
- Auxiliary space: O(1).

## **5. Return negative numbers along with their original indexes**

**Problem statement:** Return each negative number together with its original array index.

**Expected output:**

```javascript
[
  { value: -5, index: 1 },
  { value: -12, index: 3 },
  { value: -1, index: 5 },
];
```

### **Implementation**

```javascript
function getNegativeNumbersWithIndexes(arr) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (i in arr && arr[i] < 0) {
      result.push({
        value: arr[i],
        index: i,
      });
    }
  }

  return result;
}
```

### **Alternative using&#x20;**`reduce()`

```javascript
function getNegativeNumbersWithIndexes(arr) {
  return arr.reduce((result, value, index) => {
    if (value < 0) {
      result.push({ value, index });
    }

    return result;
  }, []);
}
```

Example:

```javascript
console.log(getNegativeNumbersWithIndexes([10, -5, 3, -12, 8, -1]));
```

Complexity: O(n) time and O(k) space.

**Interview follow-up:** Why preserve the original index?

Because the output array has different positions from the source array. The original index is useful when updating records, displaying validation errors, or identifying elements in a dataset.

## **6. Count negative numbers using a single loop**

**Problem statement:** Count how many negative numbers exist without creating another array.

### **Implementation**

```javascript
function countNegatives(arr) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (i in arr && arr[i] < 0) {
      count++;
    }
  }

  return count;
}
```

### **Example**

```javascript
console.log(countNegatives([10, -5, 3, -12, 8, -1]));

// 3
```

### **Complexity**

- Time: O(n).
- Auxiliary space: O(1).

This is more memory-efficient than `filter()` when you only need the count.

## **7. Separate positive, negative, and zero values in one pass**

**Problem statement:** Categorize all numbers into three groups using a single traversal.

### **Implementation**

```javascript
function separateNumbers(arr) {
  const result = {
    positive: [],
    negative: [],
    zero: [],
  };

  for (let i = 0; i < arr.length; i++) {
    if (!(i in arr)) continue;

    const num = arr[i];

    if (num > 0) {
      result.positive.push(num);
    } else if (num < 0) {
      result.negative.push(num);
    } else if (num === 0) {
      result.zero.push(num);
    }
  }

  return result;
}
```

### **Example**

```javascript
const numbers = [10, -5, 0, 3, -12, 0, 8, -1];

console.log(separateNumbers(numbers));
```

Output:

```javascript
{
  positive: [10, 3, 8],
  negative: [-5, -12, -1],
  zero: [0, 0]
}
```

### **Complexity**

- Time: O(n).
- Space: O(n) for the output.

**Interview follow-up:** Can you do this in O(1) extra space?

Not if you need to return three separate arrays containing all the elements. Those output arrays themselves require O(n) space in the worst case.

If modifying the original array is allowed, you can partition it in place, but that changes the original ordering unless you use a stable partition algorithm.

## **8. Find the first negative number in a very large array and stop immediately**

**Problem statement:** Find the first negative value without scanning the remaining elements after finding a match.

### **Implementation**

```javascript
function findFirstNegative(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (i in arr && arr[i] < 0) {
      return {
        value: arr[i],
        index: i,
      };
    }
  }

  return null;
}
```

### **Example**

```javascript
const numbers = [10, 20, 30, -5, 40, 50];

console.log(findFirstNegative(numbers));
```

Output:

```javascript
{
  value: -5,
  index: 3
}
```

Only indexes 0 through 3 are examined.

### **Why not use&#x20;**`filter()`**?**

```javascript
const result = numbers.filter((num) => num < 0);
```

`filter()` continues traversing the entire array to collect every match.

For finding only the first match, use:

```javascript
numbers.find((num) => num < 0);
```

Or a reverse-independent manual loop with an early return.

### **What if the input is an iterable rather than an array?**

For a stream or generator, use `for...of`:

```javascript
function findFirstNegative(iterable) {
  let index = 0;

  for (const value of iterable) {
    if (typeof value === "number" && value < 0) {
      return { value, index };
    }

    index++;
  }

  return null;
}
```

Example:

```javascript
function* generateNumbers() {
  yield 10;
  yield 20;
  yield -5;
  yield 30;
}

console.log(findFirstNegative(generateNumbers()));
// { value: -5, index: 2 }
```

The generator is consumed only as far as necessary.

**Important:** Returning early from a `for...of` loop also closes the iterator when it supports the iterator's `return()` method.

## **9. How do sparse arrays affect&#x20;**`filter()`**,&#x20;**`find()`**, and&#x20;**`some()`**?**

A sparse array contains missing indexes, also called holes.

Example:

```javascript
const numbers = [10, , -5, , -20];

console.log(numbers.length);
// 5

console.log(1 in numbers);
// false
```

### **Compare the three methods**

**A.&#x20;**`filter()`**&#x20;skips holes**

```javascript
const result = numbers.filter((num) => {
  console.log(num);
  return num < 0;
});

console.log(result);
```

Callback receives:

```plaintext
10
-5
-20
```

Output:

```javascript
[-5, -20];
```

**B.&#x20;**`find()`**&#x20;visits holes**

```javascript
numbers.find((num, index) => {
  console.log(index, num);
  return num === undefined;
});
```

Output:

```plaintext
0 10
1 undefined
```

It returns `undefined` because the callback matches the hole at index 1.

**C.&#x20;**`some()`**&#x20;skips holes**

```javascript
numbers.some((num) => {
  console.log(num);
  return num < 0;
});
```

Output:

```plaintext
10
-5
```

It stops when it finds `-5`.

### **Comparison**

| Method     | Visits holes? | Behavior                             |
| ---------- | ------------- | ------------------------------------ |
| `filter()` | No            | Skips missing indexes                |
| `find()`   | Yes           | Reads missing indexes as `undefined` |
| `some()`   | No            | Skips missing indexes                |

### **Important prototype edge case**

```javascript
const numbers = [10, , -5];

Array.prototype[1] = -99;

try {
  console.log(numbers.filter((n) => n < 0));
  // [-99, -5]

  console.log(numbers.find((n) => n < 0));
  // -99

  console.log(numbers.some((n) => n < 0));
  // true
} finally {
  delete Array.prototype[1];
}
```

Why does `filter()` visit index 1 even though it is a hole?

Because native `filter()` uses `HasProperty`, which checks both own and inherited properties.

`find()` reads the property directly, so inherited values are also visible.

## **10. How would you handle&#x20;**`NaN`**, strings,&#x20;**`null`**, and other non-number values?**

First, define the requirement.

Suppose we want to collect only actual negative JavaScript numbers and ignore everything else.

### **Input**

```javascript
const values = [
  10,
  -5,
  " -10 ",
  null,
  undefined,
  NaN,
  -Infinity,
  0,
  "-20",
  -3,
  {},
  new Number(-8),
];
```

### **Approach 1: Accept negative numeric values**

```javascript
function getNegativeNumbers(arr) {
  return arr.filter((value) => typeof value === "number" && value < 0);
}
```

Output:

```javascript
[-5, -Infinity, -3];
```

Why?

| Value            | Result  | Reason                       |
| ---------------- | ------- | ---------------------------- |
| `-5`             | Include | Negative number              |
| `" -10 "`        | Ignore  | String                       |
| `null`           | Ignore  | Not a number                 |
| `undefined`      | Ignore  | Not a number                 |
| `NaN`            | Ignore  | Comparison with NaN is false |
| `-Infinity`      | Include | Negative numeric value       |
| `0`              | Ignore  | Not negative                 |
| `"-20"`          | Ignore  | String                       |
| `-3`             | Include | Negative number              |
| `{}`             | Ignore  | Object                       |
| `new Number(-8)` | Ignore  | Number wrapper object        |

### **Approach 2: Accept only finite negative numbers**

If the application should reject positive and negative infinity:

```javascript
function getNegativeNumbers(arr) {
  return arr.filter((value) => Number.isFinite(value) && value < 0);
}
```

Output:

```javascript
[-5, -3];
```

`Number.isFinite()` rejects:

- `NaN`
- `Infinity`
- `-Infinity`
- Strings
- `null`
- Other non-number values

### **Approach 3: Convert numeric strings**

Sometimes an application intentionally accepts numeric strings.

```javascript
function getNegativeNumbers(arr) {
  return arr.filter((value) => {
    if (
      value === null ||
      value === undefined ||
      typeof value === "boolean" ||
      typeof value === "object"
    ) {
      return false;
    }

    if (typeof value === "string" && value.trim() === "") {
      return false;
    }

    const number = Number(value);

    return Number.isFinite(number) && number < 0;
  });
}
```

Example:

```javascript
const values = [10, "-5", "-12", "abc", null, -3];

console.log(getNegativeNumbers(values));
// [-5, -12, -3]
```

Notice that this version returns the original values, not their converted numeric equivalents. If you want normalized numbers, use `map()` or push the converted `number` into a result array.

**Interview takeaway:** Avoid blindly using `Number(value)` or `parseInt(value)` when validating data. Decide explicitly whether strings, booleans, `null`, and infinite values are acceptable.

# **Final revision sheet**

| Question               | Best approach                     | Time | Extra space |
| ---------------------- | --------------------------------- | ---- | ----------- |
| 1. Custom filter       | Loop + push                       | O(n) | O(k)        |
| 2. All negatives       | Filter or loop                    | O(n) | O(k)        |
| 3. Using reduce        | Accumulator                       | O(n) | O(k)        |
| 4. Last negative       | Reverse loop                      | O(n) | O(1)        |
| 5. Values + indexes    | Loop + objects                    | O(n) | O(k)        |
| 6. Count negatives     | Counter                           | O(n) | O(1)        |
| 7. Separate categories | One-pass partition                | O(n) | O(n)        |
| 8. First negative      | Early-return loop                 | O(n) | O(1)        |
| 9. Sparse arrays       | Understand `HasProperty` vs `Get` | —    | —           |
| 10. Invalid values     | Type and value validation         | O(n) | O(k)        |

## **Additional senior-level challenges**

1. Find the second-last negative number without sorting.
2. Find the largest negative number in one pass.
3. Find the smallest absolute negative number.
4. Find consecutive groups of negative numbers.
5. Find the longest contiguous subarray containing only negative numbers.
6. Move all negative numbers to the beginning while preserving relative order.
7. Partition negative and non-negative numbers in place.
8. Find negative numbers in a sorted array using binary search.
9. Process a million values using a generator without creating an intermediate array.
10. Implement a reusable `partition()` function that separates values based on a predicate.

These follow-ups build on the same core skills: array traversal, short-circuiting, accumulator patterns, data validation, and space complexity.

# **Advanced JavaScript Array Problems – Negative Numbers**

We'll solve all 10 problems with implementations, examples, edge cases, and time/space complexity.

Use this array for the initial examples:

```javascript
const numbers = [10, -5, 3, -12, 8, -1, 0, -20, 15];
```

## **1. Find the second-last negative number without sorting**

**Problem statement:** Find the second negative number encountered when traversing the array from right to left.

**Input:**

```javascript
[10, -5, 3, -12, 8, -1, 0, -20, 15];
```

**Output:**

```javascript
-1;
```

Right-to-left negative sequence:

```plaintext
-20 → -1 → -12 → -5
```

The second-last negative in the original order is `-1`.

### **Implementation**

```javascript
function findSecondLastNegative(arr) {
  let count = 0;

  for (let i = arr.length - 1; i >= 0; i--) {
    if (i in arr && arr[i] < 0) {
      count++;

      if (count === 2) {
        return arr[i];
      }
    }
  }

  return undefined;
}
```

### **Alternative: Single forward traversal**

```javascript
function findSecondLastNegative(arr) {
  let last = undefined;
  let secondLast = undefined;
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (i in arr && arr[i] < 0) {
      secondLast = last;
      last = arr[i];
      count++;
    }
  }

  return count >= 2 ? secondLast : undefined;
}
```

Complexity:

- Time: O(n).
- Space: O(1).

**Interview distinction:** "Second-last" means second from the end, not the second negative encountered from the beginning.

## **2. Find the largest negative number in one pass**

**Problem statement:** Find the negative number closest to zero.

**Input:**

```javascript
[10, -5, 3, -12, 8, -1, 0];
```

**Output:**

```javascript
-1;
```

### **Implementation**

```javascript
function findLargestNegative(arr) {
  let largest = undefined;

  for (let i = 0; i < arr.length; i++) {
    if (!(i in arr)) continue;

    const num = arr[i];

    if (typeof num !== "number" || !(num < 0)) {
      continue;
    }

    if (largest === undefined || num > largest) {
      largest = num;
    }
  }

  return largest;
}
```

### **Example**

```javascript
console.log(findLargestNegative([10, -5, 3, -12, 8, -1]));

// -1
```

### **Why use&#x20;**`>`**?**

```plaintext
-12 < -5 < -1
```

Therefore, `-1` is the largest negative number.

### **Edge cases**

```javascript
findLargestNegative([1, 2, 3]);
// undefined

findLargestNegative([-10, -20, -30]);
// -10

findLargestNegative([-Infinity, -5]);
// -5
```

Complexity: O(n) time, O(1) space.

## **3. Find the smallest absolute negative number**

**Problem statement:** Find the negative number with the smallest absolute magnitude.

For example:

```javascript
[-10, -3, -8, -1];
```

Absolute values:

```plaintext
10, 3, 8, 1
```

Answer:

```javascript
-1;
```

### **Implementation**

```javascript
function findSmallestAbsoluteNegative(arr) {
  let result = undefined;

  for (let i = 0; i < arr.length; i++) {
    if (!(i in arr)) continue;

    const num = arr[i];

    if (typeof num !== "number" || !(num < 0)) {
      continue;
    }

    if (result === undefined || Math.abs(num) < Math.abs(result)) {
      result = num;
    }
  }

  return result;
}
```

### **Example**

```javascript
console.log(findSmallestAbsoluteNegative([-10, -3, -8, -1]));

// -1
```

**Observation:** For negative numbers, the smallest absolute value is also the largest negative number.

So an optimized implementation can simply reuse:

```javascript
findLargestNegative(arr);
```

Complexity: O(n) time, O(1) space.

## **4. Find consecutive groups of negative numbers**

**Problem statement:** Group adjacent negative numbers together. A positive number or zero ends the current group.

**Input:**

```javascript
[10, -5, -3, 8, -12, -1, -20, 5];
```

**Output:**

```javascript
[
  [-5, -3],
  [-12, -1, -20],
];
```

### **Implementation**

```javascript
function groupConsecutiveNegatives(arr) {
  const result = [];
  let currentGroup = [];

  for (let i = 0; i < arr.length; i++) {
    if (!(i in arr)) {
      if (currentGroup.length > 0) {
        result.push(currentGroup);
        currentGroup = [];
      }

      continue;
    }

    if (typeof arr[i] === "number" && arr[i] < 0) {
      currentGroup.push(arr[i]);
    } else {
      if (currentGroup.length > 0) {
        result.push(currentGroup);
        currentGroup = [];
      }
    }
  }

  if (currentGroup.length > 0) {
    result.push(currentGroup);
  }

  return result;
}
```

### **Test**

```javascript
console.log(groupConsecutiveNegatives([10, -5, -3, 8, -12, -1, -20, 5]));
```

Output:

```javascript
[
  [-5, -3],
  [-12, -1, -20],
];
```

### **How it works**

- When a negative number appears, add it to the current group.
- When a non-negative value or a hole appears, finish the current group.
- At the end, add any remaining group.

Complexity:

- Time: O(n).
- Auxiliary space: O(n) for the result.

**Interview follow-up:** What if you need the starting and ending indexes of each group?

Store indexes instead of just values:

```javascript
[
  { values: [-5, -3], start: 1, end: 2 },
  { values: [-12, -1, -20], start: 4, end: 6 },
];
```

## **5. Find the longest contiguous subarray containing only negative numbers**

**Problem statement:** Find the longest consecutive sequence of negative numbers.

**Input:**

```javascript
[10, -5, -3, -8, 4, -2, -1, -6, 7];
```

**Output:**

```javascript
{
  values: [-2, -1, -6],
  start: 5,
  end: 7,
  length: 3
}
```

### **Implementation**

```javascript
function longestNegativeSubarray(arr) {
  let bestStart = -1;
  let bestLength = 0;

  let currentStart = -1;
  let currentLength = 0;

  for (let i = 0; i < arr.length; i++) {
    const isNegative = i in arr && typeof arr[i] === "number" && arr[i] < 0;

    if (isNegative) {
      if (currentLength === 0) {
        currentStart = i;
      }

      currentLength++;

      if (currentLength > bestLength) {
        bestLength = currentLength;
        bestStart = currentStart;
      }
    } else {
      currentLength = 0;
      currentStart = -1;
    }
  }

  if (bestLength === 0) {
    return {
      values: [],
      start: -1,
      end: -1,
      length: 0,
    };
  }

  const end = bestStart + bestLength - 1;

  return {
    values: arr.slice(bestStart, end + 1),
    start: bestStart,
    end,
    length: bestLength,
  };
}
```

### **Test**

```javascript
console.log(longestNegativeSubarray([10, -5, -3, -8, 4, -2, -1, -6, 7]));
```

Output:

```javascript
{
  values: [-2, -1, -6],
  start: 5,
  end: 7,
  length: 3
}
```

### **Complexity**

- Time: O(n), including the output copy.
- Auxiliary space: O(1), excluding the returned subarray.

**Interview follow-ups:**

1. What if multiple subarrays have the same maximum length? This implementation returns the first one.
2. What if you need all longest groups? Store every group whose length equals the current maximum.
3. Can you solve it using sliding window? Yes, maintain the current window's start and length, resetting whenever a non-negative element appears.

## **6. Move all negative numbers to the beginning while preserving relative order**

**Problem statement:** Move negative values to the beginning while preserving the relative order of both negative and non-negative values.

**Input:**

```javascript
[10, -5, 3, -12, 8, -1, 0];
```

**Output:**

```javascript
[-5, -12, -1, 10, 3, 8, 0];
```

This is called a **stable partition**.

### **Approach 1: Using an auxiliary array**

```javascript
function stableNegativePartition(arr) {
  const negatives = [];
  const others = [];

  for (let i = 0; i < arr.length; i++) {
    if (!(i in arr)) continue;

    const value = arr[i];

    if (typeof value === "number" && value < 0) {
      negatives.push(value);
    } else {
      others.push(value);
    }
  }

  return negatives.concat(others);
}
```

Complexity:

- Time: O(n).
- Space: O(n).

This is usually the simplest solution.

### **Approach 2: In-place stable partition**

If you must modify the original array and preserve order:

```javascript
function stablePartitionInPlace(arr) {
  let write = 0;

  for (let read = 0; read < arr.length; read++) {
    if (!(read in arr)) continue;

    const value = arr[read];

    if (typeof value === "number" && value < 0) {
      let current = read;

      while (current > write) {
        arr[current] = arr[current - 1];
        current--;
      }

      arr[write] = value;
      write++;
    }
  }

  return arr;
}
```

Example:

```javascript
const numbers = [10, -5, 3, -12, 8, -1, 0];

console.log(stablePartitionInPlace(numbers));
// [-5, -12, -1, 10, 3, 8, 0]
```

Complexity:

- Worst-case time: O(n²).
- Auxiliary space: O(1).

**Important:** The in-place version above is intended for dense arrays. For sparse arrays, shifting must explicitly preserve holes rather than assigning `undefined` into their positions.

### **Trade-off**

| Approach             | Time  | Extra space | Stable? |
| -------------------- | ----- | ----------- | ------- |
| Two auxiliary arrays | O(n)  | O(n)        | Yes     |
| In-place insertion   | O(n²) | O(1)        | Yes     |
| Two-pointer swapping | O(n)  | O(1)        | No      |

## **7. Partition negative and non-negative numbers in place**

**Problem statement:** Rearrange an array so negative numbers appear before non-negative numbers, modifying the original array.

Unlike question 6, preserving relative order is not required.

### **Implementation: Two pointers**

```javascript
function partitionInPlace(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    while (
      left <= right &&
      left in arr &&
      typeof arr[left] === "number" &&
      arr[left] < 0
    ) {
      left++;
    }

    while (
      left <= right &&
      right in arr &&
      !(typeof arr[right] === "number" && arr[right] < 0)
    ) {
      right--;
    }

    if (left < right) {
      [arr[left], arr[right]] = [arr[right], arr[left]];

      left++;
      right--;
    }
  }

  return arr;
}
```

### **Example**

```javascript
const numbers = [10, -5, 3, -12, 8, -1];

console.log(partitionInPlace(numbers));
```

One valid output:

```javascript
[-1, -5, -12, 3, 8, 10];
```

The order is not guaranteed.

### **How it works**

**Two-pointer visualization**

Left pointer

Right pointer

**10**

L

**-5**

**3**

**-12**

**8**

**-1**

R

Left searches for a non-negative value; right searches for a negative value. Swap them and continue.

### **Complexity**

- Time: O(n).
- Auxiliary space: O(1).
- Modifies original array.
- Not stable.

**Interview distinction:** Question 6 requires stable partitioning. Question 7 only requires the two groups to be on the correct sides.

## **8. Find negative numbers in a sorted array using binary search**

**Problem statement:** Given an ascending sorted array, find all negative numbers efficiently.

**Input:**

```javascript
[-20, -15, -8, -3, 0, 5, 10, 20];
```

**Output:**

```javascript
[-20, -15, -8, -3];
```

### **Approach: Binary search for the first non-negative number**

Because the array is sorted, all negative numbers appear before the first zero or positive number.

```javascript
function findNegativeNumbers(arr) {
  let left = 0;
  let right = arr.length;

  // Find the first index where arr[index] >= 0.
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (arr[mid] < 0) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return arr.slice(0, left);
}
```

### **Example**

```javascript
const numbers = [-20, -15, -8, -3, 0, 5, 10, 20];

console.log(findNegativeNumbers(numbers));
// [-20, -15, -8, -3]
```

### **Complexity**

Let `n` be the array length and `k` be the number of negative values.

- Binary search: O(log n).
- Copying negative values: O(k).
- Total: O(log n + k).
- Output space: O(k).

**Important assumption:** The array must be sorted in ascending numeric order. This approach assumes a dense array of ordinary numbers.

## **9. Process a million values using a generator without creating an intermediate array**

**Problem statement:** Process values one at a time, collecting negative numbers without first creating a million-element array.

### **Step 1: Create a generator**

```javascript
function* generateNumbers(count) {
  for (let i = 0; i < count; i++) {
    const value = i % 3 === 0 ? -i : i;

    yield value;
  }
}
```

### **Step 2: Process values lazily**

```javascript
function* getNegativeNumbers(iterable) {
  for (const value of iterable) {
    if (typeof value === "number" && value < 0) {
      yield value;
    }
  }
}
```

### **Step 3: Consume the generator**

```javascript
const source = generateNumbers(1_000_000);

const negatives = getNegativeNumbers(source);

let count = 0;

for (const value of negatives) {
  count++;
}

console.log(count);
```

No intermediate array is created.

### **Alternative: Count negatives directly**

If you only need the count, you don't need a second generator:

```javascript
function countNegatives(iterable) {
  let count = 0;

  for (const value of iterable) {
    if (typeof value === "number" && value < 0) {
      count++;
    }
  }

  return count;
}
```

Usage:

```javascript
console.log(countNegatives(generateNumbers(1_000_000)));
```

### **Why use generators?**

**Array approach**

```javascript
const values = Array.from(generateNumbers(1_000_000));
const negatives = values.filter((n) => n < 0);
```

Stores the complete input and the filtered output.

**Generator approach**

```javascript
for (const value of generateNumbers(1_000_000)) {
  if (value < 0) process(value);
}
```

Processes each value as it arrives, without storing the complete input.

### **Complexity**

For a stream of `n` values:

- Time: O(n).
- Auxiliary space: O(1), excluding generator state and any storage inside `process()`.

**Senior-level follow-ups:**

1. How would you handle an infinite generator?
2. How would you stop processing after 100 negative values?
3. How would you handle asynchronous streams?
4. How would you apply backpressure when processing network data?

For an asynchronous iterable, use `for await...of`.

```javascript
async function processNegatives(iterable) {
  for await (const value of iterable) {
    if (typeof value === "number" && value < 0) {
      console.log(value);
    }
  }
}
```

## **10. Implement a reusable&#x20;**`partition()`**&#x20;function**

**Problem statement:** Create a reusable function that divides an array into two groups based on a predicate.

- First array: values for which the predicate returns `true`.
- Second array: values for which the predicate returns `false`.

### **Implementation**

```javascript
function partition(arr, predicate, thisArg) {
  if (arr == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof predicate !== "function") {
    throw new TypeError("Predicate must be a function");
  }

  const truthy = [];
  const falsy = [];

  for (let i = 0; i < arr.length; i++) {
    if (!(i in arr)) continue;

    const value = arr[i];

    if (predicate.call(thisArg, value, i, arr)) {
      truthy.push(value);
    } else {
      falsy.push(value);
    }
  }

  return [truthy, falsy];
}
```

### **Example 1: Partition negative numbers**

```javascript
const numbers = [10, -5, 3, -12, 8, -1, 0];

const [negative, nonNegative] = partition(numbers, (num) => num < 0);

console.log(negative);
// [-5, -12, -1]

console.log(nonNegative);
// [10, 3, 8, 0]
```

### **Example 2: Partition even and odd numbers**

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

const [even, odd] = partition(numbers, (num) => num % 2 === 0);

console.log(even);
// [2, 4, 6]

console.log(odd);
// [1, 3, 5]
```

### **Example 3: Partition users by active status**

```javascript
const users = [
  { name: "A", active: true },
  { name: "B", active: false },
  { name: "C", active: true },
];

const [activeUsers, inactiveUsers] = partition(users, (user) => user.active);
```

### **Complexity**

- Time: O(n).
- Auxiliary space: O(n) for the two result arrays.
- Original array: Not modified.
- Relative order: Preserved in both result groups.

### **Alternative: Using&#x20;**`reduce()`

```javascript
function partition(arr, predicate) {
  return arr.reduce(
    (result, value, index) => {
      result[predicate(value, index, arr) ? 0 : 1].push(value);
      return result;
    },
    [[], []],
  );
}
```

Both implementations have O(n) time complexity.

# **Final revision: Choosing the right approach**

| Requirement                 | Recommended technique    |
| --------------------------- | ------------------------ |
| Second-last negative        | Reverse traversal        |
| Largest negative            | Single-pass comparison   |
| Smallest absolute negative  | Single-pass comparison   |
| Consecutive negative groups | Group tracking           |
| Longest negative sequence   | Sliding window / counter |
| Stable negative partition   | Auxiliary arrays         |
| In-place partition          | Two pointers             |
| Sorted array negatives      | Binary search            |
| Million values              | Generator                |
| Reusable classification     | `partition()`            |

## **Important interview distinctions**

Three pairs of problems are especially easy to confuse:

1. **Largest negative vs. smallest absolute negative:** For negative numbers, they produce the same value.
2. **Stable vs. unstable partition:** Stable partition preserves relative order; ordinary two-pointer partition does not.
3. **Array vs. generator:** Arrays store values; generators can produce values lazily without storing the entire input.

**Recommended next challenge:** Implement a generic `stablePartition()` that preserves sparse holes, handles a predicate and `thisArg`, and does not mutate the original array.
