# Approach 3: Explicit number type check

### **Approach 3: Explicit number type check**

Correct

```javascript
function is(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    if (Number.isNaN(a) && Number.isNaN(b)) {
      return true;
    }

    if (a === 0 && b === 0 && 1 / a !== 1 / b) {
      return false;
    }
  }

  return a === b;
}
```

The explicit type check is unnecessary because `Number.isNaN()` and the zero comparisons already handle the required cases safely.

However, this implementation produces the correct result.

## **4. Approach 4: Why your full polyfill is incorrect**

Incorrect

Your implementation recursively compares object properties:

```javascript
if (typeof x === "object") {
  for (var key in x) {
    if (!Object.is(x[key], y[key])) {
      return false;
    }
  }

  return true;
}
```

There are several problems.

**Problem 1: Object.is() is not deep equality.**

```javascript
const a = { name: "John" };
const b = { name: "John" };

console.log(Object.is(a, b)); // false
```

Even though both objects have identical properties, they are different references.

**Problem 2: Empty objects**

```javascript
const a = {};
const b = {};

console.log(Object.is(a, b)); // false
```

Your recursive implementation would return `true`.

**Problem 3: Null handling**

```javascript
typeof null; // "object"
```

Your object comparison logic can fail when it tries to enumerate properties of `null`.

**Problem 4: NaN coercion**

Global `isNaN()` performs type conversion.

```javascript
isNaN("hello"); // true
Number.isNaN("hello"); // false
```

**Problem 5: Missing and inherited properties**

Your `for...in` loops inspect enumerable inherited properties and do not correctly enforce identical own-property sets.

**Interview takeaway:** `Object.is()` checks value identity using SameValue semantics. It is not a deep comparison utility.

## **5. Best Object.is() polyfill**

This is the recommended implementation for interviews:

```javascript
function myObjectIs(a, b) {
  // Handle NaN
  if (a !== a) {
    return b !== b;
  }

  // Handle +0 and -0
  if (a === 0 && b === 0) {
    return 1 / a === 1 / b;
  }

  // Handle all other values
  return a === b;
}
```

Test it:

```javascript
console.log(myObjectIs(1, 1));            // true
console.log(myObjectIs("1", 1));          // false
console.log(myObjectIs(NaN, NaN));        // true
console.log(myObjectIs(+0, -0));          // false
console.log(myObjectIs(+0, +0));          // true
console.log(myObjectIs(-0, -0));          // true
console.log(myObjectIs(null, null));      // true
console.log(myObjectIs(undefined, null));// false

console.log(myObjectIs({}, {}));          // false

const obj = {};
console.log(myObjectIs(obj, obj));        // true
```

Time complexity: O(1).

Space complexity: O(1).

## **6. Important JavaScript equality algorithms**

JavaScript has several equality comparison algorithms.

| Algorithm         | Important behavior                                     | Used by                                    |
| ----------------- | ------------------------------------------------------ | ------------------------------------------ |
| Abstract Equality | Performs type coercion                                 | `==`                                       |
| Strict Equality   | No type coercion; NaN differs from itself; zeros equal | `===`                                      |
| SameValue         | NaN equals itself; zeros differ                        | `Object.is()`                              |
| SameValueZero     | NaN equals itself; zeros equal                         | `Map`, `Set`, `Array.prototype.includes()` |

Example:

```javascript
// SameValue
Object.is(NaN, NaN); // true
Object.is(+0, -0);   // false

// SameValueZero
new Set([NaN, NaN]).size; // 1
new Set([+0, -0]).size;   // 1

[NaN].includes(NaN); // true
```

## **7. Real-world React interview scenario**

**Question: Why is Object.is() important in React?**

React uses `Object.is()` for certain state and dependency comparisons.

For example:

```javascript
const [count, setCount] = useState(10);

setCount(10);
```

React can skip an unnecessary update when the new state is identical to the previous state according to `Object.is()`.

Another example:

```javascript
const [user, setUser] = useState({
  name: "John"
});

function updateUser() {
  setUser(user);
}
```

Since the same object reference is passed, React can skip the update.

But:

```javascript
function updateUser() {
  setUser({
    ...user,
    name: "John"
  });
}
```

A new object reference is created, so `Object.is(previousUser, nextUser)` returns `false`.

This is why immutable state updates matter in React.

## **8. Senior JavaScript interview questions**

Try answering these without looking at the solutions.

**Interview self-test**

10/10 revealed

**1. What is the difference between Object.is() and ===?**

ANSWER

Object.is() treats NaN as equal to itself and distinguishes positive and negative zero.

Hide answer

**2. Why does NaN !== NaN return true?**

ANSWER

NaN represents an invalid numeric result and is not equal to any value, including itself, under strict equality.

Hide answer

**3. How can you distinguish +0 and -0?**

ANSWER

Use Object.is(+0, -0), or compare their reciprocals.

Hide answer

**4. Does Object.is({}, {}) return true?**

ANSWER

No. Objects are compared by reference, not by their properties.

Hide answer

**5. Does Object.is() perform type coercion?**

ANSWER

No. It uses SameValue semantics.

Hide answer

**6. What is the difference between Number.isNaN() and isNaN()?**

ANSWER

Number.isNaN() does not coerce its argument; global isNaN() does.

Hide answer

**7. Which equality algorithm does Set use?**

ANSWER

SameValueZero.

Hide answer

**8. Why is Object.is() useful in React?**

ANSWER

It helps React determine whether state values and hook dependencies have changed.

Hide answer

**9. What is the time complexity of a custom Object.is() implementation?**

ANSWER

O(1) time and O(1) auxiliary space.

Hide answer

**10. Does Object.is() compare arrays by their contents?**

ANSWER

No. Arrays are objects and are compared by reference.

Hide answer

## **Final interview takeaway**

Remember this one-liner:

`Object.is()`** is like strict equality (**`===`**), except that it considers **`NaN`** equal to itself and treats **`+0`** and **`-0`** as different.**

That is the core concept interviewers expect you to understand.
