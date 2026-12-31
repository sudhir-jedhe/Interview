***Object.is.md***

The `Object.is()` method in JavaScript is designed to provide a more precise equality check compared to the `===` operator, with specific handling for some special cases such as `NaN` and `-0`/`+0`.

### **Key Differences between `===` and `Object.is()`**

1. **`0` and `-0`**:
   - `===` treats `+0` and `-0` as equal (`+0 === -0` is `true`).
   - `Object.is()` treats `+0` and `-0` as distinct (`Object.is(+0, -0)` is `false`).

2. **`NaN`**:
   - `===` considers `NaN` unequal to `NaN` (`NaN === NaN` is `false`).
   - `Object.is()` considers `NaN` equal to `NaN` (`Object.is(NaN, NaN)` is `true`).

---

### **Polyfill for `Object.is()`**

To replicate `Object.is()` functionality using custom code, you can use the following implementations:

### 1. **First Implementation**

This approach manually handles the special cases for `NaN` and `0`/`-0`.

```javascript
/**
 * @param {any} a
 * @param {any} b
 * @return {boolean}
 */
function is(a, b) {
  if (a !== a) {
    // Only NaN is not equal to itself
    return b !== b; // returns true if the second parameter is NaN too
  }

  if (a === 0 && b === 0) {
    // -0 === 0 is true, so when both parameters equals to 0
    return 1 / a === 1 / b; // 1 / -0 is -Infinity and -Infinity === -Infinity
  }

  return a === b; // All other cases with regular === comparison
}
```

- **NaN check**: Since `NaN` is not equal to itself, we check if both values are `NaN` using `a !== a` (this will be true only for `NaN`), then we check if `b !== b` to confirm that both values are `NaN`.
- **Handling `+0` vs `-0`**: `1 / a` and `1 / b` will produce distinct results for `+0` and `-0`, which can be used to distinguish them.

### 2. **Second Implementation**

This is a more straightforward approach using `Number.isNaN()` to detect `NaN`.

```javascript
/**
 * @param {any} a
 * @param {any} b
 * @return {boolean}
 */
function is(a, b) {
  // this is for those cases:  Number.NaN, 0/0, NaN
  if (Number.isNaN(a) && Number.isNaN(b)) {
    return true;
  }

  if (a === 0 && b === 0 && 1 / a !== 1 / b) {
    return false;
  }

  return a === b;
}
```

- **`Number.isNaN()`**: This is used to check for `NaN` explicitly, which is more reliable than using `a !== a`.
- **`+0` vs `-0` check**: Again, we use `1 / a !== 1 / b` to handle `+0` and `-0`.

### 3. **Third Implementation**

This version adds a more explicit number type check and handles special cases of `NaN` and `+0`/`-0`.

```javascript
/**
 * @param {any} a
 * @param {any} b
 * @return {boolean}
 */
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

- **`typeof` check for numbers**: It first checks whether both values are numbers and then applies the `NaN` and `+0`/`-0` handling.
- **Return comparison**: After handling edge cases, it defaults to comparing the values using `===`.

### 4. **Full Polyfill for `Object.is()`**

Here's a polyfill for `Object.is()` that handles all the cases mentioned:

```javascript
Object.is = function (x, y) {
  // If both x and y are the same object, return true.
  if (x === y) {
    return true;
  }

  // If either x or y is null or undefined, return false.
  if (x == null || y == null) {
    return false;
  }

  // If x and y are of different types, return false.
  if (typeof x !== typeof y) {
    return false;
  }

  // If x and y are both NaN, return true.
  if (isNaN(x) && isNaN(y)) {
    return true;
  }

  // If x and y are both objects, compare their properties recursively.
  if (typeof x === "object") {
    for (var key in x) {
      if (!Object.is(x[key], y[key])) {
        return false;
      }
    }

    for (var key in y) {
      if (!Object.is(x[key], y[key])) {
        return false;
      }
    }

    return true;
  }

  // Otherwise, return false.
  return false;
};
```

#### How it works

- **Object comparison**: This version also handles cases where both `x` and `y` are objects by recursively checking their properties.
- **Handling `NaN`**: It ensures that two `NaN` values are considered equal.
- **Handling `null` and `undefined`**: If either value is `null` or `undefined`, it returns `false`.

### **Examples**

```javascript
Object.is(NaN, NaN);   // true
Object.is({}, {});      // false
Object.is(1, 1);        // true
Object.is(+0, -0);      // false
Object.is(NaN, NaN);    // true
```

---

### **Summary**

- `Object.is()` is a method that works similarly to `===`, with special handling for `NaN` and `+0`/`-0`.
- The examples and polyfill implementations show different approaches for replicating the behavior of `Object.is()` manually.
- The polyfill covers the edge cases and the behavior of `Object.is()`, while the different manual implementations use various ways of checking `NaN`, `0`, and `-0`.

# **Object.is() – Complete JavaScript Explanation, Polyfill & Interview Questions**

Your first three implementations are correct. However, **the fourth implementation is incorrect** because native `Object.is()` does not perform deep object comparison.

Let's review each implementation and understand the differences.

## **1. What is Object.is()?**

`Object.is()` determines whether two values are the same using the **SameValue algorithm**.

It is similar to `===`, with two important differences:

1. `NaN` equals `NaN`.
2. `+0` and `-0` are different.

```javascript
console.log(1 === 1);                 // true
console.log(Object.is(1, 1));         // true

console.log(NaN === NaN);             // false
console.log(Object.is(NaN, NaN));     // true

console.log(+0 === -0);               // true
console.log(Object.is(+0, -0));       // false
```

## **2. Comparison: == vs === vs Object.is()**

| Comparison             | `==`  | `===` | `Object.is()` |
| ---------------------- | ----- | ----- | ------------- |
| `1` and `"1"`          | true  | false | false         |
| `NaN` and `NaN`        | false | false | true          |
| `+0` and `-0`          | true  | true  | false         |
| `null` and `undefined` | true  | false | false         |
| `{}` and `{}`          | false | false | false         |
| Same object reference  | true  | true  | true          |

Important: `Object.is()` does not perform type coercion.

## **3. Review of your implementations**

### **Approach 1: Using self-inequality**

Correct

```javascript
function is(a, b) {
  if (a !== a) {
    return b !== b;
  }

  if (a === 0 && b === 0) {
    return 1 / a === 1 / b;
  }

  return a === b;
}
```

**Explanation:**

First, detect `NaN`.

```javascript
NaN !== NaN; // true
```

Only `NaN` is unequal to itself.

Then detect positive and negative zero:

```javascript
1 / +0; // Infinity
1 / -0; // -Infinity
```

Comparing their reciprocals distinguishes the two zeros.

For every other value, strict equality is sufficient.

### **Approach 2: Using Number.isNaN()**

Correct

```javascript
function is(a, b) {
  if (Number.isNaN(a) && Number.isNaN(b)) {
    return true;
  }

  if (a === 0 && b === 0 && 1 / a !== 1 / b) {
    return false;
  }

  return a === b;
}
```

This is also correct.

`Number.isNaN()` does not convert values before checking.

```javascript
Number.isNaN(NaN);    // true
Number.isNaN("NaN");  // false
Number.isNaN(undefined); // false
```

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

`Object.is()`**&#x20;is like strict equality (**`===`**), except that it considers&#x20;**`NaN`**&#x20;equal to itself and treats&#x20;**`+0`**&#x20;and&#x20;**`-0`**&#x20;as different.**

That is the core concept interviewers expect you to understand.
