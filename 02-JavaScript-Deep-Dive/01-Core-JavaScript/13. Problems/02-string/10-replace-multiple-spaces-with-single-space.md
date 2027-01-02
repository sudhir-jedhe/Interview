Both approaches work, but they produce slightly different results.

## **1. Using&#x20;**`replace()`**&#x20;— recommended**

```javascript
const inputText = " Welcome to Geeks for Geeks ";

const normalizedText = inputText.replace(/\s+/g, " ");

console.log(normalizedText);
// " Welcome to Geeks for Geeks "
```

**How it works:**

- `\s` matches whitespace characters (spaces, tabs, newlines).
- `+` matches one or more consecutive whitespace characters.
- `g` replaces all matching sequences.
- Leading and trailing spaces remain.

## **2. Using&#x20;**`trim()`**,&#x20;**`split()`**&#x20;and&#x20;**`join()`

```javascript
const inputText = " Welcome to Geeks for Geeks ";

const normalizedText = inputText.trim().split(/\s+/).join(" ");

console.log(normalizedText);
// "Welcome to Geeks for Geeks"
```

**How it works:**

1. `trim()` removes leading and trailing whitespace.
2. `split(/\s+/)` splits wherever one or more whitespace characters occur.
3. `join(" ")` joins words with exactly one space.

## **3. Best reusable function**

```javascript
const normalizeWhitespace = (inputText) => {
  return inputText.trim().replace(/\s+/g, " ");
};

console.log(normalizeWhitespace("  Welcome   to   Geeks   for Geeks  "));
// "Welcome to Geeks for Geeks"

console.log(normalizeWhitespace("Hello\n\nWorld"));
// "Hello World"

console.log(normalizeWhitespace("Hello\t\tWorld"));
// "Hello World"

console.log(normalizeWhitespace(""));
// ""
```

## **4. Edge cases**

| Input               | Output          |
| ------------------- | --------------- |
| `"Hello   World"`   | `"Hello World"` |
| `"  Hello World  "` | `"Hello World"` |
| `"Hello\nWorld"`    | `"Hello World"` |
| `"Hello\tWorld"`    | `"Hello World"` |
| `""`                | `""`            |
| `"   "`             | `""`            |

## **5. Complexity analysis**

For the recommended function:

- **Time complexity:** O(N), where N is the input string length.
- **Space complexity:** O(N), because JavaScript creates new strings.

## **6. Interview follow-up questions**

1. How would you replace multiple spaces without using regex?
2. How would you preserve leading and trailing whitespace?
3. What is the difference between `\s`, `\S`, and `\s+`?
4. Does `\s` match tabs, newlines, and Unicode whitespace?
5. How would you normalize whitespace in a very large string?
6. How would you handle `null`, `undefined`, or non-string input?

**Interview recommendation:** Use `trim().replace(/\s+/g, " ")` when the requirement is to remove leading/trailing whitespace and collapse internal whitespace into a single space.

Let's answer all 6 questions with JavaScript implementations, dry runs, edge cases, and interview considerations.

## **1. Replace multiple spaces without using regex**

Use a loop and track whether the previous character was whitespace.

```javascript
const normalizeWhitespace = (inputText) => {
  let normalizedText = "";
  let previousWasWhitespace = false;

  for (const character of inputText) {
    const isWhitespace =
      character === " " ||
      character === "\t" ||
      character === "\n" ||
      character === "\r";

    if (isWhitespace) {
      if (!previousWasWhitespace) {
        normalizedText += " ";
      }

      previousWasWhitespace = true;
    } else {
      normalizedText += character;
      previousWasWhitespace = false;
    }
  }

  return normalizedText;
};

console.log(normalizeWhitespace("Hello    World"));
// "Hello World"
```

**Dry run:**

Input: `"Hello    World"`

| Character | Action           | Result  |
| --------- | ---------------- | ------- |
| H         | Append           | H       |
| e         | Append           | He      |
| l         | Append           | Hel     |
| l         | Append           | Hell    |
| o         | Append           | Hello   |
| Space     | Append one space | Hello   |
| Space     | Skip             | Hello   |
| Space     | Skip             | Hello   |
| Space     | Skip             | Hello   |
| W         | Append           | Hello W |

Complexity:

- Time: O(N)
- Space: O(N)

Note: This version recognizes four common whitespace characters. It does not cover every Unicode whitespace character.

## **2. Preserve leading and trailing whitespace**

Suppose the input is:

```javascript
"   Hello     World   ";
```

Expected output:

```javascript
"   Hello World   ";
```

We need to collapse only internal whitespace sequences.

```javascript
const normalizeInternalWhitespace = (inputText) => {
  let normalizedText = "";
  let previousWasWhitespace = false;

  for (let index = 0; index < inputText.length; index++) {
    const character = inputText[index];

    const isWhitespace = /\s/.test(character);

    const isLeadingWhitespace = index === 0;
    const isTrailingWhitespace = index === inputText.length - 1;

    if (!isWhitespace) {
      normalizedText += character;
      previousWasWhitespace = false;
    } else if (isLeadingWhitespace || isTrailingWhitespace) {
      normalizedText += character;
      previousWasWhitespace = false;
    } else if (!previousWasWhitespace) {
      normalizedText += character;
      previousWasWhitespace = true;
    }
  }

  return normalizedText;
};

console.log(normalizeInternalWhitespace("   Hello     World   "));
// "   Hello World   "
```

A more robust implementation uses the first and last non-whitespace positions, preserving the exact boundary whitespace:

```javascript
const normalizeInternalWhitespace = (inputText) => {
  let firstNonWhitespaceIndex = 0;
  let lastNonWhitespaceIndex = inputText.length - 1;

  while (
    firstNonWhitespaceIndex < inputText.length &&
    /\s/.test(inputText[firstNonWhitespaceIndex])
  ) {
    firstNonWhitespaceIndex++;
  }

  while (
    lastNonWhitespaceIndex >= firstNonWhitespaceIndex &&
    /\s/.test(inputText[lastNonWhitespaceIndex])
  ) {
    lastNonWhitespaceIndex--;
  }

  const leadingWhitespace = inputText.slice(0, firstNonWhitespaceIndex);
  const trailingWhitespace = inputText.slice(lastNonWhitespaceIndex + 1);
  const innerContent = inputText.slice(
    firstNonWhitespaceIndex,
    lastNonWhitespaceIndex + 1,
  );

  return (
    leadingWhitespace + innerContent.replace(/\s+/g, " ") + trailingWhitespace
  );
};
```

This second version is recommended when exact leading and trailing whitespace must be preserved.

## **3. Difference between&#x20;**`\s`**,&#x20;**`\S`**, and&#x20;**`\s+`

| Pattern | Meaning                                       | Example |
| ------- | --------------------------------------------- | ------- |
| `\s`    | One whitespace character                      | `" "`   |
| `\S`    | One non-whitespace character                  | `"A"`   |
| `\s+`   | One or more consecutive whitespace characters | `"   "` |

Examples:

```javascript
const inputText = "Hello   World";

console.log(inputText.match(/\s/g));
// [" ", " ", " "]

console.log(inputText.match(/\S/g));
// ["H", "e", "l", "l", "o", "W", "o", "r", "l", "d"]

console.log(inputText.match(/\s+/g));
// ["   "]
```

**Important interview distinction:**

- `\s` matches one whitespace character.
- `\s+` matches a complete consecutive whitespace sequence.
- `\S+` matches a sequence of non-whitespace characters (often useful for extracting words).

## **4. Does&#x20;**`\s`**&#x20;match tabs, newlines, and Unicode whitespace?**

Yes. JavaScript's `\s` matches several whitespace characters, including:

| Character | Description                     |
| --------- | ------------------------------- |
| `" "`     | Normal space                    |
| `\t`      | Tab                             |
| `\n`      | Line feed                       |
| `\r`      | Carriage return                 |
| `\f`      | Form feed                       |
| `\v`      | Vertical tab                    |
| `\u00A0`  | Non-breaking space              |
| `\uFEFF`  | BOM / zero-width no-break space |
| `\u2003`  | Em space                        |

Example:

```javascript
const inputText = "Hello\t\tWorld\n\nJavaScript\u00A0Developer";

console.log(inputText.replace(/\s+/g, " "));
// "Hello World JavaScript Developer"
```

You can verify Unicode whitespace:

```javascript
console.log(/\s/.test("\u00A0")); // true
console.log(/\s/.test("\u2003")); // true
```

**Interview point:** JavaScript `\s` is not limited to the ASCII space character.

## **5. Normalize whitespace in a very large string**

For large strings, avoid repeatedly concatenating immutable strings in a loop when performance is important.

One approach is to build an array of output chunks and join once.

```javascript
const normalizeLargeText = (inputText) => {
  const outputChunks = [];
  let previousWasWhitespace = false;

  for (const character of inputText) {
    if (/\s/.test(character)) {
      if (!previousWasWhitespace) {
        outputChunks.push(" ");
      }

      previousWasWhitespace = true;
    } else {
      outputChunks.push(character);
      previousWasWhitespace = false;
    }
  }

  return outputChunks.join("");
};

console.log(normalizeLargeText("Hello     World"));
// "Hello World"
```

Complexity:

- Time: O(N)
- Auxiliary space: O(N) for the output.

### **What about extremely large files?**

For multi-gigabyte files, use streaming instead of loading the entire file into memory.

Conceptually:

**Read input chunk**

**Normalize whitespace**

**Write output chunk**

**Read next chunk**

Important edge case: A whitespace sequence may span two chunks. Maintain `previousWasWhitespace` between chunks so that the boundary doesn't produce duplicate spaces.

For Node.js, use streams and process chunks incrementally. Also handle stream backpressure and encoding boundaries correctly.

## **6. Handle null, undefined, or non-string input**

There are multiple valid approaches depending on the function contract.

### **Approach A: Strict input validation (recommended)**

```javascript
const normalizeWhitespace = (inputText) => {
  if (typeof inputText !== "string") {
    throw new TypeError("Input must be a string");
  }

  return inputText.trim().replace(/\s+/g, " ");
};

console.log(normalizeWhitespace("  Hello    World  "));
// "Hello World"

console.log(normalizeWhitespace(null));
// TypeError
```

This is best when the function contract requires a string.

### **Approach B: Convert input to a string**

```javascript
const normalizeWhitespace = (inputText) => {
  return String(inputText ?? "")
    .trim()
    .replace(/\s+/g, " ");
};

console.log(normalizeWhitespace(null)); // ""
console.log(normalizeWhitespace(undefined)); // ""
console.log(normalizeWhitespace(123)); // "123"
console.log(normalizeWhitespace(true)); // "true"
```

This is useful when the application intentionally accepts different input types.

### **Approach C: Return an empty string for invalid input**

```javascript
const normalizeWhitespace = (inputText) => {
  if (typeof inputText !== "string") {
    return "";
  }

  return inputText.trim().replace(/\s+/g, " ");
};
```

This avoids exceptions but can hide programming errors, so use it only when that behavior is intentional.

## **Senior JavaScript interview summary**

| Question            | Recommended approach                     |
| ------------------- | ---------------------------------------- |
| No regex            | Loop + whitespace flag                   |
| Preserve boundaries | Find first/last non-whitespace positions |
| Regex understanding | `\s`, `\S`, `\s+`                        |
| Unicode whitespace  | JavaScript `\s`                          |
| Large string        | Array accumulation                       |
| Huge file           | Streaming with state across chunks       |
| Invalid input       | Type validation                          |

## **Additional challenging follow-up questions**

Try these without looking at the solutions:

**1. Normalize whitespace but preserve newlines.**

Hint: Treat horizontal whitespace separately from line breaks.

Hide hint

**2. Replace multiple spaces with a single space in-place in a character array.**

Hint: Use read and write pointers.

Hide hint

**3. Normalize whitespace without changing whitespace inside quoted strings.**

Hint: Track whether you are inside single or double quotes.

Hide hint

**4. Implement a streaming whitespace normalizer that handles chunk boundaries.**

Hint: Persist the previous whitespace state between chunks.

Hide hint

**5. Normalize whitespace while preserving non-breaking spaces.**

Hint: Decide which whitespace characters belong to your normalization set.

Hide hint

These variations test string processing, Unicode, memory efficiency, and state management—not just regex knowledge.
