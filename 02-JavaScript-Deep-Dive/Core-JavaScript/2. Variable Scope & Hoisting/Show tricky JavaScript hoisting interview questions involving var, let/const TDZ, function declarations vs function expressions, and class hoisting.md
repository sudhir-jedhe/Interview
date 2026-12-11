Show tricky JavaScript hoisting interview questions involving var, let/const TDZ, function declarations vs function expressions, and class hoisting.

Here are five high-signal JavaScript hoisting interview puzzles covering `var` vs. `function` precedence, Temporal Dead Zone (TDZ) self-referencing traps, named function expressions, and `class` hoisting mechanics.

---

### Puzzle 1: Function Declaration vs. `var` Precedence & Reassignment

```javascript
console.log(typeof compute);

var compute = 'initial';

function compute() {
  return 42;
}

console.log(typeof compute);

```

**Output:**

```text
function
string

```

**Why:**

* **Creation Phase:** Both `var compute` and `function compute()` target the same `VariableEnvironment`. Function declarations take precedence over `var` declarations during creation, so `compute` is initialized to `<fn compute>` (and `var compute` is treated as a redundant declaration and ignored).
* **Execution Phase:**

1. Line 1 reads `compute` before any assignment runs → `'function'`.
2. `var compute = 'initial'` executes its **assignment** (`compute = 'initial'`), overwriting the function reference with a string.
3. `function compute() {}` is skipped during execution (already hoisted).
4. The final log outputs `'string'`.

---

### Puzzle 2: TDZ Self-Reference Shadowing (`let` / `const`)

```javascript
const rate = 0.18;

function calculate() {
  const rate = rate + 0.02;
  return rate;
}

calculate();

```

**Output:**

```text
ReferenceError: Cannot access 'rate' before initialization

```

**Why:**

* Even though `const rate = 0.18` exists in the outer module/global scope, declaring `const rate` inside `calculate()` registers a block-scoped `rate` binding in `calculate`'s `LexicalEnvironment` in an **`<uninitialized>`** state (the Temporal Dead Zone).
* When evaluating the right-hand side (`rate + 0.02`), JavaScript resolves `rate` to the **inner** TDZ binding—never falling back to the outer `0.18`—and immediately throws a `ReferenceError`.

---

### Puzzle 3: Function Declaration vs. `var` / `const` Function Expression

```javascript
sayHello();
sayHi();
sayHey();

function sayHello() {
  console.log('Hello');
}

var sayHi = function () {
  console.log('Hi');
};

const sayHey = () => {
  console.log('Hey');
};

```

**Output:**

```text
Hello
TypeError: sayHi is not a function
// (Execution halts before reaching sayHey(); if sayHi() weren't there, sayHey() would throw ReferenceError)

```

**Why:**

* **`sayHello` (Function Declaration):** Both the identifier and the function body are hoisted and initialized during the Creation Phase → logs `'Hello'`.
* **`sayHi` (`var` Function Expression):** Only the variable `sayHi` is hoisted and initialized to `undefined`. Calling `undefined()` throws a **`TypeError`**.
* **`sayHey` (`const` Arrow Function Expression):** Hoisted into the TDZ (`<uninitialized>`). Accessing it before its line throws a **`ReferenceError`**.

---

### Puzzle 4: Named Function Expression (NFE) Inner Scope

```javascript
var factorial = function computeFact(n) {
  console.log(typeof computeFact);
  return n <= 1 ? 1 : n * computeFact(n - 1);
};

console.log(factorial(3));
console.log(typeof computeFact);

```

**Output:**

```text
function
6
undefined

```

**Why:**

* In a **Named Function Expression**, the name `computeFact` is **not** hoisted into the enclosing outer scope—only `var factorial` is.
* Instead, `computeFact` is bound inside a dedicated intermediate lexical scope visible **exclusively inside the function's own body** (useful for safe recursion even if `factorial` is later reassigned to `null`).
* Outside the function, `typeof computeFact` safely evaluates to `'undefined'` (or throws `ReferenceError` if accessed directly without `typeof`).

---

### Puzzle 5: `class` Hoisting & Static / `extends` TDZ Traps

Are JavaScript `class` declarations hoisted? **Yes—into the Temporal Dead Zone**, just like `let` and `const`. Even subtler, `extends` expressions are evaluated **during** class initialization, creating a TDZ trap if a base class is declared below a subclass:

```javascript
// Trap A: Instantiating before class declaration
// const p = new Person(); // ReferenceError: Cannot access 'Person' before initialization

class Person {}

// Trap B: Subclass declared above Base class
class Admin extends User {} // ReferenceError: Cannot access 'User' before initialization
class User {}

```

**Why:**

* Unlike `function User() {}` (which hoists completely and allows `Admin.prototype = Object.create(User.prototype)` above `function User`), `class User {}` remains `<uninitialized>` in the TDZ until execution reaches its line.
* Because `extends User` evaluates `User` synchronously when `class Admin` is reached, placing `Admin` above `User` triggers a TDZ `ReferenceError`.

---

### Quick Summary Cheat Sheet

| Construct                     | Hoisted?                                         | Initial Value in Creation Phase | Error If Accessed Early                                   |
| ----------------------------- | ------------------------------------------------ | ------------------------------- | --------------------------------------------------------- |
| `function foo() {}`           | Yes (identifier + body)                          | Function reference              | None (works)                                              |
| `var x = ...`                 | Yes (identifier only)                            | `undefined`                     | `TypeError` (if invoked as fn)                            |
| `let x` / `const x`           | Yes (identifier only)                            | `<uninitialized>` (TDZ)         | `ReferenceError`                                          |
| `class MyClass {}`            | Yes (identifier only)                            | `<uninitialized>` (TDZ)         | `ReferenceError`                                          |
| `var f = function named() {}` | `f` hoisted (`undefined`); `named` local to body | `f`: `undefined`                | `TypeError` on `f()`; `ReferenceError` on `named` outside |
