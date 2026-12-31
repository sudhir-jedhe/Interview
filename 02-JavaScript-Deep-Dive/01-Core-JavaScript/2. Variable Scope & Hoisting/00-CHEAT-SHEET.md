# JavaScript Scope, `var`/`let`/`const`, TDZ & Hoisting — Interactive Cheat Sheet

> **Back to Tutorial:** [README.md](README.md) · **Start Lesson 1 →** [01-Scope-and-Execution-Context/](01-Scope-and-Execution-Context/README.md)

---

## 1. `var` vs. `let` vs. `const` at a Glance

| Feature | `var` | `let` | `const` |
| :--- | :---: | :---: | :---: |
| **Scope** | Function / Global | Block (`{ }`) | Block (`{ }`) |
| **Hoisted?** | Yes (`undefined`) | Yes *(uninitialized — TDZ)* | Yes *(uninitialized — TDZ)* |
| **Re-declare in same scope?** | ✅ Yes | ❌ `SyntaxError` | ❌ `SyntaxError` |
| **Re-assign?** | ✅ Yes | ✅ Yes | ❌ `TypeError` |
| **Added to `window` / `globalThis` (top-level script)?** | ✅ Yes | ❌ No | ❌ No |
| **Fresh binding per `for` iteration?** | ❌ No (shared!) | ✅ Yes | ✅ Yes *(for `for..of`/`for..in`)* |

---

## 2. JavaScript Scope Hierarchy

```text
Global Scope (Script / Global Environment Record)
 └── Module Scope (ESM file — top-level vars are private!)
      └── Function Scope (`var`, `let`, `const`, parameters)
           └── Block Scope (`if`, `for`, `while`, `{ }` — `let`, `const` only)
```

---

## 3. Two-Pass Execution Context & TDZ Timeline

```text
Enter Scope
  │
  ├── Phase 1: Creation Phase (Memory Setup)
  │     • function decl  → hoisted WITH full body
  │     • var x          → hoisted, initialized to `undefined`
  │     • let y / const z→ hoisted, UNINITIALIZED  ──┐
  │                                                  │  TDZ (Temporal Dead Zone)
  └── Phase 2: Execution Phase (Line-by-Line)        │  Accessing y/z here throws
        • line hits `let y = 10;`  ──────────────────┘  ReferenceError!
```

---

## 4. Valid vs. Illegal Shadowing

| Outer | Inner | Allowed? | Why |
| :---: | :---: | :---: | :--- |
| `var a` | `let a` | ✅ Valid | `let` stays safely inside its block |
| `let a` | `let a` | ✅ Valid | Distinct block binding |
| `let a` | `var a` | ❌ `SyntaxError` | `var` leaks out of the block & collides with `let` |
| `let a` | `function f() { var a }` | ✅ Valid | Function boundary contains `var` |

---

## 5. `const` vs. Immutability (Property Descriptors)

| Method | Add Props | Delete Props | Modify Values | Scope |
| :--- | :---: | :---: | :---: | :--- |
| `const obj = {}` | ✅ | ✅ | ✅ | Binding only (not contents!) |
| `Object.preventExtensions()` | ❌ | ✅ | ✅ | Shallow |
| `Object.seal()` | ❌ | ❌ | ✅ | Shallow |
| `Object.freeze()` | ❌ | ❌ | ❌ | Shallow *(use recursion for deep)* |

---

## 6. Top 5 Output Traps (Try Before Expanding!)

### Trap 1
```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```
<details><summary>Show Answer</summary>

`3 3 3` — `var` creates a single function/global binding shared by all three callbacks. Use `let` to get `0 1 2`.
</details>

### Trap 2
```js
let x = 10;
{
  console.log(x);
  let x = 20;
}
```
<details><summary>Show Answer</summary>

`ReferenceError: Cannot access 'x' before initialization` — the inner `let x` shadows the outer `x` from the start of the block and is in the **TDZ**.
</details>

### Trap 3
```js
console.log(foo);
var foo = 1;
function foo() {}
```
<details><summary>Show Answer</summary>

`[Function: foo]` — function declarations hoist above `var` declarations during Creation Phase.
</details>

### Trap 4
```js
var a = 1;
let b = 2;
console.log(globalThis.a, globalThis.b);
```
<details><summary>Show Answer</summary>

`1 undefined` — top-level `var` lives on the Object Environment Record (`globalThis`), while `let`/`const` live in the Declarative Environment Record.
</details>

### Trap 5
```js
const obj = { count: 1 };
obj.count = 2;
console.log(obj.count);
```
<details><summary>Show Answer</summary>

`2` — `const` locks the variable **binding** (reference), not the object's internal properties. Use `Object.freeze()` to prevent property mutation.
</details>
