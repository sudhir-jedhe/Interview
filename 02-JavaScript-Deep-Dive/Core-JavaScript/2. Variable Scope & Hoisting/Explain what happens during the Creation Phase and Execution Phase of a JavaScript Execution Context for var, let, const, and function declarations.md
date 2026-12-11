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
