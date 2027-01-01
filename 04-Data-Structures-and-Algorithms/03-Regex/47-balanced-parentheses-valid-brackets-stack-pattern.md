# Balanced Parentheses / Valid Brackets (Stack Pattern)

String regex and parsing problems are a staple of JavaScript and React interviews because they test your knowledge of **algorithms**, **data structures** (stacks, sets, maps), and **V8 engine internals** (such as string immutability and regex execution overhead).

Here are the **top 6 most frequently asked string parsing and regex problems**, categorized by pattern and interview frequency.

---

### 1. Balanced Parentheses / Valid Brackets (Stack Pattern)

* **Frequency:** Extremely High (Meta, Amazon, Microsoft)
* **Problem:** Given a string containing `()`, `{}`, and `[]`, determine if the input string is valid.
* **Key Concept:** Using a stack to match matching closing brackets in $O(N)$ time.

```javascript
function isValid(s) {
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

console.log(isValid("()[]{}")); // true
console.log(isValid("(]"));     // false

```

---

### 2. Decode String / Nested Expansion (Stack / Parsing)

* **Frequency:** High (Google, Uber)
* **Problem:** Given an encoded string like `"3[a2[c]]"`, return its expanded version `"accaccacc"`.
* **Key Concept:** Maintaining two stacks (one for multiplier numbers, one for strings) or recursive descent parsing.

```javascript
function decodeString(s) {
  const numStack = [];
  const strStack = [];
  let currentStr = "";
  let currentNum = 0;

  for (const char of s) {
    if (!isNaN(char)) {
      currentNum = currentNum * 10 + Number(char);
    } else if (char === "[") {
      numStack.push(currentNum);
      strStack.push(currentStr);
      currentNum = 0;
      currentStr = "";
    } else if (char === "]") {
      const count = numStack.pop();
      const prevStr = strStack.pop();
      currentStr = prevStr + currentStr.repeat(count);
    } else {
      currentStr += char;
    }
  }

  return currentStr;
}

console.log(decodeString("3[a2[c]]")); // "accaccacc"

```

---

### 3. Template Literals / String Interpolation Parser

* **Frequency:** High (React / Frontend Specialist Interviews)
* **Problem:** Implement a function that parses mustache templates like `"Hello {{user.name}}"` given a context object.
* **Key Concept:** Using Regex captures with `replace` and dynamic object path resolution.

```javascript
function parseTemplate(template, context) {
  return template.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, path) => {
    // Resolve nested path (e.g. "user.name" -> context.user.name)
    return path.split('.').reduce((obj, key) => obj?.[key], context) ?? "";
  });
}

const context = { user: { name: "Prashant" }, role: "Admin" };
console.log(parseTemplate("Hello {{ user.name }}, role: {{ role }}", context));
// Output: "Hello Prashant, role: Admin"

```

---

### 4. Query String Parser (`parseQueryString` & `stringify`)

* **Frequency:** Very High (Frontend Utility & React System Design)
* **Problem:** Convert a URL query string like `"[https://example.com?a=1&b=2&a=3](https://example.com?a=1&b=2&a=3)"` into an object `{ a: ['1', '3'], b: '2' }`.
* **Key Concept:** Handling URL decoding, arrays, booleans, and nested key paths.

```javascript
function parseQuery(url) {
  const queryString = url.split("?")[1];
  if (!queryString) return {};

  return queryString.split("&").reduce((acc, param) => {
    let [key, value] = param.split("=").map(decodeURIComponent);
    value = value === undefined ? true : value; // Handle flags like "?active"

    if (acc[key]) {
      acc[key] = Array.isArray(acc[key]) ? [...acc[key], value] : [acc[key], value];
    } else {
      acc[key] = value;
    }

    return acc;
  }, {});
}

console.log(parseQuery("https://api.com?search=js&tags=react&tags=web"));
// { search: "js", tags: ["react", "web"] }

```

---

### 5. Validate Email / Domain Name with Regex

* **Frequency:** Medium (Form Validation & Utility Functions)
* **Problem:** Write a function to check if an email address or domain string matches standard format rules.
* **Key Concept:** Regex boundaries (`^...$`), character classes, and avoiding catastrophic backtracking.

```javascript
function isValidEmail(email) {
  // Standard RFC 5322 compliant simple email regex
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}

console.log(isValidEmail("test.user@domain.co.in")); // true
console.log(isValidEmail("invalid-email@.com"));      // false

```

---

### 6. String Tokenizer / Lexer (Simple Math Evaluator)

* **Frequency:** High (Senior / Principal Frontend Roles)
* **Problem:** Tokenize a basic arithmetic string expression like `" 3 + 5 * 2 "` into an array of tokens `["3", "+", "5", "*", "2"]` or evaluate it.
* **Key Concept:** Regular Expression match groups (`str.match(/\d+|\+|\-|\*|\//g)`).

```javascript
function tokenize(expression) {
  // Match digits or arithmetic operators while ignoring spaces
  const tokenRegex = /\d+|[+\-*/()]/g;
  return expression.match(tokenRegex) || [];
}

console.log(tokenize(" 12 + (3 * 4) ")); 
// ["12", "+", "(", "3", "*", "4", ")"]

```

---

### Summary Checklist for Interview Prep

| Problem                       | Primary Data Structure | Key Regex / String Operation       | Time Complexity |
| ----------------------------- | ---------------------- | ---------------------------------- | --------------- |
| **Valid Parentheses**         | Stack                  | Array `.pop()`, `.push()`          | $O(N)$          |
| **Decode String**             | Stack / State Machine  | String `.repeat()`, Regex          | $O(N)$          |
| **Mustache Template Parser**  | Object / Map           | `str.replace(/\{\{(.*?)\}\}/g)`    | $O(N)$          |
| **URL Query Parser**          | Object                 | `split('&')`, `decodeURIComponent` | $O(N)$          |
| **Email / Domain Validation** | None                   | Regex `.test()`                    | $O(N)$          |
| **Expression Tokenizer**      | Array                  | `str.match(/\d+                    | [+-*/]/g)`      |

**Catastrophic Backtracking** (often leading to a **Regular Expression Denial of Service**, or **ReDoS**) is a performance vulnerability in regular expression engines. It occurs when a regex engine tries every possible combination of paths to match a pattern against an input string, causing execution time to explode **exponentially ($\mathcal{O}(2^N)$)** relative to the input length.

A query that normally takes less than a millisecond can freeze an entire Node.js event loop or browser thread for hours, days, or indefinitely.

---

## 1. How Catastrophic Backtracking Happens

Most JavaScript engines (like V8) use **Nondeterministic Finite Automaton (NFA)** engines. NFA engines use a "backtracking" algorithm: when they encounter a choice in a pattern, they pick one path and keep moving forward. If that path fails later in the string, they "backtrack" to the choice point and try the next path.

Catastrophic backtracking happens when:

1. **Nested Quantifiers** exist (e.g., `(a+)+` or `(a*)*`).
2. **Overlapping Alternatives** exist inside quantifiers (e.g., `(a|a)+` or `(a|.)*`).
3. **An Unmatched Tail** causes the engine to fail at the very end of a long input string.

### The Classic Example: `/(a+)+$/`

Consider matching the pattern `/(a+)+$/` against the input `"aaaaaaaaaaaaaaaaaaaaaaaaaaaa!"` (28 `a`'s followed by `!`).

```text
String: "a a a a a a a a a a ... !"

```

Because the regex engine doesn't know how to split the sequence of `a`'s across the inner `+` and outer `+`, it tries every possible combination:

* Variant 1: `(aaaaaaaaaaaaa)` (1 outer match)
* Variant 2: `(aaaaaaaaaaaa)(a)` (2 outer matches)
* Variant 3: `(aaaaaaaaaaa)(aa)`
* Variant 4: `(aaaaaaaaaaa)(a)(a)`
* ...and so on.

For an input length of $N$, the engine executes $2^N$ operations.

| Input Length ($N$) | Number of Combinations   | Execution Time           |
| ------------------ | ------------------------ | ------------------------ |
| 10 characters      | ~1,024 steps             | $< 1\text{ ms}$          |
| 20 characters      | ~1,048,576 steps         | $\sim 5\text{ ms}$       |
| 30 characters      | ~1,073,741,824 steps     | $\sim 10\text{ seconds}$ |
| 40 characters      | ~1,099,511,627,776 steps | $\sim 4\text{ hours}$    |
| 50 characters      | ~1.12 × $10^{15}$ steps  | **~5 years** 💥           |

---

## 2. Common ReDoS Vulnerability Patterns

Watch out for these "evil regex" anti-patterns in code reviews:

### Pattern A: Nested Star/Plus Quantifiers

```javascript
// ❌ Dangerous: (a+)+
const regex = /(a+)+$/;
regex.test("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa!"); // Freezes process

```

### Pattern B: Overlapping Wildcards / Alternatives

```javascript
// ❌ Dangerous: (a|a)+ or (a|.+)+
const regex = /^([a-zA-Z0-9]+)*$/;
regex.test("this_is_a_very_long_invalid_string_with_symbols!!!!"); // Freezes process

```

### Pattern C: Optional Characters Inside Quantifiers

```javascript
// ❌ Dangerous: (a?)*
const regex = /^(a?)*$/;

```

---

## 3. How to Prevent ReDoS in JavaScript

### 1. Atomic Groups & Possessive Quantifiers (Modern JS / ES2024+)

Modern JavaScript engines now support **Possessive Quantifiers** (`++`, `*+`) and **Atomic Groups** (`(?>...)`). Once a possessive quantifier matches, it **never backtracks**.

```javascript
// ❌ Vulnerable (NFA backtracks on failure)
const vulnerable = /^(a+)+$/;

// ✅ Safe with Atomic Group (prevents backtracking inside the group)
const safeAtomic = /^(?>(a+))+$/;

// ✅ Safe with Possessive Quantifier
const safePossessive = /^(a++)+$/;

```

---

### 2. Make Alternatives Mutually Exclusive

Ensure that the regex engine has only **one deterministic path** to follow by removing ambiguity between groups and surrounding characters.

```javascript
// ❌ Vulnerable: Both \d+ and \w+ can match numbers
const bad = /^(\d+|\w+)+$/;

// ✅ Safe: Mutually exclusive groups
const good = /^[a-zA-Z]+|\d+$/;

```

---

### 3. Use Linear String Methods When Possible

If you don't strictly need pattern matching, replace regex with native string methods like `.includes()`, `.indexOf()`, `.startsWith()`, or `.split()`—they run in guaranteed $O(N)$ time.

```javascript
// ❌ Overkill regex susceptible to ReDoS
const isKey = /^key_[a-zA-Z0-9]+$/.test(str);

// ✅ Safe, O(N) linear evaluation
const isKeySafe = str.startsWith("key_") && /^[a-zA-Z0-9]+$/.test(str.slice(4));

```

---

### 4. Input Length Limiting

Always enforce a maximum character length on user input before passing it into a regular expression.

```javascript
function validateInput(userInput) {
  // Reject absurdly long inputs early
  if (userInput.length > 256) {
    return false;
  }

  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(userInput);
}

```

---

### 5. Use ReDoS Static Analysis Tools

In CI/CD pipelines or local development, use linter tools to automatically catch vulnerable regular expressions before they hit production:

* **ESLint Plugin:** [`eslint-plugin-no-uncaught-unsafe-regex`](https://www.google.com/search?q=https://www.npmjs.com/package/eslint-plugin-no-uncaught-unsafe-regex)
* **Standalone Checker:** [`safe-regex`](https://www.npmjs.com/package/safe-regex) or [vuln-regex-detector](https://github.com/davisjam/vuln-regex-detector)

```bash
# Example check using safe-regex
npx safe-regex "(a+)+$"
# Output: false (Unsafe!)

```

JavaScript **Regular Expressions (RegExp)** are patterns used to match character combinations within strings. In JS, regular expressions are objects (`RegExp`) used alongside methods on `RegExp` (`test()`, `exec()`) and `String` (`match()`, `matchAll()`, `replace()`, `search()`, `split()`).

---

## 1. Creating Regular Expressions

You can create a RegExp in two ways:

```javascript
// 1. Literal Notation (Preferred for static patterns)
const regexLiteral = /pattern/flags;

// 2. RegExp Constructor (Required when building patterns dynamically from variables)
const dynamicPattern = "abc";
const regexConstructor = new RegExp(dynamicPattern, "flags");

```

---

## 2. RegExp Flags

Flags modify how the pattern matching is executed.

| Flag    | Name                 | Description                                                                                               |
| ------- | -------------------- | --------------------------------------------------------------------------------------------------------- |
| **`g`** | Global               | Finds **all** matches rather than stopping after the first match.                                         |
| **`i`** | Ignore Case          | Case-insensitive matching (`A` matches `a`).                                                              |
| **`m`** | Multiline            | Makes `^` and `$` match start/end of **each line** (separated by `\n`), not just the whole string.        |
| **`s`** | Single Line (DotAll) | Allows `.` to match newline characters (`\n`).                                                            |
| **`u`** | Unicode              | Enables full Unicode support (handles emojis and multi-byte characters).                                  |
| **`v`** | Unicode Sets         | *Modern extension of `u*`: Adds set operations (intersection `&&`, difference `--`) in character classes. |
| **`y`** | Sticky               | Matches only starting at the exact index specified by `regex.lastIndex`.                                  |
| **`d`** | Indices              | Generates start/end index boundaries for capture groups in match results.                                 |

```javascript
const str = "Cat cat CAT";
console.log(str.match(/cat/gi)); 
// Output: [ 'Cat', 'cat', 'CAT' ]

```

---

## 3. Core Syntax Cheat Sheet

### Character Classes

* **`.`** – Matches any character except newlines (unless `/s` flag is set).
* **`\d`** – Any digit (`0-9`). Equivalent to `[0-9]`.
* **`\D`** – Any non-digit. Equivalent to `[^0-9]`.
* **`\w`** – Any word character (alphanumeric + underscore: `a-z`, `A-Z`, `0-9`, `_`).
* **`\W`** – Any non-word character.
* **`\s`** – Any whitespace character (spaces, tabs, line breaks).
* **`\S`** – Any non-whitespace character.
* **`[abc]`** – Character set: Matches `a`, `b`, or `c`.
* **`[^abc]`** – Negated character set: Matches anything *except* `a`, `b`, or `c`.

### Anchors & Boundaries

* **`^`** – Start of string (or line if `/m` flag is active).
* **`$`** – End of string (or line if `/m` flag is active).
* **`\b`** – Word boundary (position between `\w` and `\W`).
* **`\B`** – Non-word boundary.

### Quantifiers (How Many Matches)

* **`*`** – 0 or more times.
* **`+`** – 1 or more times.
* **`?`** – 0 or 1 time (optional).
* **`{n}`** – Exactly `n` times.
* **`{n,}`** – At least `n` times.
* **`{n,m}`** – Between `n` and `m` times.

> **Greedy vs. Lazy:** Quantifiers are *greedy* by default (match as much text as possible). Append `?` (`*?`, `+?`, `{n,m}?`) to make them *lazy* (match as little text as possible).

### Groups & Lookarounds

* **`(abc)`** – Capturing group.
* **`(?:abc)`** – Non-capturing group (groups logic without storing match).
* **`(?<name>abc)`** – Named capturing group.
* **`(?=abc)`** – Positive Lookahead (ensures `abc` follows, but doesn't consume text).
* **`(?!abc)`** – Negative Lookahead (ensures `abc` does NOT follow).
* **`(?<=abc)`** – Positive Lookbehind (ensures `abc` precedes).
* **`(?<!abc)`** – Negative Lookbehind (ensures `abc` does NOT precede).

---

## 4. Common Validation Patterns

Here are production-ready regular expressions for common form validation scenarios.

### 1. Email Address Validation

Validates standard email structures (`user@domain.com`).

```javascript
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

console.log(emailRegex.test("john.doe@company.co.uk")); // true
console.log(emailRegex.test("invalid-email@com"));      // false

```

### 2. Password Strength (Lookahead Rules)

Requires:

* At least 8 characters
* At least 1 uppercase letter
* At least 1 lowercase letter
* At least 1 digit
* At least 1 special character (`@$!%*?&`)

```javascript
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

console.log(passwordRegex.test("P@ssword123")); // true
console.log(passwordRegex.test("weakpass"));    // false

```

### 3. URL Validation

Validates `http://` or `https://` URLs.

```javascript
const urlRegex = /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/;

console.log(urlRegex.test("https://developer.mozilla.org")); // true
console.log(urlRegex.test("ftp://invalid.com"));               // false

```

### 4. Phone Number (US Format)

Matches formats like `123-456-7890`, `(123) 456-7890`, or `123.456.7890`.

```javascript
const phoneRegex = /^(\+1\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/;

console.log(phoneRegex.test("(555) 123-4567")); // true
console.log(phoneRegex.test("555.123.4567"));   // true

```

### 5. Hex Color Code

Matches 3-digit or 6-digit hex color strings (`#FFF` or `#FFFFFF`).

```javascript
const hexColorRegex = /^#([a-fA-F0-9]{3}|[a-fA-F0-9]{6})$/;

console.log(hexColorRegex.test("#1a2b3c")); // true
console.log(hexColorRegex.test("#FFF"));    // true

```

---

## 5. Using RegExp with JS Methods

```javascript
const text = "Item 101 costs $45 and Item 102 costs $90";

// 1. RegExp.prototype.test() - Returns boolean
console.log(/costs/.test(text)); // true

// 2. RegExp.prototype.exec() - Returns match details array or null
const priceRegex = /\$(\d+)/g;
let match;
while ((match = priceRegex.exec(text)) !== null) {
  console.log(`Found price: ${match[1]} at index ${match.index}`);
}
// Output:
// Found price: 45 at index 15
// Found price: 90 at index 38

// 3. String.prototype.replace() with Groups
const formatted = text.replace(/Item (\d+)/g, "Product #$1");
console.log(formatted);
// Output: "Product #101 costs $45 and Product #102 costs $90"

```

How do named capture groups work in JavaScript RegExp and String.prototype.replace()?
**Named Capture Groups** (introduced in ES2018) allow you to assign descriptive names to specific sections of a Regular Expression match using the **`(?<name>pattern)`** syntax.

Instead of relying on fragile numeric indices (`match[1]`, `match[2]`), named capture groups expose captured matches on a structured `.groups` object, making code vastly more readable and maintainable.

---

## 1. Syntax Overview

To define a named capture group, prefix the inside of a capturing parenthesis with `?<groupName>`:

```javascript
// Numeric capturing groups:
const oldRegex = /(\d{4})-(\d{2})-(\d{2})/;

// Named capturing groups:
const dateRegex = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/;

```

---

## 2. Using Named Groups with `exec()` and `match()`

When a regex containing named capture groups matches a string, the result object contains a **`groups`** property—a plain object mapping group names to their captured substrings.

```javascript
const dateRegex = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/;
const text = "Release date: 2026-08-07";

const match = dateRegex.exec(text);

// 1. Destructuring directly from the .groups object
const { year, month, day } = match.groups;

console.log(match.groups); 
// Output: { year: '2026', month: '08', day: '07' }

console.log(`Year: ${year}, Month: ${month}, Day: ${day}`);
// Output: "Year: 2026, Month: 08, Day: 07"

```

> **Note:** If a group is optional and fails to match, its key will still exist on `match.groups`, but its value will be `undefined`.

---

## 3. Named Groups in `String.prototype.replace()`

Named capture groups provide two clean ways to restructure or transform strings using `replace()` or `replaceAll()`:

### Approach A: Using `$<name>` Replacement Strings

Inside replacement strings, you can reference captured values using **`$<groupName>`** instead of numeric indices like `$1` or `$2`.

```javascript
const dateRegex = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/;
const isoDate = "2026-08-07";

// Convert ISO date (YYYY-MM-DD) to US format (MM/DD/YYYY)
const usDate = isoDate.replace(dateRegex, "$<month>/$<day>/$<year>");

console.log(usDate); 
// Output: "08/07/2026"

```

### Approach B: Using Replacement Functions

When using a callback function in `replace()`, the **last parameter** passed before the full input string and offset is an object containing the named groups.

```javascript
const userRegex = /Name: (?<name>\w+), Role: (?<role>\w+)/;
const input = "Name: Alice, Role: Admin";

const result = input.replace(userRegex, (match, p1, p2, offset, string, groups) => {
  const { name, role } = groups;
  return `${name.toUpperCase()} has privileges: ${role}`;
});

console.log(result); 
// Output: "ALICE has privileges: Admin"

```

---

## 4. Referencing Groups Inside the Regex (Backreferences)

You can reference a previously matched named group *within the same regular expression* using **`\k<name>`**.

### Example: Matching Matching HTML Tags or Quotes

```javascript
// Ensures the closing tag matches the exact opening tag name
const htmlTagRegex = /<(?<tag>[a-z1-6]+)>(.*?)<\/\k<tag>>/i;

console.log(htmlTagRegex.test("<h1>Title</h1>")); // true
console.log(htmlTagRegex.test("<h1>Title</h2>")); // false (mismatched tags)

```

---

## Comparison Summary

| Feature                    | Numeric Capture Groups                   | Named Capture Groups    |
| -------------------------- | ---------------------------------------- | ----------------------- |
| **Syntax**                 | `(pattern)`                              | `(?<name>pattern)`      |
| **Accessing Match Result** | `match[1]`, `match[2]`                   | `match.groups.name`     |
| **Replacement String**     | `"$1-$2"`                                | `"$<group1>-$<group2>"` |
| **Backreference in Regex** | `\1`                                     | `\k<name>`              |
| **Robustness**             | ❌ Reordering groups breaks index numbers | ✅ Order-independent     |

What is ReDoS (Regular Expression Denial of Service) in JavaScript, and how can back-tracking vulnerabilities be prevented?

**Regular Expression Denial of Service (ReDoS)** is a type of Denial of Service attack where an attacker exploits an inefficient regular expression pattern to exhaust the execution thread's CPU resources.

Because JavaScript runs on a **single-threaded** event loop, a ReDoS attack completely freezes the entire Node.js server or browser UI tab, blocking other users and rendering the application unresponsive.

---

### What Causes ReDoS? (Catastrophic Backtracking)

Most regular expression engines (including JavaScript’s `V8`) use a **Nondeterministic Finite Automaton (NFA)**. When evaluating patterns with multiple matching possibilities, the engine explores one path. If that path fails, it **backtracks** to try the next possible combination.

When a pattern contains overlapping or nested quantifiers, a non-matching input can trigger **exponential execution time** ($O(2^n)$) as the engine tries thousands or millions of combinations.

#### Vulnerable Pattern Examples

1. **Nested Quantifiers:** `/(a+)+$/`

* An input like `aaaaaaaaaaaaaaaaaaaaaaaa!`: The engine matches all `a`s, hits `!`, fails, backtracks, groups the `a`s into different sub-combinations, and tries again. For an input of length 30, it can take billions of calculations to fail.

1. **Overlapping Alternations:** `/(a|a)+$/`
2. **Overlapping Character Classes:** `/([a-z]+)*$/`

---

### How to Prevent Backtracking Vulnerabilities

#### 1. Avoid Vulnerable Regex Patterns

* **Flatten Nested Quantifiers:** Replace nested loops like `/([a-zA-Z0-9]+)*/` with flat character sets like `/^[a-zA-Z0-9]+$/`.
* **Avoid Overlapping Alternations:** Instead of `/(a|a+)+/`, eliminate ambiguous choices so the engine has only one valid match path.

#### 2. Restrict and Sanitize Input Length

Never run a regex over unbounded user input. Enforce length limits before passing data to the regex engine.

```javascript
function validateInput(input) {
  // Reject inputs that exceed reasonable bounds immediately
  if (!input || input.length > 100) return false; 

  const safeRegex = /^[a-zA-Z0-9]+$/;
  return safeRegex.test(input);
}

```

#### 3. Prefer Built-in String Methods Over Regex

For simple checks like prefixes, suffixes, or substring containment, avoid regex entirely.

```javascript
// ❌ ReDoS risk if regex is complex
const matches = /^https:\/\//.test(url); 

// ✅ Safe & faster native methods
const matches = url.startsWith('https://'); // or String.prototype.includes(), endsWith()

```

#### 4. Use Alternative Parsing Techniques

When validating standard data formats (like emails, URLs, or HTML), use built-in parsers or specialized libraries instead of custom regular expressions:

```javascript
// Instead of a complex email or URL regex:
try {
  const parsedUrl = new URL(inputUrl); // Uses built-in URL parsing engine
} catch (err) {
  // Invalid URL
}

```

#### 5. Analyze Regex Patterns with Static Analysis Tools

Integrate tools into your development workflow to catch ReDoS vulnerabilities automatically:

* **[safe-regex](https://www.google.com/search?q=https://github.com/dscape/safe-regex):** Detects potentially unsafe expressions in your code.
* **[safe-regex2](https://www.google.com/search?q=https://github.com/davisjam/safe-regex2):** An updated analyzer for catastrophic backtracking vulnerabilities.
* **[Regex101](https://regex101.com):** Use the regex debugger to trace the number of evaluation steps for failing inputs.
