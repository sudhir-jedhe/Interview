***Property Descriptor.md***

To verify why `delete globalThis.x` fails, let us inspect the internal property descriptor created when declaring top-level `var` statements:

```javascript
var x = 10;
console.log(globalThis.x); // 10
delete globalThis.x;       // returns false (Fails to delete)
console.log(globalThis.x); // 10 (Still exists)

```

---

### Step-by-Step Breakdown

1. **Top-Level `var` Attaches to the Global Object:**

* In global script scope, declaring `var x = 10` creates an instantiated property on the Global Object (`window` in browsers, `global` in Node.js global scripts, accessible universally via `globalThis`).

1. **The `configurable: false` Property Descriptor:**

* When JavaScript declares a variable using `var` at the top level, the engine creates the property on `globalThis` with its internal attribute **`configurable: false`**.
* We can inspect this with `Object.getOwnPropertyDescriptor`:

```javascript
Object.getOwnPropertyDescriptor(globalThis, 'x');
// {
//   value: 10,
//   writable: true,
//   enumerable: true,
//   configurable: false  <--- Prevents deletion
// }

```

1. **How `delete` Evaluates `configurable: false`:**

* The `delete` operator is designed to only remove properties whose `configurable` descriptor is `true`.
* When attempting `delete globalThis.x`:
* In **non-strict mode**: The operation fails silently and returns **`false`**.
* In **strict mode** (`"use strict";`): The operation throws a **`TypeError: Cannot delete property 'x' of #<Object>`**.

---

### Comparison: Declared Variable vs. Direct Property Assignment

```javascript
// 1. Declared with var (Non-configurable)
var a = 1;
delete globalThis.a; // false
console.log(globalThis.a); // 1

// 2. Assigned directly as a property (Configurable)
globalThis.b = 2;
delete globalThis.b; // true
console.log(globalThis.b); // undefined

// 3. Declared with let / const (Not attached to globalThis at all)
let c = 3;
console.log(globalThis.c); // undefined (Stored in Declarative Environment Record)

```

---

### Environment Context Note

* **Browser Global Scripts:** `var x = 10` attaches to `window` / `globalThis` as a non-configurable property.
* **ES Modules (`<script type="module">` or `.mjs`) / Node.js CommonJS files:** Top-level variables are scoped to the **module itself**, so `var x = 10` does not attach to `globalThis` at all (`globalThis.x` evaluates to `undefined`).

---

Your code snippet, output annotations, and description that the deletion fails are **completely correct**.

# **JavaScript Property Descriptors —&#x20;**`configurable`**,&#x20;**`writable`**, and&#x20;**`enumerable`

Your explanation is mostly correct. There are a few important nuances worth adding for a senior JavaScript interview, particularly around **global scripts, ES modules, Node.js, and strict mode**.

## **1. What is a Property Descriptor?**

A property descriptor defines the characteristics of an object's property.

JavaScript has two main types:

1. **Data descriptor:** Defines a property's value and its access permissions.
2. **Accessor descriptor:** Defines getter and setter functions.

### **Data descriptor**

```javascript
const user = {
  name: "John"
};

console.log(
  Object.getOwnPropertyDescriptor(user, "name")
);
```

Output:

```javascript
{
  value: "John",
  writable: true,
  enumerable: true,
  configurable: true
}
```

The three important flags are:

| Property       | Meaning                                                                  |
| -------------- | ------------------------------------------------------------------------ |
| `writable`     | Can the property's value be changed?                                     |
| `enumerable`   | Does the property appear in enumeration methods such as `Object.keys()`? |
| `configurable` | Can the property be deleted or its descriptor changed?                   |

## **2. Understanding&#x20;**`delete globalThis.x`

Your example:

```javascript
var x = 10;

console.log(globalThis.x); // 10

console.log(delete globalThis.x); // false

console.log(globalThis.x); // 10
```

This behavior applies to a top-level `var` declaration in a classic browser global script.

The property descriptor is effectively:

```javascript
{
  value: 10,
  writable: true,
  enumerable: true,
  configurable: false
}
```

Because `configurable` is `false`, the property cannot be deleted.

**Important:** This behavior is not universal across all JavaScript execution environments. Top-level `var` in an ES module or Node.js CommonJS file does not create a `globalThis` property.

## **3.&#x20;**`var`**&#x20;vs Direct Assignment vs&#x20;**`let`**&#x20;vs&#x20;**`const`

Consider these declarations in a classic browser global script:

```javascript
var a = 10;

globalThis.b = 20;

let c = 30;

const d = 40;

console.log(globalThis.a); // 10
console.log(globalThis.b); // 20
console.log(globalThis.c); // undefined
console.log(globalThis.d); // undefined
```

Compare their behavior:

| Declaration         | Attached to global object? | Configurable                               |
| ------------------- | -------------------------- | ------------------------------------------ |
| Global `var`        | Yes                        | `false`                                    |
| `globalThis.b = 20` | Yes                        | `true` for a newly created property        |
| Global `let`        | No                         | Not applicable to a global object property |
| Global `const`      | No                         | Not applicable to a global object property |

Note: Existing properties and inherited setters can affect direct property assignment behavior.

## **4. Understanding&#x20;**`writable`

```javascript
const user = {};

Object.defineProperty(user, "name", {
  value: "John",
  writable: false,
  enumerable: true,
  configurable: true
});

user.name = "David";

console.log(user.name); // John
```

In non-strict mode, assignment silently fails.

In strict mode:

```javascript
"use strict";

user.name = "David"; // TypeError
```

The property exists, but its value cannot be changed through ordinary assignment.

## **5. Understanding&#x20;**`enumerable`

```javascript
const user = {
  name: "John"
};

Object.defineProperty(user, "salary", {
  value: 5000,
  writable: true,
  enumerable: false,
  configurable: true
});

console.log(Object.keys(user));
// ["name"]

console.log(user.salary);
// 5000

console.log("salary" in user);
// true
```

The property still exists and can be accessed. It is simply excluded from enumerable-property operations.

Compare:

| Method                         | Includes non-enumerable properties? |
| ------------------------------ | ----------------------------------- |
| `Object.keys()`                | No                                  |
| `Object.values()`              | No                                  |
| `Object.entries()`             | No                                  |
| `for...in`                     | No                                  |
| `Object.getOwnPropertyNames()` | Yes                                 |
| `Reflect.ownKeys()`            | Yes, including symbols              |

## **6. Understanding&#x20;**`configurable`

```javascript
const user = {
  name: "John"
};

Object.defineProperty(user, "age", {
  value: 25,
  writable: true,
  enumerable: true,
  configurable: false
});

console.log(delete user.age); // false

console.log(user.age); // 25
```

A non-configurable property cannot be deleted or freely reconfigured.

One important distinction:

* `configurable: false` does not automatically mean `writable: false`.
* A non-configurable data property can still have its value changed if `writable: true`.
* A writable, non-configurable property can have `writable` changed from `true` to `false`, but not back to `true`.

## **7. Accessor Property Descriptors**

Property descriptors can also define getters and setters.

```javascript
const user = {
  firstName: "John",
  lastName: "Smith"
};

Object.defineProperty(user, "fullName", {
  get() {
    return `${this.firstName} ${this.lastName}`;
  },

  set(value) {
    [this.firstName, this.lastName] = value.split(" ");
  },

  enumerable: true,
  configurable: true
});

console.log(user.fullName);
// John Smith

user.fullName = "David Miller";

console.log(user.firstName); // David
console.log(user.lastName);  // Miller
```

Here, `fullName` is an accessor property, not a normal data property.

You cannot specify `value` or `writable` together with `get` or `set` in the same descriptor.

## **8.&#x20;**`Object.defineProperty()`**&#x20;vs&#x20;**`Object.defineProperties()`

**Define one property:**

```javascript
const user = {};

Object.defineProperty(user, "name", {
  value: "John",
  writable: false,
  enumerable: true,
  configurable: false
});
```

**Define multiple properties:**

```javascript
const user = {};

Object.defineProperties(user, {
  name: {
    value: "John",
    writable: true,
    enumerable: true,
    configurable: true
  },

  age: {
    value: 25,
    writable: false,
    enumerable: true,
    configurable: false
  }
});

console.log(user.name);
console.log(user.age);
```

**Important interview detail:** When using `Object.defineProperty()`, omitted descriptor flags default to `false`.

```javascript
const obj = {};

Object.defineProperty(obj, "id", {
  value: 101
});

console.log(
  Object.getOwnPropertyDescriptor(obj, "id")
);
```

Output:

```javascript
{
  value: 101,
  writable: false,
  enumerable: false,
  configurable: false
}
```

This differs from properties created through ordinary object literals, which are normally writable, enumerable, and configurable.

## **9. Senior JavaScript interview questions**

**1. Can you change a property whose configurable flag is false?**

Hide answer

Sometimes. If it is a data property with writable:true, its value can still change. You cannot freely change its descriptor or delete it.

**2. Does writable:false mean configurable:false?**

Hide answer

No. They are independent descriptor flags.

**3. Can you delete a property whose writable flag is false?**

Hide answer

Yes, if configurable is true. Writability and configurability control different operations.

**4. What happens when you omit descriptor flags in Object.defineProperty?**

Hide answer

The omitted flags default to false.

**5. Does Object.freeze() make properties non-enumerable?**

Hide answer

No. It prevents extensions, makes own properties non-configurable, and makes data properties non-writable. Existing enumerability is preserved.

**6. Can a frozen object contain a mutable nested object?**

Hide answer

Yes. Object.freeze() is shallow. Nested objects are not automatically frozen.

**7. Can a getter still execute after Object.freeze()?**

Hide answer

Yes. Freezing does not remove getter functions. Accessor setters also remain callable.

**8. Why does top-level let not appear on globalThis in a browser script?**

Hide answer

Global let declarations are stored in the global declarative environment record rather than as properties of the global object.

## **10. Quick revision**

| Flag           | `true`                                     | `false`                                             |
| -------------- | ------------------------------------------ | --------------------------------------------------- |
| `writable`     | Value can be changed                       | Value cannot be changed through ordinary assignment |
| `enumerable`   | Included in enumerable-property operations | Excluded from them                                  |
| `configurable` | Can be deleted and reconfigured            | Cannot be deleted or freely reconfigured            |

**Senior interview takeaway:** Property descriptors control how JavaScript properties behave. Understand these three flags independently, and remember that global variable declarations, modules, and ordinary object properties have different rules.
