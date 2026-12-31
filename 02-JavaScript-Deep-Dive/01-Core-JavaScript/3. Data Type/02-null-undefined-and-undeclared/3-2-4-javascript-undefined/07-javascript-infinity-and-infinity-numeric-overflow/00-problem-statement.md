# **JavaScript **`Infinity`** and **`-Infinity`** — Numeric Overflow, Floating-Point Precision, and Financial Calculation Pitfalls**

In JavaScript, `Infinity` and `-Infinity` are special numeric values representing positive and negative infinity.

They belong to the `Number` type and are commonly produced by division by zero, numeric overflow, and certain mathematical operations.

Understanding them is important when working with API calculations, financial applications, percentages, balances, and large numeric values.

## **1. What are **`Infinity`** and **`-Infinity`**?**

JavaScript provides three important special numeric values:

| Value       | Meaning                    |
| ----------- | -------------------------- |
| `Infinity`  | Positive infinity          |
| `-Infinity` | Negative infinity          |
| `NaN`       | Not a valid numeric result |

```js
console.log(typeof Infinity);  // "number"
console.log(typeof -Infinity); // "number"
console.log(typeof NaN);       // "number"
```

These are not separate JavaScript data types. All three belong to the `Number` type.

### **Basic examples**

```js
console.log(10 / 0);   // Infinity
console.log(-10 / 0);  // -Infinity
console.log(10 / -0);  // -Infinity
console.log(-10 / -0); // Infinity

console.log(0 / 0);    // NaN
```

**Important:** Division by zero does not throw an error in JavaScript when using Number values. It produces `Infinity`, `-Infinity`, or `NaN`, depending on the operands.

## **2. How does JavaScript produce Infinity?**

### **A. Division by zero**

```js
console.log(100 / 0);   // Infinity
console.log(-100 / 0);  // -Infinity

console.log(0 / 0);     // NaN
console.log(0 / -0);    // NaN
```

Why?

- Positive number divided by positive zero produces `Infinity`.
- Negative number divided by positive zero produces `-Infinity`.
- Zero divided by zero produces `NaN`.

### **B. Numeric overflow**

JavaScript uses IEEE 754 double-precision floating-point numbers for its standard `Number` type.

When a calculation exceeds the largest representable finite Number, the result can become `Infinity` or `-Infinity`.

```js
console.log(Number.MAX_VALUE);
// Approximately 1.7976931348623157e+308

console.log(Number.MAX_VALUE * 2);
// Infinity

console.log(-Number.MAX_VALUE * 2);
// -Infinity
```

This is called **numeric overflow**.

### **C. Mathematical operations**

```js
console.log(Math.pow(10, 309));
// Infinity

console.log(Math.exp(1000));
// Infinity

console.log(1 / 0);
// Infinity

console.log(-1 / 0);
// -Infinity
```

These calculations exceed the finite range of JavaScript Number values or otherwise produce infinity.

## **3. **`Number.MAX_VALUE`** vs **`Number.MAX_SAFE_INTEGER`

These two constants are frequently confused in JavaScript interviews.

| Property                  | Value                                   | Meaning                                                                                      |
| ------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------- |
| `Number.MAX_VALUE`        | Approximately `1.7976931348623157e+308` | Largest finite positive Number                                                               |
| `Number.MIN_VALUE`        | Approximately `5e-324`                  | Smallest positive Number greater than zero                                                   |
| `Number.MAX_SAFE_INTEGER` | `9007199254740991`                      | Largest integer that JavaScript can represent exactly and distinguish from adjacent integers |
| `Number.MIN_SAFE_INTEGER` | `-9007199254740991`                     | Smallest safe integer                                                                        |

### **Example 1: **`Number.MAX_VALUE`

```js
console.log(Number.MAX_VALUE);
// 1.7976931348623157e+308

console.log(Number.MAX_VALUE + 1);
// 1.7976931348623157e+308

console.log(Number.MAX_VALUE * 2);
// Infinity
```

Adding `1` does not change the result because `1` is too small to affect this enormous floating-point value.

### **Example 2: **`Number.MAX_SAFE_INTEGER`

```js
console.log(Number.MAX_SAFE_INTEGER);
// 9007199254740991

console.log(Number.MAX_SAFE_INTEGER + 1);
// 9007199254740992

console.log(Number.MAX_SAFE_INTEGER + 2);
// 9007199254740992
```

Notice that two different mathematical integers can produce the same JavaScript Number.

This means integer precision is no longer guaranteed beyond the safe integer range.

### **Checking safe integers**

```js
console.log(Number.isSafeInteger(100));
// true

console.log(Number.isSafeInteger(Number.MAX_SAFE_INTEGER));
// true

console.log(Number.isSafeInteger(Number.MAX_SAFE_INTEGER + 1));
// false

console.log(Number.isInteger(9007199254740992));
// true
```

**Important interview distinction:**

`Number.isInteger()` checks whether a Number has an integer value.

`Number.isSafeInteger()` additionally checks whether it is within the safe integer range.

## **4. Positive and negative Infinity behavior**

JavaScript supports arithmetic operations involving infinity.

```js
console.log(Infinity + 100);
// Infinity

console.log(Infinity - 100);
// Infinity

console.log(Infinity * 10);
// Infinity

console.log(Infinity / 10);
// Infinity

console.log(-Infinity * 10);
// -Infinity
```

### **Important edge cases**

```js
console.log(Infinity + Infinity);
// Infinity

console.log(Infinity - Infinity);
// NaN

console.log(Infinity * 0);
// NaN

console.log(Infinity / Infinity);
// NaN

console.log(100 / Infinity);
// 0

console.log(-100 / Infinity);
// -0
```

Why does `Infinity - Infinity` produce `NaN`?

Because subtracting two infinite values does not produce a uniquely defined finite or infinite result under IEEE 754 arithmetic.

### **Comparison behavior**

```js
console.log(Infinity > 1000000);
// true

console.log(-Infinity < -1000000);
// true

console.log(Infinity > -Infinity);
// true

console.log(Infinity === Infinity);
// true

console.log(-Infinity === Infinity);
// false
```

Unlike `NaN`, infinity is equal to itself.

## **5. How to detect Infinity and finite numbers**

JavaScript provides useful Number methods.

### **A. **`Number.isFinite()`

Checks whether a value is a finite Number.

```js
console.log(Number.isFinite(100));
// true

console.log(Number.isFinite(Infinity));
// false

console.log(Number.isFinite(-Infinity));
// false

console.log(Number.isFinite(NaN));
// false

console.log(Number.isFinite("100"));
// false
```

It does not perform type coercion.

### **B. Global **`isFinite()`

The global function converts the value to a Number before checking.

```js
console.log(isFinite(100));
// true

console.log(isFinite("100"));
// true

console.log(isFinite(null));
// true

console.log(isFinite("hello"));
// false

console.log(isFinite(Infinity));
// false
```

### **Comparison**

| Input       | `Number.isFinite()` | `isFinite()` |
| ----------- | ------------------- | ------------ |
| `100`       | true                | true         |
| `"100"`     | false               | true         |
| `null`      | false               | true         |
| `""`        | false               | true         |
| `NaN`       | false               | false        |
| `Infinity`  | false               | false        |
| `-Infinity` | false               | false        |

**Interview recommendation:** Prefer `Number.isFinite()` when validating values that should already be Numbers.

### **C. **`Number.isNaN()`** vs **`Number.isFinite()`

```js
console.log(Number.isNaN(NaN));
// true

console.log(Number.isFinite(NaN));
// false

console.log(Number.isNaN(Infinity));
// false

console.log(Number.isFinite(Infinity));
// false
```

`Number.isNaN()` detects only NaN.

`Number.isFinite()` rejects NaN, positive infinity, and negative infinity.

## **6. Floating-point precision in JavaScript**

JavaScript's standard `Number` type uses IEEE 754 binary64 floating-point representation.

Some decimal fractions cannot be represented exactly in binary.

For example:

```js
console.log(0.1 + 0.2);
// 0.30000000000000004

console.log(0.1 + 0.2 === 0.3);
// false
```

Why?

The decimal values `0.1` and `0.2` have repeating binary representations. JavaScript stores their nearest representable binary64 values.

When they are added, the result is slightly different from the exact decimal value `0.3`.

### **Another example**

```js
console.log(0.3 - 0.2);
// 0.09999999999999998

console.log(0.7 + 0.1);
// 0.7999999999999999
```

This is not a JavaScript bug. It is a consequence of binary floating-point representation.

