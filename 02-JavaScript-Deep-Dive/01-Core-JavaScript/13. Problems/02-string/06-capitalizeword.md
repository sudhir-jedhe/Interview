# **Capitalize Word – JavaScript Coding Interview**

## **1. Problem Statement**

Given a string, capitalize the first character and return the remaining characters unchanged.

### **Examples**

| Input           | Output          |
| --------------- | --------------- |
| `"hello"`       | `"Hello"`       |
| `"mom"`         | `"Mom"`         |
| `"dAD"`         | `"DAD"`         |
| `"javascript"`  | `"Javascript"`  |
| `""`            | `""`            |
| `"hello world"` | `"Hello world"` |

## **2. Approach 1: Using charAt() + slice()**

Your first implementation is correct.

```javascript
export const capitaliseWord = (word) => {
  return word.charAt(0).toUpperCase() + word.slice(1);
};

console.log(capitaliseWord("hello")); // Hello
console.log(capitaliseWord("mom")); // Mom
console.log(capitaliseWord("dAD")); // DAD
console.log(capitaliseWord("")); // ""
```

**Explanation:**

- `charAt(0)` gets the first character.
- `toUpperCase()` converts it to uppercase.
- `slice(1)` extracts the remaining string.
- Concatenation combines both parts.

## **3. Approach 2: Using Template Literals**

Your second implementation is also correct for non-empty strings.

```javascript
export const capitaliseWord = (word) => {
  return `${word[0].toUpperCase()}${word.slice(1)}`;
};
```

However, there is an important difference:

```javascript
console.log("".charAt(0)); // ""
console.log("".slice(0, 1)); // ""
console.log("".at(0)); // undefined
console.log(""[0]); // undefined
```

Calling `.toUpperCase()` on `undefined` throws an error.

Therefore, the first implementation handles empty strings more safely.

## **4. Approach 3: Using slice()**

```javascript
const capitaliseWord = (word) => {
  if (!word) return word;

  return word.slice(0, 1).toUpperCase() + word.slice(1);
};
```

This is my recommended simple implementation.

## **5. Approach 4: Using Array and Spread Operator**

```javascript
const capitaliseWord = (word) => {
  const characters = [...word];

  if (characters.length === 0) return "";

  characters[0] = characters[0].toUpperCase();

  return characters.join("");
};

console.log(capitaliseWord("hello")); // Hello
```

This approach handles Unicode code points better than direct string indexing.

## **6. Edge Cases**

| Input        | Expected output |
| ------------ | --------------- |
| `""`         | `""`            |
| `"hello"`    | `"Hello"`       |
| `"HELLO"`    | `"HELLO"`       |
| `"dAD"`      | `"DAD"`         |
| `"123hello"` | `"123hello"`    |
| `" hello"`   | `" hello"`      |
| `"😀hello"`  | `"😀hello"`     |
| `"éclair"`   | `"Éclair"`      |

Note: JavaScript's `toUpperCase()` can produce more than one character for some Unicode letters, so capitalization isn't always a one-to-one transformation.

## **7. Important Interview Follow-up Questions**

**Q1. What is the difference between&#x20;**`charAt(0)`**&#x20;and&#x20;**`word[0]`**?**

```javascript
const emptyWord = "";

console.log(emptyWord.charAt(0)); // ""
console.log(emptyWord[0]); // undefined
```

`charAt()` returns an empty string when the index is invalid. Bracket notation returns `undefined`.

**Q2. How do you capitalize every word in a sentence?**

```javascript
const capitalizeSentence = (sentence) => {
  return sentence.replace(/\b[a-z]/gi, (matchedLetter) =>
    matchedLetter.toUpperCase(),
  );
};

console.log(capitalizeSentence("hello javascript world"));
// Hello Javascript World
```

Note: `\b` is based on JavaScript's regular-expression word-boundary rules and isn't a complete solution for all Unicode languages.

**Q3. How do you capitalize the first letter and lowercase the remaining characters?**

```javascript
const capitaliseWord = (word) => {
  if (!word) return "";

  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
};

console.log(capitaliseWord("jAVASCRIPT"));
// Javascript
```

**Q4. How do you capitalize the first letter of each word without using regex?**

```javascript
const capitalizeSentence = (sentence) => {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

console.log(capitalizeSentence("hello javascript world"));
// Hello Javascript World
```

This preserves the number of spaces because splitting on a literal space retains empty elements.

## **8. Complexity Analysis**

| Approach            | Time | Auxiliary space |
| ------------------- | ---- | --------------- |
| charAt + slice      | O(N) | O(N)            |
| Template literal    | O(N) | O(N)            |
| slice + toUpperCase | O(N) | O(N)            |
| Spread + join       | O(N) | O(N)            |

The output requires a new string, so these implementations generally require O(N) output space.

## **Interview takeaway**

Recommended implementation

```javascript
const capitaliseWord = (word) => {
  if (!word) return word;

  return word.charAt(0).toUpperCase() + word.slice(1);
};
```

**Remember these three variations:**

1. Capitalize first character only.
2. Capitalize first character and lowercase the rest.
3. Capitalize the first character of every word.

These are three different interview requirements.

# **JavaScript: Three Capitalization Variations**

All three problems look similar, but their requirements and implementations are different.

## **1. Capitalize first character only**

**Requirement:** Convert only the first character to uppercase. Keep the remaining characters unchanged.

```javascript
const capitalizeFirst = (inputText) => {
  if (!inputText) return inputText;

  return inputText.charAt(0).toUpperCase() + inputText.slice(1);
};

console.log(capitalizeFirst("hello")); // Hello
console.log(capitalizeFirst("dAD")); // DAD
console.log(capitalizeFirst("jAVa")); // JAVa
```

**Dry run:**

```javascript
"hello";

inputText.charAt(0).toUpperCase(); // H
inputText.slice(1); // ello

Result: "Hello";
```

Complexity:

- Time: O(N)
- Space: O(N) for output.

## **2. Capitalize first character and lowercase the rest**

**Requirement:** First character uppercase, all remaining characters lowercase.

```javascript
const capitalizeFirstLowerRest = (inputText) => {
  if (!inputText) return inputText;

  return inputText.charAt(0).toUpperCase() + inputText.slice(1).toLowerCase();
};

console.log(capitalizeFirstLowerRest("hello")); // Hello
console.log(capitalizeFirstLowerRest("dAD")); // Dad
console.log(capitalizeFirstLowerRest("jAVa")); // Java
console.log(capitalizeFirstLowerRest("REACT")); // React
```

**Dry run:**

```javascript
"jAVa"

First character: J
Remaining:       ava

Result: "Java"
```

Complexity:

- Time: O(N)
- Space: O(N) for output.

## **3. Capitalize the first character of every word**

**Requirement:** Capitalize the first character of each word while keeping other characters unchanged.

### **Approach 1: Using split(), map() and join()**

```javascript
const capitalizeEveryWord = (sentence) => {
  return sentence
    .split(" ")
    .map((word) => {
      if (!word) return word;

      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
};

console.log(capitalizeEveryWord("hello javascript world"));
// Hello Javascript World

console.log(capitalizeEveryWord("react DEVELOPER"));
// React DEVELOPER
```

### **Approach 2: Using Regular Expression**

```javascript
const capitalizeEveryWord = (sentence) => {
  return sentence.replace(/\b[a-z]/gi, (matchedLetter) =>
    matchedLetter.toUpperCase(),
  );
};

console.log(capitalizeEveryWord("hello javascript world"));
// Hello Javascript World
```

Note: This regex handles basic English words, not every Unicode word-boundary convention.

### **Approach 3: Using a loop (without split/map)**

```javascript
const capitalizeEveryWord = (sentence) => {
  let capitalizedSentence = "";
  let shouldCapitalizeNext = true;

  for (let charIndex = 0; charIndex < sentence.length; charIndex++) {
    const currentChar = sentence[charIndex];

    if (/\s/.test(currentChar)) {
      capitalizedSentence += currentChar;
      shouldCapitalizeNext = true;
    } else {
      capitalizedSentence += shouldCapitalizeNext
        ? currentChar.toUpperCase()
        : currentChar;

      shouldCapitalizeNext = false;
    }
  }

  return capitalizedSentence;
};

console.log(capitalizeEveryWord("hello javascript world"));
// Hello Javascript World

console.log(capitalizeEveryWord("hello   world"));
// Hello   World
```

This version preserves the original whitespace.

Complexity:

- Time: O(N)
- Space: O(N) for output.

## **4. Comparison of all three approaches**

**1. First character only**

# **Hello WORLD**

Input: hello WORLD

```javascript
capitalizeFirst("hello WORLD");
```

**2. First uppercase, remaining lowercase**

# **Hello world**

Input: hello WORLD

```javascript
capitalizeFirstLowerRest("hello WORLD");
```

**3. Every word's first character**

# **Hello WORLD**

Input: hello WORLD

```javascript
capitalizeEveryWord("hello WORLD");
```

## **5. Important interview edge cases**

| Input            | First only     | Lowercase rest | Every word     |
| ---------------- | -------------- | -------------- | -------------- |
| `""`             | `""`           | `""`           | `""`           |
| `"hello"`        | `Hello`        | `Hello`        | `Hello`        |
| `"hELLO"`        | `HELLO`        | `Hello`        | `HELLO`        |
| `"hello world"`  | `Hello world`  | `Hello world`  | `Hello World`  |
| `"hello  world"` | `Hello  world` | `Hello  world` | `Hello  World` |
| `"123 hello"`    | `123 hello`    | `123 hello`    | `123 Hello`    |

## **6. Senior interview follow-up questions**

Try implementing these independently:

1. Capitalize every word without using `split()`, `map()` or regex.
2. Capitalize every word and lowercase the remaining characters.
3. Capitalize words separated by spaces, tabs and newlines.
4. Handle Unicode characters and emojis correctly.
5. Capitalize only words longer than three characters.
6. Convert `"hello_world"` into `"Hello_World"`.
7. Implement `capitalize()` as a reusable utility supporting configurable separators.

**My interview recommendation:** Master the first and second approaches, then understand the loop-based third approach. The loop demonstrates string traversal, state management and whitespace handling without relying on high-level array methods.

# **JavaScript String Capitalization – 7 Advanced Interview Problems**

These problems test string traversal, character classification, Unicode handling, state management and reusable utility design.

Let's implement each without relying unnecessarily on built-in array methods.

## **1. Capitalize every word without split(), map() or regex**

**Requirement:** Capitalize the first character of every word. Keep the remaining characters unchanged.

```javascript
const capitalizeEveryWord = (sentence) => {
  let capitalizedSentence = "";
  let shouldCapitalizeNext = true;

  for (let charIndex = 0; charIndex < sentence.length; charIndex++) {
    const currentChar = sentence[charIndex];

    if (currentChar === " ") {
      capitalizedSentence += currentChar;
      shouldCapitalizeNext = true;
    } else {
      capitalizedSentence += shouldCapitalizeNext
        ? currentChar.toUpperCase()
        : currentChar;

      shouldCapitalizeNext = false;
    }
  }

  return capitalizedSentence;
};

console.log(capitalizeEveryWord("hello javascript world"));
// Hello Javascript World

console.log(capitalizeEveryWord("react DEVELOPER"));
// React DEVELOPER
```

**How it works:**

We maintain a boolean variable:

- `true`: Next character should be capitalized.
- `false`: Keep the character unchanged.
- Whenever we encounter a space, set it back to `true`.

Complexity:

- Time: O(N)
- Space: O(N) output.

## **2. Capitalize every word and lowercase remaining characters**

**Requirement:** First character uppercase, remaining characters lowercase.

```javascript
const capitalizeEveryWord = (sentence) => {
  let formattedSentence = "";
  let shouldCapitalizeNext = true;

  for (let charIndex = 0; charIndex < sentence.length; charIndex++) {
    const currentChar = sentence[charIndex];

    if (currentChar === " ") {
      formattedSentence += currentChar;
      shouldCapitalizeNext = true;
    } else {
      formattedSentence += shouldCapitalizeNext
        ? currentChar.toUpperCase()
        : currentChar.toLowerCase();

      shouldCapitalizeNext = false;
    }
  }

  return formattedSentence;
};

console.log(capitalizeEveryWord("hELLO jAVASCRIPT wORLD"));
// Hello Javascript World

console.log(capitalizeEveryWord("REACT DEVELOPER"));
// React Developer
```

**Difference from Question 1:**

| Question 1                | Question 2                |
| ------------------------- | ------------------------- |
| First character uppercase | First character uppercase |
| Remaining unchanged       | Remaining lowercase       |

## **3. Capitalize words separated by spaces, tabs and newlines**

**Requirement:** Treat spaces, tabs and newlines as word separators.

Use `\s` with a character test.

```javascript
const capitalizeEveryWord = (inputText) => {
  let capitalizedText = "";
  let shouldCapitalizeNext = true;

  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    const currentChar = inputText[charIndex];

    if (/\s/.test(currentChar)) {
      capitalizedText += currentChar;
      shouldCapitalizeNext = true;
    } else {
      capitalizedText += shouldCapitalizeNext
        ? currentChar.toUpperCase()
        : currentChar;

      shouldCapitalizeNext = false;
    }
  }

  return capitalizedText;
};

const multilineInput = "hello\tjavascript\nworld";

console.log(capitalizeEveryWord(multilineInput));
// Hello Javascript
// World
```

The original whitespace is preserved.

Examples:

```javascript
console.log(capitalizeEveryWord("hello   world"));
// Hello   World

console.log(capitalizeEveryWord("hello\tworld"));
// Hello    World (tab between words)

console.log(capitalizeEveryWord("hello\nworld"));
// Hello
// World
```

## **4. Handle Unicode characters and emojis correctly**

**Problem:** JavaScript strings use UTF-16 encoding.

For example:

```javascript
const emojiText = "😀hello";

console.log(emojiText.length); // 7
console.log([...emojiText].length); // 6
```

The emoji occupies two UTF-16 code units but one Unicode code point.

Use `Array.from()` to iterate Unicode code points.

```javascript
const capitalizeEveryWord = (inputText) => {
  const codePoints = Array.from(inputText);

  let capitalizedText = "";
  let shouldCapitalizeNext = true;

  for (const codePoint of codePoints) {
    if (/\s/u.test(codePoint)) {
      capitalizedText += codePoint;
      shouldCapitalizeNext = true;
    } else {
      capitalizedText += shouldCapitalizeNext
        ? codePoint.toUpperCase()
        : codePoint;

      shouldCapitalizeNext = false;
    }
  }

  return capitalizedText;
};

console.log(capitalizeEveryWord("hello 😀world"));
// Hello 😀world

console.log(capitalizeEveryWord("éclair javascript"));
// Éclair Javascript
```

**What about complex emojis?**

Some emojis consist of multiple Unicode code points joined together.

For example, family emojis and profession emojis may contain zero-width joiners.

For user-perceived characters, use `Intl.Segmenter`:

```javascript
const graphemeSegmenter = new Intl.Segmenter(undefined, {
  granularity: "grapheme",
});

const graphemeSegments = [...graphemeSegmenter.segment("😀hello")];

console.log(graphemeSegments.map((segmentEntry) => segmentEntry.segment));
```

This keeps each grapheme cluster together.

For full multilingual word capitalization, note that `toUpperCase()` is not the same as locale-aware title casing. Some languages have special capitalization rules.

## **5. Capitalize only words longer than three characters**

**Requirement:**

- Word length greater than 3: capitalize first character.
- Word length 3 or less: keep unchanged.

```javascript
const capitalizeLongWords = (sentence) => {
  let capitalizedSentence = "";
  let currentWord = "";

  const appendProcessedWord = () => {
    if (currentWord.length > 3) {
      capitalizedSentence +=
        currentWord.charAt(0).toUpperCase() + currentWord.slice(1);
    } else {
      capitalizedSentence += currentWord;
    }

    currentWord = "";
  };

  for (let charIndex = 0; charIndex < sentence.length; charIndex++) {
    const currentChar = sentence[charIndex];

    if (/\s/.test(currentChar)) {
      appendProcessedWord();
      capitalizedSentence += currentChar;
    } else {
      currentWord += currentChar;
    }
  }

  appendProcessedWord();

  return capitalizedSentence;
};

console.log(capitalizeLongWords("i love javascript and react"));

// i Love Javascript and React
```

**Dry run:**

| Word       | Length | Result     |
| ---------- | ------ | ---------- |
| i          | 1      | i          |
| love       | 4      | Love       |
| javascript | 10     | Javascript |
| and        | 3      | and        |
| react      | 5      | React      |

Note: This version counts UTF-16 code units for word length. For Unicode-aware length, use `Array.from(word).length`.

## **6. Convert&#x20;**`"hello_world"`**&#x20;into&#x20;**`"Hello_World"`

**Requirement:** Underscore acts as a word separator, but preserve the underscore.

```javascript
const capitalizeUnderscoreWords = (inputText) => {
  let capitalizedText = "";
  let shouldCapitalizeNext = true;

  for (const currentChar of inputText) {
    if (currentChar === "_") {
      capitalizedText += currentChar;
      shouldCapitalizeNext = true;
    } else {
      capitalizedText += shouldCapitalizeNext
        ? currentChar.toUpperCase()
        : currentChar;

      shouldCapitalizeNext = false;
    }
  }

  return capitalizedText;
};

console.log(capitalizeUnderscoreWords("hello_world"));
// Hello_World

console.log(capitalizeUnderscoreWords("hello_react_developer"));
// Hello_React_Developer
```

This approach also works with consecutive underscores:

```javascript
console.log(capitalizeUnderscoreWords("hello__world"));
// Hello__World
```

## **7. Build a reusable capitalize() utility supporting configurable separators**

Now let's combine the previous concepts into one reusable utility.

**Requirements:**

- Capitalize the first character of every word.
- Support configurable separators.
- Optionally lowercase the remaining characters.
- Preserve separators.
- Handle empty strings.
- Support Unicode code points.

### **Implementation**

```javascript
const capitalize = (
  inputText,
  { separators = [" ", "\t", "\n", "_", "-"], lowerRest = false } = {},
) => {
  if (!inputText) return inputText;

  const separatorSet = new Set(separators);

  let capitalizedText = "";
  let shouldCapitalizeNext = true;

  for (const currentChar of inputText) {
    if (separatorSet.has(currentChar)) {
      capitalizedText += currentChar;
      shouldCapitalizeNext = true;
    } else {
      if (shouldCapitalizeNext) {
        capitalizedText += currentChar.toUpperCase();
      } else {
        capitalizedText += lowerRest ? currentChar.toLowerCase() : currentChar;
      }

      shouldCapitalizeNext = false;
    }
  }

  return capitalizedText;
};
```

### **Usage examples**

```javascript
// Default separators
console.log(capitalize("hello world"));
// Hello World

// Lowercase remaining characters
console.log(capitalize("hELLO jAVASCRIPT", { lowerRest: true }));
// Hello Javascript

// Custom separators
console.log(
  capitalize("hello_world-react", {
    separators: ["_", "-"],
  }),
);
// Hello_World-React

// Spaces, tabs and newlines
console.log(
  capitalize("hello\tworld\nreact", {
    separators: [" ", "\t", "\n"],
  }),
);
// Hello    World
// React

// Empty string
console.log(capitalize(""));
// ""
```

### **Complexity**

Let N be the number of Unicode code points.

| Operation        | Complexity    |
| ---------------- | ------------- |
| Set creation     | O(S)          |
| String traversal | O(N)          |
| Character lookup | O(1) expected |
| Total time       | O(N + S)      |
| Auxiliary space  | O(S)          |
| Output space     | O(N)          |

S is the number of configured separators.

# **Final comparison**

| Problem                           | Main concept                |
| --------------------------------- | --------------------------- |
| 1. Capitalize every word          | Boolean state               |
| 2. Lowercase remaining characters | Conditional transformation  |
| 3. Spaces, tabs, newlines         | Whitespace detection        |
| 4. Unicode and emojis             | Unicode iteration           |
| 5. Words longer than 3            | Temporary word buffer       |
| 6. Underscore separation          | Custom delimiter            |
| 7. Reusable utility               | Configuration + Set + state |

## **Senior interview practice**

Try these additional challenges:

## **5 additional challenges**

**1. Convert camelCase into Title Case.**

Hide hint

Detect uppercase transitions and insert separators.

**2. Convert snake_case into camelCase.**

Hide hint

Use a state flag after encountering underscore.

**3. Convert kebab-case into PascalCase.**

Hide hint

Treat hyphens as word separators and capitalize each word.

**4. Capitalize only the first word after punctuation.**

Hide hint

Track sentence-ending punctuation such as ., ! and ?.

**5. Implement Unicode-aware capitalization with Intl.Segmenter.**

Hide hint

Use grapheme segmentation and preserve original positions.

**Interview advice:** Questions 1–3 test basic string traversal, questions 4–5 test edge-case handling, and questions 6–7 test reusable utility design. Focus on explaining your state variables and boundary conditions, not just writing the code.
