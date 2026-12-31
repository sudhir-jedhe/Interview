# Product Of Array Except Self

1Given an array, calculate the product of all values except the current index for each position.
2. Check whether two strings follow the same pattern based on character mapping.
3. Given an array of numbers, separate all even values to the front and odd values to the back.
4. Validate whether a string of brackets is balanced and correctly nested.
5. Return all possible subsets from an array of numbers.
6. Remove all vowels from a string and return the modified result.
7. Count how many subarrays have a sum equal to a given target.
8. Given a string, return the longest word found inside it.
9. Find all unique triplets in an array that sum to zero.
10. Compress a string by counting repeated characters (e.g., aabbb → a2b3)
11. Reverse an array entirely without using reverse().
 12. From two strings, remove all characters in the second string from the first.
13. Given an array, find the longest increasing subsequence.
14. Determine if one string is a rotation of another string.
 15. Given an array of numbers, count how many pairs differ by exactly k.

Here are complete, production-ready JavaScript solutions for all 15 coding problems, along with time and space complexity analysis for each.

---

### 1. Product of Array Except Self

Calculates prefix and suffix products to avoid using division.

```javascript
function productExceptSelf(nums) {
  const n = nums.length;
  const result = new Array(n).fill(1);

  let prefix = 1;
  for (let i = 0; i < n; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }

  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
  }

  return result;
}
// Time Complexity: O(n) | Space Complexity: O(1) auxiliary (excluding output array)

```

---

### 2. Isomorphic Strings (Pattern Matching)

Uses two maps to ensure a 1-to-1 character mapping in both directions.

```javascript
function wordPattern(pattern, str) {
  const charToPattern = new Map();
  const patternToChar = new Map();

  if (pattern.length !== str.length) return false;

  for (let i = 0; i < pattern.length; i++) {
    const c1 = pattern[i];
    const c2 = str[i];

    if (
      (charToPattern.has(c1) && charToPattern.get(c1) !== c2) ||
      (patternToChar.has(c2) && patternToChar.get(c2) !== c1)
    ) {
      return false;
    }

    charToPattern.set(c1, c2);
    patternToChar.set(c2, c1);
  }

  return true;
}
// Time Complexity: O(n) | Space Complexity: O(k) where k is unique characters

```

---

### 3. Separate Even and Odd Numbers

Uses a two-pointer approach to segregate numbers in-place.

```javascript
function separateEvenOdd(nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    if (nums[left] % 2 === 0) {
      left++;
    } else if (nums[right] % 2 !== 0) {
      right--;
    } else {
      [nums[left], nums[right]] = [nums[right], nums[left]];
      left++;
      right--;
    }
  }
  return nums;
}
// Time Complexity: O(n) | Space Complexity: O(1)

```

---

### 4. Valid Parentheses / Balanced Brackets

Uses a stack to ensure open brackets match closed brackets in correct sequence.

```javascript
function isValidBrackets(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };

  for (const char of s) {
    if (char in map) {
      if (stack.pop() !== map[char]) return false;
    } else {
      stack.push(char);
    }
  }

  return stack.length === 0;
}
// Time Complexity: O(n) | Space Complexity: O(n)

```

---

### 5. Generate All Subsets (Power Set)

Uses backtracking to generate all possible subsets.

```javascript
function subsets(nums) {
  const result = [];

  function backtrack(index, current) {
    if (index === nums.length) {
      result.push([...current]);
      return;
    }
    // Include element
    current.push(nums[index]);
    backtrack(index + 1, current);
    current.pop();

    // Exclude element
    backtrack(index + 1, current);
  }

  backtrack(0, []);
  return result;
}
// Time Complexity: O(2^n) | Space Complexity: O(n) recursion stack depth

```

---

### 6. Remove All Vowels

Filters out vowels using Regular Expressions.

```javascript
function removeVowels(str) {
  return str.replace(/[aeiouAEIOU]/g, '');
}
// Time Complexity: O(n) | Space Complexity: O(n)

```

---

### 7. Subarray Sum Equals K

Uses a HashMap of prefix sums to count total matching continuous subarrays.

```javascript
function subarraySum(nums, k) {
  const map = new Map([[0, 1]]);
  let count = 0;
  let currentSum = 0;

  for (const num of nums) {
    currentSum += num;
    if (map.has(currentSum - k)) {
      count += map.get(currentSum - k);
    }
    map.set(currentSum, (map.get(currentSum) || 0) + 1);
  }

  return count;
}
// Time Complexity: O(n) | Space Complexity: O(n)

```

---

### 8. Find Longest Word in a String

Splits by non-alphanumeric words and tracks the longest match.

```javascript
function findLongestWord(sentence) {
  const words = sentence.match(/\w+/g) || [];
  let longest = "";

  for (const word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }

  return longest;
}
// Time Complexity: O(n) | Space Complexity: O(n)

```

---

### 9. 3Sum (Triplets That Sum to Zero)

Sorts the array and uses two pointers to avoid duplicate triplets.

```javascript
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const result = [];

  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let left = i + 1;
    let right = nums.length - 1;

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];

      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
}
// Time Complexity: O(n^2) | Space Complexity: O(1) auxiliary

```

---

### 10. String Compression

Counts consecutive matching characters.

```javascript
function compressString(str) {
  if (!str) return "";
  let compressed = "";
  let count = 1;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      count++;
    } else {
      compressed += str[i] + count;
      count = 1;
    }
  }

  return compressed.length < str.length ? compressed : str;
}
// Time Complexity: O(n) | Space Complexity: O(n)

```

---

### 11. Reverse Array Without `reverse()`

Uses two pointers to swap elements in-place.

```javascript
function reverseArray(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }

  return arr;
}
// Time Complexity: O(n) | Space Complexity: O(1)

```

---

### 12. Remove Characters in Second String from First

Uses a `Set` for $O(1)$ lookups while filtering the string.

```javascript
function removeChars(str1, str2) {
  const charsToRemove = new Set(str2);
  let result = "";

  for (const char of str1) {
    if (!charsToRemove.has(char)) {
      result += char;
    }
  }

  return result;
}
// Time Complexity: O(n + m) | Space Complexity: O(m)

```

---

### 13. Longest Increasing Subsequence

Uses Dynamic Programming with Patience Sorting / Binary Search ($O(n \log n)$ approach).

```javascript
function lengthOfLIS(nums) {
  const tails = [];

  for (const num of nums) {
    let left = 0;
    let right = tails.length;

    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (tails[mid] < num) left = mid + 1;
      else right = mid;
    }

    tails[left] = num;
  }

  return tails.length;
}
// Time Complexity: O(n log n) | Space Complexity: O(n)

```

---

### 14. Check String Rotation

Verifies if `str2` is a substring of `str1 + str1`.

```javascript
function isRotation(str1, str2) {
  if (str1.length !== str2.length || str1.length === 0) return false;
  return (str1 + str1).includes(str2);
}
// Time Complexity: O(n) | Space Complexity: O(n)

```

---

### 15. Count Pairs with Difference K

Uses a `Map` or `Set` to count values that satisfy $\vert{}a - b\vert{} = k$.

```javascript
function countKDifference(nums, k) {
  const map = new Map();
  let count = 0;

  for (const num of nums) {
    if (map.has(num - k)) count += map.get(num - k);
    if (map.has(num + k)) count += map.get(num + k);

    map.set(num, (map.get(num) || 0) + 1);
  }

  return count;
}
// Time Complexity: O(n) | Space Complexity: O(n)

```

Here are clean, optimal solutions in JavaScript and TypeScript for **Two Sum**, **Longest Substring Without Repeating Characters**, and **Valid Parentheses**.

---

### 1. Two Sum

Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.

```typescript
function twoSum(nums: number[], target: number): number[] {
  // Map stores value -> index
  const map = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement)!, i];
    }

    map.set(nums[i], i);
  }

  return [];
}

// Example: twoSum([2, 7, 11, 15], 9) => [0, 1]
// Time Complexity: O(n) | Space Complexity: O(n)

```

---

### 2. Longest Substring Without Repeating Characters

Given a string `s`, find the length of the longest substring without repeating characters.

```typescript
function lengthOfLongestSubstring(s: string): number {
  // Map stores char -> last seen index
  const lastSeen = new Map<string, number>();
  let maxLength = 0;
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];

    // If the character was seen inside the current window, move the left pointer
    if (lastSeen.has(char) && lastSeen.get(char)! >= left) {
      left = lastSeen.get(char)! + 1;
    }

    lastSeen.set(char, right);
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

// Example: lengthOfLongestSubstring("abcabcbb") => 3 ("abc")
// Time Complexity: O(n) | Space Complexity: O(k) where k is the set of unique characters

```

---

### 3. Valid Parentheses

Given a string `s` containing just the characters `'('`, `')'`, `'{'`, `'}'`, `'['` and `']'`, determine if the input string is valid.

```typescript
function isValid(s: string): boolean {
  const stack: string[] = [];
  const matchingPairs: Record<string, string> = {
    ')': '(',
    '}': '{',
    ']': '['
  };

  for (const char of s) {
    if (char in matchingPairs) {
      // If closing bracket, check if top of stack matches
      if (stack.pop() !== matchingPairs[char]) {
        return false;
      }
    } else {
      // If opening bracket, push to stack
      stack.push(char);
    }
  }

  return stack.length === 0;
}

// Example: isValid("()[]{}") => true | isValid("(]") => false
// Time Complexity: O(n) | Space Complexity: O(n)

```
