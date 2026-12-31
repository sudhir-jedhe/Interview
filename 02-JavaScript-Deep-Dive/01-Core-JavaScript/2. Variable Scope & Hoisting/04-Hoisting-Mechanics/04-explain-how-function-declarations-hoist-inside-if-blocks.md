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

***********************

# **Function Declarations Inside Blocks in JavaScript: Strict Mode vs Sloppy Mode (Annex B)**

Your explanation captures an important and often misunderstood part of JavaScript hoisting. The key concept is that **block-level function declarations are lexical declarations, but legacy sloppy-mode scripts have additional compatibility behavior defined by Annex B.**

Let's break down the execution behavior, scope creation, hoisting, and interview traps.

## **1. The fundamental concept**

Consider:

```js
if (true) {
  function greet() {
    return "Hello";
  }
}

greet();
```

Will `greet()` work outside the `if` block?

**The answer depends on the execution context.**

| Environment                                | Outside block                                                      |
| ------------------------------------------ | ------------------------------------------------------------------ |
| Strict mode                                | `ReferenceError`                                                   |
| ES Module                                  | `ReferenceError`                                                   |
| Class body                                 | Strict mode applies                                                |
| Sloppy browser script with Annex B support | Function becomes available through the outer compatibility binding |

The distinction comes from two mechanisms:

1. Standard ECMAScript block-level function declaration semantics.
2. Annex B.3.3 legacy web compatibility semantics.

## **2. Strict Mode: Block-scoped function declaration**

In strict mode, a function declared inside a block belongs to that block's lexical environment.

```js
"use strict";

console.log(typeof greet); // undefined

if (true) {
  console.log(greet()); // Hello

  function greet() {
    return "Hello";
  }
}

console.log(typeof greet); // undefined
```

Notice something important:

- The function is available before its declaration line inside the block.
- It is not available outside the block.
- Its declaration is initialized during block declaration instantiation.

**Strict mode scope**

**Outer scope**

No `greet` binding

**if block — lexical scope**

greet() available

`function greet() { ... }`

The function declaration belongs exclusively to the block.

### **What happens before the declaration line?**

```js
"use strict";

if (true) {
  console.log(greet()); // Hello

  function greet() {
    return "Hello";
  }
}
```

This works because block-level function declarations are initialized during block declaration instantiation, before the statements in that block execute.

This is different from a function expression assigned to `let` or `const`, which is subject to the Temporal Dead Zone.

```js
"use strict";

if (true) {
  greet(); // ReferenceError

  const greet = function () {
    return "Hello";
  };
}
```

## **3. Sloppy Mode: Annex B compatibility behavior**

In legacy non-strict scripts, Annex B.3.3 specifies additional behavior for certain function declarations inside blocks.

Consider:

```js
// Sloppy mode

console.log(typeof greet); // "undefined"

if (true) {
  console.log(greet()); // Hello

  function greet() {
    return "Hello";
  }
}

console.log(greet()); // Hello
```

Why does this happen?

The specification provides a compatibility mechanism involving two bindings:

- A block-level lexical binding.
- An additional outer `var`-like binding, where Annex B conditions are satisfied.

The outer binding is initially `undefined`.

When execution reaches the block-level function declaration, the compatibility mechanism updates the outer binding with the inner function value.

### **Simplified execution timeline**

1. **Before entering the block**

   Outer compatibility binding exists.

   ```text
   typeof greet; // "undefined"
   ```

2. **Block declaration instantiation**

   The inner function binding is initialized.

   ```text
   greet(); // "Hello"
   ```

3. **Execution reaches the function declaration**

   The outer compatibility binding is updated with the inner binding's current value.
4. **After the block**

   The outer binding now refers to the function.

   ```text
   greet(); // "Hello"
   ```

One important qualification: Annex B is a web-compatibility specification with conditions. It is not a universal rule that every sloppy-mode JavaScript environment must expose every block function as an outer variable.

## **4. What if the condition is false?**

```js
// Sloppy browser script

if (false) {
  function greet() {
    return "Hello";
  }
}

console.log(greet); // undefined (under applicable Annex B behavior)
```

Why?

The outer compatibility binding was created, but the block was never entered and the function declaration's copy-out operation was never reached.

Compare this with strict mode:

```js
"use strict";

if (false) {
  function greet() {
    return "Hello";
  }
}

console.log(greet); // ReferenceError
```

In strict mode, no outer `greet` binding exists.

## **5. The tricky mutation example**

Your mutation example demonstrates an important specification detail.

```js
// Sloppy mode

function test() {
  if (true) {
    foo = 123;

    function foo() {}

    foo = 456;
  }

  console.log(foo);
}

test();
```

Expected output under applicable Annex B semantics: 123

Let's understand the sequence.

| Step                     | Inner block binding  | Outer binding |
| ------------------------ | -------------------- | ------------- |
| Before block             | Not yet instantiated | `undefined`   |
| Enter block              | Function object      | `undefined`   |
| `foo = 123`              | `123`                | `undefined`   |
| Reach `function foo(){}` | `123`                | `123`         |
| `foo = 456`              | `456`                | `123`         |
| Exit block               | No longer accessible | `123`         |

The important point is that the compatibility update occurs at the declaration's execution point. It does not continuously synchronize both bindings.

This example assumes the Annex B compatibility binding is applicable and no conflicting lexical declaration disables it.

## **6. Important distinction: Function declaration vs function expression**

This is a common interview trap.

### **Function declaration**

```js
"use strict";

if (true) {
  greet();

  function greet() {
    return "Hello";
  }
}
```

Output:

```text
Hello
```

### **Function expression using const**

```js
"use strict";

if (true) {
  greet(); // ReferenceError

  const greet = function () {
    return "Hello";
  };
}
```

Why the difference?

| Function declaration                               | Function expression assigned to const         |
| -------------------------------------------------- | --------------------------------------------- |
| Initialized during block declaration instantiation | Initialized when execution reaches assignment |
| Callable before its declaration line               | Cannot be accessed before initialization      |
| Block-scoped                                       | Block-scoped                                  |
| No TDZ for the function binding after block entry  | TDZ before initialization                     |

## **7. What about **`var`**, **`let`**, and **`const`** inside blocks?**

```js
"use strict";

if (true) {
  var a = 10;
  let b = 20;
  const c = 30;

  function test() {
    return "Hello";
  }
}

console.log(a);    // 10
console.log(b);    // ReferenceError
console.log(c);    // ReferenceError
console.log(test); // ReferenceError
```

| Declaration                         | Scope                                             |
| ----------------------------------- | ------------------------------------------------- |
| `var`                               | Enclosing function or global variable environment |
| `let`                               | Block scope                                       |
| `const`                             | Block scope                                       |
| `class`                             | Block scope                                       |
| Function declaration in strict mode | Block scope                                       |
| Function declaration in sloppy mode | Block scope plus possible Annex B outer binding   |

## **8. How does this behave in ES Modules?**

ES Modules always execute in strict mode.

Therefore:

```js
// app.js

if (true) {
  function processData() {
    return "Processed";
  }

  console.log(processData()); // Processed
}

console.log(processData); // ReferenceError
```

Even if the file does not contain:

```text
"use strict";
```

The strict-mode rules still apply.

This also matters in React applications because modern React code is normally processed as modules.

## **9. Best practice: Use function expressions with block-scoped bindings**

Your recommendation is correct. For conditional function selection, use `let` or `const` according to the design.

### **When the function must be selected conditionally**

```js
const isAdmin = true;

let handler;

if (isAdmin) {
  handler = () => "Admin dashboard";
} else {
  handler = () => "User dashboard";
}

console.log(handler()); // Admin dashboard
```

### **When a function only needs to exist inside a block**

```js
const isAdmin = true;

if (isAdmin) {
  const handler = () => "Admin dashboard";

  console.log(handler());
}
```

This avoids Annex B compatibility behavior and makes scope explicit.

## **10. Senior-level interview questions**

| #   | Question                                                                 | Key answer                                                 |
| --- | ------------------------------------------------------------------------ | ---------------------------------------------------------- |
| 1   | Are function declarations inside blocks hoisted?                         | Yes, initialized within the block.                         |
| 2   | Are they block-scoped in strict mode?                                    | Yes.                                                       |
| 3   | What is Annex B.3.3?                                                     | Legacy block-function compatibility semantics.             |
| 4   | Why can a function be accessed outside a block in sloppy mode?           | Annex B may create an outer compatibility binding.         |
| 5   | What happens if the condition is false?                                  | Outer binding remains undefined where Annex B applies.     |
| 6   | Can the inner and outer bindings diverge?                                | Yes.                                                       |
| 7   | Are ES Modules strict by default?                                        | Yes.                                                       |
| 8   | Does a function expression behave like a function declaration?           | No.                                                        |
| 9   | What is block declaration instantiation?                                 | Creation and initialization of block lexical declarations. |
| 10  | Why should we avoid block-level function declarations in legacy scripts? | Cross-environment compatibility and scope ambiguity.       |

## **11. Test your understanding**

**Hoisting and Annex B quiz**

5/5 answered

**1. In strict mode, where is a function declared inside an if block accessible?**

Globally

Inside the block only

Inside the enclosing function only

**Correct**

Strict-mode block functions are block-scoped.

**2. What does Annex B.3.3 provide?**

Arrow function support

Legacy compatibility for block-level functions

Automatic async execution

**Correct**

Annex B provides additional compatibility semantics for certain sloppy-mode scripts.

**3. In applicable sloppy-mode Annex B behavior, what is the outer binding before the if block executes?**

undefined

null

The function object

**Incorrect**

The outer var-like compatibility binding starts as undefined.

**4. When does the Annex B outer binding get updated?**

When the script is parsed

When the block is entered

When execution reaches the function declaration

**Incorrect**

The compatibility assignment happens when execution reaches the declaration.

**5. Are function declarations inside ES module blocks block-scoped?**

No

Yes

Only when use strict is explicitly written

**Incorrect**

ES Modules are automatically strict mode.

**Score: 2/5**

Retry

**Final interview takeaway:**

Function declarations inside blocks are block-scoped under standard ECMAScript semantics. In sloppy-mode scripts, Annex B.3.3 may add an outer compatibility binding for legacy web behavior. ES Modules and strict-mode code do not have this Annex B copy-out behavior. For predictable modern JavaScript, prefer explicitly scoped `let` and `const` function expressions.
