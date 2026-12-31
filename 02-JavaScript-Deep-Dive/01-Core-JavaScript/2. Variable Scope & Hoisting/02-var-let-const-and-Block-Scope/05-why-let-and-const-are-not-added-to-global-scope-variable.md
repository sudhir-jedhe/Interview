In JavaScript, top-level `let` and `const` declarations **do NOT become properties of the global object** (such as `window` or `globalThis`). Only top-level `var` and `function` declarations are attached to `window`.

```javascript
// Running at top-level in a browser script:
var x = 10;
let y = 20;
const z = 30;

console.log(window.x); // 10
console.log(window.y); // undefined
console.log(window.z); // undefined

// Yet y and z are still globally accessible:
console.log(y); // 20
console.log(z); // 30

```

---

### How the Engine Separates Them Under the Hood

When ES6 introduced `let` and `const`, the ECMAScript specification redesigned how the **Global Environment Record** stores variables. The global environment is split into two distinct sub-records:

```text
┌──────────────────────────────────────────────────────────────┐
│                  Global Environment Record                   │
│                                                              │
│  1. Object Environment Record                                │
│     └─► Tied directly to the global object (`window`)        │
│     └─► Stores: `var`, `function` declarations               │
│                                                              │
│  2. Declarative Environment Record                           │
│     └─► An isolated, optimized internal engine record        │
│     └─► Stores: top-level `let`, `const`, `class`            │
└──────────────────────────────────────────────────────────────┘

```

When you reference a variable like `y`:

1. The engine checks the **Declarative Environment Record** first.
2. If not found, it falls back to checking the **Object Environment Record** (`window`).

---

### Why TC39 Designed It This Way

**1. Preventing Accidental Overwrites of Browser APIs**
The `window` object contains hundreds of built-in properties and methods (`name`, `length`, `location`, `open`, `status`, `history`).

With `var`, declaring `var name = "Alex"` accidentally overwrites `window.name` (which stringifies and overrides browser tab metadata). By placing `let` and `const` in the Declarative Environment Record, your variables never collide with or corrupt native `window` properties.

**2. Enforcing `const` Immutability**
Properties on the `window` object are standard object properties with configurable/writable descriptors. If `const` were placed on `window`, it could be mutated or deleted via object property assignment (`window.MY_CONST = 123` or `delete window.MY_CONST`), violating the immutability guarantee of `const`.

**3. Enforcing the Temporal Dead Zone (TDZ)**
`let` and `const` are hoisted in an **uninitialized** state (TDZ). If they lived directly on `window`, accessing `window.myLet` before its declaration would simply return `undefined` like any non-existent object property, breaking the strict TDZ error-handling rule.

**4. Performance and Compiler Optimization (V8 / JavaScriptCore)**
Accessing properties on the dynamic `window` object requires hash-map lookups and prototype chain traversal. Variables in the Declarative Environment Record can be stored in fixed, static memory offsets, allowing modern JIT compilers to optimize read and write speeds.

---

### Summary

| Declaration         | Stored In                      | Visible on `window`?              | Accessible Globally? |
| ------------------- | ------------------------------ | --------------------------------- | -------------------- |
| **`var`**           | Object Environment Record      | **Yes** (`window.x`)              | Yes                  |
| **`let` / `const**` | Declarative Environment Record | **No** (`window.y === undefined`) | Yes                  |

**********************

# **2.11 – Why Don't Top-Level **`let`** and **`const`** Become Properties of **`window`**?**

Your explanation is fundamentally correct. This is an important JavaScript interview topic because it tests the difference between the **Global Object, Global Scope, and Global Environment Record**.

However, a few details need refinement, particularly around `const` immutability, TDZ, and JavaScript engine performance.

## **1. Understand the behavior with an example**

Run this code in a browser's classic script:

```js
var firstName = "Sudhir";
let age = 30;
const country = "India";

console.log(window.firstName); // "Sudhir"
console.log(window.age);       // undefined
console.log(window.country);   // undefined

console.log(firstName); // "Sudhir"
console.log(age);       // 30
console.log(country);   // "India"
```

Why?

Because JavaScript maintains separate mechanisms for global object properties and global lexical bindings.

**Two different ways to access global declarations**

**Global Object**

window

```js
window.firstName
```

Contains the global object properties, including applicable top-level `var` and function declarations.

**Global Lexical Environment**

Lexical bindings

```text
age
country
```

Contains top-level `let`, `const`, and `class` declarations in classic scripts.

Both are part of the global environment, but they are not the same storage mechanism.

## **2. How does the Global Environment Record work?**

The ECMAScript specification defines a Global Environment Record that conceptually combines two environment records.

**Global Environment Record**

Global execution environment

**Object Environment Record**

Object-backed

- Global object properties
- Applicable `var` declarations
- Applicable function declarations

  Associated with `window` in a browser page.

**Declarative Environment Record**

Lexical

- `let`
- `const`
- `class`

  Bindings are not properties of the global object.

### **How variable lookup works**

Consider:

```js
var company = "OpenAI";
let employee = "Sudhir";

console.log(employee);
console.log(company);
```

Conceptually, when JavaScript resolves an identifier:

1. It searches the relevant lexical environment for the binding.
2. If not found, it follows the outer environment reference.
3. At the global environment, the declarative and object-backed records participate in global identifier resolution.
4. If no binding is found, accessing the identifier normally produces a `ReferenceError`.

One important detail: the specification defines this through environment-record operations such as `HasBinding` and `GetBindingValue`. It is not necessarily a literal two-step lookup algorithm in every JavaScript engine.

## **3. Why did JavaScript introduce this separation?**

### **Reason 1: Avoid global object property collisions**

Consider:

```js
var name = "Sudhir";

console.log(window.name); // "Sudhir"
```

In a browser, `window.name` is already a built-in property.

Declaring a top-level `var name` can interact with and overwrite that property.

Compare:

```js
let userName = "Sudhir";

console.log(window.userName); // undefined
console.log(userName);        // "Sudhir"
```

Using `let` and `const` avoids creating a corresponding global object property.

### **Reason 2: Preserve lexical declaration semantics**

Consider:

```js
console.log(userAge); // ReferenceError

let userAge = 30;
```

The binding exists but is uninitialized during the TDZ.

If you inspect an ordinary object property:

```js
console.log(window.userAge); // undefined
```

This is not a TDZ error because `window.userAge` is an object-property lookup, not an access to the lexical binding.

This is an important distinction:

- `userAge` accesses a lexical binding.
- `window.userAge` accesses an object property.

### **Reason 3: Preserve **`const`** binding semantics**

```js
const API_URL = "https://example.com";

API_URL = "https://another.com"; // TypeError
```

A `const` declaration creates an immutable binding: it cannot be reassigned.

It is worth correcting one detail in your original notes: `const` does not make the referenced object immutable, and ordinary object properties can also be configured as non-writable or non-configurable. Therefore, the separation is not simply because global object properties cannot support `const` semantics.

### **Reason 4: Avoid assuming a particular engine implementation**

Modern JavaScript engines use optimizations such as register allocation, context slots, inline caches, and JIT compilation.

However, it is not technically accurate to say that lexical bindings are always stored at fixed memory offsets or that their performance is necessarily faster than global object property access.

The specification defines behavior, not a required physical memory layout.

## **4. Important difference: Browser classic scripts vs ES modules**

This is a very common senior-level interview follow-up.

Consider:

```js
var a = 10;
let b = 20;
const c = 30;
```

The behavior depends on how the code is executed.

| Behavior                       | Classic browser script              | Browser ES module |
| ------------------------------ | ----------------------------------- | ----------------- |
| Top-level `var`                | Generally becomes `window` property | Module-scoped     |
| Top-level `let`                | Global lexical binding              | Module-scoped     |
| Top-level `const`              | Global lexical binding              | Module-scoped     |
| Top-level function declaration | Generally global object property    | Module-scoped     |
| Top-level `this`               | `window`                            | `undefined`       |
| Strict mode                    | Not automatic                       | Automatic         |

For example, create an HTML file:

```js
<script>
  var a = 10;
  let b = 20;
  const c = 30;

  console.log(window.a); // 10
  console.log(window.b); // undefined
  console.log(window.c); // undefined
</script>

<script type="module">
  var x = 100;
  let y = 200;
  const z = 300;

  console.log(window.x); // undefined
  console.log(window.y); // undefined
  console.log(window.z); // undefined

  console.log(this); // undefined
</script>
```

**Interview point:** Top-level `var` in an ES module does not become a property of `window`, because it belongs to the module's own scope.

## **5. What about **`globalThis`**?**

`globalThis` provides a standardized way to access the global object across JavaScript environments.

In a browser page:

```js
var a = 10;
let b = 20;
const c = 30;

console.log(globalThis.a); // 10
console.log(globalThis.b); // undefined
console.log(globalThis.c); // undefined
```

In a browser:

```js
console.log(globalThis === window); // true
```

In Node.js, `globalThis` refers to the Node global object, but top-level CommonJS declarations are module-scoped.

## **6. Can we manually add **`let`** and **`const`** variables to **`window`**?**

Yes, but that creates an object property, not a lexical binding.

```js
let user = "Sudhir";

window.user = user;

console.log(user);        // "Sudhir"
console.log(window.user); // "Sudhir"
```

Now change the object property:

```js
window.user = "Developer";

console.log(user);        // "Sudhir"
console.log(window.user); // "Developer"
```

The two values are independent.

This demonstrates that a lexical binding and a global object property can have the same name without being the same binding.

## **7. Interactive interview quiz**

**Test your understanding**

5/5 answered

**1. In a browser classic script, where is a top-level let binding stored?**

window object

Global Declarative Environment Record

Function Environment Record

Incorrect

Correct answer: Global Declarative Environment Record

Top-level let creates a global lexical binding, not a window property.

**2. What does window\.x return if x is declared using top-level let?**

The lexical value

ReferenceError

undefined, unless a separate property exists

Correct

Correct answer: undefined, unless a separate property exists

window\.x checks an object property. It does not resolve the lexical binding x.

**3. Does top-level var become a window property in an ES module?**

Yes

No

Only in strict mode

Correct

Correct answer: No

ES module declarations are module-scoped, including var.

**4. Can window\.x and a lexical const x have different values?**

Yes

No

Only in Node.js

Correct

Correct answer: Yes

They can be separate bindings: one object property and one lexical binding.

**5. Does const make an object stored in a lexical binding immutable?**

Yes, completely

No, it prevents reassignment of the binding

Only in browser scripts

Correct

Correct answer: No, it prevents reassignment of the binding

The referenced object can still be mutated unless separately frozen or protected.

# **4/5 correct**

Try again

## **8. Interview-ready answer**

If the interviewer asks, "Why don't top-level `let` and `const` become properties of the window object?", answer:

> JavaScript maintains a Global Environment Record, which consists of an Object Environment Record and a Declarative Environment Record.
>
> In browser classic scripts, top-level `var` and applicable function declarations are associated with the global object through the Object Environment Record.
>
> However, top-level `let`, `const`, and `class` declarations create bindings in the Declarative Environment Record.
>
> Therefore, these variables are globally accessible by their identifiers but are not accessible as properties of `window` or `globalThis`.
>
> This separation also supports lexical scoping, TDZ behavior, and avoids unnecessary pollution of the global object.
>
> In ES modules, even top-level `var` declarations are module-scoped rather than becoming global object properties.

**Next recommended topic:** 2.12 – Global Scope vs Global Object vs `globalThis`: Browser, Node.js CommonJS, ES Modules, and React execution environments.
