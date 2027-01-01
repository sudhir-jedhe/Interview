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
  const rows = "12210111011122000010020202";
  const result = [];

  for (const word of words) {
    const lower = word.toLowerCase();

    const firstRow = rows[lower.charCodeAt(0) - 97];

    let valid = true;

    for (const char of lower) {
      const currentRow = rows[char.charCodeAt(0) - 97];

      if (currentRow !== firstRow) {
        valid = false;
        break;
      }
    }

    if (valid) {
      result.push(word);
    }
  }

  return result;
}
```

### **How does the lookup string work?**

Each character position represents a letter from `a` to `z`.

```javascript
const rows = "12210111011122000010020202";
```

For example:

```javascript
const row = (char) => rows[char.charCodeAt(0) - 97];

console.log(row("q")); // 1
console.log(row("a")); // 2
console.log(row("z")); // 3
```

The character code calculation:

```javascript
char.charCodeAt(0) - 97;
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
  const rows = [
    new Set("qwertyuiop"),
    new Set("asdfghjkl"),
    new Set("zxcvbnm"),
  ];

  return words.filter((word) => {
    const lower = word.toLowerCase();

    return rows.some((row) => [...lower].every((char) => row.has(char)));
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
  const regex = /^(?:[qwertyuiop]+|[asdfghjkl]+|[zxcvbnm]+)$/i;

  return words.filter((word) => regex.test(word));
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
  const row = new Array(26).fill(0);

  for (const char of "qwertyuiop") {
    row[char.charCodeAt(0) - 97] = 1;
  }

  for (const char of "asdfghjkl") {
    row[char.charCodeAt(0) - 97] = 2;
  }

  for (const char of "zxcvbnm") {
    row[char.charCodeAt(0) - 97] = 3;
  }

  const result = [];

  for (const word of words) {
    const lower = word.toLowerCase();
    const firstRow = row[lower.charCodeAt(0) - 97];

    let valid = firstRow !== 0;

    for (let i = 1; i < lower.length && valid; i++) {
      const currentRow = row[lower.charCodeAt(i) - 97];

      if (currentRow !== firstRow) {
        valid = false;
      }
    }

    if (valid) result.push(word);
  }

  return result;
}
```

### **Why use an array?**

Instead of searching for a character in a Map or Set, we directly access its row using its character code.

```javascript
row[char.charCodeAt(0) - 97];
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
  const rows = "12210111011122000010020202";
  const result = [];

  for (const word of words) {
    const first = word.charCodeAt(0);

    const target = rows[(first >= 65 && first <= 90 ? first + 32 : first) - 97];

    if (target === undefined) continue;

    let valid = true;

    for (let i = 1; i < word.length; i++) {
      let code = word.charCodeAt(i);

      if (code >= 65 && code <= 90) {
        code += 32;
      }

      if (rows[code - 97] !== target) {
        valid = false;
        break;
      }
    }

    if (valid) result.push(word);
  }

  return result;
}
```

This avoids allocating a lowercase copy of every word.

### **Optimization C: Process input in batches**

For millions of words, don't necessarily load the entire dataset into memory.

```javascript
async function findWordsInBatches(wordStream) {
  const rows = "12210111011122000010020202";

  const result = [];

  for await (const batch of wordStream) {
    for (const word of batch) {
      const lower = word.toLowerCase();
      const target = rows[lower.charCodeAt(0) - 97];

      let valid = target !== undefined;

      for (let i = 1; i < lower.length && valid; i++) {
        if (rows[lower.charCodeAt(i) - 97] !== target) {
          valid = false;
        }
      }

      if (valid) result.push(word);
    }
  }

  return result;
}
```

Here, `wordStream` is an async iterable that yields batches of words.

If the result itself is enormous, write matching words to a file or downstream stream instead of retaining everything in `result`.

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
const keyboard = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
```

We want the same function to work with any keyboard layout.

### **Solution: Dynamic lookup array**

```javascript
function findWords(words, keyboard) {
  const rowMap = {};

  keyboard.forEach((row, index) => {
    for (const char of row.toLowerCase()) {
      if (rowMap[char] !== undefined) {
        throw new Error(`Duplicate keyboard character: ${char}`);
      }

      rowMap[char] = index;
    }
  });

  return words.filter((word) => {
    const lower = word.toLowerCase();
    const targetRow = rowMap[lower[0]];

    if (targetRow === undefined) return false;

    for (const char of lower) {
      if (rowMap[char] !== targetRow) {
        return false;
      }
    }

    return true;
  });
}

const keyboard = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

console.log(findWords(["Hello", "Alaska", "Dad", "Peace"], keyboard));

// ["Alaska", "Dad"]
```

### **What if the keyboard changes?**

```javascript
const customKeyboard = ["abc", "def", "ghi"];

console.log(findWords(["abc", "def", "ad", "ghi"], customKeyboard));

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
const first = "é";
const second = "e\u0301";

console.log(first === second); // false

console.log(first.normalize("NFC") === second.normalize("NFC")); // true
```

Normalize input before matching.

### **Solution B: Use Unicode-aware character iteration**

```javascript
function findUnicodeWords(words, keyboard) {
  const rowMap = new Map();

  keyboard.forEach((row, index) => {
    for (const char of row.normalize("NFC").toLowerCase()) {
      rowMap.set(char, index);
    }
  });

  return words.filter((word) => {
    const chars = Array.from(word.normalize("NFC").toLowerCase());

    if (chars.length === 0) return false;

    const targetRow = rowMap.get(chars[0]);

    if (targetRow === undefined) return false;

    return chars.every((char) => rowMap.get(char) === targetRow);
  });
}
```

Example:

```javascript
const keyboard = ["qwertyuiop", "asdfghjklé", "zxcvbnm"];

console.log(findUnicodeWords(["café", "hello", "dad"], keyboard));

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
const segmenter = new Intl.Segmenter("en", {
  granularity: "grapheme",
});

const chars = [...segmenter.segment("👍🏽")].map((item) => item.segment);

console.log(chars); // ["👍🏽"]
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
  const rowMap = new Array(26).fill(0);

  for (const char of "qwertyuiop") {
    rowMap[char.charCodeAt(0) - 97] = 1;
  }

  for (const char of "asdfghjkl") {
    rowMap[char.charCodeAt(0) - 97] = 2;
  }

  for (const char of "zxcvbnm") {
    rowMap[char.charCodeAt(0) - 97] = 4;
  }

  const result = [];

  for (const word of words) {
    let mask = 0;
    let valid = true;

    for (const char of word.toLowerCase()) {
      const row = rowMap[char.charCodeAt(0) - 97];

      if (row === 0) {
        valid = false;
        break;
      }

      mask |= row;

      // All three rows are required.
      if (mask === 7) {
        valid = false;
        break;
      }
    }

    if (valid) {
      result.push(word);
    }
  }

  return result;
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
let row1 = false;
let row2 = false;
let row3 = false;
```

We maintain one integer:

```javascript
let mask = 0;
mask |= row;
```

We can also count the number of rows used with:

```javascript
function countBits(mask) {
  let count = 0;

  while (mask > 0) {
    count += mask & 1;
    mask >>= 1;
  }

  return count;
}
```

Then the condition becomes:

```javascript
if (countBits(mask) <= 2) {
  // Valid
}
```

However, checking `mask !== 7` is simpler when there are exactly three rows.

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
