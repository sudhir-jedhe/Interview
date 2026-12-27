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

*******************************

# **JavaScript&#x20;**`switch`**&#x20;Scope, Hoisting, TDZ, and Duplicate Lexical Declarations**

Your explanation is correct in its central idea: **all&#x20;**`case`**&#x20;and&#x20;**`default`**&#x20;clauses in one&#x20;**`switch`**&#x20;statement share the same lexical scope unless you introduce explicit block braces.**

This is a particularly important JavaScript interview topic because it combines:

* Lexical environments
* Declaration instantiation
* Hoisting
* Temporal Dead Zone (TDZ)
* Duplicate lexical declarations
* Switch fall-through
* Block scope

Let's understand exactly what happens.

## **1. Why multiple&#x20;**`let`**&#x20;or&#x20;**`const`**&#x20;declarations throw a SyntaxError**

Consider:

```
function handleAction(type) {
  switch (type) {
    case "ADD":
      const result = 10 + 20;
      return result;

    case "SUBTRACT":
      const result = 30 - 10; // SyntaxError
      return result;
  }
}
```

You might think these declarations are safe because only one case executes.

However, JavaScript does not create a separate lexical scope for every `case`.

Conceptually, the switch statement looks like this:

```
{
  case "ADD":
    const result = 10 + 20;

  case "SUBTRACT":
    const result = 30 - 10;
}
```

The `case` labels are control-flow destinations, not scope boundaries.

Both declarations attempt to create the same lexical binding, `result`, in the same switch block.

**One switch lexical environment**

Shared Lexical Environment

**case "ADD"**

`const result = 10 + 20`

**case "SUBTRACT"**

`const result = 30 - 10`

**Duplicate binding:&#x20;**`result`

The two declarations conflict even though the cases are mutually exclusive at runtime.

The error is a `SyntaxError`, not a `ReferenceError`, because this is an invalid lexical declaration structure. The program fails before normal execution.

### **What about&#x20;**`var`**?**

```
function handleAction(type) {
  switch (type) {
    case "ADD":
      var result = 10 + 20;
      return result;

    case "SUBTRACT":
      var result = 30 - 10;
      return result;
  }
}
```

This is valid JavaScript.

Why?

* `var` is function-scoped in this example.
* Both declarations refer to the same function-level binding.
* Redeclaring an existing `var` binding is permitted.
* The assignment executes only when the corresponding statement is reached.

But `var` can introduce bugs because the variable is shared across cases.

## **2. How hoisting works inside a switch statement**

Consider:

```
function demoSwitch(step) {
  switch (step) {
    case 1:
      let message = "Hello from case 1";
      console.log(message);
      break;

    case 2:
      console.log(message);
      break;
  }
}

demoSwitch(2);
```

Runtime ReferenceError

Output:

```
ReferenceError: Cannot access 'message' before initialization
```

The important point is that `message` is not completely invisible in `case 2`.

Its lexical binding exists in the switch block's environment, but it has not been initialized.

### **Step-by-step execution**

When `demoSwitch(2)` executes:

**Step 1: Enter the switch statement**

JavaScript establishes the switch block's lexical environment and creates the necessary lexical bindings.

Conceptually:

```
SwitchLexicalEnvironment = {
  message: "<uninitialized>"
};
```

**Step 2: Evaluate the case expressions**

JavaScript evaluates the case expressions and selects `case 2`.

**Step 3: Jump to the selected case**

The statement:

```
let message = "Hello from case 1";
```

is skipped.

**Step 4: Access&#x20;**`message`

```
console.log(message);
```

The identifier resolves to the switch block's lexical binding, but that binding is still uninitialized.

Therefore, JavaScript throws a `ReferenceError`.

## **3. Important distinction: hoisting does not mean initialization**

Consider these three examples:

### **Example A: Reading a variable**

```
switch (1) {
  case 1:
    console.log(message); // ReferenceError

  case 2:
    let message = "Hello";
}
```

The lexical binding exists, but is uninitialized.

### **Example B: Assigning a variable**

```
switch (1) {
  case 1:
    message = "Updated"; // ReferenceError

  case 2:
    let message = "Hello";
}
```

Assignment also requires accessing the binding. An uninitialized lexical binding causes a `ReferenceError`.

### **Example C: Executing the declaration first**

```
switch (1) {
  case 1:
    let message = "Hello";
    console.log(message); // Hello
    break;

  case 2:
    console.log(message);
    break;
}
```

Here the declaration executes before the variable is accessed.

The binding has been initialized, so reading it succeeds.

**Interview takeaway:** A lexical declaration in a switch case is scoped to the switch block, not just to the case in which it appears.

## **4. What happens if one case falls through into another?**

This is a common interview follow-up.

```
function demoSwitch(step) {
  switch (step) {
    case 1:
      let message = "Initialized in case 1";
      console.log("Case 1:", message);

    case 2:
      console.log("Case 2:", message);
      break;
  }
}

demoSwitch(1);
```

Output:

```
Case 1: Initialized in case 1
Case 2: Initialized in case 1
```

Why does this work?

Because execution starts in `case 1`, evaluates the `let` declaration, and initializes `message`. It then falls through into `case 2`, where the same binding is already initialized.

Compare that with:

```
demoSwitch(2);
```

This throws a `ReferenceError`, because execution jumps directly to `case 2` and skips the initialization in `case 1`.

**Key distinction:** Fall-through does not create a new scope or initialize variables automatically. It simply continues executing statements in the same switch block.

## **5. The correct fix: wrap each case in braces**

Use an explicit block for each case:

```
function handleAction(type) {
  switch (type) {
    case "ADD": {
      const result = 10 + 20;
      return result;
    }

    case "SUBTRACT": {
      const result = 30 - 10;
      return result;
    }

    default: {
      return 0;
    }
  }
}

console.log(handleAction("ADD"));      // 30
console.log(handleAction("SUBTRACT")); // 20
```

Each pair of braces creates a separate lexical scope.

**Separate lexical environments**

case ADD

**Block environment A**

`const result = 30`

Independent binding

case SUBTRACT

**Block environment B**

`const result = 20`

Independent binding

Both blocks can independently declare a binding named `result`.

The same approach works with `let`, `const`, classes, and function declarations.

### **TypeScript reducer example**

```
type Action =
  | { type: "INCREMENT"; step: number }
  | { type: "RESET"; initial: number };

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case "INCREMENT": {
      const nextValue = state + action.step;
      return nextValue;
    }

    case "RESET": {
      const nextValue = action.initial;
      return nextValue;
    }

    default: {
      return state;
    }
  }
}
```

This is a clean pattern for React reducers because each case has its own local variables.

## **6. Advanced edge cases interviewers may ask**

### **A. Can&#x20;**`var`**&#x20;and&#x20;**`let`**&#x20;use the same name in different cases?**

No, not when they conflict within the same switch block.

```
switch (action) {
  case "ADD":
    let result = 10;
    break;

  case "SUBTRACT":
    var result = 20; // SyntaxError
    break;
}
```

Although `var` is function-scoped, the switch block has a lexical declaration named `result`. The conflict between the switch block's lexical declarations and its `var` declarations is an early error.

This is an important qualification to the statement that `var` redeclarations are allowed: `var`**&#x20;can be redeclared with&#x20;**`var`**, but it cannot conflict with a lexical declaration of the same name in the relevant scope.**

### **B. Does&#x20;**`class`**&#x20;behave like&#x20;**`let`**&#x20;and&#x20;**`const`**?**

Yes. A class declaration creates a lexical binding and is subject to the TDZ.

```
switch (type) {
  case "FIRST":
    class User {}
    break;

  case "SECOND":
    class User {} // SyntaxError: duplicate lexical declaration
    break;
}
```

Use separate blocks:

```
switch (type) {
  case "FIRST": {
    class User {}
    break;
  }

  case "SECOND": {
    class User {}
    break;
  }
}
```

### **C. What about function declarations inside cases?**

They also need care.

```
"use strict";

switch (type) {
  case "FIRST":
    function process() {
      return "First";
    }
    break;

  case "SECOND":
    function process() {
      return "Second";
    }
    break;
}
```

This is a duplicate lexical declaration and causes a `SyntaxError`.

Wrapping each case in braces gives each function declaration its own block scope.

There are legacy Annex B compatibility rules for certain function declarations in sloppy scripts, so avoid assuming that every unbraced block-level function behaves identically in every script mode. Braced cases are the predictable choice.

### **D. Does the switch discriminant execute before the switch lexical environment is established?**

Yes. Conceptually, the switch evaluates its discriminant first, then establishes the switch block's lexical environment and initializes its lexical declarations as uninitialized bindings before evaluating the selected case logic.

For example:

```
let value = "OUTSIDE";

switch (value) {
  case "OUTSIDE":
    let value = "INSIDE";
    console.log(value);
    break;
}
```

Output:

```
INSIDE
```

The `value` in the discriminant refers to the outer binding. The `value` declared inside the switch belongs to the switch's lexical environment.

However, do not confuse the discriminant with the case statements: case expressions are evaluated as part of switch evaluation after the switch lexical environment has been established.

## **7. ESLint:&#x20;**`no-case-declarations`

ESLint provides the `no-case-declarations` rule to catch declarations directly inside `case` and `default` clauses.

Problematic code:

```
switch (status) {
  case "SUCCESS":
    const message = "Completed";
    break;

  case "ERROR":
    const message = "Failed";
    break;
}
```

Recommended code:

```
switch (status) {
  case "SUCCESS": {
    const message = "Completed";
    break;
  }

  case "ERROR": {
    const message = "Failed";
    break;
  }
}
```

The rule flags lexical declarations directly inside case clauses because they share the switch scope and can cause TDZ surprises. It is a linting recommendation, not a JavaScript syntax requirement: some unbraced declarations are valid when there are no conflicting declarations.

## **8. Senior JavaScript interview questions**

| Question                                                   | Interview-ready answer                                                                                          |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Does every case create its own scope?                      | No. All cases share the switch block's lexical environment.                                                     |
| Why does duplicate `const` cause SyntaxError?              | Both declarations create the same lexical binding in one switch block.                                          |
| Are `let` and `const` hoisted inside switch?               | Their bindings are established before case execution but remain uninitialized until their declarations execute. |
| Can one case access a variable declared in another case?   | Yes, because they share the switch scope, but accessing it before initialization throws a ReferenceError.       |
| What happens during fall-through?                          | Execution continues into the next case using the same lexical environment.                                      |
| Why does `var` allow redeclaration across cases?           | The declarations refer to the same enclosing function or global variable binding.                               |
| Can `var` and `let` share the same identifier in a switch? | Not when their declarations conflict in the relevant switch/function scope.                                     |
| How do you fix duplicate lexical declarations?             | Wrap each case body in its own `{}` block.                                                                      |
| Does `class` have the same duplicate declaration issue?    | Yes. Class declarations create lexical bindings.                                                                |
| Why does ESLint recommend braces?                          | To prevent shared-scope collisions and unexpected TDZ behavior.                                                 |

## **9. Final mental model**

Remember these three rules:

1. **One switch, one shared lexical scope:** `case` and `default` labels do not create their own scopes.
2. **Lexical declarations are established before execution:** `let`, `const`, and `class` bindings can exist in the TDZ even when their case is skipped.
3. **Braces create independent scopes:** Use `{}` around each case body when declaring local variables or functions.

**One-line interview answer:**

> A switch statement has one shared lexical environment for all its case clauses. Therefore, duplicate lexical declarations cause a SyntaxError, and accessing a declaration from another case before its initialization causes a TDZ ReferenceError. Wrapping each case in curly braces creates independent block scopes and avoids these problems.

**Recommended next topic:** JavaScript `try...catch` block scope, catch parameter bindings, TDZ, and variable shadowing.
