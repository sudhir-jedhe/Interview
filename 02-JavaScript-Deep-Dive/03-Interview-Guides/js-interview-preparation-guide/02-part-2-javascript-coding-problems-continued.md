# **Part 2 — JavaScript coding problems (continued)**

Your source document continues with palindrome checks, longest-word problems, array operations, Fibonacci, missing numbers, sorting, prime numbers, and duplicate detection. I'll keep its original problem sequence where possible and correct the implementations.

## **11. Find the largest element in an array**

```javascript
function findLargest(arr) {
  if (arr.length === 0) return undefined;

  let largest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }

  return largest;
}

console.log(findLargest([10, 45, 23, 89, 12]));
// 89
```

**Using **`Math.max()`**:**

```javascript
const largest = Math.max(...[10, 45, 23, 89, 12]);
console.log(largest); // 89
```

For very large arrays, avoid spreading all elements into a function call because argument limits can be exceeded.

**Complexity:** O(n) time, O(1) auxiliary space for the loop.

## **12. Find the second-largest distinct element**

```javascript
function secondLargest(arr) {
  let largest = -Infinity;
  let second = -Infinity;

  for (const num of arr) {
    if (num > largest) {
      second = largest;
      largest = num;
    } else if (num < largest && num > second) {
      second = num;
    }
  }

  return second === -Infinity ? undefined : second;
}

console.log(secondLargest([10, 20, 30, 40, 40]));
// 30
```

This returns the second-largest **distinct** value.

Edge cases:

- Empty array → `undefined`.
- One distinct value → `undefined`.
- Negative numbers → handled correctly.
- Duplicate maximum values → ignored when finding the second distinct value.

## **13. Find the largest pair sum in an array**

The source document uses sorting and adds the final two elements. That works for positive values, but sorting is unnecessary.

```javascript
function largestPairSum(arr) {
  if (arr.length < 2) {
    throw new Error("At least two elements are required");
  }

  let first = -Infinity;
  let second = -Infinity;

  for (const num of arr) {
    if (num > first) {
      second = first;
      first = num;
    } else if (num > second) {
      second = num;
    }
  }

  return first + second;
}

console.log(largestPairSum([1, 5, 9, 3, 7]));
// 16
```

**Complexity:** O(n) time and O(1) space.

## **14. Find the index of an element**

```javascript
const letters = ["a", "b", "c"];

console.log(letters.indexOf("b")); // 1
console.log(letters.indexOf("z")); // -1
```

**Using a loop:**

```javascript
function findIndex(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }

  return -1;
}
```

`indexOf()` uses strict equality for ordinary values and returns the first matching index. For `NaN`, use `includes()` or `findIndex(Number.isNaN)`.

## **15. Generate a Fibonacci series**

The Fibonacci sequence starts with 0 and 1. Each next number is the sum of the previous two.

```javascript
function fibonacci(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Enter a non-negative integer");
  }

  const result = [];
  let a = 0;
  let b = 1;

  for (let i = 0; i < n; i++) {
    result.push(a);

    const next = a + b;
    a = b;
    b = next;
  }

  return result;
}

console.log(fibonacci(8));
// [0, 1, 1, 2, 3, 5, 8, 13]
```

**Complexity:** O(n) time and O(n) output space.

The original document's implementation pushes extra terms beyond the requested count. This version returns exactly `n` terms.

## **16. Find all missing numbers in an array**

Suppose the expected range is 1 to 6:

```javascript
const arr = [1, 2, 5];
```

Expected missing numbers:

```plaintext
[3, 4, 6]
```

**Using a Set:**

```javascript
function findMissingNumbers(arr, start, end) {
  const existing = new Set(arr);
  const missing = [];

  for (let i = start; i <= end; i++) {
    if (!existing.has(i)) {
      missing.push(i);
    }
  }

  return missing;
}

console.log(findMissingNumbers([1, 2, 5], 1, 6));
// [3, 4, 6]
```

**Complexity:** O(n + r) time and O(n) space, where `r` is the size of the expected range.

## **17. Find the first missing number in a sorted array**

The original document compares each array element with an expected sequence number. Here's a corrected version:

```javascript
function firstMissingNumber(arr, start = 1) {
  for (let i = 0; i < arr.length; i++) {
    const expected = start + i;

    if (arr[i] !== expected) {
      return expected;
    }
  }

  return start + arr.length;
}

console.log(firstMissingNumber([1, 2, 3, 4, 6]));
// 5

console.log(firstMissingNumber([1, 2, 3, 4, 5]));
// 6
```

**Assumptions:** The array is sorted, contains unique integers, and has no values outside the expected sequence.

For an unsorted array, sort it first or use a Set.

## **18. Sort an array of strings**

```javascript
function sortStrings(arr) {
  return [...arr].sort();
}

console.log(sortStrings(["d", "g", "y", "e", "r", "p"]));
// ["d", "e", "g", "p", "r", "y"]
```

`sort()` mutates the original array, so the spread creates a copy.

For locale-aware sorting:

```javascript
const names = ["Zara", "alex", "John"];

console.log([...names].sort((a, b) => a.localeCompare(b)));
```

## **19. Sort an array of numbers**

**Important interview trap:** Default `sort()` converts values to strings.

```javascript
console.log([1, 23, 34, 2, 76, 78].sort());
// [1, 2, 23, 34, 76, 78]
```

That example happens to look correct, but default sorting can produce incorrect numeric order:

```javascript
console.log([1, 100, 25, 3].sort());
// [1, 100, 25, 3]
```

**Correct numeric sorting:**

```javascript
const numbers = [1, 100, 25, 3];

const ascending = [...numbers].sort((a, b) => a - b);
const descending = [...numbers].sort((a, b) => b - a);

console.log(ascending); // [1, 3, 25, 100]
console.log(descending); // [100, 25, 3, 1]
```

## **20. Check whether a number is prime**

A prime number is greater than 1 and has exactly two positive divisors: 1 and itself.

```javascript
function isPrime(num) {
  if (!Number.isInteger(num) || num < 2) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

console.log(isPrime(17)); // true
console.log(isPrime(18)); // false
console.log(isPrime(1)); // false
```

**Why stop at the square root?**

If a number has a factor greater than its square root, it must also have a corresponding factor smaller than its square root.

**Complexity:** O(√n) time and O(1) space.

## **21. Print all prime numbers from 2 to 100**

```javascript
function printPrimes(limit) {
  const result = [];

  for (let num = 2; num <= limit; num++) {
    let prime = true;

    for (let divisor = 2; divisor <= Math.sqrt(num); divisor++) {
      if (num % divisor === 0) {
        prime = false;
        break;
      }
    }

    if (prime) {
      result.push(num);
    }
  }

  return result;
}

console.log(printPrimes(100));
```

**Complexity:** Approximately O(n√n) time and O(p) space for the resulting prime numbers.

For larger limits, the Sieve of Eratosthenes is more efficient.

## **22. Find unique values from two arrays**

Input:

```javascript
const arr1 = [1, 2, 3, 4, 4];
const arr2 = [2, 3, 4, 5, 6];
```

**Union — unique values from both arrays:**

```javascript
function uniqueElements(arr1, arr2) {
  return [...new Set([...arr1, ...arr2])];
}

console.log(uniqueElements(arr1, arr2));
// [1, 2, 3, 4, 5, 6]
```

**Find common values instead:**

```javascript
function commonElements(arr1, arr2) {
  const secondSet = new Set(arr2);

  return [...new Set(arr1)].filter((value) => secondSet.has(value));
}

console.log(commonElements(arr1, arr2));
// [2, 3, 4]
```

Interview distinction: union and intersection are different operations.

## **23. Find the first duplicate element in an array**

```javascript
function firstDuplicate(arr) {
  const seen = new Set();

  for (const value of arr) {
    if (seen.has(value)) {
      return value;
    }

    seen.add(value);
  }

  return -1;
}

console.log(firstDuplicate([1, 2, 2, 5, 5]));
// 2
```

**Why use Set instead of a plain object?**

- Set supports values of different types.
- It avoids object property-key conversion.
- It handles values such as `NaN` correctly.

**Complexity:** O(n) average time and O(n) space.

## **24. FizzBuzz**

Print:

- `Fizz` for multiples of 3.
- `Buzz` for multiples of 5.
- `FizzBuzz` for multiples of both.
- Otherwise, print the number.

```javascript
function fizzBuzz(limit) {
  const result = [];

  for (let i = 1; i <= limit; i++) {
    if (i % 15 === 0) {
      result.push("FizzBuzz");
    } else if (i % 3 === 0) {
      result.push("Fizz");
    } else if (i % 5 === 0) {
      result.push("Buzz");
    } else {
      result.push(i);
    }
  }

  return result;
}

console.log(fizzBuzz(15));
```

**Interview question:** Why check 15 first?

Because numbers divisible by both 3 and 5 must produce `FizzBuzz`, not just `Fizz` or `Buzz`.

## **25. Convert the first letter of every word to uppercase**

```javascript
function capitalizeWords(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => {
      if (!word) return word;

      return word[0].toUpperCase() + word.slice(1);
    })
    .join(" ");
}

console.log(capitalizeWords("india is my country"));
// "India Is My Country"
```

**Using a regular expression:**

```javascript
function capitalizeWords(str) {
  return str.toLowerCase().replace(/\b[a-z]/g, (char) => char.toUpperCase());
}
```

The regex approach has different behavior around punctuation and Unicode. Choose based on the expected input.

## **26. Check whether a string ends with a given character**

**Using **`endsWith()`**:**

```javascript
function confirmEnding(str, target) {
  return str.endsWith(target);
}

console.log(confirmEnding("priya", "a")); // true
console.log(confirmEnding("priya", "z")); // false
```

**Without **`endsWith()`**:**

```javascript
function confirmEnding(str, target) {
  return str.slice(-target.length) === target;
}

console.log(confirmEnding("priya", "ya")); // true
```

`slice()` handles negative indices and avoids the older `substr()` method, which is deprecated.

## **27. Find the largest element from each row of a 2D array**

Input:

```javascript
const matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 9],
  [45, 76, 2, 1],
  [89, 90, 87, 3],
];
```

Expected output:

```plaintext
[4, 9, 76, 90]
```

<details><summary>Show Solution</summary>


```javascript
function largestFromEachRow(matrix) {
  return matrix.map((row) => {
    if (row.length === 0) return undefined;

    return Math.max(...row);
  });
}

console.log(largestFromEachRow(matrix));
// [4, 9, 76, 90]
```

**Without **`Math.max()`**:**

```javascript
function largestFromEachRow(matrix) {
  const result = [];

  for (const row of matrix) {
    if (row.length === 0) {
      result.push(undefined);
      continue;
    }

    let max = row[0];

    for (const value of row) {
      if (value > max) {
        max = value;
      }
    }

    result.push(max);
  }

  return result;
}
```

Complexity: O(r × c), where `r` is the number of rows and `c` is the average number of columns.


</details>

## **Important interview follow-ups**

**Senior-level revision quiz**

Select a question to reveal its answer.

1\. What is the difference between \`sort()\` and \`toSorted()\`?

\`sort()\` mutates the original array. \`toSorted()\` returns a sorted copy and leaves the original unchanged.

2\. Why is \`indexOf()\` less efficient than Set for duplicate removal?

Repeated \`indexOf()\` searches can make the solution O(n²), while Set-based deduplication is typically O(n) average time.

3\. How do you find the first missing number in an unsorted array?

Use a Set for O(n) average time, or sort and scan for O(n log n) time.

4\. How do you find duplicates when an array contains objects?

Define what makes objects duplicates, such as an \`id\`, then track that key in a Set.

5\. How would you handle a million array elements?

Avoid unnecessary copies and sorting. Consider streaming, chunking, typed arrays, or a Web Worker depending on the operation.

**Next:** The remaining source problems include array parity sorting, moving zeroes, generating ranges, subsets, missing-number variations, kth smallest/largest, frequency sorting, and grouping anagrams. After those, we can move into the JavaScript theory questions.

Absolutely. I'll recreate the **entire uploaded interview-preparation document**, not just the JavaScript coding section.

I'll preserve its original topics and numbering where practical, correct outdated or inaccurate explanations, and add runnable examples, complexity analysis, edge cases, and senior-level follow-up questions.

The guide will cover:

1. JavaScript coding problems — strings, arrays, objects, searching, sorting, recursion, and more.
2. JavaScript fundamentals — scope, hoisting, closures, `this`, prototypes, and output questions.
3. Advanced JavaScript — promises, async/await, event loop, polyfills, and performance.
4. React — components, hooks, state, forms, routing, rendering, and optimization.
5. HTML — semantic elements, forms, DOM, storage, and Web Workers.
6. CSS — selectors, specificity, box model, positioning, Flexbox, Grid, and responsive design.

I'll work through it in sections so the explanations and code remain readable.

