# **JavaScript **`call()`**, **`apply()`**, **`bind()`**, Function Borrowing, and **`this`** — Complete Interview Notes**

Your examples cover many important interview scenarios. The core concepts are correct, but a few examples need correction—particularly `apply()`, `null`/`undefined` handling, custom `bind()`, and the precedence of `new` versus `bind()`.

Let's organize the concepts and distinguish the behaviors that are often confused in senior JavaScript interviews.

## **1. **`call()`**, **`apply()`**, and **`bind()`

All three are methods inherited from `Function.prototype`. They control how a function is invoked, but differ in argument handling and invocation timing.

| Feature             | `call()`                  | `apply()`                 | `bind()`                                 |
| ------------------- | ------------------------- | ------------------------- | ---------------------------------------- |
| Invokes immediately | Yes                       | Yes                       | No                                       |
| Returns             | Function's result         | Function's result         | New function                             |
| Arguments           | Individually              | Array-like object         | Individually, optionally pre-filled      |
| Sets `this`         | For this invocation       | For this invocation       | For ordinary calls to the bound function |
| Partial application | Possible through wrappers | Possible through wrappers | Built in                                 |

### `call()`** — individual arguments**

```js
function introduce(role, department) {
  return `${this.name} works as ${role} in ${department}`;
}

const employee = { name: "John" };

console.log(
  introduce.call(employee, "Developer", "Technology")
);

// John works as Developer in Technology
```

### `apply()`** — array-like arguments**

```js
function introduce(role, department) {
  return `${this.name} works as ${role} in ${department}`;
}

const employee = { name: "John" };
const args = ["Developer", "Technology"];

console.log(introduce.apply(employee, args));

// John works as Developer in Technology
```

### `bind()`** — returns a new function**

```js
function introduce(role, department) {
  return `${this.name} works as ${role} in ${department}`;
}

const employee = { name: "John" };

const introduceJohn = introduce.bind(employee, "Developer");

console.log(introduceJohn("Technology"));

// John works as Developer in Technology
```

**Important:** `bind()` fixes the `this` value for ordinary calls and prepends arguments. It does not execute the original function immediately.

## **2. Important correction: **`call()`** versus **`apply()`** with spread syntax**

Your example contains:

```text
printThisAndData.apply(obj, ...data);
```

This is not the correct way to spread an array into `apply()`.

The correct alternatives are:

```text
printThisAndData.call(obj, ...data);

printThisAndData.apply(obj, data);
```

The distinction is:

- `call(obj, ...data)` spreads array elements into individual function arguments.
- `apply(obj, data)` passes the array as the second argument, which `apply()` uses as its argument list.

Also, the incorrect `apply(obj, ...data)` form does not reliably throw a `TypeError`. JavaScript passes the first spread element as `apply()`'s second argument; the remaining elements become extra arguments to `apply()`, which are ignored.

## **3. Function borrowing**

**Function borrowing** means using an existing function with a different object as its `this` value, without copying the function implementation.

```js
const employee1 = {
  name: "John",

  greet() {
    return `Hello ${this.name}`;
  }
};

const employee2 = {
  name: "Alice"
};

console.log(employee1.greet.call(employee2));

// Hello Alice
```

Here:

1. `greet()` is defined on `employee1`.
2. We invoke it using `call()`.
3. `employee2` becomes the `this` value.
4. The original method implementation is reused.

The same can be done with `apply()`:

```text
employee1.greet.apply(employee2);
```

**Enterprise example:** Reuse common formatting or validation logic across different domain objects instead of duplicating the implementation.

## **4. Method borrowing**

Method borrowing is a common form of function borrowing: one object uses a method originally defined on another object.

For example, borrowing an array method for an array-like object:

```js
const user = {
  0: "John",
  1: "Alice",
  2: "David",
  length: 3
};

const result = Array.prototype.join.call(user, ", ");

console.log(result);

// John, Alice, David
```

`user` is not an array, but it has indexed properties and a `length` property. `Array.prototype.join()` can operate on this array-like object.

Another practical example:

```js
const numbers = [10, 20, 30];

const hasValue = Array.prototype.includes.call(
  numbers,
  20
);

console.log(hasValue);

// true
```

### **Function borrowing versus method borrowing**

| Function borrowing                          | Method borrowing                                |
| ------------------------------------------- | ----------------------------------------------- |
| General concept                             | Specific form of borrowing                      |
| Reuses a function with another `this` value | Reuses an object's method with another receiver |
| Can involve standalone functions            | Usually involves object methods                 |
| Uses `call()` or `apply()` frequently       | Uses `call()`, `apply()`, or wrappers           |

## **5. Partial application**

**Partial application** means creating a new function by pre-filling some of the original function's arguments.

The remaining arguments are supplied later.

```js
function calculateTax(amount, taxRate, discount) {
  return amount + amount * taxRate - discount;
}

const calculateGST = calculateTax.bind(null, 1000, 0.18);

console.log(calculateGST(50));

// 1130
```

Argument mapping:

| Original parameter | Value               |
| ------------------ | ------------------- |
| `amount`           | 1000 — pre-filled   |
| `taxRate`          | 0.18 — pre-filled   |
| `discount`         | 50 — supplied later |

Partial application does not inherently require `bind()`. You can also use closures:

```js
function calculateTax(amount, taxRate, discount) {
  return amount + amount * taxRate - discount;
}

function createTaxCalculator(amount, taxRate) {
  return function (discount) {
    return calculateTax(amount, taxRate, discount);
  };
}

const calculateGST = createTaxCalculator(1000, 0.18);

console.log(calculateGST(50));

// 1130
```

### **Enterprise use case: API configuration**

```js
function requestApi(baseUrl, token, endpoint) {
  return fetch(`${baseUrl}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

const requestBankingApi = requestApi.bind(
  null,
  "https://api.example.com",
  "access-token"
);

requestBankingApi("/accounts");
requestBankingApi("/transactions");
```

In production, avoid hardcoding or exposing sensitive tokens in frontend code. The example demonstrates argument pre-filling, not secure token storage.

## **6. Currying**

**Currying** transforms a function that accepts multiple arguments into a sequence of functions, each accepting one argument (in the usual unary form).

Normal function:

```js
function add(a, b, c) {
  return a + b + c;
}

console.log(add(10, 20, 30));

// 60
```

Curried function:

```js
function add(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(add(10)(20)(30));

// 60
```

Using arrow functions:

```js
const add = a => b => c => a + b + c;

console.log(add(10)(20)(30));

// 60
```

### **Partial application versus currying**

This distinction is frequently tested in senior JavaScript interviews.

| Partial application                          | Currying                                                    |
| -------------------------------------------- | ----------------------------------------------------------- |
| Pre-fills some arguments                     | Transforms a multi-argument function into chained functions |
| May accept multiple arguments at once        | Typically accepts one argument per function                 |
| Reduces the number of arguments still needed | Changes the function's calling structure                    |
| Can use `bind()` or closures                 | Usually implemented with nested functions or closures       |

Example:

```js
// Partial application
function multiply(a, b, c) {
  return a * b * c;
}

const multiplyByTwo = multiply.bind(null, 2);

console.log(multiplyByTwo(3, 4));

// 24
```

```js
// Currying
const multiplyCurried = a => b => c => a * b * c;

console.log(multiplyCurried(2)(3)(4));

// 24
```

**Remember:** Currying is a transformation of function shape; partial application is the process of fixing some arguments.

## **7. Correct custom **`bind()`** implementation**

Your `myBind()` implementation is a good beginner-level implementation. However, it does not support constructor calls using `new`.

First, the basic version:

```js
function myBind(func, thisArg, ...boundArgs) {
  if (typeof func !== "function") {
    throw new TypeError("First argument must be a function");
  }

  return function (...args) {
    return func.apply(thisArg, [...boundArgs, ...args]);
  };
}
```

Example:

```js
function greet(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}

const person = { name: "John" };

const greetJohn = myBind(greet, person, "Hello");

console.log(greetJohn("!"));

// Hello, John!
```

### **Constructor-compatible version**

Native `bind()` has an important additional behavior: if the bound function is called with `new`, the bound `thisArg` is ignored, but the pre-filled arguments are still used.

A more complete educational implementation:

```js
function myBind(func, thisArg, ...boundArgs) {
  if (typeof func !== "function") {
    throw new TypeError("First argument must be a function");
  }

  function boundFunction(...args) {
    const finalArgs = [...boundArgs, ...args];

    if (new.target) {
      return Reflect.construct(func, finalArgs, new.target);
    }

    return Reflect.apply(func, thisArg, finalArgs);
  }

  if (func.prototype) {
    boundFunction.prototype = Object.create(func.prototype, {
      constructor: {
        value: boundFunction,
        writable: true,
        configurable: true
      }
    });
  }

  return boundFunction;
}
```

Example:

```js
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const BoundPerson = myBind(Person, { name: "Ignored" }, "John");

const person = new BoundPerson(30);

console.log(person.name); // John
console.log(person.age);  // 30
console.log(person instanceof Person); // true
```

This is still an educational approximation, not a complete specification-level polyfill. Native `bind()` also handles details such as bound function metadata and `new.target` semantics.

## **8. Important corrections to your **`this`** examples**

### **A. **`null`** and **`undefined`** do not always become **`globalThis`

Your explanation says:

> If `thisArg` is null, `this` defaults to globalThis.

That is only true for a non-strict ordinary function.

```js
function nonStrictFunction() {
  return this;
}

function strictFunction() {
  "use strict";
  return this;
}

console.log(nonStrictFunction.call(null) === globalThis);
// true

console.log(strictFunction.call(null));
// null
```

The conversion depends on the target function's `this` mode, not simply on whether `call()` or `apply()` was used.

Also, ES modules are automatically strict mode.

### **B. Arrow functions cannot have their **`this`** changed**

```js
const person = {
  name: "John",

  greet: () => {
    console.log(this.name);
  }
};

person.greet.call({ name: "Alice" });
```

The arrow function uses the lexical `this` from where it was created. It does not use the object before the dot or the `thisArg` passed to `call()`.

The exact output depends on the surrounding environment. In an ES module, top-level `this` is `undefined`, so accessing `this.name` throws a `TypeError`.

### **C. A bound function can be bound more than once**

```js
function show() {
  console.log(this.name);
}

const first = show.bind({ name: "John" });

const second = first.bind({ name: "Alice" });

second();

// John
```

The second `bind()` can pre-fill additional arguments, but it cannot replace the original bound `this`.

### **D. **`new`** takes precedence over a bound **`this`

```js
function Person(name) {
  this.name = name;
}

const BoundPerson = Person.bind(
  { name: "Old" },
  "John"
);

const person = new BoundPerson();

console.log(person.name);

// John
```

The constructor call creates a new instance, so the bound `thisArg` is ignored. The bound argument `"John"` is retained.

A useful interview rule is:

- `new` overrides the bound `thisArg` when constructing with a bound constructor.
- `bind()` overrides ordinary call-site `this` for its bound function.
- `call()` and `apply()` cannot override an existing bound `this`.
- Arrow functions always use lexical `this`.

## **9. Practical differences in React applications**

In modern React function components, developers usually use arrow functions, closures, and hooks instead of manually binding `this`.

However, understanding binding remains useful when working with JavaScript libraries, legacy React class components, DOM APIs, and callback-based enterprise code.

### **Scenario 1: React class component — why **`bind()`** is needed**

```jsx
import React from "react";

class Employee extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "John"
    };

    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    console.log(this.state.name);
  }

  render() {
    return (
      <button onClick={this.handleClick}>
        Show Employee
      </button>
    );
  }
}

export default Employee;
```

Without binding, passing `this.handleClick` as a callback loses the method's original receiver.

An alternative is a class-field arrow function:

```jsx
class Employee extends React.Component {
  state = {
    name: "John"
  };

  handleClick = () => {
    console.log(this.state.name);
  };

  render() {
    return (
      <button onClick={this.handleClick}>
        Show Employee
      </button>
    );
  }
}
```

Modern React function components generally avoid this problem because they do not use class-instance `this`.

### **Scenario 2: Reusable API functions using closures**

```js
function createApiClient(baseUrl, token) {
  return {
    get(endpoint) {
      return fetch(`${baseUrl}${endpoint}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
    }
  };
}

const bankingApi = createApiClient(
  "https://api.example.com",
  "access-token"
);

bankingApi.get("/accounts");
bankingApi.get("/transactions");
```

This example uses closures rather than `bind()`: the returned methods retain access to `baseUrl` and `token`.

### **Scenario 3: Currying for reusable validation**

```js
const validateField = fieldName => validator => value => {
  const valid = validator(value);

  return {
    field: fieldName,
    value,
    valid
  };
};

const validateEmail = validateField("email")(
  value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
);

console.log(validateEmail("john@example.com"));
console.log(validateEmail("invalid-email"));
```

The same pattern can be used to create reusable validators for customer IDs, account numbers, phone numbers, and transaction references.

### **Scenario 4: Partial application for permission checks**

```js
function hasPermission(user, permission, resource) {
  return user.permissions.includes(permission) &&
    user.resources.includes(resource);
}

const currentUser = {
  permissions: ["READ", "UPDATE"],
  resources: ["ACCOUNTS", "PROFILE"]
};

const canAccessResource = hasPermission.bind(
  null,
  currentUser,
  "READ"
);

console.log(canAccessResource("ACCOUNTS")); // true
console.log(canAccessResource("PAYMENTS")); // false
```

This is useful for creating reusable frontend permission checks. Remember that frontend checks are only for user experience; the backend must enforce authorization independently.

### **Which technique should you choose?**

| Requirement                                       | Recommended technique        |
| ------------------------------------------------- | ---------------------------- |
| Invoke a function with another `this` immediately | `call()`                     |
| Invoke using an array of arguments                | `apply()`                    |
| Preserve `this` for a future callback             | `bind()`                     |
| Reuse a method on another object                  | Function/method borrowing    |
| Pre-fill some arguments                           | Partial application          |
| Transform a function into chained calls           | Currying                     |
| Retain configuration or state                     | Closures                     |
| Modern React function component callbacks         | Closures and arrow functions |

## **10. More corrections to your interview examples**

These are worth fixing in your notes:

| Original claim/example                                   | Correct understanding                                                                                                                     |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `apply(obj, ...data)` throws `TypeError`                 | Not necessarily; it passes the first spread value as the argument-list parameter. Use `apply(obj, data)`.                                 |
| `null` always becomes `globalThis`                       | Only for non-strict ordinary functions. Strict functions preserve `null`.                                                                 |
| Detached method always logs `undefined`                  | In strict mode, `this` is `undefined`; accessing `this.name` throws `TypeError`. In non-strict mode, it generally uses the global object. |
| Arrow function in an ES module logs `undefined`          | Accessing `this.name` when `this` is `undefined` throws `TypeError`.                                                                      |
| `new > bind > call/apply` is a universal precedence rule | It is a useful simplification for ordinary functions and bound constructors, not a complete rule for every callable type.                 |
| `bind()` only pre-fills arguments                        | It also has special constructor behavior when used with `new`.                                                                            |
| Custom `bind()` is equivalent to native `bind()`         | A simple wrapper misses constructor semantics and other native details.                                                                   |

One more issue: your custom `myCall()` and `myApply()` implementations use:

```text
context = context || globalThis;
```

This is not correct for all values. It converts `0`, `false`, and `""` to `globalThis`, even though native methods treat them according to the target function's strictness. A production-quality polyfill must also handle primitive receivers, exceptions, and cleanup safely.

## **11. Senior JavaScript interview questions**

Try these before checking the answers.

**Knowledge check**

0/5 answered

**Question 1. What is the output?**

const user = { name: "John" };\n\nfunction show() {\n  return this.name;\n}\n\nconst fn = show\.bind(user);\nconsole.log(fn.call({ name: "Alice" }));

John

Alice

undefined

TypeError

**Question 2. What is the output?**

function multiply(a, b, c) {\n  return a \* b \* c;\n}\n\nconst double = multiply.bind(null, 2);\nconsole.log(double(3, 4));

9

24

12

TypeError

**Question 3. What is the output?**

const obj = {\n  value: 10,\n  getValue() {\n    return this.value;\n  }\n};\n\nconst other = { value: 50 };\nconsole.log(obj.getValue.call(other));

10

50

undefined

TypeError

**Question 4. Which statement best describes currying?**

Pre-filling any number of arguments

Converting a multi-argument function into chained function calls

Borrowing an object's method

Binding this permanently

**Question 5. What happens here?**

function Person(name) {\n  this.name = name;\n}\nconst Bound = Person.bind({ name: "Old" }, "John");\nconsole.log(new Bound().name);

Old

John

undefined

TypeError

Submit answers

## **12. Interview-ready answer**

If an interviewer asks, "Explain function borrowing, partial application, and currying," you can answer:

> Function borrowing is reusing an existing function with a different `this` context, commonly through `call()` or `apply()`. Method borrowing is a specific case where one object uses another object's method.
>
> Partial application means pre-filling some arguments to create a reusable function. JavaScript's `bind()` supports this while also binding `this`.
>
> Currying transforms a function that accepts multiple arguments into a sequence of functions that accept arguments incrementally.
>
> In enterprise applications, these techniques help with reusable utilities, API configuration, validation, permission checks, and callback handling. In modern React, closures and arrow functions are more common than manual `this` binding.

**Suggested next topic:** Implement `myCall()`, `myApply()`, and a constructor-compatible `myBind()` from scratch, including tricky interview test cases.

