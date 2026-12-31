JavaScript variables can hold 8 standard data types: **7 Primitive types** and **1 Object type**.

Primitive types hold raw, immutable values and are passed by value. The Object type represents complex data structures and is passed by reference.

Here is a complete guide to all 8 JavaScript data types with 3 concrete code examples for each.

---

## 1. String

*Represents a sequence of characters used to store text. Strings can be enclosed in single quotes, double quotes, or backticks (template literals).*

```javascript
// Example 1: Basic string using double or single quotes
const greeting = "Hello, world!";
const character = 'A';

// Example 2: String concatenation
const firstName = "John";
const lastName = "Doe";
const fullName = firstName + " " + lastName; // "John Doe"

// Example 3: Template literals (allows multi-line and interpolation)
const age = 30;
const bio = `I am ${age} years old.
I live in New York.`;

```

---

## 2. Number

*Represents both integer and floating-point numbers. It also includes special numeric values like `Infinity`, `-Infinity`, and `NaN` (Not-a-Number).*

```javascript
// Example 1: Integers and floats
const score = 100;
const price = 99.99;

// Example 2: Exponential notation
const billion = 1e9; // 1,000,000,000
const micro = 1e-6;  // 0.000001

// Example 3: Special number values
console.log(10 / 0); // Output: Infinity
console.log("apple" / 2); // Output: NaN

```

---

## 3. BigInt

*Represents whole numbers larger than the `Number` type's safe integer limit (`2^53 - 1`). Created by appending `n` to the end of an integer or calling `BigInt()`.*

```javascript
// Example 1: Creating a BigInt by appending 'n'
const hugeNumber = 90071992547409912345n;

// Example 2: Creating a BigInt using the constructor function
const anotherHugeNum = BigInt("90071992547409912345");

// Example 3: BigInt math operations (cannot be mixed with standard Numbers)
const bigA = 10n;
const bigB = 20n;
console.log(bigA * bigB); // Output: 200n

```

---

## 4. Boolean

*Represents a logical entity and can have only two values: `true` or `false`.*

```javascript
// Example 1: Explicit boolean values
const isLoggedIn = true;
const isGameOver = false;

// Example 2: Booleans resulting from comparisons
const isAdult = 25 >= 18; 
// Output: true

// Example 3: Booleans resulting from logical operators
const hasAccess = isLoggedIn && isAdult; 
// Output: true

```

---

## 5. Undefined

*A variable that has been declared but has not yet been assigned a value is automatically assigned the value `undefined`.*

```javascript
// Example 1: Uninitialized variable
let userAge;
console.log(userAge); 
// Output: undefined

// Example 2: Accessing a non-existent object property
const user = { name: "Alice" };
console.log(user.email); 
// Output: undefined

// Example 3: Function parameters that are not provided
function greet(name) {
  console.log("Hello " + name);
}
greet(); 
// Output: "Hello undefined"

```

---

## 6. Null

*Represents the intentional absence of any object value. It is explicitly assigned to a variable to indicate it holds "nothing".*

```javascript
// Example 1: Explicitly clearing a variable's value
let currentUser = "Bob";
currentUser = null; // Bob logged out

// Example 2: Returning null from a search/query when no result is found
const missingElement = document.getElementById("non-existent-id");
// missingElement is null

// Example 3: Checking for null vs undefined (strict equality)
console.log(null === undefined); // Output: false
console.log(null == undefined);  // Output: true

```

---

## 7. Symbol

*Introduced in ES6, a Symbol is a unique and immutable primitive value often used as a unique identifier for object properties.*

```javascript
// Example 1: Creating unique symbols
const sym1 = Symbol("id");
const sym2 = Symbol("id");
console.log(sym1 === sym2); 
// Output: false (every Symbol is guaranteed unique)

// Example 2: Using Symbols as hidden object keys
const idKey = Symbol("id");
const user = {
  name: "Charlie",
  [idKey]: 12345
};
console.log(user[idKey]); 
// Output: 12345

// Example 3: Global symbol registry using Symbol.for()
const globalSym1 = Symbol.for("app.config");
const globalSym2 = Symbol.for("app.config");
console.log(globalSym1 === globalSym2); 
// Output: true

```

---

## 8. Object (Non-Primitive)

*Objects are complex data structures used to store collections of data and more complex entities. Unlike primitives, objects are mutable and passed by reference. Arrays, Functions, Dates, and RegExp are all built on top of the Object type.*

```javascript
// Example 1: Plain Object literal (Key-Value store)
const car = {
  make: "Toyota",
  model: "Camry",
  startEngine: function() {
    return "Vroom!";
  }
};
console.log(car.make); // Output: "Toyota"

// Example 2: Arrays (an ordered list, structurally an Object in JS)
const colors = ["red", "green", "blue"];
colors.push("yellow"); // Mutating the array
console.log(typeof colors); // Output: "object"

// Example 3: Reference sharing (modifying copy modifies original)
const person = { name: "Dave" };
const personCopy = person; 
personCopy.name = "David";
console.log(person.name); 
// Output: "David" (both point to the same object in memory)

```

************************

# **3.1 JavaScript Data Types — Complete Guide**

Your classification is correct: JavaScript has **7 primitive types and 1 non-primitive category (Object)**.

There are a few important technical details worth correcting for senior-level interviews, particularly around pass-by-value, object references, `null`, `typeof`, and Symbol properties.

## **1. Overview of all 8 data types**

| Data type | Category      | Example            | `typeof` result |
| --------- | ------------- | ------------------ | --------------- |
| String    | Primitive     | `"Hello"`          | `"string"`      |
| Number    | Primitive     | `100`              | `"number"`      |
| BigInt    | Primitive     | `100n`             | `"bigint"`      |
| Boolean   | Primitive     | `true`             | `"boolean"`     |
| Undefined | Primitive     | `undefined`        | `"undefined"`   |
| Null      | Primitive     | `null`             | `"object"`\*    |
| Symbol    | Primitive     | `Symbol("id")`     | `"symbol"`      |
| Object    | Non-primitive | `{ name: "Alex" }` | `"object"`      |

\* `typeof null === "object"` is a historical JavaScript behavior retained for backward compatibility.

## **2. Important corrections to your notes**

### **A. Objects are not technically passed by reference**

Your explanation says primitives are passed by value and objects are passed by reference.

A more accurate explanation is:

**JavaScript always passes arguments by value.** When an object is passed, the value being copied is an object reference.

```js
const user1 = { name: "Alex" };

const user2 = user1;

user2.name = "John";

console.log(user1.name);
// John
```

Both variables contain references to the same object.

But consider reassignment:

```js
let user1 = { name: "Alex" };

function updateUser(user) {
  user = { name: "John" };
}

updateUser(user1);

console.log(user1.name);
// Alex
```

Reassigning the parameter does not change the caller's variable.

This is called **pass-by-value of an object reference**, not pass-by-reference.

### **B. Primitive values are immutable**

```js
let name = "Alex";

name.toUpperCase();

console.log(name);
// Alex
```

String methods return new strings. They do not modify the original string.

However, a variable holding a primitive can be reassigned:

```js
let age = 25;

age = 30;

console.log(age);
// 30
```

Remember: primitive values are immutable; variables holding them are not necessarily immutable.

### **C. **`null`** is a primitive despite **`typeof null`

```js
console.log(typeof null);
// object

console.log(null === undefined);
// false
```

Although `typeof null` returns `"object"`, `null` is a primitive value according to the JavaScript language specification.

### **D. Objects include more than plain objects**

These are all objects:

```js
const user = {};
const numbers = [];
const date = new Date();
const regex = /hello/;
const map = new Map();
const set = new Set();

function greet() {}

console.log(typeof user);    // object
console.log(typeof numbers); // object
console.log(typeof date);    // object
console.log(typeof regex);   // object
console.log(typeof map);     // object
console.log(typeof set);     // object
console.log(typeof greet);   // function
```

Functions are callable objects, but `typeof` identifies them as `"function"`.

## **3. Important concepts for each data type**

### **1. String**

Strings are immutable sequences of UTF-16 code units.

```js
const message = "Hello JavaScript";

// Length
console.log(message.length);

// Access character
console.log(message[0]);
// H

// Strings are immutable
const result = message.toUpperCase();

console.log(result);  // HELLO JAVASCRIPT
console.log(message); // Hello JavaScript
```

**Interview points:**

- Single quotes, double quotes, and template literals are supported.
- Template literals support interpolation and multiline strings.
- Strings are immutable.
- `length` counts UTF-16 code units, not necessarily user-perceived characters.

### **2. Number**

JavaScript uses IEEE 754 double-precision floating-point numbers for its standard Number type.

```js
// Floating-point precision issue
console.log(0.1 + 0.2);
// 0.30000000000000004

// Safe integer boundaries
console.log(Number.MAX_SAFE_INTEGER);
// 9007199254740991

console.log(Number.MIN_SAFE_INTEGER);
// -9007199254740991

// NaN behavior
console.log(typeof NaN);
// number

console.log(Number.isNaN(NaN));
// true
```

**Important interview points:**

- JavaScript does not have separate integer and float types within `Number`.
- `NaN` is a special Number value.
- `Infinity` and `-Infinity` are Number values.
- Floating-point calculations can produce precision errors.
- For financial applications, consider integer minor units (paise/cents) or a decimal arithmetic library.

### **3. BigInt**

BigInt is useful when integer values exceed the safe integer range of Number.

```js
const numberValue = 9007199254740991;
const bigIntValue = 9007199254740993n;

console.log(numberValue);
// 9007199254740991

console.log(bigIntValue);
// 9007199254740993n
```

Important differences:

```js
console.log(10n + 20n);
// 30n

// Cannot mix Number and BigInt directly
// console.log(10n + 20); // TypeError

// Convert explicitly
console.log(10n + BigInt(20));
// 30n

// BigInt division truncates fractional parts
console.log(10n / 3n);
// 3n
```

**Important:** `JSON.stringify()` does not serialize BigInt by default.

```js
const data = { amount: 100n };

// JSON.stringify(data); // TypeError
```

### **4. Boolean**

Boolean represents logical values: `true` and `false`.

```js
const isAuthenticated = true;
const isAdmin = false;

console.log(isAuthenticated && isAdmin);
// false

console.log(isAuthenticated || isAdmin);
// true

console.log(!isAuthenticated);
// false
```

An important distinction is Boolean values versus truthy/falsy values.

```js
console.log(Boolean("Hello")); // true
console.log(Boolean(100));     // true
console.log(Boolean([]));      // true
console.log(Boolean({}));      // true

console.log(Boolean(""));        // false
console.log(Boolean(0));         // false
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));       // false
```

**Senior interview point:** Empty arrays and empty objects are truthy in JavaScript.

### **5. Undefined**

`undefined` commonly indicates that a value has not been assigned or is unavailable.

```js
// Uninitialized variable
let age;
console.log(age); // undefined

// Missing property
const user = { name: "Alex" };
console.log(user.email); // undefined

// Missing function argument
function greet(name) {
  return name;
}

console.log(greet()); // undefined
```

Other examples:

```js
function calculate() {
  // No explicit return
}

console.log(calculate());
// undefined

const users = ["Alex", "John"];

console.log(users[10]);
// undefined
```

**Important distinction:**

- An undeclared variable is not the same as a variable whose value is `undefined`.
- Reading an undeclared variable normally causes a `ReferenceError`.
- `typeof` an undeclared identifier returns `"undefined"`.

```js
console.log(typeof unknownVariable);
// undefined

// console.log(unknownVariable);
// ReferenceError
```

### **6. Null**

`null` represents an intentional absence of a value.

```js
let selectedUser = null;

// Assign an object later
selectedUser = { name: "Alex" };

console.log(selectedUser.name);
// Alex
```

A common interview comparison:

```js
console.log(null == undefined);
// true

console.log(null === undefined);
// false
```

Use strict equality when checking for null:

```js
if (selectedUser === null) {
  console.log("No user selected");
}
```

**Important:** `null` and `undefined` have different meanings, even though loose equality considers them equal.

### **7. Symbol**

Symbol creates unique primitive identifiers, often useful for object property keys.

```js
const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1 === id2);
// false
```

Symbol properties are not included in ordinary string-key enumeration:

```js
const id = Symbol("userId");

const user = {
  name: "Alex",
  [id]: 101
};

console.log(Object.keys(user));
// ["name"]

console.log(Object.getOwnPropertySymbols(user));
// [Symbol(userId)]

console.log(user[id]);
// 101
```

**Important correction:** Symbol properties are not truly private or hidden. They can still be discovered using reflection methods such as `Object.getOwnPropertySymbols()` or `Reflect.ownKeys()`.

Global Symbol registry:

```js
const first = Symbol.for("app.id");
const second = Symbol.for("app.id");

console.log(first === second);
// true

console.log(Symbol.keyFor(first));
// app.id
```

### **8. Object**

Objects store collections of properties and can contain nested data and behavior.

```js
const employee = {
  name: "Alex",
  role: "Developer",
  address: {
    city: "Pune"
  }
};

console.log(employee.address.city);
// Pune
```

Objects are mutable:

```js
employee.role = "Senior Developer";

console.log(employee.role);
// Senior Developer
```

`const` does not make an object immutable:

```js
const user = {
  name: "Alex"
};

user.name = "John"; // Allowed

// user = {}; // TypeError: cannot reassign const
```

To prevent certain mutations, JavaScript provides:

```js
const user = {
  name: "Alex"
};

Object.freeze(user);

// user.name = "John"; // Fails silently in non-strict mode
// Throws TypeError in strict mode

console.log(user.name);
// Alex
```

Note that `Object.freeze()` is shallow by default. Nested objects are not automatically frozen.

## **4. **`typeof`** operator — very important interview topic**

The `typeof` operator identifies the type category of a value.

```js
console.log(typeof "Hello");       // string
console.log(typeof 100);           // number
console.log(typeof 100n);          // bigint
console.log(typeof true);          // boolean
console.log(typeof undefined);     // undefined
console.log(typeof null);          // object
console.log(typeof Symbol("id"));  // symbol
console.log(typeof {});            // object
console.log(typeof []);            // object
console.log(typeof function () {}); // function
```

### **How to check arrays and null correctly**

```js
const values = [];

console.log(typeof values);
// object

console.log(Array.isArray(values));
// true

console.log(values instanceof Array);
// true

console.log(typeof null);
// object

console.log(null === null);
// true
```

Prefer `Array.isArray()` to identify arrays.

## **5. Primitive vs Object — comparison**

| Feature    | Primitive                           | Object                                            |
| ---------- | ----------------------------------- | ------------------------------------------------- |
| Examples   | String, Number, Boolean             | Object, Array, Function                           |
| Mutability | Immutable values                    | Generally mutable                                 |
| Assignment | Copies value                        | Copies object reference                           |
| Comparison | Value-based for most primitives     | Reference identity                                |
| Properties | Temporary boxing can expose methods | Can store properties                              |
| `typeof`   | Depends on primitive                | Usually `"object"`; functions return `"function"` |

Example of primitive copying:

```js
let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20
```

Example of object reference sharing:

```js
const a = { value: 10 };
const b = a;

b.value = 20;

console.log(a.value); // 20
console.log(b.value); // 20
```

Object comparison:

```js
console.log({} === {}); 
// false

const first = {};
const second = first;

console.log(first === second);
// true
```

Two different objects are not equal merely because they contain identical properties.

## **6. Practical React examples**

Understanding JavaScript data types is especially important when handling API responses and React state.

**Scenario 1: API returns null**

```js
const user = null;

const userName = user?.name ?? "Guest";

console.log(userName);
// Guest
```

**Scenario 2: API returns an empty array**

```js
const users = [];

if (Array.isArray(users) && users.length === 0) {
  console.log("No users found");
}
```

**Scenario 3: Handle undefined API properties**

```js
const response = {
  user: {
    name: "Alex"
  }
};

const email = response.user.email ?? "Email not available";

console.log(email);
// Email not available
```

**Scenario 4: Avoid truthiness mistakes**

```js
const accountBalance = 0;

// Incorrect: 0 is falsy
const balance1 = accountBalance || 100;

// Correct: only use fallback for null or undefined
const balance2 = accountBalance ?? 100;

console.log(balance1); // 100
console.log(balance2); // 0
```

This distinction is particularly important in banking applications where zero is a valid balance.

## **7. Senior React / JavaScript interview questions**

Test your understanding with these scenarios.

**Knowledge check**

6/6 answered

**Q1. What is the output of typeof null?**

undefined

object

null

number

**Correct**

typeof null returns object because of a historical JavaScript behavior.

**Q2. What is the output of this code?**

const a = { value: 10 };\nconst b = a;\nb.value = 20;\nconsole.log(a.value);

10

20

undefined

TypeError

**Correct**

Both variables reference the same object. Mutating through b is visible through a.

**Q3. Which values are falsy?**

[] and {}

0, empty string, null

'0' and false

All objects

**Correct**

Zero, empty string, null, undefined, false, NaN, and 0n are falsy.

**Q4. What happens when you execute 10n + 20?**

30n

30

TypeError

NaN

**Incorrect — TypeError**

BigInt and Number cannot be mixed in arithmetic without explicit conversion.

**Q5. Which method correctly checks whether a value is an array?**

typeof value === 'array'

value instanceof Object

Array.isArray(value)

typeof value === 'object'

**Correct**

Array.isArray() reliably identifies arrays, including across realms.

**Q6. What happens when a const object property is changed?**

Always TypeError

Allowed unless the object is frozen or otherwise restricted

The const variable becomes let

The object is copied

**Correct**

const prevents reassignment of the binding, not mutation of the referenced object.

**Score: 5 / 6**

Try again

**Recommended next topic:** JavaScript type coercion, implicit conversion, explicit conversion, `==` vs `===`, and tricky interview output questions. These build directly on the 8 data types.
