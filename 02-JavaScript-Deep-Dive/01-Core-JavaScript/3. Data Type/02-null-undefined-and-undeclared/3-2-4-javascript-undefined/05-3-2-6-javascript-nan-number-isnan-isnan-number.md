# **3.2.6. JavaScript **`NaN`** — Number.isNaN(), isNaN(), Number.isFinite(), Numeric Coercion, and Practical Debugging**

## **1. What is **`NaN`** in JavaScript?**

`NaN` stands for **Not-a-Number**.

It is a special numeric value in JavaScript that represents an invalid or undefined numeric result.

Although its name says "Not-a-Number", `NaN` belongs to the JavaScript `Number` type.

```js
console.log(typeof NaN); // "number"

console.log(10 / "hello"); // NaN
console.log(Number("abc")); // NaN
console.log(Math.sqrt(-1)); // NaN
```

### **Important characteristics**

1. `NaN` is a number type.
2. `NaN` is not equal to itself using `===`.
3. `NaN` is falsy.
4. Arithmetic operations involving `NaN` generally produce `NaN`.
5. `Number.isNaN()` is the recommended way to check for `NaN`.

```js
console.log(typeof NaN);       // "number"
console.log(NaN === NaN);      // false
console.log(Boolean(NaN));     // false
console.log(NaN + 10);         // NaN
console.log(NaN * 5);          // NaN
console.log(NaN / 2);          // NaN
```

## **2. How does JavaScript produce **`NaN`**?**

There are several common situations.

### **2.1 Invalid numeric conversion**

```js
console.log(Number("hello")); // NaN
console.log(Number("abc123")); // NaN
console.log(Number(undefined)); // NaN
```

JavaScript cannot convert these values into valid numbers.

### **2.2 Invalid mathematical operations**

```js
console.log(0 / 0);       // NaN
console.log(Infinity / Infinity); // NaN
console.log(Math.sqrt(-1)); // NaN
```

### **2.3 Arithmetic with an existing **`NaN`

```js
const value = NaN;

console.log(value + 10); // NaN
console.log(value - 5);  // NaN
console.log(value * 2);  // NaN
console.log(value / 2);  // NaN
```

### **2.4 Invalid string parsing**

```js
console.log(parseInt("hello")); // NaN
console.log(parseFloat("hello")); // NaN
```

### **2.5 Undefined arithmetic**

```js
console.log(undefined + 10); // NaN
console.log(undefined - 5);  // NaN
console.log(undefined * 2);  // NaN
```

**Important:** Not every unusual numeric operation produces `NaN`.

```js
console.log(10 / 0);  // Infinity
console.log(-10 / 0); // -Infinity
console.log(10 / -0); // -Infinity
```

## **3. Why is **`NaN !== NaN`**?**

This is a frequently asked JavaScript interview question.

```js
console.log(NaN === NaN); // false
console.log(NaN == NaN);  // false
```

According to JavaScript equality semantics, `NaN` is not equal to any value, including itself.

This behavior follows the IEEE 754 floating-point standard used by JavaScript numbers.

To check whether a value is `NaN`, use:

```js
console.log(Number.isNaN(NaN)); // true
```

Another option is:

```js
console.log(Object.is(NaN, NaN)); // true
```

`Object.is()` treats `NaN` as equal to itself.

## **4. **`Number.isNaN()`** vs global **`isNaN()`

This is one of the most important interview topics.

JavaScript provides two commonly used functions to check for `NaN`.

### **4.1 Global **`isNaN()`

The global `isNaN()` function first converts the supplied value to a number and then checks whether the result is `NaN`.

```js
console.log(isNaN(NaN));        // true
console.log(isNaN("hello"));    // true
console.log(isNaN("123"));      // false
console.log(isNaN(undefined)); // true
console.log(isNaN(null));       // false
console.log(isNaN(""));         // false
```

Why?

| Input       | Numeric conversion | `isNaN()` |
| ----------- | ------------------ | --------- |
| `NaN`       | `NaN`              | true      |
| `"hello"`   | `NaN`              | true      |
| `"123"`     | 123                | false     |
| `undefined` | `NaN`              | true      |
| `null`      | 0                  | false     |
| `""`        | 0                  | false     |
| `true`      | 1                  | false     |
| `false`     | 0                  | false     |

The global function checks whether a value *would become* `NaN` after numeric conversion.

### **4.2 **`Number.isNaN()`

`Number.isNaN()` checks whether the supplied value is already the numeric `NaN` value.

It does not perform type coercion.

```js
console.log(Number.isNaN(NaN));        // true
console.log(Number.isNaN("hello"));    // false
console.log(Number.isNaN("123"));      // false
console.log(Number.isNaN(undefined)); // false
console.log(Number.isNaN(null));       // false
console.log(Number.isNaN(""));         // false
```

### **4.3 Comparison table**

| Input       | `isNaN()` | `Number.isNaN()` |
| ----------- | --------- | ---------------- |
| `NaN`       | true      | true             |
| `"hello"`   | true      | false            |
| `"123"`     | false     | false            |
| `undefined` | true      | false            |
| `null`      | false     | false            |
| `""`        | false     | false            |
| `true`      | false     | false            |
| `false`     | false     | false            |
| `{}`        | true      | false            |

### **Practical example**

```js
const userInput = "hello";

console.log(isNaN(userInput));       // true
console.log(Number.isNaN(userInput)); // false

const convertedValue = Number(userInput);

console.log(convertedValue); // NaN
console.log(Number.isNaN(convertedValue)); // true
```

**Interview answer:**

"Global `isNaN()` performs numeric coercion before checking the value, whereas `Number.isNaN()` does not perform coercion. For reliable validation of an actual numeric NaN value, prefer `Number.isNaN()`."

## **5. **`Number.isFinite()`** vs global **`isFinite()`

Before accepting a number in an application, checking whether it is finite is often important.

A finite number is a number that is neither:

- `NaN`
- `Infinity`
- `-Infinity`

### **5.1 Number.isFinite()**

`Number.isFinite()` checks whether the supplied value is a finite number without converting its type.

```js
console.log(Number.isFinite(100));       // true
console.log(Number.isFinite(10.5));      // true
console.log(Number.isFinite(0));         // true

console.log(Number.isFinite(NaN));       // false
console.log(Number.isFinite(Infinity));  // false
console.log(Number.isFinite(-Infinity)); // false

console.log(Number.isFinite("100"));     // false
console.log(Number.isFinite(null));      // false
```

### **5.2 Global isFinite()**

Global `isFinite()` converts its argument to a number before checking whether the result is finite.

```js
console.log(isFinite(100));       // true
console.log(isFinite("100"));     // true
console.log(isFinite(null));      // true
console.log(isFinite(""));        // true

console.log(isFinite(NaN));       // false
console.log(isFinite(Infinity));  // false
console.log(isFinite(undefined)); // false
```

### **5.3 Comparison table**

| Input       | `isFinite()` | `Number.isFinite()` |
| ----------- | ------------ | ------------------- |
| `100`       | true         | true                |
| `10.5`      | true         | true                |
| `0`         | true         | true                |
| `"100"`     | true         | false               |
| `null`      | true         | false               |
| `""`        | true         | false               |
| `NaN`       | false        | false               |
| `Infinity`  | false        | false               |
| `-Infinity` | false        | false               |
| `undefined` | false        | false               |

### **5.4 Difference between isNaN and isFinite**

| Function            | Purpose                                                  |
| ------------------- | -------------------------------------------------------- |
| `Number.isNaN()`    | Checks whether the value is exactly numeric NaN          |
| `Number.isFinite()` | Checks whether the value is a finite number              |
| `isNaN()`           | Checks whether numeric coercion produces NaN             |
| `isFinite()`        | Checks whether numeric coercion produces a finite number |

## **6. Numeric coercion in JavaScript**

JavaScript automatically converts values to numbers in certain operations.

Understanding numeric coercion helps explain why unexpected `NaN` values appear.

### **6.1 Number() conversion**

`Number()` explicitly converts a value into a number where possible.

```js
console.log(Number("100"));      // 100
console.log(Number("10.5"));     // 10.5
console.log(Number(""));         // 0
console.log(Number("   "));      // 0

console.log(Number(null));       // 0
console.log(Number(undefined));  // NaN

console.log(Number(true));       // 1
console.log(Number(false));      // 0

console.log(Number("hello"));    // NaN
```

### **6.2 parseInt()**

`parseInt()` parses an integer from the beginning of a string.

```js
console.log(parseInt("100"));       // 100
console.log(parseInt("100.50"));    // 100
console.log(parseInt("100px"));     // 100
console.log(parseInt("hello100"));  // NaN
```

### **6.3 parseFloat()**

`parseFloat()` parses a floating-point number from the beginning of a string.

```js
console.log(parseFloat("100.50"));    // 100.5
console.log(parseFloat("100.75px"));  // 100.75
console.log(parseFloat("hello100"));  // NaN
```

### **6.4 Number() vs parseInt() vs parseFloat()**

| Input      | `Number()` | `parseInt()` | `parseFloat()` |
| ---------- | ---------- | ------------ | -------------- |
| `"100"`    | 100        | 100          | 100            |
| `"100.50"` | 100.5      | 100          | 100.5          |
| `"100px"`  | NaN        | 100          | 100            |
| `"10.5px"` | NaN        | 10           | 10.5           |
| `"hello"`  | NaN        | NaN          | NaN            |
| `""`       | 0          | NaN          | NaN            |
| `"   "`    | 0          | NaN          | NaN            |

**Important:** `parseInt()` and `parseFloat()` parse valid numeric prefixes. `Number()` requires the entire non-whitespace string to represent a valid numeric value.

For integer parsing, specify the radix when appropriate:

```js
console.log(parseInt("101", 2)); // 5
console.log(parseInt("FF", 16)); // 255
console.log(parseInt("25", 10)); // 25
```

## **7. NaN and other numeric edge cases**

### **7.1 NaN is falsy**

```js
if (NaN) {
  console.log("True");
} else {
  console.log("False");
}

// False
```

However, don't use a truthiness check to validate numbers.

```js
const amount = 0;

if (!amount) {
  console.log("Invalid amount");
}
```

This incorrectly treats a valid zero amount as invalid.

Instead:

```js
if (Number.isNaN(amount)) {
  console.log("Invalid number");
}
```

### **7.2 NaN with logical operators**

```js
console.log(NaN || 100); // 100
console.log(NaN ?? 100); // NaN
```

Why?

- `NaN` is falsy, so `||` uses the fallback.
- `NaN` is not nullish, so `??` returns `NaN`.

### **7.3 NaN with comparisons**

```js
console.log(NaN > 10);  // false
console.log(NaN < 10);  // false
console.log(NaN >= 10); // false
console.log(NaN <= 10); // false

console.log(NaN === NaN); // false
```

### **7.4 NaN with Math methods**

```js
console.log(Math.max(10, 20, NaN)); // NaN
console.log(Math.min(10, 20, NaN)); // NaN

console.log(Math.round(NaN)); // NaN
console.log(Math.abs(NaN));   // NaN
```

A single invalid numeric input can propagate through an entire calculation.

### **7.5 NaN and BigInt**

JavaScript has two numeric types: `Number` and `BigInt`.

```js
console.log(typeof 100);  // "number"
console.log(typeof 100n); // "bigint"
```

`NaN` belongs to `Number`, not `BigInt`.

Mixing BigInt and Number in arithmetic is generally not allowed.

```js
console.log(10n + 5);
// TypeError: Cannot mix BigInt and other types
```

## **8. Real-world debugging scenarios**

### **Scenario 1: API returns a numeric value as a string**

Suppose a banking API returns:

```js
const account = {
  balance: "15000"
};

const total = account.balance + 500;

console.log(total); // "15000500"
```

Why?

The `+` operator performs string concatenation because one operand is a string.

Solution:

```js
const total = Number(account.balance) + 500;

console.log(total); // 15500
```

Always validate API data before performing calculations.

### **Scenario 2: API returns an invalid number**

```js
const transaction = {
  amount: "invalid"
};

const total = Number(transaction.amount) + 100;

console.log(total); // NaN
```

Safe implementation:

```js
function calculateTotal(amount, additionalAmount) {
  const parsedAmount = Number(amount);

  if (!Number.isFinite(parsedAmount)) {
    throw new Error("Invalid transaction amount");
  }

  return parsedAmount + additionalAmount;
}

console.log(calculateTotal("1000", 500)); // 1500
```

For production code, validate both operands and apply domain-specific rules, such as whether negative amounts are allowed.

### **Scenario 3: React input produces NaN**

A common React issue occurs when developers convert an empty input field to a number.

```jsx
import { useState } from "react";

function AmountInput() {
  const [amount, setAmount] = useState("");

  function handleChange(event) {
    setAmount(Number(event.target.value));
  }

  return (
    <div>
      <input
        type="number"
        value={amount}
        onChange={handleChange}
      />

      <p>Total: {amount + 100}</p>
    </div>
  );
}
```

Potential problem:

```text
Number(""); // 0
```

If the user clears the input, the application silently converts the empty field to zero.

A better approach is to keep the input as a string and validate when needed.

```jsx
import { useState } from "react";

function AmountInput() {
  const [amount, setAmount] = useState("");

  const parsedAmount = Number(amount);

  const isValid =
    amount.trim() !== "" &&
    Number.isFinite(parsedAmount);

  return (
    <div>
      <input
        type="number"
        value={amount}
        onChange={event => setAmount(event.target.value)}
      />

      {isValid ? (
        <p>Total: {parsedAmount + 100}</p>
      ) : (
        <p>Please enter a valid amount</p>
      )}
    </div>
  );
}
```

### **Scenario 4: Division by zero**

```js
function calculatePercentage(value, total) {
  return (value / total) * 100;
}

console.log(calculatePercentage(50, 0)); // Infinity
console.log(calculatePercentage(0, 0));  // NaN
```

A safe implementation:

```js
function calculatePercentage(value, total) {
  if (
    !Number.isFinite(value) ||
    !Number.isFinite(total) ||
    total === 0
  ) {
    return null;
  }

  return (value / total) * 100;
}

console.log(calculatePercentage(50, 0));   // null
console.log(calculatePercentage(50, 200)); // 25
```

Notice that the function returns `null` to indicate that a percentage cannot be calculated.

### **Scenario 5: Sorting numbers incorrectly**

```js
const values = [10, 5, 100, 25];

values.sort();

console.log(values);
// [10, 100, 25, 5]
```

By default, `sort()` compares string representations.

Correct numeric sorting:

```js
const values = [10, 5, 100, 25];

values.sort((a, b) => a - b);

console.log(values);
// [5, 10, 25, 100]
```

If the input array may contain invalid values, validate or normalize it before sorting.

## **9. A reusable numeric validation utility**

In enterprise React applications, it is useful to centralize numeric validation.

```js
function validateNumber(value) {
  if (value === null || value === undefined || value === "") {
    return {
      valid: false,
      message: "Value is required"
    };
  }

  const parsedValue = Number(value);

  if (!Number.isFinite(parsedValue)) {
    return {
      valid: false,
      message: "Please enter a valid number"
    };
  }

  return {
    valid: true,
    value: parsedValue
  };
}

console.log(validateNumber("100"));
// { valid: true, value: 100 }

console.log(validateNumber("abc"));
// { valid: false, message: "Please enter a valid number" }

console.log(validateNumber(""));
// { valid: false, message: "Value is required" }
```

This utility distinguishes between:

- Missing input.
- Invalid numeric input.
- Valid numeric input.

For financial applications, additional validation may be necessary for decimal precision, minimum/maximum values, currency rules, and safe integer limits.

## **10. Senior-level interview questions**

**NaN — interview quiz**

10/10 answered

**Q1. What is the output?**

console.log(typeof NaN);

undefined

NaN

number

object

**Correct answer: number**

NaN is a special value belonging to the Number type.

**Q2. What is the output?**

console.log(NaN === NaN);

true

false

undefined

TypeError

**Correct**

NaN is not equal to itself under strict equality.

**Q3. What is the output?**

console.log(isNaN('hello'));\
console.log(Number.isNaN('hello'));

true, true

false, false

true, false

false, true

**Correct answer: true, false**

Global isNaN coerces the string to a number; Number.isNaN does not.

**Q4. What is the output?**

console.log(Number.isFinite('100'));\
console.log(isFinite('100'));

true, true

false, true

true, false

false, false

**Correct answer: false, true**

Number.isFinite does not coerce; global isFinite does.

**Q5. What is the output?**

console.log(Number('100px'));\
console.log(parseInt('100px', 10));

100, 100

NaN, 100

100, NaN

NaN, NaN

**Correct answer: NaN, 100**

Number requires a complete numeric string, while parseInt accepts a valid integer prefix.

**Q6. What is the output?**

console.log(NaN || 10);\
console.log(NaN ?? 10);

NaN, NaN

10, 10

10, NaN

NaN, 10

**Correct**

NaN is falsy but not nullish.

**Q7. What is the output?**

console.log(0 / 0);\
console.log(10 / 0);

0, 0

NaN, Infinity

Infinity, NaN

NaN, NaN

**Correct answer: NaN, Infinity**

Zero divided by zero is NaN; a positive number divided by positive zero is Infinity.

**Q8. What is the output?**

console.log(Number(''));\
console.log(parseInt(''));

NaN, NaN

0, 0

0, NaN

NaN, 0

**Correct answer: 0, NaN**

Number converts an empty string to zero; parseInt finds no valid integer prefix.

**Q9. What is the output?**

console.log(Boolean(NaN));

true

false

undefined

TypeError

**Correct**

NaN is one of JavaScript's falsy values.

**Q10. Which is the best way to check that a parsed input is a finite number?**

const value = Number(input);

if (value)

if (!isNaN(input))

if (Number.isFinite(value))

if (value !== undefined)

**Correct answer: if (Number.isFinite(value))**

Number.isFinite validates that the converted value is a finite Number and does not coerce again.

