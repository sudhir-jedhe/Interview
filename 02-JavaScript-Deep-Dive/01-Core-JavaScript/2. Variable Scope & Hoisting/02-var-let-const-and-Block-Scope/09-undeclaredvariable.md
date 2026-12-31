Let's go through both versions of your code and explain the behavior, especially with respect to variable scoping and how the global variables are handled.

### **First Version: Implicit Global Variables**

```javascript
function test() {
  const a = b = c = "Sudhir";
  // Declaring b and c globally (implicitly)

}

test();

console.log(typeof a); // 'undefined' because `a` is block-scoped
console.log(typeof b); // 'string' because `b` is globally declared
console.log(typeof c); // 'string' because `c` is globally declared
```

### **Explanation:**

1. **`const a = b = c = "Sudhir";`**:
   - Here, `a` is **declared using `const`**, which means it's block-scoped to the `test` function, so it **won't be accessible outside** the function.
   - `b = c = "Sudhir";` does **not have a declaration keyword (`let`, `const`, or `var`)**, which means both `b` and `c` are implicitly **global variables**. They get added to the **global scope** (in a browser environment, they are attached to the `window` object).
   - **Important**: In strict mode (which is the default in modern JavaScript environments), this will throw an error because we are trying to assign values to undeclared variables. In non-strict mode (such as in a browser console), it silently creates global variables.

2. **`console.log(typeof a);`**:
   - `a` is declared as `const` inside the function, so it **won't be accessible** outside the function. Therefore, the result is `'undefined'` because `a` doesn't exist in the global scope.

3. **`console.log(typeof b);` and `console.log(typeof c);`**:
   - Both `b` and `c` are **implicitly declared as global variables**, so they are accessible globally. Hence, the result is `'string'` because they are both assigned the value `"Sudhir"`.

### **Output for the First Version:**

```text
In Js "=" execute right to left, c is undeclare variable become window.c, window.b, a declare with const . c = "Sudhir" => b = "Sudhir" => a => undefined
undefined
string
string
```

### **Second Version: Explicit Global Variables with `window`**

```javascript
function test() {
  const a = "Sudhir";
  // Declaring b and c globally
  window.b = "Sudhir";
  window.c = "Sudhir";
}

test();

console.log(typeof a); // 'undefined' because `a` is block-scoped
console.log(typeof b); // 'string' because `b` is globally declared
console.log(typeof c); // 'string' because `c` is globally declared
```

### **Explanation:**

1. **`const a = "Sudhir";`**:
   - `a` is still declared using `const`, so it's block-scoped to the `test` function. As a result, it is **not accessible outside** the function, and we get `'undefined'` when we try to log its type.

2. **`window.b = "Sudhir";` and `window.c = "Sudhir";`**:
   - In this version, you're explicitly assigning `b` and `c` to the `window` object, which means they become **global properties** (specifically, `window.b` and `window.c`).
   - In a browser environment, the `window` object represents the global scope, so `window.b` and `window.c` will be globally accessible.
   - Since they are now global variables, their type is `'string'`, and we can access them outside the function.

3. **`console.log(typeof a);`**:
   - Since `a` is declared as a block-scoped variable inside the function, it is **not accessible** outside the function, so we get `'undefined'`.

4. **`console.log(typeof b);` and `console.log(typeof c);`**:
   - `b` and `c` are now properties of the global `window` object. Since they have the value `"Sudhir"`, their type is `'string'`.

### **Output for the Second Version:**

```text
undefined
string
string
```

### **Key Differences:**

1. **First Version:**
   - Implicitly global variables (`b` and `c`) are created without using the `window` object or any declaration keywords (`let`, `const`, `var`).
   - This can lead to **unintended global variables** that can conflict with other variables in your program. It is considered a bad practice to implicitly create global variables.

2. **Second Version:**
   - `b` and `c` are explicitly added to the global `window` object, which is safer and more explicit, although still not ideal for managing global state. Explicitly attaching variables to `window` makes it clear that they are global, but it's still preferable to manage state in a more contained manner (e.g., using modules, closures, or specific namespaces).

### **Conclusion:**

- **Never implicitly create global variables**. Always use `let`, `const`, or `var` to properly scope your variables, or explicitly attach them to the global object if absolutely necessary.
- Block-scoped variables (using `const` or `let`) are not accessible outside their scope, while variables attached to the global object are accessible throughout your entire program.

You're right in your observation, and I apologize for the confusion in the initial explanation.

Let’s clarify the behavior in more detail:

### Original Code

```javascript
var finalScore = 1 + score;
score = 100;
console.log(finalScore);
```

### Why this throws an error in JavaScript

1. **Hoisting with `var`**:
   - When we declare variables using `var`, JavaScript **hoists** the declarations (but not their initializations) to the top of the scope. So, if you had written:

     ```javascript
     var score;
     ```

     Then the `score` variable would be hoisted to the top of the code.

   - **But,** in this case, **`score` is never declared** before you try to use it in the `finalScore` calculation.

2. **`score` is undeclared**:
   - The key here is that **`score` is not declared anywhere before it is used** in the expression `1 + score`. JavaScript will not automatically declare `score` for you.
   - So, trying to access `score` before it has been declared results in a **`ReferenceError`**: `"score is not defined"`.

### The actual error

Since `score` is not declared at the time `finalScore` is being calculated, you will get a **ReferenceError**:

```text
ReferenceError: score is not defined
```

### Corrected Version

To avoid the error, you need to **declare** the `score` variable **before** you use it:

```javascript
var score = 100;          // Declare and initialize score first
var finalScore = 1 + score; // Now `score` is defined, and this will work
console.log(finalScore);  // Logs 101
```

### Key Points

- **Hoisting** applies only to **declarations**, not **initializations**. In your code, `score` was never declared before you tried to use it.
- A variable needs to be **declared** before you use it. Otherwise, JavaScript will throw a **ReferenceError** (`"is not defined"`) because it can't find the variable in the current scope.

### Conclusion

When you try to access a variable that hasn't been declared yet, you get a `ReferenceError` because it doesn't exist in memory. If the variable is declared but not initialized, it will have a value of `undefined`, but in your case, the variable `score` was never declared at all, causing the error.

**********************************

# **2.7 Undeclared Variables in JavaScript – Senior JavaScript / React Interview Preparation**

An **undeclared variable** is an identifier that is used without a declaration such as `var`, `let`, or `const`, and without an existing accessible binding.

Understanding undeclared variables is important because JavaScript behaves differently depending on:

- Whether strict mode is enabled.
- Whether the code runs inside a function or at the global level.
- Whether the environment is a browser, Node.js, or an ES module.
- Whether the variable is declared or merely assigned.
- Whether the assignment targets the global object explicitly.

Your examples demonstrate two important concepts:

1. Implicit global variable creation.
2. Explicit creation of properties on the browser's `window` object.

There are also a few technical inaccuracies in the supplied explanation that are worth correcting.

## **1. First version: Implicit global variables**

```js
function test() {
  const a = b = c = "Sudhir";
}

test();

console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
```

Non-strict mode only

Expected output in a classic browser script running without strict mode:

```text
undefined
string
string
```

### **Step-by-step execution**

Consider this statement:

```js
const a = b = c = "Sudhir";
```

JavaScript evaluates assignment expressions from right to left.

Conceptually, it behaves like:

```js
const a = (b = (c = "Sudhir"));
```

Execution:

**Step 1:** Assign `"Sudhir"` to `c`.

```text
c = "Sudhir";
```

Because `c` is undeclared, non-strict JavaScript creates a property on the global object.

**Step 2:** Assign the result to `b`.

```text
b = "Sudhir";
```

Similarly, `b` becomes a property of the global object.

**Step 3:** Assign the result to `a`.

```js
const a = "Sudhir";
```

`a` is a local constant belonging to the `test()` function.

**After executing **`test()`** in a non-strict classic browser script**

**Function scope**

`a = "Sudhir"`

Local binding

**Global object (**`window`**)**

`window.b = "Sudhir"`

`window.c = "Sudhir"`

Global properties

### **Important correction: Is **`a`** block-scoped?**

Technically, `const` is block-scoped, not function-scoped.

In this example, `a` is declared inside the function body, which is itself a block. Therefore, it is accessible only within that function body.

### **Why does **`typeof a`** return **`"undefined"`**?**

```js
console.log(typeof a);
```

Normally, `typeof` returns `"undefined"` when its operand is an undeclared identifier.

Here, `a` was declared inside `test()`, so there is no accessible global binding named `a`.

### **Why do **`b`** and **`c`** return **`"string"`**?**

```js
console.log(typeof b);
console.log(typeof c);
```

In non-strict browser JavaScript, assigning to an unresolvable identifier creates a property on the global object.

Therefore:

```js
window.b; // "Sudhir"
window.c; // "Sudhir"
```

And:

```text
typeof b; // "string"
typeof c; // "string"
```

## **2. Second version: Explicit global variables using **`window`

```js
function test() {
  const a = "Sudhir";

  window.b = "Sudhir";
  window.c = "Sudhir";
}

test();

console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
```

Expected output in a browser:

```text
undefined
string
string
```

### **Explanation**

Here, we explicitly attach properties to the global `window` object.

```js
window.b = "Sudhir";
window.c = "Sudhir";
```

Unlike implicit global assignment, this does not depend on non-strict mode.

In a browser:

```js
console.log(window.b); // Sudhir
console.log(window.c); // Sudhir
```

The global object provides access to these properties as global object bindings in a classic browser script, provided no conflicting lexical declaration shadows them.

### **Important difference**

| First version                                | Second version                         |
| -------------------------------------------- | -------------------------------------- |
| `b = "Sudhir"`                               | `window.b = "Sudhir"`                  |
| Implicit global assignment                   | Explicit global object property        |
| Fails in strict mode                         | Works in browser strict mode           |
| Creates global property in non-strict mode   | Directly creates or updates a property |
| Depends on environment and existing bindings | Explicitly targets `window`            |

**Senior-level correction:** Explicitly assigning to `window` is more deliberate, but it is not necessarily safer. Global properties can still create naming conflicts and unwanted shared state.

## **3. What happens in strict mode?**

This is one of the most important interview questions.

Consider:

```js
"use strict";

function test() {
  const a = b = c = "Sudhir";
}

test();
```

Output:

```text
ReferenceError: c is not defined
```

Why?

In strict mode, JavaScript does not allow assignment to an unresolved identifier.

Evaluation starts from the right:

```text
c = "Sudhir";
```

JavaScript cannot resolve `c` to an existing binding, so it throws a `ReferenceError`.

The execution stops immediately.

Neither `b` nor `a` receives its assignment.

### **Compare strict and non-strict mode**

| Scenario                      | Non-strict classic script | Strict mode    |
| ----------------------------- | ------------------------- | -------------- |
| `x = 10` when x is undeclared | Creates global property   | ReferenceError |
| `window.x = 10` in browser    | Works                     | Works          |
| `let x = 10`                  | Works                     | Works          |
| `const x = 10`                | Works                     | Works          |
| `var x = 10`                  | Works                     | Works          |

Remember that JavaScript ES modules are automatically strict mode.

## **4. Does an undeclared variable always become a global variable?**

No.

This is an important correction to the supplied note.

Implicit global creation happens only under particular conditions, especially non-strict assignment to an unresolvable identifier.

Consider:

```js
function test() {
  "use strict";

  message = "Hello";
}

test();
```

Output:

```text
ReferenceError: message is not defined
```

Similarly, an ES module is automatically strict:

```js
// app.js

function test() {
  message = "Hello";
}

test();
```

This also throws a `ReferenceError`.

**Interview answer:** Undeclared assignments do not universally create global variables. Their behavior depends on strictness and whether the identifier can be resolved.

## **5. Undeclared vs Undefined vs Null**

This is a very common JavaScript interview topic.

| Concept    | Meaning                                  | Example          |
| ---------- | ---------------------------------------- | ---------------- |
| Undeclared | No accessible binding exists             | `console.log(x)` |
| Undefined  | Binding exists but has value `undefined` | `let x;`         |
| Null       | Explicitly represents an empty value     | `let x = null;`  |

### **Example 1: Undeclared variable**

```js
console.log(score);
```

Output:

```text
ReferenceError: score is not defined
```

### **Example 2: Declared but undefined**

```js
let score;

console.log(score);
console.log(typeof score);
```

Output:

```text
undefined
undefined
```

### **Example 3: Null**

```js
let score = null;

console.log(score);
console.log(typeof score);
```

Output:

```text
null
object
```

The `typeof null === "object"` result is a longstanding JavaScript behavior.

### **Important interview trap: **`typeof`

```js
console.log(typeof unknownVariable);
```

Output:

```text
undefined
```

Normally, `typeof` on an undeclared identifier does not throw an error.

But:

```js
console.log(typeof score);

let score = 100;
```

Output:

```text
ReferenceError: Cannot access 'score' before initialization
```

Why?

`score` exists as a lexical binding but is still in the Temporal Dead Zone.

## **6. Original score example: Why does it throw an error?**

Your supplied example:

```js
var finalScore = 1 + score;

score = 100;

console.log(finalScore);
```

Output:

```text
ReferenceError: score is not defined
```

The reason is not simply that `score` is used before its declaration.

The important distinction is that **there is no declaration of **`score`** anywhere in the code**.

Let's compare three scenarios.

### **Scenario A: **`score`** is completely undeclared**

```js
var finalScore = 1 + score;

score = 100;

console.log(finalScore);
```

Output:

```text
ReferenceError: score is not defined
```

JavaScript cannot evaluate `1 + score` because `score` has no accessible binding.

The assignment `score = 100` is never reached.

### **Scenario B: **`score`** is declared using **`var`** later**

```js
var finalScore = 1 + score;

var score = 100;

console.log(finalScore);
```

Output:

```text
NaN
```

Why?

`var score` is initialized to `undefined` during variable environment setup.

The execution effectively behaves like:

```js
var finalScore;
var score;

finalScore = 1 + score;
score = 100;

console.log(finalScore);
```

Since:

```text
1 + undefined; // NaN
```

The final result is `NaN`.

### **Scenario C: **`score`** is declared before use**

```js
var score = 100;

var finalScore = 1 + score;

console.log(finalScore);
```

Output:

```text
101
```

### **Comparison**

| Scenario                       | Result                    |
| ------------------------------ | ------------------------- |
| `score` never declared         | ReferenceError            |
| `var score` declared later     | NaN                       |
| `let score` declared later     | ReferenceError due to TDZ |
| `score` initialized before use | 101                       |

## **7. Global Object vs Global Lexical Environment**

This is an especially important senior-level distinction.

Many developers incorrectly assume that every global variable becomes a `window` property.

That is not true.

Consider a classic browser script:

```js
var company = "ABC";

let employee = "Sudhir";

const role = "Developer";

console.log(window.company);
console.log(window.employee);
console.log(window.role);
```

Output:

```text
ABC
undefined
undefined
```

Why?

- Top-level `var` in a classic browser script creates a global object property.
- Top-level `let` and `const` create global lexical bindings.
- Global lexical bindings are not properties of `window`.

### **Visual explanation**

**Browser global environment**

**Global Object (**`window`**)**

`company = "ABC"`

Top-level var binding

**Global Lexical Environment**

`employee = "Sudhir"`

`role = "Developer"`

Top-level let and const bindings

This distinction matters when debugging global variables, browser scripts, and legacy JavaScript applications.

**Important environment qualification:** This description applies to classic browser scripts. ES modules have module scope, and Node.js has different global and module semantics.

## **8. How to Check Whether a Variable Is Declared**

For an identifier that might be undeclared:

```js
if (typeof userName !== "undefined") {
  console.log(userName);
}
```

This is safe for an ordinary undeclared identifier.

However, it does not distinguish between an undeclared identifier and a declared variable whose value is `undefined`.

For global object properties in a browser:

```js
console.log("userName" in window);
```

Or:

```js
console.log(Object.hasOwn(window, "userName"));
```

These check properties of the global object, not all lexical bindings.

## **9. Real-World React Scenario: Accidental Global Variables**

Consider a React component:

```jsx
function ProductList() {
  function calculateTotal() {
    total = 1000;

    return total;
  }

  return (
    <button onClick={calculateTotal}>
      Calculate Total
    </button>
  );
}
```

This is dangerous because `total` is not declared.

In a non-strict environment, an accidental global assignment could occur. In strict mode, the assignment throws a `ReferenceError`.

Modern React application code is generally executed in strict-mode contexts, including ES modules.

### **Correct approach 1: Local variable**

```jsx
function ProductList() {
  function calculateTotal() {
    const total = 1000;

    return total;
  }

  return (
    <button onClick={calculateTotal}>
      Calculate Total
    </button>
  );
}
```

### **Correct approach 2: React state**

If the total must appear in the UI:

```jsx
import { useState } from "react";

function ProductList() {
  const [total, setTotal] = useState(0);

  function calculateTotal() {
    setTotal(1000);
  }

  return (
    <div>
      <p>Total: {total}</p>

      <button onClick={calculateTotal}>
        Calculate Total
      </button>
    </div>
  );
}
```

React state is appropriate because updating it schedules a render.

## **10. Senior-Level Interview Questions**

**Q1. What is an undeclared variable?**

An undeclared variable is an identifier for which no accessible binding has been declared. Accessing it normally throws a ReferenceError, although `typeof` has a special behavior for unresolved identifiers.

**Q2. What is an implicit global variable?**

In non-strict JavaScript, assigning to an unresolvable identifier can create a property on the global object. This is called implicit global creation. It is not allowed in strict mode.

**Q3. Is **`window.variable`** the same as **`let variable`**?**

No. `window.variable` creates or updates a property on the browser's global object. A top-level `let` creates a global lexical binding in a classic script, not a `window` property.

**Q4. Why does **`typeof undeclaredVariable`** return undefined?**

The `typeof` operator has a special rule for unresolved identifiers. It returns the string `"undefined"` instead of throwing a ReferenceError.

**Q5. Why does **`typeof`** throw for a variable in TDZ?**

Because the lexical binding exists but has not been initialized. The special `typeof` behavior for unresolved identifiers does not apply to an uninitialized lexical binding.

**Q6. Does assigning to **`window.x`** work in strict mode?**

Yes, in a browser environment. Strict mode prevents accidental assignment to unresolved identifiers, not explicit property assignment.

**Q7. Can an implicit global variable be created inside a function?**

Yes, if the function executes in non-strict code and assigns to an unresolvable identifier.

**Q8. Are all global variables properties of **`window`**?**

No. In classic browser scripts, top-level `var` creates a global object property, while top-level `let` and `const` create global lexical bindings.

## **11. Quick Revision Sheet**

| Topic                | Key takeaway                                              |
| -------------------- | --------------------------------------------------------- |
| Undeclared variable  | No accessible binding exists                              |
| Undefined variable   | Binding exists with value `undefined`                     |
| Null                 | Explicit empty value                                      |
| Implicit global      | Possible through unresolved assignment in non-strict code |
| Strict mode          | Unresolved assignment throws ReferenceError               |
| `window.x`           | Explicit browser global-object property                   |
| `var` at top level   | Global object property in classic browser scripts         |
| `let` at top level   | Global lexical binding in classic browser scripts         |
| `const` at top level | Global lexical binding in classic browser scripts         |
| `typeof undeclared`  | Returns `"undefined"`                                     |
| `typeof TDZ binding` | Throws ReferenceError                                     |
| ES modules           | Automatically strict mode                                 |

## **12. Test Your Understanding**

**JavaScript interview quiz**

4/4 answered

**1. What happens in non-strict classic browser JavaScript?**

function test() {\
  x = 100;\
}\
test();\
console.log(window\.x);

ReferenceError

100

undefined

NaN

Correct

Unresolved assignment in non-strict code creates a global object property.

**2. What is the output?**

var finalScore = 1 + score;\
var score = 100;\
console.log(finalScore);

101

ReferenceError

NaN

undefined

Correct

The var binding is initialized to undefined before execution, so 1 + undefined evaluates to NaN.

**3. What happens in strict mode?**

"use strict";\
function test() {\
  x = 100;\
}\
test();

Creates window\.x

ReferenceError

100

undefined

Incorrect – ReferenceError

Strict mode prohibits assignment to an unresolved identifier.

**4. What is the output in a classic browser script?**

let x = 10;\
var y = 20;\
console.log(window\.x);\
console.log(window\.y);

10, 20

undefined, 20

10, undefined

undefined, undefined

Incorrect – undefined, 20

Top-level let is not a window property, while top-level var generally is.

# **2/4 correct**

Try again

**Next recommended topic: 2.8 – Global Execution Context, Global Object, **`this`**, and Differences Between Browser, Node.js, and ES Module Environments.**
