***Global property deletion vs declared variable deletion.md***

The difference comes down to the **`configurable`** attribute in the underlying ECMAScript property descriptor: **`var` declarations create non-configurable properties**, while **implicit assignments create standard configurable properties**.

---

### Inspecting the Property Descriptors

When you inspect the global object (`window` or `globalThis`) using `Object.getOwnPropertyDescriptor()`, the distinction is immediately visible:

```javascript
// 1. Declared global variable
var x = 5;

// 2. Implicit global (assignment without declaration)
y = 5;

console.log(Object.getOwnPropertyDescriptor(globalThis, 'x'));
// { value: 5, writable: true, enumerable: true, configurable: false } ◄── Cannot be deleted

console.log(Object.getOwnPropertyDescriptor(globalThis, 'y'));
// { value: 5, writable: true, enumerable: true, configurable: true }  ◄── Can be deleted

```

---

### How the `delete` Operator Interacts with `configurable`

The `delete` operator calls the object's internal **`[[Delete]](propertyKey)`** method:

```javascript
delete globalThis.x; // returns false (x remains 5)
delete globalThis.y; // returns true  (y is permanently removed)

console.log(globalThis.x); // 5
console.log(globalThis.y); // undefined

```

1. **For `x` (`configurable: false`):** The engine prevents removal, returns `false` in non-strict mode, and throws a `TypeError` in strict mode.
2. **For `y` (`configurable: true`):** The engine removes the property from the object map and returns `true`.

---

### Specification Mechanism: `CreateGlobalVarBinding` vs. `[[Set]]`

```
┌─────────────────────────────────────────────────────────────┐
│ 1. `var x = 5;` (Global Declaration)                        │
│    • Evaluated during Global Environment Record setup       │
│    • Calls `CreateGlobalVarBinding(name, deletable = false)` │
│    • Sets `configurable: false` on the Global Object        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ 2. `y = 5;` (Implicit Assignment)                           │
│    • Evaluated at runtime execution                         │
│    • Scope lookup fails, triggers `[[Set]]( "y", 5 )`        │
│    • Sets `configurable: true` (standard dynamic property)  │
└─────────────────────────────────────────────────────────────┘

```

* **`var` at Global Scope:** During script initialization, the engine registers top-level variables via the abstract operation `CreateGlobalVarBinding(name, deletable)`. For top-level `var` statements, `deletable` is explicitly hardcoded to **`false`**.
* **Implicit Global:** Because there is no declaration, the runtime performs a standard property set (`globalThis['y'] = 5`). Plain property additions default to `{ configurable: true, enumerable: true, writable: true }`.

---

### What About `let` and `const`?

Variables declared with `let` or `const` at the top level are stored in the **Declarative Environment Record**, not as properties on the global object (`globalThis` / `window`):

```javascript
let z = 5;

console.log(globalThis.z); // undefined
delete z;                  // SyntaxError: Delete of an unqualified identifier

```

They cannot be accessed via `globalThis.z` and cannot be deleted because they are lexical bindings rather than object properties.

# **Global Property Deletion vs. Declared Variable Deletion**

Your explanation is mostly correct, but there are some important JavaScript details to clarify for a senior developer interview.

The key concept is the difference between a **global object property** and a **variable binding**.

## **1. Global&#x20;**`var`**&#x20;vs. implicit global assignment**

In a classic browser script (non-module):

```javascript
var x = 5;

y = 10; // Implicit global assignment in non-strict mode

console.log(globalThis.x); // 5
console.log(globalThis.y); // 10

console.log(
  Object.getOwnPropertyDescriptor(globalThis, "x")
);

console.log(
  Object.getOwnPropertyDescriptor(globalThis, "y")
);
```

Typical descriptors for newly created global properties:

| Property            | Writable | Enumerable | Configurable |
| ------------------- | -------- | ---------- | ------------ |
| Global `var x`      | true     | true       | false        |
| Implicit global `y` | true     | true       | true         |

Why?

* A top-level `var` declaration in a classic script creates a global `var` binding that is associated with a non-configurable global object property.
* An undeclared assignment in non-strict mode creates a property through ordinary global object assignment, assuming the property does not already exist.

## **2. What happens when using&#x20;**`delete`**?**

```javascript
var x = 5;
y = 10;

console.log(delete globalThis.x); // false
console.log(delete globalThis.y); // true

console.log(globalThis.x); // 5
console.log(globalThis.y); // undefined
```

The `delete` operator removes configurable object properties.

A non-configurable property cannot normally be deleted.

**Strict mode difference:**

```javascript
"use strict";

var x = 5;

delete globalThis.x; // false
```

This particular expression does not throw merely because the property is non-configurable: it is a property-reference deletion. By contrast:

```javascript
"use strict";

delete x; // SyntaxError: deleting an unqualified identifier
```

Deleting an unqualified identifier is not allowed in strict mode.

## **3. What about&#x20;**`let`**&#x20;and&#x20;**`const`**?**

Top-level `let` and `const` declarations in classic scripts create lexical bindings, not properties on `globalThis`.

```javascript
let a = 10;
const b = 20;
var c = 30;

console.log(globalThis.a); // undefined
console.log(globalThis.b); // undefined
console.log(globalThis.c); // 30
```

You can access `a` and `b` directly in their scope, but not through the global object.

```javascript
console.log(a); // 10
console.log(b); // 20
```

Attempting to delete an unqualified lexical binding is a syntax error:

```javascript
delete a; // SyntaxError
delete b; // SyntaxError
```

## **4. Important: Strict mode and ES modules**

This is a common interview trap.

Implicit global assignment works only in non-strict code when the assignment resolves to an unresolvable identifier.

```javascript
// Non-strict classic script
value = 100;

console.log(globalThis.value); // 100
```

In strict mode:

```javascript
"use strict";

value = 100; // ReferenceError
```

ES modules are automatically strict:

```javascript
// JavaScript module
value = 100; // ReferenceError
```

Therefore, implicit globals should never be used in production code.

## **5. Browser vs. Node.js behavior**

Global declarations behave differently depending on the execution environment.

| Declaration           | Browser classic script            | ES module      | Node.js CommonJS                          |
| --------------------- | --------------------------------- | -------------- | ----------------------------------------- |
| Top-level `var`       | Global object property            | Module-scoped  | Module-scoped                             |
| Top-level `let`       | Global lexical binding            | Module-scoped  | Module-scoped                             |
| Top-level `const`     | Global lexical binding            | Module-scoped  | Module-scoped                             |
| Undeclared assignment | Creates global in non-strict mode | ReferenceError | ReferenceError in normal CommonJS modules |

For Node.js CommonJS, top-level declarations are scoped to the module wrapper rather than becoming properties of `globalThis`.

## **6. Interview output-based questions**

Try predicting the output before expanding each answer.
