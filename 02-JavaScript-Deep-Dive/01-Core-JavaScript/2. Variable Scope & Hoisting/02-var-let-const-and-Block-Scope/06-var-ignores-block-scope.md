Variables declared with `var` are **function-scoped** (or globally scoped), meaning they completely ignore block statements such as `if`, `else`, `for`, `while`, and standalone `{ ... }` blocks.

Unlike `let` and `const` (which are block-scoped), a `var` declared inside any block "leaks" out into its enclosing function or global execution context.

---

### Core Comparison Matrix

| Feature                       | `var`                                     | `let` / `const`                             |
| ----------------------------- | ----------------------------------------- | ------------------------------------------- |
| **Scope Boundary**            | **Function / Global** only                | **Block (`{ ... }`)**, Function, & Global   |
| **Ignored Blocks**            | `if`, `switch`, `for`, `while`, bare `{}` | None (respects all `{ ... }` blocks)        |
| **Hoisting Destination**      | Top of the enclosing **function/global**  | Top of the enclosing **block** (in TDZ)     |
| **Window / Global Pollution** | Yes (attaches to `window`/`globalThis`)   | No (kept in declarative environment record) |

---

### 1. The Classic Loop Trap (`for` loop)

Because `var` ignores the block scope of a loop, every iteration overwrites the **same single variable** in memory.

```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log('var i:', i);
  }, 100);
}
// Logs: 3, 3, 3 (The single shared `i` finished at 3 before timers ran)

for (let j = 0; j < 3; j++) {
  setTimeout(() => {
    console.log('let j:', j);
  }, 100);
}
// Logs: 0, 1, 2 (A new, distinct `j` binding is created for each iteration)

```

---

### 2. Accidental Overwrites in Conditional Blocks

```javascript
var role = "guest";

if (true) {
  var role = "admin"; // Overwrites the outer variable!
  console.log("Inside block:", role); // "admin"
}

console.log("Outside block:", role); // "admin" (Leaked out!)

```

With `let` or `const`, the inner `role` would create a **shadowed binding** confined strictly to the `if` block, leaving the outer `"guest"` untouched.

---

### 3. How the Engine Hoists `var` Past Blocks

During the compilation phase, the JavaScript engine hoists `var` to the top of the **enclosing function**, ignoring any intervening `{}` braces:

```javascript
// What you write:
function processData() {
  if (false) {
    var secret = 42;
  }
  console.log(secret); // undefined (NOT ReferenceError!)
}

// How the engine interprets it:
function processData() {
  var secret; // Hoisted to the top of the function
  if (false) {
    secret = 42;
  }
  console.log(secret); // undefined
}

```

---

### Only Functions Can Contain `var`

The **only** boundary `var` respects is a function body:

```javascript
function scopedFunction() {
  var hidden = "I am safe here";
}

scopedFunction();
// console.log(hidden); // ❌ ReferenceError: hidden is not defined

```

# **JavaScript **`var`** Ignores Block Scope – Senior React Developer Interview Preparation**

Your notes cover an important JavaScript interview topic. The key concept is that `var`** belongs to the nearest function scope, not the nearest **`{}`** block.**

Let's explore the tricky behaviors, real-world React examples, and senior-level interview questions.

## **1. Understanding **`var`** scope**

Consider this example:

```
function testScope() {
  if (true) {
    var message = "Hello JavaScript";
  }

  console.log(message);
}

testScope();
```

<details><summary>Show Output</summary>


```
Hello JavaScript
```

Why?

- `var` ignores the `if` block.
- The variable belongs to the `testScope()` function.
- It remains accessible anywhere inside that function after declaration.

Compare with `let`:

```
function testScope() {
  if (true) {
    let message = "Hello JavaScript";
  }

  console.log(message);
}

testScope();
```

**Output:**

```
ReferenceError: message is not defined
```

The `let` variable belongs only to the `if` block.


</details>

## **2. Tricky block-scope examples**

### **Example 1: **`var`** inside a **`for`** loop**

```
function example() {
  for (var i = 0; i < 3; i++) {
    console.log("Inside:", i);
  }

  console.log("Outside:", i);
}

example();
```

<details><summary>Show Output</summary>


```
Inside: 0
Inside: 1
Inside: 2
Outside: 3
```

The loop does not create a separate scope for `var i`.


</details>

### **Example 2: **`var`** inside a condition that never executes**

```
function test() {
  if (false) {
    var user = "Admin";
  }

  console.log(user);
}

test();
```

<details><summary>Show Output</summary>


```
undefined
```

The declaration is hoisted to the function scope, but its assignment never executes.


</details>

### **Example 3: Nested blocks**

```
function test() {
  {
    {
      var count = 100;
    }
  }

  console.log(count);
}

test();
```

<details><summary>Show Output</summary>


```
100
```

Even multiple nested blocks do not restrict `var`.


</details>

### **Example 4: Shadowing with **`let`

```
var role = "Guest";

if (true) {
  let role = "Admin";
  console.log("Inside:", role);
}

console.log("Outside:", role);
```

<details><summary>Show Output</summary>


```
Inside: Admin
Outside: Guest
```

The inner `let` creates a new lexical binding. It does not modify the outer variable.


</details>

### **Example 5: **`var`** in a nested function**

```
function parent() {
  var username = "Sudhir";

  function child() {
    var age = 30;
  }

  console.log(username);
  console.log(age);
}

parent();
```

<details><summary>Show Output</summary>


```
Sudhir
ReferenceError: age is not defined
```

A function creates its own scope. The parent cannot access variables declared inside its child function.


</details>

## **3. The most important interview trap: **`var`** vs. **`let`** in asynchronous loops**

```
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
```

<details><summary>Show Output</summary>


```
3
3
3
```

Why?

1. Only one `i` binding exists.
2. The loop increments it to `3`.
3. The timer callbacks execute later.
4. All callbacks access the same variable.

With `let`:

```
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
```

**Output:**

```
0
1
2
```

`let` creates a distinct per-iteration binding for the loop variable.


</details>

### **How to solve the same problem using **`var`

You can use an IIFE to capture the current value:

```
for (var i = 0; i < 3; i++) {
  (function (currentIndex) {
    setTimeout(() => {
      console.log(currentIndex);
    }, 1000);
  })(i);
}
```

<details><summary>Show Output</summary>


```
0
1
2
```

This works because each IIFE invocation creates a separate function execution context with its own `currentIndex`.


</details>

## **4. **`var`** in different JavaScript environments**

Your notes mention `window` and `globalThis`. There is an important distinction.

| Environment            | Top-level `var` behavior                           |
| ---------------------- | -------------------------------------------------- |
| Classic browser script | Creates a global object property in normal cases   |
| ES module              | Module-scoped; does not create a `window` property |
| Node.js CommonJS       | Module-wrapper scoped                              |
| Function body          | Function-scoped                                    |

Example in a classic browser script:

```
var appName = "React";

console.log(window.appName); // React
```

But inside an ES module:

```
var appName = "React";

console.log(globalThis.appName); // undefined
```

**Senior-level point:** Do not assume every top-level `var` becomes a global object property. The execution environment matters.

## **5. Comparison: **`var`**, **`let`**, and **`const`

| Feature                     | `var`                      | `let` | `const` |
| --------------------------- | -------------------------- | ----- | ------- |
| Scope                       | Function/global            | Block | Block   |
| Block scope                 | No                         | Yes   | Yes     |
| Reassignment                | Yes                        | Yes   | No      |
| Redeclaration in same scope | Yes                        | No    | No      |
| Hoisting                    | Yes                        | Yes   | Yes     |
| Initial value               | `undefined`                | TDZ   | TDZ     |
| Per-iteration loop binding  | No                         | Yes   | Yes     |
| Global object property      | In classic browser scripts | No    | No      |

## **6. Senior-level interview questions and answers**

**Q1. Why does **`var`** ignore block scope?**

Because `var` declarations are function-scoped or global-scoped. Blocks such as `if`, `for`, and `while` do not create a new scope for `var`.

**Q2. Does **`var`** inside an **`if`** block become global?**

Not necessarily. If declared inside a function, it belongs to that function. If declared at the top level of a classic browser script, it generally creates a global object property.

**Q3. What happens if **`var`** is declared inside a condition that never executes?**

The declaration is still instantiated during function or global environment setup, so accessing it inside the function returns `undefined` unless another assignment has occurred.

**Q4. Can **`var`** access variables declared inside a nested function?**

No. A nested function has its own function scope. The outer function cannot access its inner function's local variables.

**Q5. Why does **`let`** solve the asynchronous loop problem?**

Because `let` creates a separate lexical binding for each iteration of a `for` loop, allowing each callback to capture its own value.

**Q6. Can we use **`var`** and **`let`** with the same name in nested scopes?**

Yes, when the lexical declaration is in a nested block:

```
var value = 10;

{
  let value = 20;
  console.log(value);
}

console.log(value);
```

Output: `20`, then `10`.

However, declaring `var value` inside a block that conflicts with an enclosing lexical `let value` can produce a `SyntaxError`.

**Q7. Does a **`for`** loop create a scope?**

A `for` statement with a lexical declaration such as `let` or `const` creates a lexical environment for its loop bindings. A `var` declaration does not become loop-block scoped.

**Q8. Why should we avoid **`var`** in modern React applications?**

Because function scoping can cause accidental variable sharing, unexpected overwrites, and asynchronous closure bugs. `const` and `let` provide more predictable scope boundaries.

## **7. Real-world React scenarios**

### **Scenario 1: API response processing**

Imagine processing user permissions:

```
function processPermissions(response) {
  if (response.isAdmin) {
    var accessLevel = "FULL_ACCESS";
  }

  console.log(accessLevel);
}
```

If `response.isAdmin` is false, `accessLevel` is still declared but remains `undefined`.

A safer implementation:

```
function processPermissions(response) {
  const accessLevel = response.isAdmin
    ? "FULL_ACCESS"
    : "LIMITED_ACCESS";

  console.log(accessLevel);
}
```

This makes both possible outcomes explicit.

### **Scenario 2: React event handlers inside loops**

Imagine generating multiple buttons:

```
function UserList() {
  const users = ["Amit", "Rahul", "Priya"];

  for (var i = 0; i < users.length; i++) {
    setTimeout(() => {
      console.log(users[i]);
    }, 1000);
  }

  return <div>User List</div>;
}
```

The callbacks will log `undefined` because `i` reaches `users.length` before they execute.

A better React approach:

```
function UserList() {
  const users = ["Amit", "Rahul", "Priya"];

  return (
    <div>
      {users.map((user) => (
        <button
          key={user}
          onClick={() => console.log(user)}
        >
          {user}
        </button>
      ))}
    </div>
  );
}
```

This uses the current item directly and avoids the shared loop-variable problem.

### **Scenario 3: Repeated variable declarations in a component**

Avoid:

```
function Dashboard() {
  var status = "Loading";

  if (true) {
    var status = "Success";
  }

  return <h1>{status}</h1>;
}
```

Prefer:

```
function Dashboard() {
  const status = "Loading";

  return <h1>{status}</h1>;
}
```

If a value must change based on user interaction or an API response, use React state rather than relying on mutable local variables.

## **8. Practical coding challenges**

Try these before checking the answers.

**Test your understanding**

5/5 answered

**1. What is the output?**

function test() {\
  if (false) {\
    var x = 10;\
  }\
  console.log(x);\
}\
test();

10

undefined

ReferenceError

Incorrect

\
**undefined**

The var declaration is hoisted to the function scope, but its assignment is skipped.

**2. What is the output?**

var x = 10;\
{\
  var x = 20;\
}\
console.log(x);

10

20

ReferenceError

Incorrect

\
**20**

Both var declarations refer to the same function/global binding.

**3. What is the output?**

let x = 10;\
{\
  var x = 20;\
}\
console.log(x);

10

20

SyntaxError

Incorrect

\
**SyntaxError**

The var declaration conflicts with the enclosing lexical let binding.

**4. What is the output?**

for (var i = 0; i < 2; i++) {}\
console.log(i);

0

1

2

ReferenceError

Correct

\
**2**

The var binding is accessible outside the loop and has reached 2.

**5. What is the output?**

function parent() {\
  if (true) {\
    var x = 5;\
  }\
  function child() {\
    var y = 10;\
  }\
  console.log(x);\
  console.log(y);\
}\
parent();

5, 10

5, ReferenceError

ReferenceError, ReferenceError

Incorrect

\
**5, ReferenceError**

x belongs to parent; y belongs to child and cannot be accessed from parent.

Submit answers

# **1/5 correct**

Reset

## **9. Interview-ready answer**

If an interviewer asks, "Why does `var` ignore block scope?", you can answer:

> In JavaScript, `var` is function-scoped rather than block-scoped. This means declarations inside conditions, loops, or nested blocks belong to the nearest enclosing function or global execution context. During declaration instantiation, the variable binding is created at that scope, even if the block never executes. This can cause accidental overwrites and closure-related bugs, especially in asynchronous loops. Modern JavaScript uses `let` and `const` to provide block-level scoping and more predictable behavior. In React applications, I prefer `const` by default and `let` when reassignment is required.

**Next topic to study:** `var` inside loops, closures, and the event loop—these three concepts are frequently combined into difficult senior JavaScript interview questions.
