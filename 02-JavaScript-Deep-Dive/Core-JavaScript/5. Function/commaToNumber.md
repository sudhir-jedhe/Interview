***commaToNumber.md***

To implement the `addComma()` function that adds commas as thousand separators for a number, you have various approaches. Let's go through a breakdown of the approaches you've provided and their implementation details.

### Explanation of Different Approaches

1. **Naive Approach with For Loop**:
   In this approach, the number is split into integer and fractional parts, and commas are inserted every three digits, starting from the right.

   **Key Points**:
   - Split the number into integer and fractional parts.
   - Loop through the integer part, adding commas after every three digits from the right.
   - Handle negative numbers by checking the sign.

   **Code**:

   ```javascript
   function addComma(num) {
     const sign = num < 0 ? -1 : 1;
     if (sign < 0) num *= -1;  // Remove the sign for now

     const str = num.toString();
     const [integer, fraction] = str.split(".");
     const arr = [];

     const digits = [...integer];
     for (let i = 0; i < digits.length; i++) {
       arr.push(digits[i]);
       const countOfRest = digits.length - (i + 1);
       if (countOfRest % 3 === 0 && countOfRest !== 0) {
         arr.push(",");
       }
     }

     const newInteger = (sign < 0 ? "-" : "") + arr.join("");
     if (fraction === undefined) return newInteger;
     return newInteger + "." + fraction;
   }
   ```

2. **Using Regular Expressions (Approach 1)**:
   This method uses regular expressions to insert commas in the integer part of the number. The idea is to repeatedly match groups of three digits and insert a comma between them.

   **Key Points**:
   - Use the regular expression `(\d+)(\d{3})` to add commas after every three digits from the right.
   - This approach is simple but might require multiple iterations until no more commas need to be inserted.

   **Code**:

   ```javascript
   function addComma(num) {
     const str = num.toString();
     let [integer, fraction] = str.split(".");
     while (true) {
       const next = integer.replace(/(\d+)(\d{3})/, "$1,$2");
       if (next === integer) {
         break;
       }
       integer = next;
     }

     if (fraction === undefined) return integer;
     return integer + "." + fraction;
   }
   ```

3. **Using Regular Expressions (Approach 2)**:
   This approach uses a more concise and efficient regular expression `(\d)(?=(\d{3})+$)` to directly insert commas in the right places.

   **Key Points**:
   - The regex `(\d)(?=(\d{3})+$)` inserts commas after every group of three digits.
   - It uses a lookahead (`(?=...)`) to match positions where a comma should be inserted.

   **Code**:

   ```javascript
   function addComma(num) {
     const str = num.toString();
     let [integer, fraction] = str.split(".");
     integer = integer.replace(/(\d)(?=(\d{3})+$)/g, "$1,");
     if (fraction === undefined) return integer;
     return integer + "." + fraction;
   }
   ```

4. **Using `toLocaleString()`**:
   This is a simple and elegant solution, as JavaScript's built-in `toLocaleString()` method automatically formats the number with commas.

   **Key Points**:
   - This method handles both positive and negative numbers, along with fractional parts.
   - It is the most efficient solution because it's built into the language.

   **Code**:

   ```javascript
   function addComma(num) {
     const str = String(num);
     const [integer, fraction] = str.split(".");
     const fractionPart = fraction ? `.${fraction}` : "";
     return Number(integer).toLocaleString() + fractionPart;
   }
   ```

5. **Using For Loop with Slice**:
   In this approach, we manually slice the integer part of the number and insert commas every three digits.

   **Key Points**:
   - This method uses a `for` loop to slice the integer part into segments of three digits and inserts commas.
   - It's a more manual approach than the others, but still functional.

   **Code**:

   ```javascript
   function addComma(num) {
     let [integer, fraction] = String(num).split(".");
     const fractionPart = fraction ? `.${fraction}` : "";
     for (let i = integer.length - 3; i > 0; i -= 3) {
       integer = integer.slice(0, i) + "," + integer.slice(i);
     }
     return `${integer}${fractionPart}`;
   }
   ```

### Best Approach

The most concise, efficient, and reliable solution is the **`toLocaleString()`** method. It handles edge cases, like negative numbers, decimals, and different locales, without requiring complex logic.

```javascript
function addComma(num) {
  const str = String(num);
  const [integer, fraction] = str.split(".");
  const fractionPart = fraction ? `.${fraction}` : "";
  return Number(integer).toLocaleString() + fractionPart;
}
```

### Example Test Cases

```javascript
console.log(addComma(1));              // '1'
console.log(addComma(1000));           // '1,000'
console.log(addComma(-12345678));      // '-12,345,678'
console.log(addComma(12345678.12345)); // '12,345,678.12345'
```

### Conclusion

- **`toLocaleString()`** is the most straightforward and efficient method for adding commas as thousand separators.
- The regular expression approaches work well for cases where you want to manipulate the number manually or when performance is a concern.
- If you need more control over formatting (e.g., for different locales), using `toLocaleString()` is the best option.

*******************

# `commaToNumber.md`**&#x20;– Adding Thousand Separators in JavaScript**

Your notes cover five approaches to formatting numbers with commas. The main concept is to insert a separator after every three digits, starting from the right side of the integer portion.

However, there are some important edge cases and technical corrections worth understanding for a senior JavaScript interview.

## **1. Understand the expected output**

| Input            | Expected output      |
| ---------------- | -------------------- |
| `1`              | `"1"`                |
| `1000`           | `"1,000"`            |
| `1234567`        | `"1,234,567"`        |
| `-12345678`      | `"-12,345,678"`      |
| `12345678.12345` | `"12,345,678.12345"` |
| `0`              | `"0"`                |
| `-1000.50`       | `"-1,000.50"`        |

The important requirements are:

1. Preserve the negative sign.
2. Insert commas only in the integer portion.
3. Preserve the fractional portion.
4. Avoid unnecessary conversion or precision loss.
5. Handle invalid input appropriately.

## **2. Explanation of the five approaches**

### **Approach 1: Using a for loop**

```javascript
function addComma(num) {
  const sign = num < 0 ? "-" : "";
  num = Math.abs(num);

  const str = String(num);
  const [integer, fraction] = str.split(".");

  const result = [];

  for (let i = 0; i < integer.length; i++) {
    result.push(integer[i]);

    const remaining = integer.length - i - 1;

    if (remaining > 0 && remaining % 3 === 0) {
      result.push(",");
    }
  }

  return sign + result.join("") +
    (fraction !== undefined ? "." + fraction : "");
}

console.log(addComma(12345678));
// 12,345,678
```

**How does it work?**

Consider:

```plaintext
12345678
```

We iterate from left to right.

| Current digit | Remaining digits | Add comma? |
| ------------- | ---------------- | ---------- |
| 1             | 7                | No         |
| 2             | 6                | Yes        |
| 3             | 5                | No         |
| 4             | 4                | No         |
| 5             | 3                | Yes        |
| 6             | 2                | No         |
| 7             | 1                | No         |
| 8             | 0                | No         |

Result:

```plaintext
12,345,678
```

**Important:** The original approach mutates the numeric input with `num *= -1`. This is unnecessary. Using a separate sign variable and `Math.abs()` makes the implementation clearer.

Also, this approach assumes the input is an ordinary decimal number represented without exponent notation.

### **Approach 2: Using regular expressions with a while loop**

```javascript
function addComma(num) {
  let [integer, fraction] = String(num).split(".");

  while (true) {
    const next = integer.replace(/(\d+)(\d{3})/, "$1,$2");

    if (next === integer) break;

    integer = next;
  }

  return integer +
    (fraction !== undefined ? "." + fraction : "");
}

console.log(addComma(12345678));
// 12,345,678
```

**Understand the regex:**

```javascript
/(\d+)(\d{3})/
```

- `\d+` matches one or more digits.
- `\d{3}` matches exactly three digits.
- `$1` represents the first captured group.
- `$2` represents the second captured group.

Example:

```plaintext
12345678
```

First replacement:

```plaintext
12345,678
```

Second replacement:

```plaintext
12,345,678
```

The loop continues until no replacement is possible.

**Limitation:** This implementation does not correctly handle negative numbers because the minus sign is not part of the digit groups.

### **Approach 3: Using a lookahead regular expression**

This is a cleaner regex-based implementation.

```javascript
function addComma(num) {
  let [integer, fraction] = String(num).split(".");

  integer = integer.replace(
    /(\d)(?=(\d{3})+$)/g,
    "$1,"
  );

  return integer +
    (fraction !== undefined ? "." + fraction : "");
}

console.log(addComma(12345678));
// 12,345,678
```

**Understand the regex:**

```javascript
/(\d)(?=(\d{3})+$)/g
```

Breakdown:

| Expression | Meaning                 |
| ---------- | ----------------------- |
| `\d`       | Matches a digit         |
| `(...)`    | Capturing group         |
| `(?=...)`  | Positive lookahead      |
| `\d{3}`    | Exactly three digits    |
| `+`        | One or more repetitions |
| `$`        | End of string           |
| `g`        | Global matching         |

The regex identifies a digit followed by a remaining number of digits divisible into groups of three.

For example:

```plaintext
12345678
```

The digit `2` is followed by `345678`, so a comma is inserted after `2`.

The digit `5` is followed by `678`, so another comma is inserted after `5`.

Result:

```plaintext
12,345,678
```

**Interview point:** A lookahead checks what follows a position without consuming those following characters.

### **Approach 4: Using&#x20;**`toLocaleString()`

This is generally the best option when formatting actual numeric values.

```javascript
function addComma(num) {
  return num.toLocaleString("en-US");
}

console.log(addComma(12345678));
// "12,345,678"

console.log(addComma(-12345678));
// "-12,345,678"
```

For decimal precision:

```javascript
function addComma(num) {
  return num.toLocaleString("en-US", {
    useGrouping: true,
    maximumFractionDigits: 20
  });
}
```

However, there is an important difference:

`toLocaleString()` formats a JavaScript number, not an arbitrary numeric string. It may round fractional digits according to the selected options, and JavaScript numbers have limited precision.

For example, if you need to preserve the exact decimal digits of a financial amount, converting it to `Number` may lose information.

Also, the Indian numbering system uses different grouping:

```javascript
console.log((12345678).toLocaleString("en-IN"));
// 1,23,45,678
```

### **Approach 5: Using a for loop with&#x20;**`slice()`

```javascript
function addComma(num) {
  let [integer, fraction] = String(num).split(".");

  for (let i = integer.length - 3; i > 0; i -= 3) {
    integer =
      integer.slice(0, i) +
      "," +
      integer.slice(i);
  }

  return integer +
    (fraction !== undefined ? "." + fraction : "");
}

console.log(addComma(12345678));
// 12,345,678
```

**How does it work?**

Initially:

```plaintext
12345678
```

First iteration:

```javascript
i = 8 - 3; // 5
```

Insert comma at index 5:

```plaintext
12345,678
```

Second iteration:

```javascript
i = 5 - 3; // 2
```

Insert comma at index 2:

```plaintext
12,345,678
```

This implementation has a problem with negative numbers because the minus sign is counted as a character.

## **3. Important corrections to your original notes**

| Approach           | Problem                                                                                   |
| ------------------ | ----------------------------------------------------------------------------------------- |
| For loop           | Original implementation modifies the input variable and assumes ordinary decimal notation |
| Regex with while   | Does not handle negative signs                                                            |
| Lookahead regex    | Does not handle negative signs                                                            |
| `toLocaleString()` | Can round decimals and cannot preserve arbitrary decimal-string precision                 |
| Slice approach     | Negative sign affects indexes                                                             |

Another important issue: JavaScript numbers can use scientific notation.

```javascript
console.log(String(1e+21));
// "1e+21"
```

Your manual regex and slicing implementations are designed for ordinary decimal notation, not exponent notation.

## **4. Recommended implementations**

There are two different requirements worth distinguishing.

### **Option A: Format a numeric value**

Use this when you are formatting a JavaScript number and locale-specific grouping is acceptable.

```javascript
function addComma(num) {
  if (!Number.isFinite(num)) {
    throw new TypeError("Input must be a finite number");
  }

  return num.toLocaleString("en-US");
}

console.log(addComma(12345678));
// "12,345,678"

console.log(addComma(-12345678));
// "-12,345,678"

console.log(addComma(12345678.123));
// "12,345,678.123"
```

### **Option B: Preserve the exact digits of a numeric string**

Use this when formatting financial amounts or values that must retain their original decimal digits.

```javascript
function addComma(value) {
  const str = String(value).trim();

  if (!/^[+-]?\d+(?:\.\d+)?$/.test(str)) {
    throw new TypeError("Invalid numeric string");
  }

  const sign = str.startsWith("-") ? "-" : "";
  const unsigned = str.replace(/^[+-]/, "");

  const [integer, fraction] = unsigned.split(".");

  const formattedInteger = integer.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ","
  );

  return sign + formattedInteger +
    (fraction !== undefined ? "." + fraction : "");
}

console.log(addComma("12345678.123456789"));
// "12,345,678.123456789"

console.log(addComma("-12345678.50"));
// "-12,345,678.50"
```

This implementation also preserves trailing zeros.

## **5. Senior JavaScript interview questions**

1. What is the difference between `toLocaleString()` and `toString()`?
2. How does positive lookahead work in regular expressions?
3. What is the difference between `\d`, `\d+`, and `\d{3}`?
4. What is the difference between `$1` and `$&` in regex replacement?
5. Why should we avoid converting financial values into JavaScript `Number` when exact decimal precision matters?
6. How would you support Indian comma formatting (`1,23,45,678`)?
7. How would you handle negative values using regex without splitting the sign separately?
8. How would you format a number without using regex or `toLocaleString()`?
9. What happens when you pass `NaN`, `Infinity`, or `-Infinity` to `toLocaleString()`?
10. How would you support currency formatting for INR, USD, and EUR?

## **6. Practice coding challenges**

**Coding practice**

6/6 hints opened

**1. Format a number using Indian numbering: 12345678 → 1,23,45,678.**

Hide hint

Use the en-IN locale or implement grouping with a first group of three digits and subsequent groups of two.

**2. Add commas without using regex or toLocaleString().**

Hide hint

Use a loop and process the integer digits from right to left.

**3. Preserve trailing decimal zeros: 123456.5000 → 123,456.5000.**

Hide hint

Accept a string rather than converting it to Number.

**4. Support negative values and an explicit plus sign.**

Hide hint

Separate the sign before formatting the integer portion.

**5. Format a numeric string containing 30 integer digits without losing precision.**

Hide hint

Keep the value as a string throughout the operation.

**6. Implement addComma(value, locale) for both en-US and en-IN.**

Hide hint

Use Intl.NumberFormat for numeric values, or define locale-specific grouping rules for exact strings.

**My recommendation:** Understand the regex lookahead approach for interviews, but use `Intl.NumberFormat` / `toLocaleString()` for normal numeric formatting. When exact decimal digits matter, keep the input as a string and format it without converting it to `Number`.

# **JavaScript – Comma Formatting Interview Questions and Coding Solutions**

Let's cover all 10 interview questions with examples, followed by solutions to the six coding challenges.

# **Part 1: JavaScript interview questions**

## **1. What is the difference between&#x20;**`toLocaleString()`**&#x20;and&#x20;**`toString()`**?**

Both methods convert a value into a string, but they serve different purposes.

### `toString()`

Converts a value into its standard string representation.

```javascript
const number = 1234567.89;

console.log(number.toString());
// "1234567.89"
```

It does not automatically add locale-specific separators.

### `toLocaleString()`

Converts a value into a string according to a specified locale.

```javascript
const number = 1234567.89;

console.log(number.toLocaleString("en-US"));
// "1,234,567.89"

console.log(number.toLocaleString("en-IN"));
// "12,34,567.89"

console.log(number.toLocaleString("de-DE"));
// "1.234.567,89"
```

### **Comparison**

| Feature             | `toString()`               | `toLocaleString()`      |
| ------------------- | -------------------------- | ----------------------- |
| Purpose             | Standard string conversion | Locale-aware formatting |
| Thousand separators | No                         | Yes, when applicable    |
| Decimal separator   | `.` for Number             | Locale-dependent        |
| Currency formatting | No                         | Yes, with options       |
| Locale support      | No                         | Yes                     |
| Custom formatting   | Limited                    | Extensive               |

**Real-world use case:**

For displaying financial information in an application:

```javascript
const amount = 1234567.89;

const formatted = amount.toLocaleString("en-IN", {
  style: "currency",
  currency: "INR"
});

console.log(formatted);
// ₹12,34,567.89
```

**Senior interview point:** `toLocaleString()` is intended for presentation, not for converting formatted strings back into numbers.

## **2. How does positive lookahead work in regular expressions?**

Positive lookahead checks whether a particular pattern exists after the current matching position without consuming those characters.

Syntax:

```javascript
(?=pattern)
```

Example:

```javascript
const regex = /a(?=b)/;

console.log("abc".match(regex));
// ["a"]
```

Explanation:

- `a` matches the character `a`.
- `(?=b)` checks whether `b` immediately follows.
- The `b` is checked but is not included in the match.

Another example:

```javascript
const regex = /\d(?=\d{3}$)/;

console.log("123456".match(regex));
// ["3"]
```

The digit `3` is matched because exactly three digits follow it before the end of the string.

### **Application in comma formatting**

```javascript
const number = "12345678";

const result = number.replace(
  /(\d)(?=(\d{3})+$)/g,
  "$1,"
);

console.log(result);
// "12,345,678"
```

The regex checks for a digit followed by one or more complete groups of three digits.

For example:

```plaintext
12 345 678
   ↑   ↑
 comma positions
```

**Interview takeaway:** Lookaheads are zero-width assertions. They validate a condition without consuming the characters that satisfy that condition.

## **3. What is the difference between&#x20;**`\d`**,&#x20;**`\d+`**, and&#x20;**`\d{3}`**?**

All three expressions match digits, but they differ in how many digits they match.

| Regex     | Meaning                     | Example        |
| --------- | --------------------------- | -------------- |
| `\d`      | Exactly one digit           | `5`            |
| `\d+`     | One or more digits          | `12345`        |
| `\d{3}`   | Exactly three digits        | `123`          |
| `\d*`     | Zero or more digits         | `123` or empty |
| `\d{2,4}` | Between two and four digits | `123`          |

Example:

```javascript
const value = "12345";

console.log(value.match(/\d/));
// ["1"]

console.log(value.match(/\d+/));
// ["12345"]

console.log(value.match(/\d{3}/));
// ["123"]
```

### **Practical example**

Suppose you want to validate a three-digit PIN:

```javascript
const pinRegex = /^\d{3}$/;

console.log(pinRegex.test("123"));  // true
console.log(pinRegex.test("12"));   // false
console.log(pinRegex.test("1234")); // false
```

Remember:

- `^` means start of string.
- `$` means end of string.

Without these anchors, a three-digit pattern could match part of a longer string.

## **4. What is the difference between&#x20;**`$1`**&#x20;and&#x20;**`$&`**&#x20;in regex replacement?**

Both are replacement patterns used by JavaScript's `String.prototype.replace()`.

- `$1`: Inserts the text matched by the first capturing group.
- `$&`: Inserts the entire matched text.

Example:

```javascript
const value = "123456";

const result = value.replace(
  /(\d{3})(\d{3})/,
  "$1-$2"
);

console.log(result);
// "123-456"
```

Here:

- `$1` = `123`
- `$2` = `456`

Example using `$&`:

```javascript
const value = "123456";

const result = value.replace(
  /\d{3}/,
  "[$&]"
);

console.log(result);
// "[123]456"
```

The entire matched substring is wrapped in square brackets.

### **More replacement patterns**

| Pattern  | Meaning                  |
| -------- | ------------------------ |
| `$1`     | First capturing group    |
| `$2`     | Second capturing group   |
| `$&`     | Entire matched substring |
| `` $` `` | Text before the match    |
| `$'`     | Text after the match     |
| `$$`     | Literal dollar sign      |

**Interview example:**

```javascript
console.log(
  "John Smith".replace(/(\w+) (\w+)/, "$2, $1")
);

// Smith, John
```

This swaps the two captured names.

## **5. Why should we avoid converting financial values into JavaScript&#x20;**`Number`**&#x20;when exact decimal precision matters?**

JavaScript `Number` uses IEEE 754 double-precision floating-point representation.

Some decimal fractions cannot be represented exactly in binary floating-point.

Example:

```javascript
console.log(0.1 + 0.2);
// 0.30000000000000004
```

This can create problems in financial calculations.

### **Example: Financial calculation**

```javascript
const price = 0.1;
const tax = 0.2;

console.log(price + tax);
// 0.30000000000000004
```

The result is not exactly `0.30`.

### **Better approach 1: Store amounts in minor units**

For currencies with two decimal places, store amounts as integer cents or paise.

```javascript
const priceInPaise = 10;
const taxInPaise = 20;

const totalInPaise = priceInPaise + taxInPaise;

console.log(totalInPaise / 100);
// 0.3
```

The arithmetic uses exact integer values within the safe integer range.

### **Better approach 2: Use a decimal arithmetic library**

For more complex financial calculations, use a decimal library such as:

- `decimal.js`
- `big.js`
- `bignumber.js`

### **Better approach 3: Preserve values as strings**

When formatting an amount without doing arithmetic, preserve the original decimal representation.

```javascript
const amount = "123456.5000";

console.log(amount);
// "123456.5000"
```

**Senior interview takeaway:** Use integer minor units or decimal arithmetic for financial calculations. Use strings when exact textual representation must be preserved. Formatting should not silently change financial precision.

## **6. How would you support Indian comma formatting (**`1,23,45,678`**)?**

Indian numbering follows a different grouping convention.

- The last group contains three digits.
- Groups before it contain two digits each.

Examples:

```plaintext
1000       → 1,000
100000     → 1,00,000
1000000    → 10,00,000
12345678   → 1,23,45,678
```

### **Approach 1: Using&#x20;**`toLocaleString()`

```javascript
const number = 12345678;

console.log(number.toLocaleString("en-IN"));
// "1,23,45,678"
```

This is the easiest approach for numeric values.

### **Approach 2: Using regex**

```javascript
function indianFormat(value) {
  const str = String(value);

  return str.replace(
    /\B(?=(\d{2})+(\d{3})$)/g,
    ","
  );
}

console.log(indianFormat("12345678"));
// "1,23,45,678"
```

Let's understand the pattern:

```javascript
/\B(?=(\d{2})+(\d{3})$)/g
```

- `\B`: Matches a position that is not a word boundary.
- `(?=...)`: Positive lookahead.
- `(\d{2})+`: One or more groups of two digits.
- `(\d{3})`: Final group of three digits.
- `$`: End of string.
- `g`: Global matching.

For production use, validate the input and handle its sign and decimal portion separately, or use the locale formatter.

## **7. How would you handle negative values using regex without splitting the sign separately?**

You can include the optional negative sign in the regex itself.

For example:

```javascript
function addComma(value) {
  return String(value).replace(
    /^(-?\d+)(\.\d+)?$/,
    (_, integer, fraction = "") => {
      return integer.replace(
        /\B(?=(\d{3})+$)/g,
        ","
      ) + fraction;
    }
  );
}

console.log(addComma("-12345678.50"));
// "-12,345,678.50"

console.log(addComma("12345678.50"));
// "12,345,678.50"
```

Explanation:

```javascript
/^(-?\d+)(\.\d+)?$/
```

| Expression | Meaning                     |
| ---------- | --------------------------- |
| `^`        | Start of string             |
| `-?`       | Optional negative sign      |
| `\d+`      | One or more integer digits  |
| `(\.\d+)?` | Optional fractional portion |
| `$`        | End of string               |

The callback receives:

- `_`: Entire matched string.
- `integer`: Signed integer portion.
- `fraction`: Decimal portion, if present.

This approach preserves decimal digits and the negative sign.

For complete input validation, reject values that do not match rather than returning the original value unchanged.

## **8. How would you format a number without using regex or&#x20;**`toLocaleString()`**?**

Use a loop and process the digits from right to left.

```javascript
function addComma(value) {
  const str = String(value);

  const sign = str.startsWith("-") ? "-" : "";
  const unsigned = str.replace(/^[+-]/, "");

  const [integer, fraction] = unsigned.split(".");

  let result = "";
  let count = 0;

  for (let i = integer.length - 1; i >= 0; i--) {
    result = integer[i] + result;
    count++;

    if (count === 3 && i !== 0) {
      result = "," + result;
      count = 0;
    }
  }

  return sign + result +
    (fraction !== undefined ? "." + fraction : "");
}

console.log(addComma("12345678.50"));
// "12,345,678.50"
```

The implementation uses no regex for formatting and no locale formatter. The sign removal uses `startsWith()` and `slice`/string operations rather than a regular expression if you want to avoid regex entirely.

Here is the fully regex-free version:

```javascript
function addComma(value) {
  const str = String(value);

  let start = 0;
  let sign = "";

  if (str[0] === "-" || str[0] === "+") {
    sign = str[0];
    start = 1;
  }

  const decimalIndex = str.indexOf(".");
  const end = decimalIndex === -1 ? str.length : decimalIndex;

  const integer = str.slice(start, end);
  const fraction = decimalIndex === -1 ? "" : str.slice(decimalIndex);

  let result = "";
  let count = 0;

  for (let i = integer.length - 1; i >= 0; i--) {
    result = integer[i] + result;
    count++;

    if (count === 3 && i > 0) {
      result = "," + result;
      count = 0;
    }
  }

  return sign + result + fraction;
}

console.log(addComma("-12345678.5000"));
// "-12,345,678.5000"
```

This version also preserves trailing zeros and explicit plus signs.

## **9. What happens when you pass&#x20;**`NaN`**,&#x20;**`Infinity`**, or&#x20;**`-Infinity`**&#x20;to&#x20;**`toLocaleString()`**?**

These are special numeric values.

```javascript
console.log(NaN.toLocaleString("en-US"));
// "NaN"

console.log(Infinity.toLocaleString("en-US"));
// "∞"

console.log((-Infinity).toLocaleString("en-US"));
// "-∞"
```

`toLocaleString()` does not throw an error for these values.

For application-level numeric formatting, validate first:

```javascript
function formatNumber(value) {
  if (!Number.isFinite(value)) {
    return "Invalid number";
  }

  return value.toLocaleString("en-US");
}

console.log(formatNumber(1234567));
// "1,234,567"

console.log(formatNumber(NaN));
// "Invalid number"
```

**Interview point:** `Number.isFinite()` returns `false` for `NaN`, positive infinity, and negative infinity. Unlike the global `isFinite()`, it does not coerce strings.

## **10. How would you support currency formatting for INR, USD, and EUR?**

Use `Intl.NumberFormat()` with the currency style.

```javascript
const amount = 1234567.89;

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR"
});

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

const eur = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR"
});

console.log(inr.format(amount));
// ₹12,34,567.89

console.log(usd.format(amount));
// $1,234,567.89

console.log(eur.format(amount));
// 1.234.567,89 €
```

### **Reusable currency formatter**

```javascript
function formatCurrency(amount, locale, currency) {
  if (!Number.isFinite(amount)) {
    throw new TypeError("Amount must be a finite number");
  }

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency
  }).format(amount);
}

console.log(formatCurrency(150000, "en-IN", "INR"));
console.log(formatCurrency(150000, "en-US", "USD"));
console.log(formatCurrency(150000, "de-DE", "EUR"));
```

**Real-world use case:** An international banking application may display the same transaction differently depending on the user's selected locale and currency.

Remember that locale controls presentation conventions, while currency controls the monetary unit. They are related but not interchangeable.

# **Part 2: Coding practice – all six solutions**

## **Challenge 1. Indian numbering format**

Expected:

```plaintext
12345678 → 1,23,45,678
```

```javascript
function indianFormat(value) {
  const str = String(value);

  if (!/^[+-]?\d+(?:\.\d+)?$/.test(str)) {
    throw new TypeError("Invalid number");
  }

  const sign = str[0] === "-" || str[0] === "+" ? str[0] : "";
  const unsigned = sign ? str.slice(1) : str;

  const [integer, fraction] = unsigned.split(".");

  const lastThree = integer.slice(-3);
  const remaining = integer.slice(0, -3);

  const formattedRemaining = remaining.replace(
    /\B(?=(\d{2})+(?!\d))/g,
    ","
  );

  const formattedInteger = remaining
    ? formattedRemaining + "," + lastThree
    : lastThree;

  return sign + formattedInteger +
    (fraction !== undefined ? "." + fraction : "");
}

console.log(indianFormat("12345678.5000"));
// 1,23,45,678.5000
```

## **Challenge 2. Add commas without regex or&#x20;**`toLocaleString()`

```javascript
function addComma(value) {
  const str = String(value);

  let sign = "";
  let start = 0;

  if (str[0] === "-" || str[0] === "+") {
    sign = str[0];
    start = 1;
  }

  const decimalIndex = str.indexOf(".");
  const end = decimalIndex === -1 ? str.length : decimalIndex;

  const integer = str.slice(start, end);
  const fraction = decimalIndex === -1 ? "" : str.slice(decimalIndex);

  let result = "";
  let count = 0;

  for (let i = integer.length - 1; i >= 0; i--) {
    result = integer[i] + result;
    count++;

    if (count === 3 && i > 0) {
      result = "," + result;
      count = 0;
    }
  }

  return sign + result + fraction;
}

console.log(addComma("12345678"));
// "12,345,678"
```

Time complexity: O(n).

Space complexity: O(n) for the resulting string.

## **Challenge 3. Preserve trailing decimal zeros**

Expected:

```plaintext
123456.5000 → 123,456.5000
```

```javascript
function preserveDecimal(value) {
  if (!/^[+-]?\d+(?:\.\d+)?$/.test(value)) {
    throw new TypeError("Invalid numeric string");
  }

  const sign = value.startsWith("-") || value.startsWith("+")
    ? value[0]
    : "";

  const unsigned = sign ? value.slice(1) : value;

  const [integer, fraction] = unsigned.split(".");

  const formatted = integer.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ","
  );

  return sign + formatted +
    (fraction !== undefined ? "." + fraction : "");
}

console.log(preserveDecimal("123456.5000"));
// "123,456.5000"
```

Why use a string?

Because:

```javascript
console.log(Number("123456.5000"));
// 123456.5
```

The trailing zeros are lost during numeric conversion.

## **Challenge 4. Support negative values and explicit plus signs**

```javascript
function formatSignedNumber(value) {
  const str = String(value);

  if (!/^[+-]?\d+(?:\.\d+)?$/.test(str)) {
    throw new TypeError("Invalid numeric string");
  }

  const sign = str[0] === "-" || str[0] === "+" ? str[0] : "";
  const unsigned = sign ? str.slice(1) : str;

  const [integer, fraction] = unsigned.split(".");

  const formattedInteger = integer.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ","
  );

  return sign + formattedInteger +
    (fraction !== undefined ? "." + fraction : "");
}

console.log(formatSignedNumber("-12345678"));
// "-12,345,678"

console.log(formatSignedNumber("+12345678"));
// "+12,345,678"
```

## **Challenge 5. Format a 30-digit integer without losing precision**

```javascript
function formatLargeNumber(value) {
  const str = String(value);

  if (!/^[+-]?\d+$/.test(str)) {
    throw new TypeError("Invalid integer string");
  }

  const sign = str[0] === "-" || str[0] === "+" ? str[0] : "";
  const integer = sign ? str.slice(1) : str;

  return sign + integer.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ","
  );
}

const largeNumber = "123456789012345678901234567890";

console.log(formatLargeNumber(largeNumber));
// "123,456,789,012,345,678,901,234,567,890"
```

Why not use `Number`?

```javascript
const value = Number("123456789012345678901234567890");

console.log(value);
```

The value may lose precision because it exceeds `Number.MAX_SAFE_INTEGER`.

Keeping it as a string ensures exact digit preservation.

## **Challenge 6. Implement&#x20;**`addComma(value, locale)`**&#x20;for&#x20;**`en-US`**&#x20;and&#x20;**`en-IN`

For numeric values, use `Intl.NumberFormat()`:

```javascript
function addComma(value, locale = "en-US") {
  if (!Number.isFinite(value)) {
    throw new TypeError("Input must be a finite number");
  }

  const supportedLocales = ["en-US", "en-IN"];

  if (!supportedLocales.includes(locale)) {
    throw new Error("Unsupported locale");
  }

  return new Intl.NumberFormat(locale, {
    useGrouping: true,
    maximumFractionDigits: 20
  }).format(value);
}

console.log(addComma(12345678.5, "en-US"));
// "12,345,678.5"

console.log(addComma(12345678.5, "en-IN"));
// "1,23,45,678.5"
```

For arbitrary precision decimal strings, a string-based implementation is preferable because `Intl.NumberFormat()` normally formats numeric values rather than preserving arbitrary input digits.

# **Part 3: Quick revision sheet**

| Concept                  | Key point                                             |
| ------------------------ | ----------------------------------------------------- |
| `toString()`             | Standard string conversion                            |
| `toLocaleString()`       | Locale-specific formatting                            |
| `Intl.NumberFormat()`    | Flexible international number and currency formatting |
| Positive lookahead       | Checks upcoming characters without consuming them     |
| `\d`                     | One digit                                             |
| `\d+`                    | One or more digits                                    |
| `\d{3}`                  | Exactly three digits                                  |
| `$1`                     | First capturing group                                 |
| `$&`                     | Entire matched substring                              |
| `Number`                 | IEEE 754 floating-point                               |
| `BigInt`                 | Arbitrary-precision integer                           |
| `Number.isFinite()`      | Rejects NaN and infinities                            |
| `Number.isSafeInteger()` | Checks safe integer range                             |
| Indian grouping          | 3 digits at the right, then groups of 2               |

## **Part 4: Senior-level follow-up scenarios**

These are useful questions to practise after understanding the implementations:

1. A banking application receives `"12345678901234567890.5000"` from an API. How would you display it with commas without losing precision?
2. A user switches the application language from English to German. How would you update all number and currency formats without changing the underlying stored amounts?
3. Your React component formats a large amount on every render. How would you optimize it?
4. An API returns currency as `"INR"` and amount as a string. How would you design a reusable currency formatter?
5. Why should you never use formatted strings such as `"₹1,23,456.00"` directly in financial calculations?

**Most important interview distinction:** `Number` is for numerical computation, strings are useful for preserving exact decimal representation, and `Intl.NumberFormat` is for locale-aware presentation.

# **Senior JavaScript & React Interview – Financial Number Formatting Scenarios**

These five scenarios are especially relevant to banking, insurance, and financial applications. The key concepts are **precision, localization, React performance, reusable utilities, and separation of data from presentation**.

## **1. A banking application receives&#x20;**`"12345678901234567890.5000"`**&#x20;from an API. How would you display it with commas without losing precision?**

### **Problem**

JavaScript `Number` cannot safely represent this large integer.

```javascript
const amount = "12345678901234567890.5000";

console.log(Number(amount));
// Precision may be lost, and trailing zeros disappear.
```

We should keep the amount as a string and format the integer portion independently.

### **Solution**

```javascript
function formatAmount(amount, locale = "en-US") {
  const value = String(amount);

  if (!/^[+-]?\d+(?:\.\d+)?$/.test(value)) {
    throw new TypeError("Invalid amount");
  }

  const sign = value.startsWith("-") || value.startsWith("+")
    ? value[0]
    : "";

  const unsigned = sign ? value.slice(1) : value;

  const [integer, fraction] = unsigned.split(".");

  let formattedInteger;

  if (locale === "en-IN") {
    const lastThree = integer.slice(-3);
    const remaining = integer.slice(0, -3);

    formattedInteger = remaining
      ? remaining.replace(/\B(?=(\d{2})+(?!\d))/g, ",") +
        "," + lastThree
      : lastThree;
  } else {
    formattedInteger = integer.replace(
      /\B(?=(\d{3})+(?!\d))/g,
      ","
    );
  }

  return sign + formattedInteger +
    (fraction !== undefined ? "." + fraction : "");
}

const amount = "12345678901234567890.5000";

console.log(formatAmount(amount, "en-US"));
// 12,345,678,901,234,567,890.5000

console.log(formatAmount(amount, "en-IN"));
// 1,23,45,67,89,01,23,45,67,890.5000
```

### **Why does this work?**

1. The amount remains a string.
2. We separate the integer and fractional portions.
3. We insert commas into the integer portion.
4. We append the original fractional portion unchanged.

Key interview concept

Never convert a large financial amount into `Number` merely to add commas. Formatting should not change the underlying value.

## **2. A user switches the application language from English to German. How would you update all number and currency formats without changing the underlying stored amounts?**

### **Problem**

The same amount should be displayed differently depending on the user's locale.

For example, the numeric value `1234567.89`:

| Locale         | Display        |
| -------------- | -------------- |
| English US     | `1,234,567.89` |
| German         | `1.234.567,89` |
| Indian English | `12,34,567.89` |

The underlying amount must remain unchanged.

### **Solution: Use&#x20;**`Intl.NumberFormat`

```javascript
function formatCurrency(amount, locale, currency) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency
  }).format(amount);
}

const amount = 1234567.89;

console.log(formatCurrency(amount, "en-US", "USD"));
// $1,234,567.89

console.log(formatCurrency(amount, "de-DE", "EUR"));
// 1.234.567,89 €

console.log(formatCurrency(amount, "en-IN", "INR"));
// ₹12,34,567.89
```

### **React implementation**

Keep locale in React state or application-level settings.

```javascript
import { useState } from "react";

function CurrencyDisplay({ amount, currency }) {
  const [locale, setLocale] = useState("en-US");

  const formattedAmount = new Intl.NumberFormat(locale, {
    style: "currency",
    currency
  }).format(amount);

  return (
    <div>
      <select
        value={locale}
        onChange={(event) => setLocale(event.target.value)}
      >
        <option value="en-US">English (US)</option>
        <option value="de-DE">German</option>
        <option value="en-IN">English (India)</option>
      </select>

      <h2>{formattedAmount}</h2>
    </div>
  );
}
```

When the locale changes:

- React updates the locale state.
- The component renders again.
- `Intl.NumberFormat` applies the new formatting.
- The original amount remains unchanged.

**Senior-level architecture:** In a large application, store the selected locale in a shared internationalization context or an existing i18n solution. Avoid maintaining separate formatted versions of the same amount in application state.

**Important precision distinction:** This example uses a JavaScript number. For arbitrary-precision banking amounts stored as strings, use a decimal-aware formatter rather than converting them to `Number`.

## **3. Your React component formats a large amount on every render. How would you optimize it?**

### **Problem**

Consider:

```javascript
function AccountBalance({ amount, currency, locale }) {
  const formattedAmount = new Intl.NumberFormat(locale, {
    style: "currency",
    currency
  }).format(amount);

  return <h2>{formattedAmount}</h2>;
}
```

Every render creates a new `Intl.NumberFormat` instance and formats the amount again.

For frequently rendered components, we can optimize this.

### **Solution 1:&#x20;**`useMemo()`

```javascript
import { useMemo } from "react";

function AccountBalance({ amount, currency, locale }) {
  const formatter = useMemo(() => {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency
    });
  }, [locale, currency]);

  const formattedAmount = useMemo(() => {
    return formatter.format(amount);
  }, [formatter, amount]);

  return <h2>{formattedAmount}</h2>;
}
```

Now:

- Formatter is recreated only when locale or currency changes.
- Formatted amount is recalculated only when amount or formatter changes.

### **Solution 2: Extract a reusable formatter hook**

```javascript
import { useMemo } from "react";

function useCurrencyFormatter(locale, currency) {
  return useMemo(() => {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency
    });
  }, [locale, currency]);
}

function AccountBalance({ amount, currency, locale }) {
  const formatter = useCurrencyFormatter(locale, currency);

  return <h2>{formatter.format(amount)}</h2>;
}
```

### **Solution 3: Share formatter instances across components**

If many components use the same locale and currency, a shared formatter cache can avoid creating identical formatter instances.

```javascript
const formatterCache = new Map();

function getCurrencyFormatter(locale, currency) {
  const key = `${locale}:${currency}`;

  if (!formatterCache.has(key)) {
    formatterCache.set(
      key,
      new Intl.NumberFormat(locale, {
        style: "currency",
        currency
      })
    );
  }

  return formatterCache.get(key);
}
```

Usage:

```javascript
const formatter = getCurrencyFormatter("en-IN", "INR");

console.log(formatter.format(123456));
// ₹1,23,456.00
```

**Senior interview considerations:**

- `useMemo()` is a performance optimization, not a guarantee of permanent caching.
- Do not memoize trivial calculations without evidence that it helps.
- `React.memo()` can reduce unnecessary child renders when props remain unchanged.
- For thousands of rows, also consider virtualization.
- Formatting a large amount is different from calculating a large amount: memoization does not solve precision issues.

## **4. An API returns currency as&#x20;**`"INR"`**&#x20;and amount as a string. How would you design a reusable currency formatter?**

### **API response**

```json
{
  "amount": "123456.5000",
  "currency": "INR"
}
```

Requirements:

- Support multiple currencies.
- Support different locales.
- Preserve decimal digits.
- Reuse the same formatter throughout the application.

### **Recommended design**

Separate currency metadata, amount formatting, and display components.

For arbitrary-precision decimal strings, `Intl.NumberFormat` cannot directly format the original string without converting it to a number. We can use `formatToParts()` to obtain locale-specific symbols and grouping patterns, then insert the exact digits ourselves.

Here is a reusable implementation for standard decimal strings:

```javascript
function createCurrencyFormatter(locale, currency) {
  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 20
  });

  const parts = formatter.formatToParts(0);

  const group = parts.find(part => part.type === "group")?.value ?? ",";
  const decimal = parts.find(part => part.type === "decimal")?.value ?? ".";
  const currencyPart = parts.find(part => part.type === "currency")?.value ?? currency;

  const integerPart = parts.find(part => part.type === "integer")?.value ?? "0";

  const groupSizes = (() => {
    const sample = new Intl.NumberFormat(locale, {
      useGrouping: true,
      maximumFractionDigits: 0
    }).formatToParts(1234567890123);

    return sample
      .filter(part => part.type === "integer")
      .map(part => part.value.length);
  })();

  function groupInteger(integer) {
    const reversed = integer.split("").reverse();
    const groups = [];
    let position = 0;
    let groupIndex = 0;

    while (position < reversed.length) {
      const size = groupSizes[
        Math.min(groupIndex, groupSizes.length - 1)
      ] || 3;

      groups.push(
        reversed.slice(position, position + size).reverse().join("")
      );

      position += size;
      groupIndex++;
    }

    return groups.reverse().join(group);
  }

  return function format(amount) {
    const value = String(amount);

    if (!/^[+-]?\d+(?:\.\d+)?$/.test(value)) {
      throw new TypeError("Invalid amount");
    }

    const sign = value.startsWith("-") ? "-" : "";
    const unsigned = value.replace(/^[+-]/, "");
    const [integer, fraction] = unsigned.split(".");

    const formattedInteger = groupInteger(integer);

    const formattedNumber = sign + formattedInteger +
      (fraction !== undefined ? decimal + fraction : "");

    // Position currency and sign according to locale.
    // Use the locale's formatted zero as a placement template.
    const zeroParts = formatter.formatToParts(0);
    const numberPartIndex = zeroParts.findIndex(
      part => part.type === "integer"
    );

    const before = zeroParts
      .slice(0, numberPartIndex)
      .filter(part => part.type !== "integer")
      .map(part => part.value)
      .join("");

    const after = zeroParts
      .slice(numberPartIndex + 1)
      .filter(part => part.type !== "group" && part.type !== "decimal")
      .map(part => part.value)
      .join("");

    return before + formattedNumber + after;
  };
}

const formatINR = createCurrencyFormatter("en-IN", "INR");

console.log(formatINR("123456.5000"));
```

This illustrates the reusable formatter design, but production-grade international currency formatting needs additional care around locale-specific sign placement, bidirectional text, currency spacing, currency-specific fraction digits, and accounting notation. For a production banking application, I would prefer a well-tested decimal library plus a locale-aware formatting layer rather than maintaining this custom implementation.

### **React component**

```javascript
function TransactionAmount({ transaction, locale }) {
  const formatter = useMemo(
    () => createCurrencyFormatter(locale, transaction.currency),
    [locale, transaction.currency]
  );

  return (
    <span>
      {formatter(transaction.amount)}
    </span>
  );
}
```

Remember to import `useMemo` in the component file.

### **Suggested architecture**

**API response**

amount: string · currency: INR

**Currency formatting service**

Precision + locale + currency rules

**React components**

Account balance · Transactions · Statements

This ensures all financial screens follow consistent formatting rules.

## **5. Why should you never use formatted strings such as&#x20;**`"₹1,23,456.00"`**&#x20;directly in financial calculations?**

Because formatted currency strings are presentation values, not numerical values.

### **Problem 1: Arithmetic does not work directly**

```javascript
const amount1 = "₹1,23,456.00";
const amount2 = "₹5,000.00";

console.log(amount1 + amount2);
// "₹1,23,456.00₹5,000.00"
```

JavaScript performs string concatenation.

### **Problem 2: Parsing can produce incorrect results**

```javascript
console.log(parseFloat("₹1,23,456.00"));
// NaN
```

Removing currency symbols and separators manually can introduce bugs, especially with different locales.

### **Problem 3: Locale differences**

```plaintext
en-US: $1,234.56
de-DE: 1.234,56 €
en-IN: ₹1,234.56
```

A comma may represent a decimal separator in one locale and a grouping separator in another.

### **Problem 4: Precision errors**

Even after parsing a formatted value, converting it to JavaScript `Number` can introduce floating-point inaccuracies.

### **Correct architecture**

Keep the raw amount separate from its display representation.

```javascript
const transaction = {
  amount: "123456.00",
  currency: "INR"
};
```

For calculation, use an appropriate decimal representation or integer minor units.

For display:

```javascript
const formatted = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR"
}).format(123456);

console.log(formatted);
// ₹1,23,456.00
```

The raw transaction remains unchanged.

**Correct financial data flow**

Data layer

**Raw amount:** `"123456.00"`

**Currency:** `"INR"`

**Calculation**

Decimal arithmetic or integer minor units

**Presentation**

Locale-aware currency formatting

UI display

**₹1,23,456.00**

**Interview-ready answer:** I would never use formatted currency strings for calculations. I would maintain the original monetary value in a precise representation, perform calculations using decimal arithmetic or integer minor units, and format the result only at the presentation layer.

## **6. Quick senior interview revision**

| Scenario                     | Recommended solution                      |
| ---------------------------- | ----------------------------------------- |
| Very large financial amount  | Preserve as string or use decimal library |
| Different languages/locales  | `Intl.NumberFormat`                       |
| Repeated formatting in React | Memoize formatter instances               |
| Shared formatting across app | Centralized formatting service            |
| API returns currency code    | Reusable currency formatter               |
| Financial calculations       | Integer minor units or decimal arithmetic |
| Currency display             | `Intl.NumberFormat`                       |
| Avoid unnecessary renders    | `useMemo`, `React.memo` when justified    |

## **7. Test your understanding**

**Senior interview mini quiz**

5/5 answered

**1. An API returns a 25-digit decimal string. What is the safest way to add commas?**

Convert it to Number first

Keep it as a string and group the digits

Use parseFloat()

Use Math.round()

Incorrect

Answer: Keep it as a string and group the digits

Keeping it as a string avoids Number precision loss and preserves trailing decimal zeros.

**2. A user changes locale from en-US to de-DE. What should change?**

The stored amount

The currency code

The presentation format

The original transaction

Incorrect

Answer: The presentation format

Only presentation formatting should change. The underlying transaction stays the same.

**3. What is the best way to avoid repeatedly constructing Intl.NumberFormat in a React component?**

useRef for every amount

useMemo based on locale and currency

useEffect with no dependencies

Force a rerender

Incorrect

Answer: useMemo based on locale and currency

Memoize the formatter based on the options that determine its behavior.

**4. Why should formatted currency strings not be used in arithmetic?**

They are too long

They are presentation strings, not reliable numeric representations

They cannot be displayed

They are always inaccurate

Correct

Answer: They are presentation strings, not reliable numeric representations

Currency symbols and locale-specific separators make formatted strings unsuitable for direct calculations.

**5. Which is a good representation for exact monetary arithmetic?**

A formatted currency string

A floating-point Number for every case

Integer minor units or a decimal arithmetic type

A locale-specific string

Correct

Answer: Integer minor units or a decimal arithmetic type

Integer minor units or decimal libraries provide better control over financial precision.

# **2 / 5 correct**

Try again

**Final interview tip:** In a senior banking application interview, explain the distinction between *storage, calculation, and presentation*. That separation is more important than simply knowing how to insert commas.
