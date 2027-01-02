# **Remove All Occurrences of a Character in a String**

## **1. Problem Statement**

Given a string and a character, remove **all occurrences** of that character and return the updated string.

JavaScript strings are immutable, so the original string will not be modified.

## **2. Input and Output**

**Example 1**

```javascript
const inputText = "Geeks-for-Geeks";
const characterToRemove = "-";
```

Output:

```javascript
"GeeksforGeeks";
```

**Example 2**

```javascript
const inputText = "Hello, Geeks!";
const characterToRemove = "e";
```

Output:

```javascript
"Hllo, Gks!";
```

**Example 3**

```javascript
const inputText = "banana";
const characterToRemove = "a";
```

Output:

```javascript
"bnn";
```

## **3. Explanation of Given Approaches**

### **Approach 1: Using&#x20;**`replace()`**&#x20;with Regex**

```javascript
let inputText = "Geeks-for-Geeks";
let characterToRemove = "-";

let characterPattern = new RegExp(characterToRemove, "g");

let filteredText = inputText.replace(characterPattern, "");

console.log(filteredText);
// GeeksforGeeks
```

**Explanation:**

- `RegExp()` creates a regular expression.
- `g` means global, so all matching occurrences are replaced.
- `""` replaces the matched character with an empty string.

**Important edge case:** If the character is a special regex character such as `.`, `*`, `+`, or `?`, it must be escaped before constructing the regex.

For removing a literal string, `replaceAll()` is often simpler.

### **Approach 2: Using&#x20;**`split()`**&#x20;and&#x20;**`join()`

```javascript
const inputText = "Hello, Geeks!";
const characterToRemove = "e";

const filteredText = inputText.split(characterToRemove).join("");

console.log(filteredText);
// Hllo, Gks!
```

**How it works:**

```javascript
"banana".split("a");
// ["b", "n", "n", ""]
```

Then:

```javascript
["b", "n", "n", ""].join("");
// "bnn"
```

### **Approach 3: Using a Loop**

```javascript
function removeCharacter(inputText, characterToRemove) {
  let filteredText = "";

  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    if (inputText[charIndex] !== characterToRemove) {
      filteredText += inputText[charIndex];
    }
  }

  return filteredText;
}

console.log(removeCharacter("Geeks", "e"));
// Gks
```

The loop checks each character and appends it only if it doesn't match the character to remove.

## **4. Recommended Modern JavaScript Solutions**

### **Solution 1: Using&#x20;**`replaceAll()`

For a literal string, this is the simplest solution.

```javascript
function removeCharacter(inputText, characterToRemove) {
  return inputText.replaceAll(characterToRemove, "");
}

console.log(removeCharacter("Geeks-for-Geeks", "-"));
// GeeksforGeeks

console.log(removeCharacter("banana", "a"));
// bnn
```

### **Solution 2: Using&#x20;**`filter()`**&#x20;and&#x20;**`join()`

```javascript
function removeCharacter(inputText, characterToRemove) {
  return [...inputText]
    .filter((currentCharacter) => currentCharacter !== characterToRemove)
    .join("");
}

console.log(removeCharacter("Geeks", "e"));
// Gks
```

This approach iterates over Unicode code points rather than UTF-16 code units.

### **Solution 3: Using&#x20;**`for...of`

```javascript
function removeCharacter(inputText, characterToRemove) {
  let filteredText = "";

  for (const currentCharacter of inputText) {
    if (currentCharacter !== characterToRemove) {
      filteredText += currentCharacter;
    }
  }

  return filteredText;
}

console.log(removeCharacter("Geeks-for-Geeks", "-"));
// GeeksforGeeks
```

This is a good choice when you want to understand and control the iteration.

## **5. Compare All Approaches**

| Approach               | Time complexity | Extra space |
| ---------------------- | --------------- | ----------- |
| `replaceAll()`         | O(n)            | O(n)        |
| `replace()` with regex | O(n)            | O(n)        |
| `split().join()`       | O(n)            | O(n)        |
| `filter().join()`      | O(n)            | O(n)        |
| `for...of`             | O(n)            | O(n)        |

Here, `n` is the string length. Actual performance depends on the JavaScript engine and input.

**Recommendation:**

- Use `replaceAll()` for literal substring removal.
- Use `replace()` with regex when pattern matching is required.
- Use `for...of` when custom conditions are needed.

## **6. Important JavaScript Edge Cases**

### **1. Empty string**

```javascript
removeCharacter("", "a");
// ""
```

### **2. Character does not exist**

```javascript
removeCharacter("JavaScript", "z");
// "JavaScript"
```

### **3. Remove all characters**

```javascript
removeCharacter("aaaa", "a");
// ""
```

### **4. Case sensitivity**

```javascript
removeCharacter("Apple apple", "a");
// "Apple pple"
```

Only lowercase `a` is removed.

### **5. Remove special regex characters**

With `replaceAll()`, no regex escaping is required.

```javascript
console.log("a.b.c".replaceAll(".", ""));
// abc

console.log("a+b+c".replaceAll("+", ""));
// abc
```

### **6. Unicode characters**

```javascript
console.log("Hello 😊 World".replaceAll("😊", ""));
// Hello  World
```

Be aware that some visually single characters contain multiple Unicode code points. For example, a character with a combining accent may need grapheme-aware processing.

## **7. Alternative: Remove Multiple Characters**

**Problem:** Remove all occurrences of multiple specified characters.

Input:

```javascript
const inputText = "Hello, Geeks! 123";
const charactersToRemove = ["e", "o", "1", "2"];
```

Output:

```javascript
"Hll, Gks! 3";
```

### **Using Set**

```javascript
function removeCharacters(inputText, charactersToRemove) {
  const excludedCharacters = new Set(charactersToRemove);

  return [...inputText]
    .filter((currentCharacter) => !excludedCharacters.has(currentCharacter))
    .join("");
}

console.log(removeCharacters("Hello, Geeks! 123", ["e", "o", "1", "2"]));
// Hll, Gks! 3
```

**Complexity:**

- Time: O(n + m), assuming average O(1) Set lookups.
- Space: O(n + m), including the output and Set.

## **8. Interview Follow-up Questions**

1. How would you remove all occurrences of a substring instead of a single character?
2. How would you remove multiple characters using a single regular expression?
3. How would you remove duplicate characters from a string?
4. How would you remove a character without using `replace()`, `split()`, or `filter()`?
5. How would you remove characters case-insensitively?
6. How would you remove all characters except alphabets?
7. How would you remove whitespace from a string?
8. How would you remove a character from a string without creating another string?
9. How would you remove Unicode characters correctly, including emoji?
10. How would you remove all occurrences of a character from a very large string efficiently?

# **Remove Characters from a String – 10 JavaScript Interview Follow-ups**

## **1. How would you remove all occurrences of a substring instead of a single character?**

**Problem Statement:** Remove every occurrence of a given substring from a string.

**Input:**

```javascript
const inputText = "JavaScript is great. JavaScript is powerful.";
const targetSubstring = "JavaScript";
```

**Output:**

```plaintext
 is great.  is powerful.
```

### **Approach 1: Using&#x20;**`replaceAll()`

```javascript
function removeSubstring(inputText, targetSubstring) {
  if (targetSubstring === "") return inputText;

  return inputText.replaceAll(targetSubstring, "");
}

console.log(
  removeSubstring("JavaScript is great. JavaScript is powerful.", "JavaScript"),
);
```

### **Approach 2: Using&#x20;**`indexOf()`**&#x20;and a loop**

```javascript
function removeSubstring(inputText, targetSubstring) {
  if (targetSubstring === "") return inputText;

  let filteredText = "";
  let searchStartIndex = 0;
  let matchIndex;

  while (
    (matchIndex = inputText.indexOf(targetSubstring, searchStartIndex)) !== -1
  ) {
    filteredText += inputText.slice(searchStartIndex, matchIndex);
    searchStartIndex = matchIndex + targetSubstring.length;
  }

  return filteredText + inputText.slice(searchStartIndex);
}

console.log(removeSubstring("banana", "ana"));
// bn
```

**Complexity:** O(n) for typical implementations, although repeated string concatenation and searching can have engine-dependent costs.

**Interview point:** An empty target must be handled explicitly to avoid an invalid or non-terminating search loop.

## **2. How would you remove multiple characters using a single regular expression?**

**Problem Statement:** Remove all occurrences of several specified characters.

**Input:**

```javascript
const inputText = "Hello, Geeks! 123";
const charactersToRemove = ["e", "o", "1", "2"];
```

**Output:**

```plaintext
Hll, Gks! 3
```

### **Solution using a character class**

```javascript
function removeCharacters(inputText, charactersToRemove) {
  const escapedCharacters = charactersToRemove.map((character) =>
    character.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
  );

  const removalPattern = new RegExp(`[${escapedCharacters.join("")}]`, "g");

  return inputText.replace(removalPattern, "");
}

console.log(removeCharacters("Hello, Geeks! 123", ["e", "o", "1", "2"]));
// Hll, Gks! 3
```

**Explanation:**

- A character class `[...]` matches any one character listed inside it.
- `g` finds all occurrences.
- Escaping prevents special regex characters from being interpreted as regex syntax.

**Alternative:**

```javascript
const filteredText = "Hello, Geeks! 123".replace(/[eo12]/g, "");
```

**Complexity:** O(n + m), approximately, where `n` is the string length and `m` is the number of characters to remove.

## **3. How would you remove duplicate characters from a string?**

**Problem Statement:** Keep only the first occurrence of each character.

**Input:**

```javascript
"programming";
```

**Output:**

```plaintext
progamin
```

### **Solution using Set**

```javascript
function removeDuplicateCharacters(inputText) {
  return [...new Set(inputText)].join("");
}

console.log(removeDuplicateCharacters("programming"));
// progamin
```

### **Alternative: Using a loop**

```javascript
function removeDuplicateCharacters(inputText) {
  const seenCharacters = new Set();
  let uniqueText = "";

  for (const currentCharacter of inputText) {
    if (!seenCharacters.has(currentCharacter)) {
      seenCharacters.add(currentCharacter);
      uniqueText += currentCharacter;
    }
  }

  return uniqueText;
}

console.log(removeDuplicateCharacters("banana"));
// ban
```

**Explanation:**

A `Set` stores unique values and preserves insertion order.

**Complexity:**

- Time: O(n) average.
- Extra space: O(n).

## **4. How would you remove a character without using&#x20;**`replace()`**,&#x20;**`split()`**, or&#x20;**`filter()`**?**

**Problem Statement:** Remove all occurrences using only iteration and string operations.

**Input:**

```javascript
const inputText = "Geeks";
const characterToRemove = "e";
```

**Output:**

```plaintext
Gks
```

### **Solution using&#x20;**`for...of`

```javascript
function removeCharacter(inputText, characterToRemove) {
  let filteredText = "";

  for (const currentCharacter of inputText) {
    if (currentCharacter !== characterToRemove) {
      filteredText += currentCharacter;
    }
  }

  return filteredText;
}

console.log(removeCharacter("Geeks", "e"));
// Gks
```

### **Alternative: Using an array and&#x20;**`push()`

```javascript
function removeCharacter(inputText, characterToRemove) {
  const retainedCharacters = [];

  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    if (inputText[charIndex] !== characterToRemove) {
      retainedCharacters.push(inputText[charIndex]);
    }
  }

  return retainedCharacters.join("");
}
```

**Complexity:**

- Time: O(n).
- Extra space: O(n).

## **5. How would you remove characters case-insensitively?**

**Problem Statement:** Remove a character regardless of uppercase or lowercase.

**Input:**

```javascript
const inputText = "JavaScript JAVASCRIPT javascript";
const characterToRemove = "a";
```

**Output:**

```plaintext
JvScript JVScript jvscript
```

### **Solution**

```javascript
function removeCharacterCaseInsensitive(inputText, characterToRemove) {
  const normalizedTarget = characterToRemove.toLowerCase();

  let filteredText = "";

  for (const currentCharacter of inputText) {
    if (currentCharacter.toLowerCase() !== normalizedTarget) {
      filteredText += currentCharacter;
    }
  }

  return filteredText;
}

console.log(
  removeCharacterCaseInsensitive("JavaScript JAVASCRIPT javascript", "a"),
);
```

### **Alternative: Using regular expression**

```javascript
function removeCharacterCaseInsensitive(inputText, characterToRemove) {
  const escapedCharacter = characterToRemove.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&",
  );

  return inputText.replace(new RegExp(escapedCharacter, "gi"), "");
}
```

**Complexity:** O(n) for a single-character target, subject to Unicode and case-folding details.

**Interview point:** JavaScript's `toLowerCase()` is not a complete implementation of every Unicode case-folding rule. Locale-sensitive comparisons may require additional handling.

## **6. How would you remove all characters except alphabets?**

**Problem Statement:** Keep only alphabetic characters.

**Input:**

```javascript
"Hello123, Geeks! @2027";
```

**Output:**

```plaintext
HelloGeeks
```

### **Solution using regex**

```javascript
function keepOnlyAlphabets(inputText) {
  return inputText.replace(/[^a-z]/gi, "");
}

console.log(keepOnlyAlphabets("Hello123, Geeks! @2027"));
// HelloGeeks
```

Explanation:

- `a-z` matches English letters.
- `^` inside the character class means NOT.
- `g` removes every non-matching character.
- `i` makes matching case-insensitive.

### **Unicode-aware solution**

```javascript
function keepOnlyAlphabets(inputText) {
  return inputText.replace(/[^\p{L}]/gu, "");
}

console.log(keepOnlyAlphabets("Hello नमस्ते 123"));
// Hellonमसत
```

`\p{L}` matches Unicode letters. Note that combining marks used in some writing systems may also need to be retained:

```javascript
function keepUnicodeLetters(inputText) {
  return inputText.replace(/[^\p{L}\p{M}]/gu, "");
}
```

**Complexity:** O(n) time and O(n) output space.

## **7. How would you remove whitespace from a string?**

**Problem Statement:** Remove spaces, tabs, and line breaks.

**Input:**

```javascript
"Hello   World \t JavaScript";
```

**Output:**

```plaintext
HelloWorldJavaScript
```

### **Solution using regex**

```javascript
function removeWhitespace(inputText) {
  return inputText.replace(/\s/g, "");
}

console.log(removeWhitespace("Hello   World \t JavaScript"));
// HelloWorldJavaScript
```

### **Alternative: Using&#x20;**`trim()`

```javascript
"  Hello World  ".trim();
// "Hello World"
```

Important difference:

| Method               | Behavior                                |
| -------------------- | --------------------------------------- |
| `trim()`             | Removes whitespace at beginning and end |
| `trimStart()`        | Removes whitespace at beginning         |
| `trimEnd()`          | Removes whitespace at end               |
| `replace(/\s/g, "")` | Removes whitespace everywhere           |

## **8. How would you remove a character without creating another string?**

**Problem Statement:** Modify a character array in place rather than constructing a new string.

JavaScript strings are immutable. Therefore, you cannot modify a string in place.

However, you can modify an array of characters in place.

### **Solution using two pointers**

```javascript
function removeCharacterInPlace(characters, targetCharacter) {
  let writeIndex = 0;

  for (let readIndex = 0; readIndex < characters.length; readIndex++) {
    if (characters[readIndex] !== targetCharacter) {
      characters[writeIndex] = characters[readIndex];
      writeIndex++;
    }
  }

  characters.length = writeIndex;

  return characters;
}

const characters = ["G", "e", "e", "k", "s"];

removeCharacterInPlace(characters, "e");

console.log(characters);
// ["G", "k", "s"]
```

**How it works:**

- `readIndex` scans every element.
- `writeIndex` tracks the position where the next retained character belongs.
- Matching characters are skipped.
- The array is shortened at the end.

The input array is mutated. The retained elements occupy its first `writeIndex` positions.

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).

This is a classic two-pointer interview pattern.

## **9. How would you remove Unicode characters correctly, including emoji?**

**Problem Statement:** Remove all occurrences of a Unicode character without accidentally splitting surrogate pairs.

JavaScript strings use UTF-16 internally. A `for` loop using numeric indexes can split some emoji into two code units.

**Input:**

```javascript
const inputText = "Hello 😊 World 😊";
const targetCharacter = "😊";
```

**Output:**

```plaintext
Hello  World
```

### **Approach 1: Using&#x20;**`for...of`

```javascript
function removeUnicodeCharacter(inputText, targetCharacter) {
  let filteredText = "";

  for (const currentCharacter of inputText) {
    if (currentCharacter !== targetCharacter) {
      filteredText += currentCharacter;
    }
  }

  return filteredText;
}

console.log(removeUnicodeCharacter("Hello 😊 World 😊", "😊"));
// Hello  World
```

`for...of` iterates over Unicode code points.

### **Approach 2: Using&#x20;**`Array.from()`

```javascript
function removeUnicodeCharacter(inputText, targetCharacter) {
  return Array.from(inputText)
    .filter((currentCharacter) => currentCharacter !== targetCharacter)
    .join("");
}

console.log(removeUnicodeCharacter("Hi 😊 there 😊", "😊"));
// Hi  there
```

### **What about combined characters?**

Some visually single characters consist of multiple code points.

For example, an emoji with a skin-tone modifier or a family emoji may contain several code points.

Use `Intl.Segmenter` to work with user-perceived characters (grapheme clusters):

```javascript
function removeGrapheme(inputText, targetGrapheme) {
  const graphemeSegmenter = new Intl.Segmenter(undefined, {
    granularity: "grapheme",
  });

  let filteredText = "";

  for (const { segment } of graphemeSegmenter.segment(inputText)) {
    if (segment !== targetGrapheme) {
      filteredText += segment;
    }
  }

  return filteredText;
}

console.log(removeGrapheme("Hi 👨‍👩‍👧‍👦 there", "👨‍👩‍👧‍👦"));
// Hi  there
```

**Remember:**

| Approach                | Iteration unit     |
| ----------------------- | ------------------ |
| `inputText[charIndex]`  | UTF-16 code unit   |
| `for...of`              | Unicode code point |
| `Array.from(inputText)` | Unicode code point |
| `Intl.Segmenter`        | Grapheme cluster   |

## **10. How would you remove all occurrences of a character from a very large string efficiently?**

**Problem Statement:** Remove a character from a large input without creating multiple unnecessary intermediate arrays or strings.

For large inputs, consider:

- Avoiding `split().join()` because it creates intermediate arrays.
- Processing data in chunks.
- Streaming output instead of keeping the entire result in memory.
- Using a worker or background process if CPU processing blocks the main thread.

### **Approach 1: Single-pass processing**

```javascript
function removeCharacter(inputText, targetCharacter) {
  let filteredText = "";

  for (const currentCharacter of inputText) {
    if (currentCharacter !== targetCharacter) {
      filteredText += currentCharacter;
    }
  }

  return filteredText;
}
```

This is simple and requires only one traversal. JavaScript engines can optimize string concatenation, but repeated concatenation performance is engine-dependent.

### **Approach 2: Build an array and join once**

```javascript
function removeCharacter(inputText, targetCharacter) {
  const retainedCharacters = [];

  for (const currentCharacter of inputText) {
    if (currentCharacter !== targetCharacter) {
      retainedCharacters.push(currentCharacter);
    }
  }

  return retainedCharacters.join("");
}
```

This avoids repeatedly constructing intermediate result strings in application code.

**Complexity:**

- Time: O(n).
- Extra space: O(n) for the result.

### **Approach 3: Process input in chunks**

If the input comes from a file or network stream, process each chunk independently.

```javascript
async function* removeCharacterFromChunks(textChunks, targetCharacter) {
  for await (const currentChunk of textChunks) {
    let filteredChunk = "";

    for (const currentCharacter of currentChunk) {
      if (currentCharacter !== targetCharacter) {
        filteredChunk += currentCharacter;
      }
    }

    yield filteredChunk;
  }
}
```

Usage:

```javascript
async function processTextChunks(textChunks) {
  for await (const filteredChunk of removeCharacterFromChunks(
    textChunks,
    "e",
  )) {
    // Write each result to a file or output stream.
    console.log(filteredChunk);
  }
}
```

This approach does not need to retain the entire output in memory.

**Important Unicode consideration:** If chunks are strings, ensure the upstream decoder handles UTF-8 characters split across byte boundaries. For Node.js file or network streams, use `StringDecoder` or a properly configured text decoder.

### **Complexity comparison**

| Approach            | Time | Extra memory                  |
| ------------------- | ---- | ----------------------------- |
| `replaceAll()`      | O(n) | O(n) output                   |
| `for...of` + string | O(n) | O(n) output                   |
| Array + `join()`    | O(n) | O(n) output                   |
| Chunk processing    | O(n) | O(chunk size + output buffer) |

## **11. Interview Summary**

| Question                     | Recommended approach                   |
| ---------------------------- | -------------------------------------- |
| Remove substring             | `replaceAll()`                         |
| Remove multiple characters   | Regex character class                  |
| Remove duplicate characters  | `Set`                                  |
| Without replace/split/filter | `for...of`                             |
| Case-insensitive removal     | Normalize and compare                  |
| Keep only alphabets          | Unicode property regex                 |
| Remove whitespace            | `/\s/g`                                |
| In-place removal             | Two pointers on an array               |
| Unicode and emoji            | `Intl.Segmenter` when graphemes matter |
| Very large strings           | Streaming/chunk processing             |

**Senior-level takeaway:** Understand the difference between UTF-16 code units, Unicode code points, and grapheme clusters. Also distinguish processing a complete string from processing a stream: streaming is especially useful when the input is too large to hold entirely in memory.
