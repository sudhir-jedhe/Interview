***creditCardMask.md***

```js
function isNumeric(val) {
  return /^\d+$/.test(val);
}

function maskify(cardNumber) {
  if (typeof cardNumber !== "string" && typeof cardNumber !== "number") {
    return "";
  }

  cardNumber = cardNumber.toString();
  const n = cardNumber.length;

  if (n <= 6) {
    return cardNumber;
  }

  let maskedNumber = "";

  for (let i = 0; i < n; i++) {
    if (i > 0 && i < n - 4 && isNumeric(cardNumber[i])) {
      maskedNumber += "#";
    } else {
      maskedNumber += cardNumber[i];
    }
  }
  return maskedNumber;
}

/**************************** */

/**
 * Read FAQs section on the left for more information on how to use the editor
 **/
/**
 * Read FAQs section on the left for more information on how to use the editor
 **/
// DO NOT CHANGE FUNCTION NAME

function isDigit(char) {
  return /[0-9]/i.test(char);
}

function maskify(cardNumber) {
  // write your code below
  let type = typeof cardNumber;

  if (!cardNumber || (type !== "string" && type !== "number")) return "";
  cardNumber = cardNumber.toString();

  if (cardNumber.toString().length < 6) return cardNumber;

  let first = cardNumber.slice(0, 1);
  let masked = cardNumber.slice(1, cardNumber.length - 4).replace(/\d/g, "#");
  let end = cardNumber.slice(-4);

  return `${first}${masked}${end}`;
}

/********************************* */

/**
 * Read FAQs section on the left for more information on how to use the editor
 **/
/**
 * Read FAQs section on the left for more information on how to use the editor
 **/
// DO NOT CHANGE FUNCTION NAME

function maskify(cardNumber) {
  // write your code below
  if (cardNumber.length < 6) return cardNumber;
  const typeofCardNumber = typeof cardNumber;
  if (typeof cardNumber !== "string" || typeofCardNumber !== "number")
    return cardNumber;
  let maskedCardNumber = cardNumber;

  for (let i = 0; i < cardNumber.length; i++) {
    if (i === 0 || cardNumber.length - i - 1 <= 4) {
      maskedCardNumber[i] = "#";
    }
  }
  console.log(maskedCardNumber);
  return maskedCardNumber.toString();
}

/************************** */

/**
 * Read FAQs section on the left for more information on how to use the editor
 **/
/**
 * Read FAQs section on the left for more information on how to use the editor
 **/
// DO NOT CHANGE FUNCTION NAME

function maskify(cardNumber) {
  // write your code below
  if (typeof cardNumber !== "string" && typeof cardNumber !== "number") {
    return "";
  }
  let cardno = "";
  if (typeof cardNumber == "number") {
    cardno = String(cardNumber);
  } else {
    cardno = cardNumber;
  }

  if (cardno.length <= 6) {
    return cardno;
  } else {
    let masked = cardno[0];
    let lastnums = cardno.slice(cardno.length - 4, cardno.length);
    for (let i = 1; i < cardno.length - 4; i++) {
      if (isNaN(Number(cardno[i])) === false && cardno[i] !== " ") {
        masked += "#";
      } else {
        masked += cardno[i];
      }
    }
    masked += lastnums;
    return masked;
  }
}
```

It looks like you've shared multiple variations of the `maskify` function designed to mask a credit card number, replacing digits with `#` except for the first and last four digits. Let me explain and refine the solution, ensuring it works correctly in all cases.

### Key Observations

1. **Card Number Input:**
   - The function handles both string and numeric inputs.
   - If the input is not a valid card number (not a string or a number), it should return an empty string.
2. **Card Length Check:**

   - If the card number is shorter than or equal to 6 characters, it should return the number as is (since masking wouldn't make sense for small numbers).

3. **Masking Process:**
   - The first character should remain visible.
   - The last 4 digits should remain visible.
   - All digits in between should be replaced with `#`.

### Optimized Solution

I'll consolidate the best practices from your variations into a single solution.

```javascript
function maskify(cardNumber) {
  // Ensure the input is either a string or a number
  if (typeof cardNumber !== "string" && typeof cardNumber !== "number") {
    return "";
  }

  // Convert number to string if it's a number
  cardNumber = cardNumber.toString();

  // If the card number is 6 characters or fewer, return it as is
  if (cardNumber.length <= 6) {
    return cardNumber;
  }

  // Keep the first character, mask the middle digits, and keep the last 4 digits
  const first = cardNumber.slice(0, 1);
  const last = cardNumber.slice(-4);
  const masked = cardNumber.slice(1, cardNumber.length - 4).replace(/\d/g, "#");

  // Combine them and return the result
  return `${first}${masked}${last}`;
}
```

### Explanation

1. **Input Validation:**

   - We check if the `cardNumber` is either a `string` or `number`. If not, return an empty string.

2. **String Conversion:**

   - If the `cardNumber` is a number, we convert it to a string to make processing easier.

3. **Edge Case for Short Numbers:**

   - If the `cardNumber` has 6 or fewer characters, we return it directly, as masking doesn't make sense for such small inputs.

4. **Masking Logic:**
   - The first character is kept intact.
   - The middle part (from index 1 to `length - 4`) is masked using `#`.
   - The last 4 digits are kept as they are.
5. **Result Construction:**
   - We concatenate the first character, the masked middle section, and the last 4 digits to form the final masked card number.

### Example

#### Input

```javascript
console.log(maskify("1234567890123456"));
```

#### Output

```javascript
"1############3456";
```

#### Input (shorter than 6 digits)

```javascript
console.log(maskify("12345"));
```

#### Output

```javascript
"12345";
```

### Key Improvements

1. **Simplicity:** The solution is now easier to read and maintain, avoiding unnecessary conditions and redundant checks.
2. **Efficiency:** Instead of iterating through each character and manually modifying it, we efficiently extract the first character, mask the middle part, and extract the last 4 characters in one go.
3. **Handling Numbers:** The function gracefully handles numbers as input by converting them to strings.

*******************************

# **Credit Card Masking –&#x20;**`maskify()`**&#x20;Explained**

The goal of this problem is to hide sensitive digits in a credit card number while keeping the first character and last four characters visible.

Example:

```javascript
maskify("1234567890123456");
// "1###########3456"
```

Let's review your four implementations, identify their issues, and build a robust solution.

## **1. Understand the masking requirement**

For a card number:

```plaintext
1234567890123456
```

The expected result is:

```plaintext
1###########3456
```

Rules:

1. Keep the first character visible.
2. Keep the last four characters visible.
3. Replace digits between them with `#`.
4. Preserve non-digit characters if the requirement allows formatted card numbers.
5. Return short inputs unchanged.

**Important:** Your notes use two different short-input conditions: `length <= 6` and `length < 6`. Choose one based on the interview problem's specification. The examples below use `length <= 6`.

## **2. Review your implementations**

### **Implementation 1**

```javascript
function isNumeric(val) {
  return /^\d+$/.test(val);
}
```

Your first implementation checks each character before replacing it.

**What is good?**

- Supports strings and numbers.
- Preserves non-digit characters.
- Uses a straightforward loop.

**What can improve?**

- The condition `i > 0` is unnecessary because the first character is already excluded by the intended masking range.
- `isNumeric()` can be replaced with a direct digit check.
- The code can be simplified using `replace()`.

### **Implementation 2**

```javascript
function isDigit(char) {
  return /[0-9]/i.test(char);
}
```

**Problems:**

- `!cardNumber` rejects numeric `0` and an empty string together, without explicitly defining the desired behavior.
- `length < 6` differs from the other implementations.
- It replaces digits in the middle but keeps letters and spaces.
- The `isDigit()` function is defined but never used.

The core slicing logic is reasonable.

### **Implementation 3**

```javascript
function maskify(cardNumber) {
  if (cardNumber.length < 6) return cardNumber;

  const typeofCardNumber = typeof cardNumber;

  if (typeof cardNumber !== "string" || typeofCardNumber !== "number") {
    return cardNumber;
  }

  // ...
}
```

This implementation has several problems.

**Problem 1: Incorrect type condition**

```javascript
if (typeof cardNumber !== "string" || typeofCardNumber !== "number")
```

This condition is always true for ordinary string and number inputs.

Use `&&` when checking that a value is neither a string nor a number:

```javascript
if (
  typeof cardNumber !== "string" &&
  typeof cardNumber !== "number"
) {
  return "";
}
```

**Problem 2: Strings are immutable**

```javascript
maskedCardNumber[i] = "#";
```

You cannot change an individual character in a JavaScript string.

Instead, construct a new string using `slice()`, `replace()`, or an array.

**Problem 3: Incorrect masking positions**

Your condition:

```javascript
i === 0 || cardNumber.length - i - 1 <= 4
```

selects the first and last four characters, but then replaces them with `#`. This is the opposite of the requirement.

### **Implementation 4**

This implementation is close to the expected solution.

```javascript
for (let i = 1; i < cardno.length - 4; i++) {
  if (isNaN(Number(cardno[i])) === false && cardno[i] !== " ") {
    masked += "#";
  } else {
    masked += cardno[i];
  }
}
```

**What is good?**

- Keeps the first character.
- Keeps the last four characters.
- Preserves spaces and other non-digit characters.
- Builds a new string instead of mutating the original.

**What can improve?**

- `Number()` and `isNaN()` are unnecessary for checking a single digit.
- Use `/\d/` or `/[0-9]/`.
- Use `slice(-4)` for the last four characters.

## **3. Recommended implementation**

Recommended

```javascript
function maskify(cardNumber) {
  if (
    typeof cardNumber !== "string" &&
    typeof cardNumber !== "number"
  ) {
    return "";
  }

  const value = String(cardNumber);

  if (value.length <= 6) {
    return value;
  }

  const first = value.slice(0, 1);
  const middle = value.slice(1, -4);
  const last = value.slice(-4);

  return first + middle.replace(/\d/g, "#") + last;
}
```

### **Dry run**

Input:

```javascript
maskify("1234567890123456");
```

| Variable                     | Value                |
| ---------------------------- | -------------------- |
| `value`                      | `"1234567890123456"` |
| `first`                      | `"1"`                |
| `middle`                     | `"23456789012"`      |
| `last`                       | `"3456"`             |
| `middle.replace(/\d/g, "#")` | `"###########"`      |

Final result:

```plaintext
1###########3456
```

### **How does&#x20;**`slice()`**&#x20;work?**

```javascript
const value = "1234567890123456";

console.log(value.slice(0, 1));
// "1"

console.log(value.slice(1, -4));
// "23456789012"

console.log(value.slice(-4));
// "3456"
```

Negative indexes count from the end of the string.

### **How does&#x20;**`/\d/g`**&#x20;work?**

```javascript
"123abc456".replace(/\d/g, "#");
// "###abc###"
```

- `\d` matches a digit from 0 to 9.
- `g` means global, so all matching digits are replaced.
- Letters and spaces remain unchanged.

## **4. Test cases and expected outputs**

| Input                   | Expected output        |
| ----------------------- | ---------------------- |
| `"1234567890123456"`    | `"1###########3456"`   |
| `"12345"`               | `"12345"`              |
| `"123456"`              | `"123456"`             |
| `"1234567"`             | `"1##4567"`            |
| `"1234-5678-9012-3456"` | `"1##-####-####-3456"` |
| `"abc123456789"`        | `"a##c####6789"`       |
| `1234567890123456`      | `"1###########3456"`   |
| `null`                  | `""`                   |
| `undefined`             | `""`                   |

Note that the implementation masks only digits. It does not validate whether the input is actually a valid credit card number.

## **5. Important interview follow-up questions**

**Q1. Why convert the number into a string?**

Because numbers do not support string methods such as `slice()` and `replace()`. String conversion also makes character-level masking straightforward.

**Q2. Why should we avoid accepting a number for credit card input in a real application?**

JavaScript numbers use IEEE 754 floating-point representation. Large integers can lose precision, and leading zeros are lost.

For example:

```javascript
const card = 12345678901234567;

console.log(String(card));
// May not preserve the original digits exactly.
```

For real credit card data, accept a string.

**Q3. What is the time complexity?**

For an input of length \\(n\\):

- `slice()` operations: O(n) total.
- `replace()`: O(n).
- Final concatenation: O(n).

Overall time complexity: **O(n)**.

Space complexity: **O(n)** because new strings are created.

**Q4. How would you mask all but the last four digits?**

```javascript
function maskifyAllButLastFour(value) {
  if (typeof value !== "string") return "";

  return value.replace(/.(?=.{4})/g, "#");
}
```

Example:

```javascript
maskifyAllButLastFour("1234567890123456");
// "############3456"
```

This is a different requirement because it does not preserve the first character.

**Q5. Is masking the same as securing credit card information?**

No. Masking is only a display technique.

For a real payment application:

- Do not store raw card numbers unnecessarily.
- Use a PCI DSS-compliant payment provider and tokenization.
- Never log full card numbers.
- Do not rely on frontend masking as a security control.

## **6. Senior-level practice questions**

1. How would you mask a card number while preserving spaces and hyphens?
2. How would you support configurable masking characters, such as `*` or `X`?
3. How would you mask all but the last four digits?
4. How would you handle leading zeros in card numbers?
5. How would you prevent the original card number from appearing in browser logs?
6. How would you implement masking for an input field while the user is typing?
7. How would you handle cursor position when inserting masking characters?
8. How would you write unit tests for this function?

**Key interview takeaway:** The important JavaScript concepts here are string immutability, `slice()`, regular expressions, type checking, and input validation.

# **Credit Card Masking – 8 Senior JavaScript Interview Answers**

These questions go beyond a basic `maskify()` function. They test string manipulation, input handling, React state, security, cursor management, and unit testing.

First, one important distinction:

- **Display masking:** Hides digits visually but retains the original value internally.
- **Data redaction:** Removes or replaces sensitive data before logging, transmitting, or storing it.
- **Input masking:** Controls how users enter and see data while typing.

These are different problems and need different solutions.

## **1. How would you mask a card number while preserving spaces and hyphens?**

**Requirement:** Keep the first character and last four digits visible. Replace middle digits with `#`, but preserve spaces and hyphens.

Input:

```plaintext
1234-5678-9012-3456
```

Expected output:

```plaintext
1###-####-####-3456
```

### **Solution**

```javascript
function maskify(cardNumber, maskChar = "#") {
  if (typeof cardNumber !== "string") {
    return "";
  }

  const digitIndexes = [];

  for (let i = 0; i < cardNumber.length; i++) {
    if (/\d/.test(cardNumber[i])) {
      digitIndexes.push(i);
    }
  }

  if (digitIndexes.length <= 6) {
    return cardNumber;
  }

  const visibleIndexes = new Set([
    digitIndexes[0],
    ...digitIndexes.slice(-4)
  ]);

  return [...cardNumber]
    .map((char, index) => {
      if (/\d/.test(char) && !visibleIndexes.has(index)) {
        return maskChar;
      }

      return char;
    })
    .join("");
}

console.log(maskify("1234-5678-9012-3456"));
// 1###-####-####-3456
```

### **Explanation**

1. Collect the positions of all digits.
2. Keep the first digit position visible.
3. Keep the last four digit positions visible.
4. Replace other digit positions with `#`.
5. Leave spaces and hyphens unchanged.

**Important:** We count digits, not characters. This matters because separators should not affect which four digits remain visible.

## **2. How would you support configurable masking characters, such as&#x20;**`*`**&#x20;or&#x20;**`X`**?**

Make the mask character a function parameter.

```javascript
function maskify(cardNumber, maskChar = "#") {
  if (typeof cardNumber !== "string") {
    return "";
  }

  if (
    typeof maskChar !== "string" ||
    [...maskChar].length !== 1
  ) {
    throw new TypeError("Mask character must be one character");
  }

  const digits = [];

  for (let i = 0; i < cardNumber.length; i++) {
    if (/\d/.test(cardNumber[i])) {
      digits.push(i);
    }
  }

  if (digits.length <= 6) {
    return cardNumber;
  }

  const visible = new Set([
    digits[0],
    ...digits.slice(-4)
  ]);

  return [...cardNumber]
    .map((char, index) =>
      /\d/.test(char) && !visible.has(index)
        ? maskChar
        : char
    )
    .join("");
}

console.log(maskify("1234567890123456", "*"));
// 1**********3456

console.log(maskify("1234567890123456", "X"));
// 1XXXXXXXXXX3456
```

### **Why use a parameter?**

This is called configurable behavior.

Instead of creating separate functions:

```javascript
maskWithHash();
maskWithStar();
maskWithX();
```

We reuse one function:

```javascript
maskify(cardNumber, "#");
maskify(cardNumber, "*");
maskify(cardNumber, "X");
```

**Senior-level consideration:** If a mask can contain multiple characters, such as `"***"`, the output length changes. Decide whether the API permits that and how it should affect cursor positions.

## **3. How would you mask all but the last four digits?**

**Requirement:** Hide every digit except the last four.

Input:

```plaintext
1234-5678-9012-3456
```

Expected output:

```plaintext
####-####-####-3456
```

### **Solution**

```javascript
function maskAllButLastFour(cardNumber, maskChar = "#") {
  if (typeof cardNumber !== "string") {
    return "";
  }

  const digits = [...cardNumber].filter(char => /\d/.test(char)).length;

  if (digits <= 4) {
    return cardNumber;
  }

  let digitsSeen = 0;
  const digitsToMask = digits - 4;

  return [...cardNumber]
    .map(char => {
      if (!/\d/.test(char)) {
        return char;
      }

      if (digitsSeen < digitsToMask) {
        digitsSeen++;
        return maskChar;
      }

      digitsSeen++;
      return char;
    })
    .join("");
}

console.log(maskAllButLastFour("1234-5678-9012-3456"));
// ####-####-####-3456
```

### **Alternative using regular expressions**

For a simple unformatted numeric string:

```javascript
function maskAllButLastFour(cardNumber) {
  return cardNumber.replace(/\d(?=\d{4})/g, "#");
}

console.log(maskAllButLastFour("1234567890123456"));
// ############3456
```

The regex works as follows:

- `\d` matches a digit.
- `(?=\d{4})` checks that at least four digits follow.
- The four final digits are therefore preserved.

For formatted values with separators, the first implementation is safer because the regular expression counts consecutive digits rather than ignoring separators.

## **4. How would you handle leading zeros in card numbers?**

This is an important JavaScript interview question.

Consider:

```javascript
const cardNumber = 0012345678901234;

console.log(String(cardNumber));
```

A numeric value cannot preserve leading zeros. JavaScript also interprets leading-zero numeric literals differently depending on their notation.

### **Correct approach: Store card numbers as strings**

```javascript
const cardNumber = "0012345678901234";

console.log(cardNumber);
// "0012345678901234"
```

Then masking works correctly:

```javascript
console.log(maskify(cardNumber));
// 0###########1234
```

### **Why shouldn't we use Number?**

1. Leading zeros are lost.
2. Large integers can exceed `Number.MAX_SAFE_INTEGER`.
3. Credit card numbers are identifiers, not quantities.
4. Arithmetic operations on card numbers are unnecessary.

**Interview answer:** Always represent credit card numbers as strings. This preserves leading zeros and avoids JavaScript numeric precision problems.

## **5. How would you prevent the original card number from appearing in browser logs?**

This is primarily a security and data-protection question.

### **Incorrect approach**

```javascript
function processPayment(cardNumber) {
  console.log("Processing card:", cardNumber);

  // Payment processing
}
```

This exposes sensitive information in browser logs.

### **Better approach: Never log sensitive values**

```javascript
function processPayment(cardNumber) {
  console.log("Processing payment");

  // Process securely
}
```

If debugging requires identifying which card was used, log only a masked representation:

```javascript
function getMaskedCard(cardNumber) {
  return `**** **** **** ${cardNumber.slice(-4)}`;
}

console.log(getMaskedCard("1234567890123456"));
// **** **** **** 3456
```

### **Production security checklist**

- Never log complete card numbers.
- Avoid storing raw card numbers in Redux state, localStorage, sessionStorage, or browser caches.
- Don't include card numbers in analytics events or error-reporting payloads.
- Redact sensitive values from application monitoring.
- Use a payment provider's hosted fields or tokenization.
- Avoid placing card numbers in URLs or query parameters.
- Restrict access to payment data and follow applicable PCI DSS requirements.

**Important senior-level distinction:** Hiding a card number in the UI does not protect it from browser developer tools, memory inspection, or network inspection. If the browser handles the raw card number, it is potentially accessible to the user running that browser. Hosted payment fields can reduce the exposure of raw card data to your application.

## **6. How would you implement masking for an input field while the user is typing?**

First, clarify the expected user experience.

There are two common approaches:

1. Show the actual digits while typing, then mask the card when the input loses focus.
2. Mask digits immediately while typing.

For payment forms, the first approach is generally more usable. The user can verify the digits they enter, while the value is hidden when they leave the field.

### **React implementation: Format while typing, mask on blur**

```javascript
import React, { useState } from "react";

function formatCardNumber(value) {
  return value.replace(/\D/g, "").slice(0, 19)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function maskCardNumber(value) {
  const digits = value.replace(/\D/g, "");

  if (digits.length <= 4) {
    return digits;
  }

  return `${"*".repeat(digits.length - 4)}${digits.slice(-4)}`;
}

function CreditCardInput() {
  const [cardNumber, setCardNumber] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = event => {
    const digits = event.target.value
      .replace(/\D/g, "")
      .slice(0, 19);

    setCardNumber(digits);
  };

  const displayedValue = isFocused
    ? formatCardNumber(cardNumber)
    : maskCardNumber(cardNumber);

  return (
    <input
      type="text"
      inputMode="numeric"
      autoComplete="cc-number"
      value={displayedValue}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onChange={handleChange}
      placeholder="Enter card number"
    />
  );
}

export default CreditCardInput;
```

### **Execution flow**

```plaintext
User enters card number
        |
        v
Remove spaces and non-digits
        |
        v
Store raw digits in component state
        |
        v
Format into groups of four
        |
        v
User leaves input
        |
        v
Display masked value
```

Example:

**Input appearance**

While focused

# **1234 5678 9012 3456**

After blur

# **\*\*\*\*\*\*\*\*\*\*\*\*3456**

### **Important React concepts**

- `useState()` stores the raw value.
- `onChange` processes the user's input.
- `onFocus` controls the display format.
- `onBlur` switches to the masked representation.
- A controlled input uses the `value` and `onChange` props.

**Production consideration:** This example demonstrates input behavior, not a complete payment solution. A production payment form should generally use payment-provider hosted fields rather than keeping full card data in ordinary React application state.

## **7. How would you handle cursor position when inserting masking characters?**

This is a common real-world React interview question.

Imagine the user types:

```plaintext
12345678
```

The application formats it as:

```plaintext
1234 5678
```

The inserted space changes the string length.

If we don't manage the cursor, the cursor may jump to the wrong position, making typing in the middle difficult.

### **Example problem**

Before formatting:

```plaintext
12345|678
```

After inserting a space:

```plaintext
1234 |5678
```

The cursor must move according to the number of actual digits before it, not simply remain at the same character index.

### **Recommended approach**

1. Capture the cursor position before formatting.
2. Count how many digits occur before the cursor.
3. Format the input.
4. Find the position immediately after the same number of digits in the formatted value.
5. Restore the cursor using `setSelectionRange()`.

### **React example**

```javascript
import React, { useRef, useState } from "react";

function formatCard(value) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function getCursorPosition(formattedValue, digitCount) {
  if (digitCount === 0) return 0;

  let count = 0;

  for (let i = 0; i < formattedValue.length; i++) {
    if (/\d/.test(formattedValue[i])) {
      count++;
    }

    if (count === digitCount) {
      return i + 1;
    }
  }

  return formattedValue.length;
}

function CardInput() {
  const [value, setValue] = useState("");
  const inputRef = useRef(null);

  function handleChange(event) {
    const input = event.target;
    const cursor = input.selectionStart ?? input.value.length;

    const digitsBeforeCursor = input.value
      .slice(0, cursor)
      .replace(/\D/g, "").length;

    const formattedValue = formatCard(input.value);

    setValue(formattedValue);

    requestAnimationFrame(() => {
      if (!inputRef.current) return;

      const newCursor = getCursorPosition(
        formattedValue,
        digitsBeforeCursor
      );

      inputRef.current.setSelectionRange(
        newCursor,
        newCursor
      );
    });
  }

  return (
    <input
      ref={inputRef}
      value={value}
      onChange={handleChange}
      inputMode="numeric"
      placeholder="Enter card number"
    />
  );
}

export default CardInput;
```

### **Why use&#x20;**`useRef()`**?**

```javascript
const inputRef = useRef(null);
```

It gives us access to the actual DOM input element.

We need that element to call:

```javascript
inputRef.current.setSelectionRange(
  newCursor,
  newCursor
);
```

This restores the cursor position without causing a React re-render.

### **Senior-level edge cases**

A production-grade input mask must also handle:

- Backspace immediately after a separator.
- Delete immediately before a separator.
- Pasting a complete card number.
- Selecting and replacing part of the value.
- Moving the cursor with arrow keys.
- Mobile keyboards.
- Browser autofill.
- Composition events for input methods.
- Masking and unmasking on focus and blur.

The example above demonstrates the digit-count technique, but a complete implementation needs to account for these cases and browser timing differences.

## **8. How would you write unit tests for this function?**

For a JavaScript interview, demonstrate that you can test:

- Normal inputs.
- Short inputs.
- Invalid inputs.
- Formatted card numbers.
- Custom masking characters.
- Leading zeros.
- Boundary conditions.

Let's use Node.js's built-in test runner, `node:test`.

### **Implementation under test**

```javascript
function maskify(cardNumber, maskChar = "#") {
  if (typeof cardNumber !== "string") {
    return "";
  }

  if (
    typeof maskChar !== "string" ||
    [...maskChar].length !== 1
  ) {
    throw new TypeError("Mask character must be one character");
  }

  const digitIndexes = [];

  for (let i = 0; i < cardNumber.length; i++) {
    if (/\d/.test(cardNumber[i])) {
      digitIndexes.push(i);
    }
  }

  if (digitIndexes.length <= 6) {
    return cardNumber;
  }

  const visibleIndexes = new Set([
    digitIndexes[0],
    ...digitIndexes.slice(-4)
  ]);

  return [...cardNumber]
    .map((char, index) =>
      /\d/.test(char) && !visibleIndexes.has(index)
        ? maskChar
        : char
    )
    .join("");
}

module.exports = maskify;
```

### **Unit tests**

Create a file named `maskify.test.js`:

```javascript
const test = require("node:test");
const assert = require("node:assert/strict");

const maskify = require("./maskify");

test("masks middle digits of a card number", () => {
  assert.equal(
    maskify("1234567890123456"),
    "1###########3456"
  );
});

test("preserves spaces and hyphens", () => {
  assert.equal(
    maskify("1234-5678-9012-3456"),
    "1###-####-####-3456"
  );
});

test("supports custom masking characters", () => {
  assert.equal(
    maskify("1234567890123456", "*"),
    "1***********3456"
  );

  assert.equal(
    maskify("1234567890123456", "X"),
    "1XXXXXXXXXXX3456"
  );
});

test("preserves short card numbers", () => {
  assert.equal(maskify("12345"), "12345");
  assert.equal(maskify("123456"), "123456");
});

test("preserves leading zeros", () => {
  assert.equal(
    maskify("0000123456789012"),
    "0###########9012"
  );
});

test("handles invalid input", () => {
  assert.equal(maskify(null), "");
  assert.equal(maskify(undefined), "");
  assert.equal(maskify({}), "");
  assert.equal(maskify([]), "");
});

test("rejects invalid mask characters", () => {
  assert.throws(
    () => maskify("1234567890123456", ""),
    TypeError
  );

  assert.throws(
    () => maskify("1234567890123456", "**"),
    TypeError
  );
});
```

Run:

```bash
node --test maskify.test.js
```

### **What should you test in a real project?**

| Test category | Example                     |
| ------------- | --------------------------- |
| Normal case   | 16-digit card               |
| Boundary case | 6 and 7 digits              |
| Formatting    | Spaces and hyphens          |
| Configuration | `#`, `*`, `X`               |
| Leading zeros | `"0000123456789012"`        |
| Invalid input | `null`, object, array       |
| Regression    | Cursor behavior in input    |
| Security      | No full card number in logs |

For React input components, use React Testing Library to test user interactions such as typing, pasting, focusing, blurring, and deleting characters. Test the cursor position as well as the displayed value.

## **Final interview revision**

| #   | Question                       | Main JavaScript concept |
| --- | ------------------------------ | ----------------------- |
| 1   | Preserve spaces and hyphens    | String traversal        |
| 2   | Configurable masking character | Function parameters     |
| 3   | Mask all but last four         | Regex and lookahead     |
| 4   | Preserve leading zeros         | String vs Number        |
| 5   | Prevent sensitive logging      | Data security           |
| 6   | Mask while typing              | React controlled inputs |
| 7   | Preserve cursor position       | DOM APIs and useRef     |
| 8   | Write unit tests               | Node test runner        |

**One correction to the earlier examples:** For a 16-digit card, keeping the first digit and last four digits means masking **11 digits**, not 10. The correct output with `*` is `1***********3456`.

**Senior interview takeaway:** A basic masking function tests JavaScript string manipulation. A production-ready masking solution also requires correct input handling, cursor management, accessibility, testing, and protection of sensitive payment data.

# **Production-Grade Credit Card Input Masking – React**

These are the edge cases interviewers expect a senior React developer to understand when implementing a formatted credit card input.

We'll use this format:

```plaintext
1234 5678 9012 3456
```

The important principle is:

**Maintain the raw digits separately from the formatted display value.**

For example:

```javascript
const rawValue = "1234567890123456";
const displayValue = "1234 5678 9012 3456";
```

Never use the formatted string as the source of truth for payment processing.

## **1. Backspace immediately after a separator**

Suppose the input is:

```plaintext
1234 |5678
```

The user presses Backspace.

Normally, the browser removes the space:

```plaintext
1234|5678
```

But if the application automatically inserts the separator again, the user may feel that Backspace is not working.

**Expected behavior:** Backspace should delete the digit before the separator.

Expected result:

```plaintext
123|4 5678
```

### **Implementation logic**

1. Read the cursor position.
2. Check whether the character immediately before the cursor is a separator.
3. If it is, move one position left.
4. Delete the preceding digit.
5. Reformat the value.
6. Restore the cursor.

```javascript
function getBackspaceValue(value, cursor) {
  let start = cursor;

  if (
    start > 0 &&
    value[start - 1] === " "
  ) {
    start--;
  }

  if (start === 0) return value;

  return (
    value.slice(0, start - 1) +
    value.slice(cursor)
  );
}
```

This is an illustrative helper; a complete input handler should also account for selections and other separator types.

## **2. Delete immediately before a separator**

Suppose the input is:

```plaintext
1234| 5678
```

The user presses Delete.

The next character is a space. Simply deleting it will cause the formatter to insert it again.

**Expected behavior:** Delete the digit after the separator.

Expected result:

```plaintext
1234 678
```

### **Implementation logic**

1. Read the cursor position.
2. Check whether the next character is a separator.
3. Move past the separator.
4. Delete the next digit.
5. Reformat and restore the cursor.

```javascript
function getDeleteValue(value, cursor) {
  let end = cursor;

  if (value[end] === " ") {
    end++;
  }

  if (end >= value.length) return value;

  return (
    value.slice(0, cursor) +
    value.slice(end + 1)
  );
}
```

The final implementation should use a shared deletion algorithm rather than separate fragile string manipulations for every possible separator.

## **3. Pasting a complete card number**

Users may paste:

```plaintext
1234567890123456
```

Or:

```plaintext
1234-5678-9012-3456
```

Or:

```plaintext
1234 5678 9012 3456
```

The input should normalize all these formats into raw digits.

```javascript
function normalizeCardNumber(value) {
  return value.replace(/\D/g, "").slice(0, 19);
}

function formatCardNumber(value) {
  return value.replace(/(\d{4})(?=\d)/g, "$1 ");
}
```

Example:

```javascript
const pastedValue = "1234-5678-9012-3456";

const raw = normalizeCardNumber(pastedValue);

console.log(raw);
// "1234567890123456"

console.log(formatCardNumber(raw));
// "1234 5678 9012 3456"
```

**Senior-level consideration:** Handle paste through the input's normal change pipeline where possible. Don't rely only on a custom `onPaste` handler because mobile keyboards, autofill, and other input methods can update the field through different paths.

Also consider a configurable maximum length. Different card networks have different permitted lengths.

## **4. Selecting and replacing part of the value**

Suppose the user selects:

```plaintext
1234 [5678] 9012 3456
```

Then pastes:

```plaintext
9999
```

Expected output:

```plaintext
1234 9999 9012 3456
```

The correct approach is to preserve the selection range before formatting.

```javascript
const input = event.target;

const start = input.selectionStart;
const end = input.selectionEnd;
```

Use the selection range to determine which raw digits should be replaced.

A useful technique is to convert display positions into raw digit positions:

```javascript
function countDigitsBefore(value, position) {
  return value
    .slice(0, position)
    .replace(/\D/g, "")
    .length;
}
```

Example:

```javascript
const value = "1234 5678 9012";

console.log(countDigitsBefore(value, 5));
// 4

console.log(countDigitsBefore(value, 9));
// 8
```

The selection corresponds to raw digit indexes 4 through 8.

Then:

1. Remove the selected digits from the raw value.
2. Insert the new digits at the corresponding raw index.
3. Format the updated value.
4. Restore the cursor based on the number of digits before it.

This is much more reliable than manipulating formatted character indexes directly.

## **5. Moving the cursor with arrow keys**

Users expect normal text-editing behavior.

For example:

```plaintext
1234| 5678 9012 3456
```

Pressing the right arrow should move the cursor past the separator, rather than leaving it stuck beside the separator.

A simple helper:

```javascript
function moveCursor(value, position, direction) {
  let next = position;

  if (direction === "right") {
    if (value[next] === " ") {
      next++;
    }
  }

  if (direction === "left") {
    if (value[next - 1] === " ") {
      next--;
    }
  }

  return next;
}
```

Attach keyboard handling with `onKeyDown` only if necessary.

**Important:** Avoid overriding normal arrow-key behavior unnecessarily. Native text inputs already support cursor movement and selection. Custom movement should be limited to separator boundaries where the desired behavior is clearly defined.

## **6. Mobile keyboards**

On mobile devices, users should get a numeric keyboard rather than a general text keyboard.

Use:

```javascript
<input
  type="text"
  inputMode="numeric"
  autoComplete="cc-number"
  pattern="[0-9 ]*"
  placeholder="1234 5678 9012 3456"
/>
```

### **Why these attributes?**

| Attribute                  | Purpose                                                 |
| -------------------------- | ------------------------------------------------------- |
| `type="text"`              | Preserves leading zeros and supports formatted text     |
| `inputMode="numeric"`      | Requests a numeric keyboard on supported mobile devices |
| `autoComplete="cc-number"` | Enables browser payment-card autofill                   |
| `pattern="[0-9 ]*"`        | Provides a validation hint for supporting browsers      |

**Important:** `inputMode` is a keyboard hint, not input validation. Always validate the value separately.

## **7. Browser autofill**

Browsers and password managers may automatically populate payment details.

Use the standard autocomplete attribute:

```javascript
<input
  type="text"
  name="cardNumber"
  autoComplete="cc-number"
  inputMode="numeric"
/>
```

### **What should happen?**

Suppose the browser autofills:

```plaintext
1234567890123456
```

Your application should:

1. Receive the updated input value.
2. Normalize it into digits.
3. Store the raw value according to the application's payment architecture.
4. Format it for display.
5. Avoid logging the full value.

### **Important React consideration**

Do not assume autofill always triggers exactly the same sequence of events as manual typing across all browsers.

Test autofill on supported browsers and devices. If the application needs to detect changes outside normal React input events, consider carefully designed input-event handling and synchronization.

For real payment applications, payment-provider hosted fields are preferable to handling the full card number in ordinary React state.

## **8. Composition events for input methods**

Composition events occur when users enter text through input methods such as:

- Japanese IME.
- Chinese IME.
- Korean IME.
- Other composition-based keyboards.

During composition, the browser may produce intermediate text that is not yet finalized.

If you format the input after every intermediate event, you can interrupt the user's typing process.

### **Example**

```javascript
import React, { useState } from "react";

function CardInput() {
  const [value, setValue] = useState("");
  const [isComposing, setIsComposing] = useState(false);

  function handleChange(event) {
    const inputValue = event.target.value;

    if (isComposing) {
      setValue(inputValue);
      return;
    }

    setValue(
      inputValue.replace(/\D/g, "").slice(0, 19)
    );
  }

  function handleCompositionStart() {
    setIsComposing(true);
  }

  function handleCompositionEnd(event) {
    setIsComposing(false);

    setValue(
      event.currentTarget.value
        .replace(/\D/g, "")
        .slice(0, 19)
    );
  }

  return (
    <input
      value={value}
      onChange={handleChange}
      onCompositionStart={handleCompositionStart}
      onCompositionEnd={handleCompositionEnd}
    />
  );
}
```

### **Why is this necessary?**

During composition:

```plaintext
Composition starts
       |
       v
Intermediate characters entered
       |
       v
Do not aggressively format
       |
       v
Composition ends
       |
       v
Normalize and format final value
```

**Interview answer:** Composition events prevent input masking from interfering with IME-based text entry. Formatting should be deferred until composition is complete.

For a numeric-only card field, IME usage is less common, but a reusable input component should still consider composition behavior.

## **9. Masking and unmasking on focus and blur**

This is a common requirement in payment forms.

### **Expected behavior**

**When focused**

Editable

# **1234 5678 9012 3456**

Show formatted digits so the user can edit them.

**When blurred**

Masked

# **\*\*\*\*\*\*\*\*\*\*\*\*3456**

Hide sensitive digits while preserving the last four.

### **React implementation**

```javascript
import React, { useState } from "react";

function formatCardNumber(rawValue) {
  return rawValue.replace(/(\d{4})(?=\d)/g, "$1 ");
}

function maskCardNumber(rawValue) {
  if (rawValue.length <= 4) {
    return rawValue;
  }

  return (
    "*".repeat(rawValue.length - 4) +
    rawValue.slice(-4)
  );
}

function CreditCardInput() {
  const [rawValue, setRawValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  function handleChange(event) {
    const digits = event.target.value
      .replace(/\D/g, "")
      .slice(0, 19);

    setRawValue(digits);
  }

  const displayValue = isFocused
    ? formatCardNumber(rawValue)
    : maskCardNumber(rawValue);

  return (
    <input
      type="text"
      inputMode="numeric"
      autoComplete="cc-number"
      value={displayValue}
      onChange={handleChange}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      placeholder="Enter card number"
    />
  );
}

export default CreditCardInput;
```

### **Important limitation**

This example illustrates focus/blur behavior, but it is not a complete production payment input.

In particular:

- Cursor restoration needs to be integrated with formatting.
- Selection and replacement need proper handling.
- Browser autofill needs cross-browser testing.
- Raw card data should not be retained unnecessarily in application state.

# **10. How to design the complete input masking architecture**

A senior developer should separate the implementation into independent responsibilities.

**User interaction**

Typing · Paste · Backspace · Delete · Autofill

**Input normalization**

Extract digits · Validate length · Preserve leading zeros

**Raw value management**

Keep raw value separate from display formatting

**Focused**

Formatted digits

**Blurred**

Masked digits

**Cursor and selection management**

Restore caret position and selection behavior

### **Recommended helper functions**

| Function                   | Responsibility                       |
| -------------------------- | ------------------------------------ |
| `normalizeCardNumber()`    | Extract digits                       |
| `formatCardNumber()`       | Add spaces or separators             |
| `maskCardNumber()`         | Hide sensitive digits                |
| `countDigitsBefore()`      | Map display position to raw position |
| `getCursorPosition()`      | Map raw position to display position |
| `handleBackspace()`        | Handle separator-aware deletion      |
| `handleDelete()`           | Handle forward deletion              |
| `handlePaste()`            | Process pasted values                |
| `handleCompositionStart()` | Pause formatting during composition  |
| `handleCompositionEnd()`   | Normalize finalized input            |

## **11. Senior React interview questions**

1. Why should raw input and formatted input be maintained separately?
2. Why can formatting on every `onChange` cause cursor jumping?
3. Why is `useRef()` useful for cursor restoration?
4. How would you support selection replacement without losing the cursor?
5. Why should Backspace and Delete have different handling?
6. How would you prevent React state from being overwritten by browser autofill?
7. Why should composition events be handled before formatting?
8. Why is `type="number"` unsuitable for credit card numbers?
9. How would you test the component on Android and iOS?
10. How would you integrate this component with a payment provider without exposing raw card details to the main React application?

## **12. Interview summary**

| Edge case                 | Recommended solution                                    |
| ------------------------- | ------------------------------------------------------- |
| Backspace after separator | Delete previous digit                                   |
| Delete before separator   | Delete next digit                                       |
| Paste                     | Normalize pasted input                                  |
| Selection replacement     | Convert display positions to digit positions            |
| Arrow keys                | Preserve native navigation; handle separator boundaries |
| Mobile keyboard           | `inputMode="numeric"`                                   |
| Autofill                  | `autoComplete="cc-number"`                              |
| Composition               | Defer formatting until composition ends                 |
| Focus/blur                | Show formatted value on focus and masked value on blur  |

**Most important senior-level answer:** A robust input mask is not simply a regular expression. It is a small input-management system that must preserve the user's editing experience while keeping formatting, raw data, cursor position, and security concerns separate.

For a real payment flow, I would use a payment provider's hosted card fields rather than build a custom component that handles raw card data throughout the React application.

Correct. For a 16-digit card number:

- Total digits: 16
- First visible digit: 1
- Last four visible digits: 3456
- Digits to mask: \\(16 - 1 - 4 = 11\\)

**Correct output:**

```javascript
maskify("1234567890123456", "*");

// "1***********3456"
```

There are exactly **11 asterisks** between the first digit and last four digits.
