The **Temporal Dead Zone (TDZ)** is the period between entering a scope and the point where a variable declared with `let`, `const`, or `class` is initialized.

During this period, the variable **exists in memory** (it has been hoisted), but it is **uninitialized**. Attempting to access, read, or write to a variable while it is in its TDZ throws a `ReferenceError`.

---

### Why Does the TDZ Exist?

1. **Catch Bugs Early:** Accessing variables before initialization is usually a developer logic error. The TDZ fails fast by throwing a `ReferenceError` instead of silently returning `undefined` like `var`.
2. **Support `const`:** A `const` variable must never be reassigned. If `const` were initialized to `undefined` during hoisting, reading it before declaration would yield `undefined`, and its actual assignment would technically be a "reassignment." The TDZ enforces strict single-assignment semantics.

---

### 1. Basic TDZ Example

The TDZ starts when entering the block scope `{}` and ends when execution reaches the variable's declaration line.

```javascript
{
  // ─── TDZ STARTS HERE ─────────────────────────────────┐
  //                                                     │
  // console.log(age); // ❌ ReferenceError              │ TDZ for `age`
  // age = 30;         // ❌ ReferenceError              │
  //                                                     │
  let age = 25; // ◄── INITIALIZATION LINE ──────────────┘
  
  // ─── TDZ ENDS HERE ───────────────────────────────────
  console.log(age); // ✅ Output: 25
}

```

---

### 2. Difference Between `var` vs `let`/`const` in Hoisting

* **`var`:** Hoisted and initialized with `undefined`. Accessible immediately.
* **`let` / `const`:** Hoisted but kept **uninitialized** in the TDZ.

```javascript
console.log(aVar); // ✅ Output: undefined (no TDZ)
var aVar = 10;

console.log(aLet); // ❌ ReferenceError: Cannot access 'aLet' before initialization
let aLet = 20;

```

---

### 3. Edge Cases & Tricky Scenarios

#### Edge Case A: The `typeof` Operator is No Longer 100% Safe

Historically, `typeof` was considered completely safe because checking undeclared variables returned `"undefined"` without throwing errors. With `let` and `const`, **`typeof` throws a `ReferenceError` inside the TDZ**.

```javascript
// Checking a truly undeclared variable:
console.log(typeof nonExistentVar); // ✅ Output: "undefined"

// Checking a declared let variable inside its TDZ:
console.log(typeof tdzVar); // ❌ ReferenceError: Cannot access 'tdzVar' before initialization
let tdzVar = 100;

```

---

#### Edge Case B: Self-Referencing Initializers

Attempting to assign a variable to itself during declaration causes a `ReferenceError` because the right-hand side is evaluated *before* the variable leaves the TDZ.

```javascript
// The right side (a) is evaluated while 'a' is still in the TDZ!
let a = a; // ❌ ReferenceError: Cannot access 'a' before initialization

function sum(a = b, b = 2) {
  return a + b;
}
sum(); // ❌ ReferenceError: Cannot access 'b' before initialization (b is in TDZ when a evaluates)

```

---

#### Edge Case C: Temporal (Time-Based), Not Spatial (Location-Based)

The "T" in TDZ stands for **Temporal** (time). It depends on the **order of execution**, not where the code is physically written in the file.

```javascript
function printMessage() {
  // 'msg' is physically referenced ABOVE its declaration line,
  // BUT this function runs AFTER 'msg' has been initialized!
  console.log(msg); // ✅ Output: "Hello World!"
}

let msg = "Hello World!"; // Initialization line

printMessage(); // Function invoked here (TDZ for 'msg' has already ended)

```

However, if you invoke the function *before* the initialization line:

```javascript
function printMessage() {
  console.log(msg); 
}

printMessage(); // ❌ ReferenceError (invoked while 'msg' is still in TDZ!)

let msg = "Hello World!";

```

---

#### Edge Case D: Block Scopes Shadowing Outer Variables

In nested scopes, declaring a `let` variable inside an inner block creates a new TDZ for that inner variable, shadowing outer variables with the same name.

```javascript
let count = 10;

function run() {
  // Inside 'run', the inner 'count' is hoisted to the top of the function scope.
  // It enters the TDZ and SHADOWS the outer 'count = 10'!
  
  console.log(count); // ❌ ReferenceError (hits inner 'count' TDZ, ignores outer count=10)

  let count = 20;
}

run();

```

---

#### Edge Case E: Class Declarations Have TDZ Too

`class` declarations in ES6 behave like `let` and `const` regarding hoisting—they enter the TDZ until initialized.

Just like `let` and `const`, **`class` declarations are hoisted into memory during compilation, but they are not initialized until the execution reaches the declaration line.**

Attempting to instantiate, reference, or use `typeof` on a class before its declaration throws a `ReferenceError`.

---

**`class` vs `function` Hoisting**

Functions declared with the `function` keyword are hoisted **with their definition**, making them callable anywhere in scope:

```javascript
// ✅ Works: Function declarations are fully hoisted and initialized
const car = new Vehicle();

function Vehicle() {
  this.type = "car";
}

```

Classes, however, are trapped in the TDZ:

```javascript
// ❌ ReferenceError: Cannot access 'Vehicle' before initialization
const car = new Vehicle(); 

class Vehicle {
  constructor() {
    this.type = "car";
  }
}

```

---

**The `typeof` Trap on Classes**

Because a class declaration registers the identifier in scope without initializing it, `typeof` hits the exact same TDZ boundary:

```javascript
// ❌ ReferenceError: Cannot access 'User' before initialization
console.log(typeof User);

class User {}

```

---

**TDZ in Class Inheritance (`extends`)**

The TDZ also appears inside derived class constructors. In a subclass, `this` is uninitialized until `super()` executes:

```javascript
class Parent {}

class Child extends Parent {
  constructor() {
    // TDZ for `this` starts here
    console.log(this.name); // ❌ ReferenceError: Must call super constructor before accessing 'this'
    
    super(); 
    // TDZ for `this` ends here
    
    this.name = "Alex"; // ✅ Works
  }
}

```

---

**Summary**

| Construct       | Hoisted? | Initialized at Hoisting?       | Accessible before line executed? |
| --------------- | -------- | ------------------------------ | -------------------------------- |
| `function`      | ✔️ Yes    | ✔️ Yes (as the function object) | ✔️ **Yes**                        |
| `var`           | ✔️ Yes    | ✔️ Yes (as `undefined`)         | ✔️ **Yes** (`undefined`)          |
| `let` / `const` | ✔️ Yes    | ❌ No (TDZ active)              | ❌ **`ReferenceError`**           |
| `class`         | ✔️ Yes    | ❌ No (TDZ active)              | ❌ **`ReferenceError`**           |

*********************************

# **2.4.2 Temporal Dead Zone (TDZ) – Senior JavaScript / React Interview Preparation**

This topic builds on the previous TDZ notes. The important additional concepts are **self-referencing initializers, default parameter evaluation, class inheritance, **`this`** before **`super()`**, and execution-order edge cases**.

Let's go through them with practical examples and interview questions.

## **1. TDZ fundamentals**

The Temporal Dead Zone is the period between entering a lexical scope and initializing a binding declared with `let`, `const`, or `class`.

```js
{
  // TDZ starts for age

  console.log(age); // ReferenceError

  let age = 25;

  // TDZ ends after initialization
  console.log(age); // 25
}
```

Remember these three stages:

1. Binding creation.
2. Binding initialization.
3. Assignment (for mutable bindings).

A `let` or `const` binding is created during scope setup but remains uninitialized until its declaration is evaluated.

## **2. **`var`** vs **`let`** vs **`const`** vs **`class`

| Declaration          | Hoisted? | Initial value during setup | Access before declaration |
| -------------------- | -------- | -------------------------- | ------------------------- |
| `var`                | Yes      | `undefined`                | Returns `undefined`       |
| `let`                | Yes      | Uninitialized              | ReferenceError            |
| `const`              | Yes      | Uninitialized              | ReferenceError            |
| `class`              | Yes      | Uninitialized              | ReferenceError            |
| Function declaration | Yes      | Function object            | Callable                  |

Example:

```js
console.log(a); // undefined
console.log(b); // ReferenceError

var a = 10;
let b = 20;
```

**Senior interview point:** Hoisting does not mean every declaration receives an initial value. Binding creation and initialization are separate operations.

## **3. Edge case A: **`typeof`** inside TDZ**

Normally, `typeof` can safely check an undeclared identifier.

```js
console.log(typeof unknownVariable);
// "undefined"
```

But:

```js
console.log(typeof userName); // ReferenceError

let userName = "Alex";
```

Why?

* `unknownVariable` has no binding.
* `userName` has a binding, but it is uninitialized.
* Resolving an uninitialized lexical binding throws a `ReferenceError`.

This is a common senior JavaScript interview question.

## **4. Edge case B: Self-referencing initializers**

One of the most important TDZ traps.

```js
let a = a;
```

Output:

```text
ReferenceError: Cannot access 'a' before initialization
```

Execution:

1. JavaScript creates the binding for `a`.
2. The binding remains uninitialized.
3. JavaScript evaluates the right-hand expression `a`.
4. The binding is accessed before initialization.
5. A `ReferenceError` occurs.

Another example:

```js
const count = count + 1;
```

This also throws a `ReferenceError`.

**Important:** The same issue occurs with `let` and `const`; it is not specific to `const`.

## **5. Edge case C: Default parameter TDZ**

```js
function sum(a = b, b = 2) {
  return a + b;
}

sum();
```

Output:

```text
ReferenceError: Cannot access 'b' before initialization
```

Default parameters are evaluated from left to right.

When JavaScript evaluates `a = b`, the parameter `b` has not yet been initialized.

Reverse the dependency:

```js
function sum(a = 2, b = a) {
  return a + b;
}

console.log(sum()); // 4
```

Here, `a` is initialized before JavaScript evaluates the default value of `b`.

### **Another tricky example**

```js
let a = 100;

function example(x = a) {
  let a = 10;
  return x;
}

console.log(example()); // 100
```

Why doesn't this throw?

Default parameter initializers execute in a separate parameter environment before the function body executes. The body-level `let a` does not shadow the outer `a` during parameter initialization.

This distinction is frequently overlooked.

## **6. Edge case D: Temporal, not spatial**

The TDZ depends on execution order, not the physical location of the code.

```js
function printMessage() {
  console.log(message);
}

let message = "Hello World";

printMessage(); // Hello World
```

The function is defined before `message`, but called after initialization.

Now change the execution order:

```js
function printMessage() {
  console.log(message);
}

printMessage(); // ReferenceError

let message = "Hello World";
```

The function accesses `message` while it is still in the TDZ.

**Remember:** Closures capture lexical bindings. They do not necessarily capture the value that existed when the function was created.

## **7. Edge case E: Block shadowing**

```js
let count = 10;

function run() {
  console.log(count);

  let count = 20;
}

run();
```

Output:

```text
ReferenceError: Cannot access 'count' before initialization
```

The inner `count` shadows the outer `count` from the beginning of the function's lexical scope.

JavaScript does not fall back to the outer binding when the inner binding is uninitialized.

## **8. Edge case F: Class declarations and TDZ**

Class declarations have TDZ behavior similar to `let` and `const`.

```js
const car = new Vehicle();

class Vehicle {
  constructor() {
    this.type = "car";
  }
}
```

Output:

```text
ReferenceError: Cannot access 'Vehicle' before initialization
```

Compare with a function declaration:

```js
const car = new Vehicle();

function Vehicle() {
  this.type = "car";
}

console.log(car.type); // car
```

The function declaration is initialized during scope setup, whereas the class binding is not.

### `typeof`** with classes**

```js
console.log(typeof User); // ReferenceError

class User {}
```

The class binding exists but is still uninitialized.

### **Class inheritance and TDZ**

```js
class Parent {}

class Child extends Parent {
  constructor() {
    console.log(this.name); // ReferenceError

    super();

    this.name = "Alex";
  }
}
```

There is an important technical distinction here:

The error is not caused by the `Child` class declaration being in its TDZ. It occurs because a derived class constructor cannot access `this` before calling `super()`.

Correct implementation:

```js
class Parent {}

class Child extends Parent {
  constructor() {
    super();

    this.name = "Alex";

    console.log(this.name); // Alex
  }
}

const child = new Child();
```

The `this` binding in a derived constructor becomes initialized through the successful `super()` call.

## **9. More advanced TDZ traps**

### **A. TDZ inside a conditional block**

```js
let status = "SUCCESS";

if (status === "SUCCESS") {
  console.log(message);

  let message = "Transaction completed";
}
```

Output: `ReferenceError`.

The inner lexical binding exists throughout the block, including before its declaration.

### **B. TDZ inside a switch statement**

```js
const value = 1;

switch (value) {
  case 1:
    console.log(message);
    break;

  case 2:
    let message = "Hello";
    break;
}
```

Output: `ReferenceError`.

All cases share the switch statement's lexical scope.

A common solution is to wrap individual cases in blocks.

```js
const value = 1;

switch (value) {
  case 1: {
    console.log("First case");
    break;
  }

  case 2: {
    let message = "Hello";
    console.log(message);
    break;
  }
}
```

### **C. TDZ with **`for`** loops**

```js
for (let i = 0; i < 3; i++) {
  console.log(i);
}

console.log(i); // ReferenceError
```

The loop variable is scoped to the loop.

However, the loop condition and update expression can access `i` because it is initialized before the first condition evaluation.

## **10. Real-world React scenarios**

### **Scenario A: Accessing a variable before initialization during render**

```js
function AccountSummary() {
  console.log(accountBalance);

  const accountBalance = 50000;

  return <h2>{accountBalance}</h2>;
}
```

This component throws a `ReferenceError` during rendering.

Correct:

```js
function AccountSummary() {
  const accountBalance = 50000;

  console.log(accountBalance);

  return <h2>{accountBalance}</h2>;
}
```

### **Scenario B: TDZ with hooks and callbacks**

```jsx
function UserProfile() {
  const logUser = () => {
    console.log(userId);
  };

  const [userId] = useState(101);

  logUser();

  return <p>User ID: {userId}</p>;
}
```

This works because `logUser` executes after `userId` is initialized.

However:

```jsx
function UserProfile() {
  const logUser = () => {
    console.log(userId);
  };

  logUser();

  const [userId] = useState(101);

  return <p>User ID: {userId}</p>;
}
```

This throws a `ReferenceError`.

### **Scenario C: TDZ and **`useEffect`

```jsx
function UserProfile() {
  useEffect(() => {
    console.log(userId);
  }, []);

  const [userId] = useState(101);

  return <p>User ID: {userId}</p>;
}
```

This works.

Why?

`useEffect` registers an effect callback during rendering. React executes that callback after the component has rendered and committed, by which time `userId` has been initialized.

This is a good example of why execution timing matters more than source-code position alone.

## **11. Senior-level interview questions and answers**

| Interview question                                 | Key answer                                                                |
| -------------------------------------------------- | ------------------------------------------------------------------------- |
| Are `let` and `const` hoisted?                     | Yes, their bindings are created but remain uninitialized.                 |
| Why does `typeof` throw in TDZ?                    | The identifier resolves to an uninitialized lexical binding.              |
| Can a closure reference a variable declared later? | Yes, if it executes after initialization.                                 |
| Does `class` have TDZ?                             | Yes, class declarations are lexical bindings.                             |
| Why does `let a = a` throw?                        | RHS evaluation happens before initialization.                             |
| Why does `sum(a=b,b=2)` throw?                     | Default parameters are evaluated left to right.                           |
| Why does `this` throw before `super()`?            | Derived constructors cannot access their `this` binding before `super()`. |
| Does `var` have TDZ?                               | No, it is initialized to `undefined`.                                     |
| Does TDZ apply to React?                           | It is a JavaScript behavior that can affect component execution.          |
| Is TDZ a physical memory area?                     | No, it is a specification-level binding state and execution interval.     |

## **12. Coding interview challenges**

Try these questions without running the code first.

**TDZ challenge**

5/5 answered

**1. What is the output?**

let x = 10;\
{\
  console.log(typeof x);\
  let x = 20;\
}

number

undefined

ReferenceError

20

Correct

**Answer: ReferenceError**

The inner x shadows the outer x and is in its TDZ.

**2. What happens?**

let a = a || 10;\
console.log(a);

10

undefined

ReferenceError

SyntaxError

Incorrect

**Answer: ReferenceError**

The right-hand expression accesses a before its initialization.

**3. What is the output?**

function test(a = 5, b = a + 5) {\
  return b;\
}\
console.log(test());

5

10

undefined

ReferenceError

Correct

**Answer: 10**

a initializes to 5 first; b then initializes to 10.

**4. What happens?**

class User {}\
const Admin = class extends User {};\
console.log(typeof Admin);

undefined

function

ReferenceError

object

Incorrect

**Answer: function**

The class expression is evaluated and assigned to Admin before typeof accesses it. A class constructor is a function object.

**5. What happens?**

class Parent {}\
class Child extends Parent {\
  constructor() {\
    this.name = 'Alex';\
    super();\
  }\
}\
new Child();

Works normally

ReferenceError

TypeError

SyntaxError

Incorrect

**Answer: ReferenceError**

A derived constructor cannot access this before super() initializes the this binding.

**Your score: 2/5**

Retry

## **13. Interview-ready answer**

If the interviewer asks, "Explain TDZ in JavaScript with edge cases," you can answer:

> The Temporal Dead Zone is the period between entering a lexical scope and initializing a variable declared with `let`, `const`, or `class`.
>
> JavaScript creates these bindings during environment setup but leaves them uninitialized. Accessing them before initialization throws a ReferenceError.
>
> For example, `let a = a` throws because the right-hand side attempts to access the binding while it is still in the TDZ.
>
> Some important edge cases include `typeof` on an uninitialized variable, variable shadowing, closures executing before initialization, default parameter evaluation order, and class declarations.
>
> In React applications, I pay attention to declaration order during rendering and callback execution. Understanding TDZ helps prevent runtime errors caused by accessing variables before initialization.

## **14. Final revision checklist**

* `let`, `const`, and `class` have TDZ.
* `var` does not have TDZ.
* TDZ starts when the relevant lexical scope is entered.
* TDZ ends when the binding is initialized.
* `typeof` does not bypass TDZ.
* Self-referencing initializers throw.
* Default parameters are evaluated left to right.
* Closures depend on execution timing.
* Class declarations are not initialized like function declarations.
* Derived constructors cannot access `this` before `super()`.

**Most important senior-level distinction:** TDZ is about the initialization state of a binding, not simply the position of a variable declaration in the source code.
