
******************

# **3.2.5. JavaScript **`null`**, **`undefined`**, and Undeclared Variables**

Your notes cover the main differences correctly. However, there are a few important technical corrections, especially around **undeclared variables, strict mode, **`typeof`**, and variable initialization**.

These three states are frequently tested in JavaScript interviews because they involve variable declarations, scope, execution, and error handling.

## **1. TL;DR — Difference between **`null`**, **`undefined`**, and undeclared**

| Feature            | `null`                      | `undefined`                                    | Undeclared                                        |
| ------------------ | --------------------------- | ---------------------------------------------- | ------------------------------------------------- |
| Meaning            | Explicit absence of a value | Value indicating missing or uninitialized data | No accessible variable binding exists             |
| Is it a value?     | Yes                         | Yes                                            | No                                                |
| Type / behavior    | `typeof` returns `"object"` | `typeof` returns `"undefined"`                 | `typeof` normally returns `"undefined"`           |
| How it occurs      | Explicit assignment         | Default initialization, missing property, etc. | Identifier was never declared or is inaccessible  |
| Strict equality    | `value === null`            | `value === undefined`                          | Direct access throws                              |
| Boolean conversion | `false`                     | `false`                                        | Cannot convert without first resolving identifier |
| Direct access      | Works                       | Works                                          | `ReferenceError`                                  |
| `typeof` check     | `"object"`                  | `"undefined"`                                  | `"undefined"` for an unresolvable identifier      |

**Interview answer:**

- `null`: A developer explicitly assigns an empty or absent value.
- `undefined`: A variable exists but has not received a value, or a value is missing.
- Undeclared: JavaScript cannot resolve the identifier because no accessible binding exists.

## **2. JavaScript primitive types**

JavaScript has seven primitive types:

1. String
2. Number
3. BigInt
4. Boolean
5. Undefined
6. Symbol
7. Null

```js
const primitiveTypes = [
  "string",
  "number",
  "bigint",
  "boolean",
  "undefined",
  "symbol",
  "null"
];
```

Both `null` and `undefined` are primitive values.

However, JavaScript has a historical behavior:

```js
console.log(typeof null);
// "object"

console.log(typeof undefined);
// "undefined"
```

`typeof null === "object"` is a legacy JavaScript behavior. It does not mean null is actually an object.

## **3. Understanding **`undefined`

`undefined` is a primitive value that commonly indicates that a variable has been declared but not initialized with an explicit value.

JavaScript also produces `undefined` in several other situations.

### **Scenario 1: Variable declared but not initialized**

```js
let userName;

console.log(userName);
// undefined

console.log(typeof userName);
// "undefined"
```

The variable binding exists, but its value is undefined.

### **Important distinction: **`var`** vs **`let`** vs **`const`

```js
var a;

console.log(a);
// undefined

let b;

console.log(b);
// undefined

const c;
// SyntaxError: Missing initializer in const declaration
```

`var` bindings are initialized to `undefined` during declaration instantiation.

`let` bindings exist but remain uninitialized until execution reaches their declaration. They cannot be accessed during that period because of the Temporal Dead Zone (TDZ).

`const` must have an initializer.

### **Scenario 2: Function without a return statement**

```js
function doNothing() {
  console.log("Executing function");
}

const result = doNothing();

console.log(result);
// undefined
```

A function that does not explicitly return a value returns `undefined`.

The same applies to an explicit empty return:

```js
function getUser() {
  return;
}

console.log(getUser());
// undefined
```

### **Scenario 3: Missing object property**

```js
const user = {
  name: "Sudhir",
  age: 30
};

console.log(user.name);
// "Sudhir"

console.log(user.email);
// undefined
```

Accessing a missing property normally returns `undefined`.

### **Scenario 4: Missing function arguments**

```js
function greet(name) {
  console.log(name);
}

greet();
// undefined
```

If an argument is omitted, its corresponding parameter receives `undefined`.

### **Scenario 5: Array index does not exist**

```js
const numbers = [10, 20, 30];

console.log(numbers[5]);
// undefined
```

### **Scenario 6: Explicitly assigning undefined**

```js
let userName = "Sudhir";

userName = undefined;

console.log(userName);
// undefined
```

Although this is valid, explicitly assigning `undefined` is not always the clearest way to represent an intentional reset. Depending on the application, `null` may communicate that intention better.

## **4. Understanding **`null`

`null` is a primitive value that represents an intentional absence of a value.

Unlike an uninitialized variable, `null` is explicitly assigned.

### **Scenario 1: Explicit assignment**

```js
let user = null;

console.log(user);
// null

console.log(typeof user);
// "object"

console.log(user === null);
// true
```

### **Scenario 2: Resetting a variable**

```js
let selectedUser = {
  id: 101,
  name: "Sudhir"
};

selectedUser = null;

console.log(selectedUser);
// null
```

This indicates that no user is currently selected.

### **Scenario 3: DOM query returns null**

```js
const element = document.getElementById("missing-element");

console.log(element);
// null
```

When an element does not exist, `getElementById()` returns `null`.

### **Scenario 4: Node.js file operation**

For callback-based Node.js APIs that follow the error-first callback convention, the first argument is `null` when there is no error.

```js
const fs = require("node:fs");

fs.readFile("example.txt", "utf8", (error, data) => {
  if (error) {
    console.error(error);
    return;
  }

  console.log(data);
});
```

When the operation succeeds, `error` is `null`.

This is a common practical example of using `null` to indicate the absence of an error.

## **5. Understanding undeclared variables**

An undeclared variable is an identifier for which JavaScript cannot find an accessible binding.

For example:

```js
console.log(userName);

// ReferenceError: userName is not defined
```

No accessible declaration exists for `userName`.

### **Important correction to your original notes**

Your original notes say:

> Undeclared variables are created when you assign a value to an identifier that is not previously created using var, let or const.

This is not always true.

It depends on whether the code is running in strict mode.

### **Scenario 1: Assignment to an undeclared identifier in non-strict mode**

```js
function test() {
  userName = "Sudhir";
}

test();

console.log(userName);
// "Sudhir" in a non-strict browser script or applicable non-strict environment
```

In non-strict mode, assigning to an unresolvable identifier can create a property on the global object.

This is an accidental global variable.

### **Scenario 2: Assignment in strict mode**

```js
"use strict";

function test() {
  userName = "Sudhir";
}

test();

// ReferenceError: userName is not defined
```

Strict mode prevents this accidental global assignment.

### **Scenario 3: ES modules**

JavaScript ES modules automatically execute in strict mode.

```js
// app.js (ES module)

function test() {
  userName = "Sudhir";
}

test();

// ReferenceError
```

**Senior interview point:** Undeclared identifiers are not automatically global variables. Accidental global creation is possible only in applicable non-strict environments.

## **6. How to check **`null`**, **`undefined`**, and undeclared variables**

This is one of the most important interview areas.

### **A. Checking undefined using strict equality**

```js
let value;

console.log(value === undefined);
// true

console.log(value === null);
// false
```

This is the preferred check when the variable is known to be declared.

### **B. Checking null using strict equality**

```js
const value = null;

console.log(value === null);
// true

console.log(value === undefined);
// false
```

### **C. Checking both null and undefined**

There are situations where you want to check whether a value is either null or undefined.

You can use loose equality intentionally:

```js
let value = null;

console.log(value == null);
// true

value = undefined;

console.log(value == null);
// true

value = 0;

console.log(value == null);
// false
```

This is one of the few useful cases for `==`.

It checks specifically for `null` or `undefined`.

### **D. Checking using **`typeof`

```js
let userName;

console.log(typeof userName);
// "undefined"

console.log(typeof userName === "undefined");
// true
```

The interesting part is that `typeof` also works with an undeclared identifier:

```js
console.log(typeof unknownVariable);
// "undefined"
```

But direct access throws:

```js
console.log(unknownVariable);
// ReferenceError
```

This behavior makes `typeof` useful when checking whether a global identifier exists.

### **Important TDZ exception**

`typeof` is not universally safe for every undeclared-looking identifier.

```js
{
  console.log(typeof userName);
  // ReferenceError

  let userName = "Sudhir";
}
```

Why?

The `let` binding exists in the block but has not yet been initialized. It is in the Temporal Dead Zone.

## **7. Variable states: declared, initialized, and assigned**

Understanding these three concepts helps distinguish undefined from undeclared.

| Concept        | Meaning                                     |
| -------------- | ------------------------------------------- |
| Declaration    | Establishes a variable binding              |
| Initialization | Gives the binding its initial value         |
| Assignment     | Changes the value of an initialized binding |

Consider:

```js
var a;

let b;

const c = 100;
```

- `a`: Declared and initialized with `undefined`.
- `b`: Declared and initialized when execution reaches `let b`, with `undefined`.
- `c`: Declared and initialized with `100`.

The difference between `var` and `let` is particularly important during declaration instantiation and the TDZ.

### **TDZ example**

```js
console.log(a);
// undefined

var a = 10;
```

Compare:

```js
console.log(b);
// ReferenceError

let b = 10;
```

`var` is initialized to `undefined` before its declaration executes. A `let` binding remains uninitialized until execution reaches its declaration.

## **8. How to distinguish a missing object property from undefined**

Consider:

```js
const user = {
  name: "Sudhir",
  email: undefined
};

console.log(user.phone);
// undefined

console.log(user.email);
// undefined
```

Both expressions return `undefined`.

But there is an important difference:

- `phone` does not exist.
- `email` exists and has an explicitly assigned value of `undefined`.

Use `Object.hasOwn()`:

```js
console.log(Object.hasOwn(user, "phone"));
// false

console.log(Object.hasOwn(user, "email"));
// true
```

You can also use the `in` operator:

```js
console.log("phone" in user);
// false

console.log("email" in user);
// true
```

Remember:

- `Object.hasOwn()` checks own properties.
- `in` checks both own and inherited properties.

### **Real-world API scenario**

```js
const apiResponse = {
  userName: "Sudhir",
  email: undefined
};

if (Object.hasOwn(apiResponse, "email")) {
  console.log("Email field was provided");
} else {
  console.log("Email field is missing");
}
```

This distinction can matter when an API uses property presence to indicate whether a field should be updated.

## **9. Truthy and falsy behavior**

Both `null` and `undefined` are falsy values.

```js
console.log(Boolean(null));
// false

console.log(Boolean(undefined));
// false

console.log(!!null);
// false

console.log(!!undefined);
// false
```

However, remember that not all empty-looking values are falsy.

```js
console.log(Boolean(""));
// false

console.log(Boolean(0));
// false

console.log(Boolean(false));
// false

console.log(Boolean([]));
// true

console.log(Boolean({}));
// true
```

### **Complete falsy values**

There are eight falsy values in standard JavaScript expressions, including the legacy browser value `document.all`:

```text
false
0
-0
0n
""
null
undefined
NaN
```

`document.all` is a legacy browser-specific exception with unusual falsy behavior.

## **10. **`||`** vs **`??`** — Important difference**

These operators are especially useful when handling null and undefined in React applications.

### **Logical OR (**`||`**)**

Returns the right-hand value when the left-hand value is falsy.

```js
const userName = null || "Guest";

console.log(userName);
// Guest

const age = 0 || 18;

console.log(age);
// 18
```

### **Nullish coalescing (**`??`**)**

Returns the right-hand value only when the left-hand value is `null` or `undefined`.

```js
const userName = null ?? "Guest";

console.log(userName);
// Guest

const age = 0 ?? 18;

console.log(age);
// 0
```

### **Comparison**

\| Value | `value || "Default"` | `value ?? "Default"` |\
\|---|---|---|\
\| `null` | Default | Default |\
\| `undefined` | Default | Default |\
\| `0` | Default | 0 |\
\| `false` | Default | false |\
\| `""` | Default | `""` |\
\| `NaN` | Default | NaN |

**Interview recommendation:** Prefer `??` when the requirement is to provide a fallback only for null or undefined.

## **11. Optional chaining (**`?.`**)**

Optional chaining safely accesses nested properties when an intermediate value is null or undefined.

### **Without optional chaining**

```js
const user = null;

console.log(user.address.city);
// TypeError
```

### **With optional chaining**

```js
const user = null;

console.log(user?.address?.city);
// undefined
```

### **Practical API example**

```js
const response = {
  user: {
    profile: {
      name: "Sudhir"
    }
  }
};

console.log(response.user?.profile?.name);
// Sudhir

console.log(response.user?.contact?.email);
// undefined
```

Optional chaining prevents errors caused by nullish intermediate values.

However, it does not protect against an undeclared root identifier:

```js
console.log(unknownUser?.name);
// ReferenceError
```

If you need to check a potentially undeclared global identifier, use `typeof` first.

```js
if (typeof unknownUser !== "undefined") {
  console.log(unknownUser?.name);
}
```

## **12. Practical React scenarios**

### **Scenario 1: API response contains null or undefined**

Suppose a user profile API returns:

```js
const user = {
  name: "Sudhir",
  email: null,
  phone: undefined
};
```

Avoid directly accessing nested properties without validation.

```js
function UserProfile({ user }) {
  return (
    <div>
      <p>Name: {user?.name ?? "Not available"}</p>
      <p>Email: {user?.email ?? "Not available"}</p>
      <p>Phone: {user?.phone ?? "Not available"}</p>
    </div>
  );
}
```

### **Scenario 2: Controlled React input**

React controlled text inputs should receive a string value, not switch between `undefined`, `null`, and strings.

Incorrect:

```jsx
<input value={user.email} onChange={handleChange} />
```

If `user.email` is null or undefined, this can lead to controlled/uncontrolled input warnings or unexpected behavior.

Better:

```jsx
<input
  value={user.email ?? ""}
  onChange={handleChange}
/>
```

### **Scenario 3: Default API values**

```js
const response = {
  accountBalance: 0,
  accountHolder: null,
  currency: undefined
};

const balance = response.accountBalance ?? 1000;
const holder = response.accountHolder ?? "Unknown";
const currency = response.currency ?? "INR";

console.log(balance);
// 0

console.log(holder);
// Unknown

console.log(currency);
// INR
```

Using `||` for the balance would incorrectly replace zero with 1000.

### **Scenario 4: Handling API field presence**

Suppose a PATCH API distinguishes between:

- Field omitted: Do not update it.
- Field set to `null`: Clear the existing value.
- Field set to a string: Update the value.

```js
function updateUserProfile(payload) {
  if (Object.hasOwn(payload, "email")) {
    if (payload.email === null) {
      console.log("Clear email");
    } else {
      console.log("Update email:", payload.email);
    }
  } else {
    console.log("Leave email unchanged");
  }
}

updateUserProfile({});
// Leave email unchanged

updateUserProfile({ email: null });
// Clear email

updateUserProfile({ email: "user@example.com" });
// Update email: user@example.com
```

This is an important distinction in enterprise APIs.

## **13. Common interview mistakes**

| Incorrect assumption                                              | Correct understanding                                      |
| ----------------------------------------------------------------- | ---------------------------------------------------------- |
| `null` is an object                                               | It is a primitive; `typeof null` is a legacy quirk         |
| `undefined` means undeclared                                      | Undefined can be the value of a declared binding           |
| Every undeclared assignment creates a global                      | Only in applicable non-strict environments                 |
| `typeof` always avoids ReferenceError                             | It throws for lexical bindings in the TDZ                  |
| `== null` checks only null                                        | It checks both null and undefined                          |
| `null` and `undefined` are equal with `===`                       | They are equal only with `==`                              |
| Empty object is falsy                                             | Objects are truthy                                         |
| Optional chaining handles undeclared variables                    | It handles nullish values, not unresolved root identifiers |
| `let` is initialized to undefined before its declaration executes | It remains uninitialized in the TDZ                        |

## **14. Quick revision cheat sheet**

```js
// NULL
const a = null;

console.log(typeof a);
// object

console.log(a === null);
// true

console.log(Boolean(a));
// false


// UNDEFINED
let b;

console.log(b);
// undefined

console.log(typeof b);
// undefined

console.log(b === undefined);
// true


// UNDECLARED
console.log(typeof unknownVariable);
// undefined

// console.log(unknownVariable);
// ReferenceError


// LOOSE EQUALITY
console.log(null == undefined);
// true

console.log(null === undefined);
// false


// NULLISH COALESCING
console.log(null ?? "Default");
// Default

console.log(0 ?? "Default");
// 0


// OPTIONAL CHAINING
const user = null;

console.log(user?.name);
// undefined
```

## **15. Senior-level interview questions**

**Q1. What is the difference between undefined and undeclared?**

Undefined is a valid JavaScript primitive value that can be stored in an existing variable. Undeclared means JavaScript cannot resolve the identifier to an accessible binding.

**Q2. Why does **`typeof undeclaredVariable`** not throw an error?**

The `typeof` operator has special behavior for unresolvable identifiers and returns the string `"undefined"`. However, it does not suppress errors for lexical bindings in the TDZ.

**Q3. Why is **`typeof null`** equal to object?**

It is a historical JavaScript language behavior retained for backward compatibility. Null remains a primitive value.

**Q4. Can you create a global variable without using **`var`**, **`let`**, or **`const`**?**

In applicable non-strict scripts, assigning to an unresolvable identifier can create a global object property. Strict mode and ES modules throw a ReferenceError instead.

**Q5. What is the difference between **`||`** and **`??`**?**

`||` checks all falsy values. `??` checks only null and undefined.

**Q6. How do you determine whether an object property is missing or explicitly undefined?**

Use `Object.hasOwn()` to check whether the object has that property.

**Q7. What is the difference between null and undefined in an API PATCH request?**

An omitted property can mean no update, while an explicit null can mean clear the existing value. The exact behavior depends on the API contract.

## **16. Practice quiz**

**Test your understanding**

8/8 answered

**1. What is typeof null?**

null

undefined

object

boolean

Correct

This is a legacy JavaScript behavior. Null is still a primitive.

**2. What happens when you access an undeclared identifier?**

Returns null

Returns undefined

ReferenceError

TypeError

Correct answer: ReferenceError

No accessible binding exists, so direct identifier resolution throws ReferenceError.

**3. What does typeof undeclaredVariable return?**

ReferenceError

undefined

null

object

Correct answer: undefined

typeof has special behavior for unresolvable identifiers.

**4. Which comparison checks both null and undefined?**

value === null

value === undefined

value == null

typeof value === null

Correct

Loose equality deliberately treats null and undefined as equal.

**5. What happens when you access a let binding inside its TDZ using typeof?**

Returns undefined

Returns null

ReferenceError

TypeError

Correct answer: ReferenceError

The lexical binding exists but has not yet been initialized.

**6. Which operator preserves zero while providing a fallback for nullish values?**

||

??

&&

!

Correct answer: ??

Nullish coalescing falls back only for null and undefined.

**7. How can you distinguish a missing property from an own property containing undefined?**

typeof

Boolean

Object.hasOwn()

String()

Correct

Object.hasOwn checks whether the object has the property itself.

**8. What does an omitted function argument receive?**

null

false

undefined

ReferenceError

Correct answer: undefined

A parameter without a corresponding argument receives undefined.

# **3 / 8**

Retry quiz

**Recommended next topic:** JavaScript Type Coercion — Abstract Operations (`ToPrimitive`, `ToString`, `ToNumber`), implicit conversion, `Symbol.toPrimitive`, `valueOf()`, `toString()`, and tricky interview expressions.
