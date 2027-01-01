Your `isLeapYear()` implementation is **correct**. It follows the Gregorian calendar leap-year rules.

## **1. Problem Statement**

Determine whether a given year is a leap year.

A year is a leap year when:

1. It is divisible by **400**, OR
2. It is divisible by **4** but **not divisible by 100**.

Otherwise, it is not a leap year.

## **2. Your Code**

```javascript
const isLeapYear = (year) => {
  // Divisible by 400
  if (year % 400 === 0) {
    return true;
  }

  // Divisible by 4 but not by 100
  if (year % 4 === 0 && year % 100 !== 0) {
    return true;
  }

  return false;
};
```

## **3. Input and Output**

```javascript
console.log(isLeapYear(1888)); // true
console.log(isLeapYear(2020)); // true
console.log(isLeapYear(2019)); // false
console.log(isLeapYear(1900)); // false
console.log(isLeapYear(2000)); // true
```

## **4. Simplified Implementation**

You can combine both conditions into one Boolean expression:

```javascript
const isLeapYear = (year) => {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
};
```

Or use an implicit return:

```javascript
const isLeapYear = (year) =>
  year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
```

## **5. Dry Run**

| Year | Divisible by 4 | Divisible by 100 | Divisible by 400 | Result  |
| ---- | -------------- | ---------------- | ---------------- | ------- |
| 1888 | Yes            | No               | No               | `true`  |
| 2020 | Yes            | No               | No               | `true`  |
| 2019 | No             | No               | No               | `false` |
| 1900 | Yes            | Yes              | No               | `false` |
| 2000 | Yes            | Yes              | Yes              | `true`  |

**Important interview concept:** A year divisible by 100 is not automatically a leap year. It must also be divisible by 400.

## **6. Complexity Analysis**

- **Time Complexity:** O(1) — a constant number of arithmetic operations.
- **Space Complexity:** O(1) — no additional data structures.

## **7. Interview Follow-up Questions**

1. Why is 1900 not a leap year, but 2000 is?
2. What is the difference between `%` and `/` in JavaScript?
3. How would you validate that the input is a valid integer year?
4. What happens if the input is `2020.5`, `NaN`, or `Infinity`?
5. Can you implement this using a single expression?
6. How would you test this function using Jest?
7. What is the difference between a leap year and a leap day?
8. How would you handle negative years or years outside the Gregorian calendar?

# **Leap Year – 8 JavaScript Interview Follow-up Questions**

## **1. Why is 1900 not a leap year, but 2000 is?**

The Gregorian calendar follows three rules:

1. A year divisible by 400 is a leap year.
2. A year divisible by 100 but not 400 is not a leap year.
3. A year divisible by 4 but not 100 is a leap year.

| Year | Divisible by 4 | Divisible by 100 | Divisible by 400 | Leap year? |
| ---- | -------------- | ---------------- | ---------------- | ---------- |
| 1900 | Yes            | Yes              | No               | No         |
| 2000 | Yes            | Yes              | Yes              | Yes        |
| 2020 | Yes            | No               | No               | Yes        |
| 2024 | Yes            | No               | No               | Yes        |
| 2025 | No             | No               | No               | No         |

**Why these special rules?**

A solar year is approximately 365.2422 days, not exactly 365 days.

Adding an extra day every four years slightly overcorrects the calendar. The century and 400-year rules help compensate for this difference.

## **2. What is the difference between&#x20;**`%`**&#x20;and&#x20;**`/`**&#x20;in JavaScript?**

Both are arithmetic operators, but they perform different operations.

- `/` – Division operator.
- `%` – Remainder operator.

```javascript
console.log(10 / 4); // 2.5
console.log(10 % 4); // 2

console.log(12 / 4); // 3
console.log(12 % 4); // 0
```

For leap-year validation, `%` is useful because a remainder of zero means the year is evenly divisible by that number.

```javascript
const year = 2024;

console.log(year % 4 === 0); // true
console.log(year % 100 === 0); // false
console.log(year % 400 === 0); // false
```

**Interview point:** JavaScript `%` is technically the remainder operator, not the mathematical modulo operator. For negative operands, the result can be negative.

```javascript
console.log(-10 % 4); // -2
```

## **3. How would you validate that the input is a valid integer year?**

Use `Number.isInteger()` and check the allowed year range.

For a positive Gregorian calendar year:

```javascript
const isLeapYear = (year) => {
  if (!Number.isInteger(year) || year < 1) {
    return false;
  }

  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
};

console.log(isLeapYear(2024)); // true
console.log(isLeapYear(2025)); // false
console.log(isLeapYear(0)); // false
console.log(isLeapYear(-4)); // false
console.log(isLeapYear(2020.5)); // false
```

Why `Number.isInteger()`?

```javascript
console.log(Number.isInteger(2024)); // true
console.log(Number.isInteger(2024.5)); // false
console.log(Number.isInteger(NaN)); // false
console.log(Number.isInteger(Infinity)); // false
```

Unlike global `isNaN()`, `Number.isInteger()` does not coerce strings into numbers.

```javascript
console.log(Number.isInteger("2024")); // false
```

## **4. What happens if the input is&#x20;**`2020.5`**,&#x20;**`NaN`**, or&#x20;**`Infinity`**?**

Consider your original implementation:

```javascript
const isLeapYear = (year) => {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
};
```

| Input      | Result  | Reason                                    |
| ---------- | ------- | ----------------------------------------- |
| `2020.5`   | `false` | Not divisible evenly by 4                 |
| `NaN`      | `false` | Arithmetic comparisons with NaN are false |
| `Infinity` | `false` | Remainder with Infinity produces NaN      |
| `2020`     | `true`  | Valid leap year                           |
| `"2020"`   | `true`  | `%` converts numeric strings to numbers   |

The last example is important: JavaScript performs implicit type conversion with `%`.

**Recommended:** Validate the input with `Number.isInteger()` before checking leap-year rules.

## **5. Can you implement this using a single expression?**

Yes. Use a logical OR (`||`) and logical AND (`&&`).

```javascript
const isLeapYear = (year) =>
  Number.isInteger(year) &&
  year >= 1 &&
  (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0));
```

This is a single-expression implementation.

JavaScript short-circuit evaluation ensures that the leap-year conditions are evaluated only after the input validation succeeds.

Examples:

```javascript
console.log(isLeapYear(2000)); // true
console.log(isLeapYear(1900)); // false
console.log(isLeapYear(2024)); // true
console.log(isLeapYear(2025)); // false
console.log(isLeapYear("2024")); // false
```

## **6. How would you test this function using Jest?**

First, create the function:

`leapYear.js`

```javascript
const isLeapYear = (year) =>
  Number.isInteger(year) &&
  year >= 1 &&
  (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0));

module.exports = isLeapYear;
```

Then write the tests:

`leapYear.test.js`

```javascript
const isLeapYear = require("./leapYear");

describe("isLeapYear", () => {
  test("returns true for years divisible by 400", () => {
    expect(isLeapYear(2000)).toBe(true);
    expect(isLeapYear(2400)).toBe(true);
  });

  test("returns false for years divisible by 100 but not 400", () => {
    expect(isLeapYear(1900)).toBe(false);
    expect(isLeapYear(2100)).toBe(false);
  });

  test("returns true for years divisible by 4 but not 100", () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2020)).toBe(true);
  });

  test("returns false for non-leap years", () => {
    expect(isLeapYear(2019)).toBe(false);
    expect(isLeapYear(2025)).toBe(false);
  });

  test("rejects invalid inputs", () => {
    expect(isLeapYear(2020.5)).toBe(false);
    expect(isLeapYear("2024")).toBe(false);
    expect(isLeapYear(NaN)).toBe(false);
    expect(isLeapYear(Infinity)).toBe(false);
    expect(isLeapYear(null)).toBe(false);
    expect(isLeapYear(undefined)).toBe(false);
  });

  test("rejects zero and negative years", () => {
    expect(isLeapYear(0)).toBe(false);
    expect(isLeapYear(-4)).toBe(false);
  });
});
```

Run:

```bash
npx jest leapYear.test.js
```

**Senior interview point:** Test boundary conditions and exceptional inputs, not just ordinary leap and non-leap years.

## **7. What is the difference between a leap year and a leap day?**

- **Leap year:** A calendar year containing 366 days instead of 365.
- **Leap day:** February 29, the additional calendar day in a leap year.

[What a Leap Year Is, and How to Calculate It / 5-Minute Crafts](https://images.openai.com/static-rsc-4/YVHD-bVwvBc_ervkXgw9qYszAs0uiL4k4Lqd_Bl79EvfwSjKqbuez8J6KhEK4fik8JmC1dsWzeP-g9C-BZwAqnLdb24spsbyfp1xWLQnoZ5-cdh-GqT4Ph6dzjcLuJesIhevLHpPFQxBJp1xfbPU9oBCE205Nv9DQ3XyqpY7U7U?purpose=inline)

Example:

| Year | February days | Total days |
| ---- | ------------- | ---------- |
| 2023 | 28            | 365        |
| 2024 | 29            | 366        |
| 2025 | 28            | 365        |
| 2028 | 29            | 366        |

The leap day is added to February to keep the calendar aligned with Earth's orbit around the Sun.

## **8. How would you handle negative years or years outside the Gregorian calendar?**

First, define the calendar convention.

For ordinary business applications, a reasonable approach is to accept positive integer years only:

```javascript
const isLeapYear = (year) => {
  if (!Number.isInteger(year) || year < 1) {
    throw new TypeError("Year must be a positive integer");
  }

  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
};
```

Example:

```javascript
console.log(isLeapYear(2024)); // true

console.log(isLeapYear(1900)); // false

console.log(isLeapYear(-4)); // Throws TypeError
```

### **What about negative years?**

The Gregorian leap-year formula can mathematically be extended to negative integer years using divisibility rules.

However, historical calendar systems may use different conventions:

- Gregorian calendar: leap-year rules described above.
- Julian calendar: every year divisible by 4 is a leap year.
- Historical dates: calendar adoption and year numbering differ across regions.

Therefore, do not assume that the Gregorian formula applies to every historical date.

## **Final optimized implementation**

For a typical JavaScript interview, I would use this version:

```javascript
const isLeapYear = (year) => {
  if (!Number.isInteger(year) || year < 1) {
    return false;
  }

  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
};

console.log(isLeapYear(2000)); // true
console.log(isLeapYear(1900)); // false
console.log(isLeapYear(2024)); // true
console.log(isLeapYear(2025)); // false
console.log(isLeapYear(2020.5)); // false
console.log(isLeapYear("2024")); // false
```

**Complexity**

| Complexity      | Value |
| --------------- | ----- |
| Time            | O(1)  |
| Auxiliary Space | O(1)  |

**Key interview takeaway:** The important part is not just remembering divisibility by 4. It is correctly handling century years using the divisibility-by-400 exception.
