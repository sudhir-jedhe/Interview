# **Part 1 — JavaScript coding problems (continued)**

The uploaded notes contain several versions of the same problems. I'll consolidate them into the strongest interview-ready solution and explain where the original implementations need correction.

## **11. Palindrome using two pointers**

```javascript
function isPalindrome(value) {
  const str = String(value);

  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) return false;

    left++;
    right--;
  }

  return true;
}

console.log(isPalindrome(12321)); // true
console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false
```

**Issue in the original approach:** It printed `Palindrome` or `Not Palindrome` inside the loop. That can print contradictory results. Return `false` immediately on the first mismatch.

Complexity: O(n) time, O(1) auxiliary space.

## **12. Longest word in a sentence**

```javascript
function findLongestWord(sentence) {
  let longest = "";

  for (const word of sentence.trim().split(/\s+/)) {
    if (word.length > longest.length) {
      longest = word;
    }
  }

  return longest;
}

console.log(findLongestWord("React is a powerful JavaScript library"));
// JavaScript
```

If multiple words have the same maximum length, this returns the first one.

**Alternative using **`reduce()`**:**

```javascript
function findLongestWord(sentence) {
  return sentence
    .trim()
    .split(/\s+/)
    .reduce(
      (longest, word) => (word.length > longest.length ? word : longest),
      "",
    );
}
```

Sorting all words by length works too, but takes O(n log n) time instead of O(n).

## **13. Longest common prefix in an array**

Input:

```javascript
["go", "google", "gosh"];
```

Output:

```plaintext
go
```

**Corrected solution:**

```javascript
function longestCommonPrefix(words) {
  if (words.length === 0) return "";

  const first = words[0];

  for (let i = 0; i < first.length; i++) {
    const char = first[i];

    for (let j = 1; j < words.length; j++) {
      if (words[j][i] !== char) {
        return first.slice(0, i);
      }
    }
  }

  return first;
}

console.log(longestCommonPrefix(["go", "google", "gosh"])); // "go"
```

**Why this solution?**

- Compares characters at the same position.
- Stops immediately when a mismatch is found.
- Handles empty arrays and different string lengths.
- Doesn't need to sort or mutate the input.

Complexity: O(n × m), where n is the number of strings and m is the length of the shortest string.

## **14. Count vowels in a string**

```javascript
function countVowels(str) {
  const vowels = new Set(["a", "e", "i", "o", "u"]);
  let count = 0;

  for (const char of str.toLowerCase()) {
    if (vowels.has(char)) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("JavaScript")); // 3
```

To return the count of each vowel:

```javascript
function vowelFrequency(str) {
  const result = {
    a: 0,
    e: 0,
    i: 0,
    o: 0,
    u: 0,
  };

  for (const char of str.toLowerCase()) {
    if (Object.hasOwn(result, char)) {
      result[char]++;
    }
  }

  return result;
}

console.log(vowelFrequency("JavaScript"));
```

## **15. Count occurrences of a character**

**Bug in the original code:** The loop used `i < str.length - 1`, which skips the last character.

```javascript
function countCharacter(str, target) {
  let count = 0;

  for (const char of str) {
    if (char === target) {
      count++;
    }
  }

  return count;
}

console.log(countCharacter("priyapri", "p")); // 2
```

Using `split()`:

```javascript
function countCharacter(str, target) {
  return [...str].filter((char) => char === target).length;
}
```

Complexity: O(n) time.

## **16. Find the first pair whose sum is zero**

**Approach 1: Nested loops**

```javascript
function findZeroSumPair(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === 0) {
        return [arr[i], arr[j]];
      }
    }
  }

  return null;
}

console.log(findZeroSumPair([-5, -4, -3, -2, -1, 0, 1, 2, 3]));
// [-3, 3]
```

Complexity: O(n²) time, O(1) auxiliary space.

**Approach 2: Two pointers for sorted arrays**

```javascript
function findZeroSumPair(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const sum = arr[left] + arr[right];

    if (sum === 0) {
      return [arr[left], arr[right]];
    }

    if (sum > 0) {
      right--;
    } else {
      left++;
    }
  }

  return null;
}

console.log(findZeroSumPair([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]));
// [-5, 5]
```

Complexity: O(n) time, O(1) space, assuming the array is already sorted.

**Important:** If the input is unsorted, sort a copy first, which costs O(n log n). Don't silently assume the input is sorted.

## **17. Find the largest sum of two elements**

A more efficient approach than sorting:

```javascript
function largestPairSum(arr) {
  if (arr.length < 2) {
    throw new Error("At least two numbers are required");
  }

  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (const num of arr) {
    if (num > largest) {
      secondLargest = largest;
      largest = num;
    } else if (num > secondLargest) {
      secondLargest = num;
    }
  }

  return largest + secondLargest;
}

console.log(largestPairSum([9, 7, 8, 4, 5, 6, 1]));
// 17
```

Complexity: O(n) time and O(1) space.

This also handles negative numbers and duplicate maximum values.

## **18. Find the index of an element**

```javascript
const letters = ["a", "b", "c"];

console.log(letters.indexOf("b")); // 1
console.log(letters.indexOf("z")); // -1
```

Other useful methods:

```javascript
letters.findIndex((letter) => letter === "b");
letters.includes("b");
letters.find((letter) => letter === "b");
```

| Method        | Returns                         |
| ------------- | ------------------------------- |
| `indexOf()`   | Index or -1                     |
| `findIndex()` | Index or -1                     |
| `includes()`  | Boolean                         |
| `find()`      | Matching element or `undefined` |

## **19. Generate a Fibonacci series**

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

    [a, b] = [b, a + b];
  }

  return result;
}

console.log(fibonacci(8));
// [0, 1, 1, 2, 3, 5, 8, 13]
```

**Why the original implementation needs correction:** It pushed extra terms and used inconsistent loop boundaries.

Complexity: O(n) time and O(n) space for the returned array.

## **20. Find missing numbers in an array**

Assume numbers should be consecutive from 1 through 6.

```javascript
function findMissingNumbers(arr, max) {
  const present = new Set(arr);
  const missing = [];

  for (let i = 1; i <= max; i++) {
    if (!present.has(i)) {
      missing.push(i);
    }
  }

  return missing;
}

console.log(findMissingNumbers([1, 2, 5], 6));
// [3, 4, 6]
```

**Find one missing number using the sum formula:**

```javascript
function findMissingNumber(arr, n) {
  const expected = (n * (n + 1)) / 2;
  const actual = arr.reduce((sum, num) => sum + num, 0);

  return expected - actual;
}

console.log(findMissingNumber([1, 2, 3, 4, 6], 6));
// 5
```

This formula assumes exactly one missing number, no duplicates, and values from 1 to n.

## **21. Sort strings**

```javascript
const letters = ["d", "g", "y", "e", "r", "p"];

console.log([...letters].sort());
// ["d", "e", "g", "p", "r", "y"]
```

`sort()` mutates the original array. Use `toSorted()` when you want a non-mutating version in modern JavaScript.

## **22. Sort numbers**

```javascript
const numbers = [1, 23, 34, 2, 76, 78];

console.log([...numbers].sort((a, b) => a - b));
// [1, 2, 23, 34, 76, 78]
```

Descending:

```javascript
numbers.toSorted((a, b) => b - a);
```

**Interview question:** Why does `[1, 23, 4].sort()` not sort numerically?

By default, `sort()` compares string representations. Supply a numeric comparator.

## **23. Check whether a number is prime**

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

Why only check up to the square root? If a number has a factor larger than its square root, its matching factor must be smaller.

Complexity: O(√n) time, O(1) space.

## **24. Print prime numbers from 2 to 100**

```javascript
function getPrimes(limit) {
  const result = [];

  for (let num = 2; num <= limit; num++) {
    let prime = true;

    for (let divisor = 2; divisor <= Math.sqrt(num); divisor++) {
      if (num % divisor === 0) {
        prime = false;
        break;
      }
    }

    if (prime) result.push(num);
  }

  return result;
}

console.log(getPrimes(100));
```

For much larger ranges, the Sieve of Eratosthenes is more efficient.

## **25. Combine two arrays and return unique values**

```javascript
function uniqueValues(arr1, arr2) {
  return [...new Set([...arr1, ...arr2])];
}

console.log(uniqueValues([1, 2, 3, 4], [2, 3, 4, 5]));
// [1, 2, 3, 4, 5]
```

Complexity: O(n + m) average time and O(n + m) space.

## **26. Find the first duplicate element**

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

console.log(firstDuplicate([1, 2, 2, 5, 5])); // 2
```

This finds the first element whose second occurrence is encountered during a left-to-right scan.

Complexity: O(n) average time and O(n) space.

## **27. FizzBuzz**

```javascript
function fizzBuzz(n) {
  const result = [];

  for (let i = 1; i <= n; i++) {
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

Check the combined condition first, otherwise multiples of 15 would match the multiple-of-3 condition before reaching `FizzBuzz`.

## **28. Find the largest value in each row of a 2D array**

```javascript
function largestInEachRow(matrix) {
  return matrix.map((row) => {
    if (row.length === 0) return null;

    return Math.max(...row);
  });
}

const matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 9],
  [45, 76, 2, 1],
  [89, 90, 87, 9],
];

console.log(largestInEachRow(matrix));
// [4, 9, 76, 90]
```

For very large rows, use a loop instead of spreading into `Math.max`, because spreading a huge array can exceed argument limits.

## **29. Repeat a string N times**

```javascript
function repeatString(str, count) {
  if (!Number.isInteger(count) || count < 0) {
    throw new Error("Count must be a non-negative integer");
  }

  return str.repeat(count);
}

console.log(repeatString("JS", 3)); // JSJSJS
```

**Recursive version:**

```javascript
function repeatString(str, count) {
  if (count <= 0) return "";

  return str + repeatString(str, count - 1);
}
```

The recursive version uses O(n) call-stack space and can overflow for large counts. Prefer `repeat()` or an iterative approach.

## **30. Truncate a string**

Define the requirement clearly: the maximum output length includes the ellipsis.

```javascript
function truncateString(str, maxLength) {
  if (maxLength < 0) {
    throw new Error("Maximum length cannot be negative");
  }

  if (str.length <= maxLength) return str;

  if (maxLength <= 3) {
    return ".".repeat(maxLength);
  }

  return str.slice(0, maxLength - 3) + "...";
}

console.log(truncateString("JavaScript", 7));
// Java...
```

The original notes used `slice(0, num - 3) + "..."`, but the behavior for very small limits needs to be defined.

## **31. Convert a one-dimensional array into chunks**

```javascript
function chunkArray(arr, size) {
  if (!Number.isInteger(size) || size <= 0) {
    throw new Error("Chunk size must be a positive integer");
  }

  const result = [];

  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }

  return result;
}

console.log(chunkArray(["a", "b", "c", "d", "e"], 2));
// [["a", "b"], ["c", "d"], ["e"]]
```

**Important distinction:**

- `slice()` does not mutate the original array.
- `splice()` mutates the original array.

For reusable utility functions, non-mutating behavior is usually preferable.

## **32. Remove falsy values from an array**

```javascript
function removeFalsyValues(arr) {
  return arr.filter(Boolean);
}

console.log(
  removeFalsyValues(["hello", 0, "", false, null, undefined, "world", NaN, 9]),
);
// ["hello", "world", 9]
```

Falsy JavaScript values include:

- `false`
- `0` and `-0`
- `""`
- `null`
- `undefined`
- `NaN`
- `0n`

Be careful: this removes valid values such as zero. If zero is meaningful, use an explicit filter condition.

## **33. Check whether all characters of one string exist in another**

The original notes contain two different interpretations:

**A. Every character must exist somewhere in the first string.**

```javascript
function containsCharacters(first, second) {
  const source = new Set(first.toLowerCase());

  for (const char of second.toLowerCase()) {
    if (!source.has(char)) return false;
  }

  return true;
}

console.log(containsCharacters("hello", "hey")); // false
console.log(containsCharacters("hello", "he")); // true
```

**B. Every character must exist in the same order (subsequence).**

```javascript
function isSubsequence(source, target) {
  let j = 0;

  for (const char of source) {
    if (char === target[j]) {
      j++;
    }

    if (j === target.length) return true;
  }

  return target.length === 0;
}

console.log(isSubsequence("hello", "heo")); // true
console.log(isSubsequence("hello", "oh")); // false
```

The distinction matters: `"heo"` is a subsequence of `"hello"`, but `"hey"` is not.

## **34. Find the symmetric difference between two arrays**

Return values that occur in one array but not both.

```javascript
function symmetricDifference(arr1, arr2) {
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);

  return [
    ...arr1.filter((value) => !set2.has(value)),
    ...arr2.filter((value) => !set1.has(value)),
  ];
}

console.log(symmetricDifference([1, 2, 3, 4], [2, 3, 4, 5]));
// [1, 5]
```

This version preserves repeated unmatched values from the input arrays. If the requirement is unique output values, wrap the result in a `Set`.

## **35. Sum all numbers between two values**

```javascript
function sumRange(a, b) {
  const start = Math.min(a, b);
  const end = Math.max(a, b);

  let sum = 0;

  for (let i = start; i <= end; i++) {
    sum += i;
  }

  return sum;
}

console.log(sumRange(1, 4)); // 10
console.log(sumRange(4, 1)); // 10
```

For integer endpoints, the arithmetic-series formula is faster:

\\[ S = \frac{(end-start+1)(start+end)}{2} \\]

```javascript
function sumRange(a, b) {
  const start = Math.min(a, b);
  const end = Math.max(a, b);

  return ((end - start + 1) * (start + end)) / 2;
}
```

## **36. Remove elements from an array**

| Method          | Behavior                                    |
| --------------- | ------------------------------------------- |
| `pop()`         | Removes last element                        |
| `shift()`       | Removes first element                       |
| `splice()`      | Removes or replaces elements at an index    |
| `filter()`      | Creates a new filtered array                |
| `delete arr[i]` | Leaves an empty slot; does not shrink array |

**Remove all occurrences of a value without mutation:**

```javascript
function removeValue(arr, target) {
  return arr.filter((value) => value !== target);
}

console.log(removeValue([1, 2, 5, 3, 5, 4], 5));
// [1, 2, 3, 4]
```

**Remove all occurrences in place:**

```javascript
function removeValueInPlace(arr, target) {
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] === target) {
      arr.splice(i, 1);
    }
  }

  return arr;
}
```

Iterating backward avoids skipping elements after removal.

## **37. Print a matrix in spiral order**

Input:

```javascript
const matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];
```

Expected output:

```plaintext
[1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 6, 7, 11, 10]
```

**Reliable boundary-based solution:**

```javascript
function spiralOrder(matrix) {
  if (!matrix.length || !matrix[0].length) return [];

  const result = [];

  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;

  while (top <= bottom && left <= right) {
    // Left to right
    for (let col = left; col <= right; col++) {
      result.push(matrix[top][col]);
    }
    top++;

    // Top to bottom
    for (let row = top; row <= bottom; row++) {
      result.push(matrix[row][right]);
    }
    right--;

    // Right to left
    if (top <= bottom) {
      for (let col = right; col >= left; col--) {
        result.push(matrix[bottom][col]);
      }
      bottom--;
    }

    // Bottom to top
    if (left <= right) {
      for (let row = bottom; row >= top; row--) {
        result.push(matrix[row][left]);
      }
      left++;
    }
  }

  return result;
}

console.log(spiralOrder(matrix));
```

Complexity: O(rows × columns) time and O(rows × columns) space for the result.

**Senior-level edge cases:**

- Empty matrix.
- Single row.
- Single column.
- Rectangular matrix.
- Matrix with one element.

## **38. Currying — sum of multiple arguments**

```javascript
const sum = (a) => (b) => (c) => (d) => a + b + c + d;

console.log(sum(1)(2)(3)(4)); // 10
```

Currying transforms a function taking multiple arguments into a sequence of single-argument functions.

**Generic curry helper:**

```javascript
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }

    return (...nextArgs) => curried.apply(this, [...args, ...nextArgs]);
  };
}

function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);

console.log(curriedAdd(1)(2)(3)); // 6
console.log(curriedAdd(1, 2)(3)); // 6
console.log(curriedAdd(1)(2, 3)); // 6
```

This basic helper uses `fn.length` and does not handle every possible JavaScript signature, such as default or rest parameters.

## **39. Find sum, product, and average using **`reduce()`

```javascript
const numbers = [1, 2, 3, 4, 5];

const sum = numbers.reduce((acc, value) => acc + value, 0);

const product = numbers.reduce((acc, value) => acc * value, 1);

const average = numbers.length ? sum / numbers.length : 0;

console.log({ sum, product, average });
// { sum: 15, product: 120, average: 3 }
```

Always provide an initial accumulator value. It makes empty-array behavior predictable.

## **40. Flatten a nested array**

**Built-in solution:**

```javascript
const nested = [
  ["a", "b"],
  ["c", "d"],
  ["e", ["f", ["g", "h"]]],
];

console.log(nested.flat(Infinity));
// ["a", "b", "c", "d", "e", "f", "g", "h"]
```

**Recursive solution:**

```javascript
function flattenArray(arr) {
  const result = [];

  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flattenArray(item));
    } else {
      result.push(item);
    }
  }

  return result;
}

console.log(flattenArray(nested));
```

For extremely deep arrays, recursion may exceed the call stack; an explicit stack can avoid that limitation.

## **41. Reverse a number**

```javascript
function reverseNumber(num) {
  const sign = Math.sign(num);
  let number = Math.abs(Math.trunc(num));
  let result = 0;

  while (number > 0) {
    const digit = number % 10;
    result = result * 10 + digit;
    number = Math.floor(number / 10);
  }

  return sign * result;
}

console.log(reverseNumber(123)); // 321
console.log(reverseNumber(-456)); // -654
```

This arithmetic solution can lose precision for very large numbers. For arbitrary-size integers, use `BigInt`.

## **42. Check Armstrong number**

An Armstrong number equals the sum of its digits, each raised to the power of the number of digits.

Example:

\\[ 153 = 1^3 + 5^3 + 3^3 \\]

```javascript
function isArmstrong(num) {
  if (!Number.isInteger(num) || num < 0) return false;

  const digits = String(num).split("").map(Number);
  const power = digits.length;

  const sum = digits.reduce((total, digit) => total + digit ** power, 0);

  return sum === num;
}

console.log(isArmstrong(153)); // true
console.log(isArmstrong(123)); // false
console.log(isArmstrong(0)); // true
```

## **43. Find the closest number in an array**

```javascript
function closestNumber(arr, target) {
  if (arr.length === 0) return undefined;

  let closest = arr[0];

  for (const num of arr) {
    if (Math.abs(num - target) < Math.abs(closest - target)) {
      closest = num;
    }
  }

  return closest;
}

console.log(closestNumber([1, 10, 7, 2, 4, 9], 5));
// 4
```

This returns the first closest value when there is a tie.

Complexity: O(n) time and O(1) space. Sorting first is unnecessary.

## **44. Find the second-largest distinct number**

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

  return second === -Infinity ? null : second;
}

console.log(secondLargest([1, 2, 3, 4, 9])); // 4
console.log(secondLargest([9, 9, 8])); // 8
console.log(secondLargest([9, 9])); // null
```

The original sorting solution works for simple input, but it mutates the array and may return a duplicate maximum instead of the second-largest distinct value.

## **45. Check whether a value exists**

```javascript
const sentence = "Hello world, welcome";

console.log(sentence.includes("world")); // true

const numbers = [0, 1, 3, 5, 6, 7, 8, 9];

console.log(numbers.includes(9)); // true
```

For objects, `includes()` checks reference identity, not deep equality.

## **46. Check whether a property exists in an object**

```javascript
const student = {
  name: "Alex",
  age: 20,
  address: undefined,
};

console.log(Object.hasOwn(student, "name")); // true
console.log(Object.hasOwn(student, "address")); // true
console.log(Object.hasOwn(student, "marks")); // false
```

Difference:

```javascript
console.log("toString" in student); // true
console.log(Object.hasOwn(student, "toString")); // false
```

- `in` checks own and inherited properties.
- `Object.hasOwn()` checks only the object's own properties.
- A property with value `undefined` can still exist.

