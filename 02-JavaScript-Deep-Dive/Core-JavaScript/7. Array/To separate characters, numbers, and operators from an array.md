To separate characters, numbers, and operators from an array, you can use `Array.prototype.reduce()` or multiple `filter()` calls with regular expressions or type checks.

Here is an implementation using `reduce` to categorize them in a single pass:

```javascript
function separateTokens(arr) {
  return arr.reduce(
    (acc, item) => {
      // Standardize input as a string for regex matching
      const str = String(item).trim();

      if (typeof item === 'number' || (!isNaN(Number(str)) && str !== '')) {
        acc.numbers.push(typeof item === 'number' ? item : Number(item));
      } else if (/^[+\-*/%=><!&|^~]+$/.test(str)) {
        acc.operators.push(item);
      } else if (/^[a-zA-Z]$/.test(str)) {
        acc.characters.push(item);
      } else {
        acc.others.push(item);
      }

      return acc;
    },
    { characters: [], numbers: [], operators: [], others: [] }
  );
}

// Example usage:
const input = ['a', 12, '+', 'b', '45', '*', '-', 'Z', 9, '/', '=', 'word'];

const { characters, numbers, operators, others } = separateTokens(input);

console.log('Characters:', characters); // ['a', 'b', 'Z']
console.log('Numbers:', numbers);       // [12, 45, 9]
console.log('Operators:', operators);   // ['+', '*', '-', '/', '=']
console.log('Others:', others);         // ['word']

```

---

### Alternative: Direct Array Filtering

If the input array contains only single-character strings or distinct types:

```javascript
const input = ['a', 12, '+', 'b', 45, '*', '-', 'z'];

const isOperator = (ch) => '+-*/%=<>!&|^'.includes(ch);

const numbers = input.filter((item) => typeof item === 'number');
const operators = input.filter((item) => typeof item === 'string' && isOperator(item));
const characters = input.filter((item) => typeof item === 'string' && /^[a-zA-Z]$/.test(item));

```

The cleanest and most robust way to tokenize a raw string in modern JavaScript is using a regular expression with **named capture groups** combined with `String.prototype.matchAll()`.

This approach scans the string in order, handles multi-character operators (like `==`, `!=`, `&&`), multi-digit numbers (including decimals), valid JS identifiers (words/variable names), and skips arbitrary whitespace.

---

### Lexer Implementation with `matchAll`

```javascript
function tokenize(input) {
  // Order matters: match multi-character operators before single characters
  const tokenRegex = new RegExp(
    [
      // Identifiers: start with a letter/$, follow with letters/digits/$
      /(?<identifier>[a-zA-Z_$][a-zA-Z0-9_$]*)/.source,
      // Numbers: integer or floating-point
      /(?<number>\b\d+(\.\d+)?\b)/.source,
      // Operators: compound operators first, then single-character
      /(?<operator>===|!==|==|!=|<=|>=|&&|\|\||[+\-*/%><=!&|^~])/.source,
      // Delimiters / Punctuation
      /(?<punctuation>[(),;{}[\]])/.source,
      // Whitespace: caught so we can discard it
      /(?<whitespace>\s+)/.source,
      // Fallback: any unexpected characters
      /(?<unexpected>[^\s])/.source
    ].join('|'),
    'g'
  );

  const tokens = [];
  const categorized = {
    identifiers: [],
    numbers: [],
    operators: [],
    punctuation: [],
    others: []
  };

  for (const match of input.matchAll(tokenRegex)) {
    const { groups } = match;

    if (groups.whitespace) continue; // Skip whitespace

    if (groups.identifier) {
      tokens.push({ type: 'Identifier', value: groups.identifier });
      categorized.identifiers.push(groups.identifier);
    } else if (groups.number) {
      tokens.push({ type: 'Number', value: Number(groups.number) });
      categorized.numbers.push(Number(groups.number));
    } else if (groups.operator) {
      tokens.push({ type: 'Operator', value: groups.operator });
      categorized.operators.push(groups.operator);
    } else if (groups.punctuation) {
      tokens.push({ type: 'Punctuation', value: groups.punctuation });
      categorized.punctuation.push(groups.punctuation);
    } else if (groups.unexpected) {
      tokens.push({ type: 'Unknown', value: groups.unexpected });
      categorized.others.push(groups.unexpected);
    }
  }

  return { tokens, categorized };
}

// Example usage:
const code = `const total = (count * 105.5) + baseValue >= 500;`;
const { tokens, categorized } = tokenize(code);

console.log('Sequential Stream:', tokens.slice(0, 5));
// [
//   { type: 'Identifier', value: 'const' },
//   { type: 'Identifier', value: 'total' },
//   { type: 'Operator',   value: '=' },
//   { type: 'Punctuation', value: '(' },
//   { type: 'Identifier', value: 'count' }
// ]

console.log('Grouped Categories:', categorized);
// {
//   identifiers: ['const', 'total', 'count', 'baseValue'],
//   numbers: [105.5, 500],
//   operators: ['=', '*', '+', '>='],
//   punctuation: ['(', ')', ';'],
//   others: []
// }

```

---

### Why this pattern works well

* **Avoids greedy overlaps:** Putting compound operators (`>=`, `===`, `&&`) before single-character operators (`>`, `=`, `&`) prevents the regex engine from eagerly cutting `>=` into `>` followed by `=`.
* **Standard identifier rules:** `[a-zA-Z_$][a-zA-Z0-9_$]*` respects valid variable names, ensuring names like `item2` or `user_id` stay intact instead of splitting into `item` and `2`.
* **Preserves positions:** `match.index` is available on every match object if you need line and column tracking for syntax errors.

# **Separate Characters, Numbers, and Operators in JavaScript**

Your solution demonstrates two related problems:

1. **Array categorization:** Separate existing array elements into characters, numbers, operators, and other values.
2. **String tokenization (lexing):** Read a raw expression or source-code string and identify individual tokens in their original order.

Both approaches are useful, but they solve different problems.

There are a few important improvements to make, particularly in the `reduce()` implementation and the regular-expression lexer.

## **1. Review of your&#x20;**`reduce()`**&#x20;implementation**

Your approach is correct for the sample input, but consider these cases:

| Input      | Potential issue                                                 |
| ---------- | --------------------------------------------------------------- |
| `NaN`      | `typeof NaN === "number"`, so it is classified as a number      |
| `Infinity` | Also classified as a number                                     |
| `-12`      | A numeric value, but a string `"-12"` is treated as an operator |
| `"12abc"`  | Correctly classified as other                                   |
| `"hello"`  | Correctly classified as other                                   |
| `"+"`      | Correctly classified as an operator                             |
| `" "`      | Classified as other after trimming                              |

One important distinction: `Number()` accepts values such as `"0x10"` and `"Infinity"`. Whether those should count as numbers depends on your requirements.

## **2. Recommended implementation using&#x20;**`reduce()`

For a clear and predictable classification, define the accepted numeric format explicitly.

```javascript
function separateTokens(arr) {
    return arr.reduce((acc, item) => {
        const str = String(item).trim();

        // Finite numeric values and decimal numeric strings
        if (
            (typeof item === "number" && Number.isFinite(item)) ||
            (typeof item === "string" &&
             /^-?\d+(?:\.\d+)?$/.test(str))
        ) {
            acc.numbers.push(
                typeof item === "number" ? item : Number(str)
            );
        } 
        else if (
            typeof item === "string" &&
            /^[+\-*/%=><!&|^~]+$/.test(str)
        ) {
            acc.operators.push(item);
        } 
        else if (
            typeof item === "string" &&
            /^[a-zA-Z]$/.test(str)
        ) {
            acc.characters.push(item);
        } 
        else {
            acc.others.push(item);
        }

        return acc;

    }, {
        characters: [],
        numbers: [],
        operators: [],
        others: []
    });
}

const input = ['a', 12, '+', 'b', '45', '*', '-', 'Z', 9, '/', '=', 'word'];

console.log(separateTokens(input));
```

Output:

```javascript
{
    characters: ['a', 'b', 'Z'],
    numbers: [12, 45, 9],
    operators: ['+', '*', '-', '/', '='],
    others: ['word']
}
```

**Complexity:**

* Time: O(n × k), where n is the number of elements and k is the cost of checking each element. For bounded-size strings, this is effectively O(n).
* Space: O(n) for the resulting categories.

## **3. Alternative: Multiple&#x20;**`filter()`**&#x20;calls**

This is easier to read when the input is already an array of values.

```javascript
const input = ['a', 12, '+', 'b', 45, '*', '-', 'z', 'hello'];

const numbers = input.filter(
    item => typeof item === "number" && Number.isFinite(item)
);

const operators = input.filter(
    item => typeof item === "string" && /^[+\-*/%=><!&|^~]+$/.test(item)
);

const characters = input.filter(
    item => typeof item === "string" && /^[a-zA-Z]$/.test(item)
);

const others = input.filter(
    item =>
        !(
            (typeof item === "number" && Number.isFinite(item)) ||
            (typeof item === "string" &&
             (/^[+\-*/%=><!&|^~]+$/.test(item) ||
              /^[a-zA-Z]$/.test(item)))
        )
);
```

**Trade-off:**

* `reduce()` processes the array in one pass.
* Multiple `filter()` calls are often easier to understand.
* Multiple filters traverse the input multiple times, but can be perfectly reasonable for ordinary-sized arrays.

## **4. Review of your lexer implementation**

Your `matchAll()` approach is a good introduction to lexical analysis. It preserves token order and supports named capture groups.

However, the implementation recognizes only a subset of JavaScript syntax.

Some missing cases include:

| Input        | Current limitation                              |
| ------------ | ----------------------------------------------- |
| `0.5`        | Supported                                       |
| `.5`         | Not fully supported                             |
| `1e5`        | Exponent notation not supported                 |
| `userName`   | Supported                                       |
| `user_123`   | Supported                                       |
| `user.name`  | Splits into identifier, punctuation, identifier |
| `===`        | Supported                                       |
| `=>`         | Not supported as one operator                   |
| `??`         | Not supported as one operator                   |
| `**`         | Not supported as one operator                   |
| `"hello"`    | Quotes are treated as unexpected characters     |
| `// comment` | Comments are not recognized                     |

Also, your identifier pattern supports ASCII letters, not every valid Unicode identifier.

**Important:** A regular expression lexer is suitable for a controlled expression grammar. It should not be presented as a complete JavaScript parser.

## **5. Improved lexer using&#x20;**`matchAll()`

This version supports additional common operators, decimal numbers, exponent notation, identifiers, and punctuation.

```javascript
function tokenize(input) {
    if (typeof input !== "string") {
        throw new TypeError("Input must be a string.");
    }

    const regex = new RegExp([
        // Identifiers
        String.raw`(?<identifier>[a-zA-Z_$][a-zA-Z0-9_$]*)`,

        // Numbers: 12, 12.5, .5, 1e5, 1.5e-3
        String.raw`(?<number>(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)`,

        // Multi-character operators before single-character operators
        String.raw`(?<operator>===|!==|=>|==|!=|<=|>=|&&|\|\||\?\?|\*\*|\+\+|--|\+=|-=|\*=|/=|[+\-*/%><=!&|^~?:])`,

        // Punctuation
        String.raw`(?<punctuation>[()[\]{}.,;:])`,

        // Whitespace
        String.raw`(?<whitespace>\s+)`,

        // Unknown characters
        String.raw`(?<unexpected>.)`
    ].join("|"), "g");

    const tokens = [];

    for (const match of input.matchAll(regex)) {
        const groups = match.groups;

        if (groups.whitespace) continue;

        let type;
        let value = match[0];

        if (groups.identifier) {
            type = "Identifier";
        } else if (groups.number) {
            type = "Number";
            value = Number(value);
        } else if (groups.operator) {
            type = "Operator";
        } else if (groups.punctuation) {
            type = "Punctuation";
        } else {
            type = "Unknown";
        }

        tokens.push({
            type,
            value,
            position: match.index
        });
    }

    return tokens;
}

const code = "const total = (count * 105.5) + baseValue >= 500;";

console.log(tokenize(code));
```

Example output:

```javascript
[
    { type: "Identifier", value: "const", position: 0 },
    { type: "Identifier", value: "total", position: 6 },
    { type: "Operator", value: "=", position: 12 },
    { type: "Punctuation", value: "(", position: 14 },
    { type: "Identifier", value: "count", position: 15 },
    { type: "Operator", value: "*", position: 21 },
    { type: "Number", value: 105.5, position: 23 },
    { type: "Punctuation", value: ")", position: 28 },
    { type: "Operator", value: "+", position: 30 },
    { type: "Identifier", value: "baseValue", position: 32 },
    { type: "Operator", value: ">=", position: 42 },
    { type: "Number", value: 500, position: 45 },
    { type: "Punctuation", value: ";", position: 48 }
]
```

This is still a simplified lexer: it does not handle strings, comments, template literals, regular-expression literals, all JavaScript numeric formats, or the complete language grammar. A production JavaScript parser needs more comprehensive lexical and syntactic rules.

## **6. Other approaches to tokenization**

| Approach                 | Best suited for                | Limitation                              |
| ------------------------ | ------------------------------ | --------------------------------------- |
| `reduce()`               | Categorizing an existing array | Does not tokenize raw source            |
| `filter()`               | Simple array classification    | Multiple iterations                     |
| `matchAll()` + regex     | Small expression languages     | Complex language rules become difficult |
| Manual character scanner | Custom expression parsers      | More implementation work                |
| Lexer/parser library     | Production language tooling    | Additional dependency                   |

### **Manual scanner concept**

A manual scanner reads one character at a time:

1. Skip whitespace.
2. If the character is a letter, read the complete identifier.
3. If it is a digit, read the complete number.
4. If it is an operator, check whether the next character forms a compound operator.
5. If it is punctuation, emit a punctuation token.
6. Otherwise, report an unknown character.

This gives more control over token boundaries and error reporting.

## **7. Real-world applications**

* **Code editors:** Syntax highlighting for keywords, variables, numbers, and operators.
* **Calculators:** Converting mathematical expressions into tokens before evaluating them.
* **Search filters:** Processing expressions such as `age >= 18 AND status == active`.
* **SQL tools:** Identifying keywords, identifiers, operators, and literals.
* **Validation engines:** Breaking user-entered expressions into manageable tokens.

## **8. Senior JavaScript interview questions**

**Interview practice**

15/15 revealed

1.What is the difference between tokenization and parsing?

Tokenization converts input into tokens. Parsing analyzes the tokens and builds a structural representation, often an abstract syntax tree (AST).

2.Why is reduce useful for categorizing an array?

It accumulates results into one object and can classify all elements in a single traversal.

3.What is the difference between filter and reduce?

\`filter()\` selects elements into a new array. \`reduce()\` can produce any accumulated result, including an object containing multiple arrays.

4.Why should multi-character operators appear before single-character operators?

To ensure operators such as \`===\` and \`>=\` are recognized as complete tokens instead of being split into smaller operators.

5.What does matchAll() return?

An iterator containing match results, including capture groups and match positions.

6.What is a named capture group?

A regex group with a name, such as \`(?\<number>\d+)\`, accessible through \`match.groups.number\`.

7.Why do we need a fallback pattern in a lexer?

It ensures unexpected non-whitespace characters are not silently skipped, allowing the lexer to report them.

8.Why should token positions be preserved?

They help editors and compilers identify where an error occurred and highlight the relevant source text.

9.What is the difference between a lexer and a parser?

A lexer identifies tokens. A parser determines how those tokens fit together according to grammar rules.

10\. How would you support negative numbers?

The lexer can recognize a leading sign as part of a number under a carefully defined grammar, or more commonly tokenize \`-\` separately and let the parser interpret unary minus.

11\. How would you support string literals?

Add rules for quoted strings, including escape sequences, and detect unterminated strings.

12\. How would you support comments?

Add lexer rules for single-line and multi-line comments, handling them before treating \`/\` as an ordinary operator.

13\. What is the longest-match rule?

When multiple tokens could match at the same position, choose the longest valid token. This is important for compound operators.

14\. Can regex alone implement a complete JavaScript lexer?

A carefully designed regex-based lexer can handle many token rules, but a complete JavaScript implementation has complex context-sensitive cases. A dedicated lexer/parser implementation is more appropriate.

15\. How would you improve performance for a very large source file?

Use a single-pass scanner, minimize temporary allocations, preserve only necessary token data, and benchmark against representative source files.

Hide all answers

## **9. Interview-ready summary**

If asked to separate characters, numbers, and operators from an array:

* Use `reduce()` for a single-pass categorization.
* Use `filter()` when readability is more important than minimizing traversals.
* Use `typeof` and `Number.isFinite()` for numeric type checks.
* Use regular expressions for character and operator validation.

If asked to tokenize a raw expression:

* Use a lexer.
* Recognize identifiers, numbers, operators, and punctuation.
* Apply longest-match rules for compound operators.
* Preserve token positions for error reporting.
* Use a parser when you need to understand the expression's structure.

**Key distinction:** Array categorization classifies existing values; lexical analysis converts raw text into a meaningful sequence of tokens.
