# 04 — Global Environment Record, `globalThis` & Undeclared Variables

> **One-Line Interview Answer:** In a classic browser script, top-level `var` and function declarations live on the **Object Environment Record** (`window` / `globalThis`), while top-level `let`, `const`, and `class` live in the **Declarative Environment Record** (globally visible, never attached to `globalThis`). Assigning to an undeclared name silently creates a global property in sloppy mode, but throws `ReferenceError` in strict mode or ES modules.

---

## 1. Core Mental Model

```text
Global Environment Record (Composite!)
 ├── Declarative Record  ← top-level `let`, `const`, `class` (checked FIRST!)
 └── Object Record       ← backed by `globalThis` (`window` / `global`)
                            stores top-level `var`, function decls (classic script)
```

| Environment | Top-level `var a = 1` | Top-level `let b = 2` | Top-level `this` |
| :--- | :--- | :--- | :--- |
| **Browser classic `<script>`** | `globalThis.a === 1` | `globalThis.b === undefined` | `window` |
| **Browser ES Module** | Private to module | Private to module | `undefined` |
| **Node.js CommonJS** | Private to module wrapper | Private to module wrapper | `module.exports` |
| **Node.js ES Module** | Private to module | Private to module | `undefined` |

## 2. Minimal Code Examples (Progression)

- **Basic (global object vs. declarative record):**
```js
// In classic browser <script>:
var a = 10;
let b = 20;
console.log(globalThis.a); // 10
console.log(globalThis.b); // undefined
```

- **Trap / Edge Case (chained implicit global assignment):**
```js
function leaky() {
  // Right-to-left evaluation: `c = 5` then `b = 5` then `const a = 5`!
  const a = b = c = 5;
  // Sloppy mode: b and c leak onto globalThis!
  // Strict mode / ESM: ReferenceError: c is not defined!
}
```

- **Fix / Modern Pattern (declare every binding + ES modules):**
```js
"use strict";
const a = 5;
const b = 5;
const c = 5;
```

## 3. Under the Hood (Senior Depth)

- **Why TC39 separated the two records:** Putting `let`/`const`/`class` on `window` would risk colliding with browser globals (`window.name`, `window.top`, `window.status`) and break immutable/TDZ semantics (since object properties can be mutated or deleted via `globalThis`).
- **`undeclared` vs. `undefined` vs. `null`:**
  - **Undeclared:** No binding exists in any reachable Environment Record (reading throws `ReferenceError`; `typeof nope === "undefined"`).
  - **`undefined`:** Declared binding with no assigned value yet (`let x;`).
  - **`null`:** Explicit intentional empty value assigned by developer (`let user = null;`).
- **Lookup precedence:** If `globalThis.foo = "window"` and a script declares `let foo = "script"`, bare `foo` returns `"script"` because the Declarative Record is checked first.

## 4. Common Misconceptions & Fact Checks

- **Myth:** Top-level `let x = 1` creates `window.x`. → **Reality:** It lives in Script/Declarative scope (`window.x === undefined`).
- **Myth:** `typeof x` is always safe. → **Reality:** Safe for **undeclared** identifiers (`"undefined"`), throws **`ReferenceError`** inside a **TDZ**!

## 5. Quick Revision Table

| Scenario | Sloppy Mode | Strict Mode / ESM |
| :--- | :--- | :--- |
| `x = 10` (no declaration) | Creates `globalThis.x = 10` | `ReferenceError` |
| `console.log(missing)` | `ReferenceError` | `ReferenceError` |
| `typeof missing` | `"undefined"` | `"undefined"` |
| `typeof tdzVar` (before `let tdzVar`) | `ReferenceError` | `ReferenceError` |
| `const a = b = 1` | `b` leaks globally | `ReferenceError` |

## 6. Related Questions

- Drill Global Env & Undeclared Traps → [06-interview-qa-and-output-traps.md](06-interview-qa-and-output-traps.md)
- Previous ← [03-block-scope-and-var-leaks.md](03-block-scope-and-var-leaks.md) · Next → [05-loops-and-per-iteration-env.md](05-loops-and-per-iteration-env.md)
