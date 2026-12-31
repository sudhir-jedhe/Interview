Here is a complete, in-depth breakdown of all 20 JavaScript hoisting and scope concepts, complete with code examples and execution context visualizers for each.

---

### 1. What happens when you access a `var` variable before declaration?

When the JavaScript engine compiles your code, it allocates memory for `var` declarations during the Creation Phase and initializes them with `undefined`. Thus, accessing a `var` variable before its assignment line evaluates to `undefined` rather than throwing an error.

```javascript
console.log(greeting); // Output: undefined

var greeting = 'Hello, JavaScript!';

console.log(greeting); // Output: "Hello, JavaScript!"

```

#### How the engine interprets it

```javascript
var greeting; // Hoisted & initialized with undefined
console.log(greeting);
greeting = 'Hello, JavaScript!';
console.log(greeting);

```

---

### 2. What happens when you access a `let` variable before declaration?

Variables declared with `let` and `const` are hoisted to the top of their enclosing block scope during the Creation Phase, but they are **not initialized**. They remain in the **Temporal Dead Zone (TDZ)** from the start of the block until the execution reaches the declaration statement. Accessing them in the TDZ throws a `ReferenceError`.

```javascript
console.log(username); // Throws ReferenceError: Cannot access 'username' before initialization

let username = 'Sudhir';

```

---

### 3. Can a function declaration be called before it is defined?

**Yes.** Function declarations are completely hoisted—both the function identifier and the entire function body are allocated in memory during the Creation Phase. This allows you to invoke the function anywhere within its scope prior to its visual declaration in the source code.

```javascript
// Function call BEFORE visual declaration
const result = calculateTax(1000);
console.log(result); // Output: 180

function calculateTax(amount) {
  return amount * 0.18;
}

```

---

### 4. Can a function expression be called before assignment?

**No.** A function expression assigns a function definition to a variable. If that variable is declared with `var`, only the variable declaration is hoisted (initialized to `undefined`). Attempting to call `undefined()` results in a **`TypeError: sum is not a function`**.

```javascript
try {
  sum(10, 20); // Throws TypeError: sum is not a function
} catch (error) {
  console.error(error.message);
}

var sum = function (a, b) {
  return a + b;
};

```

---

### 5. What happens when a local `var` shadows a global variable?

When a local `var` uses the same identifier as a global variable, the local `var` declaration is hoisted to the top of the function scope and initialized to `undefined`. During execution prior to assignment, reads of that variable resolve to the local `undefined` rather than falling back to the global value.

```javascript
var mode = 'DARK';

function setMode() {
  // Local 'mode' is hoisted to top of function, hiding global 'mode'
  console.log(mode); // Output: undefined (NOT "DARK")

  var mode = 'LIGHT';
  console.log(mode); // Output: "LIGHT"
}

setMode();

```

---

### 6. How does hoisting behave inside functions?

Hoisting is bounded by the current execution context scope. Variables declared with `var` inside a function are hoisted **only to the top of that function**, not to the global scope. They are completely inaccessible outside the function.

```javascript
function processData() {
  console.log(data); // Output: undefined (Hoisted locally)
  var data = [1, 2, 3];
}

processData();

try {
  console.log(data); // Throws ReferenceError: data is not defined
} catch (error) {
  console.error(error.message);
}

```

---

### 7. What is `typeof` of a hoisted `var` variable before assignment?

Since `var` variables are initialized with `undefined` during the Creation Phase, calling the `typeof` operator on a hoisted `var` before its assignment returns the string `"undefined"`.

```javascript
console.log(typeof age); // Output: "undefined"

var age = 30;

console.log(typeof age); // Output: "number"

```

---

### 8. What is `typeof` of a `let` variable before declaration?

Unlike `var` (or undeclared variables, which evaluate to `"undefined"` with `typeof`), accessing a `let` variable via `typeof` while it resides in the **Temporal Dead Zone (TDZ)** throws a `ReferenceError`.

```javascript
// TDZ for 'score' starts here
try {
  console.log(typeof score); // Throws ReferenceError!
} catch (error) {
  console.error(error.message); // Cannot access 'score' before initialization
}

let score = 100;

```

---

### 9. How does `var` behave inside an `if` block?

Because `var` is **function-scoped** (or globally scoped if declared outside a function), it completely ignores block boundaries like `if`, `else`, `for`, or `while` blocks. The variable declaration is hoisted to the top of the enclosing function or global scope.

```javascript
if (true) {
  var isMember = true;
}

// 'isMember' leaks outside the if block!
console.log(isMember); // Output: true

```

---

### 10. How does `let` behave inside an `if` block?

`let` and `const` adhere strictly to **block scoping** (anything bounded by `{ ... }`). A `let` variable declared inside an `if` block exists only within that block and is garbage-collected or out of scope once execution leaves the block.

```javascript
if (true) {
  let isMember = true;
  console.log(isMember); // Output: true
}

try {
  console.log(isMember); // Throws ReferenceError: isMember is not defined
} catch (error) {
  console.error(error.message);
}

```

---

### 11. Why does a local `var` return `undefined` instead of a global value?

JavaScript uses **lexical scope resolution**. When a variable is accessed inside a function, JS checks the immediate local scope first. If a local `var` with that name exists anywhere in the function, it is hoisted to the top, occupying the local binding. Scope lookup stops at the local level and never reaches the global outer scope.

```javascript
var token = 'GLOBAL_123';

function authenticate() {
  // Local 'token' is hoisted here as 'var token = undefined;'
  // JS finds 'token' in local scope, so it does NOT look up to global.
  if (!token) {
    console.log('Token is currently:', token); // Output: "Token is currently: undefined"
  }
  var token = 'LOCAL_456';
}

authenticate();

```

---

### 12. What happens when two functions have the same name?

When multiple function declarations share the exact same identifier in the same scope, the JavaScript engine hoists both during the Creation Phase, but **the last function declaration overwrites any previous ones**.

```javascript
render(); // Output: "Render Version 2"

function render() {
  console.log('Render Version 1');
}

function render() {
  console.log('Render Version 2'); // Overwrites Version 1 during hoisting
}

```

---

### 13. If a variable and a function have the same name, which gets priority?

During the Creation Phase, **function declarations are hoisted before variable declarations**. A function declaration takes precedence over an uninitialized `var`. However, during the Execution Phase, an explicit variable assignment (`=`) will overwrite the function reference.

```javascript
console.log(typeof item); // Output: "function" (Function declaration wins during creation)

var item = 'Shirt'; // Execution Phase: 'item' is reassigned to a string

console.log(typeof item); // Output: "string"

function item() {
  return 'I am a function';
}

```

---

### 14. What happens to function declarations inside another function?

Function declarations nested inside an outer function are hoisted to the top of that **inner function's local scope**. They are accessible anywhere inside that parent function, but remain hidden from the outer/global scope.

```javascript
function parentFunction() {
  console.log(nestedFunction()); // Output: "Inside nested function"

  function nestedFunction() {
    return 'Inside nested function';
  }
}

parentFunction();

try {
  nestedFunction(); // Throws ReferenceError: nestedFunction is not defined
} catch (error) {
  console.error(error.message);
}

```

---

### 15. How is a function expression different from a function declaration?

* **Function Declaration:** Fully hoisted (both identifier and body). Can be invoked before its appearance in code.
* **Function Expression:** Only the variable container is hoisted (as `undefined` for `var` or uninitialized TDZ for `let`/`const`). The function assignment occurs strictly when execution reaches that line.

```javascript
// Declaration
console.log(declaredFn()); // Output: "I am declared"
function declaredFn() {
  return 'I am declared';
}

// Expression
try {
  expressedFn(); // Throws TypeError: expressedFn is not a function
} catch (err) {
  console.error(err.message);
}

var expressedFn = function () {
  return 'I am expressed';
};

```

---

### 16. Is `var` block-scoped?

**No.** `var` is exclusively **function-scoped** or **globally-scoped**. It does not recognize block boundaries created by curly braces `{}` unless those braces belong to a `function`.

```javascript
{
  var blockVariable = 'Leaked outside block';
}

console.log(blockVariable); // Output: "Leaked outside block"

```

---

### 17. Why does accessing `let` before declaration fail?

It fails because of the **Temporal Dead Zone (TDZ)** design choice in ECMAScript 6. TDZ was introduced to enforce safer coding practices, prevent silent bugs caused by using uninitialized state, and ensure `const` bindings remain truly immutable from the moment they are declared.

```javascript
function tdzDemo() {
  // --- TDZ Starts for 'status' ---
  // console.log(status); // ReferenceError
  
  let status = 'ACTIVE'; // --- TDZ Ends for 'status' ---
  console.log(status); // Output: "ACTIVE"
}

tdzDemo();

```

---

### 18. What happens when a function and variable share the same identifier?

1. **Creation Phase:** The function declaration is hoisted and assigned to the identifier first. The `var` declaration is evaluated, but since the identifier already exists as a function, the uninitialized `var` declaration is ignored.
2. **Execution Phase:** If the code contains an explicit assignment (`identifier = value`), the function reference is replaced by that value.

```javascript
var config; // Ignored in creation phase because function 'config' exists

function config() {
  return 'App Config';
}

console.log(typeof config); // Output: "function"

config = { env: 'production' }; // Reassigned during execution

console.log(typeof config); // Output: "object"

```

---

### 19. Are arrow functions hoisted like function declarations?

**No.** Arrow functions are syntactically function expressions assigned to variables (`const`, `let`, or `var`). They follow the exact hoisting rules of their variable declaration type:

* If declared with `var`: Hoisted as `undefined` (invoking causes `TypeError`).
* If declared with `let`/`const`: Hoisted into the TDZ (invoking causes `ReferenceError`).

```javascript
try {
  arrowFn(); // Throws TypeError: arrowFn is not a function
} catch (err) {
  console.error(err.message);
}

var arrowFn = () => {
  return 'Arrow function response';
};

```

---

### 20. What happens when an IIFE contains a variable with the same name as a global variable?

An **Immediately Invoked Function Expression (IIFE)** creates a completely isolated, new execution context. If a variable inside the IIFE shares a name with a global variable, the local variable is hoisted to the top of the IIFE scope as `undefined`, temporarily shadowing the global variable within that IIFE.

```javascript
var theme = 'DARK_THEME';

(function () {
  // Local 'theme' hoisted to top of IIFE scope as undefined
  console.log('Inside IIFE (before declaration):', theme); // Output: undefined

  var theme = 'LIGHT_THEME';

  console.log('Inside IIFE (after declaration):', theme); // Output: "LIGHT_THEME"
})();

// Global scope remains untouched
console.log('Global Scope:', theme); // Output: "DARK_THEME"

```

---

### Summary Cheat Sheet

| Declaration Type                   | Hoisted? | Initialized Value   | Scope             | Pre-declaration Access Result |
| ---------------------------------- | -------- | ------------------- | ----------------- | ----------------------------- |
| **`var`**                          | Yes      | `undefined`         | Function / Global | `undefined`                   |
| **`let`**                          | Yes      | Uninitialized (TDZ) | Block             | `ReferenceError`              |
| **`const`**                        | Yes      | Uninitialized (TDZ) | Block             | `ReferenceError`              |
| **Function Declaration**           | Yes      | Full Function Body  | Function / Global | Executes Successfully         |
| **Function Expression (`var`)**    | Yes      | `undefined`         | Function / Global | `TypeError`                   |
| **Arrow Function (`let`/`const`)** | Yes      | Uninitialized (TDZ) | Block             | `ReferenceError`              |

*********************

# **2.10 Interview – JavaScript Hoisting and Scope: 20 Questions**

Your notes cover the important hoisting and scope scenarios. They are suitable for interview preparation, but a few explanations need technical refinement to make them accurate for a senior JavaScript developer interview.

Below is a review of all 20 questions, including important corrections, tricky follow-up questions, and real-world React applications.

## **1. Important corrections to your notes**

| Topic                                | Correction / clarification                                                                                                                                                                                                        |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Creation Phase                       | It is a useful teaching model. ECMAScript formally describes declaration instantiation and execution rather than requiring a literal two-phase memory allocation process.                                                         |
| `let` / `const` hoisting             | Their bindings are created when the lexical environment is instantiated, but remain uninitialized until declaration evaluation.                                                                                                   |
| TDZ                                  | It begins when execution enters the relevant lexical scope, not at the line immediately before the declaration.                                                                                                                   |
| Garbage collection                   | A block-scoped variable does not necessarily get garbage-collected immediately when the block exits. It becomes inaccessible through that scope; garbage collection depends on reachability.                                      |
| Function declarations                | Duplicate declarations in the same scope have nuanced rules. In ordinary non-module function/global code, the last applicable function declaration generally wins. Modules and strict-mode contexts have additional restrictions. |
| Function and variable sharing a name | The function declaration can initialize the binding before execution, while a later assignment can overwrite it. A `var` declaration itself does not necessarily overwrite the function.                                          |
| IIFE                                 | An IIFE creates a function execution context and function scope, but it is not automatically a completely isolated security boundary.                                                                                             |
| Arrow functions                      | They are function expressions. Their hoisting behavior depends on whether the containing variable is declared with `var`, `let`, or `const`.                                                                                      |

One important distinction: **hoisting does not mean JavaScript physically moves declarations to the top of the source file.** It describes how bindings are established before the relevant code executes.

## **2. The 20 interview questions – quick revision**

The following table summarizes the expected answers.

| #   | Interview question                                | Expected answer                                                                                |
| --- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 1   | Access `var` before declaration?                  | `undefined`                                                                                    |
| 2   | Access `let` before declaration?                  | `ReferenceError`                                                                               |
| 3   | Call function declaration before definition?      | Works                                                                                          |
| 4   | Call `var` function expression before assignment? | `TypeError`                                                                                    |
| 5   | Local `var` shadows global?                       | Local binding is `undefined` before assignment                                                 |
| 6   | `var` inside a function?                          | Function-scoped                                                                                |
| 7   | `typeof` hoisted `var`?                           | `"undefined"`                                                                                  |
| 8   | `typeof` lexical variable in TDZ?                 | `ReferenceError`                                                                               |
| 9   | `var` inside `if`?                                | Accessible outside the block                                                                   |
| 10  | `let` inside `if`?                                | Accessible only inside the block                                                               |
| 11  | Why doesn't local `var` use global value?         | Local binding shadows outer binding                                                            |
| 12  | Duplicate function declarations?                  | Last applicable declaration generally wins                                                     |
| 13  | Function and `var` share identifier?              | Function initialized first; assignment can overwrite                                           |
| 14  | Nested function declaration?                      | Scoped to its enclosing function/block context                                                 |
| 15  | Declaration vs expression?                        | Declaration is initialized during instantiation; expression assignment occurs during execution |
| 16  | Is `var` block-scoped?                            | No                                                                                             |
| 17  | Why does TDZ exist?                               | Prevents access before initialization                                                          |
| 18  | Function and variable share identifier?           | Same binding can initially hold function, then another value                                   |
| 19  | Are arrow functions fully hoisted?                | No; follow variable declaration rules                                                          |
| 20  | IIFE with same global/local variable?             | Local variable shadows global                                                                  |

## **3. Important tricky interview scenarios**

These questions are particularly useful for senior-level interviews because they test whether you understand the execution behavior rather than simply memorizing definitions.

### **Scenario 1: **`var`** versus function declaration**

```js
console.log(typeof calculate); // "function"

var calculate = 100;

function calculate() {
  return 200;
}

console.log(typeof calculate); // "number"
console.log(calculate);        // 100
```

**Explanation:**

1. The function declaration initializes the binding with the function.
2. The `var` declaration does not replace that function during declaration instantiation.
3. Execution reaches `calculate = 100`.
4. The function reference is overwritten with a number.

### **Scenario 2: Function declaration versus function expression**

```js
console.log(declaration()); // "Hello"

function declaration() {
  return "Hello";
}

try {
  expression();
} catch (error) {
  console.log(error.name); // TypeError
}

var expression = function () {
  return "World";
};
```

**Explanation:**

* Function declaration: initialized during declaration instantiation.
* Function expression: assigned only when execution reaches the assignment.
* Before assignment, `expression` contains `undefined`.

### **Scenario 3: **`let`** shadowing and TDZ**

```js
let value = "GLOBAL";

function test() {
  console.log(value); // ReferenceError

  let value = "LOCAL";
}

test();
```

**Why does it throw instead of printing **`"GLOBAL"`**?**

Because the local `value` binding exists throughout the function's lexical scope, including before its declaration. The local binding shadows the global binding, but it is uninitialized.

JavaScript does not fall back to the global variable.

### **Scenario 4: Block scope inside a function**

```js
function test() {
  if (true) {
    var a = 10;
    let b = 20;
  }

  console.log(a); // 10

  try {
    console.log(b);
  } catch (error) {
    console.log(error.name); // ReferenceError
  }
}

test();
```

**Explanation:**

* `a` belongs to the function scope.
* `b` belongs to the `if` block's lexical scope.

### **Scenario 5: **`typeof`** and TDZ**

```js
console.log(typeof unknownVariable); // "undefined"

try {
  console.log(typeof user);
} catch (error) {
  console.log(error.name); // ReferenceError
}

let user = "Sudhir";
```

Remember:

* Undeclared identifier: `typeof` returns `"undefined"`.
* Declared `var` before assignment: `typeof` returns `"undefined"`.
* Lexical binding in TDZ: `typeof` throws `ReferenceError`.

### **Scenario 6: Function declaration inside a block**

```js
"use strict";

{
  console.log(typeof greet); // "function"

  function greet() {
    return "Hello";
  }
}

console.log(typeof greet); // "undefined"
```

In strict mode, a function declaration inside a block is block-scoped. Do not assume it behaves like a function declaration directly inside the outer function or global scope.

### **Scenario 7: **`var`** in a loop and closure**

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
```

Output:

```text
3
3
3
```

All callbacks access the same function/global-scoped `i` binding.

Using `let`:

```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
```

Output:

```text
0
1
2
```

`let` creates a per-iteration lexical environment for the loop variable.

## **4. Real-world React interview scenarios**

### **Scenario 1: Why does this React component throw an error?**

```js
function UserProfile() {
  console.log(userName);

  const userName = "Sudhir";

  return <h1>{userName}</h1>;
}
```

**Answer:** It throws `ReferenceError` because `userName` is in the TDZ when the first `console.log` executes.

Correct implementation:

```js
function UserProfile() {
  const userName = "Sudhir";

  console.log(userName);

  return <h1>{userName}</h1>;
}
```

### **Scenario 2: Why does this event handler fail?**

```jsx
function ProductList() {
  handleClick();

  const handleClick = () => {
    console.log("Product clicked");
  };

  return <button onClick={handleClick}>Click</button>;
}
```

**Answer:** `handleClick` is declared using `const`, so accessing it before initialization throws a `ReferenceError`.

Correct implementation:

```jsx
function ProductList() {
  const handleClick = () => {
    console.log("Product clicked");
  };

  handleClick();

  return <button onClick={handleClick}>Click</button>;
}
```

### **Scenario 3: When would you use a function declaration in React?**

```js
function calculateTotal(price, quantity) {
  return price * quantity;
}

function ShoppingCart() {
  return <h2>Total: {calculateTotal(500, 2)}</h2>;
}
```

A function declaration can be called before its textual definition within its scope.

However, this does not mean function declarations are always better than arrow functions. Choose based on readability, codebase conventions, and whether lexical `this` or other function semantics matter.

### **Scenario 4: How can accidental global variables affect an application?**

```js
function updateUser() {
  userStatus = "ACTIVE";
}
```

In non-strict code, assigning to an undeclared identifier can create a global object property.

In strict mode and ES modules, it throws a `ReferenceError`.

This can cause unexpected shared state and naming collisions.

Correct implementation:

```js
function updateUser() {
  const userStatus = "ACTIVE";

  return userStatus;
}
```

## **5. Senior-level interview questions with answers**

**Q1. Does JavaScript really move variable declarations to the top?**

No. Hoisting is a conceptual explanation of declaration instantiation. JavaScript establishes bindings before executing the statements in the relevant scope. It does not physically rearrange the source code.

**Q2. Why does **`var`** return **`undefined`** but **`let`** throw an error?**

`var` bindings are initialized with `undefined` during declaration instantiation. `let` bindings are created but remain uninitialized until their declaration is evaluated. Accessing an uninitialized lexical binding throws a `ReferenceError`.

**Q3. Are function expressions hoisted?**

The variable declaration is hoisted, but the function value is assigned during execution. The result depends on the declaration type:

* `var`: initialized to `undefined`.
* `let` / `const`: uninitialized during TDZ.

**Q4. Can we access a variable before declaration using **`typeof`**?**

It depends. An undeclared identifier returns `"undefined"` with `typeof`, but accessing a lexical binding during its TDZ throws a `ReferenceError`.

**Q5. Does **`const`** prevent object mutation?**

No. `const` prevents reassignment of the binding, not mutation of the referenced object.

```js
const user = {
  name: "Sudhir"
};

user.name = "Developer"; // Allowed

// user = {}; // TypeError
```

**Q6. Does hoisting happen inside JavaScript modules?**

Yes. Modules have their own lexical environments. Function declarations and variable declarations follow their respective instantiation rules. Modules also execute in strict mode automatically.

**Q7. Is a function declaration always accessible before its definition?**

Within its scope, ordinary function declarations are generally initialized during declaration instantiation. However, block scoping, module semantics, and other declaration restrictions must be considered.

**Q8. What is the difference between scope and execution context?**

* Scope determines where a variable can be accessed.
* Execution context represents the runtime evaluation state of code.
* Lexical environments hold bindings and references to outer environments.
* The call stack tracks active execution contexts.

## **6. Final revision cheat sheet**

| Declaration               | Binding initialized during instantiation? | Scope             | Access before declaration     |
| ------------------------- | ----------------------------------------- | ----------------- | ----------------------------- |
| `var`                     | Yes, with `undefined`                     | Function / global | `undefined`                   |
| `let`                     | No                                        | Block             | ReferenceError                |
| `const`                   | No                                        | Block             | ReferenceError                |
| Function declaration      | Yes, with function                        | Enclosing scope   | Works, subject to scope rules |
| `var` function expression | Variable only, with `undefined`           | Function / global | TypeError when called         |
| `let` function expression | No                                        | Block             | ReferenceError when accessed  |
| `const` arrow function    | No                                        | Block             | ReferenceError when accessed  |

## **7. Interview-ready answer**

If an interviewer asks, "Explain JavaScript hoisting and how it affects variable and function declarations," you can answer:

> Hoisting is the behavior where JavaScript establishes declarations in their respective environments before executing the code.
>
> Variables declared with `var` are initialized with `undefined`, whereas `let` and `const` bindings are created but remain uninitialized during the Temporal Dead Zone.
>
> Function declarations are initialized during declaration instantiation, so they can generally be invoked before their textual definition.
>
> Function expressions and arrow functions follow the hoisting behavior of the variable used to store them.
>
> Hoisting also interacts with lexical scope and shadowing. For example, a local variable can shadow a global variable even before the local declaration is executed.
>
> Understanding these behaviors helps prevent initialization errors, unexpected variable shadowing, and bugs in JavaScript and React applications.

**Recommended next topic:** 2.11 – JavaScript Scope in Depth: Global Scope, Function Scope, Block Scope, Lexical Scope, Scope Chain, Shadowing, and Illegal Shadowing.
