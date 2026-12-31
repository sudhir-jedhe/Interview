# 06 — Interview Q&A, Output Traps & Senior React Scenarios

> **Active Recall Drill Sheet** — Answer out loud or predict the **exact output + error type** (`SyntaxError` vs. `ReferenceError` vs. `TypeError`) *before* expanding `<details>`!  
> **Back to Module Roadmap:** [README.md](README.md) · **Review Concepts:** [01](01-var-let-const-fundamentals.md) · [02](02-hoisting-and-tdz.md) · [03](03-block-scope-and-var-leaks.md) · [04](04-global-environment-and-undeclared.md) · [05](05-loops-and-per-iteration-env.md)

---

## Tier A — Conceptual Interview Q&A (30-Second Spoken Answers)

### Q1. Are `let` and `const` hoisted in JavaScript?
<details><summary>Show Answer</summary>

**Yes.** All declarations (`var`, `let`, `const`, `function`, `class`) are registered during Declaration Instantiation (Creation Phase). The difference is initialization: `var` is initialized to `undefined`, whereas `let`/`const`/`class` remain **uninitialized in the TDZ** until the declaration line executes.
</details>

### Q2. Why don't top-level `let` and `const` become properties of `window` / `globalThis`?
<details><summary>Show Answer</summary>

The Global Environment Record splits storage into an **Object Record** (`globalThis`, for classic script `var`/function declarations) and a **Declarative Record** (for `let`/`const`/`class`). TC39 did this to avoid colliding with built-in browser globals and to preserve lexical/TDZ rules.
</details>

### Q3. What is the difference between `undeclared`, `undefined`, and `null`?
<details><summary>Show Answer</summary>

`undeclared` has no binding in any reachable scope (reading throws `ReferenceError`); `undefined` is a declared variable with no assigned value yet; `null` is an intentional empty value assigned by the programmer.
</details>

### Q4. Why does `for (let i = 0; i < 3; i++)` work with `setTimeout`, while `for (var i = 0; i < 3; i++)` logs `3, 3, 3`?
<details><summary>Show Answer</summary>

`let` triggers `CreatePerIterationEnvironment`, creating a **fresh lexical binding per iteration** (captured independently by each callback). `var` creates a single shared function/global binding that equals `3` when the timers run.
</details>

---

## Tier B — Predict-the-Output Traps (All Raw Quiz Noise Cleaned!)

### Trap 1 — Shadowed TDZ + `typeof`
```js
let x = 10;
{
  console.log(typeof x);
  let x = 20;
}
```
<details><summary>Show Output & Why</summary>

**`ReferenceError: Cannot access 'x' before initialization`** — The inner `let x` shadows the outer `x` from the very start of the block. Even `typeof` throws inside a TDZ!
</details>

### Trap 2 — Function Declaration vs. `var`
```js
console.log(typeof foo);
var foo = 42;
function foo() {}
console.log(typeof foo);
```
<details><summary>Show Output & Why</summary>

`"function"` then `"number"` — Function declarations hoist with their body above `var`; assignment `foo = 42` overwrites `foo` during execution.
</details>

### Trap 3 — Unbraced `switch` TDZ Jump (Corrected from Old Note `03`!)
```js
const x = 1;
switch (x) {
  case 0:
    let a = 10;
    break;
  case 1:
    console.log(a);
    break;
}
```
<details><summary>Show Output & Why</summary>

**`ReferenceError: Cannot access 'a' before initialization`** (TDZ) — All `case`s share **one** `LexicalEnvironment`. Note: it is **NOT** `a is not defined`. Fix by wrapping each `case` in `{ ... }`.
</details>

### Trap 4 — Duplicate `let` in `switch`
```js
switch (0) {
  case 0:
    let msg = "zero";
    break;
  case 1:
    let msg = "one";
    break;
}
```
<details><summary>Show Output & Why</summary>

**`SyntaxError: Identifier 'msg' has already been declared`** — Parse-time error before a single line runs. Wrap each `case` in `{ ... }`.
</details>

### Trap 5 — `const` Object Mutation
```js
const user = { name: "Ada", scores: [1] };
user.name = "Grace";
user.scores.push(2);
console.log(user.name, user.scores.length);
```
<details><summary>Show Output & Why</summary>

`"Grace" 2` — `const` locks the binding reference, not the object's internal properties. Use `Object.freeze()` (or recursive `deepFreeze`) to lock properties.
</details>

### Trap 6 — Chained Implicit Global Assignment
```js
"use strict";
function f() {
  const a = b = 10;
  return a + b;
}
f();
```
<details><summary>Show Output & Why</summary>

**`ReferenceError: b is not defined`** — Right-to-left evaluation tries to assign `b = 10` without declaring `b`. In sloppy mode, `b` silently leaks to `globalThis`.
</details>

### Trap 7 — Live Binding vs. Snapshot in `for (let ...)`
```js
const getters = [];
const setters = [];
for (let i = 0; i < 3; i++) {
  getters.push(() => i);
  setters.push((v) => { i = v; });
}
setters[0](42);
console.log(getters.map((g) => g()));
```
<details><summary>Show Output & Why</summary>

`[42, 1, 2]` — Closures capture **live per-iteration bindings**, not frozen value snapshots.
</details>

### Trap 8 — `const` Inside Standard `for` vs. `for...of`
```js
for (const i = 0; i < 2; i++) {
  console.log(i);
}
```
<details><summary>Show Output & Why</summary>

Logs `0`, then throws **`TypeError: Assignment to constant variable.`** when `i++` tries to reassign `const i`. Use `let` in classic `for`, or `const` in `for...of` / `for...in`.
</details>

---

## Tier C — Real-World Senior React Scenarios

### Scenario 1 — Mutating `const` State Breaks Re-renders
```tsx
const [roles, setRoles] = useState(["viewer"]);
function addAdmin() {
  roles.push("admin"); // ❌ same array reference — React bails out!
  setRoles(roles);
}
// ✅ Fix: setRoles((prev) => [...prev, "admin"]);
```

### Scenario 2 — Event Handlers Generated in a Loop
Using `let` / `for...of` (or `.map((item) => ...)`) ensures every button's `onClick` handler closes over **that row's** `item` rather than the final loop index.

### Scenario 3 — Block-Scoped API Permission Check (Avoid `var` Leak)
```ts
function canAccess(userRole: string) {
  if (userRole === "admin") {
    const permissions = ["read", "write", "delete"]; // strictly block-scoped!
    return permissions;
  }
  // `permissions` cannot accidentally leak here as `undefined` (unlike `var`)!
  return ["read"];
}
```
