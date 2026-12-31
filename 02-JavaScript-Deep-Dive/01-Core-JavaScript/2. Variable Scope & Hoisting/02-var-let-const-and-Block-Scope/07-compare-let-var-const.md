**Hoisting** is a behavior in JavaScript where variable and function declarations are conceptually moved to the top of their respective scopes before the code is executed.

Technically, the code isn't physically moved anywhere. Instead, during the "compile phase" (right before execution), the JavaScript engine scans the code, finds all the declarations, and reserves memory space for them.

However, *how* that memory is handled differs drastically depending on whether you are using a function, `var`, `let`, or `const`.

Here is a breakdown of how hoisting applies to each.

## 1. Function Declarations (Fully Hoisted)

Standard function declarations are **fully hoisted**. The engine hoists both the function's name and its entire body. This means you can invoke a function in your code lines before you actually write the function out.

```javascript
// ✅ Works perfectly! 
greet("Alice"); 

// The declaration is fully hoisted to the top
function greet(name) {
  console.log(`Hello, ${name}!`);
}

```

## 2. `var` Variables (Hoisted and Initialized to `undefined`)

When the engine hoists a variable declared with `var`, it moves the declaration to the top of the scope, but it **does not hoist the assignment**. Instead, it automatically initializes the variable with the value `undefined`.

If you try to use a `var` before it is declared, the code won't crash, but it won't have your value yet.

```javascript
// ⚠️ Does not throw an error, but outputs 'undefined'
console.log(score); 

var score = 100;

// Now it has the value
console.log(score); // Outputs: 100

```

*Behind the scenes, JavaScript reads it like this:*

```javascript
var score = undefined; // Hoisted to the top
console.log(score);
score = 100;           // Assignment stays where you wrote it

```

## 3. `let` and `const` (Hoisted, but in the Temporal Dead Zone)

It is a common misconception that `let` and `const` are not hoisted. They **are** hoisted to the top of their block scope.

However, unlike `var`, the engine does **not** initialize them with `undefined`. Instead, they are placed in the **Temporal Dead Zone (TDZ)**. If you try to access them before the exact line where they are declared, JavaScript will immediately throw a `ReferenceError`.

```javascript
// 🚨 Throws ReferenceError: Cannot access 'playerName' before initialization
console.log(playerName); 

let playerName = "Mario";

```

## 4. Function Expressions and Arrow Functions

If you assign a function to a variable (known as a function expression or an arrow function), the hoisting rules follow the **variable**, not the function.

This means you **cannot** call an arrow function before you define it, unlike a standard function declaration.

```javascript
// 🚨 Throws TypeError: jump is not a function
// (Because 'jump' is hoisted as a var, so it equals 'undefined' right now)
jump(); 

var jump = function() {
  console.log("Jumping!");
};

// 🚨 Throws ReferenceError: Cannot access 'run' before initialization
// (Because 'run' is hoisted as a const, placing it in the TDZ)
run(); 

const run = () => {
  console.log("Running!");
};

```

---

## Summary Cheat Sheet

| Declaration Type     | Is it Hoisted? | Initialized With               | Can use before declaration?      |
| -------------------- | -------------- | ------------------------------ | -------------------------------- |
| **`function () {}`** | Yes            | The function body              | **Yes**                          |
| **`var`**            | Yes            | `undefined`                    | Yes (but returns `undefined`)    |
| **`let` / `const**`  | Yes            | *Nothing* (Enters TDZ)         | **No** (Throws `ReferenceError`) |
| **Arrow Functions**  | Yes            | Depends on `var`/`let`/`const` | **No**                           |

---

#### **Key Differences**

| **Feature**                      | **`var`**                              | **`let`**                | **`const`**              |
| -------------------------------- | -------------------------------------- | ------------------------ | ------------------------ |
| **Scope**                        | Function or global scope               | Block scope              | Block scope              |
| **Re-declaration**               | Allowed                                | Not allowed              | Not allowed              |
| **Updation**                     | Allowed                                | Allowed                  | Not allowed              |
| **Initialization**               | Optional                               | Optional                 | Mandatory                |
| **Hoisting**                     | Hoisted and initialized to `undefined` | Hoisted but stays in TDZ | Hoisted but stays in TDZ |
| **Access Before Initialization** | Returns `undefined`                    | Throws `ReferenceError`  | Throws `ReferenceError`  |

---

*********************

# **2.5. Compare **`var`**, **`let`**, and **`const`** – Senior JavaScript Interview Preparation**

This is a fundamental JavaScript interview topic. For a senior React developer, interviewers expect more than knowing that `var` is function-scoped and `let`/`const` are block-scoped.

You should understand:

1. Hoisting and initialization.
2. Function scope vs block scope.
3. Redeclaration and reassignment.
4. Temporal Dead Zone.
5. Global scope behavior.
6. Closures and loop behavior.
7. Practical React coding standards.

First, let's correct a few details in your notes.

## **1. Hoisting: What actually happens?**

Hoisting is a conceptual description of JavaScript's environment setup.

JavaScript does not physically move declarations to the top of the source code.

During execution-context and environment setup, JavaScript establishes bindings according to declaration type.

Consider:

```js
console.log(a);
console.log(b);
console.log(c);

var a = 10;
let b = 20;
const c = 30;
```

Output:

```text
undefined
ReferenceError
ReferenceError
```

Why?

| Variable | Binding created | Initial state |
| -------- | --------------- | ------------- |
| `a`      | Yes             | `undefined`   |
| `b`      | Yes             | Uninitialized |
| `c`      | Yes             | Uninitialized |

`let` and `const` are hoisted too. Their bindings remain in TDZ until initialization.

## **2. **`var`** vs **`let`** vs **`const`

### **A. var – Function-scoped**

```js
function example() {
  var age = 30;

  if (true) {
    var age = 40;
    console.log(age); // 40
  }

  console.log(age); // 40
}

example();
```

Both declarations refer to the same function-scoped binding.

**Important characteristics:**

- Function-scoped.
- Can be redeclared.
- Can be reassigned.
- Initialized to `undefined` during setup.
- Does not have TDZ.

### **B. let – Block-scoped**

```js
function example() {
  let age = 30;

  if (true) {
    let age = 40;
    console.log(age); // 40
  }

  console.log(age); // 30
}

example();
```

Each `let` declaration creates a separate binding in its own lexical scope.

**Important characteristics:**

- Block-scoped.
- Cannot be redeclared in the same lexical scope.
- Can be reassigned.
- Does not require an initializer.
- Has TDZ.

### **C. const – Block-scoped and non-reassignable**

```js
const age = 30;

age = 40; // TypeError
```

A `const` declaration must be initialized when declared.

However, `const` does not make objects immutable.

```js
const user = {
  name: "Alex",
  age: 30
};

user.age = 31; // Allowed

user.name = "John"; // Allowed

user = {}; // TypeError
```

The binding cannot be reassigned, but the referenced object's properties can be modified.

## **3. Complete comparison table**

| Feature                                          | `var`           | `let`       | `const`     |
| ------------------------------------------------ | --------------- | ----------- | ----------- |
| Scope                                            | Function/global | Block       | Block       |
| Hoisted                                          | Yes             | Yes         | Yes         |
| Initialized during setup                         | `undefined`     | No          | No          |
| TDZ                                              | No              | Yes         | Yes         |
| Redeclaration in same scope                      | Allowed         | Not allowed | Not allowed |
| Reassignment                                     | Allowed         | Allowed     | Not allowed |
| Initialization required                          | No              | No          | Yes         |
| Global object property in classic browser script | Generally yes   | No          | No          |
| Multiple declarations in separate blocks         | Allowed         | Allowed     | Allowed     |

**Important:** Top-level `var` behavior differs between classic browser scripts, ES modules, and Node.js CommonJS. The global-object behavior in the table refers specifically to classic browser scripts.

## **4. Function declaration vs function expression vs arrow function**

This is one of the most frequently asked hoisting questions.

### **Example 1: Function declaration**

```js
greet();

function greet() {
  console.log("Hello");
}
```

Output:

```text
Hello
```

Function declarations are initialized during environment setup.

### **Example 2: Function expression with var**

```js
greet();

var greet = function () {
  console.log("Hello");
};
```

Output:

```text
TypeError: greet is not a function
```

Why?

Conceptually:

```js
var greet; // undefined

greet(); // TypeError

greet = function () {
  console.log("Hello");
};
```

The binding exists, but it does not contain a function yet.

### **Example 3: Arrow function with const**

```js
greet();

const greet = () => {
  console.log("Hello");
};
```

Output:

```text
ReferenceError
```

The `greet` binding is in TDZ.

### **Example 4: Function expression with let**

```js
greet();

let greet = function () {
  console.log("Hello");
};
```

Output:

```text
ReferenceError
```

Interview takeaway

Function declaration hoisting is different from variable hoisting. Function expressions and arrow functions follow the initialization rules of their assigned variable.

## **5. Scope differences – tricky examples**

### **Example 1: var ignores block scope**

```js
{
  var message = "Hello";
}

console.log(message);
```

Output:

```text
Hello
```

`var` is not block-scoped.

### **Example 2: let respects block scope**

```js
{
  let message = "Hello";
}

console.log(message);
```

Output:

```text
ReferenceError
```

The `message` binding exists only inside the block.

### **Example 3: const respects block scope**

```js
{
  const message = "Hello";
}

console.log(message);
```

Output:

```text
ReferenceError
```

The same block-scope rule applies to `const`.

## **6. Redeclaration vs reassignment**

Interviewers often intentionally mix these two concepts.

### **var: Redeclaration and reassignment allowed**

```js
var score = 10;
var score = 20;

score = 30;

console.log(score); // 30
```

### **let: Reassignment allowed, redeclaration not allowed**

```js
let score = 10;

score = 20; // Allowed

let score = 30; // SyntaxError
```

### **const: Neither redeclaration nor reassignment allowed**

```js
const score = 10;

score = 20; // TypeError

const score = 30; // SyntaxError
```

One important distinction:

- Redeclaration errors are generally `SyntaxError`.
- Reassigning a `const` binding produces `TypeError`.
- Accessing a lexical binding in TDZ produces `ReferenceError`.

## **7. Advanced interview topic: var inside loops vs let inside loops**

This is a classic closure question.

### **Example 1: Using var**

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
```

Output after the timers execute:

```text
3
3
3
```

Why?

- `var` creates one function-scoped binding.
- Every callback closes over the same `i`.
- The loop finishes with `i = 3`.
- The callbacks execute afterward and read that same binding.

### **Example 2: Using let**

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

Why?

JavaScript creates a new per-iteration lexical environment for `let` loop variables.

Each callback closes over its own iteration's binding.

**Visual comparison**

**var**

# **3**

Shared binding

All callbacks read 3

**let**

# **0 · 1 · 2**

Separate bindings

Each callback reads its own value

This behavior is specified by ECMAScript's per-iteration environment mechanism.

## **8. Advanced interview topic: const in loops**

A common question:

```js
for (const i = 0; i < 3; i++) {
  console.log(i);
}
```

Output:

```text
0
TypeError
```

Why?

- The first iteration uses `i = 0`.
- The loop body executes.
- The update expression attempts `i++`.
- `const` cannot be reassigned.

However, this is valid:

```js
const users = ["Alex", "John", "Sam"];

for (const user of users) {
  console.log(user);
}
```

Output:

```text
Alex
John
Sam
```

Why?

`for...of` creates a new lexical binding for each iteration.

## **9. Advanced topic: Global scope differences**

In a classic browser script:

```js
var userName = "Alex";
let age = 30;
const country = "India";

console.log(window.userName); // Alex

console.log(window.age); // undefined

console.log(window.country); // undefined
```

Top-level `var` generally creates a property on the global object in a classic browser script.

Top-level `let` and `const` create global lexical bindings, not properties of `window`.

**Important:** Do not assume this behavior applies identically to ES modules. Top-level declarations in modules are module-scoped.

## **10. React application – when should you use var, let, and const?**

In modern React development, the practical convention is:

| Situation                                            | Recommended declaration                        |
| ---------------------------------------------------- | ---------------------------------------------- |
| Default variable declaration                         | `const`                                        |
| Variable needs reassignment                          | `let`                                          |
| Loop counter                                         | Usually `let` or `const` depending on loop     |
| Component function                                   | Function declaration or `const` arrow function |
| API response stored in component state               | `useState`                                     |
| Derived value that doesn't change through assignment | `const`                                        |
| Mutable value that shouldn't trigger rendering       | `useRef`                                       |

### **Example: React component**

```jsx
import { useState } from "react";

function UserProfile() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const response = await fetch("/api/users");
    const data = await response.json();

    setUsers(data);
  };

  let userCount = users.length;

  return (
    <div>
      <button onClick={fetchUsers}>
        Load Users
      </button>

      <p>Total Users: {userCount}</p>
    </div>
  );
}

export default UserProfile;
```

Here:

- `const` is used for values that are not reassigned.
- `let` is used only when reassignment is needed. In this example, `userCount` could also be `const`, so that would be the better choice.
- React state is managed using `useState`, not ordinary mutable variables.

### **Why is const preferred in React?**

1. Prevents accidental reassignment.
2. Makes component logic easier to reason about.
3. Reduces unintended mutations of local bindings.
4. Makes code reviews more predictable.
5. Encourages explicit state updates.

Remember: `const` does not prevent object mutation. Use immutable update patterns for React state.

## **11. Senior-level scenario questions**

**Q1. Why does **`var`** return undefined before declaration while **`let`** throws ReferenceError?**

`var` bindings are initialized to `undefined` during environment setup. Lexical bindings created by `let` remain uninitialized until declaration evaluation.

**Q2. Can we redeclare **`let`** in a nested block?**

Yes.

```js
let name = "Alex";

{
  let name = "John";
}

console.log(name); // Alex
```

These are separate lexical bindings.

**Q3. Can we declare **`var`** and **`let`** with the same name in the same function?**

No, if the declarations conflict within the same variable and lexical environment.

```js
function test() {
  var age = 20;
  let age = 30;
}
```

This produces a `SyntaxError`.

**Q4. Can a const object be modified?**

Yes. `const` prevents rebinding, not mutation of the referenced object.

**Q5. Why does **`for (let i...)`** behave differently from **`for (var i...)`** with closures?**

Because `let` receives a fresh per-iteration lexical binding, while `var` shares one function-scoped binding.

**Q6. Does let have function scope?**

No. It has lexical block scope, which includes function bodies but also applies to nested blocks.

**Q7. Is const always better than let?**

Use `const` when the binding will not be reassigned. Use `let` when reassignment is required. The goal is to express intent clearly, not to use `const` blindly.

## **12. Interview output challenge**

**JavaScript declaration quiz**

5/5 answered

**1. What is the output?**

console.log(a);\
var a = 10;

undefined

ReferenceError

10

 **Correct**

var is initialized to undefined during environment setup.

**2. What is the output?**

console.log(a);\
let a = 10;

undefined

ReferenceError

10

 **Correct**

The let binding is still in TDZ.

**3. What is the output?**

var x = 10;\
{\
  let x = 20;\
}\
console.log(x);

20

ReferenceError

10

 **Correct**

The inner block has a separate lexical binding. The outer x remains 10.

**4. What is the output?**

for (var i = 0; i < 2; i++) {}\
console.log(i);

2

1

ReferenceError

 **Incorrect**

The var binding is function-scoped or global, not loop-block-scoped.

**5. What happens here?**

const user = { name: 'Alex' };\
user.name = 'John';\
console.log(user.name);

TypeError

John

Alex

 **Correct**

Object properties can be modified even when the binding is const.

# **4/5 correct**

Retry quiz

## **13. Perfect senior interview answer**

> In JavaScript, `var`, `let`, and `const` differ primarily in scope, initialization, redeclaration, and reassignment.
>
> `var` is function-scoped and initialized to `undefined` during environment setup. It allows redeclaration and reassignment.
>
> `let` and `const` are block-scoped and have Temporal Dead Zones. Their bindings are created during environment setup but remain uninitialized until their declarations execute.
>
> `let` allows reassignment but does not allow redeclaration in the same lexical scope. `const` requires initialization and prevents reassignment of the binding, although objects and arrays declared with `const` can still be mutated.
>
> In modern React applications, I generally prefer `const` by default and use `let` only when reassignment is required. I avoid `var` because its function-scoped behavior can introduce unexpected bugs, especially with closures and loops.

## **14. Quick revision sheet**

**Remember these rules**

Interview essentials

- `var` → Function scope + `undefined` initialization.
- `let` → Block scope + TDZ + reassignment allowed.
- `const` → Block scope + TDZ + reassignment prohibited.
- Function declaration → Initialized during environment setup.
- Arrow function → Follows the variable's declaration rules.
- `let` in loops → Fresh per-iteration bindings.
- `const` object → Properties can still be mutated.
- React convention → Prefer `const`, use `let` when necessary.

**Next recommended topic:** JavaScript scope chain, lexical environment, and execution context. These concepts connect hoisting, closures, TDZ, and variable resolution into one interview topic.
