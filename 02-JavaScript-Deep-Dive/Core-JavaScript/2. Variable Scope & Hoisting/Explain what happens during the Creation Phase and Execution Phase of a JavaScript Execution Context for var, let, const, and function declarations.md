Whenever JavaScript runs a script or invokes a function, the engine creates an **Execution Context** and executes it in two distinct passes: the **Creation Phase** (memory allocation and scope registration) and the **Execution Phase** (line-by-line code evaluation).

Understanding how ECMAScript's **Environment Records** treat `var`, `let`, `const`, and `function` across these two phases explains every hoisting and Temporal Dead Zone (TDZ) behavior in the language.

---

### 1. Summary Table: Creation vs. Execution Phase

| Declaration Type                                                    | Target Environment Record                         | Creation Phase (Before Line 1 Runs)                                                        | Execution Phase (At Declaration Line)                  | Reading Before Declaration Line                                               |
| ------------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------ | ----------------------------------------------------------------------------- |
| **`function fn() {}`**                                              | VariableEnvironment (Function/Global)             | Allocated in memory and **initialized immediately** with the complete function object.     | No-op (already initialized; skipped during execution). | **Succeeds** — can be invoked before its definition.                          |
| **`var x = 1`**                                                     | VariableEnvironment (Function/Global)             | Allocated in memory and **initialized to `undefined**`.                                    | Assigns `1` to `x`.                                    | Returns **`undefined`** (no error).                                           |
| **`let y = 2`**                                                     | LexicalEnvironment (Block-scoped)                 | Allocated in memory, marked **`<uninitialized>`** (enters the **TDZ**).                    | Initializes `y` to `2` (exits TDZ).                    | Throws **`ReferenceError`** (Cannot access before initialization).            |
| **`const z = 3`**                                                   | LexicalEnvironment (Block-scoped)                 | Allocated in memory, marked **`<uninitialized>`** (enters the **TDZ**).                    | Initializes `z` to `3` and marks binding immutable.    | Throws **`ReferenceError`** (Cannot access before initialization).            |
| **Function Expression (`const f = () => {}` / `var f = () => {}`)** | Lexical or Variable (follows `const`/`var` rules) | Follows the variable keyword (`<uninitialized>` for `const`/`let`, `undefined` for `var`). | Evaluates the function object and assigns it to `f`.   | `ReferenceError` (`const`/`let`) or `TypeError: f is not a function` (`var`). |

---

### 2. Phase 1: The Creation Phase (Memory & Scope Setup)

Before executing a single statement in a Global or Function Execution Context, the engine performs three steps:

1. **Creates Environment Records:**

* **`VariableEnvironment`:** Holds function-scoped (`var`) and top-level `function` declarations.
* **`LexicalEnvironment`:** Holds block-scoped (`let`, `const`, `class`) bindings and maintains a reference (`[[OuterEnv]]`) to the parent lexical scope for closure resolution.

1. **Determines `this` Binding:** Binds `this` based on how the function was called (or inherits lexical `this` for arrow functions).
2. **Scans & Registers Declarations (Hoisting):**

* **Function Declarations win precedence over `var`:** If both `function foo() {}` and `var foo = 10` exist in the same scope, the Creation Phase registers `foo` as the function object first, and `var foo` is ignored during creation because `foo` already exists in the `VariableEnvironment`.
* **Duplicate `let`/`const` throws immediately:** If the same identifier is declared twice with `let`/`const` (or collides with a `var` in the same scope), the engine throws a `SyntaxError` during creation before any code runs.

---

### 3. Phase 2: The Execution Phase (Line-by-Line Evaluation)

Once the Environment Records are populated, the engine steps through the code line by line:

```javascript
// --- CREATION PHASE SNAPSHOT (Right before line 1 executes) ---
// VariableEnvironment: { greet: <fn greet>, a: undefined }
// LexicalEnvironment:  { b: <uninitialized>, c: <uninitialized>, sayHi: <uninitialized> }

console.log(greet()); // "Hello"  -> Already initialized in Creation Phase
console.log(a);       // undefined -> Initialized to `undefined` in Creation Phase
// console.log(b);    // ReferenceError -> Still <uninitialized> (in TDZ)

var a = 10;           // Execution: updates `a` from `undefined` -> `10`
let b = 20;           // Execution: transitions `b` from `<uninitialized>` -> `20` (TDZ ends)
const c = 30;         // Execution: transitions `c` from `<uninitialized>` -> `30` (TDZ ends)

function greet() {    // Execution: skipped (already created)
  return 'Hello';
}

const sayHi = () => 'Hi'; // Execution: evaluates arrow fn and binds to `sayHi`

```

---

### 4. Subtle Edge Cases Worth Knowing

#### A. Why `let x;` (Without Initializer) Still Exits the TDZ

When the Execution Phase reaches `let x;` with no `= value`, the engine transitions `x` from **`<uninitialized>`** to **`undefined`**. Reading `x` *before* `let x;` throws a `ReferenceError`, whereas reading `x` *after* `let x;` returns `undefined`.

#### B. `typeof` Is Not Safe Inside the Temporal Dead Zone

Historically, `typeof undeclaredVar` safely returned `'undefined'`. However, because `let`/`const` *are* hoisted into the `LexicalEnvironment` in an `<uninitialized>` state, `typeof` checks the binding, hits the TDZ, and throws a `ReferenceError`:

```javascript
console.log(typeof totallyUndeclared); // "undefined" (not in any Environment Record)
console.log(typeof tdzVar);            // ReferenceError: Cannot access 'tdzVar' before initialization
let tdzVar = 42;

```

#### C. Per-Iteration Lexical Environments in `for` Loops

During the Execution Phase of `for (let i = 0; i < 3; i++)`, JavaScript creates a **brand-new `LexicalEnvironment**` for every loop iteration, copying the previous iteration's `i` binding into the new scope—which is why closures inside `let` loops capture each iteration's distinct value rather than sharing a single `var` binding.

*******************

# **JavaScript Execution Context: Creation Phase vs. Execution Phase**

Your explanation captures the core idea behind **hoisting, lexical bindings, and the Temporal Dead Zone (TDZ)**. The most important distinction is that JavaScript establishes bindings before executing statements, but **not every binding is initialized at the same time**.

One technical clarification: ECMAScript does not define a universal, literal two-pass algorithm called “Creation Phase” and “Execution Phase.” These are teaching terms that describe parts of the specification's environment setup and evaluation process. The exact steps differ between scripts, modules, functions, and other execution contexts.

Let's refine the model and explore the senior-level details.

## **1. Creation phase vs. execution phase**

| Declaration           | Binding setup            | Initialization                                                    | Before declaration executes                  |
| --------------------- | ------------------------ | ----------------------------------------------------------------- | -------------------------------------------- |
| `function fn() {}`    | Function binding created | Initialized with function object during declaration instantiation | Callable                                     |
| `var x`               | Variable binding created | Initialized to `undefined`                                        | Reads as `undefined`                         |
| `let x`               | Lexical binding created  | Remains uninitialized                                             | `ReferenceError`                             |
| `const x`             | Lexical binding created  | Remains uninitialized                                             | `ReferenceError`                             |
| `class X {}`          | Lexical binding created  | Remains uninitialized                                             | `ReferenceError`                             |
| `var fn = () => {}`   | `var` binding created    | Initially `undefined`                                             | Reading succeeds; calling causes `TypeError` |
| `const fn = () => {}` | Lexical binding created  | Remains uninitialized                                             | `ReferenceError`                             |

**Important:** A function expression is not initialized like a function declaration. Its function object is created when the assignment expression executes.

Also, a `const` binding is immutable with respect to reassignment, but the object it references may still be mutable.

## **2. What happens internally?**

A useful conceptual model is:

**1. Execution context is established**

The engine establishes the execution environment for the script, module, or function.

**2. Environment records are prepared**

* Variable bindings
* Lexical bindings
* Outer lexical environment references
* Relevant `this` binding

**3. Declaration instantiation**

* Function declarations are initialized.
* `var` bindings are initialized to `undefined`.
* `let` and `const` bindings remain uninitialized.

**4. Statement evaluation**

* Initializers execute.
* Assignments happen.
* Function expressions are created.
* Lexical bindings are initialized.
* TDZ ends for each binding when it is initialized.

### **Environment Records: an important distinction**

ECMAScript defines several kinds of Environment Records, including:

* **Declarative Environment Record:** Stores bindings for `let`, `const`, and many other declarations.
* **Function Environment Record:** Adds function-specific behavior, including `this`, `super`, and function parameters.
* **Global Environment Record:** Combines declarative and object-backed global bindings.
* **Module Environment Record:** Stores module-level bindings.

`VariableEnvironment` and `LexicalEnvironment` are specification concepts associated with an execution context. They are not necessarily two independent JavaScript objects in a physical memory layout.

In particular, don't assume that every `var` is stored in a separate object from every `let` or `const`. The specification describes observable semantics, not a mandatory engine memory layout.

## **3. Function declarations vs.&#x20;**`var`**: which one wins?**

Consider this example:

```
console.log(foo); // [Function: foo]

var foo = 100;

function foo() {
  return "Hello";
}

console.log(foo); // 100
```

Conceptually, declaration instantiation establishes the `foo` binding with the function object. The `var` declaration does not replace that function during setup.

Then execution proceeds:

1. `console.log(foo)` reads the function object.
2. `var foo = 100` assigns `100` to the existing binding.
3. The function declaration does not replace the value again at its textual location.
4. The final `console.log(foo)` prints `100`.

**Interview takeaway:** Function declarations are initialized during declaration instantiation, while a `var` initializer executes as an assignment when execution reaches that statement.

This example assumes the declarations are in the same applicable scope. Global declarations have additional rules because the global environment record distinguishes object-backed and declarative bindings.

## **4. Duplicate declarations: syntax errors vs. runtime errors**

Your explanation is correct in principle, but the distinction between declaration conflicts and TDZ access matters.

### **Duplicate lexical declarations**

```
let user = "A";

let user = "B"; // SyntaxError
```

This is an early syntax error. The script cannot be evaluated normally.

### `let`**&#x20;and&#x20;**`var`**&#x20;collision in the same scope**

```
let amount = 100;

var amount = 200; // SyntaxError
```

The declarations conflict in the same scope.

### `var`**&#x20;redeclaration**

```
var amount = 100;
var amount = 200;

console.log(amount); // 200
```

Redeclaring a `var` binding in the same applicable scope is generally allowed.

### **Function and&#x20;**`var`**&#x20;with the same name**

```
function calculate() {
  return "function";
}

var calculate;

console.log(calculate()); // "function"
```

The `var` declaration does not erase the function binding.

However, if you assign a value, that assignment can replace it:

```
function calculate() {
  return "function";
}

var calculate = 500;

console.log(calculate); // 500
```

## **5. Understanding the TDZ with a real example**

```
{
  console.log(user); // ReferenceError

  let user = "Sudhir";

  console.log(user); // "Sudhir"
}
```

The `user` binding exists from the beginning of its lexical scope, but it remains uninitialized until execution reaches the declaration.

**TDZ lifecycle**

Uninitialized

Before declaration

`user` exists, but reading it throws `ReferenceError`.

Initialized

At declaration

`let user = "Sudhir"` initializes the binding. The TDZ ends.

### **Why&#x20;**`let x;`**&#x20;becomes&#x20;**`undefined`

```
{
  // console.log(x); // ReferenceError

  let x;

  console.log(x); // undefined
}
```

A `let` declaration without an initializer initializes its binding to `undefined` when the declaration is evaluated.

A `const` declaration, in contrast, requires an initializer:

```
const x; // SyntaxError
```

### **Why&#x20;**`typeof`**&#x20;can throw**

```
console.log(typeof missingVariable); // "undefined"

console.log(typeof user); // ReferenceError

let user = "Sudhir";
```

The first identifier has no binding, so `typeof` returns `"undefined"`.

The second identifier resolves to an existing lexical binding that has not yet been initialized. The TDZ rule still applies.

## **6. Per-iteration lexical environments in&#x20;**`for`**&#x20;loops**

This is one of the most important examples for understanding closures.

### **With&#x20;**`var`

```
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 100);
}

// Output:
// 3
// 3
// 3
```

There is one shared `i` binding for the loop's containing function or global scope. When the callbacks execute, the loop has finished and `i` is `3`.

### **With&#x20;**`let`

```
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 100);
}

// Output:
// 0
// 1
// 2
```

For a `for` loop using a lexical declaration, ECMAScript's per-iteration environment mechanism creates a distinct binding for each iteration.

A useful conceptual sequence:

**Per-iteration bindings**

**Iteration 1**

# **0**

Binding i₀

**Iteration 2**

# **1**

Binding i₁

**Iteration 3**

# **2**

Binding i₂

Each callback closes over its own iteration's binding, rather than one shared loop variable.

More precisely, the loop's lexical binding is initialized for the first iteration, and the loop's per-iteration environment mechanism creates subsequent bindings using the previous iteration's value. This is specified behavior, not merely a browser optimization.

## **7. Important advanced interview concepts**

### **A. Function parameters are initialized before the function body executes**

```
function greet(name) {
  console.log(name);
  var message = "Hello";
}

greet("Sudhir");

// Sudhir
```

Parameters are established as part of function environment setup. The function body then executes.

Be careful with default parameters:

```
function calculate(a = 10, b = a + 5) {
  console.log(a, b);
}

calculate(); // 10 15
```

Default parameter initializers have their own environment behavior and can reference earlier parameters, but not later parameters before initialization.

```
function calculate(a = b, b = 20) {
  return a;
}

calculate(); // ReferenceError
```

### **B.&#x20;**`this`**&#x20;is not always initialized in the same way**

The `this` value depends on the execution context and function type.

```
const user = {
  name: "Sudhir",

  regularFunction() {
    console.log(this.name);
  },

  arrowFunction: () => {
    console.log(this.name);
  }
};

user.regularFunction(); // "Sudhir"
user.arrowFunction();   // Depends on the surrounding lexical this
```

* Regular functions receive `this` according to their call site (subject to strict-mode and other rules).
* Arrow functions do not create their own `this`; they capture it lexically.
* Top-level `this` differs between classic browser scripts, ES modules, and Node.js environments.

### **C. Function expressions are initialized during execution**

```
console.log(typeof sayHello); // "undefined"

var sayHello = function () {
  return "Hello";
};

console.log(sayHello()); // "Hello"
```

Compare with:

```
console.log(sayHello()); // ReferenceError

const sayHello = function () {
  return "Hello";
};
```

And a function declaration:

```
console.log(sayHello()); // "Hello"

function sayHello() {
  return "Hello";
}
```

The key difference is not whether the function is named or anonymous. It is **how the function is declared and when its binding is initialized**.

## **8. Common interview traps**

| Interview question                                          | Correct explanation                                                                                                                        |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Are `let` and `const` hoisted?                              | Yes. Their bindings are created before execution but remain uninitialized until their declarations execute.                                |
| Why does `var` return `undefined` before declaration?       | Its binding is initialized to `undefined` during declaration instantiation.                                                                |
| Does a function expression get hoisted?                     | Its variable binding is established according to `var`, `let`, or `const`; the function object is created when the expression executes.    |
| Does `typeof` always avoid ReferenceError?                  | No. It throws when accessing an uninitialized lexical binding.                                                                             |
| Does `let` without an initializer remain in TDZ?            | No. It is initialized to `undefined` when its declaration executes.                                                                        |
| Does `const` create an immutable object?                    | No. It prevents reassignment of the binding, not mutation of the referenced object.                                                        |
| Does every function call create a new execution context?    | A normal function invocation creates a function execution context. Engine optimizations do not change the language's observable semantics. |
| Does a block create an execution context?                   | Not normally. It can create a new lexical environment without creating a function execution context.                                       |
| Does every loop iteration create a new lexical environment? | Not every loop. Per-iteration environments apply to relevant lexical loop declarations, such as `for (let i = ...)`.                       |

## **9. Enterprise React connection**

These concepts matter when debugging closures, callbacks, and stale values in React.

Consider this example:

```
import { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log(count);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

The interval callback closes over the `count` value from the render in which the effect was created. Because the effect has an empty dependency array, the callback continues to see that original value.

One solution for an interval that needs the latest state is a functional state update:

```
import { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(previousCount => previousCount + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <p>Count: {count}</p>;
}
```

The functional updater receives the latest queued state, avoiding reliance on the stale `count` captured by the interval.

**Senior interview takeaway:** Understanding lexical environments and closures helps explain stale React state, event handlers, timers, asynchronous callbacks, and custom hooks.

## **10. Interview-ready explanation**

If an interviewer asks, *"Explain JavaScript execution context and how hoisting works internally,"* you can answer:

> Whenever JavaScript executes a script or invokes a function, it establishes an execution context. During environment setup, JavaScript creates the necessary bindings before evaluating the statements.
>
> Function declarations are initialized with their function objects during declaration instantiation. `var` declarations are initialized to `undefined`, whereas `let`, `const`, and class declarations remain uninitialized until execution reaches their declaration.
>
> This uninitialized period is called the Temporal Dead Zone. Accessing a lexical binding during this period throws a ReferenceError.
>
> Once setup is complete, JavaScript evaluates statements in order. Variable initializers execute, function expressions are created, and lexical bindings are initialized.
>
> Understanding these rules helps explain hoisting, TDZ, closures, scope chains, and stale state in React applications.

## **11. Test your understanding**

**Senior JavaScript quiz**

5/5 answered

**1. What happens when you access a \`let\` variable before its declaration executes?**

Returns undefined

ReferenceError

TypeError

**Correct**

The binding exists but is uninitialized, so the TDZ causes a ReferenceError.

**2. What is the initial value of a \`var\` binding?**

null

undefined

Uninitialized

**Correct**

A var binding is initialized to undefined during declaration instantiation.

**3. When is a function expression assigned to a \`const\` variable created?**

During declaration instantiation

When execution evaluates the expression

When the function is first called

**Incorrect — When execution evaluates the expression**

The lexical binding exists earlier, but the function object is created when the initializer executes.

**4. Why do callbacks in a \`for (let i...)\` loop capture different values?**

Each callback gets a copied function

A new per-iteration binding is created

setTimeout changes the variable

**Correct**

The loop's per-iteration environment provides a distinct binding for each iteration.

**5. What happens with \`typeof x\` when x is a lexical binding still in its TDZ?**

Returns undefined

Returns object

Throws ReferenceError

**Correct**

typeof does not bypass the TDZ for an existing uninitialized lexical binding.

**Score: 4/5**

Try again

**Recommended next topic:** JavaScript Execution Context internals — Global Execution Context, Function Execution Context, Call Stack, Lexical Environment, Variable Environment, and Scope Chain.
