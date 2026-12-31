# 02 — Hoisting and Temporal Dead Zone (TDZ)

> **One-Line Interview Answer:** Hoisting is JavaScript's Declaration Instantiation step that registers declarations in the Environment Record before code runs. Function declarations hoist with their full body, `var` hoists initialized to `undefined`, and `let`/`const`/`class` hoist **uninitialized** — creating the Temporal Dead Zone (TDZ) where any read throws `ReferenceError` until the declaration line executes.

---

## 1. Core Mental Model

```text
Enter Scope
  ├── Phase 1 (Creation / Declaration Instantiation)
  │     • function f() {}  → binding created + initialized to full function
  │     • var a            → binding created + initialized to `undefined`
  │     • let b / const c  → binding created + <uninitialized>  ──┐
  │     • class MyClass    → binding created + <uninitialized>  ──┤  TDZ (ReferenceError on access!)
  └── Phase 2 (Execution — line by line)                          │
        • let b = 10;      ───────────────────────────────────────┘  TDZ ends!
```

## 2. Minimal Code Examples (Progression)

- **Basic (hoisted function declaration vs. `var`):**
```js
console.log(add(2, 3)); // 5 (function declaration fully hoisted)
console.log(x);         // undefined (`var` initialized to `undefined`)
var x = 10;
function add(a, b) { return a + b; }
```

- **Trap / Edge Case (function expression, arrow fn, `class`, and shadowed TDZ):**
```js
// sayHi(); // TypeError: sayHi is not a function (`var` is `undefined`, not a fn yet!)
var sayHi = () => "hi";

// new Box(); // ReferenceError (classes are in the TDZ!)
class Box {}

let val = 1;
{
  // console.log(val); // ReferenceError! Inner `let val` shadows outer `val` from block start
  let val = 2;
}
```

- **Fix / Modern Pattern:**
```js
// Declare `const` / `let` / arrow functions / classes BEFORE first use!
const sayHiFixed = () => "hi";
console.log(sayHiFixed()); // "hi"
```

## 3. Under the Hood (Senior Depth)

- **Observable behavior vs. engine:** Teaching diagrams say code "moves to the top," but engines never rewrite source lines — they perform **binding instantiation** in the Environment Record before evaluating statements in that scope.
- **Function declaration vs. `var` collision:** Function declarations are instantiated before `var` assignment runs, so before assignment `foo` points to the function; after `var foo = 1`, `foo` becomes `1`.
- **`typeof` inside TDZ:** Unlike undeclared variables (`typeof nope === "undefined"`), `typeof x` **throws `ReferenceError`** when `x` is inside its TDZ!

## 4. Common Misconceptions & Fact Checks

- **Myth:** "`let` and `const` are not hoisted." → **Reality:** They *are* hoisted — proven by TDZ shadowing blocking access to an outer variable of the same name!
- **Myth:** "`TDZ` is a physical location/time in milliseconds." → **Reality:** It is a **temporal (execution-order)** gap between entering the scope and executing the declaration statement.
- **Myth:** "`function foo()` and `var foo = () => {}` hoist the same way." → **Reality:** The declaration is immediately callable; the expression throws `TypeError` before its assignment line.

## 5. Quick Revision Table

| Declaration | Value Before Line Executes | Calling Before Line |
| :--- | :--- | :--- |
| `function fn() {}` | Full function | Works ✅ |
| `var fn = () => {}` | `undefined` | `TypeError` |
| `let x = 1` / `const x = 1` | `<uninitialized>` (TDZ) | `ReferenceError` |
| `class C {}` | `<uninitialized>` (TDZ) | `ReferenceError` |
| `typeof x` in TDZ | Throws! | `ReferenceError` |

## 6. Related Questions

- Drill Hoisting & TDZ Output Traps → [06-interview-qa-and-output-traps.md](06-interview-qa-and-output-traps.md)
- Previous ← [01-var-let-const-fundamentals.md](01-var-let-const-fundamentals.md) · Next → [03-block-scope-and-var-leaks.md](03-block-scope-and-var-leaks.md)
