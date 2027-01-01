# JavaScript Master Learning Guide — Scope, Execution Model, Closures & Senior React

> **Senior React Developer Edition** · Concepts · Internals · Diagrams · Runnable Examples · Output Traps · Coding Problems · Interview Q&A · Revision Sheet  
> **Back to Module Roadmap:** [README.md](README.md) · **Chapter Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md) · **Core JS Hub:** [../../README.md](../../README.md)

This single continuous master curriculum consolidates **all 10 source notes** in this folder into **5 Parts / 13 Chapters**, removing duplicate explanations while preserving every unique concept, diagram, edge case, ECMAScript/V8 nuance, and Senior React stale-closure scenario. All 10 original files remain untouched below for deep-dive reference.

---

## Curriculum Map

```mermaid
flowchart LR
  P1["Part 1: Scope Fundamentals (Ch 1-2)"] --> P2["Part 2: Variables, Shadowing & TDZ (Ch 3-5)"]
  P2 --> P3["Part 3: Execution Model & V8 (Ch 6-9)"]
  P3 --> P4["Part 4: Closures & Special Cases (Ch 10-11)"]
  P4 --> P5["Part 5: React & Async Scheduling (Ch 12-13)"]
```

## Source Material Merge Map (Zero Content Lost)

| Original Source File                                                                                                     | Merged Into Chapters   |
| :----------------------------------------------------------------------------------------------------------------------- | :--------------------- |
| [01-what-is-scope.md](01-what-is-scope.md)                                                                               | Chapters 1, 2, 10, 12  |
| [02-lexical-scope-and-scope-chain.md](02-lexical-scope-and-scope-chain.md)                                               | Chapters 2, 10, 11, 12 |
| [03-variable-shadowing-basics.md](03-variable-shadowing-basics.md)                                                       | Chapter 4, 12          |
| [04-variable-shadowing-let-const-and-tdz.md](04-variable-shadowing-let-const-and-tdz.md)                                 | Chapters 3, 4, 5       |
| [05-execution-context-and-call-stack.md](05-execution-context-and-call-stack.md)                                         | Chapters 6–9, 11–13    |
| [06-creation-phase-vs-execution-phase.md](06-creation-phase-vs-execution-phase.md)                                       | Chapters 5, 7, 3       |
| [07-execution-context-and-lexical-environments-deep-dive.md](07-execution-context-and-lexical-environments-deep-dive.md) | Chapters 6, 7, 9, 10   |
| [08-global-environment-record-vs-globalThis.md](08-global-environment-record-vs-globalThis.md)                           | Chapter 8              |
| [09-ecmascript-global-identifier-lookup.md](09-ecmascript-global-identifier-lookup.md)                                   | Chapters 2, 8          |
| [10-v8-lexical-vs-variable-environment.md](10-v8-lexical-vs-variable-environment.md)                                     | Chapters 7, 11         |

> _Note:_ `Pasted text(7).txt` referenced in the blueprint is not present on disk in this folder; all overlapping scope fundamentals are covered by `01-what-is-scope.md` and `06`–`10` above.

---

## Standard 4-Level Problem Progression Used Throughout

- **Level 1 — Beginner:** Identify scopes, trace basic lookups, predict simple outputs.
- **Level 2 — Intermediate:** Nested shadowing, hoisting, TDZ, and per-iteration loop bindings.
- **Level 3 — Advanced:** Multiple execution contexts, retained environments, closures, recursion, and ECMAScript/V8 internals.
- **Level 4 — Senior React:** State snapshots, stale closures, async callbacks, functional updates, `useRef`, and event-loop scheduling.

---

# Part 1 — JavaScript Scope Fundamentals

## Chapter 1. Understanding JavaScript Scope

### 1. Concept & Why Scope Exists

**Scope** is the set of compile-time rules that determines **where** an identifier (variable, parameter, function, class) is visible and accessible. Without scope, every variable would collide in one giant global namespace, creating accidental overwrites, security leaks, and impossible garbage collection.

### 2. Internal Working & Scope Types

| Scope Type                 | Created By                                            | Accessible From                                       | Lifecycle                                  |
| :------------------------- | :---------------------------------------------------- | :---------------------------------------------------- | :----------------------------------------- |
| **Global scope**           | Top level of classic `<script>`                       | Everywhere (unless shadowed)                          | App/tab lifetime                           |
| **Script scope**           | Top-level `let`/`const`/`class` in classic `<script>` | Everywhere in page scripts, **not** on `window`       | App/tab lifetime                           |
| **Module scope**           | ES module (`<script type="module">`, `.mjs`, bundler) | Only inside that file unless `export`ed               | Module cache lifetime                      |
| **Function scope**         | Every `function`, arrow fn, method                    | Inside that function (and nested functions)           | Invocation (or longer if closed over)      |
| **Block scope**            | `{ }`, `if`, `for`, `while`, `switch`, `try`/`catch`  | Inside `{ }` for `let`, `const`, `class` (NOT `var`!) | Block execution (or longer if closed over) |
| **Lexical (static) scope** | Author-time nesting of scopes                         | Inner scopes read outer scopes                        | Fixed at **definition time**               |

> **`[Correction]` Scope vs. Execution Context:** Scope is a **static (compile-time)** rule set defining _visibility_. An **Execution Context** is a **dynamic (runtime)** record created each time code runs.

### 3. Visual Explanation

```text
Global Environment Record
 ├── Object Record (`window` / `globalThis`)  ← top-level `var`, function decls (classic script)
 └── Declarative Record (Script scope)        ← top-level `let`, `const`, `class`
      └── Module Scope (ESM file — private by default!)
           └── Function Scope (`var`, `let`, `const`, params)
                └── Block Scope (`let`, `const`, `class` only)
```

### 4. Examples (Basic → Advanced)

```js
// Basic: block vs function scope
if (true) {
  var leaked = "visible outside block";
  let contained = "block only";
  const alsoContained = "block only";
}
console.log(leaked); // "visible outside block"
// console.log(contained); // ReferenceError
```

```js
// Advanced: Script scope vs Global object (browser classic script)
var a = 1;
let b = 2;
console.log(globalThis.a); // 1
console.log(globalThis.b); // undefined
```

### 5. Output Question (Level 1)

```js
{
  var x = 10;
  let y = 20;
}
console.log(x);
console.log(typeof y);
```

> **Answer:**

`10` then `"undefined"` — `var x` escapes the block; `y` is out of scope, and `typeof` on an **undeclared** identifier safely returns `"undefined"` (unlike reading `y` directly, which throws `ReferenceError`).

### 6. Coding Problem (Level 1)

**Problem:** Isolate a helper variable so it cannot pollute `globalThis` in a classic script.

> **Solution:**

```js
// Option 1: ES Module (preferred) — top-level declarations stay module-scoped.
// Option 2: IIFE in classic script:
(() => {
  const secret = "private";
  console.log(secret);
})();
console.log(globalThis.secret); // undefined
```

### 7. Edge Cases, React Application & Interview Q&A

- **React:** Every component function defines a function scope; local constants (`const isDisabled = ...`) are isolated per render and never collide across sibling component instances.
- **Q1:** _What is the difference between Global, Script, and Module scope?_ — Top-level `var` in a classic script attaches to `globalThis`; top-level `let`/`const`/`class` sit in Script scope (global visibility, not on `globalThis`); top-level declarations in ES modules stay completely private to that file until exported.
- **Follow-up:** _Why can't two sibling files share a module-scoped variable without `export`/`import`?_ — Because each module receives its own Module Environment Record linking to Global as its outer environment.

---

## Chapter 2. Lexical Scope and Scope Chain

### 1. Concept

JavaScript uses **lexical (static) scope**: where a variable can be read is determined strictly by **where the function was written (definition site)**, never by **where it was called (call site)**.

### 2. Internal Working: Identifier Lookup Algorithm

When code evaluates an identifier `foo`, the engine walks the **Scope Chain** via each Environment Record's internal `[[OuterEnv]]` reference:

1. Check the current Environment Record (`HasBinding("foo")`).
2. If found → read it (throwing `ReferenceError` if uninitialized in TDZ).
3. If not found → follow `[[OuterEnv]]` outward.
4. Repeat until the Global Environment Record (`Object Record` + `Declarative Record`).
5. Still not found → throw `ReferenceError` on read (or create accidental global in sloppy-mode assignment — prohibited in strict mode / ESM).

### 3. Visual Explanation (One-Way Visibility)

```text
inner() Env  ──[[OuterEnv]]──▶  outer() Env  ──[[OuterEnv]]──▶  Global Env  ──▶  null
  (c)                              (b)                             (a)

inner() sees: c, b, a  ✅
outer() sees: b, a     (CANNOT see c!) ❌
```

### 4. Definition Site vs. Call Site (Basic → Advanced)

```js
const value = "global";

function printValue() {
  console.log(value); // bound lexically to GLOBAL `value`!
}

function wrapper() {
  const value = "wrapper";
  printValue(); // called inside wrapper, STILL prints "global"
}

wrapper(); // "global"
```

> **`[Correction]` Lexical Scope vs. Dynamic Scope vs. Dynamic `this`:** Identifiers (`value`) are **lexically scoped**. Regular functions' **`this`** is **dynamically determined at the call site**. Do not confuse the two! (See Chapter 11 for arrow functions' lexical `this`.)

### 5. Output Question (Level 2)

```js
let count = 100;
function makeReader() {
  let count = 1;
  return () => count;
}
function run(fn) {
  let count = 999;
  console.log(fn());
}
run(makeReader());
```

> **Answer:**

`1` — The arrow function reads `count` from its **definition site** (`makeReader`), ignoring both global (`100`) and `run` (`999`).

### 6. Coding Problem (Level 2)

**Problem:** Implement a safe `resolveScopeLookup(envs, name)` simulator modeling the scope chain lookup algorithm.

> **Solution:**

```js
function resolveScopeLookup(env, name) {
  let current = env;
  while (current !== null) {
    if (Object.hasOwn(current.bindings, name)) {
      const value = current.bindings[name];
      if (value === TDZ)
        throw new ReferenceError(
          `Cannot access '${name}' before initialization`,
        );
      return value;
    }
    current = current.outer;
  }
  throw new ReferenceError(`${name} is not defined`);
}
const TDZ = Symbol("TDZ");
const globalEnv = { bindings: { a: 1 }, outer: null };
const outerEnv = { bindings: { b: 2 }, outer: globalEnv };
const innerEnv = { bindings: { c: 3 }, outer: outerEnv };
console.log(resolveScopeLookup(innerEnv, "a")); // 1
```

### 7. Edge Cases, React Application & Revision

- **React:** Callbacks defined inside a component close over that render's props/state lexically, even when passed down 5 layers deep or invoked by `setTimeout`.
- **Revision:** Definition site wins · Lookup is inner → outer · One-way visibility · Scope chain powers closures.

---

# Part 2 — Variables and Declaration Behavior

## Chapter 3. `var`, `let`, and `const`

### 1. Rules Comparison Table

| Feature                                       |              `var`               |             `let`              |             `const`              |
| :-------------------------------------------- | :------------------------------: | :----------------------------: | :------------------------------: |
| **Scope**                                     |        Function / Global         |          Block `{ }`           |           Block `{ }`            |
| **Hoisted?**                                  | Yes (initialized to `undefined`) |   Yes (uninitialized — TDZ)    |    Yes (uninitialized — TDZ)     |
| **Redeclare in same scope?**                  |            ✅ Allowed            |        ❌ `SyntaxError`        |         ❌ `SyntaxError`         |
| **Reassign?**                                 |            ✅ Allowed            |           ✅ Allowed           |          ❌ `TypeError`          |
| **Top-level classic script on `globalThis`?** |              ✅ Yes              |      ❌ No (Script scope)      |       ❌ No (Script scope)       |
| **Per-iteration `for` binding?**              |     ❌ Single shared binding     | ✅ Fresh binding per iteration | ✅ Fresh per `for..of`/`for..in` |

### 2. Per-Iteration Loop Bindings (Internal Working)

In `for (let i = 0; i < 3; i++)`, the ECMAScript spec creates a **brand-new Lexical Environment for every iteration**, copying the previous iteration's `i` value, running the body, and incrementing the new binding—so each callback captures its own `i` (`0`, `1`, `2`).

```js
const fnsVar = [];
for (var i = 0; i < 3; i++) fnsVar.push(() => i);
console.log(fnsVar.map((fn) => fn())); // [3, 3, 3]

const fnsLet = [];
for (let j = 0; j < 3; j++) fnsLet.push(() => j);
console.log(fnsLet.map((fn) => fn())); // [0, 1, 2]
```

### 3. `const` Binding vs. Mutability

`const` locks the **variable binding** (reference), **not** object/array contents:

```js
const user = { name: "Ada" };
user.name = "Grace"; // ✅ allowed (property mutation)
// user = {};        // ❌ TypeError (reassignment)
```

To lock properties: `Object.freeze()` (shallow) or recursive deep freeze.

### 4. Output Question (Level 2)

```js
switch (1) {
  case 1:
    let x = 10;
    break;
  case 2:
    let x = 20;
    break;
}
```

> **Answer:**

`SyntaxError: Identifier 'x' has already been declared` — The entire `switch` body shares **one single block scope**. Wrap each `case` in `{ ... }` braces to give each branch its own block.

### 5. React Application & Best Practices

- Default to **`const`** (signals intent, prevents accidental reassignment), use **`let`** only when rebinding (loop counters, accumulators), and avoid **`var`** in modern codebases.

---

## Chapter 4. Variable Shadowing

### 1. Concept

**Variable shadowing** occurs when an inner scope declares a variable with the **same name** as one in an outer scope. Inside the inner scope, identifier lookup hits the inner binding first and **hides** (shadows) the outer one without modifying it.

### 2. Legal vs. Illegal Shadowing

|   Outer   |          Inner           |     Allowed?     | Why                                               |
| :-------: | :----------------------: | :--------------: | :------------------------------------------------ |
|  `var a`  |         `let a`          |     ✅ Legal     | `let` stays confined inside its block             |
|  `let a`  |         `let a`          |     ✅ Legal     | Separate block binding                            |
| `const a` |        `const a`         |     ✅ Legal     | Separate block binding                            |
|  `let a`  | `var a` (same fn/block)  | ❌ `SyntaxError` | `var` hoists past the block & collides with `let` |
|  `let a`  | `function f() { var a }` |     ✅ Legal     | Function boundary traps `var`                     |

### 3. Shadowing Types (Basic → Advanced)

```js
const role = "guest";

function render(role) {
  // Parameter shadowing (hides global `role`)
  if (true) {
    const role = "admin"; // Block shadowing (hides parameter `role`)
    console.log("block:", role); // "admin"
  }
  console.log("param:", role); // argument passed to render()
}
render("editor");
console.log("global:", role); // "guest"
```

### 4. Shadowing vs. Redeclaration vs. Overriding vs. Reassignment

- **Shadowing:** New binding in an _inner_ scope hides an outer one (outer unchanged).
- **Redeclaration:** Declaring the same name twice in the _same_ scope (`SyntaxError` for `let`/`const`).
- **Reassignment:** Mutating an existing binding (`count = 2`).
- **Overriding:** Replacing a method/property on a subclass or prototype.

### 5. ESLint Guardrails

Enable `no-shadow` (prevents accidental bugs in callbacks & React hooks) and `no-redeclare`.

### 6. Output Question (Level 2)

```js
function greet(name) {
  let name = "Override";
  return name;
}
console.log(greet("Ada"));
```

> **Answer:**

`SyntaxError: Identifier 'name' has already been declared` — Function parameters live in the function's lexical scope, so redeclaring them with `let`/`const` is illegal (whereas `var name = ...` is legal and reassigns the parameter).

### 7. Real-World React Stale-Shadowing Bug (Level 4)

```js
function UserList({ items, onSelect }) {
  const [selected, setSelected] = useState(null);
  return items.map((item) => (
    // Avoid shadowing `items` or `selected` inside `.map` or async handlers!
    <button key={item.id} onClick={() => onSelect(item)}>
      {item.label}
    </button>
  ));
}
```

---

## Chapter 5. Hoisting and Temporal Dead Zone (TDZ)

### 1. Concept & `[Correction]`

> **`[Correction]`** A common myth says "`let` and `const` are not hoisted." **False!** Per ECMAScript, **all declarations** (`var`, `let`, `const`, `function`, `class`) are registered during Declaration Instantiation (Creation Phase). The difference is **initialization**:
>
> - `function decl` → hoisted **with full body**
> - `var` → hoisted & initialized to **`undefined`**
> - `let` / `const` / `class` → hoisted, **uninitialized (in the TDZ)** until execution reaches the declaration line!

### 2. Visual TDZ Timeline

```text
Enter Block Scope
  │  let x;  (registered in Environment Record as <uninitialized>)
  │  ┌─ TDZ START ───────────────────────────────────────┐
  │  │ console.log(x);  → ReferenceError!                │
  │  │ typeof x;        → ReferenceError! (even typeof!) │
  │  └─ TDZ END ─────────────────────────────────────────┘
  ▼  let x = 10;        → initialized to 10 (now readable)
```

### 3. Hoisting Matrix

| Syntax                          | Readable Before Declaration? | Result                            |
| :------------------------------ | :--------------------------: | :-------------------------------- |
| `function foo() {}`             |            ✅ Yes            | Callable immediately              |
| `var foo = 1`                   |            ✅ Yes            | `undefined`                       |
| `var fn = () => {}`             |     `fn` is `undefined`      | Calling `fn()` throws `TypeError` |
| `let foo = 1` / `const foo = 1` |            ❌ No             | `ReferenceError` (TDZ)            |
| `class Bar {}`                  |            ❌ No             | `ReferenceError` (TDZ)            |

### 4. Subtle TDZ Edge Cases (Level 3)

```js
// Trap A: TDZ with shadowing
let x = 10;
{
  // Inner `let x` shadows outer `x` from line 1 of this block!
  console.log(x); // ReferenceError (NOT 10!)
  let x = 20;
}
```

```js
// Trap B: TDZ in default parameters (evaluated left-to-right!)
function bad(a = b, b = 1) {
  return a + b;
}
// bad(); // ReferenceError: Cannot access 'b' before initialization
```

```js
// Trap C: Function declaration wins over `var`
console.log(typeof test); // "function"
var test = "string";
function test() {}
console.log(typeof test); // "string"
```

### 5. Output Question (Level 2)

```js
const value = 42;
function fn() {
  console.log(typeof value);
  const value = 99;
}
fn();
```

> **Answer:**

`ReferenceError: Cannot access 'value' before initialization` — Because local `const value` shadows the outer `value`, `typeof value` hits the inner TDZ instead of safely returning `"number"` or `"undefined"`.

---

# Part 3 — JavaScript Execution Model

## Chapter 6. Execution Context

### 1. Concept

An **Execution Context (EC)** is the abstract runtime environment created by the JS engine whenever code is evaluated. It tracks the code evaluation state, active function, `this` binding, `LexicalEnvironment`, and `VariableEnvironment`.

### 2. Three Types of Execution Contexts

1. **Global Execution Context (GEC):** Created once when the script/module starts; sits at the bottom of the Call Stack.
2. **Function Execution Context (FEC):** Created fresh on **every** function invocation (including recursive calls).
3. **Eval Execution Context:** Created when code executes inside `eval()`.

### 3. Execution Context vs. Lexical Environment vs. Call Stack

| Concept                 | Role                                                 | Analogy                                |
| :---------------------- | :--------------------------------------------------- | :------------------------------------- |
| **Execution Context**   | Active frame containing code state, `this`, env refs | Active workbench                       |
| **Lexical Environment** | Storage for identifiers + `[[OuterEnv]]` link        | Filing cabinet inside/beyond workbench |
| **Call Stack**          | LIFO stack tracking which EC runs next               | Stack of workbenches                   |

---

## Chapter 7. Creation Phase and Execution Phase

### 1. Two-Phase Execution Model

```text
┌──────────────────────────────────────────────────────────┐
│ Phase 1: Creation / Declaration Instantiation            │
│   • Create Environment Record                            │
│   • Link [[OuterEnv]]                                    │
│   • Bind `this` (and `arguments` for regular functions)  │
│   • Register function declarations (full body)           │
│   • Register `var` → initialized to `undefined`          │
│   • Register `let` / `const` / `class` → <uninitialized> │
├──────────────────────────────────────────────────────────┤
│ Phase 2: Execution Phase                                 │
│   • Evaluate expressions line by line                    │
│   • Initialize `let` / `const` (ends TDZ)                │
│   • Assign `var` values                                  │
│   • Push new FEC onto Call Stack for each call           │
└──────────────────────────────────────────────────────────┘
```

### 2. `LexicalEnvironment` vs. `VariableEnvironment` (ECMAScript & V8)

> **`[Correction]`** They do **not** always point to the same object!

- At function entry, both initially reference the same Function Environment Record.
- When entering a **nested block** (`if`, `for`, `{ }`) with `let`/`const`, **`LexicalEnvironment` temporarily switches** to a new Block Environment Record whose `[[OuterEnv]]` points to the previous one—while **`VariableEnvironment` stays pointing at the Function Environment Record** so `var` declarations always land in function scope!
- On block exit, `LexicalEnvironment` is restored.

### 3. V8 Implementation Reality (Ignition + TurboFan)

- **Compile-time `Scope`:** V8 resolves variable slots statically during parsing (`ContextSlot` for variables captured by closures, stack/register slots for non-captured locals).
- **Runtime `Context`:** Only variables actually captured by inner closures (or needed dynamically like `eval`/`with`) get heap-allocated in a V8 `Context` object — keeping regular function calls blazing fast on the stack!

### 4. Output Question (Level 3)

```js
function demo() {
  var a = 1;
  {
    let a = 2; // legal! (var is in outer func env? No — same fn body!)
  }
}
```

> **Answer:**

Actually `demo()` runs cleanly with NO error (`var a` lives in the outer **Function** `VariableEnvironment`; `let a` lives inside the inner **Block** `LexicalEnvironment`, safely shadowing it!). Reversing them (`let a = 1; { var a = 2; }`) throws `SyntaxError` because `var a` tries to register in the outer `VariableEnvironment` and collides with `let a`.

---

## Chapter 8. Global Execution Environment

### 1. Global Environment Record Architecture (ECMAScript)

The Global Environment Record is a **composite** of two records:

- **Object Environment Record:** Backed by the global object (`window` in browsers, `global` in Node, universally **`globalThis`**). Stores top-level `var` and function declarations in classic scripts.
- **Declarative Environment Record:** Stores top-level `let`, `const`, and `class` declarations — visible globally, **never** attached to `globalThis`.

### 2. Environment Matrix (Browser vs. Node.js)

| Environment                         | Top-level `var x = 1`     | Top-level `let y = 2`        | Top-level `this`        |
| :---------------------------------- | :------------------------ | :--------------------------- | :---------------------- |
| **Browser Classic `<script>`**      | `globalThis.x === 1`      | `globalThis.y === undefined` | `window` (`globalThis`) |
| **Browser ES Module**               | Private to module         | Private to module            | `undefined`             |
| **Node.js CommonJS (`.cjs`/`.js`)** | Private to module wrapper | Private to module wrapper    | `module.exports` (`{}`) |
| **Node.js ES Module (`.mjs`)**      | Private to module         | Private to module            | `undefined`             |

### 3. Global Identifier Lookup Precedence

In a classic script, the **Declarative Record is checked BEFORE the Object Record**. If `window.foo = 1` exists and a script declares `let foo = 2`, bare `foo` resolves to **`2`** (Declarative Record wins), while `globalThis.foo` stays **`1`**.

---

## Chapter 9. Call Stack and Function Execution

### 1. LIFO Execution Principle

```text
one() calls two(), which calls three():

Push GEC  →  [GEC]
Push one  →  [GEC, one]
Push two  →  [GEC, one, two]
Push three→  [GEC, one, two, three]  ← executing now
Pop three →  [GEC, one, two]
Pop two   →  [GEC, one]
Pop one   →  [GEC]
```

### 2. Recursion & Stack Overflow

Every recursive call pushes a new FEC onto the Call Stack (fixed size, typically ~10k frames in V8). Missing a base case triggers **`RangeError: Maximum call stack size exceeded`**.

```js
// Safe recursion with explicit base case
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(5)); // 120
```

### 3. Key Connection to Closures

When `outer()` returns, its **Execution Context is popped off the Call Stack** — yet if an inner function still references `outer`'s variables, `outer`'s **Lexical Environment stays alive on the Heap**!

---

# Part 4 — Advanced Scope Behavior

## Chapter 10. Closures

### 1. Concept

A **closure** is a function bundled together with live references to its surrounding **lexical environment**. It lets an inner function keep reading (and updating) outer variables **even after the outer function has returned**.

### 2. Basic & Practical Patterns (Level 2 → 3)

```js
// Private state counter (encapsulation)
function createCounter(initial = 0) {
  let count = initial;
  return {
    inc: () => ++count,
    dec: () => --count,
    get: () => count,
  };
}
const c1 = createCounter(10);
const c2 = createCounter(0);
console.log(c1.inc(), c1.inc(), c2.inc()); // 11 12 1
```

```js
// Coding Problem (Level 3): Implement `once(fn)` using a closure
function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}
```

### 3. Closures & Memory Management

- Closures keep referenced bindings alive on the heap until the closure itself becomes unreachable.
- **Common leaks:** Unremoved DOM event listeners, forgotten `setInterval` timers, or unbounded closure-backed caches. Always clean up listeners/timers (`removeEventListener`, `clearInterval`, `AbortController`).

### 4. Output Question (Level 3)

```js
function build() {
  const arr = [];
  for (var i = 0; i < 3; i++) {
    arr.push(() => i);
  }
  return arr;
}
console.log(build().map((f) => f()));
```

> **Answer:**

`[3, 3, 3]` — All three closures share the **same** live `var i` binding, which equals `3` when the loop finishes. Fix by replacing `var` with `let` (per-iteration binding) → `[0, 1, 2]`.

---

## Chapter 11. Special Scope Cases

### 1. Direct vs. Indirect `eval()`

- **Direct `eval("x")`:** Executes inside the **caller's lexical scope** (prevents V8 static scope optimization!).
- **Indirect `(0, eval)("x")` or `globalThis.eval("x")`:** Executes in the **Global scope** (cannot read caller locals).
- Avoid `eval` in production (XSS & optimization hazards).

### 2. The `with` Statement (Deprecated / Forbidden in Strict Mode)

`with (obj) { ... }` dynamically pushes an object onto the scope chain, making static identifier lookup impossible (banned in strict mode & ES modules).

### 3. `[[Scopes]]` in DevTools

`[[Scopes]]` is a **Chrome DevTools debugging representation** showing a function's Closure, Script, and Global scopes — **not** a property JavaScript code can read directly at runtime.

### 4. Lexical Scope vs. `this` (Regular vs. Arrow Functions)

```js
const obj = {
  count: 42,
  regular() {
    return this.count; // dynamic `this` → `obj`
  },
  arrow: () => {
    return this?.count; // lexical `this` → enclosing scope (NOT `obj`!)
  },
  delayed() {
    setTimeout(() => console.log("arrow in method:", this.count), 0); // 42 ✅
  },
};
console.log(obj.regular(), obj.arrow()); // 42 undefined
```

---

# Part 5 — React Developer Applications

## Chapter 12. Scope and Closures in React

### 1. Every Render = A Brand-New Function Execution Context

Each time React renders a component function, JS pushes a **new FEC** with fresh local constants (`const doubled = count * 2`) and a **snapshot** of that render's props/state.

### 2. The Classic Stale Closure Bug & 2 Clean Fixes (Level 4)

```js
// ❌ Bug: `setInterval` captures `count = 0` forever!
function BrokenTimer() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setCount(count + 1); // stale closure! always sets 0 + 1 = 1
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return <p>{count}</p>;
}

// ✅ Fix 1: Functional state update (preferred when new state depends on previous)
// setCount((prev) => prev + 1);

// ✅ Fix 2: `useRef` for reading the latest mutable value inside long-lived callbacks
function LatestValueRef({ value }) {
  const latestRef = useRef(value);
  useEffect(() => {
    latestRef.current = value;
  }, [value]);
  // Any async handler reads `latestRef.current` to bypass stale closures!
}
```

### 3. React Debugging Scenarios (Interview Gold)

- **State Snapshot:** Calling `setCount(count + 1)` three times in one click handler still increments by **1** because `count` is a fixed `const` inside that render's snapshot. Use `setCount(c => c + 1)`.
- **Custom Hooks:** Hooks like `useDebounce(fn, delay)` must keep the latest callback via a ref so debounced execution never fires stale form values.
- **Event Handlers:** Each render creates new handler closures pointing to that render's snapshot — cheap and predictable.

---

## Chapter 13. JavaScript Execution and Async React

### 1. Execution Flow & Event Loop Integration

```text
1. Call Stack (sync React render / event handler runs to completion)
2. Microtask Queue drains ALL (`Promise.then`, `queueMicrotask`, `MutationObserver`)
3. Browser renders frame (`useLayoutEffect` → Layout → Paint → `useEffect`)
4. ONE Macrotask runs (`setTimeout`, `setInterval`, I/O)
5. Repeat from step 2!
```

### 2. React 18+ Automatic Batching

State updates inside event handlers, **`Promise.then`**, **`setTimeout`**, and native event listeners are **automatically batched** into a single re-render:

```js
function handleAsyncClick() {
  fetch("/api/save").then(() => {
    setSaving(false); // ┐ batched into ONE render in React 18+!
    setSaved(true); // ┘
  });
}
```

### 3. Output Question (Level 4)

```js
console.log("render");
setTimeout(() => console.log("timeout"), 0);
Promise.resolve().then(() => console.log("microtask"));
console.log("commit");
```

> **Answer:**

`render` → `commit` → `microtask` → `timeout` — Synchronous stack completes first, then all microtasks drain, then the next macrotask runs.

---

# Master Interview Revision Sheet

## 1. One-Line Rules to Never Forget

- **Scope** = static visibility rules; **Execution Context** = dynamic runtime frame.
- **Lexical scope** = definition site; **regular `this`** = call site.
- **`var`** = function scope, `undefined` on hoist, leaks out of blocks, attaches to `globalThis` (classic script).
- **`let`/`const`** = block scope, **hoisted into TDZ**, fresh binding per `for` iteration, live in Declarative/Script scope.
- **`const`** locks the **binding**, not object properties.
- **`LexicalEnvironment`** changes on block entry; **`VariableEnvironment`** stays at function scope.
- **Closures** keep outer Lexical Environments alive on the heap even after the outer FEC pops off the stack.
- **React renders** are fresh FEC snapshots — fix stale closures with **functional updates** (`prev => ...`) or **`useRef`**.

## 2. Rapid-Fire Cross-Questions (Self-Test)

> **Q1. Why does `typeof x` throw `ReferenceError` inside a TDZ, even though it's safe for undeclared variables?:**

Because the engine _knows_ `x` is declared in the current block's Environment Record, and reading an uninitialized lexical binding always throws `ReferenceError`—no exception is made for `typeof`.

> **Q2. Can `outer()` read a variable declared inside `inner()`?:**

No — the scope chain is strictly **one-way** (inner → outer via `[[OuterEnv]]`).

> **Q3. Why is `let x = 1; { var x = 2; }` illegal inside a function, while `var x = 1; { let x = 2; }` is legal?:**

`var` ignores block boundaries and tries to hoist into the same Function/Global scope as the outer `let x`, causing a collision (`SyntaxError`). In the reverse case, `let` stays safely isolated inside its block.

> **Q4. In Node.js CommonJS, does top-level `var secret = 1` attach to `globalThis`?:**

No — Node wraps every CommonJS module in a function `(function(exports, require, module, __filename, __dirname) { ... })`, so `var` stays private to that module.

> **Q5. Why does `setCount(count + 1)` inside `setInterval(..., 1000)` with `[]` deps get stuck at `1`?:**

The interval callback forms a **stale closure** over the initial render's `count` (`0`). Use `setCount(prev => prev + 1)` or store the latest state/callback in a `useRef`.

> **Q6. Where does a closure's outer variable actually live after the outer function returns?:**

In a heap-allocated **Lexical Environment / V8 Context object**, kept alive as long as the closure remains reachable (not on the Call Stack, which has already popped the outer FEC).
