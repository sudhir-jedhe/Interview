***How does variable shadowing work in JavaScript with let, const, and nested blocks?.md***

**Variable Shadowing** occurs when a variable declared within an inner scope (such as a block or function) shares the exact same name as a variable declared in an outer scope.

The inner variable **"shadows" (hides)** the outer variable within that block. While executing inside the inner block, the JavaScript engine resolves the identifier to the local variable, leaving the outer variable untouched.

---

### Basic Mechanism with `let` and `const`

Because `let` and `const` are **block-scoped**, each pair of curly braces `{ ... }` creates a distinct lexical environment:

```javascript
const name = "Global Scope";

{
  // Inner block scope shadows the outer `name`
  const name = "Inner Block Scope";
  console.log("Inside block:", name); // "Inside block: Inner Block Scope"
}

console.log("Outside block:", name); // "Outside block: Global Scope"

```

---

### Nested Multi-Level Shadowing

When scopes are nested multiple layers deep, identifier lookup traverses the scope chain from inside out, stopping at the first match it finds:

```javascript
let count = 10; // Outer / Global

if (true) {
  let count = 20; // Shadows global `count`
  console.log("Level 1:", count); // 20

  if (true) {
    let count = 30; // Shadows Level 1 `count`
    console.log("Level 2:", count); // 30
  }

  console.log("Back to Level 1:", count); // 20
}

console.log("Back to Global:", count); // 10

```

---

### Function Parameter Shadowing

Function arguments create their own scope between the outer scope and the function body:

```javascript
const user = "Alice";

function greet(user) {
  // The parameter `user` shadows the outer `user`
  console.log("Hello,", user);
}

greet("Bob"); // "Hello, Bob"
console.log("Current user:", user); // "Current user: Alice"

```

---

### Shadowing vs. Illegal Shadowing

#### 1. Legal Shadowing (Valid)

You can shadow a `var` with a `let`/`const` inside a nested block because the inner block creates a boundary that prevents collision:

```javascript
var status = "active";

if (true) {
  let status = "pending"; // ✅ Legal: Scoped strictly to this block
  console.log(status);   // "pending"
}

console.log(status);     // "active"

```

#### 2. Illegal Shadowing (SyntaxError)

You **cannot** shadow a `let` or `const` using a `var` within the same or nested block if the `var` hoists past the boundary into the same function/global scope:

```javascript
let score = 100;

if (true) {
  // ❌ SyntaxError: Identifier 'score' has already been declared
  var score = 50; 
}

```

* **Why it fails:** `var` ignores the `if` block boundary and attempts to hoist to the enclosing function/global scope where `let score` is already bound in the same lexical environment.

---

### Shadowing and the Temporal Dead Zone (TDZ)

When an inner variable shadows an outer one, the engine binds the identifier to the inner scope immediately during the parsing phase. If you try to access the variable inside the inner block *before* its declaration line, it hits the **TDZ**—it will **not** fall back to the outer variable:

```javascript
const value = "Outer Value";

{
  // ❌ ReferenceError: Cannot access 'value' before initialization
  console.log(value); 

  const value = "Inner Value"; // Declaration hoists locally to top of this block
}

```

---

### Summary Rules

| Feature                      | Behavior                                                                                                    |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Scope Resolution**         | Engine resolves the closest variable in the lexical scope chain.                                            |
| **Outer State Modification** | Outer variables remain unchanged by assignments to the shadowed inner variable.                             |
| **Re-declaration Boundary**  | `let`/`const` can shadow any outer variable across `{ ... }` blocks.                                        |
| **`var` Crossing `let**`     | `var` inside a block cannot shadow a parent `let`/`const` (Throws `SyntaxError`).                           |
| **TDZ Enforcement**          | Inner declaration hoists to the top of its block, shadowing the outer variable throughout the entire block. |

*******************

# **Variable Shadowing in JavaScript with&#x20;**`let`**,&#x20;**`const`**, and Nested Blocks**

Your explanation is correct in its core concept. Let's expand it with the JavaScript execution model, lexical environments, scope resolution, TDZ, illegal shadowing, and practical React examples.

## **1. What is variable shadowing?**

Variable shadowing occurs when an identifier declared in an inner scope has the same name as an identifier in an outer scope.

JavaScript resolves the identifier using the **scope chain**, starting from the innermost lexical environment and moving outward.

```
const username = "Alice";

{
  const username = "Bob";

  console.log(username); // Bob
}

console.log(username); // Alice
```

**Lexical environment visualization**

**Outer scope**

Parent

`username = "Alice"`

**Inner block**

Shadows outer

`username = "Bob"`

Identifier lookup finds Bob first.

The inner declaration creates a separate binding. It does not overwrite the outer binding.

## **2. Shadowing with&#x20;**`let`**&#x20;and&#x20;**`const`

Both `let` and `const` are block-scoped.

Each nested block can create a new lexical binding with the same identifier as an outer binding.

```
let amount = 1000;

{
  let amount = 2000;

  {
    const amount = 3000;

    console.log(amount); // 3000
  }

  console.log(amount); // 2000
}

console.log(amount); // 1000
```

**Execution walkthrough:**

| Execution location         | Resolved value |
| -------------------------- | -------------- |
| Inside the innermost block | 3000           |
| Inside the middle block    | 2000           |
| Outside both blocks        | 1000           |

Important: Shadowing creates a new binding, not a copy of the outer variable.

## **3. How JavaScript resolves shadowed variables**

JavaScript follows lexical scope, not dynamic scope.

Consider:

```
const value = "Global";

function first() {
  const value = "First";

  function second() {
    const value = "Second";

    console.log(value);
  }

  second();
}

first();
```

Output:

```
Second
```

Identifier lookup works conceptually like this:

1. Search the current function's lexical environment.
2. If found, return that binding.
3. Otherwise, search the parent lexical environment.
4. Continue until the binding is found or the global environment is reached.
5. If no binding exists, an unresolved identifier produces a `ReferenceError` when evaluated.

The lookup stops at the first matching identifier.

## **4. Function parameter shadowing**

Function parameters are bindings in the function's parameter environment. A parameter can shadow an outer variable.

```
const user = "Alice";

function greet(user) {
  console.log(user);
}

greet("Bob");

console.log(user);
```

Output:

```
Bob
Alice
```

The parameter `user` is independent of the outer `user`.

### **Important: Parameter and body declaration differences**

This example is particularly useful for interviews:

```
function calculate(value) {
  let value = 100;
}
```

This produces a `SyntaxError` because the parameter and the top-level lexical declaration in the function body cannot declare the same name in this way.

However, a nested block is valid:

```
function calculate(value) {
  {
    let value = 100;
    console.log(value); // 100
  }

  console.log(value); // Original parameter
}

calculate(50);
```

## **5. Legal shadowing vs illegal shadowing**

This is one of the most frequently asked JavaScript interview concepts.

### **A. Legal shadowing:&#x20;**`var`**&#x20;with inner&#x20;**`let`

```
var status = "active";

if (true) {
  let status = "pending";

  console.log(status); // pending
}

console.log(status); // active
```

Why is this legal?

* `var` belongs to the enclosing function or global scope.
* `let` belongs to the nested block.
* These are separate bindings in different environments.

### **B. Illegal shadowing: outer&#x20;**`let`**&#x20;with inner&#x20;**`var`

```
let score = 100;

if (true) {
  var score = 50; // SyntaxError
}
```

Why does this fail?

`var` does not respect the `if` block boundary. Its binding belongs to the enclosing variable scope, where it conflicts with the existing lexical declaration.

### **C. Legal shadowing: outer&#x20;**`let`**&#x20;with inner&#x20;**`let`

```
let score = 100;

if (true) {
  let score = 50;

  console.log(score); // 50
}

console.log(score); // 100
```

### **Comparison**

| Outer declaration | Inner declaration       | Result                                        |
| ----------------- | ----------------------- | --------------------------------------------- |
| `let`             | `let` in nested block   | Legal                                         |
| `const`           | `const` in nested block | Legal                                         |
| `let`             | `const` in nested block | Legal                                         |
| `const`           | `let` in nested block   | Legal                                         |
| `var`             | `let` in nested block   | Legal                                         |
| `let`             | `var` in nested block   | Illegal                                       |
| `const`           | `var` in nested block   | Illegal                                       |
| `var`             | `var` in nested block   | Generally legal; same function-scoped binding |

**Technical correction:** Illegal shadowing is not simply about `var` being unable to shadow `let`. The important rule is whether the declarations create conflicting bindings in the same relevant variable or lexical environment.

## **6. Shadowing and Temporal Dead Zone (TDZ)**

This is a very important interview question.

```
const name = "Outer";

{
  console.log(name); // ReferenceError

  const name = "Inner";
}
```

Why doesn't JavaScript print `"Outer"`?

Because the inner `name` binding already exists when the block's lexical environment is established.

However, that binding has not yet been initialized.

Therefore:

* JavaScript finds the inner `name`.
* It does not continue searching for the outer `name`.
* The inner binding is still in its Temporal Dead Zone.
* Accessing it throws a `ReferenceError`.

**TDZ execution timeline**

1. **Enter the block**

   Inner `name` binding is created but uninitialized.
2. **Execute&#x20;**`console.log(name)`

   Identifier resolves to the inner binding.
3. ReferenceError

   The binding is in its TDZ. Outer `name` is not used as a fallback.
4. **Execute declaration**

   `const name = "Inner"` initializes the binding, if execution reaches it.

Remember: `let`, `const`, and `class` bindings are established during lexical declaration instantiation, not when the declaration line is reached. Their initialization happens later during execution.

## **7. Shadowing with&#x20;**`for`**&#x20;loops**

A `for` loop using `let` has special per-iteration lexical binding behavior.

```
let index = 100;

for (let index = 0; index < 3; index++) {
  console.log(index);
}

console.log(index);
```

Output:

```
0
1
2
100
```

The loop's `index` shadows the outer `index`.

Additionally, JavaScript creates per-iteration lexical environments for `let` loop variables, which is why closures can capture different iteration values.

```
const callbacks = [];

for (let i = 0; i < 3; i++) {
  callbacks.push(() => console.log(i));
}

callbacks.forEach(callback => callback());
```

Output:

```
0
1
2
```

This is different from using `var`:

```
const callbacks = [];

for (var i = 0; i < 3; i++) {
  callbacks.push(() => console.log(i));
}

callbacks.forEach(callback => callback());
```

Output:

```
3
3
3
```

Here, all callbacks close over the same function-scoped `i` binding.

## **8. Practical React example: Variable shadowing**

Consider a React component that has a user state and receives API data.

```
import { useState } from "react";

function UserProfile() {
  const [user, setUser] = useState("Alice");

  function updateUser() {
    const user = "Bob";

    console.log(user); // Bob
  }

  return (
    <div>
      <h2>Current User: {user}</h2>
      <button onClick={updateUser}>Update User</button>
    </div>
  );
}
```

The inner `user` shadows the React state variable.

Calling `updateUser()` does not update React state. It only creates a local variable.

A better implementation is:

```
import { useState } from "react";

function UserProfile() {
  const [user, setUser] = useState("Alice");

  function updateUser() {
    setUser("Bob");
  }

  return (
    <div>
      <h2>Current User: {user}</h2>
      <button onClick={updateUser}>Update User</button>
    </div>
  );
}
```

**Enterprise recommendation:** Avoid unnecessary shadowing in React components, especially around state variables, API responses, props, and callback parameters. Use descriptive names to improve readability.

## **9. How to detect variable shadowing using ESLint**

Use the `no-shadow` rule.

```
export default [
  {
    rules: {
      "no-shadow": [
        "error",
        {
          builtinGlobals: true,
          hoist: "all"
        }
      ]
    }
  }
];
```

Example violation:

```
const user = "Alice";

function getUser() {
  const user = "Bob"; // ESLint no-shadow warning/error
  return user;
}
```

For TypeScript projects, use `@typescript-eslint/no-shadow` instead of the core rule for TypeScript files.

This helps maintain code quality in large React applications.

## **10. Senior JavaScript interview questions**

| Interview question                              | Key point to explain                                                     |
| ----------------------------------------------- | ------------------------------------------------------------------------ |
| What is variable shadowing?                     | Inner binding hides outer binding.                                       |
| Does shadowing modify the outer variable?       | No, separate bindings.                                                   |
| Can `let` shadow `const`?                       | Yes, in a nested scope.                                                  |
| Can `var` shadow an outer `let`?                | Not when it creates a conflicting binding in the same variable scope.    |
| Why does TDZ happen during shadowing?           | Inner binding exists but is uninitialized.                               |
| Does JavaScript use lexical or dynamic scope?   | Lexical scope.                                                           |
| Can function parameters shadow outer variables? | Yes.                                                                     |
| Does shadowing happen with `for (let)`?         | Yes, and loop iterations have special lexical environments.              |
| What ESLint rule detects shadowing?             | `no-shadow`.                                                             |
| Can shadowing cause React bugs?                 | Yes, particularly when local variables accidentally hide state or props. |

## **11. Test your understanding**

**JavaScript shadowing quiz**

5/5 answered

**1. What is the output?**

let x = 10;\
{\
&#x20; let x = 20;\
&#x20; console.log(x);\
}\
console.log(x);

20, 20

10, 20

20, 10

ReferenceError

**Correct**

The inner x shadows the outer x only inside the block.

**2. What happens here?**

const value = "Outer";\
{\
&#x20; console.log(value);\
&#x20; const value = "Inner";\
}

Outer

Inner

undefined

ReferenceError

**Correct**

The inner binding exists but is uninitialized when accessed. It is in the TDZ.

**3. Which declaration causes illegal shadowing?**

let count = 10;\
if (true) {\
&#x20; // Which declaration is invalid?\
}

let count = 20

const count = 20

var count = 20

All are valid

**Correct answer: var count = 20**

The nested var declaration targets the enclosing variable scope and conflicts with the outer let binding.

**4. What does this print?**

const user = "Alice";\
function greet(user) {\
&#x20; console.log(user);\
}\
greet("Bob");

Alice

Bob

undefined

ReferenceError

**Correct**

The function parameter shadows the outer user binding.

**5. Which ESLint rule detects variable shadowing?**

no-undef

no-shadow

no-unused-vars

no-redeclare

**Correct answer: no-shadow**

no-shadow detects declarations that shadow variables in outer scopes.

# **Score: 3/5**

Try again

## **12. Interview-ready explanation**

> Variable shadowing occurs when a variable declared in an inner lexical scope has the same name as a variable in an outer scope. JavaScript resolves identifiers using lexical scope, starting from the innermost environment and moving outward.
>
> With `let` and `const`, shadowing is allowed across nested blocks because each block has its own lexical environment. The outer variable remains unchanged.
>
> However, when an inner lexical declaration shadows an outer variable, the inner binding exists throughout its scope and is subject to the Temporal Dead Zone until initialized.
>
> We also need to understand illegal shadowing, especially when `var` is used inside a block containing an outer `let` or `const`. In enterprise applications, I use ESLint's `no-shadow` rule to identify accidental shadowing and improve maintainability.

**Next recommended topic:** JavaScript variable shadowing vs variable redeclaration (`no-shadow` vs `no-redeclare`), including tricky `var`, `let`, function, and block-scope interview scenarios.
