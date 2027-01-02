Your two implementations solve the same problem: **remove duplicate characters from a string while preserving the order of their first occurrence.**

The second implementation using `Set` is generally better because checking whether a character already exists is much faster on average.

Let's review both and explore interview variations.

## **1. Approach 1: Using&#x20;**`indexOf()`

```javascript
export const removeDuplicateCharacters = (inputText) => {
  if (inputText.length === 0) {
    return "";
  }

  let uniqueCharacters = "";

  for (let index = 0; index < inputText.length; index++) {
    const currentCharacter = inputText[index];

    if (uniqueCharacters.indexOf(currentCharacter) === -1) {
      uniqueCharacters += currentCharacter;
    }
  }

  return uniqueCharacters;
};

console.log(removeDuplicateCharacters("programming"));
// "progamin"
```

**How it works:**

- `indexOf()` checks whether the character already exists.
- If it doesn't exist, append it.
- Otherwise, skip it.

Complexity:

- Time: O(N²) worst case.
- Space: O(N).

Why O(N²)? Each `indexOf()` can scan the accumulated result, which can grow to N characters.

## **2. Approach 2: Using&#x20;**`Set`**&#x20;— recommended**

```javascript
export const removeDuplicateCharacters = (inputText) => {
  const seenCharacters = new Set();
  let uniqueCharacters = "";

  for (const currentCharacter of inputText) {
    if (!seenCharacters.has(currentCharacter)) {
      seenCharacters.add(currentCharacter);
      uniqueCharacters += currentCharacter;
    }
  }

  return uniqueCharacters;
};

console.log(removeDuplicateCharacters("programming"));
// "progamin"
```

**How it works:**

1. Create a Set to track previously encountered characters.
2. Iterate through the input.
3. Check whether the current character exists in the Set.
4. If it doesn't, add it to the Set and result.
5. Return the result.

Complexity:

- Time: O(N) average.
- Space: O(N).

Recommended

&#x20;Use `Set` for the standard interview solution.

## **3. Dry run**

Input:

```javascript
"programming";
```

ITERATION TRACE

| Index | Character | Already seen? | Result   |
| ----- | --------- | ------------- | -------- |
| 0     | p         | No            | p        |
| 1     | r         | No            | pr       |
| 2     | o         | No            | pro      |
| 3     | g         | No            | prog     |
| 4     | r         | Yes           | prog     |
| 5     | a         | No            | proga    |
| 6     | m         | No            | progam   |
| 7     | m         | Yes           | progam   |
| 8     | i         | No            | progami  |
| 9     | n         | No            | progamin |
| 10    | g         | Yes           | progamin |

Final output:

```javascript
"progamin";
```

## **4. Alternative: Using&#x20;**`Set`**&#x20;with&#x20;**`Array.from()`

A concise implementation:

```javascript
export const removeDuplicateCharacters = (inputText) => {
  return [...new Set(inputText)].join("");
};

console.log(removeDuplicateCharacters("programming"));
// "progamin"
```

Why does this work?

- `Set` stores unique values.
- It preserves insertion order.
- Spreading converts the Set into an array.
- `join("")` creates the resulting string.

## **5. Important edge cases**

| Input           | Expected output |
| --------------- | --------------- |
| `""`            | `""`            |
| `"abc"`         | `"abc"`         |
| `"aaaa"`        | `"a"`           |
| `"aabbcc"`      | `"abc"`         |
| `"programming"` | `"progamin"`    |
| `"Hello"`       | `"Helo"`        |
| `"AaAa"`        | `"Aa"`          |
| `"123123"`      | `"123"`         |
| `"a a a"`       | `"a "`          |

**Important:** The operation is case-sensitive. `"A"` and `"a"` are different characters.

## **6. Advanced interview variations**

### **Variation 1: Remove duplicates ignoring case**

Preserve the first occurrence's original casing.

```javascript
const removeDuplicatesIgnoreCase = (inputText) => {
  const seenCharacters = new Set();
  let uniqueCharacters = "";

  for (const character of inputText) {
    const normalizedCharacter = character.toLowerCase();

    if (!seenCharacters.has(normalizedCharacter)) {
      seenCharacters.add(normalizedCharacter);
      uniqueCharacters += character;
    }
  }

  return uniqueCharacters;
};

console.log(removeDuplicatesIgnoreCase("AaBbCcA"));
// "AbC"
```

### **Variation 2: Return only duplicate characters**

```javascript
const findDuplicateCharacters = (inputText) => {
  const seenCharacters = new Set();
  const duplicateCharacters = new Set();

  for (const character of inputText) {
    if (seenCharacters.has(character)) {
      duplicateCharacters.add(character);
    } else {
      seenCharacters.add(character);
    }
  }

  return [...duplicateCharacters].join("");
};

console.log(findDuplicateCharacters("programming"));
// "rgm"
```

### **Variation 3: Remove duplicate words instead of characters**

```javascript
const removeDuplicateWords = (inputText) => {
  const seenWords = new Set();
  const uniqueWords = [];

  for (const word of inputText.split(/\s+/)) {
    if (word && !seenWords.has(word)) {
      seenWords.add(word);
      uniqueWords.push(word);
    }
  }

  return uniqueWords.join(" ");
};

console.log(removeDuplicateWords("hello world hello javascript world"));
// "hello world javascript"
```

### **Variation 4: Keep only characters occurring exactly once**

```javascript
const removeRepeatedCharacters = (inputText) => {
  const characterCounts = new Map();

  for (const character of inputText) {
    characterCounts.set(character, (characterCounts.get(character) || 0) + 1);
  }

  return [...inputText]
    .filter((character) => characterCounts.get(character) === 1)
    .join("");
};

console.log(removeRepeatedCharacters("programming"));
// "poain"
```

### **Variation 5: Unicode-aware duplicate removal**

Your original `str[i]` implementation iterates UTF-16 code units. This can split some Unicode characters, such as emoji.

Use `for...of` to iterate Unicode code points:

```javascript
const removeDuplicateUnicodeCharacters = (inputText) => {
  return [...new Set(inputText)].join("");
};

console.log(removeDuplicateUnicodeCharacters("😀😁😀😂"));
// "😀😁😂"
```

For full user-perceived characters (grapheme clusters), including combined emoji and accented sequences, use `Intl.Segmenter`:

```javascript
const removeDuplicateGraphemes = (inputText) => {
  const segmenter = new Intl.Segmenter(undefined, {
    granularity: "grapheme",
  });

  const seenCharacters = new Set();
  const uniqueGraphemes = [];

  for (const { segment } of segmenter.segment(inputText)) {
    if (!seenCharacters.has(segment)) {
      seenCharacters.add(segment);
      uniqueGraphemes.push(segment);
    }
  }

  return uniqueGraphemes.join("");
};
```

## **7. Senior-level interview follow-up questions**

Try these variations:

**1. Remove duplicates without using Set, Map, or indexOf.**\
Hint: Consider nested loops and a frequency array for a restricted character set.

Hide hint

**2. Remove duplicates while preserving the last occurrence.**\
Hint: Think about reverse traversal and reversing the result.

Hide hint

**3. Find the first non-repeating character.**\
Hint: Use a frequency map and a second traversal.

Hide hint

**4. Remove duplicates from a string without changing its original order.**\
Hint: Preserve insertion order.

Hide hint

**5. Remove duplicates from a 100 MB text file.**\
Hint: Think about streaming and persistent state between chunks.

Hide hint

**6. Remove duplicates ignoring spaces and punctuation.**\
Hint: Define which characters should participate in deduplication.

Hide hint

**My interview recommendation:** Master the `Set` implementation first. Then understand case sensitivity, Unicode handling, preserving first versus last occurrence, and the distinction between removing repeated characters and finding characters that occur exactly once.

Let's solve all 6 variations with JavaScript implementations, dry runs, complexity analysis, and important interview edge cases.

# **1. Remove duplicates without&#x20;**`Set`**,&#x20;**`Map`**, or&#x20;**`indexOf`

There are two approaches.

### **Approach A: Nested loops**

```javascript
const removeDuplicates = (inputText) => {
  let uniqueCharacters = "";

  for (let outerIndex = 0; outerIndex < inputText.length; outerIndex++) {
    let isDuplicate = false;

    for (let innerIndex = 0; innerIndex < outerIndex; innerIndex++) {
      if (inputText[outerIndex] === inputText[innerIndex]) {
        isDuplicate = true;
        break;
      }
    }

    if (!isDuplicate) {
      uniqueCharacters += inputText[outerIndex];
    }
  }

  return uniqueCharacters;
};

console.log(removeDuplicates("programming"));
// "progamin"
```

**How it works:**

- Outer loop selects the current character.
- Inner loop checks whether it appeared earlier.
- Append only if it has not appeared before.

Complexity:

- Time: O(N²).
- Space: O(N) for output; O(1) auxiliary space.

### **Approach B: Frequency array (ASCII characters)**

```javascript
const removeDuplicates = (inputText) => {
  const seenCharacters = new Array(128).fill(false);
  let uniqueCharacters = "";

  for (const character of inputText) {
    const characterCode = character.charCodeAt(0);

    if (characterCode >= 128) {
      throw new Error("Only ASCII characters are supported");
    }

    if (!seenCharacters[characterCode]) {
      seenCharacters[characterCode] = true;
      uniqueCharacters += character;
    }
  }

  return uniqueCharacters;
};

console.log(removeDuplicates("programming"));
// "progamin"
```

Complexity:

- Time: O(N).
- Auxiliary space: O(1), because the array always has 128 entries.

**Interview point:** A frequency array works when the character set is restricted and known. It is not a general Unicode solution.

# **2. Remove duplicates while preserving the last occurrence**

Input:

```javascript
"programming";
```

Expected output:

```javascript
"poamin g"; // Not the expected output; let's derive it correctly.
```

The correct output is:

```javascript
"poaming";
```

Actually, the last occurrences in the original order are:

- p at index 0
- o at index 2
- r at index 5
- a at index 5?

Let's use a clearer example to avoid ambiguity:

Input: `"aabbcc"`

Expected output: `"abc"`.

### **Implementation: Traverse backwards**

```javascript
const removeDuplicatesKeepLast = (inputText) => {
  const seenCharacters = new Set();
  let uniqueCharacters = "";

  for (let index = inputText.length - 1; index >= 0; index--) {
    const currentCharacter = inputText[index];

    if (!seenCharacters.has(currentCharacter)) {
      seenCharacters.add(currentCharacter);
      uniqueCharacters = currentCharacter + uniqueCharacters;
    }
  }

  return uniqueCharacters;
};

console.log(removeDuplicatesKeepLast("aabbcc"));
// "abc"

console.log(removeDuplicatesKeepLast("programming"));
// "poamingr"
```

Correction: For `"programming"`, the last-occurrence order is `p, o, a, r, m, i, n, g`, so the output is `"poarming"`.

**Why reverse traversal works:**

1. Start at the last character.
2. The first time you encounter a character, it is its last occurrence.
3. Ignore earlier occurrences.
4. Prepend accepted characters to preserve their original relative order.

Complexity:

- Time: O(N) average.
- Space: O(N).

# **3. Find the first non-repeating character**

Input:

```javascript
"programming";
```

Expected output:

```javascript
"p";
```

### **Implementation using Map**

```javascript
const findFirstNonRepeatingCharacter = (inputText) => {
  const characterCounts = new Map();

  // First pass: count characters
  for (const character of inputText) {
    characterCounts.set(character, (characterCounts.get(character) || 0) + 1);
  }

  // Second pass: find first character with count 1
  for (const character of inputText) {
    if (characterCounts.get(character) === 1) {
      return character;
    }
  }

  return null;
};

console.log(findFirstNonRepeatingCharacter("programming"));
// "p"

console.log(findFirstNonRepeatingCharacter("aabbcc"));
// null
```

**Dry run:**

For `"programming"`:

| Character | Count |
| --------- | ----- |
| p         | 1     |
| r         | 2     |
| o         | 1     |
| g         | 2     |
| a         | 1     |
| m         | 2     |
| i         | 1     |
| n         | 1     |

The first character with count 1 is `p`.

Complexity:

- Time: O(N) average.
- Space: O(K), where K is the number of distinct characters.

# **4. Remove duplicates without changing original order**

This is the standard stable deduplication problem.

```javascript
const removeDuplicatesPreservingOrder = (inputText) => {
  const seenCharacters = new Set();
  const uniqueCharacters = [];

  for (const character of inputText) {
    if (!seenCharacters.has(character)) {
      seenCharacters.add(character);
      uniqueCharacters.push(character);
    }
  }

  return uniqueCharacters.join("");
};

console.log(removeDuplicatesPreservingOrder("banana"));
// "ban"

console.log(removeDuplicatesPreservingOrder("hello"));
// "helo"
```

**Why use an array for the result?**

- Set tracks which characters have appeared.
- Array stores accepted characters in their original order.
- Joining the array produces the final string.

Complexity:

- Time: O(N) average.
- Space: O(N).

This is essentially the same as the recommended solution from your original problem.

# **5. Remove duplicates from a 100 MB text file**

For very large files, don't load the complete file into memory.

Use Node.js streams and preserve the `seenCharacters` state between chunks.

### **Node.js implementation**

```javascript
import fs from "node:fs";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

const seenCharacters = new Set();

let previousWasHighSurrogate = "";

const removeDuplicateCharacters = new Transform({
  decodeStrings: false,

  transform(chunk, encoding, callback) {
    try {
      let inputText = previousWasHighSurrogate + chunk;
      previousWasHighSurrogate = "";

      // Preserve a possible UTF-16 surrogate pair across chunks.
      if (inputText.length > 0) {
        const lastCodeUnit = inputText.charCodeAt(inputText.length - 1);

        if (lastCodeUnit >= 0xd800 && lastCodeUnit <= 0xdbff) {
          previousWasHighSurrogate = inputText.slice(-1);
          inputText = inputText.slice(0, -1);
        }
      }

      let deduplicatedChunk = "";

      for (const character of inputText) {
        if (!seenCharacters.has(character)) {
          seenCharacters.add(character);
          deduplicatedChunk += character;
        }
      }

      callback(null, deduplicatedChunk);
    } catch (error) {
      callback(error);
    }
  },

  flush(callback) {
    try {
      if (
        previousWasHighSurrogate &&
        !seenCharacters.has(previousWasHighSurrogate)
      ) {
        callback(null, previousWasHighSurrogate);
      } else {
        callback(null);
      }
    } catch (error) {
      callback(error);
    }
  },
});

await pipeline(
  fs.createReadStream("input.txt", { encoding: "utf8" }),
  removeDuplicateCharacters,
  fs.createWriteStream("output.txt"),
);
```

### **Architecture**

**input.txt (100 MB)**

**Readable stream**

Read manageable chunks

**Transform stream**

Deduplicate using persistent Set

**output.txt**

Write unique characters

**Important senior-level considerations:**

- The Set must persist across chunks.
- UTF-8 characters can span byte chunks; Node's string decoder handles this when using `encoding: "utf8"`.
- The example additionally protects a UTF-16 surrogate pair split between decoded chunks.
- The Set can still grow substantially if the input contains many unique characters.
- This example deduplicates the entire file globally. It does not preserve line boundaries or word-level uniqueness.
- If the input contains arbitrary Unicode text, consider grapheme clusters using `Intl.Segmenter`, with additional handling for grapheme sequences split across chunks.

# **6. Remove duplicates ignoring spaces and punctuation**

Input:

```javascript
"Hello, World! Hello.";
```

Expected output:

```javascript
"HeloWrd";
```

Here is an implementation that:

- Ignores spaces and punctuation for duplicate checking.
- Preserves the first occurrence of each alphanumeric character.
- Preserves the original casing of accepted characters.

```javascript
const removeDuplicatesIgnoringPunctuation = (inputText) => {
  const seenCharacters = new Set();
  let deduplicatedText = "";

  for (const character of inputText) {
    if (!/[\p{L}\p{N}]/u.test(character)) {
      deduplicatedText += character;
      continue;
    }

    const normalizedCharacter = character.toLowerCase();

    if (!seenCharacters.has(normalizedCharacter)) {
      seenCharacters.add(normalizedCharacter);
      deduplicatedText += character;
    }
  }

  return deduplicatedText;
};

console.log(removeDuplicatesIgnoringPunctuation("Hello, World! Hello."));
// "Helo, Wrd! ."
```

Notice that punctuation and spaces are retained, even when the corresponding letters are removed.

If the requirement is to remove punctuation and spaces entirely, change the condition:

```javascript
const removeDuplicatesIgnoringPunctuation = (inputText) => {
  const seenCharacters = new Set();
  let deduplicatedText = "";

  for (const character of inputText) {
    if (!/[\p{L}\p{N}]/u.test(character)) {
      continue;
    }

    const normalizedCharacter = character.toLowerCase();

    if (!seenCharacters.has(normalizedCharacter)) {
      seenCharacters.add(normalizedCharacter);
      deduplicatedText += character;
    }
  }

  return deduplicatedText;
};

console.log(removeDuplicatesIgnoringPunctuation("Hello, World! Hello."));
// "HelWrd"
```

# **Final comparison**

| Problem                     | Main technique          | Time complexity |
| --------------------------- | ----------------------- | --------------- |
| 1. No Set/Map/indexOf       | Nested loops            | O(N²)           |
| 1. Restricted ASCII         | Frequency array         | O(N)            |
| 2. Preserve last occurrence | Reverse traversal + Set | O(N) average    |
| 3. First non-repeating      | Map + two passes        | O(N) average    |
| 4. Preserve original order  | Set + array             | O(N) average    |
| 5. Large file               | Node.js streaming + Set | O(N) average    |
| 6. Ignore punctuation       | Unicode regex + Set     | O(N) average    |

## **Important interview distinction**

There are three different requirements that are easy to confuse:

| Requirement                        | Example input | Output  |
| ---------------------------------- | ------------- | ------- |
| Keep first occurrence              | `"banana"`    | `"ban"` |
| Keep last occurrence               | `"banana"`    | `"bna"` |
| Keep only non-repeating characters | `"banana"`    | `"b"`   |

Mastering these distinctions is important because interviewers often change just one requirement while keeping the same problem statement.
