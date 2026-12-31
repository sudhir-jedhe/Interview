# **Part 1 — JavaScript coding problems**

## **1. Remove duplicate characters from a string**

**Original issue:** The `filter()` and `indexOf()` approach works, but repeatedly searching the string is less efficient.

**Recommended solution:**

```javascript
function removeDuplicateCharacters(str) {
  return [...new Set(str)].join("");
}

console.log(removeDuplicateCharacters("programming"));
// "progamin"
```

**Without Set:**

```javascript
function removeDuplicateCharacters(str) {
  let result = "";

  for (const char of str) {
    if (!result.includes(char)) {
      result += char;
    }
  }

  return result;
}

console.log(removeDuplicateCharacters("programming"));
// "progamin"
```

- `Set` stores unique values and preserves insertion order.
- The first occurrence of each character is retained.
- The second approach is easy to explain in an interview.

**Complexity:** Set approach: approximately O(n) time and O(n) space.

## **2. Remove duplicate elements from an array**

```javascript
const numbers = [55, 44, 55, 67, 67, 8, 8, 65, 1, 2, 3, 3];

const uniqueNumbers = [...new Set(numbers)];

console.log(uniqueNumbers);
// [55, 44, 67, 8, 65, 1, 2, 3]

console.log(uniqueNumbers.length);
// 8
```

**Using filter:**

```javascript
const unique = numbers.filter(
  (value, index, array) => array.indexOf(value) === index,
);
```

**Interview follow-up:** Why prefer `Set`?

- `Set` lookup is typically O(1) on average.
- `filter()` with `indexOf()` can take O(n²).
- `Set` uses SameValueZero equality, which also treats `NaN` as equal to itself.

## **3. Reverse each word without changing word order**

Input:

```plaintext
India is my country
```

Expected output:

```plaintext
aidnI si ym yrtnuoc
```

```javascript
function reverseEachWord(str) {
  return str
    .split(" ")
    .map((word) => [...word].reverse().join(""))
    .join(" ");
}

console.log(reverseEachWord("India is my country"));
```

**Without **`reverse()`**:**

```javascript
function reverseEachWord(str) {
  return str
    .split(" ")
    .map((word) => {
      let reversed = "";

      for (const char of word) {
        reversed = char + reversed;
      }

      return reversed;
    })
    .join(" ");
}
```

**Important distinction:**

| Requirement           | Input                 | Output                |
| --------------------- | --------------------- | --------------------- |
| Reverse entire string | `India is my country` | `yrtnuoc ym si aidnI` |
| Reverse each word     | `India is my country` | `aidnI si ym yrtnuoc` |
| Reverse word order    | `India is my country` | `country my is India` |

## **4. Reverse an entire string**

```javascript
function reverseString(str) {
  return [...str].reverse().join("");
}

console.log(reverseString("India"));
// "aidnI"
```

**Without built-in methods:**

```javascript
function reverseString(str) {
  let result = "";

  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }

  return result;
}
```

**Senior-level edge case:** JavaScript string indexing operates on UTF-16 code units. For Unicode characters such as many emoji, `[...str]` is safer than indexing, although grapheme clusters may require `Intl.Segmenter`.

## **5. Find factorial of a number**

Mathematical definition:

\\[ n! = n \times (n-1) \times \cdots \times 1 \\]

And \\(0! = 1\\).

```javascript
function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Enter a non-negative integer");
  }

  let result = 1;

  for (let i = 2; i <= n; i++) {
    result *= i;
  }

  return result;
}

console.log(factorial(5)); // 120
console.log(factorial(0)); // 1
```

**Recursive solution:**

```javascript
function factorial(n) {
  if (n < 0 || !Number.isInteger(n)) {
    throw new Error("Invalid input");
  }

  if (n === 0 || n === 1) return 1;

  return n * factorial(n - 1);
}
```

**Complexity:**

| Approach  | Time | Auxiliary space |
| --------- | ---- | --------------- |
| Iterative | O(n) | O(1)            |
| Recursive | O(n) | O(n)            |

For larger values, JavaScript `Number` loses integer precision. Consider `BigInt`.

## **6. Check whether two strings are anagrams**

Anagrams contain the same characters with the same frequencies, regardless of order.

```javascript
function areAnagrams(str1, str2) {
  const normalize = (str) =>
    str.toLowerCase().replace(/\s/g, "").split("").sort().join("");

  return normalize(str1) === normalize(str2);
}

console.log(areAnagrams("Army", "Mary")); // true
console.log(areAnagrams("Hello", "World")); // false
```

**Optimized frequency-counter solution:**

```javascript
function areAnagrams(str1, str2) {
  const a = str1.toLowerCase().replace(/\s/g, "");
  const b = str2.toLowerCase().replace(/\s/g, "");

  if (a.length !== b.length) return false;

  const frequency = new Map();

  for (const char of a) {
    frequency.set(char, (frequency.get(char) || 0) + 1);
  }

  for (const char of b) {
    const count = frequency.get(char) || 0;

    if (count === 0) return false;

    frequency.set(char, count - 1);
  }

  return true;
}

console.log(areAnagrams("listen", "silent")); // true
```

Complexity: Sorting approach O(n log n); frequency-counter approach O(n) average time and O(k) space, where k is the number of distinct characters.

**Interview follow-up:** Should spaces, punctuation, and case matter? Clarify the requirement before implementing.

## **7. Swap two numbers using a third variable**

```javascript
let a = 10;
let b = 20;

const temp = a;
a = b;
b = temp;

console.log(a, b); // 20 10
```

## **8. Swap two numbers without a third variable**

**Using destructuring — preferred JavaScript approach:**

```javascript
let a = 10;
let b = 20;

[a, b] = [b, a];

console.log(a, b); // 20 10
```

**Using arithmetic:**

```javascript
let a = 10;
let b = 20;

a = a + b;
b = a - b;
a = a - b;

console.log(a, b); // 20 10
```

The arithmetic version can overflow JavaScript's safe integer range and is unsuitable for general-purpose swapping.

## **9. Check whether a string is a palindrome**

A palindrome reads the same forward and backward.

```javascript
function isPalindrome(str) {
  const reversed = [...str].reverse().join("");

  return str === reversed;
}

console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false
```

**Two-pointer solution:**

```javascript
function isPalindrome(str) {
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

console.log(isPalindrome("12321")); // true
```

Complexity: O(n) time and O(1) auxiliary space for the two-pointer approach.

**Important:** If the requirement says to ignore spaces, punctuation, or case, normalize the input first.

## **10. Find the longest word in a sentence**

```javascript
function longestWord(sentence) {
  const words = sentence.trim().split(/\s+/);

  let longest = "";

  for (const word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }

  return longest;
}

console.log(longestWord("React is a powerful library"));
// "powerful"
```

**Using **`reduce()`**:**

```javascript
function longestWord(sentence) {
  return sentence
    .trim()
    .split(/\s+/)
    .reduce(
      (longest, word) => (word.length > longest.length ? word : longest),
      "",
    );
}
```

Complexity: O(n) time, where n is the number of characters, and O(n) space for the split array.

## **Part 1 progress**

The first 10 problems are now rewritten with corrected implementations and interview explanations.

I'll continue the remaining coding problems in the same format, then cover the JavaScript theory, React, HTML, and CSS sections. I'll also correct outdated or misleading statements rather than simply copying them.

**Next section:** Array problems — missing numbers, duplicate values, frequency counting, moving zeroes, sorting, and searching.

