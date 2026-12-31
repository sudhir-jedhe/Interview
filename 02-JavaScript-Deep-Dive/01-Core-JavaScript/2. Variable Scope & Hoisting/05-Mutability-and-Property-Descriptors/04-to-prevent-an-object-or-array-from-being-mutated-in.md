To prevent an object or array from being mutated in JavaScript, you have three primary approaches depending on how deep the protection needs to be.

---

**1. `Object.freeze()` (Shallow Immutability)**

Prevents adding, removing, or modifying properties on the top-level object.

```javascript
const user = Object.freeze({
  name: "Alice",
  age: 25
});

user.name = "Bob"; // Fails silently (or throws TypeError in 'use strict')
console.log(user.name); // "Alice"

```

> **Limitation:** `Object.freeze()` is shallow. Nested objects can still be mutated:
>
> ```javascript
> const user = Object.freeze({
>   name: "Alice",
>   preferences: { theme: "dark" }
> });
> 
> user.preferences.theme = "light"; // Works! Nested object is NOT frozen.
> 
> ```
>
>

The breakdown of `Object.freeze()` and its shallow limitation is accurate.

---

### What `Object.freeze()` Actually Does

Under the hood, `Object.freeze(obj)` performs two low-level operations on the target object:

1. **Marks the object non-extensible:** Equivalent to `Object.preventExtensions(obj)` (no new properties can be added).
2. **Reconfigures all existing own property descriptors:** Sets `writable: false` and `configurable: false` on every top-level property.

```javascript
const user = Object.freeze({ name: "Alice", age: 25 });

console.log(Object.getOwnPropertyDescriptor(user, "name"));
// { value: 'Alice', writable: false, enumerable: true, configurable: false }

```

Because property descriptors live directly on the object holding them, `Object.freeze()` only locks the direct key-value pairs. For nested objects, the top-level property value is merely a **pointer / reference address** in memory. The reference itself cannot be swapped, but the object living at that memory address remains untouched and mutable.

---

### The Shallow Reference Trap

```text
┌─────────────────────────────────────────────────────────────┐
│ Frozen 'user' Object                                        │
│  ├── name: "Alice" (writable: false, configurable: false)   │
│  └── preferences: [Memory Address 0x01] (writable: false)   │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ Unfrozen 'preferences' Object at Address 0x01               │
│  └── theme: "dark" (writable: true, configurable: true)     │ ◄── Mutable!
└─────────────────────────────────────────────────────────────┘

```

```javascript
const user = Object.freeze({
  name: "Alice",
  preferences: { theme: "dark" }
});

// ❌ Cannot reassign the reference:
user.preferences = { theme: "light" }; // Fails (writable: false)

// ✅ Can mutate the nested object properties:
user.preferences.theme = "light";      // Works!
console.log(user.preferences.theme);  // "light"

```

---

### Solutions for Full (Deep) Immutability

#### 1. Recursive Deep Freeze Utility

A generic helper using `Reflect.ownKeys()` handles symbols, non-enumerable properties, and circular references cleanly:

```javascript
function deepFreeze(obj, seen = new WeakSet()) {
  if (obj === null || typeof obj !== "object" || seen.has(obj)) {
    return obj;
  }

  seen.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    const val = obj[key];
    if (val && typeof val === "object") {
      deepFreeze(val, seen);
    }
  }

  return Object.freeze(obj);
}

const safeUser = deepFreeze({
  name: "Alice",
  preferences: { theme: "dark" }
});

safeUser.preferences.theme = "light"; // ❌ Fails silently / TypeError in strict mode
console.log(safeUser.preferences.theme); // "dark"

```

---

#### 2. Modern Approaches for Immutable State

* **Structured Cloning + Spread:** Keep data pure by returning new objects instead of mutating in-place (`{ ...user, preferences: { ...user.preferences, theme: "light" } }`).
* **Immer (Proxy-based Structural Sharing):** Allows standard mutable syntax inside a draft producer while returning a frozen, structurally shared tree:

```javascript
import { produce } from "immer";

const nextState = produce(user, draft => {
  draft.preferences.theme = "light";
});

```

---

**2. Deep Freeze (Recursive Immutability)**

To freeze nested objects and arrays at all levels, write a recursive freeze helper:

```javascript
function deepFreeze(obj) {
  Object.keys(obj).forEach((prop) => {
    if (typeof obj[prop] === "object" && obj[prop] !== null) {
      deepFreeze(obj[prop]);
    }
  });
  return Object.freeze(obj);
}

const config = deepFreeze({
  api: {
    endpoint: "https://api.example.com",
    retries: 3
  }
});

config.api.retries = 5; // Fails to mutate
console.log(config.api.retries); // 3

```

Your implementation of `deepFreeze` is well-architected and handles the primary edge cases required for recursive immutability in JavaScript.

---

### Key Architectural Strengths

* **Circular Reference Protection (`seen = new WeakSet()`):** Tracks visited objects to prevent infinite call stack recursion if an object references itself or forms a circular graph. Using a `WeakSet` ensures object references do not prevent garbage collection.
* **Full Key Traversal (`Reflect.ownKeys()`):** Unlike `Object.keys()` (which skips non-enumerable properties and symbols) or `Object.getOwnPropertyNames()` (which skips symbols), `Reflect.ownKeys()` captures:
* String-keyed enumerable properties
* String-keyed non-enumerable properties
* Symbol-keyed properties (`Symbol('id')`)

* **Base Case Safety:** Properly guards against `null` (since `typeof null === "object"`) and non-object primitives before attempting property extraction.

---

### Behavioral Verification

```javascript
const cyclicObject = {
  name: "Root",
  nested: { count: 1 }
};
cyclicObject.self = cyclicObject; // Circular link

deepFreeze(cyclicObject);

// 1. Top-level property is frozen
cyclicObject.name = "Mutated";
console.log(cyclicObject.name); // "Root"

// 2. Nested property is frozen
cyclicObject.nested.count = 2;
console.log(cyclicObject.nested.count); // 1

// 3. Circular reference remains frozen without blowing the stack
cyclicObject.self.nested.count = 3;
console.log(cyclicObject.nested.count); // 1

```

---

### Important Edge Cases to Keep in Mind

| Data Type                     | Behavior with `deepFreeze`                                                                                                                                | Recommendation                                                                                                         |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **`Map` / `Set**`             | `Object.freeze()` locks property additions, but internal collections can still mutate via `.set()`, `.add()`, or `.delete()`.                             | Override mutating methods (`map.set = () => { throw ... }`) or convert to plain objects before freezing.               |
| **`TypedArray` / `DataView**` | Freezing a `Buffer` or `Uint8Array` does not prevent mutating its underlying `ArrayBuffer` buffer slots in older engines.                                 | Ensure underlying buffers are handled or read-only views are supplied.                                                 |
| **Prototype Chain**           | `Reflect.ownKeys` only freezes *own* properties; inherited properties on the object's prototype remain mutable unless the prototype is frozen explicitly. | Freeze prototype objects separately if prototype pollution is a concern (`Object.freeze(Object.getPrototypeOf(obj))`). | ß |

---

**3. Functional Immutability (Creating New Copies)**

Instead of mutating existing data, return a new object with the updated values using the spread operator (`...`):

```javascript
const original = { name: "Alice", count: 1 };

// Create a updated copy without touching `original`
const updated = {
  ...original,
  count: original.count + 1
};

console.log(original.count); // 1 (unchanged)
console.log(updated.count);  // 2

```

---

**Summary of Built-in Protection Methods**

| Method                       | Can Modify Existing Props? | Can Add New Props? | Can Delete Props? |
| ---------------------------- | -------------------------- | ------------------ | ----------------- |
| `Object.preventExtensions()` | Yes                        | No                 | Yes               |
| `Object.seal()`              | Yes                        | No                 | No                |
| `Object.freeze()`            | **No**                     | **No**             | **No**            |

In JavaScript, `Object.defineProperty` (and `Object.defineProperties`) allows you to define precise property descriptors that control how a property behaves with **assignment (`writable`)**, **enumeration (`enumerable`)**, and **deletion/modification (`configurable`)**.

---

### Core Property Descriptors Breakdown

```text
┌─────────────────────────────────────────────────────────────┐
│                    Property Descriptor Flags                │
├─────────────────┬───────────────────────────────────────────┤
│ writable: false │ Value cannot be changed via assignment.   │
│                 │ (obj.prop = 99 fails/throws)              │
├─────────────────┼───────────────────────────────────────────┤
│ configurable:   │ Controls if the property can be DELETED   │
│                 │ or if its descriptors can be changed.     │
├─────────────────┼───────────────────────────────────────────┤
│ enumerable:     │ Controls if property shows up in loops    │
│                 │ (for...in, Object.keys(), spread).        │
└─────────────────┴───────────────────────────────────────────┘

```

> **Default Values Note:** When adding a property via `Object.defineProperty()`, all omitted descriptor flags default to **`false`**.

---

### 1. `writable: false` vs `configurable: true` (Can be Deleted)

Even if a property is **read-only (`writable: false`)**, it **can still be deleted** as long as `configurable: true`:

```javascript
const user = {};

Object.defineProperty(user, 'role', {
  value: 'Admin',
  writable: false,      // Cannot be overwritten
  configurable: true,   // Can be deleted or reconfigured
  enumerable: true,     // Shows up in loops
});

// 1. Attempting to overwrite:
user.role = 'Guest';
console.log(user.role); // 'Admin' (Overwriting fails / throws TypeError in strict mode)

// 2. Attempting to delete:
delete user.role;       // ✅ Returns true!
console.log(user.role); // undefined (Successfully deleted)

```

---

### 2. `writable: true` vs `configurable: false` (Cannot be Deleted)

Even if a property can be modified, it **cannot be deleted** if `configurable: false`:

```javascript
const config = {};

Object.defineProperty(config, 'port', {
  value: 3000,
  writable: true,        // Can be modified
  configurable: false,   // CANNOT be deleted or reconfigured
  enumerable: true,
});

// 1. Modifying works:
config.port = 8080;
console.log(config.port); // 8080

// 2. Deleting fails:
delete config.port;       // ❌ Returns false (throws TypeError in strict mode)
console.log(config.port); // 8080 (Still exists)

```

---

### 3. Using `Object.defineProperties` for Multiple Properties

You can define multiple keys simultaneously using `Object.defineProperties()`:

```javascript
const product = {};

Object.defineProperties(product, {
  id: {
    value: 101,
    writable: false,     // Read-only
    configurable: false, // Cannot be deleted
    enumerable: true,    // Appears in Object.keys()
  },
  price: {
    value: 49.99,
    writable: true,      // Can change price
    configurable: true,  // Can delete if discontinued
    enumerable: true,
  },
  internalHash: {
    value: 'a1b2c3d4',
    writable: false,
    configurable: false,
    enumerable: false,   // Hidden from Object.keys() and JSON.stringify()
  },
});

console.log(Object.keys(product)); // ['id', 'price'] (internalHash is hidden)

```

---

### Descriptor Matrix Summary

| Scenario                                                      | Overwrite with `=`? | `delete obj.prop`? | Shows in `Object.keys()`? |
| ------------------------------------------------------------- | ------------------- | ------------------ | ------------------------- |
| `{ writable: true, configurable: true, enumerable: true }`    | ✅ Yes               | ✅ Yes              | ✅ Yes                     |
| `{ writable: false, configurable: true, enumerable: true }`   | ❌ No                | ✅ Yes              | ✅ Yes                     |
| `{ writable: true, configurable: false, enumerable: true }`   | ✅ Yes               | ❌ No               | ✅ Yes                     |
| `{ writable: false, configurable: false, enumerable: false }` | ❌ No                | ❌ No               | ❌ No                      |

****************

# **2.3.1 Preventing Object and Array Mutation in JavaScript – Senior React Developer Interview Preparation**

This is an important topic for senior JavaScript and React interviews because it connects **JavaScript object immutability, memory references, property descriptors, React state management, Redux, and performance optimization**.

The key distinction is:

* **Mutation:** Changing an existing object or array.
* **Shallow immutability:** Protecting only the top-level object.
* **Deep immutability:** Protecting nested objects and arrays as well.
* **Functional immutability:** Creating new objects instead of modifying existing ones.

There are four major approaches worth understanding:

1. `Object.freeze()` – shallow protection.
2. Recursive `deepFreeze()` – nested protection.
3. Spread operators and structural sharing – immutable updates.
4. Immer – convenient immutable state updates using Proxy-based drafts.

## **1. **`Object.freeze()`** – Shallow immutability**

`Object.freeze()` prevents modifications to an object's own properties.

```js
const user = Object.freeze({
  name: "Alice",
  age: 25
});

user.name = "Bob";

console.log(user.name); // Alice
```

In non-strict mode, the attempted assignment generally fails silently. In strict mode, it throws a `TypeError`.

### **What happens internally?**

Conceptually, `Object.freeze()`:

1. Prevents extensions to the object.
2. Makes existing own properties non-configurable.
3. Makes data properties non-writable.

Example:

```js
const user = Object.freeze({
  name: "Alice",
  age: 25
});

console.log(Object.getOwnPropertyDescriptor(user, "name"));
```

Output:

```text
{
  value: "Alice",
  writable: false,
  enumerable: true,
  configurable: false
}
```

You can verify the frozen state:

```js
console.log(Object.isFrozen(user)); // true
console.log(Object.isExtensible(user)); // false
```

### **Important: Why is it shallow?**

```js
const user = Object.freeze({
  name: "Alice",
  preferences: {
    theme: "dark"
  }
});

user.name = "Bob";                    // Fails
user.preferences = {};                // Fails
user.preferences.theme = "light";     // Works

console.log(user.preferences.theme);  // light
```

The top-level property `preferences` cannot be replaced, but the nested object itself has not been frozen.

**Understanding shallow freezing**

**Frozen parent object**

`name`

Protected

`preferences` reference

Protected

**Nested preferences object**

`theme: "dark"`

Mutable

The reference cannot be replaced, but the nested object can still be modified.

## **2. Deep freeze – Recursive immutability**

If you want to protect nested objects and arrays, you need to recursively freeze their contents.

### **Basic implementation**

```js
function deepFreeze(obj) {
  Object.keys(obj).forEach((key) => {
    const value = obj[key];

    if (value !== null && typeof value === "object") {
      deepFreeze(value);
    }
  });

  return Object.freeze(obj);
}

const config = deepFreeze({
  api: {
    endpoint: "/users",
    retries: 3
  }
});

config.api.retries = 5;

console.log(config.api.retries); // 3
```

This works for ordinary nested objects and arrays, but it has limitations.

* Does not handle circular references.
* Does not traverse symbol properties.
* Does not traverse non-enumerable properties.
* Does not protect internal collection state in `Map` and `Set`.

### **Senior-level implementation**

A more robust implementation uses `Reflect.ownKeys()` and `WeakSet`.

```js
function deepFreeze(obj, seen = new WeakSet()) {
  if (
    obj === null ||
    typeof obj !== "object" ||
    seen.has(obj)
  ) {
    return obj;
  }

  seen.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    const value = obj[key];

    if (value !== null && typeof value === "object") {
      deepFreeze(value, seen);
    }
  }

  return Object.freeze(obj);
}
```

### **Why use **`WeakSet`**?**

Consider a circular object:

```js
const user = {
  name: "Alice"
};

user.self = user;
```

Without circular-reference protection, recursive freezing would continue indefinitely until a stack overflow occurs.

The `WeakSet` remembers objects already visited.

### **Why use **`Reflect.ownKeys()`**?**

| Method                           | String keys | Symbol keys | Non-enumerable keys |
| -------------------------------- | ----------- | ----------- | ------------------- |
| `Object.keys()`                  | Yes         | No          | No                  |
| `Object.getOwnPropertyNames()`   | Yes         | No          | Yes                 |
| `Object.getOwnPropertySymbols()` | No          | Yes         | Yes                 |
| `Reflect.ownKeys()`              | Yes         | Yes         | Yes                 |

Therefore, `Reflect.ownKeys()` provides more complete own-property traversal.

### **Test circular references**

```js
const user = {
  name: "Alice",
  preferences: {
    theme: "dark"
  }
};

user.self = user;

deepFreeze(user);

console.log(Object.isFrozen(user)); // true
console.log(Object.isFrozen(user.preferences)); // true
console.log(user.self === user); // true
```

**Important implementation caveat:** This is a useful deep-freeze helper for ordinary data objects. It is not a universal immutability solution for every JavaScript object type. Accessor properties, proxies, host objects, typed arrays, and collection internals require additional consideration.

## **3. Important edge cases with deep freezing**

A senior interviewer may ask whether recursive `Object.freeze()` works for every JavaScript data type.

The answer is **no**.

| Data type             | What happens?                        | Important detail                                 |
| --------------------- | ------------------------------------ | ------------------------------------------------ |
| Plain object          | Can be deeply frozen                 | Recursively freeze nested values                 |
| Array                 | Can be deeply frozen                 | Array elements are properties                    |
| Circular object       | Requires cycle detection             | Use `WeakSet`                                    |
| `Map`                 | Internal entries remain mutable      | `Object.freeze()` does not disable `.set()`      |
| `Set`                 | Internal entries remain mutable      | `.add()` and `.delete()` still work              |
| `Date`                | Internal date value can still change | Methods such as `setTime()` can mutate it        |
| Non-empty typed array | Freezing can throw `TypeError`       | Special handling is required                     |
| Prototype             | Not automatically frozen             | Freezing an object does not freeze its prototype |

### **Edge case 1: **`Map`

```js
const map = Object.freeze(
  new Map([["name", "Alice"]])
);

map.set("name", "Bob");

console.log(map.get("name")); // Bob
```

Why?

`Map` stores entries in internal collection state, not as ordinary own properties. `Object.freeze()` does not freeze that internal state.

### **Edge case 2: **`Set`

```js
const set = Object.freeze(new Set([1, 2]));

set.add(3);

console.log([...set]); // [1, 2, 3]
```

The same issue applies to `Set`.

### **Edge case 3: **`Date`

```js
const date = Object.freeze(new Date("2026-01-01"));

date.setFullYear(2030);

console.log(date.getFullYear()); // 2030
```

Freezing a `Date` object does not prevent its built-in mutating methods from changing its internal date value.

### **Edge case 4: Typed arrays**

```js
const numbers = new Uint8Array([10, 20, 30]);

Object.freeze(numbers);
```

In modern JavaScript engines, freezing a non-empty typed array generally throws a `TypeError`.

Do not assume a generic recursive freeze helper safely handles every typed array or binary data structure.

### **Improving the deep-freeze helper**

One improvement is to inspect property descriptors rather than directly reading `obj[key]`.

```js
function deepFreeze(obj, seen = new WeakSet()) {
  if (
    obj === null ||
    typeof obj !== "object" ||
    seen.has(obj)
  ) {
    return obj;
  }

  seen.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    const descriptor = Object.getOwnPropertyDescriptor(obj, key);

    if (
      descriptor &&
      "value" in descriptor &&
      descriptor.value !== null &&
      typeof descriptor.value === "object"
    ) {
      deepFreeze(descriptor.value, seen);
    }
  }

  return Object.freeze(obj);
}
```

Why is this better?

* It handles symbol properties.
* It handles non-enumerable properties.
* It avoids invoking ordinary getter functions just to inspect a property.
* It protects against circular references.

However, it still does not make `Map`, `Set`, `Date`, typed arrays, or arbitrary objects universally immutable. Accessor closures can also mutate external state.

**Interview takeaway:** Deep freezing is useful for ordinary data structures, but immutability is not guaranteed for every JavaScript object simply by calling `Object.freeze()` recursively.

## **4. Functional immutability – Create new objects instead of mutating**

Another approach is to avoid modifying the original object altogether.

Instead, create a new object containing the updated values.

This is particularly important in React and Redux applications.

### **Example: Object update**

Incorrect:

```js
const user = {
  name: "Alice",
  age: 25
};

user.age = 30;

console.log(user);
```

Correct:

```js
const user = {
  name: "Alice",
  age: 25
};

const updatedUser = {
  ...user,
  age: 30
};

console.log(user.age);        // 25
console.log(updatedUser.age); // 30
```

The original object remains unchanged.

### **Example: Array update**

```js
const users = ["Alice", "Bob"];

const updatedUsers = [...users, "Charlie"];

console.log(users);
// ["Alice", "Bob"]

console.log(updatedUsers);
// ["Alice", "Bob", "Charlie"]
```

### **Common immutable array operations**

| Requirement                    | Immutable approach                   |
| ------------------------------ | ------------------------------------ |
| Add an item                    | `[...items, newItem]`                |
| Add at beginning               | `[newItem, ...items]`                |
| Remove an item                 | `filter()`                           |
| Update an item                 | `map()`                              |
| Find an item                   | `find()`                             |
| Sort without mutating original | `[...items].sort()`                  |
| Replace an item                | `map()` with conditional replacement |

Example: Updating one user.

```js
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

const updatedUsers = users.map((user) =>
  user.id === 2
    ? { ...user, name: "Robert" }
    : user
);

console.log(updatedUsers);
```

### **Important: Spread is shallow**

```js
const user = {
  name: "Alice",
  address: {
    city: "Pune"
  }
};

const updatedUser = { ...user };

updatedUser.address.city = "Mumbai";

console.log(user.address.city); // Mumbai
```

Why?

The spread operator copies only the top-level properties. The nested `address` object is still shared.

Correct nested update:

```js
const updatedUser = {
  ...user,
  address: {
    ...user.address,
    city: "Mumbai"
  }
};

console.log(user.address.city);        // Pune
console.log(updatedUser.address.city); // Mumbai
```

This is called **structural sharing**: unchanged nested objects can be reused, while changed parts receive new references.

## **5. Immer – Immutable updates with mutable-looking syntax**

Important React / Redux topic

In larger React applications, deeply nested state updates can become difficult to maintain.

Consider:

```js
setUser((previousUser) => ({
  ...previousUser,
  address: {
    ...previousUser.address,
    location: {
      ...previousUser.address.location,
      city: "Mumbai"
    }
  }
}));
```

This is correct but becomes verbose when state structures are complex.

An alternative is Immer.

Immer uses Proxy-based draft objects to let you write mutation-like code while producing an immutable result.

### **Example**

```js
import { produce } from "immer";

const user = {
  name: "Alice",
  preferences: {
    theme: "dark"
  }
};

const updatedUser = produce(user, (draft) => {
  draft.preferences.theme = "light";
});

console.log(user.preferences.theme); 
// dark

console.log(updatedUser.preferences.theme);
// light
```

What happens?

1. Immer creates a draft representation of the original state.
2. You modify the draft.
3. Immer detects the changes.
4. It produces a new state.
5. Unchanged parts can retain their original references.

Immer also supports automatic freezing of produced state by default, unless configured otherwise.

### **When should you use Immer?**

* Complex nested state.
* Redux Toolkit reducers.
* Large forms with deeply nested data.
* Applications with frequent immutable state updates.

For simple state updates, spread operators and array methods are often sufficient.

## **6. **`Object.preventExtensions()`** vs **`Object.seal()`** vs **`Object.freeze()`

These three built-in methods are frequently compared in senior JavaScript interviews.

| Feature                         | `preventExtensions()` | `seal()`         | `freeze()` |
| ------------------------------- | --------------------- | ---------------- | ---------- |
| Add new properties              | No                    | No               | No         |
| Delete existing properties      | Yes                   | No               | No         |
| Modify existing data properties | Yes, if writable      | Yes, if writable | No         |
| Change property descriptors     | Limited               | Limited          | No         |
| Prevent extensions              | Yes                   | Yes              | Yes        |
| `Object.isExtensible()`         | False                 | False            | False      |
| `Object.isSealed()`             | Not necessarily       | True             | True       |
| `Object.isFrozen()`             | Not necessarily       | Not necessarily  | True       |

### **Example 1: **`Object.preventExtensions()`

```js
const user = {
  name: "Alice"
};

Object.preventExtensions(user);

user.name = "Bob";  // Allowed
user.age = 25;      // Fails
delete user.name;   // Allowed

console.log(user);
```

### **Example 2: **`Object.seal()`

```js
const user = {
  name: "Alice"
};

Object.seal(user);

user.name = "Bob";  // Allowed
user.age = 25;      // Fails
delete user.name;   // Fails

console.log(user.name); // Bob
```

### **Example 3: **`Object.freeze()`

```js
const user = {
  name: "Alice"
};

Object.freeze(user);

user.name = "Bob";  // Fails
user.age = 25;      // Fails
delete user.name;   // Fails

console.log(user.name); // Alice
```

Remember:

* `preventExtensions()` prevents adding properties.
* `seal()` additionally prevents deleting or reconfiguring properties.
* `freeze()` additionally prevents changing existing data-property values.

These operations are shallow.

## **7. Property descriptors: **`writable`**, **`configurable`**, and **`enumerable`

JavaScript allows you to control object properties using:

* `Object.defineProperty()`
* `Object.defineProperties()`
* `Object.getOwnPropertyDescriptor()`

A property descriptor defines how a property behaves.

### **Three important descriptor flags**

| Flag           | Purpose                                                                |
| -------------- | ---------------------------------------------------------------------- |
| `writable`     | Controls whether a data property's value can be changed                |
| `configurable` | Controls whether the property can be deleted or its descriptor changed |
| `enumerable`   | Controls whether the property appears in enumeration operations        |

### **Important default behavior**

When defining a new property with `Object.defineProperty()`, omitted descriptor flags default to `false`.

```js
const user = {};

Object.defineProperty(user, "role", {
  value: "Admin"
});

console.log(user.role); // Admin

console.log(
  Object.getOwnPropertyDescriptor(user, "role")
);
```

Result:

```text
{
  value: "Admin",
  writable: false,
  enumerable: false,
  configurable: false
}
```

### **Scenario 1: **`writable: false`**, **`configurable: true`

Can we delete a property if it is read-only?

Yes.

```js
const user = {};

Object.defineProperty(user, "role", {
  value: "Admin",
  writable: false,
  configurable: true,
  enumerable: true
});

user.role = "Guest";

console.log(user.role); // Admin

delete user.role;

console.log(user.role); // undefined
```

Explanation:

* `writable: false` prevents changing the property value through assignment.
* `configurable: true` permits deleting the property.

### **Scenario 2: **`writable: true`**, **`configurable: false`

```js
const config = {};

Object.defineProperty(config, "port", {
  value: 3000,
  writable: true,
  configurable: false,
  enumerable: true
});

config.port = 8080;

console.log(config.port); // 8080

delete config.port;

console.log(config.port); // 8080
```

Explanation:

* The property value can be changed.
* The property cannot be deleted.
* Its descriptor cannot be freely reconfigured.

### **Scenario 3: **`enumerable: false`

```js
const product = {};

Object.defineProperties(product, {
  id: {
    value: 101,
    writable: false,
    configurable: false,
    enumerable: true
  },

  price: {
    value: 49.99,
    writable: true,
    configurable: true,
    enumerable: true
  },

  internalHash: {
    value: "a1b2c3d4",
    writable: false,
    configurable: false,
    enumerable: false
  }
});

console.log(Object.keys(product));
// ["id", "price"]

console.log(product.internalHash);
// "a1b2c3d4"
```

The `internalHash` property exists, but it is not enumerable.

**Important:** Non-enumerable does not mean private or inaccessible. The property can still be accessed directly if its name is known.

### **Descriptor comparison**

| Descriptor                                                | Assignment | Delete | Appears in `Object.keys()` |
| --------------------------------------------------------- | ---------- | ------ | -------------------------- |
| `writable: true, configurable: true, enumerable: true`    | Yes        | Yes    | Yes                        |
| `writable: false, configurable: true, enumerable: true`   | No         | Yes    | Yes                        |
| `writable: true, configurable: false, enumerable: true`   | Yes        | No     | Yes                        |
| `writable: false, configurable: false, enumerable: false` | No         | No     | No                         |

One more senior-level detail: `writable` applies to data properties. Accessor properties use `get` and `set` functions instead. Also, `configurable: false` restricts descriptor changes, with specific exceptions permitted by the ECMAScript specification.

## **8. Real-world React scenarios**

### **Scenario 1: Prevent accidental mutation of API response data**

Suppose an API returns account information:

```js
const account = {
  id: 101,
  balance: 50000,
  customer: {
    name: "Alice"
  }
};
```

If multiple components share this object, accidental mutation can create difficult-to-debug issues.

A development-time deep freeze can help identify such mistakes:

```js
const accountData = deepFreeze(account);

// This mutation fails in strict mode.
accountData.customer.name = "Bob";
```

This is useful when:

* Multiple components share the same data.
* Data is treated as read-only.
* You want to catch accidental mutations during development.

For production applications, choose the protection strategy carefully because freezing large object graphs has a runtime cost.

### **Scenario 2: Immutable state update in a financial dashboard**

Suppose a portfolio contains multiple investments.

```js
const portfolio = {
  customer: "Alice",
  investments: [
    { id: 1, name: "Mutual Fund", amount: 10000 },
    { id: 2, name: "PPF", amount: 20000 }
  ]
};
```

We need to update the PPF amount.

Incorrect:

```text
portfolio.investments[1].amount = 25000;
```

Correct:

```js
const updatedPortfolio = {
  ...portfolio,
  investments: portfolio.investments.map((investment) =>
    investment.id === 2
      ? { ...investment, amount: 25000 }
      : investment
  )
};
```

The original portfolio remains unchanged.

### **Scenario 3: Why immutable updates improve React rendering**

React uses identity comparisons in several places.

For example, `React.memo` performs shallow prop comparisons by default.

Consider:

```js
const UserDetails = React.memo(function UserDetails({ user }) {
  console.log("UserDetails rendered");

  return <p>{user.name}</p>;
});
```

Incorrect parent update:

```text
user.name = "Alex";
setUser(user);
```

The same object reference is passed again. React may skip the state update because the reference is unchanged.

Correct:

```js
setUser((previousUser) => ({
  ...previousUser,
  name: "Alex"
}));
```

Now the object reference changes, making the update detectable.

**Important:** Immutability does not automatically guarantee fewer renders. It makes reference-based change detection reliable, which allows React state updates and memoization to work as intended.

## **9. Senior-level interview questions and answers**

**Q1. What is the difference between shallow freeze and deep freeze?**

`Object.freeze()` protects only the top-level object's own properties. Deep freeze recursively freezes nested objects and arrays.

**Q2. Why doesn't **`Object.freeze()`** prevent nested object mutation?**

Because the parent object's property stores a reference to another object. Freezing the parent prevents replacing that reference but does not freeze the referenced object.

**Q3. Can **`Object.freeze()`** prevent **`Map`** and **`Set`** mutations?**

No. Their entries are stored in internal collection state. Methods such as `.set()` and `.add()` can still modify them.

**Q4. Why do we use **`WeakSet`** in deep freeze?**

To track already-visited objects and prevent infinite recursion caused by circular references.

**Q5. Why use **`Reflect.ownKeys()`** instead of **`Object.keys()`**?**

`Reflect.ownKeys()` includes all own string and symbol keys, including non-enumerable properties. `Object.keys()` only returns enumerable string keys.

**Q6. What is structural sharing?**

Structural sharing means creating new references only for the parts of an object tree that change while reusing unchanged nested objects. It helps reduce unnecessary copying.

**Q7. What is the difference between **`Object.freeze()`** and Immer?**

`Object.freeze()` prevents modifications to an object. Immer provides a convenient way to produce immutable updates using Proxy-based drafts and structural sharing.

**Q8. Why is immutability important in React?**

React uses identity comparisons to detect state and prop changes in several APIs. Immutable updates create new references, supporting predictable updates, memoization, and easier debugging.

**Q9. Does the spread operator create a deep copy?**

No. Object and array spread perform shallow copies. Nested objects remain shared unless explicitly copied.

**Q10. Does **`structuredClone()`** make an object immutable?**

No. It creates a deep copy of supported values, but the resulting object is still mutable. It also does not preserve every JavaScript object type or behavior.

**Q11. Can a frozen object still change through a getter?**

Yes. Freezing prevents reconfiguring the accessor property, but the getter can return changing data from an external variable or closure.

**Q12. What is the difference between **`Object.seal()`** and **`Object.freeze()`**?**

Both prevent adding or deleting properties. `Object.seal()` still permits modification of writable data properties, while `Object.freeze()` makes them non-writable.

## **10. Tricky JavaScript output questions**

These are common senior-level interview traps.

**Immutability quiz**

4/4 answered

**1. What is the output?**

const user = Object.freeze({\
  name: 'Alice',\
  address: { city: 'Pune' }\
});\
user.address.city = 'Mumbai';\
console.log(user.address.city);

Pune

Mumbai

TypeError

undefined

**Correct**

Object.freeze is shallow. The nested address object is still mutable.

**2. What is the output?**

const map = Object.freeze(new Map());\
map.set('id', 101);\
console.log(map.get('id'));

undefined

101

TypeError

SyntaxError

**Correct answer: 101**

Map entries are stored in internal collection state, which Object.freeze does not lock.

**3. What is the output?**

const original = { address: { city: 'Pune' } };\
const copy = { ...original };\
copy.address.city = 'Mumbai';\
console.log(original.address.city);

Pune

Mumbai

TypeError

undefined

**Correct**

Spread creates a shallow copy. Both objects share the same nested address reference.

**4. What does this print?**

const obj = {};\
Object.defineProperty(obj, 'id', {\
  value: 10,\
  writable: false,\
  configurable: true\
});\
delete obj.id;\
console.log(obj.id);

10

undefined

TypeError

false

**Correct**

The property is non-writable but configurable, so it can be deleted.

Check answersReset

# **3/4**

Your score

## **11. Interview-ready answer**

If an interviewer asks, **"How do you prevent objects or arrays from being mutated in JavaScript?"**, you can answer:

> JavaScript provides multiple approaches depending on the level of immutability required.
>
> For shallow immutability, I use `Object.freeze()`, which prevents adding, deleting, or modifying top-level properties.
>
> If I need deep immutability, I can implement a recursive deep-freeze utility using `Reflect.ownKeys()` and `WeakSet` to handle nested objects and circular references. However, I also consider special objects such as Map, Set, and Date because freezing does not prevent changes to their internal state.
>
> In application development, especially React and Redux, I generally prefer functional immutable updates using spread operators, array methods, or Immer.
>
> This approach creates new references for changed objects while preserving unchanged references through structural sharing. It helps React detect state changes, supports memoization, and makes application behavior more predictable.

## **12. Quick revision sheet**

| Concept                      | Remember                                 |
| ---------------------------- | ---------------------------------------- |
| `Object.freeze()`            | Shallow immutability                     |
| `deepFreeze()`               | Recursive protection                     |
| `WeakSet`                    | Circular reference detection             |
| `Reflect.ownKeys()`          | All own string and symbol keys           |
| Spread operator              | Shallow copy                             |
| Structural sharing           | Reuse unchanged references               |
| Immer                        | Proxy-based immutable updates            |
| `Object.seal()`              | Prevent adding and deleting properties   |
| `Object.preventExtensions()` | Prevent adding properties                |
| `Object.defineProperty()`    | Control property descriptors             |
| `writable`                   | Controls data-property assignment        |
| `configurable`               | Controls deletion and descriptor changes |
| `enumerable`                 | Controls property enumeration            |

**Most important distinction for a senior React interview:**

* `Object.freeze()` protects an existing object.
* Deep freeze recursively protects ordinary nested objects.
* Spread and structural sharing create new object references.
* Immer simplifies immutable state updates.
* React benefits from immutable updates because reference changes make state and prop comparisons predictable.
