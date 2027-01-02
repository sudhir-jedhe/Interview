# **LeetCode 500 – Keyboard Row**

Your original solution is **correct and optimized**. It uses a clever technique: a fixed lookup string to identify the keyboard row of each character.

Let's review both implementations and compare their trade-offs.

## **1. Problem Statement**

Given an array of words, return only those words that can be typed using characters from **one keyboard row**.

Keyboard rows:

- Row 1: `qwertyuiop`
- Row 2: `asdfghjkl`
- Row 3: `zxcvbnm`

## **2. Input**

```javascript
const words = ["Hello", "Alaska", "Dad", "Peace"];
```

## **3. Output**

```javascript
["Alaska", "Dad"];
```

## **4. Explanation**

- `"Hello"` → Uses multiple rows → Exclude.
- `"Alaska"` → Uses only the second row → Include.
- `"Dad"` → Uses only the second row → Include.
- `"Peace"` → Uses multiple rows → Exclude.

## **5. Approach 1: Your original solution (Character lookup string)**

```javascript
function findWords(words) {
  const letterRowLookup = "12210111011122000010020202";
  const matchingWords = [];

  for (const word of words) {
    const lowercaseWord = word.toLowerCase();

    const firstCharRow = letterRowLookup[lowercaseWord.charCodeAt(0) - 97];

    let isSingleRowWord = true;

    for (const character of lowercaseWord) {
      const characterRow = letterRowLookup[character.charCodeAt(0) - 97];

      if (characterRow !== firstCharRow) {
        isSingleRowWord = false;
        break;
      }
    }

    if (isSingleRowWord) {
      matchingWords.push(word);
    }
  }

  return matchingWords;
}
```

### **How does the lookup string work?**

Each character position represents a letter from `a` to `z`.

```javascript
const letterRowLookup = "12210111011122000010020202";
```

For example:

```javascript
const getKeyboardRow = (character) =>
  letterRowLookup[character.charCodeAt(0) - 97];

console.log(getKeyboardRow("q")); // 1
console.log(getKeyboardRow("a")); // 2
console.log(getKeyboardRow("z")); // 3
```

The character code calculation:

```javascript
character.charCodeAt(0) - 97;
```

Converts a lowercase letter into an array-like index:

| Character | ASCII code | Index |
| --------- | ---------- | ----- |
| a         | 97         | 0     |
| b         | 98         | 1     |
| c         | 99         | 2     |
| z         | 122        | 25    |

### **Complexity**

Let N be the number of words and L the maximum word length.

- Time: O(N × L)
- Auxiliary space: O(1), excluding the output.

## **6. Approach 2: Using Set (Recommended for readability)**

We can create three Sets representing the keyboard rows.

```javascript
function findWords(words) {
  const keyboardRowSets = [
    new Set("qwertyuiop"),
    new Set("asdfghjkl"),
    new Set("zxcvbnm"),
  ];

  return words.filter((word) => {
    const lowercaseWord = word.toLowerCase();

    return keyboardRowSets.some((rowSet) =>
      [...lowercaseWord].every((character) => rowSet.has(character)),
    );
  });
}

console.log(findWords(["Hello", "Alaska", "Dad", "Peace"]));
// ["Alaska", "Dad"]
```

Here:

- `some()` checks whether any keyboard row matches.
- `every()` checks whether every character belongs to that row.
- `Set.has()` checks character membership.

Complexity:

- Time: O(N × L)
- Auxiliary space: O(1) for the fixed row Sets, excluding temporary character arrays and output.

## **7. Approach 3: Using Regular Expression**

Your regex solution is also correct for the LeetCode constraints.

```javascript
function findWords(words) {
  const singleRowPattern = /^(?:[qwertyuiop]+|[asdfghjkl]+|[zxcvbnm]+)$/i;

  return words.filter((word) => singleRowPattern.test(word));
}
```

The `+` requires at least one character, and `^` and `$` anchor the match to the entire word.

## **8. Comparison**

| Approach      | Time     | Auxiliary space       | Readability |
| ------------- | -------- | --------------------- | ----------- |
| Lookup string | O(N × L) | O(1)                  | Moderate    |
| Set + every   | O(N × L) | O(1) fixed structures | High        |
| Regex         | O(N × L) | O(1) fixed pattern    | High        |

## **9. Important edge cases**

| Input              | Expected output    |
| ------------------ | ------------------ |
| `["Alaska"]`       | `["Alaska"]`       |
| `["Hello"]`        | `[]`               |
| `["QWERTY"]`       | `["QWERTY"]`       |
| `["omk"]`          | `[]`               |
| `["adsdf", "sfd"]` | `["adsdf", "sfd"]` |
| `[]`               | `[]`               |

LeetCode guarantees non-empty English words, so your original implementation is safe under its constraints. For unrestricted input, validate empty strings and non-English characters before calculating the lookup index.

## **10. Interview follow-up questions**

1. How would you solve this without using `Map`, `Set`, or regex?
2. How would you optimize the solution for millions of words?
3. How would you support a custom keyboard layout?
4. How would you handle Unicode characters?
5. How would you find words that can be typed using at most two keyboard rows?

**Recommendation:** Your lookup-string approach is excellent for a coding interview because it achieves O(N × L) time with O(1) auxiliary space and avoids creating a Map or Set.

# **LeetCode 500 – Keyboard Row: 5 Advanced Follow-up Questions**

We'll build on your original lookup-string solution and explore alternatives, performance, custom layouts, Unicode, and multiple keyboard rows.

## **1. How would you solve this without using&#x20;**`Map`**,&#x20;**`Set`**, or regex?**

Use a **lookup array**.

Each character gets a row number:

- `1` = first row
- `2` = second row
- `3` = third row

### **Solution**

```javascript
function findWords(words) {
  const letterRowLookup = new Array(26).fill(0);

  for (const character of "qwertyuiop") {
    letterRowLookup[character.charCodeAt(0) - 97] = 1;
  }

  for (const character of "asdfghjkl") {
    letterRowLookup[character.charCodeAt(0) - 97] = 2;
  }

  for (const character of "zxcvbnm") {
    letterRowLookup[character.charCodeAt(0) - 97] = 3;
  }

  const matchingWords = [];

  for (const word of words) {
    const lowercaseWord = word.toLowerCase();
    const firstCharRow = letterRowLookup[lowercaseWord.charCodeAt(0) - 97];

    let isSingleRowWord = firstCharRow !== 0;

    for (let charIndex = 1; charIndex < lowercaseWord.length && isSingleRowWord; charIndex++) {
      const characterRow = letterRowLookup[lowercaseWord.charCodeAt(charIndex) - 97];

      if (characterRow !== firstCharRow) {
        isSingleRowWord = false;
      }
    }

    if (isSingleRowWord) matchingWords.push(word);
  }

  return matchingWords;
}
```

### **Why use an array?**

Instead of searching for a character in a Map or Set, we directly access its row using its character code.

```javascript
letterRowLookup[character.charCodeAt(0) - 97];
```

**Complexity:**

- Time: O(N × L)
- Auxiliary space: O(1), because the lookup array always has 26 entries.

This is a good interview solution when built-in lookup structures are prohibited.

## **2. How would you optimize the solution for millions of words?**

The basic algorithm already has optimal asymptotic time complexity: every character must be examined in the general case.

However, we can reduce overhead.

### **Optimization A: Avoid repeated lowercase conversions**

If input is guaranteed to be lowercase, don't call `toLowerCase()`.

If mixed-case input is allowed, convert once per word.

### **Optimization B: Early exit**

Stop checking a word immediately when a character belongs to another row.

```javascript
function findWords(words) {
  const letterRowLookup = "12210111011122000010020202";
  const matchingWords = [];

  for (const word of words) {
    const firstCharCode = word.charCodeAt(0);

    const targetRow =
      letterRowLookup[
        (firstCharCode >= 65 && firstCharCode <= 90
          ? firstCharCode + 32
          : firstCharCode) - 97
      ];

    if (targetRow === undefined) continue;

    let isSingleRowWord = true;

    for (let charIndex = 1; charIndex < word.length; charIndex++) {
      let charCode = word.charCodeAt(charIndex);

      if (charCode >= 65 && charCode <= 90) {
        charCode += 32;
      }

      if (letterRowLookup[charCode - 97] !== targetRow) {
        isSingleRowWord = false;
        break;
      }
    }

    if (isSingleRowWord) matchingWords.push(word);
  }

  return matchingWords;
}
```

This avoids allocating a lowercase copy of every word.

### **Optimization C: Process input in batches**

For millions of words, don't necessarily load the entire dataset into memory.

```javascript
async function findWordsInBatches(wordStream) {
  const letterRowLookup = "12210111011122000010020202";

  const matchingWords = [];

  for await (const wordBatch of wordStream) {
    for (const word of wordBatch) {
      const lowercaseWord = word.toLowerCase();
      const targetRow = letterRowLookup[lowercaseWord.charCodeAt(0) - 97];

      let isSingleRowWord = targetRow !== undefined;

      for (let charIndex = 1; charIndex < lowercaseWord.length && isSingleRowWord; charIndex++) {
        if (letterRowLookup[lowercaseWord.charCodeAt(charIndex) - 97] !== targetRow) {
          isSingleRowWord = false;
        }
      }

      if (isSingleRowWord) matchingWords.push(word);
    }
  }

  return matchingWords;
}
```

Here, `wordStream` is an async iterable that yields batches of words.

If the result itself is enormous, write matching words to a file or downstream stream instead of retaining everything in `matchingWords`.

### **Complexity**

| Metric          | Complexity                  |
| --------------- | --------------------------- |
| Processing time | O(N × L)                    |
| Lookup memory   | O(1)                        |
| Batch memory    | O(B)                        |
| Output memory   | O(K), if collecting results |

Where:

- N = total words.
- L = average or maximum word length.
- B = batch size.
- K = number of matching words.

**Senior interview point:** Parallel workers may help if processing is CPU-heavy and batches are large, but worker startup, data transfer, and result merging have costs. Benchmark before introducing concurrency.

## **3. How would you support a custom keyboard layout?**

Instead of hardcoding keyboard rows, accept them as function arguments.

### **Problem**

Suppose the keyboard layout is:

```javascript
const keyboardRows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
```

We want the same function to work with any keyboard layout.

### **Solution: Dynamic lookup array**

```javascript
function findWords(words, keyboardRows) {
  const rowByCharacter = {};

  keyboardRows.forEach((keyboardRow, rowIndex) => {
    for (const character of keyboardRow.toLowerCase()) {
      if (rowByCharacter[character] !== undefined) {
        throw new Error(`Duplicate keyboard character: ${character}`);
      }

      rowByCharacter[character] = rowIndex;
    }
  });

  return words.filter((word) => {
    const lowercaseWord = word.toLowerCase();
    const expectedRow = rowByCharacter[lowercaseWord[0]];

    if (expectedRow === undefined) return false;

    for (const character of lowercaseWord) {
      if (rowByCharacter[character] !== expectedRow) {
        return false;
      }
    }

    return true;
  });
}

const keyboardRows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

console.log(findWords(["Hello", "Alaska", "Dad", "Peace"], keyboardRows));

// ["Alaska", "Dad"]
```

### **What if the keyboard changes?**

```javascript
const customKeyboardRows = ["abc", "def", "ghi"];

console.log(findWords(["abc", "def", "ad", "ghi"], customKeyboardRows));

// ["abc", "def", "ghi"]
```

**Complexity:**

- Building lookup: O(K), where K is the total number of keyboard characters.
- Processing: O(N × L).
- Auxiliary space: O(K).

For a large or configurable keyboard, this is more maintainable than hardcoding a lookup string.

## **4. How would you handle Unicode characters?**

This is an important JavaScript interview topic.

JavaScript strings use UTF-16 encoding.

Consider:

```javascript
console.log("👍".length); // 2
console.log(Array.from("👍").length); // 1
```

`.length` counts UTF-16 code units, whereas `Array.from()` iterates Unicode code points.

For Unicode keyboard layouts, we should also consider:

- Accented characters.
- Different Unicode representations of the same visible character.
- Emoji and combining characters.
- Case conversion.

### **Solution A: Normalize Unicode**

For example, these strings can look identical but have different Unicode representations:

```javascript
const precomposedChar = "é";
const decomposedChar = "e\u0301";

console.log(precomposedChar === decomposedChar); // false

console.log(
  precomposedChar.normalize("NFC") === decomposedChar.normalize("NFC"),
); // true
```

Normalize input before matching.

### **Solution B: Use Unicode-aware character iteration**

```javascript
function findUnicodeWords(words, keyboardRows) {
  const rowByCharacter = new Map();

  keyboardRows.forEach((keyboardRow, rowIndex) => {
    for (const character of keyboardRow.normalize("NFC").toLowerCase()) {
      rowByCharacter.set(character, rowIndex);
    }
  });

  return words.filter((word) => {
    const normalizedCharacters = Array.from(word.normalize("NFC").toLowerCase());

    if (normalizedCharacters.length === 0) return false;

    const expectedRow = rowByCharacter.get(normalizedCharacters[0]);

    if (expectedRow === undefined) return false;

    return normalizedCharacters.every(
      (character) => rowByCharacter.get(character) === expectedRow,
    );
  });
}
```

Example:

```javascript
const unicodeKeyboardRows = ["qwertyuiop", "asdfghjklé", "zxcvbnm"];

console.log(findUnicodeWords(["café", "hello", "dad"], unicodeKeyboardRows));

// ["café"]
```

### **What about emoji and combining marks?**

`Array.from()` handles code points, but not complete user-perceived characters.

For example:

```javascript
console.log(Array.from("👍🏽").length); // 2
```

If keyboard keys can contain multi-code-point graphemes, use `Intl.Segmenter`:

```javascript
const graphemeSegmenter = new Intl.Segmenter("en", {
  granularity: "grapheme",
});

const graphemeClusters = [...graphemeSegmenter.segment("👍🏽")].map(
  (segmentEntry) => segmentEntry.segment,
);

console.log(graphemeClusters); // ["👍🏽"]
```

**Interview takeaway:**

| JavaScript technique | What it handles                 |
| -------------------- | ------------------------------- |
| `.length`            | UTF-16 code units               |
| `Array.from()`       | Unicode code points             |
| `Intl.Segmenter`     | Grapheme clusters               |
| `.normalize("NFC")`  | Canonical Unicode normalization |

Note: `toLowerCase()` is not a complete Unicode case-folding implementation. For production multilingual keyboard layouts, define the normalization and case-matching rules explicitly.

## **5. How would you find words that can be typed using at most two keyboard rows?**

This is an interesting variation.

Original problem:

\- All characters must belong to one row.

New problem:

- Characters can belong to one or two different rows.
- Reject words that require all three rows.

### **Approach: Bitmask**

Assign a bit to each keyboard row:

| Row    | Bit   |
| ------ | ----- |
| First  | `001` |
| Second | `010` |
| Third  | `100` |

As we process each character, combine its row bit using bitwise OR.

If the resulting mask is `111`, all three rows are required, so reject the word.

### **JavaScript solution**

```javascript
function findWordsAtMostTwoRows(words) {
  const rowBitByCharacter = new Array(26).fill(0);

  for (const character of "qwertyuiop") {
    rowBitByCharacter[character.charCodeAt(0) - 97] = 1;
  }

  for (const character of "asdfghjkl") {
    rowBitByCharacter[character.charCodeAt(0) - 97] = 2;
  }

  for (const character of "zxcvbnm") {
    rowBitByCharacter[character.charCodeAt(0) - 97] = 4;
  }

  const matchingWords = [];

  for (const word of words) {
    let usedRowsMask = 0;
    let isWithinTwoRows = true;

    for (const character of word.toLowerCase()) {
      const rowBit = rowBitByCharacter[character.charCodeAt(0) - 97];

      if (rowBit === 0) {
        isWithinTwoRows = false;
        break;
      }

      usedRowsMask |= rowBit;

      // All three rows are required.
      if (usedRowsMask === 7) {
        isWithinTwoRows = false;
        break;
      }
    }

    if (isWithinTwoRows) {
      matchingWords.push(word);
    }
  }

  return matchingWords;
}
```

### **Example**

```javascript
const words = ["Alaska", "Hello", "Dad", "Peace", "qaz", "qwe", "zxc"];

console.log(findWordsAtMostTwoRows(words));
```

Output:

```javascript
["Alaska", "Hello", "Dad", "qaz", "qwe", "zxc"];
```

`"Peace"` is excluded because it requires all three keyboard rows.

### **Dry run:&#x20;**`"qaz"`

| Character | Row | Binary mask |
| --------- | --- | ----------- |
| q         | 1   | `001`       |
| a         | 2   | `011`       |
| z         | 4   | `111`       |

The final mask is `111`, so `"qaz"` should actually be rejected.

Correct output:

```javascript
["Alaska", "Hello", "Dad", "qwe", "zxc"];
```

### **Why is bitmask useful?**

Instead of maintaining three Boolean variables:

```javascript
let usesFirstRow = false;
let usesSecondRow = false;
let usesThirdRow = false;
```

We maintain one integer:

```javascript
let usedRowsMask = 0;
usedRowsMask |= rowBit;
```

We can also count the number of rows used with:

```javascript
function countUsedRows(rowBitmask) {
  let rowCount = 0;

  while (rowBitmask > 0) {
    rowCount += rowBitmask & 1;
    rowBitmask >>= 1;
  }

  return rowCount;
}
```

Then the condition becomes:

```javascript
if (countUsedRows(usedRowsMask) <= 2) {
  // Valid
}
```

However, checking `usedRowsMask !== 7` is simpler when there are exactly three rows.

**Complexity:**

- Time: O(N × L)
- Auxiliary space: O(1), because the lookup array and bitmask have fixed sizes.

## **Final comparison of all five approaches**

| Question             | Main technique                    | Time complexity |
| -------------------- | --------------------------------- | --------------- |
| 1. No Map/Set/Regex  | Lookup array                      | O(N × L)        |
| 2. Millions of words | Early exit + batching             | O(N × L)        |
| 3. Custom keyboard   | Dynamic character-to-row lookup   | O(K + N × L)    |
| 4. Unicode           | Normalization + Unicode iteration | O(N × L)        |
| 5. At most two rows  | Bitmask                           | O(N × L)        |

## **Senior-level interview takeaway**

The important optimization is recognizing that the original problem is a **character classification problem**.

Once each character is assigned a row identifier, you can solve several variations:

- Exactly one row → All row identifiers must match.
- At most two rows → Number of distinct row identifiers must be at most two.
- Custom keyboard → Change the classification lookup.
- Unicode keyboard → Change the character segmentation and normalization strategy.
- Large input → Preserve the same algorithm but change the processing and memory strategy.

This is a useful example of how one simple lookup technique can solve multiple variations of a coding interview problem.
