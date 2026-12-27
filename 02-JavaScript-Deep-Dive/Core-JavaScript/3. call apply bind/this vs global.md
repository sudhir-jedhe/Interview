***this vs global.md***

The behavior of `this` depends on whether code is running in **Script mode** vs **ES Modules**, whether **Strict Mode** (`'use strict'`) is active, and **how a function is invoked**.

---

### 1. `this` in the Global Scope

In the global scope (outside of any functions or classes), `this` always refers to the **global object** corresponding to the execution environment—regardless of whether strict mode is enabled.

* **In Web Browsers:** `this` refers to `window`.
* **In Node.js (CommonJS modules):** `this` in the top-level file scope refers to `module.exports` (an empty object `{}` initially).
* **In Node.js (REPL or standalone script):** `this` refers to `globalThis` / `global`.
* **In ES Modules (`<script type="module">` or `.mjs` files):** Top-level `this` is explicitly `undefined`.

```javascript
// Running in a standard browser script tag:
console.log(this === window); // true

// Modifying properties:
this.appName = "MyApp";
console.log(window.appName); // "MyApp"

```

---

### 2. `this` inside a Standard Function

Inside a regular function declaration or expression, `this` is **dynamically bound at call time**. What `this` points to depends directly on whether **Strict Mode** is enabled and **how the function is called**.

#### A. Direct Invocations (`func()`)

When a function is called standalone (without an attached object context):

* **In Non-Strict Mode (Default):** `this` automatically defaults ("falls back") to the **global object** (`window` or `globalThis`).
* **In Strict Mode (`'use strict'`):** Default binding is disabled. `this` remains **`undefined`**.

```javascript
// --- Non-Strict Mode ---
function showThisNonStrict() {
  console.log(this); 
}
showThisNonStrict(); // Logs: Window / globalThis


// --- Strict Mode ---
function showThisStrict() {
  'use strict';
  console.log(this); 
}
showThisStrict(); // Logs: undefined

```

---

#### B. Method Invocations (`obj.method()`)

When a regular function is invoked as a property/method of an object, `this` points to the **object preceding the dot**:

```javascript
const user = {
  name: 'Alice',
  greet() {
    console.log(this.name); // 'this' points to 'user'
  }
};

user.greet(); // Logs: "Alice"

// ⚠️ Beware of losing context when detaching methods:
const detachedGreet = user.greet;
detachedGreet(); // Logs: undefined (in strict mode) or throws Error

```

---

### 3. Arrow Functions: The Exception

Arrow functions (`() => {}`) do **not** have their own `this` binding. Instead, they inherit `this` lexically from the **surrounding scope** where the arrow function was defined.

```javascript
const obj = {
  name: 'Bob',
  regularFunc: function() {
    console.log('Regular:', this.name); // 'this' is obj
    
    const arrowFunc = () => {
      console.log('Arrow:', this.name); // Inherits 'this' from regularFunc (obj)
    };
    
    arrowFunc();
  }
};

obj.regularFunc(); 
// Output:
// Regular: Bob
// Arrow: Bob

```

If an arrow function is declared directly in the global scope, its lexical `this` will point to the global object (or `undefined` in ES modules).

---

### Summary Comparison Table

| Scope / Invocation                | Non-Strict Mode                         | Strict Mode (`'use strict'`)         |
| --------------------------------- | --------------------------------------- | ------------------------------------ |
| **Global Scope (Browser)**        | `window`                                | `window`                             |
| **Global Scope (Node.js CJS)**    | `module.exports` (`{}`)                 | `module.exports` (`{}`)              |
| **Global Scope (ES Modules)**     | `undefined`                             | `undefined`                          |
| **Standalone Function Call**      | Global Object (`window` / `globalThis`) | **`undefined`**                      |
| **Method Call (`obj.fn()`)**      | The calling object (`obj`)              | The calling object (`obj`)           |
| **Arrow Function**                | Lexically inherited from outer scope    | Lexically inherited from outer scope |
| **Constructor Call (`new Fn()`)** | Newly created object instance           | Newly created object instance        |

In JavaScript, `call()`, `apply()`, and `bind()` are built-in methods on `Function.prototype` used to explicitly control the value of **`this`** inside a function.

While regular function invocations bind `this` based on how or where the function is called, `call`, `apply`, and `bind` allow you to dictate what `this` points to regardless of the calling context.

---

## 1. Quick Comparison Overview

| Method        | Executes Function Immediately? | Argument Passing Format                            | Return Value             |
| ------------- | ------------------------------ | -------------------------------------------------- | ------------------------ |
| **`call()`**  | ✅ **Yes**                      | Arguments passed individually (`arg1, arg2, ...`)  | The function's output    |
| **`apply()`** | ✅ **Yes**                      | Arguments passed as an array (`[arg1, arg2, ...]`) | The function's output    |
| **`bind()`**  | ❌ **No**                       | Arguments passed individually or partially         | A **new bound function** |

---

## 2. `Function.prototype.call()`

`call()` invokes a function immediately, setting `this` to the first parameter passed into it, followed by individual arguments separated by commas.

### Syntax

```javascript
fn.call(thisArg, arg1, arg2, ...);

```

### Practical Example: Function Borrowing

You can use `call()` to borrow a method from one object and run it in the context of another object:

```javascript
const user1 = {
  firstName: 'Alice',
  lastName: 'Smith',
  getFullName(greeting, punctuation) {
    return `${greeting}, ${this.firstName} ${this.lastName}${punctuation}`;
  }
};

const user2 = {
  firstName: 'Bob',
  lastName: 'Jones'
  // user2 does not have a getFullName method
};

// Borrow user1's getFullName method for user2
const result = user1.getFullName.call(user2, 'Hello', '!');

console.log(result); // Output: "Hello, Bob Jones!"

```

---

## 3. `Function.prototype.apply()`

`apply()` behaves identically to `call()`, with one single difference: **it takes function arguments as a single array** (or array-like object) instead of individual parameters.

### Syntax

```javascript
fn.apply(thisArg, [arg1, arg2, ...]);

```

### Practical Example: Array Parameter Passing

`apply()` is useful when the arguments you want to pass to a function are already in an array.

```javascript
const numbers = [5, 6, 2, 8, 1];

// Math.max expects individual arguments: Math.max(5, 6, 2, 8, 1)
// We pass null for thisArg because Math.max doesn't rely on 'this'
const maxNumber = Math.max.apply(null, numbers);

console.log(maxNumber); // Output: 8

/* Note: In modern JS (ES6+), the spread operator achieves this cleanly:
   Math.max(...numbers) 
   However, apply() remains important for dynamic array argument binding. */

```

---

## 4. `Function.prototype.bind()`

Unlike `call()` and `apply()`, **`bind()` does not execute the function immediately**. Instead, it returns a **new copy of the function** with `this` permanently bound to the specified object.

### Syntax

```javascript
const boundFn = fn.bind(thisArg, arg1, arg2, ...);

```

### Practical Example 1: Fixing Detached Methods in Callbacks / Event Handlers

When passing object methods as callbacks (such as in `setTimeout` or DOM event listeners), the original `this` context is often lost. `bind()` solves this:

```javascript
const buttonHandler = {
  label: 'Save Changes',
  click() {
    console.log(`Action triggered for: ${this.label}`);
  }
};

// ❌ DETACHED CONTEXT PROBLEM:
// setTimeout(buttonHandler.click, 500); 
// Output: "Action triggered for: undefined" (this points to global/window)

// ✅ FIXED WITH BIND:
const boundClick = buttonHandler.click.bind(buttonHandler);
setTimeout(boundClick, 500); 
// Output: "Action triggered for: Save Changes"

```

---

### Practical Example 2: Partial Application (Currying)

`bind()` allows you to preset (pre-fill) initial arguments ahead of time:

```javascript
function multiply(a, b) {
  return a * b;
}

// Create a reusable 'double' function by pre-filling the first parameter (a = 2)
const double = multiply.bind(null, 2);

console.log(double(5));  // 10 (2 * 5)
console.log(double(10)); // 20 (2 * 10)

```

---

## 5. Summary Mental Model

When deciding which method to use, remember this mnemonic:

* `c`all $\rightarrow$ **C**omma-separated parameters (invokes immediately).
* `a`pply $\rightarrow$ **A**rray of parameters (invokes immediately).
* `b`ind $\rightarrow$ **B**inds for later execution (returns a new function).

*****************************

# **JavaScript&#x20;**`this`**&#x20;vs Global Object, Script Mode vs ES Modules, and&#x20;**`call()`**&#x20;/&#x20;**`apply()`**&#x20;/&#x20;**`bind()`

Your notes are mostly correct. The most important distinction to remember is:

* **Global object:** An object representing the global environment, such as `window` in browsers or `global` in Node.js.
* **Global&#x20;**`this`**:** The value of `this` at the top level of a particular execution environment.
* **Function&#x20;**`this`**:** For regular functions, determined by how the function is invoked.
* **Arrow-function&#x20;**`this`**:** Inherited lexically from the surrounding environment.

One correction is particularly important: **global&#x20;**`this`**&#x20;and the global object are not always the same thing.** This is why ES modules and Node.js CommonJS modules need separate explanations.

## **1. Global&#x20;**`this`**&#x20;in different JavaScript environments**

The following comparison assumes standard browser scripts and Node.js execution environments.

| Environment                     | Top-level `this`                                    |
| ------------------------------- | --------------------------------------------------- |
| Browser classic script          | `window`                                            |
| Browser ES module               | `undefined`                                         |
| Node.js CommonJS file           | `module.exports`                                    |
| Node.js ES module               | `undefined`                                         |
| Node.js REPL                    | Generally `globalThis`                              |
| Node.js executed with `node -e` | Depends on execution mode; typically global context |

### **A. Browser classic script**

```
console.log(this === window);     // true
console.log(this === globalThis); // true

this.appName = "MyApp";

console.log(window.appName);      // MyApp
console.log(globalThis.appName);  // MyApp
```

Even if strict mode is enabled:

```
"use strict";

console.log(this === window); // true
```

Why?

Because strict mode changes the default `this` behavior of regular function calls. It does not change the top-level `this` binding of a classic browser script.

### **B. Browser ES module**

```
<script type="module">
  console.log(this);                  // undefined
  console.log(globalThis === window); // true

  console.log(this === globalThis);   // false
</script>
```

ES modules automatically run in strict mode.

However, the important point is that module-level `this` is explicitly `undefined`.

### **C. Node.js CommonJS**

Consider `app.js`:

```
console.log(this === module.exports); // true

console.log(this === exports);        // true initially

console.log(this === globalThis);     // false
```

Node.js wraps CommonJS modules in a function conceptually similar to:

```
(function (exports, require, module, __filename, __dirname) {
  // Your module code executes here.
});
```

Therefore, top-level `this` refers to `module.exports`, not the Node.js global object.

Important: `exports` initially references `module.exports`, but reassigning `exports` does not replace `module.exports`.

### **D. Node.js ES modules**

In an `.mjs` file:

```
console.log(this);
// undefined

console.log(globalThis);
// Node.js global object
```

This behaves consistently with browser ES modules regarding top-level `this`.

## **2. Global&#x20;**`this`**&#x20;vs&#x20;**`globalThis`**&#x20;vs&#x20;**`window`

These are related but different concepts.

| Name         | Meaning                                                                       |
| ------------ | ----------------------------------------------------------------------------- |
| `window`     | Browser window global object                                                  |
| `global`     | Node.js global object                                                         |
| `globalThis` | Standard cross-environment reference to the global object                     |
| `this`       | Context-dependent value determined by the execution environment or invocation |

Example:

```
console.log(globalThis === window);
// true in a browser

console.log(globalThis === global);
// true in Node.js
```

But:

```
// Browser ES module
console.log(this === globalThis);
// false
```

**Interview takeaway:** `globalThis` is the portable way to access the global object. Do not assume that top-level `this` always refers to it.

## **3.&#x20;**`this`**&#x20;inside regular functions**

For regular functions, `this` is determined by the invocation, not by where the function was defined.

There are four major invocation patterns.

### **A. Default binding — standalone function call**

```
function showThis() {
  console.log(this);
}

showThis();
```

**Non-strict mode:**

```
function showThis() {
  console.log(this === globalThis);
}

showThis();
// true
```

**Strict mode:**

```
"use strict";

function showThis() {
  console.log(this);
}

showThis();
// undefined
```

Remember:

| Function invocation        | `this`        |
| -------------------------- | ------------- |
| Non-strict standalone call | Global object |
| Strict standalone call     | `undefined`   |

An ES module is automatically strict, so a standalone regular function called from an ES module has `this === undefined`.

### **B. Implicit binding — method invocation**

When a regular function is called as an object's method, `this` refers to the receiver object.

```
const user = {
  name: "Alice",

  greet() {
    console.log(this.name);
  }
};

user.greet();
// Alice
```

The receiver is the object immediately preceding the final property access.

Consider:

```
const company = {
  name: "ABC",

  department: {
    name: "Engineering",

    showName() {
      console.log(this.name);
    }
  }
};

company.department.showName();
// Engineering
```

Here, `this` refers to `company.department`, not `company`.

### **C. Detached method — losing implicit binding**

```
"use strict";

const user = {
  name: "Alice",

  greet() {
    console.log(this.name);
  }
};

const detachedGreet = user.greet;

detachedGreet();
```

Output:

```
TypeError: Cannot read properties of undefined (reading 'name')
```

Why?

1. `user.greet()` invokes the function with `user` as its receiver.
2. `const detachedGreet = user.greet` stores the function reference.
3. `detachedGreet()` invokes it without an object receiver.
4. Strict-mode default binding makes `this` undefined.
5. Accessing `this.name` throws a TypeError.

Fix:

```
const detachedGreet = user.greet.bind(user);

detachedGreet();
// Alice
```

### **D. Explicit binding —&#x20;**`call()`**,&#x20;**`apply()`**, and&#x20;**`bind()`

These methods allow you to supply a `thisArg` explicitly for a regular function.

```
function introduce(city) {
  console.log(`${this.name} lives in ${city}`);
}

const user = {
  name: "Alice"
};

introduce.call(user, "Pune");
// Alice lives in Pune

introduce.apply(user, ["Pune"]);
// Alice lives in Pune

const boundIntroduce = introduce.bind(user, "Pune");

boundIntroduce();
// Alice lives in Pune
```

The important distinction:

* `call()` invokes immediately.
* `apply()` invokes immediately.
* `bind()` returns a new bound function.

## **4. Arrow functions and lexical&#x20;**`this`

Arrow functions do not create their own `this` binding.

They resolve `this` from their surrounding lexical environment.

### **A. Arrow function inside an object method**

```
const user = {
  name: "Bob",

  regularFunction() {
    console.log("Regular:", this.name);

    const arrowFunction = () => {
      console.log("Arrow:", this.name);
    };

    arrowFunction();
  }
};

user.regularFunction();
```

Output:

```
Regular: Bob
Arrow: Bob
```

Explanation:

1. `user.regularFunction()` establishes `this` as `user`.
2. `arrowFunction` is created inside that method invocation.
3. The arrow resolves `this` from the surrounding lexical environment.
4. Therefore, it accesses `user`.

### **B. Arrow function directly in an object**

This is a common interview trap.

```
const user = {
  name: "Bob",

  greet: () => {
    console.log(this.name);
  }
};

user.greet();
```

The arrow does not receive `user` as its `this`.

Its `this` comes from the surrounding environment where the object and arrow were defined.

For example:

* In a browser classic script, it inherits the global `this`.
* In an ES module, it inherits `undefined`.

### **C. Arrow function declared at the global scope**

Browser classic script:

```
const arrow = () => {
  console.log(this === window);
};

arrow();
// true
```

Browser ES module:

```
const arrow = () => {
  console.log(this);
};

arrow();
// undefined
```

### **D.&#x20;**`call()`**,&#x20;**`apply()`**, and&#x20;**`bind()`**&#x20;cannot override arrow&#x20;**`this`

```
const user = {
  name: "Alice"
};

const arrow = () => {
  console.log(this);
};

arrow.call(user);
arrow.apply(user, []);
arrow.bind(user)();
```

All three calls use the arrow's lexical `this`.

However, arguments can still be passed to an arrow function using `call()`, `apply()`, and `bind()`.

```
const add = (a, b) => a + b;

console.log(add.call(null, 10, 20));
// 30

console.log(add.apply(null, [10, 20]));
// 30

const addTen = add.bind(null, 10);

console.log(addTen(20));
// 30
```

**Interview takeaway:** Arrow functions ignore explicit `this` binding, not argument passing.

## **5.&#x20;**`call()`**&#x20;vs&#x20;**`apply()`**&#x20;vs&#x20;**`bind()`

Your comparison is correct. Here is a more precise version.

| Feature                      | `call()`             | `apply()`                | `bind()`                        |
| ---------------------------- | -------------------- | ------------------------ | ------------------------------- |
| Invokes immediately          | Yes                  | Yes                      | No                              |
| Returns                      | Function result      | Function result          | New function                    |
| Argument format              | Individual arguments | Array-like argument list | Individual pre-filled arguments |
| Supports partial application | Not by itself        | Not by itself            | Yes                             |
| Changes arrow `this`         | No                   | No                       | No                              |
| Constructor behavior         | Normal invocation    | Normal invocation        | Special support for `new`       |

### **A.&#x20;**`call()`**&#x20;— function borrowing**

```
const user1 = {
  firstName: "Alice",
  lastName: "Smith",

  getFullName(greeting) {
    return `${greeting}, ${this.firstName} ${this.lastName}`;
  }
};

const user2 = {
  firstName: "Bob",
  lastName: "Jones"
};

console.log(
  user1.getFullName.call(user2, "Hello")
);

// Hello, Bob Jones
```

The function is borrowed from `user1` but executed with `user2` as its receiver.

### **B.&#x20;**`apply()`**&#x20;— arguments from an array-like value**

```
function calculate(a, b, c) {
  return a + b + c;
}

const values = [10, 20, 30];

console.log(calculate.apply(null, values));
// 60
```

Modern alternative:

```
console.log(calculate(...values));
// 60
```

Note: `apply()` accepts array-like objects too, not just arrays. A nullish argument list is treated as an empty list.

### **C.&#x20;**`bind()`**&#x20;— partial application**

```
function multiply(a, b) {
  return a * b;
}

const double = multiply.bind(null, 2);

console.log(double(5));
// 10

console.log(double(10));
// 20
```

Strictly speaking, this example demonstrates **partial application**, not full currying.

* Partial application: pre-fills one or more arguments.
* Currying: transforms a multi-argument function into a sequence of single-argument functions.

For example:

```
// Partial application
const multiply = (a, b) => a * b;

const double = multiply.bind(null, 2);

console.log(double(5));
// 10

// Currying
const curriedMultiply = a => b => a * b;

console.log(curriedMultiply(2)(5));
// 10
```

### **D.&#x20;**`bind()`**&#x20;does not always permanently control&#x20;**`this`

Your notes say `bind()` permanently binds `this`. That's a useful simplification, but there is an important exception: constructor invocation.

```
function Employee(name) {
  this.name = name;
}

const company = {
  name: "ABC"
};

const BoundEmployee = Employee.bind(company);

BoundEmployee("Alex");

console.log(company.name);
// Alex
```

Normal invocation uses the bound context.

But:

```
const employee = new BoundEmployee("Bob");

console.log(employee.name);
// Bob

console.log(company.name);
// Alex
```

When a bound function is called with `new`, its bound `thisArg` is ignored. The newly created instance becomes `this`.

## **6. Important&#x20;**`this`**&#x20;binding precedence**

For ordinary constructible functions, remember this simplified precedence:

## `this`**&#x20;binding precedence**

**1.&#x20;**`new`**&#x20;binding**

Constructor invocation

**2. Explicit binding**

`call()`, `apply()`, `bind()`

**3. Implicit binding**

`object.method()`

**4. Default binding**

Standalone function call

Arrow functions are separate: their `this` is lexical and is not controlled by this precedence chain.

Example:

```
function Employee(name) {
  this.name = name;
}

const user = {
  name: "Alice"
};

const BoundEmployee = Employee.bind(user);

const employee = new BoundEmployee("Bob");

console.log(employee.name);
// Bob

console.log(user.name);
// Alice
```

`new` takes precedence over the bound `thisArg`.

## **7. Enterprise React scenarios**

Understanding `this` is useful when working with legacy JavaScript, class components, event handlers, and callback APIs.

### **Scenario 1: React class component event handler**

Incorrect:

```
class Login extends React.Component {
  constructor(props) {
    super(props);
  }

  handleLogin() {
    console.log(this.props);
  }

  render() {
    return (
      <button onClick={this.handleLogin}>
        Login
      </button>
    );
  }
}
```

When React invokes the handler, the method is not automatically bound to the component instance. `this` can be undefined.

Solution 1: Bind in constructor.

```
class Login extends React.Component {
  constructor(props) {
    super(props);

    this.handleLogin = this.handleLogin.bind(this);
  }

  handleLogin() {
    console.log(this.props);
  }

  render() {
    return (
      <button onClick={this.handleLogin}>
        Login
      </button>
    );
  }
}
```

Solution 2: Use a class field arrow function.

```
class Login extends React.Component {
  handleLogin = () => {
    console.log(this.props);
  };

  render() {
    return (
      <button onClick={this.handleLogin}>
        Login
      </button>
    );
  }
}
```

The arrow function captures the component instance's `this`.

### **Scenario 2: Modern React functional component**

Functional components generally don't need `this` because they use props, state, and hooks.

```
function Login({ user }) {
  const handleLogin = () => {
    console.log(user.name);
  };

  return <button onClick={handleLogin}>Login</button>;
}
```

Here, the callback uses lexical variable access rather than component-instance `this`.

### **Scenario 3: Event listener context**

```
const buttonHandler = {
  label: "Save",

  handleClick() {
    console.log(this.label);
  }
};

const button = document.querySelector("button");

button.addEventListener(
  "click",
  buttonHandler.handleClick.bind(buttonHandler)
);
```

Binding ensures the handler uses `buttonHandler` as its `this`.

Without binding, a regular DOM event listener generally receives the DOM element as `this` when invoked by the browser.

## **8. Interview trick questions**

Try predicting the output before revealing the answers.

**JavaScript&#x20;**`this`**&#x20;quiz**

0/6 answered

**1. What is the output in a browser classic script?**

console.log(this === window);

true

false

undefined

**2. What is the output in an ES module?**

console.log(this);

window

globalThis

undefined

**3. What is the output?**

const user = { name: 'Alex', show() { return this.name; } }; const fn = user.show; console.log(fn());

Alex

undefined

TypeError

**4. What is the output?**

const obj = { name: 'Alex', show: () => this.name }; console.log(obj.show());

Alex

Depends on surrounding this

Always undefined

**5. What is the output?**

function User(name) { this.name = name; } const Bound = User.bind({ name: 'Old' }); const u = new Bound('New'); console.log(u.name);

Old

New

undefined

**6. What is the output?**

function show() { return this.value; } const obj = { value: 10, show }; console.log(show\.call(obj));

undefined

10

TypeError

Submit answers

## **9. Additional interview corrections**

There are four details worth adding to your original notes.

**1. Top-level&#x20;**`var`**&#x20;and&#x20;**`let`**&#x20;are different from top-level&#x20;**`this`**.**

In a browser classic script:

```
var appName = "MyApp";
let version = "1.0";

console.log(window.appName); // MyApp
console.log(window.version); // undefined
```

Top-level `var` creates a global object property in a classic script, whereas top-level `let` creates a global lexical binding.

**2. Strict mode does not change method binding.**

```
"use strict";

const user = {
  name: "Alex",

  show() {
    console.log(this.name);
  }
};

user.show();
// Alex
```

Strict mode changes default binding, not implicit method binding.

**3.&#x20;**`bind()`**&#x20;returns a new function, not a copy of the original function.**

```
function greet() {
  console.log("Hello");
}

const boundGreet = greet.bind(null);

console.log(boundGreet === greet);
// false
```

**4.&#x20;**`call()`**&#x20;and&#x20;**`apply()`**&#x20;do not permanently change the function's&#x20;**`this`**.**

```
function show() {
  console.log(this.name);
}

const user1 = { name: "Alice" };
const user2 = { name: "Bob" };

show.call(user1); // Alice
show.call(user2); // Bob
```

Each invocation independently supplies the receiver.

## **10. Final revision sheet**

| Concept                                 | Remember                                         |
| --------------------------------------- | ------------------------------------------------ |
| Global `this` in browser classic script | `window`                                         |
| Global `this` in browser ES module      | `undefined`                                      |
| Global `this` in Node CommonJS          | `module.exports`                                 |
| Global object reference                 | `globalThis`                                     |
| Standalone regular function, non-strict | Global object                                    |
| Standalone regular function, strict     | `undefined`                                      |
| Object method invocation                | Receiver object                                  |
| Constructor invocation                  | Newly created instance                           |
| Arrow function                          | Lexical `this`                                   |
| `call()`                                | Immediate invocation, individual arguments       |
| `apply()`                               | Immediate invocation, array-like arguments       |
| `bind()`                                | Returns a bound function                         |
| Function borrowing                      | Reuse a method with another receiver             |
| Partial application                     | Pre-fill function arguments                      |
| Currying                                | Transform into chained single-argument functions |

**The most important senior-level distinction:** `this` is not the same as scope. Regular-function `this` is determined by invocation, while ordinary variable identifiers are resolved through lexical scope. Arrow functions use lexical `this`, which is why they behave differently from regular functions.

**Recommended next topic:** JavaScript function borrowing, method borrowing, partial application, currying, and practical differences between them in React and enterprise applications.
