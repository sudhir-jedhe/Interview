# Problem Statement

Find the Index of the First Occurrence in a String
Easy
Topics
Companies
Given two strings needle and haystack, return the index of the first occurrence of needle in haystack, or -1 if needle is not part of haystack.

Example 1:

Input: haystack = "sadbutsad", needle = "sad"
Output: 0
Explanation: "sad" occurs at index 0 and 6.
The first occurrence is at index 0, so we return 0.
Example 2:

Input: haystack = "leetcode", needle = "leeto"
Output: -1
Explanation: "leeto" did not occur in "leetcode", so we return -1.

```js
var strStr = function (haystack, needle) {
  const slen = haystack.length;
  const plen = needle.length;
  if (slen == plen) {
    return haystack == needle ? 0 : -1;
  }
  for (let i = 0; i <= slen - plen; i++) {
    let j;
    for (j = 0; j < plen; j++) {
      if (haystack[i + j] != needle[j]) {
        break;
      }
    }
    if (j == plen) return i;
  }
  return -1;
};
```

Your brute-force solution for **LeetCode 28: Find the Index of the First Occurrence in a String** is functionally correct. It runs in $\mathcal{O}(N \times M)$ time complexity and $\mathcal{O}(1)$ space complexity, where $N$ is the length of `haystack` and $M$ is the length of `needle`.

---

### Modern JavaScript Built-In Solution

In production JavaScript, built-in string methods like `.indexOf()` or `.search()` are implemented in C++ at the engine level (V8) and run at near-native speeds:

```javascript
/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function (haystack, needle) {
  return haystack.indexOf(needle);
};

```

---

### Optimal Algorithm: KMP (Knuth-Morris-Pratt) Algorithm

If an interviewer asks for a linear **$\mathcal{O}(N + M)$** time solution without relying on built-in string functions, use the **Knuth-Morris-Pratt (KMP)** pattern-matching algorithm.

#### KMP Concept

When a character mismatch occurs during comparison:

1. Standard brute force shifts `needle` by 1 position and restarts comparison from scratch.
2. **KMP** uses a precomputed **Longest Prefix Suffix (LPS)** array to skip redundant comparisons by jumping `j` directly to the longest valid prefix.

```javascript
/**
 * KMP Pattern Matching Algorithm
 * Time Complexity: O(N + M)
 * Auxiliary Space: O(M)
 */
var strStrKMP = function (haystack, needle) {
  if (needle.length === 0) return 0;
  if (needle.length > haystack.length) return -1;

  // 1. Build Longest Prefix Suffix (LPS) table
  const lps = new Int32Array(needle.length);
  let prevLPS = 0;
  let i = 1;

  while (i < needle.length) {
    if (needle[i] === needle[prevLPS]) {
      prevLPS++;
      lps[i] = prevLPS;
      i++;
    } else if (prevLPS === 0) {
      lps[i] = 0;
      i++;
    } else {
      prevLPS = lps[prevLPS - 1];
    }
  }

  // 2. Pattern Search using LPS table
  let hIdx = 0; // Index for haystack
  let nIdx = 0; // Index for needle

  while (hIdx < haystack.length) {
    if (haystack[hIdx] === needle[nIdx]) {
      hIdx++;
      nIdx++;
    } else {
      if (nIdx === 0) {
        hIdx++;
      } else {
        nIdx = lps[nIdx - 1]; // Skip unnecessary comparisons
      }
    }

    // Full match found
    if (nIdx === needle.length) {
      return hIdx - needle.length;
    }
  }

  return -1;
};

// Verification
console.log(strStrKMP("sadbutsad", "sad")); // 0
console.log(strStrKMP("leetcode", "leeto")); // -1

```

---

### Complexity Comparison

| Algorithm                      | Time Complexity                  | Auxiliary Space  | Best For                                       |
| ------------------------------ | -------------------------------- | ---------------- | ---------------------------------------------- |
| **Brute Force (Your Code)**    | $\mathcal{O}(N \times M)$        | $\mathcal{O}(1)$ | Small strings or simple interviews             |
| **`haystack.indexOf(needle)`** | Native Engine ($\mathcal{O}(N)$) | $\mathcal{O}(1)$ | Production JS Applications                     |
| **KMP Algorithm**              | **$\mathcal{O}(N + M)$**         | $\mathcal{O}(M)$ | Strict linear time requirement / Long patterns |

In **LeetCode 459: Repeated Substring Pattern**, you are given a non-empty string `s`. You need to check if it can be constructed by taking a substring of it and appending multiple copies of the substring together.

---

