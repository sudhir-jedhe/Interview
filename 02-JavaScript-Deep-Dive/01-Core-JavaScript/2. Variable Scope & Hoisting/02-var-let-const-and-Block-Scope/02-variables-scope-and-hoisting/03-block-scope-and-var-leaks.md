# 03 — Block Scope, `var` Leaks, and `switch` Statement Traps

> **One-Line Interview Answer:** `var` ignores block boundaries (`if`, `for`, `{ }`) and leaks to the nearest function or global scope, whereas `let`, `const`, and `class` are strictly block-scoped. Inside a `switch`, **all `case` clauses share one single `LexicalEnvironment`** — so declaring duplicate `let`/`const` without `{ }` braces throws `SyntaxError`, and jumping past an unexecuted `let` throws a TDZ `ReferenceError`.

---

## 1. Core Mental Model

```text
switch (value) {            ◀── ONE shared LexicalEnvironment for ALL cases!
  case 0:
    let msg = "zero";       ──┐  Registered across the entire `switch` block!
    break;                    │
  case 1:                     │
    console.log(msg);       ──┘  ❌ ReferenceError: Cannot access 'msg' before initialization (TDZ!)
    break;                       (NOT "msg is not defined"!)
}
```

## 2. Minimal Code Examples (Progression)

- **Basic (`var` leaks out of `if`/`for`/blocks):**
```js
if (true) {
  var leaked = "I escape!";
  let safe = "I stay inside.";
}
console.log(leaked); // "I escape!"
// console.log(safe); // ReferenceError: safe is not defined
```

- **Trap / Edge Case (duplicate `let` in `switch` & unexecuted TDZ jump):**
```js
// Case A: duplicate `let` in same switch -> parse-time SyntaxError!
// switch (status) {
//   case "ok": let msg = "Done"; break;
//   case "err": let msg = "Fail"; break; // SyntaxError: Identifier 'msg' has already been declared
// }

// Case B: jumping to case 1 hits TDZ for `msg` declared in case 0!
const n = 1;
switch (n) {
  case 0:
    let msg = "Zero";
    break;
  case 1:
    // console.log(msg); // ReferenceError: Cannot access 'msg' before initialization
    break;
}
```

- **Fix / Modern Pattern (wrap each `case` in `{ }` + ESLint `no-case-declarations`):**
```js
switch (n) {
  case 0: {
    const msg = "Zero";
    console.log(msg);
    break;
  }
  case 1: {
    const msg = "One"; // independent block scope ✅
    console.log(msg);
    break;
  }
}
```

## 3. Under the Hood (Senior Depth)

- **Why `03-let-inside-switch-block-scope.md` was corrected:** An older note wrote `ReferenceError: a is not defined` for jumping to `case 1`. Per ECMAScript `CaseBlockEvaluation`, a `let a` inside `case 0` **is** instantiated in the single `switch` block Environment Record before any `case` runs! So `case 1` sees an **uninitialized TDZ binding** and throws **`ReferenceError: Cannot access 'a' before initialization`**.
- **Fall-through nuance:** If `case 0` runs `let a = 10;` with *no* `break`, falling through into `case 1` works because `a` was already initialized during `case 0`!
- **`var` + `let` collision:** `let a = 1; switch (x) { case 0: var a = 2; }` throws **`SyntaxError`** because `var a` hoists past the `switch` block and collides with the outer `let a`.
- **Lint guardrail:** Enable ESLint rule **`no-case-declarations`** (included in `eslint:recommended`) to catch unbraced `let`/`const`/`function`/`class` inside `case` clauses.

## 4. Common Misconceptions & Fact Checks

- **Myth:** Each `case:` in a `switch` creates its own block scope. → **Reality:** Only `{ }` braces create a per-case block scope.
- **Myth:** `case 1` reading `let a` from `case 0` throws `a is not defined`. → **Reality:** It throws **`Cannot access 'a' before initialization` (TDZ)**.

## 5. Quick Revision Table

| Scenario | Result | Exact Error |
| :--- | :--- | :--- |
| `if (true) { var x = 1; } console.log(x);` | Logs `1` | None |
| Duplicate `let msg` across `case`s (no braces) | Fails at parse time | `SyntaxError` |
| Jump to `case 1` reading `let a` from `case 0` | Hits uninitialized binding | `ReferenceError` (TDZ) |
| Fall through `case 0` → `case 1` (no `break`) | Reads initialized `a` | None |
| Wrap each `case` in `{ ... }` | Isolated per-case scope | None ✅ |

## 6. Related Questions

- Drill `switch` & Block-Scope Traps → [06-interview-qa-and-output-traps.md](06-interview-qa-and-output-traps.md)
- Previous ← [02-hoisting-and-tdz.md](02-hoisting-and-tdz.md) · Next → [04-global-environment-and-undeclared.md](04-global-environment-and-undeclared.md)
