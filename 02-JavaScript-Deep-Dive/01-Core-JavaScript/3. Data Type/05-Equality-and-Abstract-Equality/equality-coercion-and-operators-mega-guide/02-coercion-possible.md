# **Coercion possible**

Applies specification-defined conversion rules when types differ.

```text
5 == "5"; // true
10 == 10; // true
```

| Feature                   | `==`                                       | `===`                    |
| ------------------------- | ------------------------------------------ | ------------------------ |
| Type coercion             | Yes, when required                         | No                       |
| Same-type operands        | Same-type equality rules                   | Same-type equality rules |
| Different primitive types | May convert                                | Usually false            |
| Object comparison         | Reference identity or primitive conversion | Reference identity       |
| `null` and `undefined`    | Equal                                      | Not equal                |
| Recommended default       | Avoid unless intentional                   | Preferred                |

## **2. Strict Equality (**`===`**) Internals**

Strict equality follows the Strict Equality Comparison algorithm.

Its important rules:

1. If operand types differ, return `false`.
2. If both operands are numbers:
   * `NaN` is never equal to anything, including itself.
   * Positive zero and negative zero are equal.
   * Otherwise, compare their numeric values.
3. If both operands are strings, compare their string contents.
4. If both are booleans, compare their boolean values.
5. If both are `null` or both are `undefined`, return `true`.
6. If both are objects, compare their identity (whether they refer to the same object).

### **Examples**

```js
// Number vs String
5 === "5"; // false

// Number vs Number
5 === 5; // true

// Boolean vs Number
true === 1; // false

// Null vs Undefined
null === undefined; // false

// NaN
NaN === NaN; // false

// Positive and negative zero
+0 === -0; // true

// Object reference comparison
const a = { id: 1 };
const b = { id: 1 };
const c = a;

a === b; // false
a === c; // true
```

**Important:** Strict equality does not perform deep comparison of arrays or objects.

## **3. Abstract Equality (**`==`**) Internals**

Abstract Equality Comparison is defined by the ECMAScript specification.

It applies a sequence of conversion rules depending on the types of the operands.

### **Important conversion rules**

| Rule | Condition                | Action                                         |
| ---- | ------------------------ | ---------------------------------------------- |
| 1    | Same type                | Compare using the corresponding equality rules |
| 2    | `null` and `undefined`   | Return `true`                                  |
| 3    | Number and String        | Convert String to Number                       |
| 4    | Boolean and another type | Convert Boolean to Number                      |
| 5    | Object and primitive     | Convert Object to Primitive                    |
| 6    | Otherwise                | Return `false`                                 |

A simplified decision flow:

**Evaluate **`x == y`

Same type?

Yes → Compare values

No → Continue conversion rules

Is it `null` and `undefined`?

Yes → true

Number / String / Boolean?

Apply the required conversion

Object vs Primitive?

Convert object using ToPrimitive

**Compare the resulting values**

This is a conceptual flow, not the complete normative algorithm. The specification also has special cases involving BigInt, Symbols, and object conversion.

### **A. Number vs String**

```js
console.log(5 == "5");
// true

console.log(10 == "10");
// true

console.log(10 == "hello");
// false
```

The string is converted to a number.

```text
Number("5");     // 5
Number("hello"); // NaN
Number("");      // 0
```

### **B. Boolean conversion**

Boolean operands are converted to numbers during abstract equality comparison.

```js
console.log(true == 1);
// true

console.log(false == 0);
// true

console.log(true == "1");
// true

console.log(true == "true");
// false
```

Remember:

* `true` becomes `1`.
* `false` becomes `0`.
* `"true"` is a string, and converting it to a number produces `NaN`.

### **C. Null and Undefined**

This is a special rule.

```js
console.log(null == undefined);
// true

console.log(null === undefined);
// false

console.log(null == 0);
// false

console.log(undefined == false);
// false
```

`null` and `undefined` loosely equal each other, but neither loosely equals `0`, `false`, or an empty string.

### **D. Object to Primitive conversion**

When an object is compared with a primitive, JavaScript may convert the object to a primitive value using `ToPrimitive()`.

For ordinary objects, the default conversion process generally tries:

1. `Symbol.toPrimitive`, if defined.
2. Otherwise, `valueOf()` and `toString()` according to the conversion hint.

```js
console.log([1, 2] == "1,2");
// true

console.log([] == 0);
// true

console.log({} == "[object Object]");
// true
```

Why?

```text
[].toString(); // ""
Number("");    // 0

[1, 2].toString(); // "1,2"

({}).toString(); // "[object Object]"
```

## **4. Famous JavaScript Interview Traps**

### **Case 1: **`[] == ![]`

Result: true

```js
console.log([] == ![]);
// true
```

Step-by-step:

| Step | Expression    | Explanation                              |
| ---- | ------------- | ---------------------------------------- |
| 1    | `[] == ![]`   | Start                                    |
| 2    | `[] == false` | Empty array is truthy, so `![]` is false |
| 3    | `[] == 0`     | Boolean false converts to number 0       |
| 4    | `"" == 0`     | Empty array converts to empty string     |
| 5    | `0 == 0`      | Empty string converts to number 0        |
| 6    | `true`        | Same-type numeric comparison             |

### **Case 2: **`[] == 0`

Result: true

```js
console.log([] == 0);
// true
```

Conversion:

```text
[] == 0
"" == 0
0 == 0
true
```

### **Case 3: **`[0] == false`** vs **`[1, 2] == false`

```js
console.log([0] == false);
// true

console.log([1, 2] == false);
// false
```

Explanation:

```text
// First expression
[0].toString();     // "0"
Number("0");        // 0
0 == 0;             // true

// Second expression
[1, 2].toString();  // "1,2"
Number("1,2");      // NaN
NaN == 0;           // false
```

### **Case 4: **`{} + []`** vs **`[] + {}`

This example requires care because parsing depends on the syntactic context.

```js
console.log([] + {});
// "[object Object]"

console.log({} + []);
// "[object Object]"
```

In an expression context, `{}` is an object literal.

But in a statement context:

```text
{} + [];
```

The leading `{}` can be parsed as an empty block, followed by unary plus applied to the array:

```text
+[];
// 0
```

Therefore, some browser consoles or script contexts may show `0` for the second expression.

**Interview takeaway:** JavaScript parsing rules can change the interpretation of the same-looking tokens.

## **5. Objects and Arrays: Reference Equality**

Both `==` and `===` compare two objects by identity when both operands are objects.

They do not compare their contents.

```js
const first = [1, 2, 3];
const second = [1, 2, 3];

const third = first;

console.log(first == second);
// false

console.log(first === second);
// false

console.log(first === third);
// true
```

Why?

* `first` and `second` refer to different array objects.
* `third` refers to the same array object as `first`.

For deep equality, use an appropriate deep comparison implementation or library rather than `==`.

### **An important exception: Object compared with primitive**

```js
console.log([] == "");
// true

console.log([1] == 1);
// true

console.log([1, 2] == "1,2");
// true
```

Here, the object is converted to a primitive before comparison.

## **6. Complete List of Falsy Values**

JavaScript has eight standard falsy values.

| #   | Value       | Type      |
| --- | ----------- | --------- |
| 1   | `false`     | Boolean   |
| 2   | `0`         | Number    |
| 3   | `-0`        | Number    |
| 4   | `0n`        | BigInt    |
| 5   | `""`        | String    |
| 6   | `null`      | Null      |
| 7   | `undefined` | Undefined |
| 8   | `NaN`       | Number    |

There is also the legacy browser-specific `document.all` exception, which behaves unusually in boolean conversion and loose equality.

### **Important: Falsy does not mean loosely equal**

There are three useful groups to remember:

**Group 1: Numerically equivalent falsy values**

```text
false == 0;  // true
0 == "";     // true
0n == false; // true
-0 == 0;     // true
```

**Group 2: Nullish values**

```text
null == undefined; // true
null == 0;         // false
null == false;     // false
```

**Group 3: NaN**

```text
NaN == NaN;  // false
NaN === NaN; // false
```

### **Surprisingly truthy values**

```text
Boolean([]);                  // true
Boolean({});                  // true
Boolean("0");                 // true
Boolean("false");             // true
Boolean("   ");               // true
Boolean(new Boolean(false));  // true
Boolean(new Number(0));       // true
Boolean(Infinity);            // true
Boolean(-Infinity);           // true
```

**Important:** Objects are truthy, even when they wrap falsy primitive values.

## **7. **`Object.is()`** vs **`===`

JavaScript also provides `Object.is()`.

It is useful when you need to distinguish positive and negative zero or correctly compare `NaN`.

| Expression            | Result  |
| --------------------- | ------- |
| `NaN === NaN`         | `false` |
| `Object.is(NaN, NaN)` | `true`  |
| `+0 === -0`           | `true`  |
| `Object.is(+0, -0)`   | `false` |
| `5 === 5`             | `true`  |
| `Object.is(5, 5)`     | `true`  |

```js
console.log(NaN === NaN);
// false

console.log(Object.is(NaN, NaN));
// true

console.log(+0 === -0);
// true

console.log(Object.is(+0, -0));
// false
```

### **Where does React use **`Object.is()`**?**

This is particularly relevant to React developers.

React uses `Object.is` for certain equality checks, including:

* State update equality checks.
* `useMemo` dependency comparisons.
* `useCallback` dependency comparisons.
* Default shallow prop comparisons in `React.memo` (each prop is compared using `Object.is`).

Example:

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(previous => previous + 1);
  };

  return (
    <button onClick={increment}>
      Count: {count}
    </button>
  );
}
```

If you set state to the same value according to `Object.is`, React can skip an unnecessary re-render of that component. This is an optimization, not a guarantee that React will never call the component function.

## **8. One Deliberate Use Case for **`==`

You can use loose equality to check for both `null` and `undefined`.

```js
const value = null;

if (value == null) {
  console.log("Value is missing");
}
```

This is equivalent to:

```js
if (value === null || value === undefined) {
  console.log("Value is missing");
}
```

It does not match other falsy values:

```text
0 == null;      // false
false == null;  // false
"" == null;     // false
```

This is a legitimate and commonly recognized use of `==`, provided the intention is clear.

## **9. Practical React and Enterprise Application Examples**

### **Example 1: API response validation**

Suppose an API returns:

```js
const response = {
  userId: 101,
  name: "John",
  age: 0,
  email: null
};
```

Incorrect:

```js
if (!response.age) {
  console.log("Age is missing");
}
```

This incorrectly treats `0` as missing.

Better:

```js
if (response.age == null) {
  console.log("Age is missing");
}
```

Or use strict checks:

```js
if (
  response.age === null ||
  response.age === undefined
) {
  console.log("Age is missing");
}
```

### **Example 2: Default values in React**

```js
function Employee({ name, experience }) {
  const displayName = name ?? "Unknown";
  const displayExperience = experience ?? 0;

  return (
    <div>
      <p>Name: {displayName}</p>
      <p>Experience: {displayExperience}</p>
    </div>
  );
}
```

Using `??` preserves valid values such as `0`, `false`, and `""`.

### **Example 3: Form validation**

```js
function validateAmount(amount) {
  if (amount == null) {
    return "Amount is required";
  }

  if (typeof amount !== "number") {
    return "Amount must be a number";
  }

  if (!Number.isFinite(amount)) {
    return "Amount must be finite";
  }

  if (amount <= 0) {
    return "Amount must be greater than zero";
  }

  return "Valid amount";
}

console.log(validateAmount(null));
console.log(validateAmount(0));
console.log(validateAmount(1000));
```

This is useful in banking, insurance, and financial applications where `0`, missing values, and invalid numeric inputs must be handled differently.

## **10. Senior JavaScript Interview Questions**

**Test your understanding**

7/7 answered

**1. What is the output of \`0 == false\`?**

true

false

TypeError

**Correct**

Boolean false is converted to numeric zero.

**2. What is the output of \`[] == ![]\`?**

true

false

TypeError

**Correct**

![] becomes false; false becomes 0; [] becomes an empty string, which converts to 0.

**3. What is the output of \`null == 0\`?**

true

false

undefined

**Incorrect — false**

The special nullish equality rule only matches null with undefined. Null does not loosely equal zero.

**4. What is the output of \`NaN === NaN\`?**

true

false

TypeError

**Correct**

NaN is unequal to every value, including itself.

**5. What is the output of \`Object.is(+0, -0)\`?**

true

false

undefined

**Correct**

Object.is distinguishes positive zero from negative zero.

**6. What is the output of \`[] === []\`?**

true

false

TypeError

**Correct**

Each array literal creates a new object, so their identities differ.

**7. Which comparison preserves zero as a valid value when providing a fallback?**

value || 10

value ?? 10

value == 10

**Correct**

Nullish coalescing falls back only for null or undefined.

