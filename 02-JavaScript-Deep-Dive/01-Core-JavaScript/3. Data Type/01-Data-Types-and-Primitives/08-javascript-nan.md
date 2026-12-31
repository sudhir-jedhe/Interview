In JavaScript, **`NaN`** stands for **"Not-a-Number"**. It is a special numeric value that represents an unrepresentable, invalid, or undefined mathematical result.

Despite its name ("Not-a-Number"), the `typeof` `NaN` is actually `"number"`:

```javascript
console.log(typeof NaN); // Output: "number"

```

---

## 1. What Produces `NaN`?

`NaN` occurs when a mathematical operation fails or when type conversion to a number yields an invalid result.

### A. Invalid Math Operations

```javascript
// Example 1: 0 divided by 0
console.log(0 / 0); // Output: NaN

// Example 2: Square root of a negative number
console.log(Math.sqrt(-1)); // Output: NaN

// Example 3: Subtracting non-numeric strings
console.log("hello" - "world"); // Output: NaN

```

### B. Failed Type Conversions

```javascript
// Example 1: Parsing non-numeric strings
console.log(Number("abc"));      // Output: NaN
console.log(parseInt("hello"));  // Output: NaN

// Example 2: Math operations with undefined
console.log(5 + undefined);      // Output: NaN

```

---

## 2. The Golden Rule of `NaN`: It Is Never Equal to Anything

`NaN` is the **only value in JavaScript that is not equal to itself**. Neither loose equality (`==`) nor strict equality (`===`) will evaluate to `true` when comparing `NaN` to anything, including another `NaN`.

```javascript
console.log(NaN === NaN);        // Output: false
console.log(NaN == NaN);         // Output: false
console.log(Number.NaN === NaN); // Output: false

```

---

## 3. How to Properly Check for `NaN`

Because equality comparisons (`===`) fail, checking for `NaN` requires specific methods:

### A. `Number.isNaN()` (Recommended)

`Number.isNaN()` checks whether a value is **strictly `NaN**` without converting types.

```javascript
console.log(Number.isNaN(NaN));         // Output: true
console.log(Number.isNaN(0 / 0));       // Output: true

// Non-NaN values return false (even invalid numeric strings)
console.log(Number.isNaN("hello"));     // Output: false
console.log(Number.isNaN(undefined));   // Output: false

```

### B. The Global `isNaN()` (Legacy / Coercive)

The global `isNaN()` function converts the argument to a number **first** before checking. This causes unexpected false positives.

```javascript
console.log(isNaN(NaN));        // Output: true
console.log(isNaN("hello"));    // Output: true  (Coerces "hello" to NaN first!)
console.log(isNaN(undefined));  // Output: true  (Coerces undefined to NaN first!)

```

### C. Self-Comparison Trick (`x !== x`)

Since `NaN` is the only value in JavaScript that does not equal itself, you can write a self-comparison test:

```javascript
function isItNaN(val) {
  return val !== val;
}

console.log(isItNaN(NaN));     // Output: true
console.log(isItNaN(123));     // Output: false
console.log(isItNaN("hello")); // Output: false

```

---

## 4. `NaN` Propagation and Exceptions

When `NaN` is used in any arithmetic operation, the result will almost always propagate to `NaN`:

```javascript
console.log(5 + NaN);      // Output: NaN
console.log(10 * NaN);     // Output: NaN
console.log("hello" / 2);  // Output: NaN

```

**The One Exception (Exponentiation with 0):**
In IEEE 754 arithmetic standards, raising any base to the power of `0` returns `1`, even if the base is `NaN`:

```javascript
console.log(NaN ** 0); // Output: 1

```

---

## Quick Reference Summary

| Feature              | Detail                                         |
| -------------------- | ---------------------------------------------- |
| **`typeof NaN`**     | `"number"`                                     |
| **Equality Check**   | `NaN === NaN` is `false`                       |
| **Best Way to Test** | `Number.isNaN(val)`                            |
| **Falsy Value?**     | Yes, `NaN` is falsy (`Boolean(NaN) === false`) |

********************

# **3.7.1. JavaScript **`NaN`

Your notes cover the important fundamentals of `NaN`. Below is an expanded, interview-ready version with a few additional edge cases and practical JavaScript/React examples.

## **1. What is **`NaN`**?**

`NaN` stands for **Not-a-Number**. It is a special numeric value that represents an invalid or undefined numeric result.

Although its name suggests otherwise, `NaN` belongs to the JavaScript `number` type.

```javascript
console.log(typeof NaN);
// "number"

console.log(Number.NaN);
// NaN

console.log(Number.isNaN(NaN));
// true
```

`NaN` is part of the IEEE 754 floating-point number standard used by JavaScript's `Number` type.

## **2. What produces **`NaN`**?**

### **A. Invalid mathematical operations**

```javascript
console.log(0 / 0);
// NaN

console.log(Math.sqrt(-1));
// NaN

console.log("hello" - "world");
// NaN

console.log(Infinity - Infinity);
// NaN

console.log(0 * Infinity);
// NaN
```

**Important distinction:** Not every mathematically invalid-looking operation produces `NaN`.

```javascript
console.log(10 / 0);
// Infinity

console.log(-10 / 0);
// -Infinity

console.log(10 % 0);
// NaN
```

### **B. Failed type conversions**

```javascript
console.log(Number("abc"));
// NaN

console.log(parseInt("hello"));
// NaN

console.log(Number(undefined));
// NaN

console.log(Number("123abc"));
// NaN
```

### **C. Arithmetic involving **`undefined`

```javascript
console.log(5 + undefined);
// NaN

console.log(5 * undefined);
// NaN

console.log(5 - undefined);
// NaN
```

However, `null` behaves differently because it converts to zero in numeric operations.

```javascript
console.log(5 + null);
// 5

console.log(5 * null);
// 0
```

## **3. The golden rule: **`NaN`** is not equal to itself**

`NaN` is the only JavaScript numeric value that is not equal to itself.

```javascript
console.log(NaN === NaN);
// false

console.log(NaN == NaN);
// false

console.log(Number.NaN === NaN);
// false
```

This behavior is intentional and follows IEEE 754 floating-point semantics.

### **Important: **`Object.is()`** behaves differently**

```javascript
console.log(Object.is(NaN, NaN));
// true
```

This is an important interview distinction:

| Comparison            | Result  |
| --------------------- | ------- |
| `NaN === NaN`         | `false` |
| `NaN == NaN`          | `false` |
| `Object.is(NaN, NaN)` | `true`  |
| `Number.isNaN(NaN)`   | `true`  |

## **4. How to check for **`NaN`

### **A. **`Number.isNaN()`** — recommended**

It checks whether the supplied value is actually the numeric `NaN`. It does not perform type coercion.

```javascript
console.log(Number.isNaN(NaN));
// true

console.log(Number.isNaN(0 / 0));
// true

console.log(Number.isNaN("hello"));
// false

console.log(Number.isNaN(undefined));
// false

console.log(Number.isNaN("123"));
// false
```

### **B. Global **`isNaN()`** — performs type coercion**

The global `isNaN()` first converts the supplied value to a number and then checks whether the result is `NaN`.

```javascript
console.log(isNaN(NaN));
// true

console.log(isNaN("hello"));
// true

console.log(isNaN(undefined));
// true

console.log(isNaN("123"));
// false

console.log(isNaN(null));
// false

console.log(isNaN(""));
// false
```

Why do the last three return `false`?

- `"123"` converts to `123`.
- `null` converts to `0`.
- An empty string converts to `0`.

**Interview recommendation:** Prefer `Number.isNaN()` when you specifically want to detect the `NaN` value without coercion.

### **C. Self-comparison technique**

Since `NaN` is not equal to itself, you can use:

```javascript
function isItNaN(value) {
  return value !== value;
}

console.log(isItNaN(NaN));
// true

console.log(isItNaN(123));
// false

console.log(isItNaN("hello"));
// false
```

This is a valid JavaScript trick, but `Number.isNaN()` is clearer and more readable.

## **5. NaN propagation**

In most arithmetic operations, once `NaN` participates in a numeric calculation, the result is also `NaN`.

```javascript
console.log(5 + NaN);
// NaN

console.log(10 * NaN);
// NaN

console.log(100 - NaN);
// NaN

console.log(10 / NaN);
// NaN

console.log(Math.max(10, NaN));
// NaN
```

### **Important exceptions and differences**

**1. Exponentiation with zero**

```javascript
console.log(NaN ** 0);
// 1

console.log(NaN ** -0);
// 1
```

**2. String concatenation**

Not every operation involving `NaN` produces `NaN`.

```javascript
console.log(NaN + "hello");
// "NaNhello"
```

The `+` operator performs string concatenation when a string operand causes string conversion.

**3. BigInt arithmetic**

Mixing `BigInt` and `Number` in arithmetic generally throws a `TypeError`; it does not produce `NaN`.

```javascript
console.log(10n + 5);
// TypeError

console.log(10n + 5n);
// 15n
```

## **6. Is **`NaN`** truthy or falsy?**

`NaN` is a falsy value.

```javascript
console.log(Boolean(NaN));
// false

if (NaN) {
  console.log("Truthy");
} else {
  console.log("Falsy");
}
// "Falsy"
```

However, be careful when using a truthiness check to validate numeric input.

```javascript
const value = 0;

if (!value) {
  console.log("Invalid value");
}
// "Invalid value"
```

This incorrectly treats valid numeric zero as invalid.

Instead, validate the value explicitly:

```javascript
const value = 0;

if (Number.isNaN(value)) {
  console.log("Invalid number");
} else {
  console.log("Valid number");
}
// "Valid number"
```

## **7. **`NaN`** vs **`undefined`** vs **`null`** vs **`Infinity`

| Feature          | `NaN`                  | `undefined`            | `null`              | `Infinity`             |
| ---------------- | ---------------------- | ---------------------- | ------------------- | ---------------------- |
| Meaning          | Invalid numeric result | Missing assigned value | Intentional absence | Infinite numeric value |
| `typeof`         | `"number"`             | `"undefined"`          | `"object"`          | `"number"`             |
| Falsy?           | Yes                    | Yes                    | Yes                 | No                     |
| Self equality    | False                  | True                   | True                | True                   |
| `Number.isNaN()` | True                   | False                  | False               | False                  |

```javascript
console.log(Number.isNaN(NaN));       // true
console.log(Number.isNaN(undefined)); // false
console.log(Number.isNaN(null));      // false
console.log(Number.isNaN(Infinity));  // false
```

## **8. Important JavaScript edge cases**

### **A. **`parseInt()`** vs **`Number()`

These methods have different parsing behavior.

```javascript
console.log(Number("123abc"));
// NaN

console.log(parseInt("123abc", 10));
// 123

console.log(parseFloat("12.5abc"));
// 12.5

console.log(parseInt("abc123", 10));
// NaN
```

`Number()` requires the entire string to represent a valid numeric value, while `parseInt()` and `parseFloat()` can parse a valid numeric prefix.

### **B. **`NaN`** comparisons**

Comparisons involving `NaN` generally return `false`.

```javascript
console.log(NaN > 10);
// false

console.log(NaN < 10);
// false

console.log(NaN >= 10);
// false

console.log(NaN <= 10);
// false
```

This can cause unexpected behavior in sorting and validation logic if values are not checked first.

### **C. JSON serialization**

One important edge case:

```javascript
const data = {
  price: NaN,
  quantity: 10
};

console.log(JSON.stringify(data));
// {"price":null,"quantity":10}

console.log(JSON.stringify([NaN]));
// "[null]"
```

`JSON.stringify()` serializes `NaN` and `Infinity` as `null` in numeric positions.

## **9. Real-world React example: Preventing invalid form calculations**

**Scenario:** You are building a financial application where users enter an investment amount and expected return rate. Invalid input must not produce misleading calculations or break the UI.

```javascript
import React, { useState } from "react";

function InvestmentCalculator() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");

  const investment = Number(amount);
  const interestRate = Number(rate);

  const isValid =
    amount.trim() !== "" &&
    rate.trim() !== "" &&
    Number.isFinite(investment) &&
    Number.isFinite(interestRate);

  const result = isValid
    ? investment * (interestRate / 100)
    : null;

  return (
    <div>
      <h2>Investment Calculator</h2>

      <input
        type="number"
        placeholder="Investment amount"
        value={amount}
        onChange={event => setAmount(event.target.value)}
      />

      <input
        type="number"
        placeholder="Expected return (%)"
        value={rate}
        onChange={event => setRate(event.target.value)}
      />

      {result !== null ? (
        <p>Expected return: ₹{result.toLocaleString("en-IN")}</p>
      ) : (
        <p>Please enter valid investment details.</p>
      )}
    </div>
  );
}

export default InvestmentCalculator;
```

**Why use **`Number.isFinite()`** here instead of only **`Number.isNaN()`**?**

`Number.isFinite()` rejects all non-finite numeric values, including `NaN`, `Infinity`, and `-Infinity`.

For financial calculations, this provides stronger validation.

Also, checking for empty strings separately is important because `Number("")` returns `0`, which is a valid number conversion but may not represent valid user input.

## **10. Senior JavaScript / React interview questions**

**Q1. Why is **`typeof NaN`** equal to **`"number"`**?**

Because `NaN` is a special numeric value defined by the IEEE 754 floating-point standard. It represents an invalid numeric result rather than a separate JavaScript data type.

**Q2. Why does **`NaN === NaN`** return false?**

Because IEEE 754 specifies that NaN is unordered and unequal to every value, including itself.

**Q3. What is the difference between **`isNaN()`** and **`Number.isNaN()`**?**

- `isNaN()` converts the argument to a number before checking.
- `Number.isNaN()` checks the value without type coercion.

**Q4. Is **`NaN`** falsy?**

Yes. `Boolean(NaN)` returns `false`.

**Q5. How do you check whether a value is a valid finite number?**

```javascript
function isValidNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

console.log(isValidNumber(100));      // true
console.log(isValidNumber(NaN));      // false
console.log(isValidNumber(Infinity)); // false
console.log(isValidNumber("100"));    // false
```

**Q6. What is the difference between **`Number.isNaN()`** and **`Number.isFinite()`**?**

`Number.isNaN()` checks only for NaN, whereas `Number.isFinite()` checks that the value is a finite number.

**Q7. Why does **`Number("")`** return zero instead of NaN?**

Because JavaScript numeric conversion treats an empty or whitespace-only string as zero.

**Q8. What happens when NaN is serialized using JSON.stringify()?**

It becomes `null` when serialized as a JSON numeric value.

**Q9. How can NaN cause problems in a React application?**

Invalid calculations can propagate NaN into component state and UI output. This can cause incorrect financial values, confusing displays, and unexpected validation behavior. Validate input before updating calculated state or rendering results.

**Q10. How can you detect NaN without using **`Number.isNaN()`**?**

Use the self-comparison technique:

```javascript
const value = NaN;

console.log(value !== value);
// true
```

## **11. Quick revision cheat sheet**

| Concept                 | Result     |
| ----------------------- | ---------- |
| `typeof NaN`            | `"number"` |
| `NaN === NaN`           | `false`    |
| `Object.is(NaN, NaN)`   | `true`     |
| `Number.isNaN(NaN)`     | `true`     |
| `isNaN("hello")`        | `true`     |
| `Number.isNaN("hello")` | `false`    |
| `Boolean(NaN)`          | `false`    |
| `NaN ** 0`              | `1`        |
| `Number("")`            | `0`        |
| `Number("abc")`         | `NaN`      |
| `JSON.stringify(NaN)`   | `"null"`   |

**Senior interview takeaway:** Always distinguish between `NaN`, invalid user input, and non-finite numbers. Prefer `Number.isNaN()` for NaN detection and `Number.isFinite()` when validating values used in calculations.
