In JavaScript, a **labeled statement** (`label: statement`) attaches an identifier to any statement—most commonly a loop (`for`, `while`) or a standalone **block statement** (`{ ... }`).

While `continue label` only works on loops, **`break label` works on any labeled statement—including plain `{ ... }` blocks**—giving you structured, single-level or multi-level early exit without wrapping code in an IIFE or helper function.

---

### 1. Labeled Loops vs. Labeled Block Statements

#### A. Breaking Out of Nested Loops (`break outer`)

Normally, `break` only exits the innermost loop or `switch`. Labeling the outer loop lets `break outer` jump directly past the entire outer loop:

```typescript
const matrix = [
  [1, 2, 3],
  [4, 99, 6],
  [7, 8, 9],
];

let foundCoords: [number, number] | null = null;

searchMatrix: for (let row = 0; row < matrix.length; row++) {
  for (let col = 0; col < matrix[row].length; col++) {
    if (matrix[row][col] === 99) {
      foundCoords = [row, col];
      break searchMatrix; // Exits BOTH loops immediately
    }
  }
}

console.log(foundCoords); // [1, 1]

```

#### B. Labeled Standalone Blocks (`validateUser: { ... }`)

You can label any plain `{ ... }` block and exit it early with `break label`:

```typescript
function processPayload(payload: { userId?: string; items?: string[] }) {
  let status = 'pending';

  validation: {
    if (!payload.userId) {
      status = 'missing_user';
      break validation; // Jumps immediately to the line after `validation: { ... }`
    }

    if (!payload.items || payload.items.length === 0) {
      status = 'empty_cart';
      break validation;
    }

    status = 'valid';
  }

  // Execution resumes right here after `break validation`
  return { status };
}

```

---

### 2. How `break` Interacts with a Block's `LexicalEnvironment`

When execution enters a labeled block (`myBlock: { ... }`), JavaScript pushes a new block **`LexicalEnvironment`** onto the Execution Context's lexical environment stack for all `let`, `const`, and `class` declarations inside `{ ... }`.

When `break myBlock` executes, the engine performs an **abrupt completion (`Completion { [[Type]]: break, [[Target]]: 'myBlock' }`)** and unwinds the active `LexicalEnvironment` cleanly:

1. **Tears Down Block Bindings:** The `LexicalEnvironment` for `myBlock` (and any inner nested blocks or `for` iteration scopes between the `break` statement and `myBlock`) is popped and restored to `myBlock`'s parent `[[OuterEnv]]`.
2. **Garbage Collection vs. Closure Retention:**

* Any `let` / `const` variable inside `myBlock` that was **not** captured by an escaping closure becomes unreachable immediately and is eligible for garbage collection.
* If a function created *before* the `break` line closed over a `let` / `const` inside `myBlock`, that variable's heap **Context** slot remains alive for that closure, while `myBlock` itself still exits cleanly.

1. **TDZ & Hoisting Still Apply Normally:**

* Labels sit *outside* the `{ ... }` braces—they are stored in a separate **label set** on the statement, not in the `LexicalEnvironment` (so a label name can never collide with a `var`, `let`, or `const` variable of the same name).
* Inside `myBlock: { ... }`, `let` and `const` still hoist to the top of the block in the TDZ. If `break myBlock` jumps over a `const x = 1` line, `x` simply never initializes and its scope is discarded as the block exits.

```javascript
let capturedFn;

blockScope: {
  const secret = 'alpha';
  capturedFn = () => secret; // Captures `secret` in a heap Context before break

  break blockScope;          // Unwinds `blockScope`'s LexicalEnvironment

  const unreachable = 'beta'; // Never initialized; scope discarded
}

// `secret` and `unreachable` are out of scope here (ReferenceError if accessed directly)
console.log(capturedFn()); // "alpha" (preserved via closure Context)

```

---

### 3. Important Rules & Edge Cases

* **No Jumping *Into* Blocks (`goto` Is Impossible):** `break label` can **only** jump to the *end* of an enclosing statement that wraps the `break`. Jumping forward into a sibling block or backward to an earlier label throws a parse-time **`SyntaxError: Undefined label`**.
* **Labels Cannot Cross Function Boundaries:** A `break outerLabel` inside a nested function or arrow callback cannot break out of a loop/block in an outer function (`SyntaxError: Undefined label`), because each function call creates a fresh Execution Context with its own label environment.
* **`try ... finally` Still Runs Before Unwinding:** If `break myBlock` executes inside a `try` block wrapped by a `finally` block (inside `myBlock`), JavaScript runs the `finally` block **first** before completing the jump out of `myBlock` (and a `return` or `throw` inside `finally` can even override the `break`).
* **Svelte / Arrow Function Trap:** In regular JS/TS, `label: () => {}` is a labeled expression statement (not a function returning an object!), and `const obj = { label: { a: 1 } }` is an object literal—whereas bare `label: { a: 1 }` is a labeled block containing a labeled statement `a: 1` (not an object literal!).
