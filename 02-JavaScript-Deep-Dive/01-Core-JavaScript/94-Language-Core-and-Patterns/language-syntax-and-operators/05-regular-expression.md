# **JavaScript Regular Expressions (RegEx)**

A **Regular Expression (RegEx)** is a pattern used to search, match, validate, split, and replace text in JavaScript.

Regular expressions are commonly used for:

- Email validation.
- Password validation.
- Mobile number validation.
- Searching text.
- Replacing characters.
- Extracting information from strings.
- Validating form inputs.

JavaScript supports two ways to create regular expressions.

### **1. Creating Regular Expressions**

**Method 1: Regular expression literal**

```javascript
const regex = /hello/i;

console.log(regex.test("Hello World"));
// true
```

**Method 2: RegExp constructor**

```javascript
const regex = new RegExp("hello", "i");

console.log(regex.test("Hello World"));
// true
```

Use the constructor when the pattern needs to be created dynamically.

## **2. Pattern Modifiers (Flags)**

Flags change how a regular expression matches text.

| Flag | Description                      | Example     |
| ---- | -------------------------------- | ----------- |
| `i`  | Case-insensitive matching        | `/hello/i`  |
| `g`  | Find all matches                 | `/hello/g`  |
| `m`  | Multiline matching               | `/^hello/m` |
| `s`  | Dot matches newline characters   | `/a.b/s`    |
| `u`  | Unicode-aware matching           | `/hello/u`  |
| `y`  | Sticky matching from `lastIndex` | `/hello/y`  |
| `d`  | Includes match indices           | `/hello/d`  |
| `v`  | Unicode sets mode                | `/[a-z]/v`  |

**Important corrections to your notes:**

- `e` is not a JavaScript regular expression flag.
- `U` is not a JavaScript flag for ungreedy matching.
- `x` is not a JavaScript flag for ignoring whitespace and comments.
- JavaScript uses greedy quantifiers by default. Add `?` after a quantifier for lazy matching.

Example:

```javascript
const text = "cat cat cat";

console.log(text.match(/cat/));
// ["cat"]

console.log(text.match(/cat/g));
// ["cat", "cat", "cat"]

console.log("Hello\nhello".match(/^hello/im));
// ["Hello"]
```

## **3. RegEx Metacharacters**

Metacharacters are special characters that represent matching rules.

| Pattern | Description                                      | Example     |
| ------- | ------------------------------------------------ | ----------- |
| `.`     | Any character except line terminators by default | `/a.c/`     |
| `\w`    | Word character: letters, digits, underscore      | `/\w/`      |
| `\W`    | Non-word character                               | `/\W/`      |
| `\d`    | Digit (0–9)                                      | `/\d/`      |
| `\D`    | Non-digit                                        | `/\D/`      |
| `\s`    | Whitespace                                       | `/\s/`      |
| `\S`    | Non-whitespace                                   | `/\S/`      |
| `\b`    | Word boundary                                    | `/\bcat\b/` |
| `\B`    | Not a word boundary                              | `/\Bcat/`   |
| `\n`    | Line feed                                        | `/\n/`      |
| `\r`    | Carriage return                                  | `/\r/`      |
| `\t`    | Tab                                              | `/\t/`      |
| `\0`    | Null character                                   | `/\0/`      |

Other escape sequences:

- `\xhh` matches a character using a two-digit hexadecimal value.
- `\uhhhh` matches a character using a four-digit Unicode code point.
- `\u{...}` supports Unicode code points with the `u` or `v` flag.

**Example:**

```javascript
const text = "My account number is 12345";

console.log(text.match(/\d+/));
// ["12345"]

console.log(text.match(/\w+/g));
// ["My", "account", "number", "is", "12345"]
```

## **4. RegEx Brackets and Character Classes**

Brackets help define which characters are allowed or excluded.

| Pattern    | Description                          | Example      |
| ---------- | ------------------------------------ | ------------ | ------------------ | ------ | --- | ---- |
| `[abc]`    | Matches a, b, or c                   | `/[abc]/`    |
| `[^abc]`   | Matches any character except a, b, c | `/[^abc]/`   |
| `[a-z]`    | Lowercase letters                    | `/[a-z]/`    |
| `[A-Z]`    | Uppercase letters                    | `/[A-Z]/`    |
| `[0-9]`    | Digits                               | `/[0-9]/`    |
| `[A-Za-z]` | English letters                      | `/[A-Za-z]/` |
| `(abc)`    | Capturing group                      | `/(abc)/`    |
| `(a\\      | b\\                                  | c)`          | Matches a, b, or c | `/(a\\ | b\\ | c)/` |

**Important:** Avoid `[A-z]` when you want English letters only. It also includes some punctuation characters between `Z` and `a` in the ASCII range. Use `[A-Za-z]` instead.

### **Example**

```javascript
const text = "Hello123!";

console.log(text.match(/[A-Z]/g));
// ["H"]

console.log(text.match(/[0-9]/g));
// ["1", "2", "3"]

console.log(text.match(/[^A-Za-z0-9]/g));
// ["!"]
```

## **5. RegEx Quantifiers**

Quantifiers specify how many times a character, group, or character class should occur.

| Quantifier | Description                 | Example     |
| ---------- | --------------------------- | ----------- |
| `n+`       | One or more occurrences     | `/a+/`      |
| `n*`       | Zero or more occurrences    | `/a*/`      |
| `n?`       | Zero or one occurrence      | `/colou?r/` |
| `n{3}`     | Exactly 3 occurrences       | `/\d{3}/`   |
| `n{2,5}`   | Between 2 and 5 occurrences | `/\d{2,5}/` |
| `n{3,}`    | At least 3 occurrences      | `/\d{3,}/`  |

### **Examples**

```javascript
console.log("aaa".match(/a+/));
// ["aaa"]

console.log("abc".match(/a*/));
// ["a"]

console.log("color".match(/colou?r/));
// ["color"]

console.log("12345".match(/\d{3}/));
// ["123"]
```

### **Greedy vs Lazy Matching**

JavaScript quantifiers are greedy by default: they match as much as possible.

```javascript
const text = "<h1>Hello</h1><h1>World</h1>";

console.log(text.match(/<h1>.*<\/h1>/));
// ["<h1>Hello</h1><h1>World</h1>"]

console.log(text.match(/<h1>.*?<\/h1>/g));
// ["<h1>Hello</h1>", "<h1>World</h1>"]
```

The `?` after `*` makes the matching lazy.

## **6. RegEx Anchors and Lookaheads**

These are important for validating complete strings and checking conditions.

| Pattern | Description                                           |
| ------- | ----------------------------------------------------- |
| `^`     | Beginning of input (or line with `m` flag).           |
| `$`     | End of input (or line with `m` flag).                 |
| `(?=n)` | Positive lookahead: next characters must match n.     |
| `(?!n)` | Negative lookahead: next characters must not match n. |

### **Example 1: Starts and ends with a specific character**

```javascript
const regex = /^hello$/;

console.log(regex.test("hello")); // true
console.log(regex.test("hello world")); // false
```

### **Example 2: Positive lookahead**

Find a password containing at least one digit.

```javascript
const regex = /^(?=.*\d).+$/;

console.log(regex.test("hello123")); // true
console.log(regex.test("helloworld")); // false
```

### **Example 3: Negative lookahead**

Find strings that do not start with `admin`.

```javascript
const regex = /^(?!admin).+/;

console.log(regex.test("john")); // true
console.log(regex.test("admin123")); // false
```

## **7. Important JavaScript RegEx Methods**

JavaScript provides methods to work with regular expressions.

| Method         | Purpose                                                |
| -------------- | ------------------------------------------------------ |
| `test()`       | Checks whether a match exists; returns boolean.        |
| `exec()`       | Returns match details or null.                         |
| `match()`      | Returns matches from a string.                         |
| `matchAll()`   | Returns an iterator of all matches and capture groups. |
| `replace()`    | Replaces matching text.                                |
| `replaceAll()` | Replaces all matching text.                            |
| `search()`     | Returns the index of the first match.                  |
| `split()`      | Splits a string using a pattern.                       |

### **Practical examples**

```javascript
const text = "JavaScript is awesome. JavaScript is powerful.";

// test()
console.log(/JavaScript/.test(text));
// true

// match()
console.log(text.match(/JavaScript/g));
// ["JavaScript", "JavaScript"]

// search()
console.log(text.search(/awesome/));
// 14

// replace()
console.log(text.replace(/JavaScript/g, "React"));
// React is awesome. React is powerful.

// split()
console.log("apple,banana,orange".split(/,/));
// ["apple", "banana", "orange"]
```

**Important interview point:** When using `g` or `y` flags, `test()` and `exec()` can update the regex's `lastIndex`. Reusing the same regex instance can therefore produce alternating results if you don't reset it.

## **8. Real-world React scenario: Form validation**

Imagine a registration form in a banking application.

You need to validate:

- Email address.
- Mobile number.
- Password strength.

```javascript
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const mobileRegex = /^[6-9]\d{9}$/;

const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$!%*?&]).{8,}$/;

console.log(emailRegex.test("user@gmail.com"));
// true

console.log(mobileRegex.test("9876543210"));
// true

console.log(passwordRegex.test("Sudhir@123"));
// true
```

### **React implementation**

```js
import { useState } from "react";

function RegistrationForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    console.log("Registration successful");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email"
      />

      {error && <p>{error}</p>}

      <button type="submit">Register</button>
    </form>
  );
}
```

**Security note:** Regex validation improves user experience, but it does not replace server-side validation. Email and password rules should also be enforced by the backend.

## **9. Common interview questions**

| Interview question                         | Key concept                                       |
| ------------------------------------------ | ------------------------------------------------- |
| How do you validate an email?              | Character classes, anchors                        |
| How do you extract numbers from a string?  | `\d+`                                             |
| Difference between `*` and `+`?            | Zero or more vs one or more                       |
| Difference between `match()` and `test()`? | Match details vs boolean                          |
| Difference between greedy and lazy?        | Maximum vs minimum matching                       |
| What is a lookahead?                       | Checking a condition without consuming characters |
| Difference between `g` and `m`?            | Global matching vs multiline anchors              |
| What is a capturing group?                 | Extracting a matched subsection                   |
| What is `lastIndex`?                       | Position used by global/sticky matching           |

## **10. Senior JavaScript interview quiz**

**Test your understanding**

5 questions

**1. Which regex matches one or more digits?**

/\d\*/

/\d+/

/\D+/

**2. What does the g flag do?**

Case-insensitive matching

Global matching

Multiline matching

**3. Which quantifier makes a greedy match lazy?**

\+

?

\*

**4. Which method returns a boolean?**

match()

exec()

test()

**5. What does ^ represent in a regex without the m flag?**

End of string

Start of input

Any character

Submit answers

**Senior developer tip:** Don't try to solve every validation problem with one complex regex. Prefer readable, maintainable patterns, test edge cases, and avoid catastrophic backtracking (ReDoS) when processing untrusted input.
