In JavaScript, `switch` statements have **one single outer block `{ ... }**` rather than separate implicit blocks for each `case` or `default` label. Because `case` clauses are merely jump targets (labels) within that single `LexicalEnvironment`, declaring the same `let`, `const`, or `class` identifier in two different cases creates a duplicate lexical binding in the same scope—triggering a parse-time **`SyntaxError`** before a single line of code executes.

---

### 1. Why Duplicate `let` / `const` Throws a `SyntaxError`

During the **Creation Phase** of the `switch` block's `LexicalEnvironment`, the JavaScript engine scans the entire `switch (...) { ... }` body for lexical declarations (`LexicallyDeclaredNames`). Because `case 'A':` and `case 'B':` share that exact same environment record:

```javascript
function handleAction(type) {
  switch (type) {
    case 'ADD':
      const result = 1 + 1;
      return result;

    case 'SUBTRACT':
      // SyntaxError: Identifier 'result' has already been declared
      const result = 2 - 1;
      return result;
  }
}

```

Even though `'ADD'` and `'SUBTRACT'` can never both execute in a single pass, `const result` is registered twice in the same `LexicalEnvironment` at parse/creation time.

*(By contrast, `var result` does not throw a `SyntaxError` because `var` hoists to the enclosing function's `VariableEnvironment` and allows re-declaration—though doing so silently shares and overwrites the same variable across cases.)*

---

### 2. How Hoisting & the Temporal Dead Zone (TDZ) Work Inside `switch`

Because all `case` clauses share one `LexicalEnvironment`, any `let` or `const` declared in `case 1` is **in scope across all subsequent `case` and `default` labels**—sitting in the **Temporal Dead Zone (TDZ)** whenever execution jumps past its declaration line:

```javascript
function demoSwitchTDZ(step) {
  switch (step) {
    case 1:
      let message = 'Initialized in case 1';
      console.log(message);
      break;

    case 2:
      // `message` IS in scope here (from case 1's LexicalEnvironment),
      // but because execution jumped straight to `case 2`, `let message` never ran!
      console.log(message); // ReferenceError: Cannot access 'message' before initialization
      break;

    case 3:
      // Even reassigning it fails with TDZ ReferenceError:
      message = 'Overwritten in case 3'; // ReferenceError
      break;
  }
}

demoSwitchTDZ(1); // Logs: "Initialized in case 1"
demoSwitchTDZ(2); // Throws: ReferenceError: Cannot access 'message' before initialization

```

#### What Happens During Creation vs. Execution of `demoSwitchTDZ(2)`

1. **Creation Phase (`switch` block entered):** The engine registers `message` as `<uninitialized>` in the `switch` block's single `LexicalEnvironment`.
2. **Execution Phase:**

* Evaluates `step === 2` and jumps directly to the `case 2:` label, skipping over `let message = ...` in `case 1`.
* Because `let message` was never evaluated, `message` remains `<uninitialized>` in the TDZ.
* Reading or writing `message` in `case 2` or `case 3` immediately throws a `ReferenceError`.

*(Note: Even if `case 1` falls through into `case 2` without a `break`, `message` is initialized in `case 1` and remains accessible in `case 2`—which is further proof that both cases share the exact same lexical scope.)*

---

### 3. The Fix: Wrap `case` Bodies in Block Braces `{ ... }`

Wrapping each `case` body in explicit curly braces `{ ... }` creates a dedicated child `LexicalEnvironment` per case, isolating `let`, `const`, and `function` declarations cleanly:

```typescript
type Action =
  | { type: 'INCREMENT'; step: number }
  | { type: 'RESET'; initial: number };

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case 'INCREMENT': {
      const nextValue = state + action.step;
      return nextValue;
    }

    case 'RESET': {
      // Completely separate block LexicalEnvironment — no collision, no TDZ leak
      const nextValue = action.initial;
      return nextValue;
    }
  }
}

```

*(ESLint enforces this automatically via the built-in **`no-case-declarations`** rule, flagging any unbraced `let`, `const`, `function`, or `class` declaration inside a `case` or `default` clause.)*
