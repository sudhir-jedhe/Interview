***compress-a-string.md***

Let's break down the tasks and solutions you've provided.

### 1. **String Compression**

You're tasked with compressing a string by replacing consecutive repeating characters with the character followed by its count. For example:

- `"a"` → `"a"`
- `"aa"` → `"a2"`
- `"aaa"` → `"a3"`
- `"aaab"` → `"a3b"`
- `"aaabb"` → `"a3b2"`
- `"aaabba"` → `"a3b2a"`

### **Solution 1: Compression with Loop and Count**

```javascript
/**
 * @param {string} str
 * @return {string}
 */
function compress(str) {
  const res = [];
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    count++;
    if (str[i] !== str[i + 1]) {
      res.push(str[i]);
      if (count > 1) res.push(count);
      count = 0;
    }
  }
  return res.join("");
}
```

### Explanation

1. **Initial Setup**:
   - `res`: An array to store the compressed result.
   - `count`: A counter to track the number of consecutive occurrences of a character.

2. **Loop Through String**:
   - The loop goes through each character and increments the `count`.
   - If the next character is different, it pushes the current character and the count (if greater than 1) into the `res` array.

3. **Return**:
   - Joins the array `res` into a string and returns it.

---

### **Solution 2: Using a More Concise Approach**

```javascript
/**
 * @param {string} str
 * @return {string}
 */
function compress(str) {
  let currentChar = '';
  let currentCount = 0;
  let result = '';
  
  for (let i = 0; i < str.length + 1; i++) {
    const char = str[i];
    if (char === currentChar) {
      currentCount += 1;
    } else {
      result += 
        currentCount === 0 ? '' :
        currentCount === 1 ? currentChar : currentChar + currentCount;
      currentChar = char;
      currentCount = 1;
    }
  }
  
  return result;
}
```

### Explanation

1. **State Variables**:
   - `currentChar`: Stores the current character being processed.
   - `currentCount`: Keeps track of how many times the current character repeats.
   - `result`: The final compressed string.

2. **Loop**:
   - The loop iterates through the string, and if the character is the same as `currentChar`, `currentCount` is incremented.
   - When a different character is found, it appends the current character and its count (if greater than 1) to `result`.

3. **Return**:
   - Returns the final compressed string.

---

### 2. **String Uncompression**

The uncompression task is to expand a compressed string back into its original form. For example:

- `"3(ab)"` → `"ababab"`
- `"3(ab2(c))"` → `"abccabccabcc"`

### **Solution 1: Using Stack and Number Parsing**

```javascript
const isNumeric = (str) => !isNaN(parseFloat(str)) && isFinite(Number(str));

function uncompress(str) {
  const stack = [];
  
  for (const char of str) {
    if (char !== ')') {
      stack.push(char);
    } else {
      let word = '';
      let count = '';
      // Find the substring inside parentheses
      while (stack.length && stack[stack.length - 1] !== '(') word = stack.pop() + word;
      stack.pop(); // Remove '('
      // Find the repetition count
      while (stack.length && isNumeric(stack[stack.length - 1])) count = stack.pop() + count;
      stack.push(word.repeat(Number(count))); // Repeat the substring
    }
  }
  
  return stack.join('');
}
```

### Explanation

1. **Helper Function**:
   - `isNumeric`: Checks if a string is a number.

2. **Main Loop**:
   - When encountering a closing parenthesis `)`, the loop pops characters from the stack until `(` is found to extract the substring.
   - It also extracts the repetition count (numeric value) and repeats the substring.

3. **Return**:
   - Joins the stack and returns the final uncompressed string.

---

### **Solution 2: Using Regular Expressions**

```javascript
function uncompress(str) {
  const result = str.replace(/(\d+)\(([\D]*?)\)/gi, (_, multiplier, subString) => subString.repeat(multiplier));
  return result.includes("(") ? uncompress(result) : result;
}
```

### Explanation

1. **Regular Expression**:
   - The regex `(\d+)\(([\D]*?)\)` matches patterns where:
     - `\d+` is one or more digits (repetition count).
     - `\(([\D]*?)\)` matches the substring inside parentheses (non-digits).

2. **Replacement**:
   - The replacement part repeats the substring by multiplying it by the repetition count.

3. **Recursion**:
   - If the result still contains parentheses, the `uncompress` function is called recursively.

---

### **Solution 3: Using a Stack-Based Approach**

```javascript
function uncompress(str) {
  const stack = [''];
  const count = [];
  let n = '';
  
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    
    if (/\d/.test(char)) {
      n += char; // Accumulate digits
    } else if (char === '(') {
      stack.push('');
      count.push(Number(n));
      n = '';
    } else if (char === ')') {
      const sequence = stack.pop();
      const times = count.pop();
      stack.push(stack.pop() + sequence.repeat(times)); // Repeat the sequence
    } else {
      stack.push(stack.pop() + char); // Add regular characters
    }
  }
  
  return stack.pop(); // Final result
}
```

### Explanation

1. **State Variables**:
   - `stack`: Keeps track of characters and sub-strings.
   - `count`: Holds the repetition counts for substrings.
   - `n`: Accumulates digits for repetition counts.

2. **Loop**:
   - As it processes each character:
     - If it's a digit, it accumulates it into `n`.
     - If it's an opening parenthesis `(`, it pushes a new string into the stack and stores the count.
     - If it's a closing parenthesis `)`, it repeats the sequence inside the parentheses based on the count.
     - Otherwise, it simply adds regular characters.

3. **Return**:
   - Returns the uncompressed string from the stack.

---

### Conclusion

- The **compression** solutions effectively replace consecutive repeating characters with their counts, ensuring that you handle single characters without appending a `1`.
- The **uncompression** solutions handle expanding a compressed string (e.g., "3(ab)") back into its expanded form. The stack-based approach or regular expressions are both effective for this problem.

*************************

# `compress-a-string.md`**&#x20;– String Compression and Uncompression**

This is a common JavaScript coding interview problem. It tests:

1. String traversal and character comparison.
2. Counting consecutive characters.
3. Stack data structures.
4. Nested expressions and parsing.
5. Regular expressions.
6. Edge cases and input validation.
7. Time and space complexity.

Your compression implementations are correct for ordinary strings. However, there are some important issues in the uncompression implementations, especially when handling nested expressions, digits, invalid input, and large repetition counts.

Let's review everything.

# **Part 1: String Compression**

## **1. Understand the requirement**

Compress consecutive repeating characters by storing the character followed by its count.

| Input      | Output     |
| ---------- | ---------- |
| `"a"`      | `"a"`      |
| `"aa"`     | `"a2"`     |
| `"aaa"`    | `"a3"`     |
| `"aaab"`   | `"a3b"`    |
| `"aaabb"`  | `"a3b2"`   |
| `"aaabba"` | `"a3b2a"`  |
| `"aabbcc"` | `"a2b2c2"` |
| `"abcd"`   | `"abcd"`   |

Important: This is run-length encoding (RLE), not general string compression.

## **2. Solution 1 – Using a loop and counter**

```javascript
function compress(str) {
  const result = [];
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    count++;

    if (str[i] !== str[i + 1]) {
      result.push(str[i]);

      if (count > 1) {
        result.push(count);
      }

      count = 0;
    }
  }

  return result.join("");
}

console.log(compress("aaabbc"));
// a3b2c
```

### **Dry run**

Input:

```plaintext
aaabbc
```

**Character-by-character execution**

| Index | Character | Next character | Count | Action    |
| ----- | --------- | -------------- | ----- | --------- |
| 0     | a         | a              | 1     | Continue  |
| 1     | a         | a              | 2     | Continue  |
| 2     | a         | b              | 3     | Push `a3` |
| 3     | b         | b              | 1     | Continue  |
| 4     | b         | c              | 2     | Push `b2` |
| 5     | c         | undefined      | 1     | Push `c`  |

**Final result**

# **a3b2c**

### **Important logic**

```javascript
if (str[i] !== str[i + 1])
```

This condition detects the end of a consecutive character group.

For example:

```plaintext
aaab
  ↑
Current character = a
Next character    = b
```

Since they are different, the current group is complete.

## **3. Solution 2 – Using current character and count**

This is another readable implementation.

```javascript
function compress(str) {
  if (str.length === 0) return "";

  let currentChar = str[0];
  let count = 1;
  let result = "";

  for (let i = 1; i < str.length; i++) {
    if (str[i] === currentChar) {
      count++;
    } else {
      result += currentChar;
      if (count > 1) result += count;

      currentChar = str[i];
      count = 1;
    }
  }

  // Process the final group
  result += currentChar;
  if (count > 1) result += count;

  return result;
}

console.log(compress("aaabbc"));
// a3b2c
```

### **Why process the final group separately?**

The loop detects a change in character, but the last character has no next iteration to trigger that logic.

Therefore, we must explicitly append the final group after the loop.

### **Comparing both compression solutions**

| Feature                | Solution 1                        | Solution 2         |
| ---------------------- | --------------------------------- | ------------------ |
| Uses counter           | Yes                               | Yes                |
| Detects next character | Yes                               | No                 |
| Final group            | Handled by `undefined` comparison | Explicitly handled |
| Readability            | Compact                           | Explicit           |
| Time complexity        | O(n)                              | O(n)               |

Both are valid.

## **4. Important edge cases**

Test these before considering the implementation complete.

| Input         | Expected output |
| ------------- | --------------- |
| `""`          | `""`            |
| `"a"`         | `"a"`           |
| `"aaaa"`      | `"a4"`          |
| `"abc"`       | `"abc"`         |
| `"aabb"`      | `"a2b2"`        |
| `"aaabbbaaa"` | `"a3b3a3"`      |
| `"a  a"`      | `"a 2"`         |

**Important limitation:** Your compression format is ambiguous if the input contains digits.

For example:

```plaintext
Input:  a11
Output: a12
```

It is impossible to know whether `a12` represents twelve `a` characters or the original characters `a11`.

For a general-purpose encoder, use an unambiguous format such as `a:1;1:2` or a length-prefixed encoding.

# **Part 2: String Uncompression**

Now let's reverse the operation.

There are two different types of examples in your notes:

**Simple repetition:**

```plaintext
3(ab) → ababab
```

**Nested repetition:**

```plaintext
3(ab2(c)) → abccabccabcc
```

Nested expressions are more challenging because we need to remember previously encountered repetition counts and strings.

## **5. Solution 1 – Stack-based implementation**

Your first implementation uses one stack to store characters.

Let's understand the logic.

```javascript
function isNumeric(str) {
  return !isNaN(parseFloat(str)) && isFinite(Number(str));
}

function uncompress(str) {
  const stack = [];

  for (const char of str) {
    if (char !== ")") {
      stack.push(char);
    } else {
      let word = "";
      let count = "";

      while (stack.length && stack[stack.length - 1] !== "(") {
        word = stack.pop() + word;
      }

      stack.pop();

      while (stack.length && isNumeric(stack[stack.length - 1])) {
        count = stack.pop() + count;
      }

      stack.push(word.repeat(Number(count)));
    }
  }

  return stack.join("");
}
```

### **Dry run:&#x20;**`3(ab)`

| Input character | Stack                  |
| --------------- | ---------------------- |
| `3`             | `["3"]`                |
| `(`             | `["3", "("]`           |
| `a`             | `["3", "(", "a"]`      |
| `b`             | `["3", "(", "a", "b"]` |
| `)`             | `["ababab"]`           |

Output:

```plaintext
ababab
```

### **Limitations of this implementation**

- It uses a complicated numeric check.
- It assumes the input has valid parentheses.
- It doesn't support arbitrary literal digits safely.
- It can behave unexpectedly with missing repetition counts.
- It does not provide useful errors for malformed input.

It is useful for understanding the stack idea, but I would improve it for production or interview use.

## **6. Solution 2 – Regular expressions**

Your implementation:

```javascript
function uncompress(str) {
  const result = str.replace(
    /(\d+)\(([\D]*?)\)/gi,
    (_, multiplier, subString) =>
      subString.repeat(multiplier)
  );

  return result.includes("(") ? uncompress(result) : result;
}
```

The regular expression:

```javascript
/(\d+)\(([\D]*?)\)/gi
```

Breakdown:

| Pattern  | Meaning                                   |
| -------- | ----------------------------------------- |
| `\d+`    | One or more digits                        |
| `\(`     | Opening parenthesis                       |
| `[\D]*?` | Zero or more non-digit characters, lazily |
| `\)`     | Closing parenthesis                       |
| `g`      | Global matching                           |
| `i`      | Case-insensitive flag (unnecessary here)  |

### **Important problem with this regex**

It does not correctly support all nested expressions.

For example:

```plaintext
3(ab2(c))
```

It may match only the inner `2(c)` first, depending on the pattern, and repeated replacement can eventually handle some nested examples.

However, the `[\D]*?` pattern excludes digits inside the repeated substring. It therefore fails for valid expressions containing literal digits or nested repetition counts.

**Interview takeaway:** Regex replacement is convenient for simple formats, but nested expressions are better handled with a parser or stack.

## **7. Solution 3 – Two-stack implementation (recommended)**

This is a cleaner implementation for nested repetition.

We use:

- `countStack`: Stores repetition counts.
- `stringStack`: Stores strings before entering parentheses.
- `currentString`: Builds the current substring.
- `currentNumber`: Accumulates the repetition count.

### **Implementation**

```javascript
function uncompress(str) {
  const countStack = [];
  const stringStack = [];

  let currentString = "";
  let currentNumber = 0;

  for (const char of str) {
    if (/\d/.test(char)) {
      currentNumber =
        currentNumber * 10 + Number(char);

    } else if (char === "(") {
      countStack.push(currentNumber);
      stringStack.push(currentString);

      currentNumber = 0;
      currentString = "";

    } else if (char === ")") {
      const repeatCount = countStack.pop();
      const previousString = stringStack.pop();

      currentString =
        previousString +
        currentString.repeat(repeatCount);

    } else {
      currentString += char;
    }
  }

  return currentString;
}

console.log(uncompress("3(ab)"));
// ababab

console.log(uncompress("3(ab2(c))"));
// abccabccabcc
```

This implementation assumes valid input and uses digits only as repetition counts.

### **Dry run:&#x20;**`3(ab2(c))`

**Step-by-step stack execution**

1. **Read&#x20;**`3(`

   Store repetition count 3 and previous string "".
   - Count stack: `[3]`
   - String stack: `[""]`
   - Current string: `""`
2. **Read&#x20;**`ab`

   Build the current substring.

   \- Current string: `"ab"`
3. **Read&#x20;**`2(`

   Save the current substring and repetition count 2.
   - Count stack: `[3, 2]`
   - String stack: `["", "ab"]`
   - Current string: `""`
4. **Read&#x20;**`c`

   Build the inner substring.

   \- Current string: `"c"`
5. **Read inner&#x20;**`)`

   Repeat c twice and restore the previous string.
   - `"c".repeat(2)` = `"cc"`
   - Current string: `"abcc"`
6. **Read outer&#x20;**`)`

   Repeat the complete substring three times.
   - `"abcc".repeat(3)`
   -

   # **abccabccabcc**

### **Why do we need two stacks?**

Consider:

```plaintext
3(ab2(c))
```

When we encounter the inner opening parenthesis, we must remember:

- The outer repetition count: `3`.
- The outer substring already processed: `ab`.

The two stacks preserve this information until the inner expression is complete.

# **Part 3: Improve the uncompression implementation**

For a senior interview, you should consider input validation and resource limits.

The previous implementation assumes valid input. Let's create a stricter version.

### **Requirements**

- Repetition counts must precede opening parentheses.
- Parentheses must be balanced.
- Counts must be valid safe integers.
- Reject unmatched closing parentheses.
- Reject unmatched opening parentheses.
- Support nested expressions.
- Prevent excessively large output.

```javascript
function uncompress(str, maxOutputLength = 1_000_000) {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }

  const countStack = [];
  const stringStack = [];

  let currentString = "";
  let currentNumber = "";
  let hasCount = false;

  for (const char of str) {
    if (/\d/.test(char)) {
      currentNumber += char;
      hasCount = true;

    } else if (char === "(") {
      if (!hasCount) {
        throw new SyntaxError("Missing repetition count");
      }

      const count = Number(currentNumber);

      if (!Number.isSafeInteger(count)) {
        throw new RangeError("Invalid repetition count");
      }

      countStack.push(count);
      stringStack.push(currentString);

      currentString = "";
      currentNumber = "";
      hasCount = false;

    } else if (char === ")") {
      if (hasCount || countStack.length === 0) {
        throw new SyntaxError("Invalid expression");
      }

      const count = countStack.pop();
      const previousString = stringStack.pop();

      const totalLength =
        previousString.length + currentString.length * count;

      if (totalLength > maxOutputLength) {
        throw new RangeError("Expanded output is too large");
      }

      currentString =
        previousString + currentString.repeat(count);

    } else {
      if (hasCount) {
        throw new SyntaxError(
          "Repetition count must be followed by '('"
        );
      }

      currentString += char;

      if (currentString.length > maxOutputLength) {
        throw new RangeError("Expanded output is too large");
      }
    }
  }

  if (hasCount || countStack.length > 0) {
    throw new SyntaxError("Incomplete expression");
  }

  return currentString;
}

console.log(uncompress("3(ab2(c))"));
// abccabccabcc
```

This version still assumes that digits are reserved for repetition counts and cannot be used as ordinary literal characters.

# **Part 4: Time and space complexity**

Let:

- `n` = compressed input length.
- `m` = expanded output length.

| Algorithm                             | Time complexity                                                      | Extra space                                |
| ------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------ |
| Compression with loop                 | O(n)                                                                 | O(n)                                       |
| Compression with string concatenation | O(n) amortized in common engines, but not guaranteed by the language | O(n)                                       |
| Stack-based uncompression             | O(n + m)                                                             | O(n + m)                                   |
| Regex uncompression                   | Depends on matching and repeated expansion; can be expensive         | Depends on output and intermediate strings |

For uncompression, producing the expanded result necessarily takes at least O(m) time and space.

**Important:** Repetition can make output grow exponentially relative to the input length. For example, deeply nested repetition counts can create enormous output. Always consider a maximum output length.

# **Part 5: Real-world use cases**

| Use case              | Application                                         |
| --------------------- | --------------------------------------------------- |
| Run-length encoding   | Compressing repeated pixels in simple image formats |
| Log processing        | Identifying repeated consecutive events             |
| Text processing       | Compressing repeated characters                     |
| Parser implementation | Decoding nested expressions                         |
| Data serialization    | Representing repeated sequences compactly           |
| Algorithm interviews  | Testing stacks, loops, parsing and complexity       |

Note that run-length encoding is not suitable for every string. For example, `"abcdef"` becomes `"abcdef"` and gains no compression benefit.

# **Part 6: Senior JavaScript interview questions**

1. What is run-length encoding?
2. Why do we reset the counter when a character changes?
3. Why is the final group handled separately in the second compression implementation?
4. How would you compress a string containing Unicode characters such as emojis?
5. How would you handle digits in the original input without ambiguity?
6. Why is a stack useful for nested string expansion?
7. What is the difference between one-stack and two-stack approaches?
8. How would you validate balanced parentheses?
9. How would you prevent memory exhaustion during decompression?
10. Can regex reliably parse arbitrarily nested parentheses?
11. How would you implement decompression recursively instead of using stacks?
12. How would you support escape characters such as `\(` and `\)`?
13. How would you stream decompressed output instead of building the entire string in memory?
14. How would you test deeply nested expressions?
15. What happens when the repetition count is zero?

# **Part 7: Coding challenges**

Try these progressively harder exercises.

**String compression practice**

8/8 hints opened

**1. Compress \`aaabbbcccc\` into \`a3b3c4\`.**

Hide hint

Track the current character and its consecutive count.

**2. Modify compression to use \`a1b1c1\` instead of omitting count 1.**

Hide hint

Always append the count, including 1.

**3. Support emoji characters correctly during compression.**

Hide hint

Use \`for...of\` instead of indexing UTF-16 code units.

**4. Implement decompression using recursion instead of stacks.**

Hide hint

Create a recursive parser that processes until a matching closing parenthesis.

**5. Support repetition counts such as \`12(ab)\`.**

Hide hint

Accumulate each digit using currentNumber = currentNumber \* 10 + digit.

**6. Reject malformed input such as \`3(ab\` or \`3a)\`.**

Hide hint

Track parenthesis nesting and validate the final parser state.

**7. Add support for zero repetitions: \`0(ab)\`.**

Hide hint

String.prototype.repeat(0) returns an empty string.

**8. Prevent output expansion beyond a configurable limit.**

Hide hint

Calculate the expected output length before calling repeat().

## **Final interview takeaway**

Remember the distinction:

- **Compression:** Use a loop and counter to identify consecutive character groups.
- **Uncompression:** Use stacks to remember previous strings and repetition counts.
- **Nested expressions:** Use a stack or recursive parser.
- **Production-quality decoding:** Validate syntax and enforce output-size limits.

For a senior JavaScript interview, practise the two-stack uncompression implementation until you can explain the `3(ab2(c))` dry run without looking at the code.

# **Part 6: Senior-level interview questions – String Compression and Decompression**

Let's go through all 15 questions with practical JavaScript examples and interview-ready explanations.

## **1. What is run-length encoding (RLE)?**

Run-length encoding is a basic compression technique that replaces consecutive occurrences of the same character with the character and its repetition count.

**Example:**

```javascript
const input = "aaabbbcccc";
const output = "a3b3c4";
```

Another example:

```plaintext
"aaaaabbc" → "a5b2c"
"abcd"     → "abcd"
"xxxx"     → "x4"
```

**How it works:**

1. Read each character.
2. Count consecutive occurrences.
3. When the character changes, append the previous character and its count.
4. Process the final group.

**Real-world use cases:**

- Compressing repetitive pixel data.
- Simple image and bitmap compression.
- Encoding repetitive sequences in data.

RLE is not suitable for every type of data. For strings without repeated characters, it may not reduce the size.

## **2. Why do we reset the counter when a character changes?**

Because the counter represents the number of consecutive occurrences of the current character only.

Example: `"aaabb"`

| Character | Counter | Action                   |
| --------- | ------- | ------------------------ |
| a         | 1       | Continue                 |
| a         | 2       | Continue                 |
| a         | 3       | Continue                 |
| b         | 1       | Save `a3`, reset counter |
| b         | 2       | Continue                 |
| End       | 2       | Save `b2`                |

Implementation:

```javascript
function compress(str) {
  if (!str) return "";

  let result = "";
  let currentChar = str[0];
  let count = 1;

  for (let i = 1; i < str.length; i++) {
    if (str[i] === currentChar) {
      count++;
    } else {
      result += currentChar + (count > 1 ? count : "");

      currentChar = str[i];
      count = 1;
    }
  }

  result += currentChar + (count > 1 ? count : "");

  return result;
}

console.log(compress("aaabb")); // a3b2
```

**Interview point:** Resetting the counter prevents counts from different character groups from being mixed.

## **3. Why is the final group handled separately in the second compression implementation?**

The loop detects a character change by comparing the current character with the next character.

However, the last character has no next character.

For example:

```javascript
const str = "aaabb";
```

When the loop reaches the last `b`, there is no next character to trigger the character-change condition.

Therefore, we need to explicitly append the final group after the loop.

```javascript
result += currentChar + (count > 1 ? count : "");
```

An alternative is to use a sentinel iteration:

```javascript
function compress(str) {
  let result = "";
  let count = 1;

  for (let i = 0; i <= str.length; i++) {
    if (str[i] === str[i - 1]) {
      count++;
    } else {
      if (i > 0) {
        result += str[i - 1] + (count > 1 ? count : "");
      }

      count = 1;
    }
  }

  return result;
}
```

This approach uses `i <= str.length` to trigger processing of the final group.

## **4. How would you compress a string containing Unicode characters such as emojis?**

JavaScript strings use UTF-16 encoding.

An emoji such as `😀` is represented using two UTF-16 code units. Therefore, ordinary string indexing can split it into separate pieces.

Use `for...of`, which iterates over Unicode code points.

```javascript
function compressUnicode(str) {
  if (!str) return "";

  const chars = Array.from(str);

  let result = "";
  let currentChar = chars[0];
  let count = 1;

  for (let i = 1; i < chars.length; i++) {
    if (chars[i] === currentChar) {
      count++;
    } else {
      result += currentChar + (count > 1 ? count : "");
      currentChar = chars[i];
      count = 1;
    }
  }

  result += currentChar + (count > 1 ? count : "");

  return result;
}

console.log(compressUnicode("😀😀😀😁😁"));
// 😀3😁2
```

**Important distinction:**

- `str[i]`: UTF-16 code unit.
- `for...of`: Unicode code point.
- `Intl.Segmenter`: Can iterate over user-perceived characters (grapheme clusters).

For complex emoji containing skin-tone modifiers or joined emoji sequences, `Intl.Segmenter` is more appropriate.

## **5. How would you handle digits in the original input without ambiguity?**

A simple encoding such as:

```plaintext
a12
```

is ambiguous.

Does it mean:

- Character `a` repeated 12 times?
- Character `a` followed by the literal text `12`?

We need an unambiguous encoding format.

**Option 1: Use delimiters**

```plaintext
a{12}b{3}
```

**Option 2: Use length-prefixed encoding**

Store the length of each character/token and its repetition count in a structured format.

**Option 3: Escape special characters**

Define an escape character for digits, parentheses, and delimiters.

For production systems, I would choose a clearly defined grammar instead of relying on ambiguous string concatenation.

## **6. Why is a stack useful for nested string expansion?**

A stack follows the Last-In, First-Out (LIFO) principle.

Nested expressions require us to process the innermost expression first.

Example:

```plaintext
3(ab2(c))
```

Expected output:

```plaintext
abccabccabcc
```

When we encounter nested parentheses:

1. Store the previous string.
2. Store the repetition count.
3. Process the inner expression.
4. When `)` appears, expand the inner expression.
5. Combine it with the previous string.

A stack naturally handles this nested structure.

## **7. What is the difference between one-stack and two-stack approaches?**

| One-stack approach                             | Two-stack approach                             |
| ---------------------------------------------- | ---------------------------------------------- |
| Stores characters and markers together         | Uses separate stacks                           |
| Pops characters until `(`                      | Uses a string stack and count stack            |
| Extracts the repetition count while processing | Stores repetition counts when encountering `(` |
| Can be compact                                 | Easier to understand and maintain              |
| More complex parsing logic                     | Clear separation of responsibilities           |

**Two-stack implementation:**

```javascript
function uncompress(str) {
  const countStack = [];
  const stringStack = [];

  let currentString = "";
  let currentNumber = 0;

  for (const char of str) {
    if (/\d/.test(char)) {
      currentNumber = currentNumber * 10 + Number(char);
    } else if (char === "(") {
      countStack.push(currentNumber);
      stringStack.push(currentString);

      currentNumber = 0;
      currentString = "";
    } else if (char === ")") {
      const count = countStack.pop();
      const previousString = stringStack.pop();

      currentString = previousString + currentString.repeat(count);
    } else {
      currentString += char;
    }
  }

  return currentString;
}

console.log(uncompress("3(ab2(c))"));
// abccabccabcc
```

This implementation assumes valid input and reserves digits and parentheses for the encoding syntax.

## **8. How would you validate balanced parentheses?**

Use a counter or stack.

For this particular problem, a counter is sufficient if we only need to validate parentheses.

```javascript
function isBalanced(str) {
  let count = 0;

  for (const char of str) {
    if (char === "(") {
      count++;
    } else if (char === ")") {
      count--;

      if (count < 0) {
        return false;
      }
    }
  }

  return count === 0;
}

console.log(isBalanced("3(ab)"));   // true
console.log(isBalanced("3(ab"));    // false
console.log(isBalanced("3a)"));     // false
console.log(isBalanced("(a(b))"));  // true
```

**Why check&#x20;**`count < 0`**?**

It detects a closing parenthesis without a corresponding opening parenthesis.

**Complexity:**

- Time: O(n)
- Space: O(1)

For multiple bracket types, such as `{}`, `[]`, and `()`, use a stack.

## **9. How would you prevent memory exhaustion during decompression?**

Consider:

```plaintext
1000000000(ab)
```

This expression could generate billions of characters.

Calling `.repeat()` without checking the expected output size can cause excessive memory consumption or a `RangeError`.

We should introduce a configurable maximum output size.

```javascript
function expandString(str, maxLength = 1000000) {
  // Simplified example: validate and calculate before allocating.
  const count = 1000000000;
  const innerString = "ab";

  const expectedLength = count * innerString.length;

  if (expectedLength > maxLength) {
    throw new RangeError("Expanded output is too large");
  }

  return innerString.repeat(count);
}
```

For nested expressions, calculate the expected size at every closing parenthesis before expanding.

Other protections include:

- Maximum repetition count.
- Maximum nesting depth.
- Maximum input length.
- Maximum output length.
- Execution time limits.

**Senior interview point:** Never trust compressed input. A small input can generate an enormous output.

## **10. Can regex reliably parse arbitrarily nested parentheses?**

No, ordinary JavaScript regular expressions cannot reliably parse arbitrarily nested parentheses.

Consider:

```plaintext
3(ab2(c))
```

The parser must understand which opening parenthesis matches which closing parenthesis.

Regular expressions are useful for simple patterns, but arbitrary nesting requires recursive structure or stack-based parsing.

**Recommended approaches:**

- Stack-based parser.
- Recursive descent parser.
- Formal grammar parser.

Use regex for validating simple tokens, not as the entire nested-expression parser.

## **11. How would you implement decompression recursively instead of using stacks?**

We can implement a recursive parser that processes characters until it encounters the matching closing parenthesis.

```javascript
function uncompressRecursive(str) {
  let index = 0;

  function parse() {
    let result = "";

    while (index < str.length && str[index] !== ")") {
      let count = 0;

      while (/\d/.test(str[index] || "")) {
        count = count * 10 + Number(str[index]);
        index++;
      }

      if (str[index] === "(") {
        index++; // Skip opening parenthesis.

        const innerString = parse();

        if (str[index] !== ")") {
          throw new SyntaxError("Missing closing parenthesis");
        }

        index++; // Skip closing parenthesis.

        result += innerString.repeat(count);
      } else {
        if (count !== 0) {
          throw new SyntaxError("Expected opening parenthesis");
        }

        result += str[index];
        index++;
      }
    }

    return result;
  }

  const result = parse();

  if (index !== str.length) {
    throw new SyntaxError("Unexpected closing parenthesis");
  }

  return result;
}

console.log(uncompressRecursive("3(ab2(c))"));
// abccabccabcc
```

This example assumes digits are reserved for repetition counts and does not yet enforce an output-size limit.

**How recursion works:**

1. Read the repetition count.
2. Encounter `(`.
3. Recursively process the inner expression.
4. Return when `)` is encountered.
5. Repeat the inner result.
6. Continue processing the outer expression.

**Complexity:** Parsing requires O(n) work for the encoded input, plus work proportional to the expanded output size. Recursion also consumes call-stack space proportional to nesting depth.

## **12. How would you support escape characters such as&#x20;**`\(`**&#x20;and&#x20;**`\)`**?**

We need to distinguish between syntax characters and literal characters.

For example:

```plaintext
3(a\)b)
```

Here, `\)` represents a literal closing parenthesis, not the end of the group.

A parser should:

1. Check whether the current character is `\`.
2. If yes, treat the next character as literal.
3. Otherwise, process parentheses as syntax.
4. Reject a trailing escape character.

Example helper:

```javascript
function readEscapedCharacter(str, index) {
  if (str[index] === "\\") {
    if (index + 1 >= str.length) {
      throw new SyntaxError("Incomplete escape sequence");
    }

    return {
      value: str[index + 1],
      nextIndex: index + 2
    };
  }

  return {
    value: str[index],
    nextIndex: index + 1
  };
}
```

In a complete parser, this logic must be integrated before checking whether a character is `(` or `)`.

**Interview point:** Escape handling belongs in the tokenizer/parser, not in a post-processing replacement.

## **13. How would you stream decompressed output instead of building the entire string in memory?**

Instead of constructing one huge string, generate output in smaller chunks.

For example, use a generator:

```javascript
function* repeatChunks(value, count, chunkSize = 1000) {
  for (let i = 0; i < count; i += chunkSize) {
    const repetitions = Math.min(chunkSize, count - i);

    yield value.repeat(repetitions);
  }
}

for (const chunk of repeatChunks("ab", 10000)) {
  console.log(chunk);
}
```

For a complete decompression system, the parser can yield chunks as it processes the expression.

Benefits:

- Reduces peak memory usage.
- Supports large outputs.
- Allows consumers to process data incrementally.
- Can integrate with Node.js streams or Web Streams.

Important: Streaming does not eliminate the total output cost. The consumer must also process or store chunks incrementally.

## **14. How would you test deeply nested expressions?**

Use a combination of unit tests, edge cases, malformed inputs, and stress tests.

Example test cases:

| Input           | Expected behavior                          |
| --------------- | ------------------------------------------ |
| `3(a)`          | `aaa`                                      |
| `2(ab)`         | `abab`                                     |
| `3(ab2(c))`     | `abccabccabcc`                             |
| `0(ab)`         | Empty string                               |
| `12(a)`         | 12 repetitions                             |
| `3(ab`          | Syntax error                               |
| `3a)`           | Syntax error                               |
| `()`            | Syntax error if empty groups are forbidden |
| `1000000000(a)` | Reject if output limit is exceeded         |

**Stress testing:**

```javascript
const depth = 1000;

const input =
  "1(".repeat(depth) + "a" + ")".repeat(depth);
```

Test the following:

- Maximum nesting depth.
- Very large repetition counts.
- Missing closing parentheses.
- Extra closing parentheses.
- Empty groups.
- Zero repetitions.
- Unicode characters.
- Escaped parentheses.
- Maximum output length.

A recursive parser may hit the JavaScript call-stack limit with deeply nested input. A stack-based iterative parser is generally safer when nesting depth is uncontrolled.

## **15. What happens when the repetition count is zero?**

JavaScript's `String.prototype.repeat(0)` returns an empty string.

Example:

```javascript
console.log("abc".repeat(0));
// ""

console.log("abc".repeat(2));
// abcabc
```

Therefore:

```plaintext
0(ab)       → ""
2(ab)       → ababab
3(a2(b))    → abbabbabb
```

A zero count is valid if the encoding grammar permits it.

# **Part 7: Coding challenges – Solutions**

Here are the solutions to all eight exercises, progressing from basic compression to safer decompression.

## **Challenge 1. Compress&#x20;**`aaabbbcccc`**&#x20;into&#x20;**`a3b3c4`

```javascript
function compress(str) {
  if (!str) return "";

  let result = "";
  let count = 1;

  for (let i = 1; i <= str.length; i++) {
    if (str[i] === str[i - 1]) {
      count++;
    } else {
      result += str[i - 1] + count;
      count = 1;
    }
  }

  return result;
}

console.log(compress("aaabbbcccc"));
// a3b3c4
```

## **Challenge 2. Always include count 1**

Only change the output logic. Always append the count.

```javascript
function compress(str) {
  if (!str) return "";

  let result = "";
  let count = 1;

  for (let i = 1; i <= str.length; i++) {
    if (str[i] === str[i - 1]) {
      count++;
    } else {
      result += str[i - 1] + count;
      count = 1;
    }
  }

  return result;
}

console.log(compress("abc"));
// a1b1c1
```

## **Challenge 3. Support emoji characters**

Use `Array.from()` to iterate over Unicode code points.

```javascript
function compress(str) {
  const chars = Array.from(str);

  if (chars.length === 0) return "";

  let result = "";
  let count = 1;

  for (let i = 1; i <= chars.length; i++) {
    if (chars[i] === chars[i - 1]) {
      count++;
    } else {
      result += chars[i - 1] + count;
      count = 1;
    }
  }

  return result;
}

console.log(compress("😀😀😀😁😁"));
// 😀3😁2
```

## **Challenge 4. Implement recursive decompression**

```javascript
function uncompress(str) {
  let index = 0;

  function parse() {
    let result = "";

    while (index < str.length && str[index] !== ")") {
      let count = 0;

      while (/\d/.test(str[index] || "")) {
        count = count * 10 + Number(str[index]);
        index++;
      }

      if (str[index] === "(") {
        index++;

        const inner = parse();

        if (str[index] !== ")") {
          throw new Error("Missing closing parenthesis");
        }

        index++;

        result += inner.repeat(count);
      } else {
        if (count !== 0) {
          throw new Error("Invalid expression");
        }

        result += str[index];
        index++;
      }
    }

    return result;
  }

  const result = parse();

  if (index !== str.length) {
    throw new Error("Unexpected closing parenthesis");
  }

  return result;
}

console.log(uncompress("3(ab2(c))"));
// abccabccabcc
```

## **Challenge 5. Support multi-digit repetition counts**

Accumulate digits mathematically:

\\[ currentNumber = currentNumber \times 10 + digit \\]

```javascript
function uncompress(str) {
  const countStack = [];
  const stringStack = [];

  let currentString = "";
  let currentNumber = 0;

  for (const char of str) {
    if (/\d/.test(char)) {
      currentNumber = currentNumber * 10 + Number(char);
    } else if (char === "(") {
      countStack.push(currentNumber);
      stringStack.push(currentString);

      currentNumber = 0;
      currentString = "";
    } else if (char === ")") {
      const count = countStack.pop();
      const previous = stringStack.pop();

      currentString = previous + currentString.repeat(count);
    } else {
      currentString += char;
    }
  }

  return currentString;
}

console.log(uncompress("12(ab)"));
// abababababababababababab
```

## **Challenge 6. Reject malformed input**

A parser should reject:

- Missing closing parentheses.
- Unexpected closing parentheses.
- Missing repetition counts.
- Counts not followed by opening parentheses.

The recursive parser in Challenge 4 already checks some of these conditions. For production code, also validate the grammar strictly and distinguish literal digits from repetition counts.

## **Challenge 7. Support zero repetitions**

The two-stack implementation already supports zero:

```javascript
console.log(uncompress("0(ab)"));
// ""

console.log(uncompress("2(ab)"));
// abab
```

Because `"ab".repeat(0)` returns an empty string.

## **Challenge 8. Prevent output expansion beyond a configurable limit**

Here is an improved two-stack implementation with output-length protection and basic syntax validation.

```javascript
function uncompress(str, maxOutputLength = 1000000) {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }

  if (!Number.isSafeInteger(maxOutputLength) || maxOutputLength < 0) {
    throw new RangeError("Invalid output length limit");
  }

  const countStack = [];
  const stringStack = [];

  let currentString = "";
  let currentNumber = "";
  let hasCount = false;

  for (const char of str) {
    if (/\d/.test(char)) {
      currentNumber += char;
      hasCount = true;
    } else if (char === "(") {
      if (!hasCount) {
        throw new SyntaxError("Missing repetition count");
      }

      const count = Number(currentNumber);

      if (!Number.isSafeInteger(count)) {
        throw new RangeError("Invalid repetition count");
      }

      countStack.push(count);
      stringStack.push(currentString);

      currentString = "";
      currentNumber = "";
      hasCount = false;
    } else if (char === ")") {
      if (hasCount || countStack.length === 0) {
        throw new SyntaxError("Invalid expression");
      }

      const count = countStack.pop();
      const previousString = stringStack.pop();

      const remainingCapacity =
        maxOutputLength - previousString.length;

      if (currentString.length > 0 &&
          count > Math.floor(remainingCapacity / currentString.length)) {
        throw new RangeError("Expanded output is too large");
      }

      currentString =
        previousString + currentString.repeat(count);
    } else {
      if (hasCount) {
        throw new SyntaxError("Expected opening parenthesis");
      }

      currentString += char;

      if (currentString.length > maxOutputLength) {
        throw new RangeError("Expanded output is too large");
      }
    }
  }

  if (hasCount || countStack.length > 0) {
    throw new SyntaxError("Incomplete expression");
  }

  return currentString;
}

console.log(uncompress("3(ab2(c))"));
// abccabccabcc

console.log(uncompress("0(ab)"));
// ""

console.log(uncompress("12(ab)"));
// abababababababababababab
```

This implementation uses UTF-16 string length for its output limit. It also assumes digits and parentheses are reserved syntax characters, not literal content.

## **Important senior-level takeaways**

| Concept            | What to remember                    |
| ------------------ | ----------------------------------- |
| RLE                | Consecutive character counting      |
| Unicode            | Prefer `for...of` or `Array.from()` |
| Nested expressions | Stack or recursive parser           |
| Multiple digits    | Accumulate numeric digits           |
| Parentheses        | Validate nesting                    |
| Regex              | Not suitable for arbitrary nesting  |
| Escaping           | Handle before parsing syntax        |
| Memory protection  | Limit expanded output               |
| Streaming          | Generate output in chunks           |
| Zero repetition    | Produces an empty string            |

**Recommended interview explanation:** If asked to design a production-ready decompression utility, explain the input grammar, parsing strategy, malformed-input validation, escaping rules, maximum nesting depth, output-size limit, and streaming support. This demonstrates more than just the ability to write a working loop.

The next useful step would be a senior-level mock interview with 15 new real-world JavaScript scenarios based on compression, parsing, recursion, and memory management.
