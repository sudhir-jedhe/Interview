# **Remove Portion of a String After Certain Character**

## **1. Problem Statement**

Given a string and a specific character, remove everything from that character onwards, including the character itself.

Return the remaining portion of the string.

### **Examples**

| Input                               | Character | Output         |
| ----------------------------------- | --------- | -------------- |
| `/path/action?id=11612&value=44944` | `?`       | `/path/action` |
| `hello-world`                       | `-`       | `hello`        |
| `react.js`                          | `.`       | `react`        |
| `javascript`                        | `?`       | `javascript`   |
| `hello?world?test`                  | `?`       | `hello`        |

## **2. Approach 1: Using substring() — Recommended**

Your solution is correct.

```javascript
function removePortionAfterChar(inputText, targetChar) {
  const delimiterIndex = inputText.indexOf(targetChar);

  return delimiterIndex === -1
    ? inputText
    : inputText.substring(0, delimiterIndex);
}

const inputPath = "/path/action?id=11612&value=44944";

console.log(removePortionAfterChar(inputPath, "?"));
// "/path/action"
```

**How it works:**

- `indexOf()` finds the first occurrence.
- `substring(0, delimiterIndex)` extracts everything before it.
- If the character doesn't exist, return the original string.

Complexity:

- Time: O(N)
- Space: O(N) for the resulting string.

## **3. Approach 2: Using split()**

```javascript
const removePortionAfterChar = (inputText, targetChar) => {
  return inputText.split(targetChar)[0];
};

console.log(removePortionAfterChar("/path/action?id=11612&value=44944", "?"));

// "/path/action"
```

Explanation:

```javascript
"/path/action?id=11612&value=44944".split("?");
```

Output:

```javascript
["/path/action", "id=11612&value=44944"];
```

Taking `[0]` returns the required portion.

Complexity:

- Time: O(N)
- Space: O(N), potentially allocating an array and substrings.

## **4. Approach 3: Using slice()**

```javascript
const removePortionAfterChar = (inputText, targetChar) => {
  const delimiterIndex = inputText.indexOf(targetChar);

  return delimiterIndex === -1 ? inputText : inputText.slice(0, delimiterIndex);
};
```

`slice()` and `substring()` both work here.

One important difference:

| Method        | Negative indexes            |
| ------------- | --------------------------- |
| `slice()`     | Counts from the end         |
| `substring()` | Treats negative values as 0 |

## **5. Approach 4: Using Regular Expressions**

```javascript
const removePortionAfterChar = (inputText, targetChar) => {
  const escapedDelimiter = targetChar.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  return inputText.replace(new RegExp(escapedDelimiter + ".*"), "");
};

console.log(removePortionAfterChar("hello?world", "?"));
// "hello"
```

This approach is useful when you need more advanced pattern-based removal, but it is unnecessary for a simple delimiter.

## **6. Edge Cases**

| Input            | Character | Output    |
| ---------------- | --------- | --------- |
| `"hello?world"`  | `?`       | `"hello"` |
| `"hello"`        | `?`       | `"hello"` |
| `"?hello"`       | `?`       | `""`      |
| `"hello??world"` | `?`       | `"hello"` |
| `""`             | `?`       | `""`      |
| `"hello.world"`  | `.`       | `"hello"` |

## **7. Senior Interview Follow-up Questions**

1. How would you remove everything before a particular character?
2. How would you remove everything after the last occurrence instead of the first?
3. How would you remove multiple delimiters?
4. How would you remove the delimiter but preserve the remaining string?
5. How would you remove a query string from a URL safely?
6. What is the difference between `slice()`, `substring()` and `substr()`?
7. How would you remove everything after a delimiter without using built-in string methods?

## **8. Practical JavaScript Variations**

**Remove everything before the first occurrence:**

```javascript
const removeBeforeCharacter = (inputText, targetChar) => {
  const delimiterIndex = inputText.indexOf(targetChar);

  return delimiterIndex === -1
    ? inputText
    : inputText.slice(delimiterIndex + 1);
};

console.log(removeBeforeCharacter("hello?world", "?"));
// "world"
```

**Remove everything after the last occurrence:**

```javascript
const removeAfterLastCharacter = (inputText, targetChar) => {
  const lastDelimiterIndex = inputText.lastIndexOf(targetChar);

  return lastDelimiterIndex === -1
    ? inputText
    : inputText.slice(0, lastDelimiterIndex);
};

console.log(removeAfterLastCharacter("hello?world?test", "?"));
// "hello?world"
```

**Remove query parameters from a URL:**

```javascript
const removeQueryParams = (rawUrl) => {
  return rawUrl.split("?")[0];
};

console.log(removeQueryParams("https://example.com/products?id=10"));

// "https://example.com/products"
```

For actual URL parsing, `URL` is preferable when you need to preserve and manipulate URL components correctly.

## **Final interview takeaway**

Recommended solution

```javascript
const removePortionAfterChar = (inputText, targetChar) => {
  const delimiterIndex = inputText.indexOf(targetChar);
  return delimiterIndex === -1 ? inputText : inputText.slice(0, delimiterIndex);
};
```

- Time complexity: O(N).
- Space complexity: O(N) for the returned string.
- Simple, readable and handles missing delimiters.

**Remember:** `indexOf()` + `slice()` is a useful combination for delimiter-based string manipulation in JavaScript.

Let's solve all 7 questions with JavaScript implementations, examples, edge cases, and interview explanations.

# **1. Remove everything before a particular character**

Use `indexOf()` + `slice()`.

```javascript
const removeBeforeCharacter = (inputText, targetChar) => {
  const delimiterIndex = inputText.indexOf(targetChar);

  return delimiterIndex === -1
    ? inputText
    : inputText.slice(delimiterIndex + 1);
};

console.log(removeBeforeCharacter("hello?world", "?"));
// "world"
```

**Explanation:**

- `indexOf()` finds the first occurrence.
- `delimiterIndex + 1` skips the delimiter itself.
- `slice()` returns everything after it.

If the delimiter doesn't exist, return the original string.

**Alternative: Keep the delimiter**

```javascript
const removeBeforeCharacter = (inputText, targetChar) => {
  const delimiterIndex = inputText.indexOf(targetChar);

  return delimiterIndex === -1 ? inputText : inputText.slice(delimiterIndex);
};

console.log(removeBeforeCharacter("hello?world", "?"));
// "?world"
```

Complexity: O(N) time, O(N) output space.

# **2. Remove everything after the last occurrence instead of the first**

Use `lastIndexOf()`.

```javascript
const removeAfterLastCharacter = (inputText, targetChar) => {
  const lastDelimiterIndex = inputText.lastIndexOf(targetChar);

  return lastDelimiterIndex === -1
    ? inputText
    : inputText.slice(0, lastDelimiterIndex);
};

console.log(removeAfterLastCharacter("hello?world?test", "?"));
// "hello?world"
```

**Dry run:**

```javascript
const inputText = "hello?world?test";

inputText.indexOf("?"); // 5
inputText.lastIndexOf("?"); // 11
```

| Method          | Result           |
| --------------- | ---------------- |
| `indexOf()`     | First occurrence |
| `lastIndexOf()` | Last occurrence  |

If you want to preserve the last delimiter:

```javascript
inputText.slice(0, inputText.lastIndexOf("?") + 1);
// "hello?world?"
```

Complexity: O(N) time, O(N) output space.

# **3. Remove multiple delimiters**

There are two common interpretations.

**A. Remove everything after the first occurrence of any delimiter.**

```javascript
const removeAfterDelimiters = (inputText, delimiters) => {
  let earliestDelimiterIndex = -1;

  for (const delimiter of delimiters) {
    const delimiterIndex = inputText.indexOf(delimiter);

    if (
      delimiterIndex !== -1 &&
      (earliestDelimiterIndex === -1 ||
        delimiterIndex < earliestDelimiterIndex)
    ) {
      earliestDelimiterIndex = delimiterIndex;
    }
  }

  return earliestDelimiterIndex === -1
    ? inputText
    : inputText.slice(0, earliestDelimiterIndex);
};

console.log(removeAfterDelimiters("hello?world#test", ["?", "#"]));
// "hello"
```

**B. Remove all specified delimiter characters.**

```javascript
const removeDelimiters = (inputText, delimiters) => {
  const delimiterSet = new Set(delimiters);

  return [...inputText]
    .filter((character) => !delimiterSet.has(character))
    .join("");
};

console.log(removeDelimiters("hello?world#test", ["?", "#"]));
// "helloworldtest"
```

Difference:

- Approach A removes the entire suffix.
- Approach B removes only the delimiter characters.

Complexity:

- Approach A: O(N × D), where D is the number of delimiters.
- Approach B: O(N + D) expected time and O(N + D) auxiliary space.

# **4. Remove the delimiter but preserve the remaining string**

Use `slice()` with `delimiterIndex + 1`.

```javascript
const removeDelimiter = (inputText, targetChar) => {
  const delimiterIndex = inputText.indexOf(targetChar);

  if (delimiterIndex === -1) return inputText;

  return (
    inputText.slice(0, delimiterIndex) + inputText.slice(delimiterIndex + 1)
  );
};

console.log(removeDelimiter("hello?world", "?"));
// "helloworld"
```

**Multiple occurrences:**

Remove only the first occurrence:

```javascript
"hello?world?test".replace("?", "");
// "helloworld?test"
```

Remove all occurrences:

```javascript
"hello?world?test".replaceAll("?", "");
// "helloworldtest"
```

For multiple delimiter types:

```javascript
"hello?world#test&demo".replace(/[?#&]/g, "");
// "helloworldtestdemo"
```

# **5. Remove a query string from a URL safely**

For actual URL manipulation, use the built-in `URL` API instead of manually splitting strings.

```javascript
const removeQueryString = (rawUrl) => {
  const parsedUrl = new URL(rawUrl);

  parsedUrl.search = "";

  return parsedUrl.toString();
};

console.log(removeQueryString("https://example.com/products?id=10&name=phone"));

// "https://example.com/products"
```

**Why prefer URL?**

It understands URL components separately:

```javascript
const parsedUrl = new URL("https://example.com/products?id=10#details");

console.log(parsedUrl.pathname); // "/products"
console.log(parsedUrl.search); // "?id=10"
console.log(parsedUrl.hash); // "#details"
```

You can remove query parameters while preserving the fragment:

```javascript
const parsedUrl = new URL("https://example.com/products?id=10#details");

parsedUrl.search = "";

console.log(parsedUrl.toString());
// "https://example.com/products#details"
```

For relative URLs, provide a base:

```javascript
const parsedUrl = new URL("/products?id=10", "https://example.com");

parsedUrl.search = "";

console.log(parsedUrl.toString());
// "https://example.com/products"
```

**Interview point:** `URL` is safer for URL parsing, but remember that `new URL()` requires an absolute URL unless you supply a base.

# **6. Difference between slice(), substring() and substr()**

This is a frequently asked JavaScript interview question.

| Feature         | slice()         | substring()  | substr()        |
| --------------- | --------------- | ------------ | --------------- |
| Parameters      | start, end      | start, end   | start, length   |
| Negative start  | Counts from end | Treated as 0 | Counts from end |
| Negative end    | Counts from end | Treated as 0 | Not applicable  |
| Swaps start/end | No              | Yes          | No              |
| Status          | Recommended     | Supported    | Deprecated      |

### **A. slice()**

```javascript
const sampleText = "JavaScript";

console.log(sampleText.slice(0, 4)); // Java
console.log(sampleText.slice(4)); // Script
console.log(sampleText.slice(-6)); // Script
console.log(sampleText.slice(4, 0)); // ""
```

The end index is excluded.

### **B. substring()**

```javascript
const sampleText = "JavaScript";

console.log(sampleText.substring(0, 4)); // Java
console.log(sampleText.substring(4, 0)); // Java
console.log(sampleText.substring(-2, 4)); // Java
```

`substring()` swaps the arguments if the first index is greater than the second.

### **C. substr()**

```javascript
const sampleText = "JavaScript";

console.log(sampleText.substr(0, 4)); // Java
console.log(sampleText.substr(4, 6)); // Script
console.log(sampleText.substr(-6, 6)); // Script
```

The second parameter represents length, not an ending index.

Deprecated

Avoid using `substr()` in new code.

**My recommendation:** Prefer `slice()` because it has consistent and flexible indexing behavior.

# **7. Remove everything after a delimiter without built-in string methods**

We can solve this using a simple loop.

```javascript
const removeAfterDelimiter = (inputText, delimiter) => {
  let prefixText = "";

  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    if (inputText[charIndex] === delimiter) {
      break;
    }

    prefixText += inputText[charIndex];
  }

  return prefixText;
};

console.log(removeAfterDelimiter("hello?world", "?"));

// "hello"
```

**Dry run:**

Input:

```javascript
"hello?world";
```

| Index | Character | Action | Result |
| ----- | --------- | ------ | ------ |
| 0     | h         | Add    | h      |
| 1     | e         | Add    | he     |
| 2     | l         | Add    | hel    |
| 3     | l         | Add    | hell   |
| 4     | o         | Add    | hello  |
| 5     | ?         | Break  | hello  |

Output: `"hello"`

### **Optimized version using an array**

```javascript
const removeAfterDelimiter = (inputText, delimiter) => {
  const prefixChars = [];

  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    if (inputText[charIndex] === delimiter) break;

    prefixChars.push(inputText[charIndex]);
  }

  return prefixChars.join("");
};
```

This avoids repeated string concatenation.

- Time: O(N)
- Auxiliary space: O(N) for the output array.

# **Final interview revision**

| Requirement                   | Best method               |
| ----------------------------- | ------------------------- |
| Remove before first delimiter | `indexOf() + slice()`     |
| Remove after last delimiter   | `lastIndexOf() + slice()` |
| Multiple delimiters           | `indexOf()` + loop        |
| Remove delimiter only         | `slice()` + concatenation |
| Remove URL query string       | `URL` API                 |
| Extract string portion        | `slice()`                 |
| Manual implementation         | `for` loop                |

## **Practice challenges**

Try implementing these independently:

**JavaScript string challenges**

0/7 completed

Remove everything after the second occurrence of a delimiter.

Remove everything between two delimiters.

Extract the filename from a file path without using split().

Remove query parameters but preserve the URL hash.

Find the first occurrence of any delimiter from a given array.

Remove consecutive duplicate delimiters.

Implement your own indexOf() function.

**Senior interview tip:** Focus on `indexOf`, `lastIndexOf`, `slice`, `substring`, `split`, regular expressions, and the `URL` API. Understand when each is appropriate rather than memorizing syntax.
