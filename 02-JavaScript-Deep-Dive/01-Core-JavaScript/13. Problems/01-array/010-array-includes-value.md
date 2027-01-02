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

# **JavaScript –&#x20;**`array-includes-value`

Your examples demonstrate two different ways to check whether an array contains a value:

1. `includes()` – checks whether an array contains a value using **SameValueZero** equality.
2. `some()` with a custom comparison – checks whether at least one object matches a condition.

Let's review both and cover the interview concepts.

## **1. Problem Statement**

Determine whether an array contains a particular value.

- For primitive values, use `includes()`.
- For objects, use `some()` with a comparison function when you want to compare object contents rather than references.

## **2. Checking primitive values using&#x20;**`includes()`

Your code:

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.includes(3)); // true
console.log(numbers.includes(6)); // false
console.log(numbers.includes(3, 3)); // false
```

### **How does&#x20;**`includes()`**&#x20;work?**

Syntax:

```javascript
array.includes(searchElement, fromIndex);
```

| Parameter       | Description                            |
| --------------- | -------------------------------------- |
| `searchElement` | Value to search for                    |
| `fromIndex`     | Optional starting index; defaults to 0 |

Example:

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.includes(3)); // true
console.log(numbers.includes(3, 2)); // true
console.log(numbers.includes(3, 3)); // false
```

**Why does&#x20;**`numbers.includes(3, 3)`**&#x20;return false?**

Because searching starts at index `3`, not index `0`.

**Array index visualization**

**1**

Index 0

**2**

Index 1

**3**

Index 2

**4**

Index 3

**5**

Index 4

Starting at index 3 skips indices 0, 1 and 2. The value 3 is at index 2.

Negative `fromIndex` counts from the end:

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.includes(3, -3)); // true
console.log(numbers.includes(3, -2)); // false
```

## **3. Checking objects using&#x20;**`some()`

Your code:

```javascript
const items = [{ a: 1 }, { a: 2 }, { a: 3 }];

const equals = (firstObject, secondObject) =>
  Object.keys(firstObject).every((key) => firstObject[key] === secondObject[key]);

console.log(items.some((currentItem) => equals(currentItem, { a: 2 }))); // true

console.log(items.some((currentItem) => equals(currentItem, { a: 4 }))); // false
```

### **Why not use&#x20;**`includes()`**&#x20;for objects?**

JavaScript compares objects by reference, not by their contents.

```javascript
const items = [{ a: 1 }, { a: 2 }];

console.log(items.includes({ a: 2 })); // false
```

Although both objects contain `{ a: 2 }`, they are different object references.

```javascript
const targetObject = { a: 2 };

const items = [targetObject];

console.log(items.includes(targetObject)); // true
```

### **How does&#x20;**`some()`**&#x20;work?**

`some()` returns `true` when at least one element satisfies the callback condition.

Syntax:

```javascript
array.some(callback);
```

Example:

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.some((currentNumber) => currentNumber > 3)); // true
console.log(numbers.some((currentNumber) => currentNumber > 10)); // false
```

It short-circuits after finding the first matching element.

## **4. Important issue with your&#x20;**`equals()`**&#x20;function**

Your implementation works for the supplied simple objects, but it has an edge case.

```javascript
const equals = (firstObject, secondObject) =>
  Object.keys(firstObject).every((key) => firstObject[key] === secondObject[key]);

console.log(equals({ a: 1 }, { a: 1, b: 2 }));
// true
```

This returns `true` even though the second object has an additional property.

Why? Because `Object.keys(firstObject)` only checks the keys in the first object.

### **Improved shallow equality**

```javascript
const equals = (firstObject, secondObject) => {
  if (firstObject === secondObject) return true;

  if (
    firstObject === null ||
    secondObject === null ||
    typeof firstObject !== "object" ||
    typeof secondObject !== "object"
  ) {
    return false;
  }

  const firstKeys = Object.keys(firstObject);
  const secondKeys = Object.keys(secondObject);

  if (firstKeys.length !== secondKeys.length) {
    return false;
  }

  return firstKeys.every(
    (key) => Object.hasOwn(secondObject, key) && firstObject[key] === secondObject[key],
  );
};
```

Test it:

```javascript
console.log(equals({ a: 1 }, { a: 1 })); // true
console.log(equals({ a: 1 }, { a: 2 })); // false
console.log(equals({ a: 1 }, { a: 1, b: 2 })); // false
console.log(equals({ a: 1, b: 2 }, { b: 2, a: 1 })); // true
```

This is a **shallow equality** comparison. Nested objects are still compared by reference.

```javascript
console.log(equals({ user: { id: 1 } }, { user: { id: 1 } })); // false
```

## **5. Alternative: Find an object by a specific property**

In real applications, comparing objects by a unique identifier is often preferable.

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Alex" },
];

const exists = users.some((user) => user.id === 2);

console.log(exists); // true
```

If you want the matching object rather than a Boolean, use `find()`:

```javascript
const user = users.find((user) => user.id === 2);

console.log(user);
// { id: 2, name: "David" }
```

## **6. Difference between&#x20;**`includes()`**,&#x20;**`some()`**, and&#x20;**`find()`

| Method       | Returns              | Purpose                                       |
| ------------ | -------------------- | --------------------------------------------- |
| `includes()` | Boolean              | Check for a specific value                    |
| `some()`     | Boolean              | Check whether any element matches a condition |
| `find()`     | Element or undefined | Return the first matching element             |
| `filter()`   | Array                | Return all matching elements                  |

Example:

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.includes(3));
// true

console.log(numbers.some((currentNumber) => currentNumber > 3));
// true

console.log(numbers.find((currentNumber) => currentNumber > 3));
// 4

console.log(numbers.filter((currentNumber) => currentNumber > 3));
// [4, 5]
```

## **7. Edge cases to remember**

```javascript
// NaN comparison
console.log([NaN].includes(NaN)); // true

// Positive and negative zero
console.log([0].includes(-0)); // true

// Sparse arrays
console.log([1, , 3].includes(undefined)); // true

// Empty array
console.log([].includes(1)); // false

// Object reference comparison
const targetObject = { id: 1 };
console.log([targetObject].includes({ id: 1 })); // false

// Duplicate values
console.log([1, 2, 2, 3].includes(2)); // true
```

**Important:** `includes()` uses SameValueZero equality. It can find `NaN`, unlike `indexOf()`.

## **8. Complexity Analysis**

Let `n` be the number of array elements and `k` the number of properties in an object.

| Operation                               | Time complexity | Auxiliary space |
| --------------------------------------- | --------------- | --------------- |
| `includes()`                            | O(n)            | O(1)            |
| `some()` with primitive comparison      | O(n)            | O(1)            |
| `some()` with shallow object comparison | O(n × k)        | O(k)            |
| `find()`                                | O(n)            | O(1)            |

The object comparison may stop early when a mismatch is found.

## **9. Interview follow-up questions**

**Practice questions**

10 JavaScript interview questionsHide questions

1. Why does includes(NaN) return true, but indexOf(NaN) return -1?
2. What is SameValueZero equality?
3. Why does includes() compare objects by reference?
4. How would you implement includes() without using built-in array methods?
5. How would you implement deep equality for nested objects?
6. How would you check whether an array contains an object based on its id?
7. What is the difference between some(), every(), find(), and filter()?
8. How does includes() behave with sparse arrays?
9. How would you optimize repeated membership checks on a large array?
10. What is the difference between Object.keys(), Object.values(), and Object.entries()?

**My recommendation:** Understand `includes()` for primitive membership, `some()` for conditional membership, and object reference equality. These three concepts are frequently tested together in JavaScript interviews.

# **JavaScript Array&#x20;**`includes()`**&#x20;– 10 Interview Follow-up Questions**

Let's cover all 10 questions with examples, implementations, edge cases, and complexity analysis.

## **1. Why does&#x20;**`includes(NaN)`**&#x20;return true, but&#x20;**`indexOf(NaN)`**&#x20;return -1?**

Because these methods use different equality algorithms.

- `includes()` uses **SameValueZero**.
- `indexOf()` uses **Strict Equality Comparison (**`===`**)**.

In JavaScript, `NaN` is not equal to itself.

```javascript
console.log(NaN === NaN); // false

const sampleValues = [1, 2, NaN, 4];

console.log(sampleValues.includes(NaN)); // true
console.log(sampleValues.indexOf(NaN)); // -1
```

`includes()` specifically handles `NaN` as equal to `NaN`.

**Interview takeaway:** Use `includes()` when you need to check for `NaN` in an array.

## **2. What is SameValueZero equality?**

SameValueZero is an equality algorithm used by JavaScript methods such as:

- `Array.prototype.includes()`
- `Set`
- `Map` keys

It treats `NaN` as equal to itself and considers positive zero and negative zero equal.

| Comparison      | SameValueZero |
| --------------- | ------------- |
| `1` and `1`     | true          |
| `NaN` and `NaN` | true          |
| `+0` and `-0`   | true          |
| `1` and `"1"`   | false         |
| `{}` and `{}`   | false         |

You can implement SameValueZero like this:

```javascript
function sameValueZero(firstValue, secondValue) {
  return (
    firstValue === secondValue ||
    (firstValue !== firstValue && secondValue !== secondValue)
  );
}

console.log(sameValueZero(1, 1)); // true
console.log(sameValueZero(NaN, NaN)); // true
console.log(sameValueZero(+0, -0)); // true
console.log(sameValueZero(1, "1")); // false
```

Why does this work?

```javascript
firstValue !== firstValue;
```

This condition is true only when `firstValue` is `NaN`.

## **3. Why does&#x20;**`includes()`**&#x20;compare objects by reference?**

JavaScript objects are reference types.

When you create an object, the variable stores a reference to that object rather than comparing its properties automatically.

```javascript
const firstObject = { id: 1 };
const secondObject = { id: 1 };

console.log(firstObject === secondObject); // false
```

Although their properties are identical, they are separate objects.

Now consider:

```javascript
const firstObject = { id: 1 };
const secondObject = firstObject;

console.log(firstObject === secondObject); // true

const objects = [firstObject];

console.log(objects.includes(secondObject)); // true
```

Both variables refer to the same object.

**Reference comparison**

When two variables point to the same object, reference equality is true. Separately created objects are not equal.

## **4. How would you implement&#x20;**`includes()`**&#x20;without using built-in array methods?**

We can use a simple `for` loop and SameValueZero equality.

```javascript
function customIncludes(items, searchElement, fromIndex = 0) {
  const arrayLength = items.length;

  let startIndex = Math.trunc(Number(fromIndex) || 0);

  if (startIndex < 0) {
    startIndex = Math.max(arrayLength + startIndex, 0);
  }

  for (let index = startIndex; index < arrayLength; index++) {
    if (
      items[index] === searchElement ||
      (items[index] !== items[index] && searchElement !== searchElement)
    ) {
      return true;
    }
  }

  return false;
}
```

Test:

```javascript
const sampleValues = [1, 2, NaN, 4, 5];

console.log(customIncludes(sampleValues, 2)); // true
console.log(customIncludes(sampleValues, NaN)); // true
console.log(customIncludes(sampleValues, 6)); // false
console.log(customIncludes(sampleValues, 2, 2)); // false
console.log(customIncludes(sampleValues, 4, -2)); // true
```

**Important:** This is an interview-level implementation for ordinary arrays. A fully specification-compatible polyfill must additionally handle nullish receivers, array-like objects, BigInt `fromIndex`, and other coercion details.

Complexity:

- Time: O(n)
- Space: O(1)

## **5. How would you implement deep equality for nested objects?**

Deep equality compares the contents of objects recursively rather than comparing only their references.

Example:

```javascript
const firstPerson = {
  name: "John",
  address: {
    city: "Pune",
  },
};

const secondPerson = {
  name: "John",
  address: {
    city: "Pune",
  },
};

console.log(firstPerson === secondPerson); // false
```

Their contents are equal, but their references are different.

### **Recursive deep equality implementation**

The following implementation handles primitives, arrays, plain objects, and circular references.

```javascript
function deepEqual(firstValue, secondValue, visitedPairs = new WeakMap()) {
  if (Object.is(firstValue, secondValue)) {
    return true;
  }

  if (
    firstValue === null ||
    secondValue === null ||
    typeof firstValue !== "object" ||
    typeof secondValue !== "object"
  ) {
    return false;
  }

  if (Array.isArray(firstValue) !== Array.isArray(secondValue)) {
    return false;
  }

  if (
    Object.getPrototypeOf(firstValue) !== Object.getPrototypeOf(secondValue)
  ) {
    return false;
  }

  if (visitedPairs.has(firstValue)) {
    return visitedPairs.get(firstValue) === secondValue;
  }

  visitedPairs.set(firstValue, secondValue);

  const firstKeys = Reflect.ownKeys(firstValue);
  const secondKeys = Reflect.ownKeys(secondValue);

  if (firstKeys.length !== secondKeys.length) {
    return false;
  }

  for (const key of firstKeys) {
    if (!Object.hasOwn(secondValue, key)) {
      return false;
    }

    if (!deepEqual(firstValue[key], secondValue[key], visitedPairs)) {
      return false;
    }
  }

  return true;
}
```

Test:

```javascript
const firstUser = {
  name: "John",
  address: {
    city: "Pune",
    country: "India",
  },
};

const secondUser = {
  name: "John",
  address: {
    city: "Pune",
    country: "India",
  },
};

console.log(deepEqual(firstUser, secondUser)); // true
```

Circular reference:

```javascript
const firstNode = { value: 1 };
firstNode.self = firstNode;

const secondNode = { value: 1 };
secondNode.self = secondNode;

console.log(deepEqual(firstNode, secondNode)); // true
```

**Limitations:** This is an illustrative deep comparator, not a complete replacement for a production equality library. Special handling is needed for `Date`, `RegExp`, `Map`, `Set`, typed arrays, property descriptors, and complex circular-reference graphs. Also, getters and proxies can execute code during property access.

Complexity: approximately O(n) time and O(n) auxiliary space for ordinary tree-shaped objects with n properties.

## **6. How would you check whether an array contains an object based on its&#x20;**`id`**?**

Use `some()`.

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Alex" },
];

const exists = users.some((user) => user.id === 2);

console.log(exists); // true
```

If you need the matching object, use `find()`:

```javascript
const user = users.find((user) => user.id === 2);

console.log(user);
// { id: 2, name: "David" }
```

### **Multiple property comparison**

```javascript
const exists = users.some((user) => user.id === 2 && user.name === "David");
```

### **Interview scenario: Repeated lookup**

If you perform many ID lookups, create a `Set`:

```javascript
const userIds = new Set(users.map((user) => user.id));

console.log(userIds.has(2)); // true
console.log(userIds.has(5)); // false
```

Complexity:

| Approach    | One lookup    | Build cost |
| ----------- | ------------- | ---------- |
| `some()`    | O(n)          | None       |
| `find()`    | O(n)          | None       |
| `Set.has()` | Expected O(1) | O(n)       |

## **7. What is the difference between&#x20;**`some()`**,&#x20;**`every()`**,&#x20;**`find()`**, and&#x20;**`filter()`**?**

All four methods accept callback functions, but their return values and purposes differ.

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.some((currentNumber) => currentNumber > 3));
// true

console.log(numbers.every((currentNumber) => currentNumber > 0));
// true

console.log(numbers.find((currentNumber) => currentNumber > 3));
// 4

console.log(numbers.filter((currentNumber) => currentNumber > 3));
// [4, 5]
```

### **Comparison**

| Method     | Return value                        | Stops early?                             |
| ---------- | ----------------------------------- | ---------------------------------------- |
| `some()`   | Boolean                             | Yes, when true                           |
| `every()`  | Boolean                             | Yes, when false                          |
| `find()`   | First matching element or undefined | Yes, when found                          |
| `filter()` | New array of matching elements      | No, normally visits all present elements |

### **Practical examples**

**some(): At least one user is an admin.**

```javascript
const users = [
  { name: "John", role: "user" },
  { name: "David", role: "admin" },
];

const hasAdmin = users.some((user) => user.role === "admin");
```

**every(): All users are active.**

```javascript
const allActive = users.every((user) => user.active === true);
```

**find(): Get the first matching user.**

```javascript
const admin = users.find((user) => user.role === "admin");
```

**filter(): Get all matching users.**

```javascript
const admins = users.filter((user) => user.role === "admin");
```

Remember:

- `some()` = OR-like condition.
- `every()` = AND-like condition.
- `find()` = first matching element.
- `filter()` = all matching elements.

## **8. How does&#x20;**`includes()`**&#x20;behave with sparse arrays?**

A sparse array contains empty slots (holes).

```javascript
const sparseArray = [1, , 3];

console.log(sparseArray.length); // 3
console.log(sparseArray[1]); // undefined
console.log(1 in sparseArray); // false
```

Interestingly:

```javascript
console.log(sparseArray.includes(undefined)); // true
```

Why?

`includes()` treats an empty slot as `undefined` during its search.

Compare this with `indexOf()`:

```javascript
console.log(sparseArray.indexOf(undefined)); // -1
```

`indexOf()` skips holes.

### **Comparison of array methods**

```javascript
const sparseArray = [1, , 3];

console.log(sparseArray.includes(undefined));
// true

console.log(sparseArray.indexOf(undefined));
// -1

console.log(sparseArray.some((currentValue) => currentValue === undefined));
// false

console.log(sparseArray.find((currentValue) => currentValue === undefined));
// undefined
```

Notice that `find()` visits holes, passing `undefined` to its callback. It returns `undefined` here, which is also the result when no matching element exists.

| Method       | Visits holes?                 |
| ------------ | ----------------------------- |
| `includes()` | Yes, treats as undefined      |
| `indexOf()`  | No                            |
| `some()`     | No                            |
| `every()`    | No                            |
| `find()`     | Yes                           |
| `filter()`   | No                            |
| `map()`      | No, preserves holes in result |

**Interview takeaway:** A hole and an explicitly stored `undefined` are different, even though reading either index produces `undefined`.

## **9. How would you optimize repeated membership checks on a large array?**

Suppose you have 100,000 user IDs and need to check membership repeatedly.

### **Approach 1: Using&#x20;**`includes()`

```javascript
const userIds = [101, 102, 103, 104, 105];

console.log(userIds.includes(103));
```

Each lookup can take O(n) time.

### **Approach 2: Using&#x20;**`Set`

```javascript
const userIds = [101, 102, 103, 104, 105];

const userIdSet = new Set(userIds);

console.log(userIdSet.has(103)); // true
console.log(userIdSet.has(200)); // false
```

Set lookup is expected O(1) on average.

### **Performance comparison**

Let:

- n = number of elements.
- q = number of membership queries.

| Approach                     | Total expected time |
| ---------------------------- | ------------------- |
| Repeated `includes()`        | O(q × n)            |
| Build Set + repeated `has()` | O(n + q)            |

Illustrative operation growth

Comparison for n = 100,000 and q = 10,000. These are operation-count estimates, not benchmark timings.

0250M500M750M1BRepeated includesSet build + lookup

**When should you use Set?**

- Large arrays.
- Repeated membership checks.
- Primitive values or object references.
- When preserving the original array is not required for lookup.

**Important:** `Set` does not perform deep object comparison.

```javascript
const objectSet = new Set([{ id: 1 }]);

console.log(objectSet.has({ id: 1 })); // false
```

For object IDs, use a Set of IDs:

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
];

const userIdSet = new Set(users.map((user) => user.id));

console.log(userIdSet.has(2)); // true
```

## **10. What is the difference between&#x20;**`Object.keys()`**,&#x20;**`Object.values()`**, and&#x20;**`Object.entries()`**?**

These methods extract different parts of an object's own enumerable string-keyed properties.

```javascript
const user = {
  id: 1,
  name: "John",
  city: "Pune",
};
```

### **Object.keys()**

Returns an array of property names.

```javascript
console.log(Object.keys(user));

// ["id", "name", "city"]
```

### **Object.values()**

Returns an array of property values.

```javascript
console.log(Object.values(user));

// [1, "John", "Pune"]
```

### **Object.entries()**

Returns an array of key-value pairs.

```javascript
console.log(Object.entries(user));

// [
//   ["id", 1],
//   ["name", "John"],
//   ["city", "Pune"]
// ]
```

### **Comparison**

| Method             | Returns         |
| ------------------ | --------------- |
| `Object.keys()`    | Keys            |
| `Object.values()`  | Values          |
| `Object.entries()` | Key-value pairs |

### **Practical examples**

**Using&#x20;**`Object.keys()`**&#x20;to count properties:**

```javascript
const propertyCount = Object.keys(user).length;

console.log(propertyCount); // 3
```

**Using&#x20;**`Object.values()`**&#x20;to calculate a total:**

```javascript
const prices = {
  apple: 100,
  banana: 50,
  orange: 75,
};

const totalPrice = Object.values(prices).reduce(
  (runningSum, price) => runningSum + price,
  0,
);

console.log(totalPrice); // 225
```

**Using&#x20;**`Object.entries()`**&#x20;to iterate over properties:**

```javascript
Object.entries(user).forEach(([propertyKey, propertyValue]) => {
  console.log(propertyKey, propertyValue);
});
```

Output:

```plaintext
id 1
name John
city Pune
```

### **Important edge cases**

```javascript
const sampleObject = {
  a: 1,
  b: 2,
};

Object.defineProperty(sampleObject, "hidden", {
  value: 3,
  enumerable: false,
});

const idSymbol = Symbol("id");
sampleObject[idSymbol] = 4;

console.log(Object.keys(sampleObject));
// ["a", "b"]

console.log(Object.values(sampleObject));
// [1, 2]

console.log(Object.entries(sampleObject));
// [["a", 1], ["b", 2]]
```

These methods exclude:

- Non-enumerable properties.
- Symbol-keyed properties.
- Inherited properties.

For symbol keys, use `Object.getOwnPropertySymbols()`.

For all own keys, including non-enumerable and symbol keys, use `Reflect.ownKeys()`.

# **Final interview revision sheet**

| Concept            | Remember                                    |
| ------------------ | ------------------------------------------- |
| `includes()`       | SameValueZero                               |
| `indexOf()`        | Strict equality                             |
| `NaN`              | SameValueZero considers NaN equal to itself |
| Objects            | Compared by reference                       |
| `some()`           | At least one matches                        |
| `every()`          | All must match                              |
| `find()`           | First matching element                      |
| `filter()`         | All matching elements                       |
| Sparse arrays      | `includes()` treats holes as undefined      |
| `Set`              | Efficient repeated membership checks        |
| `Object.keys()`    | Own enumerable string keys                  |
| `Object.values()`  | Own enumerable string-keyed values          |
| `Object.entries()` | Own enumerable string-keyed pairs           |

## **Practice challenge**

Try implementing these without using the corresponding built-in methods:

**JavaScript practice tracker**

0/8 completed

Implement customIncludes() with SameValueZero equality and fromIndex support.

Implement customSome() using a for loop.

Implement customEvery() using a for loop.

Implement customFind() that correctly visits sparse array holes.

Implement arrayContainsObjectById().

Implement shallowEqual() for arrays and plain objects.

Implement deepEqual() with circular-reference handling.

Convert an array of objects into a Map using each object's id.

Reset progress

**Senior interview tip:** Be prepared to explain not only what each array method returns, but also its equality semantics, short-circuit behavior, sparse-array handling, mutation behavior, and time complexity.

# **JavaScript Array Methods – 8 Custom Implementations**

We'll implement each function using JavaScript loops and core language features rather than relying on the corresponding built-in array methods.

For each implementation, we'll cover:

- Expected behavior
- Code implementation
- Example output
- Time and space complexity
- Important edge cases

## **1. Implement&#x20;**`customIncludes()`**&#x20;with SameValueZero and&#x20;**`fromIndex`

**Problem statement:** Check whether an array contains a given value, including `NaN`, with optional starting index support.

### **Implementation**

```javascript
function customIncludes(items, searchElement, fromIndex = 0) {
  if (items == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  const arrayLength = items.length >>> 0;

  let startIndex = Number(fromIndex);

  if (Number.isNaN(startIndex)) {
    startIndex = 0;
  }

  if (startIndex === Infinity) return false;
  if (startIndex === -Infinity) startIndex = 0;

  startIndex = Math.trunc(startIndex);

  if (startIndex < 0) {
    startIndex = Math.max(arrayLength + startIndex, 0);
  }

  for (let index = startIndex; index < arrayLength; index++) {
    const currentValue = items[index];

    // SameValueZero equality
    if (
      currentValue === searchElement ||
      (Number.isNaN(currentValue) && Number.isNaN(searchElement))
    ) {
      return true;
    }
  }

  return false;
}
```

### **Test cases**

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(customIncludes(numbers, 3)); // true
console.log(customIncludes(numbers, 6)); // false
console.log(customIncludes(numbers, 3, 3)); // false
console.log(customIncludes(numbers, 3, -3)); // true
console.log(customIncludes(numbers, 1, -2)); // false

console.log(customIncludes([NaN], NaN)); // true
console.log(customIncludes([0], -0)); // true
console.log(customIncludes([1, , 3], undefined)); // true
```

**Important:** `includes()` visits sparse array holes and treats them as `undefined`.

### **Complexity**

- Time: O(n)
- Space: O(1)

## **2. Implement&#x20;**`customSome()`**&#x20;using a for loop**

**Problem statement:** Return `true` if at least one array element satisfies the provided condition.

### **Implementation**

```javascript
function customSome(items, callback, thisArg) {
  if (items == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const arrayLength = items.length >>> 0;

  for (let index = 0; index < arrayLength; index++) {
    // Skip holes, but visit inherited indexed properties.
    if (index in items) {
      if (callback.call(thisArg, items[index], index, items)) {
        return true;
      }
    }
  }

  return false;
}
```

### **Test cases**

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(customSome(numbers, (currentNumber) => currentNumber > 3)); // true
console.log(customSome(numbers, (currentNumber) => currentNumber > 10)); // false
console.log(customSome(numbers, (currentNumber) => currentNumber === 3)); // true

console.log(customSome([], (currentNumber) => currentNumber > 0)); // false
```

### **Important behavior: Short-circuiting**

```javascript
customSome([1, 2, 3, 4], (currentNumber) => {
  console.log(currentNumber);
  return currentNumber === 2;
});
```

Output:

```plaintext
1
2
```

It stops immediately after finding the first match.

### **Complexity**

- Time: O(n) worst case
- Space: O(1)

## **3. Implement&#x20;**`customEvery()`**&#x20;using a for loop**

**Problem statement:** Return `true` only if every array element satisfies the provided condition.

### **Implementation**

```javascript
function customEvery(items, callback, thisArg) {
  if (items == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const arrayLength = items.length >>> 0;

  for (let index = 0; index < arrayLength; index++) {
    if (index in items) {
      if (!callback.call(thisArg, items[index], index, items)) {
        return false;
      }
    }
  }

  return true;
}
```

### **Test cases**

```javascript
const numbers = [2, 4, 6, 8];

console.log(customEvery(numbers, (currentNumber) => currentNumber % 2 === 0));
// true

console.log(customEvery(numbers, (currentNumber) => currentNumber > 5));
// false

console.log(customEvery([], (currentNumber) => currentNumber > 0));
// true
```

### **Why does an empty array return true?**

This is called _vacuous truth_.

There are no elements that violate the condition, so `every()` returns `true`.

### **Complexity**

- Time: O(n) worst case
- Space: O(1)

## **4. Implement&#x20;**`customFind()`**&#x20;that correctly visits sparse array holes**

**Problem statement:** Return the first element satisfying a condition. Unlike `some()` and `every()`, `find()` visits empty array slots and passes `undefined` to the callback.

### **Implementation**

```javascript
function customFind(items, callback, thisArg) {
  if (items == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const arrayLength = items.length >>> 0;

  for (let index = 0; index < arrayLength; index++) {
    // Do not skip holes.
    const currentValue = items[index];

    if (callback.call(thisArg, currentValue, index, items)) {
      return currentValue;
    }
  }

  return undefined;
}
```

### **Test cases**

```javascript
const numbers = [10, 20, 30, 40];

console.log(customFind(numbers, (currentNumber) => currentNumber > 20));
// 30

console.log(customFind(numbers, (currentNumber) => currentNumber > 100));
// undefined
```

### **Important: Sparse arrays**

```javascript
const sparseArray = [10, , 30];

console.log(1 in sparseArray); // false

customFind(sparseArray, (currentValue, index) => {
  console.log(index, currentValue);
  return currentValue === undefined;
});
```

Output:

```plaintext
0 10
1 undefined
```

The callback visits index `1`, even though it is a hole.

Compare:

| Method             | Visits holes? |
| ------------------ | ------------- |
| `customSome()`     | No            |
| `customEvery()`    | No            |
| `customFind()`     | Yes           |
| `customIncludes()` | Yes           |

**Complexity:**

- Time: O(n) worst case.
- Space: O(1).

## **5. Implement&#x20;**`arrayContainsObjectById()`

**Problem statement:** Check whether an array contains an object with a particular `id`.

### **Implementation**

```javascript
function arrayContainsObjectById(items, targetId) {
  if (!Array.isArray(items)) {
    throw new TypeError("Expected an array");
  }

  return items.some(
    (currentItem) =>
      currentItem !== null &&
      typeof currentItem === "object" &&
      Object.is(currentItem.id, targetId),
  );
}
```

We use `Object.is()` for ID comparison. This means `NaN` matches `NaN`, while `0` and `-0` are considered different.

If you prefer the usual strict equality behavior, replace `Object.is(currentItem.id, targetId)` with `currentItem.id === targetId`.

### **Test cases**

```javascript
const users = [
  { id: 101, name: "John" },
  { id: 102, name: "David" },
  { id: 103, name: "Alex" },
];

console.log(arrayContainsObjectById(users, 102));
// true

console.log(arrayContainsObjectById(users, 105));
// false

console.log(arrayContainsObjectById([], 101));
// false
```

### **Real-world example**

Checking whether a product already exists in a shopping cart:

```javascript
const cart = [
  { id: 1, name: "Laptop", quantity: 1 },
  { id: 2, name: "Mouse", quantity: 2 },
];

const productExists = arrayContainsObjectById(cart, 2);

console.log(productExists); // true
```

### **Alternative: Return the matching object**

```javascript
function findObjectById(items, targetId) {
  return items.find(
    (currentItem) =>
      currentItem !== null &&
      typeof currentItem === "object" &&
      currentItem.id === targetId,
  );
}

console.log(findObjectById(users, 102));
// { id: 102, name: "David" }
```

**Complexity:**

- Time: O(n).
- Space: O(1).

## **6. Implement&#x20;**`shallowEqual()`**&#x20;for arrays and plain objects**

**Problem statement:** Compare two arrays or plain objects by checking their own enumerable properties and comparing property values using `Object.is()`.

Shallow equality means nested objects are compared by reference, not recursively.

### **Implementation**

```javascript
function shallowEqual(firstValue, secondValue) {
  if (Object.is(firstValue, secondValue)) {
    return true;
  }

  if (
    firstValue === null ||
    secondValue === null ||
    typeof firstValue !== "object" ||
    typeof secondValue !== "object"
  ) {
    return false;
  }

  const isFirstArray = Array.isArray(firstValue);
  const isSecondArray = Array.isArray(secondValue);

  if (isFirstArray !== isSecondArray) {
    return false;
  }

  if (!isFirstArray) {
    const firstPrototype = Object.getPrototypeOf(firstValue);
    const secondPrototype = Object.getPrototypeOf(secondValue);

    const isFirstPlainObject =
      firstPrototype === Object.prototype || firstPrototype === null;

    const isSecondPlainObject =
      secondPrototype === Object.prototype || secondPrototype === null;

    if (
      !isFirstPlainObject ||
      !isSecondPlainObject ||
      firstPrototype !== secondPrototype
    ) {
      return false;
    }
  }

  // Compare own enumerable string and symbol keys.
  const firstKeys = Reflect.ownKeys(firstValue).filter((key) =>
    Object.prototype.propertyIsEnumerable.call(firstValue, key),
  );

  const secondKeys = Reflect.ownKeys(secondValue).filter((key) =>
    Object.prototype.propertyIsEnumerable.call(secondValue, key),
  );

  if (firstKeys.length !== secondKeys.length) {
    return false;
  }

  for (const key of firstKeys) {
    if (!Object.hasOwn(secondValue, key)) {
      return false;
    }

    if (!Object.is(firstValue[key], secondValue[key])) {
      return false;
    }
  }

  return true;
}
```

### **Test cases**

**Case 1: Equal objects**

```javascript
console.log(shallowEqual({ a: 1, b: 2 }, { a: 1, b: 2 })); // true
```

**Case 2: Different values**

```javascript
console.log(shallowEqual({ a: 1 }, { a: 2 })); // false
```

**Case 3: Different property counts**

```javascript
console.log(shallowEqual({ a: 1 }, { a: 1, b: 2 })); // false
```

**Case 4: Nested objects**

```javascript
const firstObject = {
  user: { id: 1 },
};

const secondObject = {
  user: { id: 1 },
};

console.log(shallowEqual(firstObject, secondObject));
// false
```

Why false?

Because `firstObject.user` and `secondObject.user` are different references.

**Case 5: Arrays**

```javascript
console.log(shallowEqual([1, 2, 3], [1, 2, 3])); // true

console.log(shallowEqual([1, 2, 3], [1, 2, 4])); // false
```

**Case 6: Sparse arrays**

```javascript
console.log(shallowEqual([1, , 3], [1, undefined, 3])); // false
```

A hole is not the same as an explicitly stored `undefined`.

### **Complexity**

Let `n` be the number of own enumerable properties.

- Time: O(n).
- Space: O(n), for the property key arrays.

## **7. Implement&#x20;**`deepEqual()`**&#x20;with circular-reference handling**

**Problem statement:** Compare nested arrays and plain objects recursively, including cases where objects contain circular references.

### **Example**

```javascript
const firstUser = {
  name: "John",
  address: {
    city: "Pune",
    country: "India",
  },
};

const secondUser = {
  name: "John",
  address: {
    city: "Pune",
    country: "India",
  },
};

console.log(deepEqual(firstUser, secondUser)); // true
```

### **Implementation**

```javascript
function deepEqual(
  firstValue,
  secondValue,
  firstVisitedMap = new WeakMap(),
  secondVisitedMap = new WeakMap(),
) {
  // Handles primitives, NaN, and identical references.
  if (Object.is(firstValue, secondValue)) {
    return true;
  }

  if (
    firstValue === null ||
    secondValue === null ||
    typeof firstValue !== "object" ||
    typeof secondValue !== "object"
  ) {
    return false;
  }

  const isFirstArray = Array.isArray(firstValue);
  const isSecondArray = Array.isArray(secondValue);

  if (isFirstArray !== isSecondArray) {
    return false;
  }

  const firstPrototype = Object.getPrototypeOf(firstValue);
  const secondPrototype = Object.getPrototypeOf(secondValue);

  if (firstPrototype !== secondPrototype) {
    return false;
  }

  // This implementation supports arrays and plain objects.
  if (!isFirstArray) {
    const isPlainObject =
      firstPrototype === Object.prototype || firstPrototype === null;

    if (!isPlainObject) {
      return false;
    }
  }

  // Check previously visited object pairs.
  if (firstVisitedMap.has(firstValue) || secondVisitedMap.has(secondValue)) {
    return (
      firstVisitedMap.get(firstValue) === secondValue &&
      secondVisitedMap.get(secondValue) === firstValue
    );
  }

  // Track both directions to preserve circular-reference structure.
  firstVisitedMap.set(firstValue, secondValue);
  secondVisitedMap.set(secondValue, firstValue);

  const firstKeys = Reflect.ownKeys(firstValue).filter((key) =>
    Object.prototype.propertyIsEnumerable.call(firstValue, key),
  );

  const secondKeys = Reflect.ownKeys(secondValue).filter((key) =>
    Object.prototype.propertyIsEnumerable.call(secondValue, key),
  );

  if (firstKeys.length !== secondKeys.length) {
    return false;
  }

  for (const key of firstKeys) {
    if (!Object.hasOwn(secondValue, key)) {
      return false;
    }

    if (
      !deepEqual(
        firstValue[key],
        secondValue[key],
        firstVisitedMap,
        secondVisitedMap,
      )
    ) {
      return false;
    }
  }

  return true;
}
```

### **Test 1: Nested objects**

```javascript
const firstUser = {
  user: {
    id: 1,
    profile: {
      city: "Pune",
    },
  },
};

const secondUser = {
  user: {
    id: 1,
    profile: {
      city: "Pune",
    },
  },
};

console.log(deepEqual(firstUser, secondUser)); // true
```

### **Test 2: Different nested values**

```javascript
const firstWrapper = {
  user: {
    id: 1,
  },
};

const secondWrapper = {
  user: {
    id: 2,
  },
};

console.log(deepEqual(firstWrapper, secondWrapper)); // false
```

### **Test 3: Arrays**

```javascript
console.log(deepEqual([1, [2, 3]], [1, [2, 3]])); // true
```

### **Test 4: Circular references**

```javascript
const firstNode = { name: "John" };
firstNode.self = firstNode;

const secondNode = { name: "John" };
secondNode.self = secondNode;

console.log(deepEqual(firstNode, secondNode)); // true
```

### **Why do we need two WeakMaps?**

We need to track relationships in both directions.

**Circular-reference tracking**

**firstNode**

firstNode.self → firstNode

firstVisitedMap

**secondNode**

secondNode.self → secondNode

secondVisitedMap

The maps establish firstNode → secondNode and secondNode → firstNode. When recursion reaches the same pair again, the comparison can stop safely.

If only one mapping were used, certain different circular structures could incorrectly be treated as equal.

### **Important limitations**

This implementation intentionally supports:

- Primitive values.
- Arrays.
- Plain objects.
- Enumerable string and symbol properties.
- Circular references.

It does not implement specialized comparisons for `Date`, `RegExp`, `Map`, `Set`, typed arrays, functions, getters, or property descriptors.

For production use, choose a well-tested deep equality library or extend the comparator to cover the data types your application supports.

### **Complexity**

For ordinary tree-shaped objects with `n` properties:

- Time: O(n).
- Space: O(n), including recursion and reference tracking.

## **8. Convert an array of objects into a Map using each object's ID**

**Problem statement:** Convert an array of objects into a `Map`, using each object's `id` as the key and the entire object as the value.

### **Input**

```javascript
const users = [
  { id: 101, name: "John" },
  { id: 102, name: "David" },
  { id: 103, name: "Alex" },
];
```

### **Implementation**

```javascript
function arrayToMap(items) {
  const itemsById = new Map();

  for (const currentItem of items) {
    if (
      currentItem === null ||
      typeof currentItem !== "object" ||
      !Object.hasOwn(currentItem, "id")
    ) {
      continue;
    }

    itemsById.set(currentItem.id, currentItem);
  }

  return itemsById;
}
```

### **Usage**

```javascript
const userMap = arrayToMap(users);

console.log(userMap.get(101));
// { id: 101, name: "John" }

console.log(userMap.get(102));
// { id: 102, name: "David" }

console.log(userMap.has(103));
// true

console.log(userMap.has(105));
// false
```

### **Output structure**

**Map entries**

### **Important: Duplicate IDs**

What happens when two objects have the same ID?

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 1, name: "Alex" },
];

const userMap = arrayToMap(users);

console.log(userMap.get(1));
// { id: 1, name: "Alex" }
```

`Map.set()` overwrites the value for an existing key. The last object wins.

### **Alternative: Group duplicate IDs**

If you want to preserve all objects with the same ID:

```javascript
function arrayToGroupedMap(items) {
  const groupedById = new Map();

  for (const currentItem of items) {
    if (
      currentItem === null ||
      typeof currentItem !== "object" ||
      !Object.hasOwn(currentItem, "id")
    ) {
      continue;
    }

    if (!groupedById.has(currentItem.id)) {
      groupedById.set(currentItem.id, []);
    }

    groupedById.get(currentItem.id).push(currentItem);
  }

  return groupedById;
}
```

**Complexity:**

- Time: O(n) expected.
- Space: O(n).

# **Final comparison: All 8 implementations**

| Function                  | Purpose                | Time          | Auxiliary space |
| ------------------------- | ---------------------- | ------------- | --------------- |
| `customIncludes`          | Value membership       | O(n)          | O(1)            |
| `customSome`              | At least one matches   | O(n)          | O(1)            |
| `customEvery`             | All elements match     | O(n)          | O(1)            |
| `customFind`              | First matching element | O(n)          | O(1)            |
| `arrayContainsObjectById` | Find object by ID      | O(n)          | O(1)            |
| `shallowEqual`            | Shallow comparison     | O(n)          | O(n)            |
| `deepEqual`               | Recursive comparison   | O(n) typical  | O(n)            |
| `arrayToMap`              | Convert array to Map   | O(n) expected | O(n)            |

_Complexities are for ordinary inputs; callbacks, property accessors, and unusual object behavior can add costs._

# **Senior JavaScript interview challenges**

These are useful next-level variations:

1. Implement `customIncludes()` that fully handles array-like objects and JavaScript `ToLength` semantics.
2. Implement `customFindIndex()` and `customFindLast()`.
3. Implement `customMap()` and `customFilter()` while preserving sparse-array behavior.
4. Implement `deepEqual()` that supports `Date`, `RegExp`, `Map`, and `Set`.
5. Implement a deep equality function without recursion, using an explicit stack.
6. Implement `arrayToMap()` with duplicate-ID validation and an option to keep the first or last value.
7. Explain why `Map.has()` is preferable to `Map.get()` when stored values might be `undefined`.
8. Explain how array mutation during iteration affects `some()`, `every()`, and `find()`.

**Recommended study order:** Start with 1–5 to master array iteration, then 6–7 for object comparison, and finally 8 for practical data structures.

# **Advanced JavaScript Array Methods and Object Comparison – 8 Interview Challenges**

These questions go beyond basic array methods and test JavaScript internals, ECMAScript iteration behavior, equality semantics, and data structures.

We'll use:

- Specification-inspired implementations for array methods.
- Explicit stacks and cycle tracking for deep equality.
- `Map` and `Set` for efficient lookup.
- Examples that expose edge cases senior JavaScript interviews commonly test.

# **1. Implement&#x20;**`customIncludes()`**&#x20;with array-like objects and&#x20;**`ToLength`

## **Problem statement**

Implement a custom `includes()` that supports:

- Arrays.
- Strings and other array-like objects.
- `NaN` comparison using SameValueZero.
- Positive and negative `fromIndex`.
- Sparse array holes.
- JavaScript `ToLength` conversion.

An array-like object has a `length` property and indexed properties.

```javascript
const arrayLike = {
  0: "React",
  1: "JavaScript",
  2: "TypeScript",
  length: 3,
};
```

### **What is&#x20;**`ToLength`**?**

ECMAScript's `ToLength` operation converts a value into a non-negative integer, capped at the maximum safe integer.

Conceptually:

1. Convert the value to a number.
2. Convert `NaN` and zero to zero.
3. Clamp negative numbers to zero.
4. Truncate fractional numbers.
5. Cap the result at `Number.MAX_SAFE_INTEGER`.

Examples:

| Input       | ToLength result  |
| ----------- | ---------------- |
| `5`         | 5                |
| `5.8`       | 5                |
| `-3`        | 0                |
| `NaN`       | 0                |
| `Infinity`  | 9007199254740991 |
| `undefined` | 0                |

## **Implementation**

```javascript
const MAX_SAFE_LENGTH = Number.MAX_SAFE_INTEGER;

function toLength(value) {
  const number = Number(value);

  if (Number.isNaN(number) || number <= 0) {
    return 0;
  }

  if (number === Infinity) {
    return MAX_SAFE_LENGTH;
  }

  return Math.min(Math.trunc(number), MAX_SAFE_LENGTH);
}

function sameValueZero(firstValue, secondValue) {
  return (
    firstValue === secondValue ||
    (firstValue !== firstValue && secondValue !== secondValue)
  );
}

function customIncludes(arrayLike, searchElement, fromIndex = 0) {
  if (arrayLike === null || arrayLike === undefined) {
    throw new TypeError("Cannot convert null or undefined");
  }

  const targetObject = Object(arrayLike);
  const arrayLength = toLength(targetObject.length);

  if (arrayLength === 0) {
    return false;
  }

  let startIndex = Number(fromIndex);

  if (Number.isNaN(startIndex)) {
    startIndex = 0;
  }

  if (startIndex === Infinity) {
    return false;
  }

  if (startIndex === -Infinity) {
    startIndex = 0;
  }

  startIndex = Math.trunc(startIndex);

  if (startIndex < 0) {
    startIndex = Math.max(arrayLength + startIndex, 0);
  }

  for (let index = startIndex; index < arrayLength; index++) {
    // Deliberately do not check whether the index exists.
    // A hole is read as undefined.
    if (sameValueZero(targetObject[index], searchElement)) {
      return true;
    }
  }

  return false;
}
```

### **Test cases**

```javascript
console.log(customIncludes([1, 2, 3], 2));
// true

console.log(customIncludes([1, 2, 3], 2, 2));
// false

console.log(customIncludes([1, 2, 3], 3, -1));
// true

console.log(customIncludes([NaN], NaN));
// true

console.log(customIncludes([0], -0));
// true

console.log(customIncludes([1, , 3], undefined));
// true

const arrayLikeObject = {
  0: "React",
  1: "JavaScript",
  length: 2,
};

console.log(customIncludes(arrayLikeObject, "JavaScript"));
// true

console.log(customIncludes("JavaScript", "Script"));
// false
```

The last result is false because `includes()` compares individual indexed values. It does not perform substring searching.

**Complexity:** O(n) time, O(1) auxiliary space, where n is the effective `length`.

Specification note: This implementation covers ordinary array-like values and numeric coercion. Exact built-in compatibility also requires the precise ECMAScript abstract operations, including `ToIntegerOrInfinity` for `fromIndex`, and careful handling of BigInt and Symbol conversions.

# **2. Implement&#x20;**`customFindIndex()`**&#x20;and&#x20;**`customFindLast()`

## **Problem statement**

Implement two functions:

- `customFindIndex()` returns the index of the first matching element.
- `customFindLast()` returns the last matching element.

Both methods must:

- Accept a callback and optional `thisArg`.
- Visit sparse array holes as `undefined`.
- Stop after finding a match.
- Return `-1` or `undefined` when no match exists.

### **Implementation**

```javascript
function customFindIndex(items, callback, thisArg) {
  if (items == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const targetObject = Object(items);
  const arrayLength = toLength(targetObject.length);

  for (let index = 0; index < arrayLength; index++) {
    const currentValue = targetObject[index];

    if (callback.call(thisArg, currentValue, index, targetObject)) {
      return index;
    }
  }

  return -1;
}
```

```javascript
function customFindLast(items, callback, thisArg) {
  if (items == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const targetObject = Object(items);
  const arrayLength = toLength(targetObject.length);

  for (let index = arrayLength - 1; index >= 0; index--) {
    const currentValue = targetObject[index];

    if (callback.call(thisArg, currentValue, index, targetObject)) {
      return currentValue;
    }
  }

  return undefined;
}
```

### **Test cases**

```javascript
const numbers = [10, 20, 30, 40, 50];

console.log(customFindIndex(numbers, (currentNumber) => currentNumber > 25)); // 2

console.log(customFindLast(numbers, (currentNumber) => currentNumber > 25)); // 50

console.log(customFindIndex(numbers, (currentNumber) => currentNumber > 100)); // -1

console.log(customFindLast(numbers, (currentNumber) => currentNumber > 100)); // undefined
```

### **Sparse array test**

```javascript
const sparseArray = [10, , 30];

console.log(
  customFindIndex(sparseArray, (currentValue) => currentValue === undefined),
); // 1

console.log(
  customFindLast(sparseArray, (currentValue) => currentValue === undefined),
); // undefined
```

Why is the second result `undefined`?

`customFindLast()` starts at index 2:

- Index 2 contains `30`.
- Index 1 is a hole, read as `undefined`, so it matches.
- It returns the matching value, which is `undefined`.

This illustrates an important distinction: `findLast()` returning `undefined` does not tell you whether a match was found. Use `findLastIndex()` when you need an unambiguous index.

**Complexity:**

| Method              | Time | Auxiliary space |
| ------------------- | ---- | --------------- |
| `customFindIndex()` | O(n) | O(1)            |
| `customFindLast()`  | O(n) | O(1)            |

# **3. Implement&#x20;**`customMap()`**&#x20;and&#x20;**`customFilter()`**&#x20;preserving sparse arrays**

## **Problem statement**

Implement custom versions of `map()` and `filter()`.

Important difference:

- `map()` preserves holes at corresponding indexes.
- `filter()` skips holes and returns a compact array.

Both methods skip holes but visit inherited indexed properties.

## **A.&#x20;**`customMap()`

### **Implementation**

```javascript
function customMap(items, callback, thisArg) {
  if (items == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const targetObject = Object(items);
  const arrayLength = toLength(targetObject.length);

  const mappedArray = new Array(arrayLength);

  for (let index = 0; index < arrayLength; index++) {
    // HasProperty includes inherited indexed properties.
    if (index in targetObject) {
      mappedArray[index] = callback.call(
        thisArg,
        targetObject[index],
        index,
        targetObject,
      );
    }
  }

  return mappedArray;
}
```

### **Test**

```javascript
const numbers = [1, 2, 3, 4];

const doubledNumbers = customMap(numbers, (currentNumber) => currentNumber * 2);

console.log(doubledNumbers);
// [2, 4, 6, 8]
```

### **Sparse array behavior**

```javascript
const sparseArray = [1, , 3];

const mappedSparseArray = customMap(
  sparseArray,
  (currentNumber) => currentNumber * 2,
);

console.log(mappedSparseArray);
// [2, empty, 6]

console.log(mappedSparseArray.length); // 3
console.log(1 in mappedSparseArray); // false
```

The hole remains a hole.

## **B.&#x20;**`customFilter()`

### **Implementation**

```javascript
function customFilter(items, callback, thisArg) {
  if (items == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const targetObject = Object(items);
  const arrayLength = toLength(targetObject.length);

  const filteredArray = [];

  for (let index = 0; index < arrayLength; index++) {
    if (index in targetObject) {
      const currentValue = targetObject[index];

      if (callback.call(thisArg, currentValue, index, targetObject)) {
        filteredArray[filteredArray.length] = currentValue;
      }
    }
  }

  return filteredArray;
}
```

### **Test**

```javascript
const numbers = [1, 2, 3, 4, 5];

const filteredNumbers = customFilter(
  numbers,
  (currentNumber) => currentNumber > 3,
);

console.log(filteredNumbers);
// [4, 5]
```

### **Sparse array behavior**

```javascript
const sparseArray = [1, , 3, 4];

const filteredSparseArray = customFilter(
  sparseArray,
  (currentNumber) => currentNumber > 1,
);

console.log(filteredSparseArray);
// [3, 4]

console.log(filteredSparseArray.length); // 2
```

### **Comparison**

**How sparse arrays behave**

Original array

**1**

[0]

**HOLE**

[1]

**3**

[2]

**4**

[3]

After map (x 2)

**2**

[0]

**HOLE**

[1]

**6**

[2]

**8**

[3]

After filter (value greater than 1)

**3**

[0]

**4**

[1]

**Complexity:**

| Method           | Time | Auxiliary space |
| ---------------- | ---- | --------------- |
| `customMap()`    | O(n) | O(n) for result |
| `customFilter()` | O(n) | O(k) for result |

Here, `k` is the number of matching elements.

These implementations return ordinary arrays and do not implement Array species constructors or all constructor-related behavior of the native methods.

# **4. Implement&#x20;**`deepEqual()`**&#x20;supporting Date, RegExp, Map and Set**

## **Problem statement**

Extend deep equality to compare:

- Primitive values.
- Arrays.
- Plain objects.
- `Date`.
- `RegExp`.
- `Map`.
- `Set`.
- Circular references.

First, define the comparison rules:

| Type                | Comparison rule                                     |
| ------------------- | --------------------------------------------------- |
| Primitive           | `Object.is()`                                       |
| Array               | Same length, recursively compare indexed properties |
| Plain object        | Same enumerable keys and recursively equal values   |
| Date                | Same timestamp                                      |
| RegExp              | Same source and flags                               |
| Map                 | Same entries, compared in insertion order           |
| Set                 | Same values, compared in insertion order            |
| Circular references | Maintain corresponding object pairs                 |

For this implementation, Map and Set comparisons are deliberately insertion-order-sensitive. This keeps the matching algorithm deterministic.

## **Implementation**

```javascript
function deepEqual(
  firstValue,
  secondValue,
  firstVisitedMap = new WeakMap(),
  secondVisitedMap = new WeakMap(),
) {
  // 1. Same primitive or reference
  if (Object.is(firstValue, secondValue)) {
    return true;
  }

  // 2. Null and primitive checks
  if (
    firstValue === null ||
    secondValue === null ||
    typeof firstValue !== "object" ||
    typeof secondValue !== "object"
  ) {
    return false;
  }

  // 3. Circular reference handling
  if (firstVisitedMap.has(firstValue) || secondVisitedMap.has(secondValue)) {
    return (
      firstVisitedMap.get(firstValue) === secondValue &&
      secondVisitedMap.get(secondValue) === firstValue
    );
  }

  // 4. Check prototypes
  if (
    Object.getPrototypeOf(firstValue) !== Object.getPrototypeOf(secondValue)
  ) {
    return false;
  }

  // Register the pair before descending into children.
  firstVisitedMap.set(firstValue, secondValue);
  secondVisitedMap.set(secondValue, firstValue);

  // 5. Date
  if (firstValue instanceof Date) {
    return Object.is(firstValue.getTime(), secondValue.getTime());
  }

  // 6. RegExp
  if (firstValue instanceof RegExp) {
    return (
      firstValue.source === secondValue.source &&
      firstValue.flags === secondValue.flags &&
      firstValue.lastIndex === secondValue.lastIndex
    );
  }

  // 7. Map
  if (firstValue instanceof Map) {
    if (firstValue.size !== secondValue.size) {
      return false;
    }

    const firstEntries = Array.from(firstValue.entries());
    const secondEntries = Array.from(secondValue.entries());

    for (let index = 0; index < firstEntries.length; index++) {
      if (
        !deepEqual(
          firstEntries[index][0],
          secondEntries[index][0],
          firstVisitedMap,
          secondVisitedMap,
        ) ||
        !deepEqual(
          firstEntries[index][1],
          secondEntries[index][1],
          firstVisitedMap,
          secondVisitedMap,
        )
      ) {
        return false;
      }
    }

    return true;
  }

  // 8. Set
  if (firstValue instanceof Set) {
    if (firstValue.size !== secondValue.size) {
      return false;
    }

    const firstValues = Array.from(firstValue.values());
    const secondValues = Array.from(secondValue.values());

    for (let index = 0; index < firstValues.length; index++) {
      if (
        !deepEqual(
          firstValues[index],
          secondValues[index],
          firstVisitedMap,
          secondVisitedMap,
        )
      ) {
        return false;
      }
    }

    return true;
  }

  // 9. Array
  if (Array.isArray(firstValue)) {
    if (firstValue.length !== secondValue.length) {
      return false;
    }
  }

  // 10. Plain objects and arrays
  const firstKeys = Reflect.ownKeys(firstValue).filter((key) =>
    Object.prototype.propertyIsEnumerable.call(firstValue, key),
  );

  const secondKeys = Reflect.ownKeys(secondValue).filter((key) =>
    Object.prototype.propertyIsEnumerable.call(secondValue, key),
  );

  if (firstKeys.length !== secondKeys.length) {
    return false;
  }

  for (const key of firstKeys) {
    if (!Object.hasOwn(secondValue, key)) {
      return false;
    }

    if (
      !deepEqual(
        firstValue[key],
        secondValue[key],
        firstVisitedMap,
        secondVisitedMap,
      )
    ) {
      return false;
    }
  }

  return true;
}
```

## **Test cases**

### **A. Date**

```javascript
const firstDate = new Date("2024-01-01");
const secondDate = new Date("2024-01-01");

console.log(deepEqual(firstDate, secondDate)); // true
```

### **B. RegExp**

```javascript
const firstRegex = /react/gi;
const secondRegex = /react/gi;

console.log(deepEqual(firstRegex, secondRegex)); // true
```

### **C. Map**

```javascript
const firstMap = new Map([
  ["a", { value: 1 }],
  ["b", { value: 2 }],
]);

const secondMap = new Map([
  ["a", { value: 1 }],
  ["b", { value: 2 }],
]);

console.log(deepEqual(firstMap, secondMap)); // true
```

### **D. Set**

```javascript
const firstSet = new Set([{ id: 1 }, { id: 2 }]);

const secondSet = new Set([{ id: 1 }, { id: 2 }]);

console.log(deepEqual(firstSet, secondSet)); // true
```

### **E. Circular objects**

```javascript
const firstNode = { name: "John" };
firstNode.self = firstNode;

const secondNode = { name: "John" };
secondNode.self = secondNode;

console.log(deepEqual(firstNode, secondNode)); // true
```

### **Important limitations**

This is an interview implementation, not a complete production-grade clone of Node.js `util.isDeepStrictEqual()`.

- Map and Set comparison is insertion-order-sensitive.
- Cross-realm Date, RegExp, Map and Set instances need additional brand checks.
- Typed arrays, ArrayBuffer, Error, WeakMap and WeakSet need dedicated handling.
- Property descriptors and non-enumerable properties are not compared.
- Getters and proxies can execute code during property access.
- Circular reference graphs are compared with a one-to-one object correspondence.

For unordered Map and Set comparisons, you need a candidate-matching algorithm with backtracking or another carefully defined matching strategy.

**Complexity:** For ordinary tree-shaped objects, O(n) time and O(n) auxiliary space. Map and Set comparisons here are linear in their entry counts, assuming their nested comparisons are linear.

# **5. Implement deep equality without recursion using an explicit stack**

## **Problem statement**

The recursive `deepEqual()` can eventually exceed the JavaScript call stack when objects are deeply nested.

Instead, use an explicit array as a stack.

This is an example of converting recursive DFS into iterative DFS.

### **Implementation**

This version supports the same core types as the previous implementation:

- Primitives.
- Arrays.
- Plain objects.
- Date.
- RegExp.
- Map.
- Set.
- Circular references.

Map and Set comparisons remain insertion-order-sensitive.

```javascript
function deepEqualIterative(firstValue, secondValue) {
  const comparisonStack = [[firstValue, secondValue]];

  const firstVisitedMap = new WeakMap();
  const secondVisitedMap = new WeakMap();

  while (comparisonStack.length > 0) {
    const [currentFirst, currentSecond] = comparisonStack.pop();

    // Same primitive or reference
    if (Object.is(currentFirst, currentSecond)) {
      continue;
    }

    // Null and primitive comparison
    if (
      currentFirst === null ||
      currentSecond === null ||
      typeof currentFirst !== "object" ||
      typeof currentSecond !== "object"
    ) {
      return false;
    }

    // Circular reference handling
    if (
      firstVisitedMap.has(currentFirst) ||
      secondVisitedMap.has(currentSecond)
    ) {
      if (
        firstVisitedMap.get(currentFirst) !== currentSecond ||
        secondVisitedMap.get(currentSecond) !== currentFirst
      ) {
        return false;
      }

      continue;
    }

    if (
      Object.getPrototypeOf(currentFirst) !==
      Object.getPrototypeOf(currentSecond)
    ) {
      return false;
    }

    firstVisitedMap.set(currentFirst, currentSecond);
    secondVisitedMap.set(currentSecond, currentFirst);

    // Date
    if (currentFirst instanceof Date) {
      if (!Object.is(currentFirst.getTime(), currentSecond.getTime())) {
        return false;
      }

      continue;
    }

    // RegExp
    if (currentFirst instanceof RegExp) {
      if (
        currentFirst.source !== currentSecond.source ||
        currentFirst.flags !== currentSecond.flags ||
        currentFirst.lastIndex !== currentSecond.lastIndex
      ) {
        return false;
      }

      continue;
    }

    // Map
    if (currentFirst instanceof Map) {
      if (currentFirst.size !== currentSecond.size) {
        return false;
      }

      const firstEntries = Array.from(currentFirst.entries());
      const secondEntries = Array.from(currentSecond.entries());

      for (let index = 0; index < firstEntries.length; index++) {
        comparisonStack.push([firstEntries[index][0], secondEntries[index][0]]);

        comparisonStack.push([firstEntries[index][1], secondEntries[index][1]]);
      }

      continue;
    }

    // Set
    if (currentFirst instanceof Set) {
      if (currentFirst.size !== currentSecond.size) {
        return false;
      }

      const firstValues = Array.from(currentFirst.values());
      const secondValues = Array.from(currentSecond.values());

      for (let index = 0; index < firstValues.length; index++) {
        comparisonStack.push([firstValues[index], secondValues[index]]);
      }

      continue;
    }

    // Arrays
    if (Array.isArray(currentFirst)) {
      if (
        !Array.isArray(currentSecond) ||
        currentFirst.length !== currentSecond.length
      ) {
        return false;
      }
    } else {
      const prototype = Object.getPrototypeOf(currentFirst);

      if (prototype !== Object.prototype && prototype !== null) {
        return false;
      }
    }

    // Compare enumerable own keys
    const firstKeys = Reflect.ownKeys(currentFirst).filter((key) =>
      Object.prototype.propertyIsEnumerable.call(currentFirst, key),
    );

    const secondKeys = Reflect.ownKeys(currentSecond).filter((key) =>
      Object.prototype.propertyIsEnumerable.call(currentSecond, key),
    );

    if (firstKeys.length !== secondKeys.length) {
      return false;
    }

    for (const key of firstKeys) {
      if (!Object.hasOwn(currentSecond, key)) {
        return false;
      }

      comparisonStack.push([currentFirst[key], currentSecond[key]]);
    }
  }

  return true;
}
```

### **Test 1: Nested objects**

```javascript
const firstUser = {
  user: {
    profile: {
      address: {
        city: "Pune",
      },
    },
  },
};

const secondUser = {
  user: {
    profile: {
      address: {
        city: "Pune",
      },
    },
  },
};

console.log(deepEqualIterative(firstUser, secondUser));
// true
```

### **Test 2: Circular references**

```javascript
const firstNode = { name: "John" };
firstNode.self = firstNode;

const secondNode = { name: "John" };
secondNode.self = secondNode;

console.log(deepEqualIterative(firstNode, secondNode));
// true
```

### **Test 3: Large nesting without recursive calls**

```javascript
function createNestedObject(depth) {
  let nestedObject = { value: 1 };

  for (let level = 0; level < depth; level++) {
    nestedObject = { child: nestedObject };
  }

  return nestedObject;
}

const firstDeepObject = createNestedObject(20000);
const secondDeepObject = createNestedObject(20000);

console.log(deepEqualIterative(firstDeepObject, secondDeepObject));
// true
```

### **Recursive vs iterative comparison**

| Feature          | Recursive            | Iterative                   |
| ---------------- | -------------------- | --------------------------- |
| Traversal        | Function calls       | Explicit stack              |
| Call stack       | Uses JS call stack   | Avoids recursive call stack |
| Auxiliary memory | Recursion + tracking | Explicit stack + tracking   |
| Deep nesting     | Can overflow         | More robust                 |
| Code complexity  | Usually simpler      | Usually more complex        |

**Complexity:** O(n) time and O(n) auxiliary space for ordinary tree-shaped objects.

**Interview takeaway:** An explicit stack is useful when recursion depth could become very large. It does not eliminate memory usage; it moves traversal state from the call stack to heap-allocated data structures.

# **6. Implement&#x20;**`arrayToMap()`**&#x20;with duplicate-ID validation**

## **Problem statement**

Convert an array of objects into a Map using each object's `id`.

Support three duplicate-ID strategies:

1. `error`: Throw an error when a duplicate ID appears.
2. `first`: Keep the first object.
3. `last`: Keep the last object.

### **Implementation**

```javascript
function arrayToMap(items, options = {}) {
  const { onDuplicate = "error" } = options;

  if (!Array.isArray(items)) {
    throw new TypeError("Expected an array");
  }

  if (!["error", "first", "last"].includes(onDuplicate)) {
    throw new TypeError('onDuplicate must be "error", "first", or "last"');
  }

  const itemsById = new Map();

  for (let index = 0; index < items.length; index++) {
    // Reject sparse holes.
    if (!Object.hasOwn(items, index)) {
      throw new TypeError(`Missing object at index ${index}`);
    }

    const currentItem = items[index];

    if (
      currentItem === null ||
      typeof currentItem !== "object" ||
      !Object.hasOwn(currentItem, "id")
    ) {
      throw new TypeError(`Invalid object or missing id at index ${index}`);
    }

    const itemId = currentItem.id;

    if (itemsById.has(itemId)) {
      if (onDuplicate === "error") {
        throw new Error(`Duplicate ID: ${String(itemId)}`);
      }

      if (onDuplicate === "first") {
        continue;
      }
    }

    itemsById.set(itemId, currentItem);
  }

  return itemsById;
}
```

### **Test data**

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 1, name: "Alex" },
];
```

**Strategy 1: Error**

```javascript
const userMap = arrayToMap(users);
```

Throws:

```plaintext
Error: Duplicate ID: 1
```

**Strategy 2: Keep first**

```javascript
const firstMap = arrayToMap(users, {
  onDuplicate: "first",
});

console.log(firstMap.get(1));
// { id: 1, name: "John" }
```

**Strategy 3: Keep last**

```javascript
const lastMap = arrayToMap(users, {
  onDuplicate: "last",
});

console.log(lastMap.get(1));
// { id: 1, name: "Alex" }
```

### **Complexity**

- Time: O(n) expected.
- Space: O(n).

### **Important interview edge case**

`Map` uses SameValueZero equality for keys.

```javascript
const nanKeyMap = new Map();

nanKeyMap.set(NaN, "first");

console.log(nanKeyMap.has(NaN)); // true
```

Therefore, duplicate IDs such as `NaN` are detected correctly.

# **7. Why is&#x20;**`Map.has()`**&#x20;preferable to&#x20;**`Map.get()`**&#x20;when stored values might be&#x20;**`undefined`**?**

## **Problem statement**

Suppose a Map contains a key whose value is explicitly `undefined`.

```javascript
const users = new Map();

users.set(101, undefined);
```

Now compare:

```javascript
console.log(users.get(101));
// undefined

console.log(users.get(102));
// undefined
```

Both return `undefined`.

How can we distinguish between an existing key and a missing key?

### **Solution: Use&#x20;**`Map.has()`

```javascript
console.log(users.has(101)); // true
console.log(users.has(102)); // false
```

`Map.has()` checks whether the key exists, independently of its stored value.

### **Practical example**

```javascript
function getUser(userMap, userId) {
  if (!userMap.has(userId)) {
    return "User not found";
  }

  return userMap.get(userId);
}

const users = new Map([
  [101, undefined],
  [102, { name: "John" }],
]);

console.log(getUser(users, 101));
// undefined

console.log(getUser(users, 103));
// "User not found"
```

### **What is wrong with this implementation?**

```javascript
function getUser(userMap, userId) {
  const foundUser = userMap.get(userId);

  if (foundUser === undefined) {
    return "User not found";
  }

  return foundUser;
}
```

It incorrectly treats an existing key with an `undefined` value as missing.

### **Comparison**

| Method                | Purpose                       |
| --------------------- | ----------------------------- |
| `map.get(key)`        | Retrieves the value           |
| `map.has(key)`        | Checks whether the key exists |
| `map.set(key, value)` | Adds or updates a key         |
| `map.delete(key)`     | Removes a key                 |

**Interview takeaway:** Never use `map.get(key) === undefined` to determine key existence when `undefined` is a valid stored value. Use `map.has(key)`.

# **8. How does array mutation during iteration affect&#x20;**`some()`**,&#x20;**`every()`**, and&#x20;**`find()`**?**

This is an important senior JavaScript interview topic.

The three methods have an important common behavior:

**They capture the array length before starting iteration, but read indexed values as iteration progresses.**

This means:

- Changing future elements can affect the result.
- Deleting future elements can affect the result.
- Appending elements beyond the original length does not extend the current iteration.
- Shifting elements can cause some values to be skipped.

## **A. Adding elements during iteration**

```javascript
const numbers = [1, 2, 3];

const hasMatch = numbers.some((currentValue, index) => {
  console.log(currentValue);

  if (index === 0) {
    numbers.push(4);
  }

  return false;
});

console.log(hasMatch);
console.log(numbers);
```

Output:

```plaintext
1
2
3
false
[1, 2, 3, 4]
```

Why isn't `4` visited?

The initial length was `3`.

The method only considers indexes `0`, `1`, and `2`, even though the array becomes longer.

The same initial-length behavior applies to `every()` and `find()`.

## **B. Modifying future elements**

```javascript
const numbers = [1, 2, 3];

const hasMatch = numbers.some((currentValue, index) => {
  if (index === 0) {
    numbers[1] = 100;
  }

  console.log(currentValue);

  return currentValue === 100;
});

console.log(hasMatch);
```

Output:

```plaintext
1
100
true
```

Why?

The method reads the value at each index when it reaches that index.

Index `1` was modified before the iteration reached it.

## **C. Deleting future elements**

Here is the difference between `some()` and `find()`.

```javascript
const numbers = [1, 2, 3];

const hasMatch = numbers.some((currentValue, index) => {
  if (index === 0) {
    delete numbers[1];
  }

  console.log(currentValue);

  return false;
});

console.log(hasMatch);
```

Output:

```plaintext
1
3
false
```

`some()` checks whether the property exists before invoking the callback. Index `1` is now a hole, so it is skipped.

Now try `find()`:

```javascript
const numbers = [1, 2, 3];

const foundValue = numbers.find((currentValue, index) => {
  if (index === 0) {
    delete numbers[1];
  }

  console.log(currentValue);

  return currentValue === undefined;
});

console.log(foundValue);
```

Output:

```plaintext
1
undefined
undefined
```

`find()` visits index `1`, even though it is now a hole.

## **D. Removing elements using&#x20;**`splice()`

This is a common interview trap.

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.some((currentValue, index) => {
  console.log(currentValue);

  if (index === 0) {
    numbers.splice(1, 1);
  }

  return false;
});
```

Output:

```plaintext
1
3
4
5
```

Why was `2` skipped?

Initially:

**Before&#x20;**`splice(1, 1)`

**1**

[0]

**2**

[1]

**3**

[2]

**4**

[3]

**5**

[4]

**After removing index 1**

**1**

[0]

**3**

[1]

**4**

[2]

**5**

[3]

The original index 2 element (3) shifts to index 1. Iteration then moves to index 2, so the value 3 is skipped.

The iteration sequence is:

| Iteration | Index | Value read  |
| --------- | ----- | ----------- |
| 1         | 0     | 1           |
| 2         | 1     | 3           |
| 3         | 2     | 4           |
| 4         | 3     | 5           |
| End       | 4     | Not visited |

The original length was 5, so the method considers indexes 0 through 4. But after deletion, index 4 no longer exists.

## **E. Removing elements using&#x20;**`shift()`

```javascript
const numbers = [1, 2, 3, 4];

numbers.some((currentValue, index) => {
  console.log(currentValue);

  if (index === 0) {
    numbers.shift();
  }

  return false;
});
```

Output:

```plaintext
1
3
4
```

The value `2` is skipped because shifting moves it from index 1 to index 0, which has already been visited.

## **F. Comparing mutation behavior**

| Mutation                       | `some()`                       | `every()`  | `find()`            |
| ------------------------------ | ------------------------------ | ---------- | ------------------- |
| Append elements                | Ignores beyond original length | Same       | Same                |
| Modify future element          | Reads modified value           | Same       | Same                |
| Delete future element          | Skips hole                     | Skips hole | Visits as undefined |
| `splice()`                     | May skip shifted values        | Same       | Same                |
| `shift()`                      | May skip shifted values        | Same       | Same                |
| Modify already visited element | Does not revisit               | Same       | Same                |

Remember that `some()` and `every()` can also stop early based on their callback results, while `find()` stops at the first match.

## **G. Best practice: Avoid mutating arrays during iteration**

Instead of:

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.some((currentValue, index) => {
  if (currentValue === 2) {
    numbers.splice(index, 1);
  }

  return false;
});
```

Prefer creating a new array:

```javascript
const numbers = [1, 2, 3, 4, 5];

const filteredNumbers = numbers.filter((currentValue) => currentValue !== 2);

console.log(filteredNumbers);
// [1, 3, 4, 5]

console.log(numbers);
// [1, 2, 3, 4, 5]
```

If you must mutate the original array, iterate backward when removing elements by index:

```javascript
const numbers = [1, 2, 3, 4, 5];

for (let index = numbers.length - 1; index >= 0; index--) {
  if (numbers[index] % 2 === 0) {
    numbers.splice(index, 1);
  }
}

console.log(numbers);
// [1, 3, 5]
```

# **Final interview revision sheet**

| Topic                     | Important concept                                                      |
| ------------------------- | ---------------------------------------------------------------------- |
| `ToLength`                | Converts length into a non-negative integer capped at MAX_SAFE_INTEGER |
| `includes()`              | Uses SameValueZero and visits holes                                    |
| `findIndex()`             | Returns first matching index and visits holes                          |
| `findLast()`              | Searches backward and visits holes                                     |
| `map()`                   | Skips holes but preserves their positions                              |
| `filter()`                | Skips holes and creates a compact array                                |
| `deepEqual()`             | Recursive structural comparison                                        |
| Iterative deep equality   | Uses an explicit stack                                                 |
| Circular references       | Track corresponding object pairs                                       |
| Map duplicate IDs         | Choose error, first, or last                                           |
| `Map.has()`               | Checks key existence                                                   |
| Mutation during iteration | Length is captured initially; future values are read dynamically       |

## **Practice challenge: Test your understanding**

**JavaScript knowledge check**

0/6 answered

**1. What does includes() return for [1, , 3].includes(undefined)?**

false

true

undefined

**2. What happens when map() processes a sparse array?**

It removes holes

It converts holes to null

It preserves holes

**3. What happens when you append an element during some()?**

It is always visited

It is not visited if beyond the original length

The iteration restarts

**4. Why use two WeakMaps in circular deep equality?**

To improve sorting

To preserve one-to-one object correspondence

To count properties

**5. Which method visits a hole as undefined?**

some()

filter()

find()

**6. What does Map.has() distinguish?**

Existing key with undefined vs missing key

Primitive vs object keys

First vs last duplicate

Check answers

**Senior interview takeaway:** Understanding array methods requires knowing more than their return values. Pay attention to property existence, sparse arrays, length snapshots, dynamic reads, equality semantics, and circular object graphs. These details distinguish a basic implementation from a specification-aware implementation.
