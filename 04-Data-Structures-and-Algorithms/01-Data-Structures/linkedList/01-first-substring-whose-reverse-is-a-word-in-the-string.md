# **First Substring Whose Reverse Is a Word in the String**

This problem combines **string manipulation, hashing, substring generation, and optimization**.

Your approach uses a `Map` to store words and checks whether the reverse of a substring exists. The overall idea is good, but there are some important bugs in the implementation.

## **1. Problem statement**

Given a string containing space-separated words, find the first substring whose reverse is also a complete word in the original string.

Return:

- The first matching substring.
- `"-1"` if no matching substring exists.

**Input 1:**

```javascript
"mango is sweet when nam en tastes it#";
```

**Output:**

```javascript
"man";
```

**Explanation:**

- `"man"` is a substring of `"mango"`.
- Reverse of `"man"` is `"nam"`.
- `"nam"` is a complete word in the input.
- Therefore, return `"man"`.

**Input 2:**

```javascript
"hello world#";
```

**Output:**

```javascript
"-1";
```

No substring has a reverse that appears as a complete word.

## **2. Review of your implementation**

There are four important issues.

### **Issue 1: Incorrect substring boundaries**

Your code:

```javascript
for (var i = 0; i < n; i++) {
  if (s[i] == " ") {
    continue;
  }

  for (var j = 0; j < n; j++) {
    if (s[j] == " ") {
      break;
    }

    s1 = s.substring(i, j + 1);
  }
}
```

The inner loop always starts at index `0`.

It should start after `i`:

```javascript
for (let j = i; j < n; j++)
```

Otherwise, `j` can be smaller than `i`, producing incorrect or empty substrings.

### **Issue 2: Substrings can cross word boundaries**

For example:

```plaintext
mango is sweet
```

A substring should be generated from one word at a time.

Your implementation can generate substrings that cross spaces or include the `#` character.

### **Issue 3: It doesn't handle the final word reliably**

Your word-building loop inserts a word only when it encounters a space or `#`.

If the input doesn't end with `#` or a space, the final word is never inserted.

### **Issue 4: Repeated substring generation**

Your nested loops generate many unnecessary substrings, including invalid ones. We can simplify the implementation by splitting the input into words first.

## **3. Corrected implementation — Set + substring generation**

We can use a `Set` instead of a `Map` because we only need to check whether a word exists, not store an associated value.

I will define **first** as:

1. Process words from left to right.
2. Within each word, process starting positions from left to right.
3. For each starting position, check substrings from shortest to longest.

```javascript
function firstSubstring(s) {
  // Extract words and ignore spaces and # delimiters.
  const words = s.split(/[\s#]+/).filter(Boolean);

  // Store complete words for fast lookup.
  const wordSet = new Set(words);

  // Check each word from left to right.
  for (const word of words) {
    // Choose the starting position.
    for (let start = 0; start < word.length; start++) {
      // Generate substrings from shortest to longest.
      for (let end = start + 1; end <= word.length; end++) {
        const substring = word.slice(start, end);

        const reversed = [...substring].reverse().join("");

        // Reverse must exist as a complete word.
        if (wordSet.has(reversed)) {
          return substring;
        }
      }
    }
  }

  return "-1";
}

// Examples
console.log(firstSubstring("mango is sweet when nam en tastes it#")); // "man"

console.log(firstSubstring("hello world#")); // "-1"
```

### **4. Dry run**

Input:

```javascript
"mango is sweet when nam en tastes it#";
```

Complete words:

```javascript
["mango", "is", "sweet", "when", "nam", "en", "tastes", "it"];
```

Word lookup:

```javascript
Set {
    "mango",
    "is",
    "sweet",
    "when",
    "nam",
    "en",
    "tastes",
    "it"
}
```

Now process `"mango"`.

| Substring | Reversed | Exists in Set? |
| --------- | -------- | -------------- |
| `m`       | `m`      | No             |
| `ma`      | `am`     | No             |
| `man`     | `nam`    | Yes            |

Match found

Return:

```javascript
"man";
```

We stop immediately because we need only the first matching substring.

## **5. Complexity analysis**

Let:

- \\(W\\) = number of words.
- \\(L\\) = maximum word length.
- \\(T\\) = total input string length.

| Operation              | Complexity                                                                         |
| ---------------------- | ---------------------------------------------------------------------------------- |
| Split input into words | O(T)                                                                               |
| Build Set              | O(T) expected                                                                      |
| Generate substrings    | O(L²) per word                                                                     |
| Reverse each substring | O(L)                                                                               |
| Set lookup             | O(L) expected for string hashing/comparison in a conservative character-cost model |

The overall conservative upper bound is:

\\[ O(T + \sum\_{i=1}^{W} L_i^3) \\]

where \\(L_i\\) is the length of each word.

Space complexity:

\\[ O(T) \\]

for the word list and Set, excluding temporary substring/reversal allocations.

**Interview note:** There are O(L²) possible substrings in a word, but generating and reversing each substring costs up to O(L). That's why the straightforward implementation can take O(L³) time per word.

## **6. Alternative: Check every substring using a helper**

We can make the code easier to maintain by separating the reverse operation.

```javascript
function reverseString(str) {
  return [...str].reverse().join("");
}

function firstSubstringAlternative(s) {
  const words = s.split(/[\s#]+/).filter(Boolean);
  const wordSet = new Set(words);

  for (const word of words) {
    for (let i = 0; i < word.length; i++) {
      for (let j = i + 1; j <= word.length; j++) {
        const candidate = word.slice(i, j);

        if (wordSet.has(reverseString(candidate))) {
          return candidate;
        }
      }
    }
  }

  return "-1";
}
```

This has the same complexity as the previous implementation. The helper simply improves readability and reusability.

## **7. Important edge cases**

| Input            | Expected output | Reason                                                                       |
| ---------------- | --------------- | ---------------------------------------------------------------------------- |
| `"mango nam#"`   | `"man"`         | Reverse `nam` exists                                                         |
| `"hello world#"` | `"-1"`          | No matching reverse                                                          |
| `"abc cba#"`     | `"a"`           | Reverse of `a` is `a`, which is a complete word only if `a` exists           |
| `"aba#"`         | `"a"`           | The word itself contains `a`, but `a` is not a complete word; therefore `-1` |
| `"abc#"`         | `"-1"`          | No matching reverse word                                                     |
| `"level#"`       | `"l"`           | `l` is not a complete word; therefore `-1`                                   |

Correction to the table: for `"abc cba#"`, the expected result is `"abc"`? No: `"abc"` reverses to `"cba"`, which is a complete word, so the result is `"abc"` under the defined ordering. The `"a"` candidate does not match because `"a"` is not a complete word.

For `"level#"`, the expected result is `"-1"` because none of its substrings reverse to a complete word in the input.

## **8. Senior interview follow-up questions**

1. How would you return all matching substrings instead of only the first?
2. How would you return the longest matching substring?
3. How would you avoid checking duplicate substrings?
4. How would you handle case-insensitive matching?
5. How would you handle punctuation such as commas and periods?
6. How would you optimize this for very long words?
7. What changes are needed to support Unicode characters correctly?
8. What is the difference between checking whether a reversed substring exists and checking whether its reverse is a complete word?

**Key interview takeaway:** The central idea is to separate two responsibilities:

- `Set` stores complete words and provides fast membership checking.
- Nested loops generate candidate substrings.

The most important correctness condition is that the reversed substring must match a **complete word**, not merely another substring.

# **First Substring Whose Reverse Is a Word — 8 Interview Follow-ups**

We'll build on the previous solution using `Set`, substring generation, and reverse lookup.

First, one important definition:

A **matching substring** is a contiguous part of a word whose reversed value exists as a complete word in the input.

For example:

```javascript
const input = "mango is sweet when nam en tastes it#";
```

`"man"` is valid because its reverse `"nam"` is a complete word.

## **1. How would you return all matching substrings instead of only the first?**

**Approach:** Instead of returning immediately, collect every matching substring in an array.

```javascript
function findAllMatchingSubstrings(s) {
  const words = s.split(/[\s#]+/).filter(Boolean);
  const wordSet = new Set(words);

  const result = [];

  for (const word of words) {
    for (let start = 0; start < word.length; start++) {
      for (let end = start + 1; end <= word.length; end++) {
        const substring = word.slice(start, end);

        const reversed = [...substring].reverse().join("");

        if (wordSet.has(reversed)) {
          result.push(substring);
        }
      }
    }
  }

  return result;
}

console.log(findAllMatchingSubstrings("mango is sweet when nam en tastes it#"));
```

Output:

```javascript
["man", "en"];
```

Why `"en"`?

- `"en"` is a substring of `"when"`.
- Its reverse is `"ne"`, which is not a complete word.

Actually, `"en"` is not a valid match for this input. The correct output is:

```javascript
["man"];
```

**Complexity:** O(T + ΣLᵢ³) conservative time, O(T + K) space, where K is the number of matches stored.

## **2. How would you return the longest matching substring?**

**Approach:** Track the longest matching candidate instead of returning immediately.

```javascript
function findLongestMatchingSubstring(s) {
  const words = s.split(/[\s#]+/).filter(Boolean);
  const wordSet = new Set(words);

  let longest = "-1";

  for (const word of words) {
    for (let start = 0; start < word.length; start++) {
      for (let end = start + 1; end <= word.length; end++) {
        const substring = word.slice(start, end);

        if (substring.length <= longest.length && longest !== "-1") {
          continue;
        }

        const reversed = [...substring].reverse().join("");

        if (wordSet.has(reversed)) {
          longest = substring;
        }
      }
    }
  }

  return longest;
}

console.log(
  findLongestMatchingSubstring("mango is sweet when nam en tastes it#"),
); // "man"
```

**Optimization:** We skip candidates that cannot beat the current longest match.

If multiple longest substrings have the same length, this implementation returns the first encountered one.

**Complexity:** Still O(T + ΣLᵢ³) in the worst case, with potentially fewer reverse operations.

## **3. How would you avoid checking duplicate substrings?**

**Approach:** Maintain a `Set` of already-checked substrings.

This is useful when the same substring occurs in multiple words.

```javascript
function findUniqueMatchingSubstrings(s) {
  const words = s.split(/[\s#]+/).filter(Boolean);
  const wordSet = new Set(words);

  const checked = new Set();
  const result = new Set();

  for (const word of words) {
    for (let start = 0; start < word.length; start++) {
      for (let end = start + 1; end <= word.length; end++) {
        const substring = word.slice(start, end);

        // Skip duplicate candidates.
        if (checked.has(substring)) continue;

        checked.add(substring);

        const reversed = [...substring].reverse().join("");

        if (wordSet.has(reversed)) {
          result.add(substring);
        }
      }
    }
  }

  return [...result];
}
```

**Why use two Sets?**

- `checked`: avoids processing the same candidate more than once.
- `result`: ensures matching substrings are unique.

If the requirement is to return every occurrence, including repeated occurrences in different words, don't deduplicate the results.

**Complexity:** The number of unique candidates may be smaller than the total number of generated candidates. The Set itself requires O(U) additional space, where U is the number of distinct substrings encountered.

## **4. How would you handle case-insensitive matching?**

**Approach:** Normalize the words to lowercase before building the lookup Set and comparing candidates.

```javascript
function findCaseInsensitive(s) {
  const words = s
    .split(/[\s#]+/)
    .filter(Boolean)
    .map((word) => word.toLowerCase());

  const wordSet = new Set(words);

  for (const word of words) {
    for (let start = 0; start < word.length; start++) {
      for (let end = start + 1; end <= word.length; end++) {
        const substring = word.slice(start, end);

        const reversed = [...substring].reverse().join("");

        if (wordSet.has(reversed)) {
          return substring;
        }
      }
    }
  }

  return "-1";
}

console.log(findCaseInsensitive("Mango is sweet when NAM en tastes it#")); // "man"
```

The comparison becomes case-insensitive:

```javascript
"MAN".toLowerCase() === "nam".toLowerCase(); // false
```

Note that reversing `"MAN"` produces `"NAM"`, which becomes `"nam"` after lowercasing. The implementation lowercases the candidate first, so it correctly matches.

**Senior-level consideration:** For international text, use Unicode normalization too:

```javascript
const normalized = word.normalize("NFC").toLowerCase();
```

JavaScript's `toLowerCase()` is not a complete implementation of every language's Unicode case-folding rules.

## **5. How would you handle punctuation such as commas and periods?**

**Approach:** Define how punctuation should behave.

For example, suppose punctuation separates words:

```javascript
const input = "mango, is sweet. nam!";
```

We can tokenize using a Unicode-aware regular expression:

```javascript
function tokenize(s) {
  return s.match(/[\p{L}\p{N}]+/gu) || [];
}
```

Here:

- `\p{L}` matches Unicode letters.
- `\p{N}` matches Unicode numbers.
- `u` enables Unicode-aware matching.
- `g` finds all matches.

Example:

```javascript
console.log(tokenize("Hello, world. mango! nam?"));
```

Output:

```javascript
["Hello", "world", "mango", "nam"];
```

Now use those tokens in the original algorithm:

```javascript
function findWithPunctuation(s) {
  const words = tokenize(s).map((w) => w.toLowerCase());
  const wordSet = new Set(words);

  for (const word of words) {
    for (let start = 0; start < word.length; start++) {
      for (let end = start + 1; end <= word.length; end++) {
        const candidate = word.slice(start, end);
        const reversed = [...candidate].reverse().join("");

        if (wordSet.has(reversed)) {
          return candidate;
        }
      }
    }
  }

  return "-1";
}

function tokenize(s) {
  return s.match(/[\p{L}\p{N}]+/gu) || [];
}
```

**Important:** This tokenization treats apostrophes and hyphens as separators. If the problem considers `"don't"` or `"well-known"` to be individual words, the tokenizer must be adjusted.

## **6. How would you optimize this for very long words?**

The straightforward implementation generates every substring and reverses it separately.

For a word of length L:

- Number of substrings: O(L²).
- Reversing each substring: up to O(L).
- Total: O(L³).

We can improve this using a **Trie**.

### **Key idea**

Instead of repeatedly creating reversed strings, insert all complete dictionary words into a Trie.

For each ending position in the candidate word:

1. Start at the ending character.
2. Traverse backward through the candidate word.
3. Follow the corresponding Trie characters.
4. Whenever a Trie node represents a complete word, we found a matching reversed substring.

[Programming Blog & Tutorials - Unwired Learning](https://images.openai.com/static-rsc-4/JuXDhp4KTw5YCgLlQVpbOCDuL61uf50qVw5oYhr7SAp8e4DG7GRiBp2O2hLW2fWQISLcGrlFgvZfX9sc4Z_K4v2nR_aDg6sLbB0YjgLapZpqPystzRCY0sdV6c9cGtFY4t1kubKPBrJ78xaGJU9cDWB0MofF4WshwfFLy9vB_Gk?purpose=inline)

[unwiredlearning.com](https://unwiredlearning.com/blog/trie-data-structure?utm_source=chatgpt.com)

### **Trie implementation**

```javascript
function buildTrie(words) {
  const root = {};

  for (const word of words) {
    let node = root;

    for (const char of word) {
      node[char] ??= {};
      node = node[char];
    }

    node.isWord = true;
  }

  return root;
}

function findMatchesUsingTrie(s) {
  const words = s.split(/[\s#]+/).filter(Boolean);
  const trie = buildTrie(words);

  const result = [];

  for (const word of words) {
    for (let end = 0; end < word.length; end++) {
      let node = trie;

      for (let start = end; start >= 0; start--) {
        const char = word[start];

        if (!node[char]) break;

        node = node[char];

        if (node.isWord) {
          result.push(word.slice(start, end + 1));
        }
      }
    }
  }

  return result;
}

console.log(findMatchesUsingTrie("mango is sweet when nam en tastes it#")); // ["man"]
```

### **Why does this work?**

For the substring `"man"`:

```plaintext
Original substring: m a n
Read backwards:     n a m
```

The Trie contains the complete word `"nam"`.

We traverse the candidate word backward and find the terminal Trie node for `"nam"`.

### **Complexity comparison**

Let:

- T = total length of dictionary words.
- L = length of a candidate word.

| Approach                             | Time        |
| ------------------------------------ | ----------- |
| Generate and reverse every substring | O(L³)       |
| Trie backward traversal              | O(T + ΣLᵢ²) |

The Trie avoids repeatedly constructing and reversing candidate strings.

**Important:** The Trie still has O(L²) worst-case traversal per word. For arbitrary inputs where every possible substring must be considered, this is a useful improvement, but not a guarantee of linear time.

## **7. What changes are needed to support Unicode characters correctly?**

JavaScript strings use UTF-16 encoding.

Consider:

```javascript
const str = "😊abc";
```

This is why:

```javascript
str.length;
```

does not necessarily equal the number of user-perceived characters.

### **Problem with split("")**

```javascript
console.log("😊".split(""));
```

This can split a supplementary Unicode character into two UTF-16 code units.

### **Use Array.from()**

```javascript
function reverseUnicode(str) {
  return Array.from(str).reverse().join("");
}

console.log(reverseUnicode("😊abc")); // "cba😊"
```

`Array.from()` iterates Unicode code points.

### **Unicode-aware substring generation**

Use an array of code points rather than JavaScript string indexes:

```javascript
function findUnicodeSubstring(s) {
  const words = s.split(/[\s#]+/).filter(Boolean);
  const wordSet = new Set(words);

  for (const word of words) {
    const chars = Array.from(word);

    for (let start = 0; start < chars.length; start++) {
      for (let end = start + 1; end <= chars.length; end++) {
        const candidate = chars.slice(start, end).join("");

        const reversed = Array.from(candidate).reverse().join("");

        if (wordSet.has(reversed)) {
          return candidate;
        }
      }
    }
  }

  return "-1";
}
```

### **What about grapheme clusters?**

Some displayed characters contain multiple Unicode code points.

For example, a character with a combining accent can consist of a base letter and a combining mark.

If the requirement is to reverse user-perceived characters rather than code points, use `Intl.Segmenter`:

```javascript
function reverseGraphemes(str) {
  const segmenter = new Intl.Segmenter(undefined, {
    granularity: "grapheme",
  });

  const chars = [...segmenter.segment(str)].map((item) => item.segment);

  return chars.reverse().join("");
}
```

**Interview distinction:**

| Method           | What it handles     |
| ---------------- | ------------------- |
| `split("")`      | UTF-16 code units   |
| `Array.from()`   | Unicode code points |
| `Intl.Segmenter` | Grapheme clusters   |

## **8. Difference between checking whether a reversed substring exists and checking whether its reverse is a complete word**

This is one of the most important correctness conditions in this problem.

Consider:

```javascript
const input = "mango is sweet when nam en tastes it";
```

Complete words:

```javascript
["mango", "is", "sweet", "when", "nam", "en", "tastes", "it"];
```

Consider the substring:

```javascript
"man";
```

Its reverse:

```javascript
"nam";
```

`"nam"` is a complete word, so it is valid.

Now consider:

```javascript
"ma";
```

Its reverse:

```javascript
"am";
```

Even if `"am"` occurs somewhere inside another word, it is not a complete word in this input.

Therefore, it must not match.

### **Incorrect approach**

```javascript
if (s.includes(reversed)) {
  return candidate;
}
```

This checks whether the reversed value occurs anywhere in the original string.

It does not enforce word boundaries.

### **Correct approach**

```javascript
const wordSet = new Set(words);

if (wordSet.has(reversed)) {
  return candidate;
}
```

This checks whether the reversed value is one of the complete words.

**Comparison**

Incorrect for this problem

```javascript
s.includes(reversed);
```

Matches any occurrence, including part of another word.

Correct

```javascript
wordSet.has(reversed);
```

Matches only a complete word.

## **Final complexity comparison**

| Approach                     | Time complexity      | Best use                  |
| ---------------------------- | -------------------- | ------------------------- |
| Set + reverse each substring | O(ΣLᵢ³)              | Simple interview solution |
| Set + duplicate tracking     | O(ΣLᵢ³) worst case   | Avoid repeated candidates |
| Trie backward traversal      | O(T + ΣLᵢ²)          | Long words                |
| Unicode-aware implementation | Depends on algorithm | International text        |

## **Senior interview takeaways**

1. Use `Set` for complete-word membership.
2. Define what "first" means before implementing.
3. Use a result array for all matches and a tracker for the longest match.
4. Avoid repeated work with a `Set` of processed candidates.
5. Normalize case and Unicode consistently before comparison.
6. Use Trie traversal to avoid repeatedly reversing substrings.
7. Distinguish UTF-16 code units, Unicode code points, and grapheme clusters.
8. Always enforce complete-word matching rather than arbitrary substring matching.

**A particularly good interview follow-up:** Can you solve this using a Trie in O(T + ΣLᵢ²), without creating a reversed string for every candidate? The implementation in question 6 demonstrates that optimization.
