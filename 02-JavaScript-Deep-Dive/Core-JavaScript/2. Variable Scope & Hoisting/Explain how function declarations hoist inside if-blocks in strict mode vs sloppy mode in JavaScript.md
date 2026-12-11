In ECMAScript, **function declarations inside blocks (`if`, `while`, `{ ... }`)** are one of the trickiest corners of hoisting because ES2015 introduced block-scoped function semantics while still having to preserve backward compatibility with legacy pre-ES6 web scripts via **Annex B** of the ECMAScript specification.

The exact behavior depends completely on whether the enclosing code runs in **Strict Mode** (including ES Modules and `class` bodies) or **Sloppy (Non-Strict) Mode**.

---

### 1. Side-by-Side Comparison

| Aspect                                       | Strict Mode (`'use strict'`, ES Modules, Classes)                                                                | Sloppy Mode (Legacy Non-Strict Scripts)                                                                                                                |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Scope of the Function**                    | **Strictly block-scoped** (behaves like `let`).                                                                  | **Dual-scoped (Annex B web compatibility)**: block-scoped inside `{ ... }` *plus* a hoisted `var`-like binding in the enclosing function/global scope. |
| **Outer Scope Before `if` Runs**             | **Does not exist** (`ReferenceError` if accessed outside).                                                       | Exists in outer scope initialized to **`undefined`**.                                                                                                  |
| **Outer Scope If `if` Branch Is Taken**      | **Still does not exist** outside the block.                                                                      | Outer binding is updated to the function object **when execution reaches the `function` line inside the block**.                                       |
| **Outer Scope If `if` Branch Is Skipped**    | **Does not exist**.                                                                                              | Outer binding remains **`undefined`**.                                                                                                                 |
| **Inside the Block Before Declaration Line** | **Hoisted to top of the block** and initialized immediately (callable above its line inside the same `{ ... }`). | **Hoisted to top of the block** and initialized immediately inside `{ ... }`.                                                                          |

---

### 2. Strict Mode Behavior (Clean Block Scoping)

In **Strict Mode**—which automatically applies inside all `.mjs` / ES module files (`import`/`export`), TypeScript modules, and `class` bodies—a function declaration inside an `if` block is **100% confined to that `{ ... }` block**, hoisted to the top of that block's `LexicalEnvironment`:

```javascript
'use strict';

console.log(typeof greet); // "undefined" (not declared in outer scope)
// greet();                // ReferenceError: greet is not defined

if (true) {
  console.log(greet());    // "Hello!" -> Hoisted to the top of THIS `if` block!

  function greet() {
    return 'Hello!';
  }
}

// console.log(greet());   // ReferenceError: greet is not defined (scoped strictly to the block)

```

---

### 3. Sloppy Mode Behavior (Annex B Legacy Compatibility)

Before ES2015, JavaScript had no block scope for functions, so different browsers behaved inconsistently when developers wrote `if (cond) { function foo() {} }`. To avoid breaking old websites, ECMAScript **Annex B.3.3** standardized a hybrid two-binding mechanism for non-strict code:

1. **Creation Phase of Outer Function/Global Scope:** The engine creates a `var`-style binding `foo` in the outer `VariableEnvironment` initialized to **`undefined`** (unless an outer `let`/`const`/`class` with the same name already exists, in which case Annex B disables itself and falls back to strict block scoping).
2. **Creation Phase of Inner Block Scope:** When the `if` block is entered, `foo` is hoisted to the top of the block's `LexicalEnvironment` and initialized with the function object.
3. **Execution Phase at the `function foo()` Line:** When execution actually steps *over* the `function foo()` statement inside the block, the engine copies the inner block's `foo` value out into the outer `VariableEnvironment`'s `foo` binding!

```javascript
// Sloppy mode (no 'use strict', non-module script)
console.log(sayHi);          // undefined (outer binding exists, initialized to undefined)
// sayHi();                  // TypeError: sayHi is not a function

if (true) {
  console.log(sayHi());      // "Hi!" (hoisted inside the block)

  function sayHi() {         // <-- Execution copies inner `sayHi` to outer `sayHi` HERE
    return 'Hi!';
  }

  console.log(sayHi());      // "Hi!"
}

console.log(sayHi());        // "Hi!" (outer binding was populated when the `if` branch ran)

```

#### What Happens When the `if` Condition Is `false` in Sloppy Mode?

Because the copy-out step only happens during the **Execution Phase** when the `function` statement is reached, skipping the `if` branch leaves the outer variable stuck at `undefined`:

```javascript
// Sloppy mode
if (false) {
  function neverRuns() {
    return 42;
  }
}

console.log(neverRuns); // undefined (NOT ReferenceError, and NOT the function!)

```

---

### 4. The Tricky Mutation Trap in Sloppy Mode

Because Annex B maintains **two separate bindings** (one block-scoped, one function-scoped) that only synchronize at the `function` declaration line, reassigning the function name *inside* the block creates subtle divergence:

```javascript
// Sloppy mode
function test() {
  if (true) {
    foo = 123;          // Mutates the INNER block-scoped `foo` before the declaration line
    function foo() {}   // Synchronizes current inner `foo` (123!) out to the OUTER `foo`!
    foo = 456;          // Mutates INNER `foo` again — outer `foo` stays 123!
  }
  console.log(foo);     // Logs: 123
}
test();

```

---

### Best Practice in Modern JS/TS

Never place raw `function` declarations inside `if`/`else` blocks. Instead, assign a **function expression** to a block-scoped `let` or `const`—which behaves identically across strict mode, sloppy mode, bundlers, and TypeScript:

```typescript
let handler: () => string;

if (isAdmin) {
  handler = () => 'Admin dashboard';
} else {
  handler = () => 'User dashboard';
}

```
