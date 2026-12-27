***customBind.md***

Creating a **custom `bind()`** function is a great way to understand how JavaScript handles function contexts and how function binding works. The `bind()` method allows you to create a new function that, when called, has its `this` value set to a specific value, and optionally, you can also pre-apply arguments.

### `bind()` Function Explanation

In JavaScript, `bind()` is used to create a new function where the `this` context is fixed and arguments can be preset.

```javascript
const newFunc = func.bind(thisArg, arg1, arg2, ...);
```

- **`thisArg`**: The value that will be assigned to `this` when the function is called.
- **`arg1, arg2, ...`**: Arguments that will be passed to the function when it is invoked. These arguments are "pre-set" before the function is called.

A **custom `bind()`** function will:

1. Bind the `this` context to the given `thisArg`.
2. Optionally allow you to pass in pre-set arguments.
3. Return a new function that can be invoked later.

### Custom `bind()` Implementation

The process involves the following steps:

1. **Create a closure**: The custom `bind()` function needs to return a new function that remembers the `this` context and any initial arguments.
2. **Handle arguments passed to the new function**: When the returned function is called, it should combine the pre-set arguments and any arguments passed during invocation.
3. **Invoke the original function with the correct context and arguments**.

### Custom `bind()` Function Code

```javascript
function myBind(func, thisArg, ...boundArgs) {
  // Step 1: Check if the provided func is a function
  if (typeof func !== "function") {
    throw new TypeError("First argument must be a function");
  }

  // Step 2: Return a new function that binds the context and arguments
  return function(...args) {
    // Combine the pre-set arguments (boundArgs) with any arguments passed when the function is called
    return func.apply(thisArg, [...boundArgs, ...args]);
  };
}
```

### Explanation

- **`func`**: The function we want to bind (must be callable).
- **`thisArg`**: The value to which `this` should be set when `func` is invoked.
- **`boundArgs`**: The arguments that are pre-set when `bind()` is called.
- **Returned function**: The new function, when called, combines `boundArgs` with any arguments passed to it and invokes the original function (`func`) with the `thisArg` context.

### Example Usage

#### 1. Basic Example with `thisArg`

```javascript
const person = {
  firstName: "John",
  lastName: "Doe",
  fullName: function() {
    return `${this.firstName} ${this.lastName}`;
  }
};

const boundFullName = myBind(person.fullName, person);

console.log(boundFullName()); // Output: John Doe
```

- `myBind(person.fullName, person)` binds the `this` context to `person`.
- When `boundFullName()` is called, the `this` inside `fullName` refers to `person`, so it returns `"John Doe"`.

#### 2. Example with Pre-set Arguments

```javascript
function greet(greeting, punctuation) {
  return `${greeting}, ${this.firstName} ${this.lastName}${punctuation}`;
}

const person = {
  firstName: "Alice",
  lastName: "Johnson"
};

// Bind with a pre-set greeting
const greetAlice = myBind(greet, person, "Hello");

console.log(greetAlice("!")); // Output: Hello, Alice Johnson!
```

- `myBind(greet, person, "Hello")` pre-sets the `greeting` argument to `"Hello"`.
- When `greetAlice("!")` is called, the final result is `"Hello, Alice Johnson!"` because the pre-set argument `"Hello"` is combined with the argument `"!"`.

#### 3. Example with Multiple Pre-set Arguments

```javascript
function add(a, b, c) {
  return a + b + c;
}

const add10 = myBind(add, null, 10);  // Bind `add` with first argument set to 10

console.log(add10(5, 2)); // Output: 17 (10 + 5 + 2)
```

- `myBind(add, null, 10)` binds the `a` parameter of `add` to `10`.
- When `add10(5, 2)` is called, the final sum is `10 + 5 + 2 = 17`.

#### 4. Example with `thisArg` as `null` or `undefined`

```javascript
function sayHello() {
  return `Hello, ${this.name || "Guest"}`;
}

const sayHelloGuest = myBind(sayHello, null);

console.log(sayHelloGuest()); // Output: Hello, Guest
```

- Since `thisArg` is `null`, the `this` context inside `sayHello` defaults to `globalThis` (or `window` in browsers), and we use `"Guest"` as the default name.

### Key Points

- **Pre-set arguments**: The custom `bind()` allows you to pre-set arguments that are passed when the new function is called.
- **New function**: `bind()` always returns a new function that can be invoked later with the `this` context and pre-set arguments.
- **`thisArg`**: The context (`this`) is set to `thisArg` when the function is executed.

### Why Custom `bind()`?

- **Understanding closures**: The custom `bind()` function helps you understand closures, as the returned function retains access to the arguments (`boundArgs`) and the `this` context (`thisArg`).
- **Learning JavaScript's function invocation**: Implementing `bind()` from scratch gives insight into how JavaScript's function invocation and context management works under the hood.
- **Custom behavior**: You can modify the custom `bind()` to add custom logic, logging, or other functionality while binding the `this` context and arguments.

This approach provides a clear understanding of how `bind()` works and how you can replicate it in your own code!

********************

# **Custom&#x20;**`bind()`**&#x20;Function in JavaScript — Senior Developer Notes**

Your implementation correctly demonstrates the basic concept of `bind()` using closures and argument composition.

However, there are some important differences between your implementation and native `Function.prototype.bind()`.

The most important missing feature is **constructor behavior using&#x20;**`new`. Native `bind()` also preserves the original function's prototype-related constructor behavior, supports partial application, and has special handling for `this`.

Let's understand these step by step.

## **1. What does&#x20;**`bind()`**&#x20;do?**

The JavaScript `bind()` method creates a new function with:

1. A permanently bound `this` value for ordinary function calls.
2. Optional preset arguments.
3. The ability to invoke the returned function later.

**Syntax:**

```
const boundFunction = originalFunction.bind(
  thisArg,
  arg1,
  arg2
);
```

Example:

```
const employee = {
  name: "Sudhir",
};

function introduce(role, experience) {
  return `${this.name} is a ${role} with ${experience} years of experience.`;
}

const boundIntroduce = introduce.bind(
  employee,
  "Developer"
);

console.log(boundIntroduce(9));

// Sudhir is a Developer with 9 years of experience.
```

Here:

- `employee` is the bound `this` value.
- `"Developer"` is the preset first argument.
- `9` is supplied when the returned function executes.

## **2. Your custom bind implementation**

Your implementation:

```
function myBind(func, thisArg, ...boundArgs) {
  if (typeof func !== "function") {
    throw new TypeError("First argument must be a function");
  }

  return function (...args) {
    return func.apply(thisArg, [...boundArgs, ...args]);
  };
}
```

This works for basic use cases, but it delegates invocation to native `apply()`.

Let's first create a version that demonstrates the closure-based behavior without using native `bind()`.

## **3. Custom bind implementation without native bind**

```
Function.prototype.myBind = function (thisArg, ...boundArgs) {
  // Step 1: Validate the target function
  if (typeof this !== "function") {
    throw new TypeError("myBind must be called on a function");
  }

  const originalFunction = this;

  // Step 2: Return a new function
  function boundFunction(...args) {
    // Step 3: Combine preset and invocation arguments
    const finalArgs = [...boundArgs, ...args];

    // Step 4: Handle constructor invocation
    const isConstructorCall = new.target !== undefined;

    // Step 5: Determine the correct this value
    const context = isConstructorCall
      ? this
      : thisArg;

    // Step 6: Invoke original function
    return Reflect.apply(originalFunction, context, finalArgs);
  }

  // Step 7: Preserve constructor prototype relationship
  if (originalFunction.prototype) {
    boundFunction.prototype = Object.create(
      originalFunction.prototype
    );

    Object.defineProperty(boundFunction.prototype, "constructor", {
      value: boundFunction,
      writable: true,
      configurable: true,
    });
  }

  return boundFunction;
};
```

This is a more advanced educational implementation.

It supports:

- Preset arguments.
- Additional invocation arguments.
- Normal `this` binding.
- Constructor invocation using `new`.
- Constructor prototype inheritance.

It is still not a fully specification-compliant native bind polyfill. For example, native bound functions have special own-property behavior, including `name` and `length`, and different prototype and subclassing semantics.

## **4. Understanding the implementation step by step**

### **Step 1: Function validation**

```
if (typeof this !== "function") {
  throw new TypeError("myBind must be called on a function");
}
```

Because we attach `myBind` to `Function.prototype`, `this` represents the original function.

Example:

```
function greet() {
  return "Hello";
}

greet.myBind(null);
```

Here, `this` inside `myBind` refers to `greet`.

### **Step 2: Closure**

```
const originalFunction = this;
```

The returned function remembers:

- `originalFunction`
- `thisArg`
- `boundArgs`

These variables remain accessible through the closure.

**Closure created by myBind()**

**Outer function: myBind()**

Captured variables

- `originalFunction`
- `thisArg`
- `boundArgs`

**Inner function: boundFunction()**

Can access the captured variables even after myBind() returns.

### **Step 3: Argument composition**

```
const finalArgs = [...boundArgs, ...args];
```

Suppose:

```
function add(a, b, c) {
  return a + b + c;
}

const add10 = add.myBind(null, 10);

console.log(add10(5, 2));
```

Execution:

| Variable    | Value        |
| ----------- | ------------ |
| `boundArgs` | `[10]`       |
| `args`      | `[5, 2]`     |
| `finalArgs` | `[10, 5, 2]` |

Output:

```
17
```

### **Step 4: Understanding&#x20;**`new.target`

```
const isConstructorCall = new.target !== undefined;
```

This is an important distinction.

Native `bind()` behaves differently when its returned function is invoked using `new`.

```
function Employee(name) {
  this.name = name;
}

const employee1 = {
  department: "IT",
};

const BoundEmployee = Employee.bind(employee1, "Sudhir");

const result = new BoundEmployee();

console.log(result.name);
// Sudhir

console.log(result.department);
// undefined
```

Why?

Because when a bound function is invoked using `new`, its bound `thisArg` is ignored. A new instance is created instead.

This is why a custom bind implementation must consider constructor invocation.

## **5. Important native bind behavior: Constructor invocation**

Important interview concept

Consider this example:

```
function User(name) {
  this.name = name;
}

const userContext = {
  name: "Existing User",
};

const BoundUser = User.bind(userContext, "New User");

// Normal invocation
BoundUser();

console.log(userContext.name);
// New User
```

Now consider constructor invocation:

```
const user = new BoundUser();

console.log(user.name);
// New User

console.log(userContext.name);
// New User
```

The second invocation creates a new object. The bound context is ignored.

One important detail: `new BoundUser()` does not simply call `User` with `userContext`. The constructor operation creates a new object using the target constructor's prototype relationship.

## **6. Difference between call(), apply(), and bind()**

| Feature                       | call()                          | apply()                         | bind()                                                           |
| ----------------------------- | ------------------------------- | ------------------------------- | ---------------------------------------------------------------- |
| Executes immediately          | Yes                             | Yes                             | No                                                               |
| Returns                       | Function result                 | Function result                 | New function                                                     |
| Arguments                     | Individual                      | Array-like                      | Individual                                                       |
| Preset arguments              | No                              | No                              | Yes                                                              |
| Bound `this`                  | For that call                   | For that call                   | For ordinary calls                                               |
| Supports constructor behavior | Normal target function behavior | Normal target function behavior | Bound function can be used with `new` if target is constructible |

## **7. Strict mode and null/undefined**

Your original explanation says that `null` defaults to `globalThis`.

That is not universally correct.

Native `bind()` stores the supplied `thisArg`. The target function's own `this` semantics determine what happens when it executes.

```
"use strict";

function showThis() {
  return this;
}

const boundFunction = showThis.bind(null);

console.log(boundFunction());
// null
```

Non-strict example:

```
function showThis() {
  return this;
}

const boundFunction = showThis.bind(null);

console.log(boundFunction() === globalThis);
// true in a standard non-strict script environment
```

Also remember that arrow functions have lexical `this`. Binding an arrow function cannot change its `this`.

```
const employee = {
  name: "Sudhir",
};

const arrowFunction = () => this;

const boundArrow = arrowFunction.bind(employee);

console.log(boundArrow() === employee);
// false in the usual case
```

## **8. Practical React scenario: Event handlers**

Consider a legacy JavaScript class used in a React application.

```
import React from "react";

class EmployeeProfile extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "Sudhir",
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

export default EmployeeProfile;
```

Why do we bind `handleClick`?

Because when a method is passed as a callback, it can lose its original object context.

Binding ensures that `this` inside `handleClick` refers to the component instance.

Modern React alternatives include class-field arrow methods and function components with hooks.

## **9. Common interview mistakes**

| Interview question                      | Correct understanding                                     |
| --------------------------------------- | --------------------------------------------------------- |
| Does bind execute immediately?          | No, it returns a new function.                            |
| Can we change bound `this` using call?  | No, the bound `this` takes precedence for ordinary calls. |
| Can `new` override bound `this`?        | Yes, constructor invocation ignores the bound `thisArg`.  |
| Does bind support partial application?  | Yes.                                                      |
| Can bind change arrow-function `this`?  | No.                                                       |
| Does bind modify the original function? | No.                                                       |
| Does bind create a closure?             | A typical custom implementation uses one.                 |
| Does bind always support `new`?         | Only if the original target is constructible.             |

## **10. Senior-level interview questions**

**Test your understanding**

5/5 answered

**1. What does Function.prototype.bind() return?**

The original function

A new function

The function result

An array

**Incorrect — A new function**

bind() returns a new bound function without executing the target immediately.

**2. What happens to bound this when a bound function is called using new?**

The bound thisArg is used

The bound thisArg is ignored

A TypeError always occurs

this becomes globalThis

**Correct**

Constructor invocation creates a new instance and ignores the bound thisArg.

**3. Can you change the this value of a bound function using call()?**

Yes

No, not for ordinary calls

Only in strict mode

Only with null

**Incorrect — No, not for ordinary calls**

The bound this value takes precedence over thisArg supplied to call() or apply().

**4. What is partial application in bind()?**

Executing a function twice

Presetting some arguments

Changing the prototype

Creating a closure without arguments

**Incorrect — Presetting some arguments**

Arguments supplied during bind() are placed before arguments supplied during invocation.

**5. Can bind() change this for an arrow function?**

Yes

No

Only with new

Only with an object

**Incorrect — No**

Arrow functions use lexical this and cannot have it replaced by bind().

Submit answers

# **1/5 correct**

Try again

## **11. Interview-ready answer**

"`bind()` creates a new function with a predefined `this` value and optionally preset arguments. We can implement a simplified version using closures to retain the original function, context, and preset arguments. When the returned function executes, we combine preset arguments with newly supplied arguments and invoke the original function. A complete implementation must also handle constructor invocation, because when a bound function is called with `new`, the bound `thisArg` is ignored. Arrow functions are another special case because their `this` is lexical."

**Recommended next topic:** Custom `call()`, `apply()`, and `bind()` polyfills together — including constructor behavior, prototype chains, `new.target`, and tricky senior-level interview output questions.
