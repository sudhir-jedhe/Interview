# **Get Character at a Specific Position in JavaScript**

## **1. Problem Statement**

Given a string and an index, return the character at that particular position.

JavaScript uses **zero-based indexing**, meaning the first character is at index `0`.

### **Input**

```javascript
const inputText = "Welcome to GeeksforGeeks";
const targetIndex = 11;
```

### **Output**

```plaintext
G
```

### **Explanation**

```plaintext
W e l c o m e   t o   G e e k s f o r G e e k s
0 1 2 3 4 5 6 7 8 9 10 11
```

The character at index `11` is `G`.

## **2. Approach 1: Using&#x20;**`charAt()`

Returns the character at the specified index.

```javascript
const inputText = "Welcome to GeeksforGeeks";

console.log(inputText.charAt(11)); // G
console.log(inputText.charAt(0)); // W
console.log(inputText.charAt(5)); // m
```

**Important:** If the index is out of range, `charAt()` returns an empty string.

```javascript
console.log(inputText.charAt(100)); // ""
console.log(inputText.charAt(-1)); // ""
```

## **3. Approach 2: Using&#x20;**`substr()`

`substr(startIndex, characterCount)` extracts a substring starting at the specified position.

```javascript
const inputText = "Welcome to GeeksforGeeks";

console.log(inputText.substr(11, 1)); // G
```

Here:

- `11` is the starting index.
- `1` is the number of characters to extract.

Deprecated

`substr()` is deprecated. Avoid using it in new code.

## **4. Approach 3: Using Bracket Notation**

This is one of the simplest approaches.

```javascript
const inputText = "Welcome to GeeksforGeeks";

console.log(inputText[11]); // G
console.log(inputText[0]); // W
console.log(inputText[5]); // m
```

**Important:** If the index is out of range, it returns `undefined`.

```javascript
console.log(inputText[100]); // undefined
console.log(inputText[-1]); // undefined
```

## **5. Approach 4: Using&#x20;**`slice()`

Extracts a portion of a string without modifying the original string.

```javascript
const inputText = "Welcome to GeeksforGeeks";

console.log(inputText.slice(11, 12)); // G
```

Syntax:

```javascript
inputText.slice(startIndex, endIndex);
```

The ending index is exclusive.

For one character:

```javascript
inputText.slice(targetIndex, targetIndex + 1);
```

## **6. Comparison of All Approaches**

| Method                   | Out-of-range result | Recommendation    |
| ------------------------ | ------------------- | ----------------- |
| `charAt()`               | `""`                | Good              |
| `substr()`               | `""`                | Avoid; deprecated |
| `inputText[targetIndex]` | `undefined`         | Good              |
| `slice()`                | `""`                | Good              |

**Recommended:** Use `inputText[targetIndex]` for simple character access or `charAt()` when you specifically want an empty string for an invalid index.

## **7. Important JavaScript Edge Cases**

### **A. Negative index**

```javascript
const inputText = "JavaScript";

console.log(inputText[-1]); // undefined
console.log(inputText.charAt(-1)); // ""
console.log(inputText.at(-1)); // t
```

`at()` supports negative indexing.

### **B. Using&#x20;**`at()`

```javascript
const inputText = "JavaScript";

console.log(inputText.at(0)); // J
console.log(inputText.at(4)); // S
console.log(inputText.at(-1)); // t
console.log(inputText.at(-2)); // p
```

This is a modern and convenient alternative.

### **C. Unicode characters and emojis**

JavaScript string indexing operates on UTF-16 code units, not necessarily complete Unicode characters.

```javascript
const emojiText = "A😊B";

console.log(emojiText[1]); // First UTF-16 surrogate
console.log(emojiText.charAt(1)); // First UTF-16 surrogate
console.log(emojiText.at(1)); // First UTF-16 surrogate
```

To retrieve the complete emoji:

```javascript
console.log(Array.from(emojiText)[1]); // 😊
```

For user-perceived characters involving multiple Unicode code points, use `Intl.Segmenter`:

```javascript
const familyEmojiText = "A👨‍👩‍👧‍👦B";

const graphemeSegmenter = new Intl.Segmenter("en", {
  granularity: "grapheme",
});

const graphemeSegments = [...graphemeSegmenter.segment(familyEmojiText)];

console.log(graphemeSegments[1].segment); // 👨‍👩‍👧‍👦
```

## **8. Interview Follow-up Questions**

1. How would you get the first and last characters of a string?
2. How would you get the character at a negative index?
3. How would you retrieve multiple characters starting from a given index?
4. How would you find the character at the middle position of a string?
5. How would you get the character at a position without using `charAt()`, `at()`, or bracket notation?
6. What is the difference between `charAt()`, `charCodeAt()`, and `codePointAt()`?
7. Why does `"😊".length` return `2` instead of `1`?
8. How would you retrieve a complete emoji at a specific position?
9. How would you safely handle an index that is outside the string length?
10. What is the difference between `slice()`, `substring()`, and `substr()`?

# **JavaScript String – 10 Interview Follow-up Questions**

## **1. How would you get the first and last characters of a string?**

**Approach:** Use bracket notation or `at()`.

```javascript
function getFirstAndLastCharacters(inputText) {
  if (inputText.length === 0) {
    return { first: "", last: "" };
  }

  return {
    first: inputText[0],
    last: inputText.at(-1),
  };
}

console.log(getFirstAndLastCharacters("JavaScript"));
// { first: "J", last: "t" }
```

Alternative:

```javascript
const inputText = "JavaScript";

console.log(inputText.charAt(0)); // J
console.log(inputText.charAt(inputText.length - 1)); // t
```

**Complexity:** O(1) time and O(1) auxiliary space.

Note: These approaches access UTF-16 code units. For complete Unicode characters, use `Intl.Segmenter` where necessary.

## **2. How would you get the character at a negative index?**

**Approach:** Use `at()`, which supports negative indexing.

```javascript
const inputText = "JavaScript";

console.log(inputText.at(-1)); // t
console.log(inputText.at(-2)); // p
console.log(inputText.at(-3)); // i
```

A negative index counts from the end:

```plaintext
JavaScript
         ↑
        -1
```

Without `at()`:

```javascript
function getCharacterAtIndex(inputText, targetIndex) {
  const resolvedIndex =
    targetIndex < 0 ? inputText.length + targetIndex : targetIndex;

  return inputText[resolvedIndex];
}

console.log(getCharacterAtIndex("JavaScript", -1)); // t
console.log(getCharacterAtIndex("JavaScript", -2)); // p
```

**Complexity:** O(1) time and O(1) space.

## **3. How would you retrieve multiple characters starting from a given index?**

**Approach:** Use `slice(startIndex, endIndex)`.

```javascript
const inputText = "JavaScript";

console.log(inputText.slice(4, 10)); // Script
console.log(inputText.slice(0, 4)); // Java
console.log(inputText.slice(4)); // Script
```

Reusable function:

```javascript
function getCharactersFromIndex(inputText, startIndex, characterCount) {
  if (characterCount <= 0) return "";

  return inputText.slice(startIndex, startIndex + characterCount);
}

console.log(getCharactersFromIndex("JavaScript", 4, 3));
// Scr
```

**Explanation:**

```javascript
inputText.slice(4, 7);
```

- Start index: `4` (inclusive).
- End index: `7` (exclusive).
- Extracted characters: `Scr`.

**Complexity:** O(k) time and O(k) output space, where `k` is the number of extracted code units.

## **4. How would you find the character at the middle position of a string?**

**Approach:** Calculate the middle index using `Math.floor()`.

```javascript
function getMiddleCharacter(inputText) {
  if (inputText.length === 0) return "";

  const middleIndex = Math.floor(inputText.length / 2);

  return inputText[middleIndex];
}

console.log(getMiddleCharacter("JavaScript")); // S
console.log(getMiddleCharacter("Hello")); // l
console.log(getMiddleCharacter("Java")); // v
```

For even-length strings, this returns the character at the right-hand middle position.

If you want both middle characters:

```javascript
function getMiddleCharacters(inputText) {
  if (inputText.length === 0) return "";

  const middleIndex = Math.floor(inputText.length / 2);

  if (inputText.length % 2 === 0) {
    return inputText.slice(middleIndex - 1, middleIndex + 1);
  }

  return inputText[middleIndex];
}

console.log(getMiddleCharacters("Hello")); // l
console.log(getMiddleCharacters("Java")); // av
```

**Complexity:** O(1) for single-character access; O(1) auxiliary space.

## **5. How would you get the character at a position without using&#x20;**`charAt()`**,&#x20;**`at()`**, or bracket notation?**

**Approach:** Use `slice()`.

```javascript
function getCharacterUsingSlice(inputText, targetIndex) {
  if (targetIndex < 0 || targetIndex >= inputText.length) {
    return "";
  }

  return inputText.slice(targetIndex, targetIndex + 1);
}

console.log(getCharacterUsingSlice("JavaScript", 4)); // S
console.log(getCharacterUsingSlice("JavaScript", 100)); // ""
```

Another alternative is `substring()`:

```javascript
const inputText = "JavaScript";

console.log(inputText.substring(4, 5)); // S
```

**Complexity:** O(1) for extracting one code unit, excluding implementation-dependent allocation costs.

## **6. What is the difference between&#x20;**`charAt()`**,&#x20;**`charCodeAt()`**, and&#x20;**`codePointAt()`**?**

These methods retrieve different representations of a character.

```javascript
const emojiText = "A😊";

console.log(emojiText.charAt(0)); // A
console.log(emojiText.charCodeAt(0)); // 65
console.log(emojiText.codePointAt(0)); // 65
```

For the emoji:

```javascript
console.log(emojiText.charAt(1)); // First surrogate
console.log(emojiText.charCodeAt(1)); // 55357
console.log(emojiText.codePointAt(1)); // 128522
```

### **Comparison**

| Method          | Returns                                | Emoji support              |
| --------------- | -------------------------------------- | -------------------------- |
| `charAt()`      | String containing one UTF-16 code unit | No complete emoji          |
| `charCodeAt()`  | UTF-16 code unit number                | Returns surrogate value    |
| `codePointAt()` | Unicode code point number              | Can return full code point |

**Important:** `codePointAt()` expects a UTF-16 index, not a Unicode character position.

For example:

```javascript
const emojiText = "A😊B";

console.log(emojiText.codePointAt(1)); // 128522
console.log(emojiText.codePointAt(2)); // 56842 (second surrogate)
```

To get the Unicode code point of the emoji, use its starting UTF-16 index (`1`).

## **7. Why does&#x20;**`"😊".length`**&#x20;return 2 instead of 1?**

JavaScript strings use **UTF-16 encoding**.

Some Unicode characters require two 16-bit code units, called a surrogate pair.

The emoji `😊` has Unicode code point `U+1F60A`, which is represented using two UTF-16 code units.

```javascript
console.log("😊".length); // 2
```

Compare:

```javascript
console.log("A".length); // 1
console.log("😊".length); // 2
```

To count Unicode code points:

```javascript
console.log(Array.from("😊").length); // 1
```

Or:

```javascript
console.log([..."A😊B"].length); // 3
```

**Interview distinction:**

- `.length`: UTF-16 code units.
- `Array.from()`: Unicode code points.
- `Intl.Segmenter`: User-perceived grapheme clusters.

## **8. How would you retrieve a complete emoji at a specific position?**

**Approach 1: Use&#x20;**`Array.from()`

```javascript
function getUnicodeCharacter(inputText, targetIndex) {
  return Array.from(inputText)[targetIndex] ?? "";
}

console.log(getUnicodeCharacter("A😊B", 1)); // 😊
```

`Array.from()` iterates over Unicode code points.

**Approach 2: Use&#x20;**`Intl.Segmenter()`

For complete user-perceived characters, including joined emoji sequences:

```javascript
function getGraphemeCluster(inputText, targetIndex) {
  const graphemeSegmenter = new Intl.Segmenter("en", {
    granularity: "grapheme",
  });

  const graphemeSegments = [...graphemeSegmenter.segment(inputText)];

  return graphemeSegments[targetIndex]?.segment ?? "";
}

console.log(getGraphemeCluster("A😊B", 1)); // 😊

console.log(getGraphemeCluster("A👨‍👩‍👧‍👦B", 1)); // 👨‍👩‍👧‍👦
```

Why use `Intl.Segmenter`?

Some displayed characters consist of multiple Unicode code points. For example, a family emoji can contain several emoji joined together.

`Intl.Segmenter` treats the complete sequence as one grapheme.

**Complexity:** O(n) time and O(n) space for creating the character array.

## **9. How would you safely handle an index that is outside the string length?**

**Approach:** Validate the index before accessing the string.

```javascript
function getSafeCharacter(inputText, targetIndex) {
  if (!Number.isInteger(targetIndex)) {
    return "";
  }

  if (targetIndex < 0 || targetIndex >= inputText.length) {
    return "";
  }

  return inputText.charAt(targetIndex);
}

console.log(getSafeCharacter("JavaScript", 4)); // S
console.log(getSafeCharacter("JavaScript", 20)); // ""
console.log(getSafeCharacter("JavaScript", -1)); // ""
console.log(getSafeCharacter("JavaScript", 2.5)); // ""
```

For negative indexes, use `at()` if that behavior is desired:

```javascript
function getSafeCharacterWithNegativeIndex(inputText, targetIndex) {
  if (!Number.isInteger(targetIndex)) return "";

  return inputText.at(targetIndex) ?? "";
}

console.log(getSafeCharacterWithNegativeIndex("JavaScript", -1)); // t
console.log(getSafeCharacterWithNegativeIndex("JavaScript", 100)); // ""
```

**Interview edge cases:**

- Empty string.
- Negative index.
- Index equal to string length.
- Index greater than string length.
- Decimal index.
- `NaN` or `Infinity`.
- Unicode surrogate pairs.

## **10. What is the difference between&#x20;**`slice()`**,&#x20;**`substring()`**, and&#x20;**`substr()`**?**

All three methods extract portions of a string, but their argument handling differs.

### **A.&#x20;**`slice(startIndex, endIndex)`

- Supports negative indexes.
- End index is exclusive.
- Negative indexes count backward from the end.

```javascript
const inputText = "JavaScript";

console.log(inputText.slice(4, 10)); // Script
console.log(inputText.slice(-6)); // Script
console.log(inputText.slice(0, 4)); // Java
```

### **B.&#x20;**`substring(startIndex, endIndex)`

- Does not support negative indexing in the same way; negative values become `0`.
- If `startIndex > endIndex`, arguments are swapped.
- End index is exclusive.

```javascript
const inputText = "JavaScript";

console.log(inputText.substring(4, 10)); // Script
console.log(inputText.substring(-3, 4)); // Java
console.log(inputText.substring(4, 0)); // Java
```

### **C.&#x20;**`substr(startIndex, length)`

- Second argument represents length, not ending index.
- Supports negative starting positions.
- Deprecated; avoid in new code.

```javascript
const inputText = "JavaScript";

console.log(inputText.substr(4, 3)); // Scr
console.log(inputText.substr(-6, 6)); // Script
```

### **Comparison table**

| Feature         | `slice()` | `substring()` | `substr()`          |
| --------------- | --------- | ------------- | ------------------- |
| Second argument | End index | End index     | Length              |
| Negative start  | Supported | Treated as 0  | Supported           |
| Negative end    | Supported | Treated as 0  | Not an end argument |
| Swaps start/end | No        | Yes           | Not applicable      |
| Deprecated      | No        | No            | Yes                 |

### **Important interview examples**

```javascript
const inputText = "JavaScript";

console.log(inputText.slice(4, 1)); // ""
console.log(inputText.substring(4, 1)); // ava
console.log(inputText.substr(4, 3)); // Scr
```

## **Final Interview Revision**

| Question | Key concept                                |
| -------- | ------------------------------------------ |
| 1        | First and last character                   |
| 2        | Negative indexing with `at()`              |
| 3        | Extract multiple characters with `slice()` |
| 4        | Middle index calculation                   |
| 5        | `slice()` and `substring()`                |
| 6        | UTF-16 units vs Unicode code points        |
| 7        | Surrogate pairs                            |
| 8        | `Array.from()` and `Intl.Segmenter`        |
| 9        | Index validation                           |
| 10       | `slice()` vs `substring()` vs `substr()`   |

**Senior interview takeaway:** The most important distinction is between UTF-16 code units, Unicode code points, and grapheme clusters. This matters when building text editors, character counters, cursor navigation, input validation, and emoji-aware applications.
