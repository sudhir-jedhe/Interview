# **3.2 JavaScript Primitive Data Types – Complete Guide**

Your explanation is fundamentally correct. However, there are a few important technical details worth refining, especially around **immutability, autoboxing, memory/reference behavior, and primitive wrapper objects**.

Let's build this into senior-level JavaScript study notes.

## **1. What are primitive data types?**

A primitive is a value that is not an object.

JavaScript has seven primitive data types:

| Primitive | Description                       | Example        |
| --------- | --------------------------------- | -------------- |
| String    | Textual data                      | `"Hello"`      |
| Number    | Integer and floating-point values | `100`, `10.5`  |
| Boolean   | Logical true/false                | `true`         |
| Undefined | Missing or uninitialized value    | `undefined`    |
| Null      | Intentional absence of a value    | `null`         |
| BigInt    | Arbitrary-precision integers      | `100n`         |
| Symbol    | Unique identifiers                | `Symbol("id")` |

**Important:** JavaScript has seven primitive types and one non-primitive category: Object. Functions and arrays are also objects.

## **2. Key characteristic: Primitive immutability**

Primitive values are immutable. This means that the value itself cannot be modified after creation.

However, a variable declared with `let` can be reassigned to another primitive value.

```js
let greeting = "hello";

// Attempt to modify the first character
greeting[0] = "H";

console.log(greeting);
// hello

// Assign a completely new string
greeting = "Hello";

console.log(greeting);
// Hello
```

### **Reassignment vs mutation**

These are two different operations:

- **Reassignment:** Changes the value stored in a variable.
- **Mutation:** Changes the internal state of an existing object.

Compare primitive and object behavior:

```js
// Primitive example
let age = 25;

let anotherAge = age;

anotherAge = 30;

console.log(age);        // 25
console.log(anotherAge); // 30
```

```js
// Object example
const user = {
  name: "Alex"
};

const anotherUser = user;

anotherUser.name = "John";

console.log(user.name);        // John
console.log(anotherUser.name); // John
```

### **Why are the results different?**

With primitives, assignment copies the primitive value.

With objects, assignment copies the object reference. Both variables can access and mutate the same object.

**Primitive assignment**

**Object assignment**

Both variables refer to the same object.

**Interview point:** JavaScript is always pass-by-value. When an object is passed to a function, the value being copied is the object reference. It is not technically pass-by-reference.

## **3. Autoboxing – How can primitives access methods?**

Your explanation is correct in concept, but the internal mechanism needs a little refinement.

Consider:

```js
const text = "javascript";

console.log(text.toUpperCase());
// JAVASCRIPT

console.log(text.length);
// 10
```

A primitive string is not an object, so how can it access methods and properties?

JavaScript uses a mechanism commonly called **autoboxing**.

Conceptually:

1. JavaScript accesses the property of the primitive.
2. For applicable primitives, it creates a temporary wrapper object through the relevant language semantics.
3. It accesses the property or method.
4. The temporary wrapper is not retained as the primitive variable's value.

For example, the wrapper type for strings is `String`.

```js
const text = "hello";

// Primitive string
console.log(typeof text);
// string

// Explicit wrapper object
const wrappedText = new String("hello");

console.log(typeof wrappedText);
// object

console.log(text === wrappedText);
// false
```

### **Primitive vs wrapper object**

| Feature      | Primitive string | String object                                                                                       |
| ------------ | ---------------- | --------------------------------------------------------------------------------------------------- |
| Creation     | `"hello"`        | `new String("hello")`                                                                               |
| `typeof`     | `"string"`       | `"object"`                                                                                          |
| Primitive?   | Yes              | No                                                                                                  |
| Mutable?     | No               | Object properties can be changed or extended, but the wrapped string value itself remains immutable |
| Recommended? | Yes              | Generally avoid                                                                                     |

### **Important: Avoid **`new String()`

```js
const value1 = "Hello";
const value2 = new String("Hello");

console.log(value1 == value2);
// true

console.log(value1 === value2);
// false

console.log(Boolean(value2));
// true
```

Why is `Boolean(value2)` true?

Because every object is truthy, including wrapper objects containing an empty string.

```js
console.log(Boolean(""));
// false

console.log(Boolean(new String("")));
// true
```

**Interview tip:** Use primitive values instead of wrapper constructors such as `new String()`, `new Number()`, and `new Boolean()`.

### **Do all primitives support autoboxing?**

No. Property access behavior differs between primitive types.

| Primitive | Property/method access                      |
| --------- | ------------------------------------------- |
| String    | Supported through String wrapper semantics  |
| Number    | Supported through Number wrapper semantics  |
| Boolean   | Supported through Boolean wrapper semantics |
| BigInt    | Supported through BigInt wrapper semantics  |
| Symbol    | Supported through Symbol wrapper semantics  |
| Undefined | Property access throws TypeError            |
| Null      | Property access throws TypeError            |

Example:

```js
console.log((100).toString());
// "100"

console.log((true).toString());
// "true"

console.log((100n).toString());
// "100"

console.log(Symbol("id").toString());
// "Symbol(id)"

// Throws TypeError
console.log(null.toString());
```

Note: `Object(primitive)` can explicitly create or return the corresponding wrapper object, but ordinary property access does not mean a permanent wrapper object is stored in the variable.

## **4. The famous **`typeof null`** bug**

Your explanation is correct.

```js
console.log(typeof null);
// "object"
```

Although `typeof null` returns `"object"`, null is a primitive value.

This behavior is a historical JavaScript compatibility issue.

### **How to correctly check for null?**

```js
const value = null;

console.log(value === null);
// true
```

For checking whether a value is an object but not null:

```js
function isObject(value) {
  return typeof value === "object" && value !== null;
}

console.log(isObject({}));     // true
console.log(isObject([]));     // true
console.log(isObject(null));   // false
console.log(isObject("John")); // false
```

Remember that functions also belong to the object category, but `typeof function` returns `"function"`.

## **5. Primitive values are passed by value**

This is a particularly important interview topic.

```js
let original = 100;

function updateValue(value) {
  value = 200;
}

updateValue(original);

console.log(original);
// 100
```

Why?

The function receives a copy of the primitive value. Reassigning its local parameter does not change the original variable.

Compare with an object:

```js
const employee = {
  salary: 50000
};

function updateSalary(person) {
  person.salary = 70000;
}

updateSalary(employee);

console.log(employee.salary);
// 70000
```

The function receives a copy of the object reference. Both references access the same object.

However, reassigning the parameter itself does not replace the caller's variable:

```js
const employee = {
  salary: 50000
};

function replaceEmployee(person) {
  person = {
    salary: 90000
  };
}

replaceEmployee(employee);

console.log(employee.salary);
// 50000
```

This demonstrates that JavaScript uses pass-by-value for both primitives and objects.

## **6. Important characteristics of each primitive**

| Type      | Important characteristic                                |
| --------- | ------------------------------------------------------- |
| String    | Immutable sequence of UTF-16 code units                 |
| Number    | IEEE 754 double-precision floating-point representation |
| Boolean   | Only `true` and `false`                                 |
| Undefined | Represents an undefined value                           |
| Null      | Represents intentional absence of a value               |
| BigInt    | Supports arbitrary-precision integer arithmetic         |
| Symbol    | Every `Symbol()` call creates a unique symbol           |

Some additional interview details:

```js
// Number precision
console.log(0.1 + 0.2);
// 0.30000000000000004

// BigInt cannot mix with Number in arithmetic
console.log(10n + 20n);
// 30n

// Mixing BigInt and Number throws TypeError
// console.log(10n + 20);

// Symbols are unique
console.log(Symbol("id") === Symbol("id"));
// false

// Undefined vs null
console.log(null == undefined);
// true

console.log(null === undefined);
// false
```

## **7. Senior React developer practical examples**

Primitive immutability is especially important when working with React state.

### **Example 1: Updating string state**

```jsx
import { useState } from "react";

function UserProfile() {
  const [name, setName] = useState("Alex");

  const updateName = () => {
    setName("John");
  };

  return (
    <div>
      <h2>{name}</h2>
      <button onClick={updateName}>Update Name</button>
    </div>
  );
}
```

Here, a new string value is assigned through the state setter.

### **Example 2: Updating object state immutably**

```jsx
import { useState } from "react";

function EmployeeProfile() {
  const [employee, setEmployee] = useState({
    name: "Alex",
    salary: 50000
  });

  const updateSalary = () => {
    setEmployee(previous => ({
      ...previous,
      salary: 70000
    }));
  };

  return (
    <div>
      <h2>{employee.name}</h2>
      <p>{employee.salary}</p>
      <button onClick={updateSalary}>Update Salary</button>
    </div>
  );
}
```

React state objects should generally be updated immutably so React can detect changes through identity comparisons.

## **8. Senior-level interview questions**

**Test your understanding**

6/6 answered

**1. Can a primitive variable be reassigned?**

No, primitives are completely immutable.

Yes, the variable can hold a different primitive value.

Only strings can be reassigned.

**Correct**

Immutability applies to the primitive value, not the variable binding.

**2. What is the output of typeof new Number(10)?**

"number"

"object"

"undefined"

**Incorrect — "object"**

new Number() creates a wrapper object.

**3. What is the output of Boolean(new Boolean(false))?**

false

true

TypeError

**Incorrect — true**

Objects are truthy, even when they wrap false.

**4. What does JavaScript pass to a function when an object is supplied?**

The original variable by reference

A copy of the object reference

A deep copy of the object

**Incorrect — A copy of the object reference**

JavaScript is pass-by-value. The copied value is an object reference.

**5. Which primitive causes typeof to return object?**

undefined

null

symbol

**Correct**

typeof null is a historical compatibility quirk.

**6. Can a Symbol be converted to a string using String(symbol)?**

Yes

No

Only with Symbol.for

**Incorrect — Yes**

String(symbol) works, although implicit string concatenation with a Symbol throws.

Check answers

