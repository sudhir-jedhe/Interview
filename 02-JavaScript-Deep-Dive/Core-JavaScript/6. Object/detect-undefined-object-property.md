***detect-undefined-object-property.md***

### Understanding the Difference Between `undefined` and Non-Existent Properties in JavaScript

In JavaScript, the way to check if a property exists or if its value is `undefined` can sometimes lead to ambiguity. The issue arises because a property that exists on an object can have a value of `undefined`, but you also have properties that are not defined at all (i.e., they don't exist on the object).

Let’s break down the different cases in your example:

### 1. **Checking for `undefined` Values**

Consider the following example:

```javascript
const obj = { prop: undefined };

console.log(obj.prop === undefined);  // true
console.log(typeof obj.prop === 'undefined');  // true
```

**Explanation**:

- `obj.prop === undefined` checks if the property `prop` is explicitly assigned the value `undefined`. In this case, the value is `undefined`, so this comparison returns `true`.
- `typeof obj.prop === 'undefined'` checks the type of `obj.prop`, which is `undefined`. Since `obj.prop` is explicitly set to `undefined`, this also returns `true`.

Both checks confirm that the property `prop` exists, but its value is `undefined`.

### 2. **Checking for Non-Existent Properties**

If a property does not exist on the object, the result is slightly different:

```javascript
console.log(obj.porp === undefined);  // true
console.log(typeof obj.porp === 'undefined');  // true
```

**Explanation**:

- `obj.porp === undefined` returns `true` because `porp` is not a property of `obj`, so JavaScript implicitly considers it `undefined`. This is due to the fact that accessing a non-existent property on an object will return `undefined`.
- `typeof obj.porp === 'undefined'` also returns `true` for the same reason: the property `porp` doesn't exist, and `typeof` a non-existent property also evaluates to `'undefined'`.

So, both checks return `true`, but this could be confusing because it might seem like the property exists, but it’s actually non-existent on the object.

### 3. **Using `Object.prototype.hasOwnProperty()`**

To avoid ambiguity and accurately determine whether a property exists, it is recommended to use `Object.prototype.hasOwnProperty()`:

```javascript
const hasUndefinedProperty = (obj, prop) =>
  obj.hasOwnProperty(prop) && obj[prop] === undefined;

const obj = { prop: undefined };

console.log(hasUndefinedProperty(obj, 'prop'));  // true
console.log(hasUndefinedProperty(obj, 'porp'));  // false
```

**Explanation**:

- **`obj.hasOwnProperty(prop)`** checks if the `prop` is **actually a property** on the object `obj` (it checks if the property exists directly on the object and is not inherited from the prototype).
- **`obj[prop] === undefined`** checks if the value of the property is `undefined`.

Together, these checks ensure that:

1. The property `prop` **exists** on the object.
2. The property `prop` has the value `undefined`.

Thus, the `hasUndefinedProperty` function will:

- Return `true` if the property exists and its value is `undefined`.
- Return `false` if the property doesn’t exist on the object.

### Example Breakdown

```javascript
const obj = { prop: undefined };

console.log(hasUndefinedProperty(obj, 'prop'));  // true
console.log(hasUndefinedProperty(obj, 'porp'));  // false
```

- **For `obj.prop`**: The property `prop` exists on `obj`, and its value is explicitly set to `undefined`. Therefore, `hasUndefinedProperty(obj, 'prop')` returns `true`.
- **For `obj.porp`**: The property `porp` does not exist on `obj`, so `hasUndefinedProperty(obj, 'porp')` returns `false`.

### Why Use `hasOwnProperty()`?

Using `hasOwnProperty()` helps distinguish between properties that are explicitly set to `undefined` and properties that do not exist at all. This can be critical in situations where you want to handle both cases differently.

### Summary

- **`obj[prop] === undefined`** checks if the property is either undefined or non-existent.
- **`typeof obj[prop] === 'undefined'`** behaves the same as the first check for non-existent properties.
- **`hasOwnProperty()`** is useful for checking whether a property exists directly on the object, preventing confusion between properties that are explicitly set to `undefined` and those that don't exist on the object at all.

This is an excellent breakdown of a classic JavaScript edge case that causes subtle bugs in data transformation, configuration parsing, and API response handling.

A few modern additions and edge-case caveats will make this guide production-grade:

### 1. Modern Alternative: `Object.hasOwn()` (ES2022)

While `obj.hasOwnProperty(prop)` works, `Object.hasOwn(obj, prop)` is the modern standard across Node.js and browsers because it fixes two critical safety flaws with `hasOwnProperty`:

```js
// ❌ FAILS: Object created without prototype
const nullObj = Object.create(null);
nullObj.prop = undefined;
// nullObj.hasOwnProperty("prop"); // TypeError: nullObj.hasOwnProperty is not a function

// ❌ FAILS: Overridden property
const riskyObj = { hasOwnProperty: () => false, prop: undefined };
// riskyObj.hasOwnProperty("prop"); // Returns false!

// ✅ SAFE & MODERN (ES2022)
Object.hasOwn(nullObj, "prop"); // true
Object.hasOwn(riskyObj, "prop"); // true

```

---

### 2. The `in` Operator vs. `hasOwnProperty` / `hasOwn`

It's worth highlighting the distinction between prototype chain checking and own-property checking:

```js
const parent = { inherited: undefined };
const child = Object.create(parent);
child.own = undefined;

// 'in' checks the object AND its prototype chain
"inherited" in child; // true
"own" in child;       // true

// 'hasOwn' checks ONLY direct properties
Object.hasOwn(child, "inherited"); // false
Object.hasOwn(child, "own");       // true

```

---

### Updated Helper Function

Refactoring your helper using ES2022 features:

```js
const hasExplicitUndefined = (obj, prop) =>
  Object.hasOwn(obj, prop) && obj[prop] === undefined;

const user = { role: undefined };

console.log(hasExplicitUndefined(user, "role")); // true
console.log(hasExplicitUndefined(user, "age"));  // false

```

---

### Comparison Summary Matrix

| Approach                          | Inherited Properties? | Prototype-Safe?              | Distinguishes `undefined` vs Non-Existent? |
| --------------------------------- | --------------------- | ---------------------------- | ------------------------------------------ |
| `obj.prop === undefined`          | Checks prototype      | Yes                          | ❌ No                                       |
| `typeof obj.prop === 'undefined'` | Checks prototype      | Yes                          | ❌ No                                       |
| `'prop' in obj`                   | Checks prototype      | Yes                          | ✅ Yes                                      |
| `obj.hasOwnProperty('prop')`      | Direct only           | ❌ No (`Object.create(null)`) | ✅ Yes                                      |
| `Object.hasOwn(obj, 'prop')`      | Direct only           | ✅ Yes                        | ✅ Yes                                      |

This is an excellent breakdown of a classic JavaScript edge case that causes subtle bugs in data transformation, configuration parsing, and API response handling.

A few modern additions and edge-case caveats will make this guide production-grade:

### 1. Modern Alternative: `Object.hasOwn()` (ES2022)

While `obj.hasOwnProperty(prop)` works, `Object.hasOwn(obj, prop)` is the modern standard across Node.js and browsers because it fixes two critical safety flaws with `hasOwnProperty`:

```js
// ❌ FAILS: Object created without prototype
const nullObj = Object.create(null);
nullObj.prop = undefined;
// nullObj.hasOwnProperty("prop"); // TypeError: nullObj.hasOwnProperty is not a function

// ❌ FAILS: Overridden property
const riskyObj = { hasOwnProperty: () => false, prop: undefined };
// riskyObj.hasOwnProperty("prop"); // Returns false!

// ✅ SAFE & MODERN (ES2022)
Object.hasOwn(nullObj, "prop"); // true
Object.hasOwn(riskyObj, "prop"); // true

```

---

### 2. The `in` Operator vs. `hasOwnProperty` / `hasOwn`

It's worth highlighting the distinction between prototype chain checking and own-property checking:

```js
const parent = { inherited: undefined };
const child = Object.create(parent);
child.own = undefined;

// 'in' checks the object AND its prototype chain
"inherited" in child; // true
"own" in child;       // true

// 'hasOwn' checks ONLY direct properties
Object.hasOwn(child, "inherited"); // false
Object.hasOwn(child, "own");       // true

```

---

### Updated Helper Function

Refactoring your helper using ES2022 features:

```js
const hasExplicitUndefined = (obj, prop) =>
  Object.hasOwn(obj, prop) && obj[prop] === undefined;

const user = { role: undefined };

console.log(hasExplicitUndefined(user, "role")); // true
console.log(hasExplicitUndefined(user, "age"));  // false

```

---

### Comparison Summary Matrix

| Approach                          | Inherited Properties? | Prototype-Safe?              | Distinguishes `undefined` vs Non-Existent? |
| --------------------------------- | --------------------- | ---------------------------- | ------------------------------------------ |
| `obj.prop === undefined`          | Checks prototype      | Yes                          | ❌ No                                       |
| `typeof obj.prop === 'undefined'` | Checks prototype      | Yes                          | ❌ No                                       |
| `'prop' in obj`                   | Checks prototype      | Yes                          | ✅ Yes                                      |
| `obj.hasOwnProperty('prop')`      | Direct only           | ❌ No (`Object.create(null)`) | ✅ Yes                                      |
| `Object.hasOwn(obj, 'prop')`      | Direct only           | ✅ Yes                        | ✅ Yes                                      |

`JSON.stringify()` handles `undefined`, missing properties, and `null` in markedly different ways depending on whether the target is an **object**, an **array**, or a **standalone value**.

---

### Key Rules at a Glance

1. **`null` values are preserved:** Any property explicitly set to `null` is serialized as `"null"`.
2. **`undefined` properties on objects are omitted:** Object keys whose values are `undefined` (or missing entirely) are omitted from the output JSON string.
3. **`undefined` elements in arrays are converted to `null`:** Arrays maintain their indexed positions, so `undefined` items are stringified as `"null"`.
4. **Standalone `undefined` returns `undefined`:** Passing `undefined` directly to `JSON.stringify()` returns `undefined` (unquoted, the primitive value), not a string.

---

### 1. Behavior inside Objects

When serializing plain objects, `JSON.stringify()` strips out keys that evaluate to `undefined` or functions, while retaining keys set to `null`. Missing keys are naturally non-existent in the output.

```javascript
const obj = {
  a: "hello",
  b: null,        // Included as null
  c: undefined,   // OMITTED completely
                  // d (missing property) is OMITTED completely
};

console.log(JSON.stringify(obj));
// Output: '{"a":"hello","b":null}'

```

- **`obj.c === undefined`** $\rightarrow$ Key `"c"` is dropped.
- **Missing `obj.d**` $\rightarrow$ Key `"d"` is dropped.
- **`obj.b === null`** $\rightarrow$ Key `"b"` becomes `"b":null`.

---

### 2. Behavior inside Arrays

In arrays, item indices must be preserved. Converting `undefined` to nothing would alter the length and shift subsequent indices, so `JSON.stringify()` coerces `undefined` (and missing sparse array elements) into `null`.

```javascript
const arr = [
  "hello",
  null,
  undefined, // Converted to null
  ,          // Sparse / empty slot (missing element, converted to null)
];

console.log(JSON.stringify(arr));
// Output: '["hello",null,null,null]'

```

---

### 3. Standalone Values

When passed directly (outside of an object or array):

```javascript
console.log(JSON.stringify(null));      // '"null"' (string)
console.log(JSON.stringify(undefined)); // undefined (primitive undefined, NOT a string)

```

---

### Summary Comparison Table

| Context           | Property/Value set to `null` | Property set to `undefined` | Missing / Omitted Property |
| ----------------- | ---------------------------- | --------------------------- | -------------------------- |
| **Object Key**    | `"key": null`                | Omitted completely          | Omitted completely         |
| **Array Element** | `null`                       | `null`                      | `null`                     |
| **Standalone**    | `"null"`                     | `undefined` *(unquoted)*    | N/A                        |

---

### Common Edge Cases & Workarounds

#### 1. Preserving `undefined` keys in objects using a Replacer

If you need to preserve keys set to `undefined` as `null` in an object instead of omitting them, use the custom replacer function parameter:

```javascript
const obj = { a: "test", b: undefined };

const jsonString = JSON.stringify(obj, (key, value) => 
  value === undefined ? null : value
);

console.log(jsonString);
// Output: '{"a":"test","b":null}'

```

#### 2. Loss of Data in React/State Management

A common anti-pattern for deep cloning objects is `JSON.parse(JSON.stringify(obj))`. Because `JSON.stringify` drops `undefined` properties, deep-cloning with this method will delete any fields that were set to `undefined`:

```javascript
const user = { name: "Sudhir", role: undefined };

const clone = JSON.parse(JSON.stringify(user));
console.log(clone); // { name: "Sudhir" } -> role property was lost!

// Modern fix: use structuredClone instead
const safeClone = structuredClone(user);
console.log(safeClone); // { name: "Sudhir", role: undefined }

```

How does JSON.stringify handle Symbols, functions, NaN, and BigInt values in JavaScript?

`JSON.stringify()` handles `undefined`, missing properties, and `null` in markedly different ways depending on whether the target is an **object**, an **array**, or a **standalone value**.

---

### Key Rules at a Glance

1. **`null` values are preserved:** Any property explicitly set to `null` is serialized as `"null"`.
2. **`undefined` properties on objects are omitted:** Object keys whose values are `undefined` (or missing entirely) are omitted from the output JSON string.
3. **`undefined` elements in arrays are converted to `null`:** Arrays maintain their indexed positions, so `undefined` items are stringified as `"null"`.
4. **Standalone `undefined` returns `undefined`:** Passing `undefined` directly to `JSON.stringify()` returns `undefined` (unquoted, the primitive value), not a string.

---

### 1. Behavior inside Objects

When serializing plain objects, `JSON.stringify()` strips out keys that evaluate to `undefined` or functions, while retaining keys set to `null`. Missing keys are naturally non-existent in the output.

```javascript
const obj = {
  a: "hello",
  b: null,        // Included as null
  c: undefined,   // OMITTED completely
                  // d (missing property) is OMITTED completely
};

console.log(JSON.stringify(obj));
// Output: '{"a":"hello","b":null}'

```

- **`obj.c === undefined`** $\rightarrow$ Key `"c"` is dropped.
- **Missing `obj.d**` $\rightarrow$ Key `"d"` is dropped.
- **`obj.b === null`** $\rightarrow$ Key `"b"` becomes `"b":null`.

---

### 2. Behavior inside Arrays

In arrays, item indices must be preserved. Converting `undefined` to nothing would alter the length and shift subsequent indices, so `JSON.stringify()` coerces `undefined` (and missing sparse array elements) into `null`.

```javascript
const arr = [
  "hello",
  null,
  undefined, // Converted to null
  ,          // Sparse / empty slot (missing element, converted to null)
];

console.log(JSON.stringify(arr));
// Output: '["hello",null,null,null]'

```

---

### 3. Standalone Values

When passed directly (outside of an object or array):

```javascript
console.log(JSON.stringify(null));      // '"null"' (string)
console.log(JSON.stringify(undefined)); // undefined (primitive undefined, NOT a string)

```

---

### Summary Comparison Table

| Context           | Property/Value set to `null` | Property set to `undefined` | Missing / Omitted Property |
| ----------------- | ---------------------------- | --------------------------- | -------------------------- |
| **Object Key**    | `"key": null`                | Omitted completely          | Omitted completely         |
| **Array Element** | `null`                       | `null`                      | `null`                     |
| **Standalone**    | `"null"`                     | `undefined` *(unquoted)*    | N/A                        |

---

### Common Edge Cases & Workarounds

#### 1. Preserving `undefined` keys in objects using a Replacer

If you need to preserve keys set to `undefined` as `null` in an object instead of omitting them, use the custom replacer function parameter:

```javascript
const obj = { a: "test", b: undefined };

const jsonString = JSON.stringify(obj, (key, value) => 
  value === undefined ? null : value
);

console.log(jsonString);
// Output: '{"a":"test","b":null}'

```

#### 2. Loss of Data in React/State Management

A common anti-pattern for deep cloning objects is `JSON.parse(JSON.stringify(obj))`. Because `JSON.stringify` drops `undefined` properties, deep-cloning with this method will delete any fields that were set to `undefined`:

```javascript
const user = { name: "Sudhir", role: undefined };

const clone = JSON.parse(JSON.stringify(user));
console.log(clone); // { name: "Sudhir" } -> role property was lost!

// Modern fix: use structuredClone instead
const safeClone = structuredClone(user);
console.log(safeClone); // { name: "Sudhir", role: undefined }

```

How do property descriptors like enumerable and configurable affect property checking methods in JavaScript?

Property descriptors—specifically **`enumerable`** and **`configurable`**—fundamentally change how property access, enumeration, and existence checks behave in JavaScript.

---

### Core Definitions

When defining a property via `Object.defineProperty()`, defaults for new flags are `false`:

- **`enumerable`**: Determines whether the property shows up during iteration (`for...in`, `Object.keys()`).
- **`configurable`**: Determines whether the property descriptor can be changed or if the property can be deleted with `delete`.

```javascript
const obj = {};

Object.defineProperty(obj, 'hidden', {
  value: 42,
  enumerable: false,
  configurable: true,
});

Object.defineProperty(obj, 'locked', {
  value: 99,
  enumerable: true,
  configurable: false,
});

```

---

### 1. How `enumerable` Affects Property Methods

Setting `enumerable: false` **hides** the property from iteration and enumeration methods, but **does not affect** direct existence checks (`in`, `Object.hasOwn()`).

| Method / Operator                          | Sees `enumerable: false`? | Notes                                              |
| ------------------------------------------ | ------------------------- | -------------------------------------------------- |
| **`in` operator**                          | **Yes**                   | Checks existence, ignores enumerability            |
| **`Object.hasOwn()` / `hasOwnProperty()**` | **Yes**                   | Checks existence, ignores enumerability            |
| **`obj.prop !== undefined`**               | **Yes**                   | Property is accessible directly                    |
| **`for...in` loop**                        | **No**                    | Skips non-enumerable properties                    |
| **`Object.keys()`**                        | **No**                    | Skips non-enumerable properties                    |
| **`Object.values()` / `Object.entries()**` | **No**                    | Skips non-enumerable properties                    |
| **`Object.getOwnPropertyNames()`**         | **Yes**                   | Returns ALL own property names (enumerable or not) |
| **`Object.assign()` / Spread (`...`)**     | **No**                    | Copies ONLY own enumerable properties              |
| **`JSON.stringify()`**                     | **No**                    | Ignores non-enumerable properties                  |

#### Code Example: Enumerable vs. Non-Enumerable

```javascript
const user = {};

Object.defineProperty(user, 'id', { value: 101, enumerable: false });
Object.defineProperty(user, 'name', { value: 'Sudhir', enumerable: true });

// Direct checks SEE non-enumerable properties:
console.log('id' in user);                  // true
console.log(Object.hasOwn(user, 'id'));     // true
console.log(user.id);                        // 101

// Iteration methods SKIP non-enumerable properties:
console.log(Object.keys(user));             // ['name']
console.log({ ...user });                   // { name: 'Sudhir' }

// Special method to list non-enumerable properties:
console.log(Object.getOwnPropertyNames(user)); // ['id', 'name']

```

---

### 2. How `configurable` Affects Property Methods

Setting `configurable: false` prevents:

1. Deleting the property via `delete obj.prop`.
2. Changing descriptor attributes (e.g., converting non-enumerable to enumerable).
3. Changing property type (e.g., data property to accessor getter/setter).

It **does not hide** the property from existence checks or loops.

| Action / Method               | Effect when `configurable: false`                                            |
| ----------------------------- | ---------------------------------------------------------------------------- |
| **`delete obj.prop`**         | Fails silently (returns `false`), or throws `TypeError` in strict mode       |
| **`Object.defineProperty()`** | Throws `TypeError` if trying to alter attributes (e.g., change `enumerable`) |
| **`in` / `Object.hasOwn()**`  | Unaffected (returns `true`)                                                  |
| **`Object.keys()`**           | Unaffected (determined solely by `enumerable`)                               |

#### Code Example: Deletion & Descriptor Changes

```javascript
'use strict';

const config = {};

Object.defineProperty(config, 'apiKey', {
  value: 'secret123',
  enumerable: true,
  configurable: false, // Cannot be deleted or reconfigured
});

// 1. Direct checks work normally:
console.log(Object.hasOwn(config, 'apiKey')); // true

// 2. Deletion fails in strict mode:
try {
  delete config.apiKey; 
} catch (e) {
  console.log(e.message); // Cannot delete property 'apiKey' of #<Object>
}

// 3. Re-definition fails:
try {
  Object.defineProperty(config, 'apiKey', { enumerable: false });
} catch (e) {
  console.log(e.message); // Cannot redefine property: apiKey
}

```

> **Exception for `writable**`: If `configurable: false`, you can still change `value` if `writable: true`. You can also flip `writable` from `true` to `false`, but not `false` to `true`.

---

### Comprehensive Method Summary Matrix

Here is how every common property reflection method handles `enumerable` and `configurable`:

```javascript
const demo = {};

Object.defineProperty(demo, 'secret', {
  value: 42,
  enumerable: false,
  configurable: false
});

```

| Method                                   | Behavior on `demo.secret`                                                            |
| ---------------------------------------- | ------------------------------------------------------------------------------------ |
| `'secret' in demo`                       | `true`                                                                               |
| `Object.hasOwn(demo, 'secret')`          | `true`                                                                               |
| `Object.keys(demo)`                      | `[]` *(ignored because non-enumerable)*                                              |
| `Object.getOwnPropertyNames(demo)`       | `['secret']` *(lists all own properties)*                                            |
| `Object.getOwnPropertyDescriptors(demo)` | `{ secret: { value: 42, writable: false, enumerable: false, configurable: false } }` |
| `Reflect.ownKeys(demo)`                  | `['secret']` *(lists all string & symbol keys regardless of descriptors)*            |

How do Object.freeze, Object.seal, and Object.preventExtensions modify property descriptors under the hood?

In JavaScript, `Object.preventExtensions()`, `Object.seal()`, and `Object.freeze()` are three levels of immutability. Under the hood, they work by directly mutating internal object flags (like `[[Extensible]]`) and flipping property descriptors (`configurable` and `writable`) for all own properties.

---

### The Three Levels of Object Restriction

```
                     Increasing Immutability  --->
  ┌────────────────────────┬────────────────────────┬────────────────────────┐
  │  preventExtensions()   │        seal()          │        freeze()        │
  ├────────────────────────┼────────────────────────┼────────────────────────┤
  │ Prevent NEW properties │ Prevent NEW properties │ Prevent NEW properties │
  │                        │ Prevent DELETIONS      │ Prevent DELETIONS      │
  │                        │                        │ Prevent MODIFICATIONS  │
  └────────────────────────┴────────────────────────┴────────────────────────┘

```

---

### 1. `Object.preventExtensions(obj)` (Level 1: Shallow Non-Extensible)

#### Under the Hood

1. Sets the internal slot **`[[Extensible]]`** of the object to `false`.
2. **Does NOT modify existing property descriptors.** `configurable`, `writable`, and `enumerable` remain unchanged.

#### Behavioral Effect

- **Cannot add** new properties.
- **Can delete** existing properties (because `configurable` is still `true`).
- **Can modify** existing values (because `writable` is still `true`).

```javascript
const obj = { name: "Sudhir", age: 30 };
Object.preventExtensions(obj);

// Descriptors REMAIN UNCHANGED:
console.log(Object.getOwnPropertyDescriptor(obj, "name"));
// { value: "Sudhir", writable: true, enumerable: true, configurable: true }

delete obj.age;      // ✅ Allowed (configurable is still true)
obj.name = "Rahul";  // ✅ Allowed (writable is still true)
obj.city = "Pune";   // ❌ TypeError in strict mode (cannot extend)

```

---

### 2. `Object.seal(obj)` (Level 2: Sealed)

#### Under the Hood

1. Sets **`[[Extensible]]`** to `false` (invokes `preventExtensions`).
2. Iterates over all own property keys and sets **`configurable: false`** on every property descriptor.
3. Does **NOT** change `writable`.

#### Behavioral Effect

- **Cannot add** new properties.
- **Cannot delete** existing properties (because `configurable` is now `false`).
- **Cannot reconfigure** descriptors (e.g., cannot flip `enumerable`).
- **Can modify** existing values (because `writable` remains `true`).

```javascript
const obj = { name: "Sudhir", age: 30 };
Object.seal(obj);

// Descriptors updated: configurable becomes FALSE
console.log(Object.getOwnPropertyDescriptor(obj, "name"));
// { value: "Sudhir", writable: true, enumerable: true, configurable: false }

obj.name = "Rahul";  // ✅ Allowed (writable is still true)
delete obj.age;      // ❌ TypeError in strict mode (configurable is false)

```

---

### 3. `Object.freeze(obj)` (Level 3: Fully Frozen)

#### Under the Hood

1. Sets **`[[Extensible]]`** to `false`.
2. Iterates over all own property keys and sets **`configurable: false`** on every property descriptor.
3. Sets **`writable: false`** on all **data properties** (properties with standard values).

> **Note on Accessor Properties (Getters/Setters):** `freeze()` sets `configurable: false` on getters/setters, but accessors do not have a `writable` attribute, so their getter/setter functions cannot be swapped out.

#### Behavioral Effect

- **Cannot add** new properties.
- **Cannot delete** existing properties.
- **Cannot reconfigure** existing properties.
- **Cannot modify** values (read-only object).

```javascript
const obj = { name: "Sudhir", age: 30 };
Object.freeze(obj);

// Descriptors updated: BOTH configurable and writable become FALSE
console.log(Object.getOwnPropertyDescriptor(obj, "name"));
// { value: "Sudhir", writable: false, enumerable: true, configurable: false }

obj.name = "Rahul";  // ❌ TypeError in strict mode (writable is false)
delete obj.age;      // ❌ TypeError in strict mode (configurable is false)

```

---

### Descriptor Matrix Comparison

Assume an object `{ prop: "value" }` created with standard defaults (`writable: true`, `enumerable: true`, `configurable: true`).

| Property / Feature          | Unrestricted | `preventExtensions()` | `seal()`    | `freeze()`  |
| --------------------------- | ------------ | --------------------- | ----------- | ----------- |
| Internal `[[Extensible]]`   | `true`       | **`false`**           | **`false`** | **`false`** |
| Descriptor `configurable`   | `true`       | `true`                | **`false`** | **`false`** |
| Descriptor `writable`       | `true`       | `true`                | `true`      | **`false`** |
| **Add new properties?**     | ✅            | ❌                     | ❌           | ❌           |
| **Delete properties?**      | ✅            | ✅                     | ❌           | ❌           |
| **Modify property value?**  | ✅            | ✅                     | ✅           | ❌           |
| **Reconfigure descriptor?** | ✅            | ✅                     | ❌           | ❌           |

---

### Crucial Caveats & Interview Edge Cases

#### 1. All three methods are Shallow

Nested objects inside a frozen object remain mutable unless recursively frozen:

```javascript
const user = Object.freeze({
  name: "Sudhir",
  address: { city: "Pune" } // Nested object is NOT automatically frozen!
});

user.address.city = "Mumbai"; // ✅ Works! user.address is still mutable

```

To achieve deep immutability, you must implement a recursive freeze helper:

```javascript
function deepFreeze(obj) {
  Object.freeze(obj);
  Object.getOwnPropertyNames(obj).forEach((prop) => {
    if (
      obj[prop] !== null &&
      (typeof obj[prop] === "object" || typeof obj[prop] === "function") &&
      !Object.isFrozen(obj[prop])
    ) {
      deepFreeze(obj[prop]);
    }
  });
  return obj;
}

```

#### 2. Predicate Inspection Methods

JavaScript provides three corresponding predicate methods to check these states:

```javascript
Object.isExtensible(obj); // Returns false if preventExtensions, seal, or freeze was applied
Object.isSealed(obj);     // Returns true if !isExtensible AND all descriptors have configurable: false
Object.isFrozen(obj);     // Returns true if !isExtensible AND all data descriptors have configurable: false & writable: false

```

# **detect-undefined-object-property.md — Complete JavaScript Interview Guide**

Your notes cover several important JavaScript concepts. They connect particularly well in senior interviews: property existence, `undefined`, property descriptors, JSON serialization, and object immutability.

Below are the important corrections, practical examples, and interview questions to add.

## **1. Difference between&#x20;**`undefined`**&#x20;and a missing property**

Consider these three objects:

```javascript
const obj1 = { name: undefined };
const obj2 = {};
const obj3 = { name: null };

console.log(obj1.name); // undefined
console.log(obj2.name); // undefined
console.log(obj3.name); // null
```

The first two property accesses return the same value, but the objects are structurally different.

```javascript
console.log(Object.hasOwn(obj1, "name")); // true
console.log(Object.hasOwn(obj2, "name")); // false
console.log(Object.hasOwn(obj3, "name")); // true
```

**Best practice:** Use `Object.hasOwn()` when you need to distinguish an explicitly present property from a missing property.

### **Comparison**

| Expression                        | Explicit `undefined` | Missing property |
| --------------------------------- | -------------------- | ---------------- |
| `obj.name === undefined`          | true                 | true             |
| `typeof obj.name === "undefined"` | true                 | true             |
| `"name" in obj`                   | true                 | false            |
| `Object.hasOwn(obj, "name")`      | true                 | false            |

One important nuance: `in` also checks inherited properties.

## **2. Production-ready helper functions**

```javascript
// Property exists directly on object
function hasProperty(obj, key) {
  return Object.hasOwn(obj, key);
}

// Property exists and value is undefined
function hasExplicitUndefined(obj, key) {
  return Object.hasOwn(obj, key) &&
         obj[key] === undefined;
}

// Property does not exist, including inherited properties
function isMissing(obj, key) {
  return !(key in obj);
}
```

Example:

```javascript
const user = {
  name: undefined,
  age: 30
};

console.log(hasProperty(user, "name")); 
// true

console.log(hasExplicitUndefined(user, "name"));
// true

console.log(isMissing(user, "email"));
// true
```

For objects that may be `null` or `undefined`, validate the object before using these helpers.

## **3.&#x20;**`hasOwnProperty()`**&#x20;vs&#x20;**`Object.hasOwn()`

This is a common senior JavaScript interview question.

```javascript
const obj = Object.create(null);

obj.name = undefined;

// Throws TypeError:
// obj.hasOwnProperty("name");

console.log(Object.hasOwn(obj, "name"));
// true
```

Another example:

```javascript
const user = {
  hasOwnProperty: () => false,
  name: undefined
};

console.log(user.hasOwnProperty("name"));
// false

console.log(Object.hasOwn(user, "name"));
// true
```

`Object.hasOwn()` is the recommended modern approach (ES2022).

For older environments, use:

```javascript
Object.prototype.hasOwnProperty.call(user, "name");
```

## **4. JSON.stringify(): undefined, null, symbols, functions and other types**

This is an especially important interview topic.

### **Object serialization**

```javascript
const obj = {
  name: "Sudhir",
  age: undefined,
  salary: null,
  active: true,
  method: function () {},
  id: Symbol("id")
};

console.log(JSON.stringify(obj));
```

Output:

```javascript
{"name":"Sudhir","salary":null,"active":true}
```

### **Array serialization**

```javascript
const arr = [
  undefined,
  null,
  function () {},
  Symbol("id"),
  NaN,
  Infinity
];

console.log(JSON.stringify(arr));
```

Output:

```javascript
[null,null,null,null,null,null]
```

### **Serialization behavior summary**

| Value       | Object property | Array element | Standalone  |
| ----------- | --------------- | ------------- | ----------- |
| `undefined` | Omitted         | `null`        | `undefined` |
| `null`      | `null`          | `null`        | `"null"`    |
| Function    | Omitted         | `null`        | `undefined` |
| Symbol      | Omitted         | `null`        | `undefined` |
| `NaN`       | `null`          | `null`        | `"null"`    |
| `Infinity`  | `null`          | `null`        | `"null"`    |
| BigInt      | Throws          | Throws        | Throws      |

### **Important BigInt example**

```javascript
const obj = {
  id: 123n
};

JSON.stringify(obj);
// TypeError: Do not know how to serialize a BigInt
```

You can provide a replacer:

```javascript
const result = JSON.stringify(
  obj,
  (key, value) =>
    typeof value === "bigint"
      ? value.toString()
      : value
);

console.log(result);
// {"id":"123"}
```

Notice that BigInt is converted to a string, not a JSON number.

### **Symbol keys are different from symbol values**

```javascript
const id = Symbol("id");

const obj = {
  name: "Sudhir",
  [id]: 100
};

console.log(JSON.stringify(obj));
// {"name":"Sudhir"}
```

Symbol-keyed properties are ignored by `JSON.stringify()`, even when their values are ordinary strings or numbers.

## **5. Property descriptors: enumerable and configurable**

Consider:

```javascript
const user = {};

Object.defineProperty(user, "id", {
  value: 101,
  enumerable: false,
  configurable: true
});

Object.defineProperty(user, "name", {
  value: "Sudhir",
  enumerable: true,
  configurable: false
});
```

Now compare property-checking methods:

```javascript
console.log(Object.hasOwn(user, "id"));
// true

console.log("id" in user);
// true

console.log(Object.keys(user));
// ["name"]

console.log(Object.getOwnPropertyNames(user));
// ["id", "name"]

console.log(Reflect.ownKeys(user));
// ["id", "name"]
```

The distinction:

- `enumerable` controls whether a property participates in enumeration and enumerable-property copying.
- `configurable` controls whether a property can be deleted or reconfigured.
- Neither flag determines whether the property exists.

### **Interview trap: configurable does not mean writable**

```javascript
const obj = {};

Object.defineProperty(obj, "name", {
  value: "Sudhir",
  writable: true,
  configurable: false
});

obj.name = "Rahul";

console.log(obj.name);
// Rahul

delete obj.name;

console.log(Object.hasOwn(obj, "name"));
// true
```

The property is writable but not configurable.

## **6. Object.preventExtensions vs Object.seal vs Object.freeze**

**Increasing object restrictions**

**preventExtensions**

Add blocked

Cannot add properties. Existing properties can still be changed or deleted if their descriptors permit it.

**seal**

Add/delete blocked

Cannot add or delete properties. Writable data properties can still change.

**freeze**

Modification blocked

Cannot add, delete, or change data-property values through ordinary assignment.

### **Verify the descriptors**

```javascript
const user = {
  name: "Sudhir",
  age: 30
};

Object.freeze(user);

console.log(Object.getOwnPropertyDescriptor(user, "name"));

console.log(Object.isExtensible(user)); // false
console.log(Object.isSealed(user));     // true
console.log(Object.isFrozen(user));     // true
```

The descriptor becomes:

```javascript
{
  value: "Sudhir",
  writable: false,
  enumerable: true,
  configurable: false
}
```

**Important accessor-property exception:**

`Object.freeze()` does not disable the behavior of an existing setter.

```javascript
let internalValue = 10;

const obj = {
  get value() {
    return internalValue;
  },
  set value(newValue) {
    internalValue = newValue;
  }
};

Object.freeze(obj);

obj.value = 50;

console.log(obj.value);
// 50
```

The accessor descriptor is non-configurable, but its setter still executes.

## **7. Deep freeze implementation**

All three object restriction methods are shallow.

A nested object remains mutable:

```javascript
const user = Object.freeze({
  name: "Sudhir",
  address: {
    city: "Pune"
  }
});

user.address.city = "Mumbai";

console.log(user.address.city);
// Mumbai
```

A more robust deep-freeze implementation:

```javascript
function deepFreeze(obj, seen = new WeakSet()) {
  if (
    obj === null ||
    (typeof obj !== "object" &&
     typeof obj !== "function") ||
    seen.has(obj)
  ) {
    return obj;
  }

  seen.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    const descriptor =
      Object.getOwnPropertyDescriptor(obj, key);

    if (descriptor && "value" in descriptor) {
      deepFreeze(descriptor.value, seen);
    }
  }

  return Object.freeze(obj);
}
```

This version:

- Supports circular references.
- Supports symbol properties.
- Traverses own data-property values.
- Does not invoke getters while traversing.

Note that freezing a `Map` or `Set` does not prevent their internal entries from changing. Special collections need additional handling if true deep immutability is required.

## **8. Practical interview challenges**

Try these without running the code first.

**Test your understanding**

0/5 revealed

**1. What is the output?**

const obj = { a: undefined };\
console.log("a" in obj);\
console.log(Object.keys(obj));

Reveal answer

**2. What is the output?**

const parent = { age: undefined };\
const child = Object.create(parent);\
console.log(child.age === undefined);\
console.log(Object.hasOwn(child, "age"));\
console.log("age" in child);

Reveal answer

**3. What is the output?**

const obj = { a: NaN, b: Infinity, c: null };\
console.log(JSON.stringify(obj));

Reveal answer

**4. What happens?**

const obj = Object.freeze({ nested: { x: 1 } });\
obj.nested.x = 2;\
console.log(obj.nested.x);

Reveal answer

**5. What happens?**

const obj = {};\
Object.defineProperty(obj, "x", { value: 1 });\
console.log(Object.keys(obj));\
console.log(Object.hasOwn(obj, "x"));

Reveal answer

## **9. Additional senior-level interview questions**

1. What is the difference between `Object.hasOwn()` and the `in` operator?
2. Can a property exist with a value of `undefined` and still be non-enumerable?
3. Can a non-configurable property be writable?
4. Can a frozen object contain mutable nested objects?
5. Why does `JSON.stringify()` ignore symbol-keyed properties?
6. How does a JSON replacer function work?
7. Why does `Object.freeze()` not make a `Map` immutable?
8. What happens when you freeze an object with getters and setters?
9. How do property descriptors affect object spread?
10. How would you distinguish a missing API field from a field explicitly set to `null`?

**Senior React interview takeaway:** When processing API responses, configuration objects, and React state, distinguish between a missing property, an explicit `undefined`, and `null`. They can represent different application states and should not automatically be treated as equivalent.

# **10 Advanced JavaScript Interview Questions — Answers with Examples**

These questions cover JavaScript property descriptors, object reflection, JSON serialization, immutability, and practical API handling.

## **1. What is the difference between&#x20;**`Object.hasOwn()`**&#x20;and the&#x20;**`in`**&#x20;operator?**

Both check whether a property exists, but they differ in how they handle the prototype chain.

- `Object.hasOwn()` checks only properties directly defined on the object.
- `in` checks both own properties and inherited properties.

**Example:**

```javascript
const parent = {
  role: "Admin"
};

const child = Object.create(parent);

child.name = "Sudhir";

console.log(Object.hasOwn(child, "name"));
// true

console.log(Object.hasOwn(child, "role"));
// false

console.log("name" in child);
// true

console.log("role" in child);
// true
```

| Feature                           | `Object.hasOwn()` | `in` |
| --------------------------------- | ----------------- | ---- |
| Own properties                    | Yes               | Yes  |
| Inherited properties              | No                | Yes  |
| Checks value                      | No                | No   |
| Works with null-prototype objects | Yes               | Yes  |

**Interview takeaway:** Use `Object.hasOwn()` when validating API fields or checking whether an object directly contains a property. Use `in` when inherited properties should count.

## **2. Can a property exist with a value of&#x20;**`undefined`**&#x20;and still be non-enumerable?**

**Yes.** Property existence, property value, and enumerability are independent concepts.

```javascript
const user = {};

Object.defineProperty(user, "email", {
  value: undefined,
  writable: true,
  enumerable: false,
  configurable: true
});

console.log(user.email);
// undefined

console.log(Object.hasOwn(user, "email"));
// true

console.log("email" in user);
// true

console.log(Object.keys(user));
// []

console.log(Object.getOwnPropertyNames(user));
// ["email"]
```

The property exists, but it is hidden from enumerable-property methods.

**Interview takeaway:** `Object.keys()` cannot be used to determine whether all properties exist because it ignores non-enumerable properties.

## **3. Can a non-configurable property be writable?**

**Yes.** `configurable` and `writable` control different things.

```javascript
const user = {};

Object.defineProperty(user, "name", {
  value: "Sudhir",
  writable: true,
  enumerable: true,
  configurable: false
});

user.name = "Rahul";

console.log(user.name);
// Rahul

console.log(Object.getOwnPropertyDescriptor(user, "name"));
```

Output:

```javascript
{
  value: "Rahul",
  writable: true,
  enumerable: true,
  configurable: false
}
```

However, deleting the property fails:

```javascript
console.log(delete user.name);
// false (in non-strict mode)

console.log(Object.hasOwn(user, "name"));
// true
```

You can also change `writable` from `true` to `false` while `configurable` is false, but cannot change it back to `true`.

**Interview takeaway:**

- `writable`: Can the property's value change?
- `configurable`: Can the property be deleted or reconfigured?

## **4. Can a frozen object contain mutable nested objects?**

**Yes.** `Object.freeze()` performs shallow freezing, not deep freezing.

```javascript
const user = Object.freeze({
  name: "Sudhir",
  address: {
    city: "Pune"
  }
});

user.address.city = "Mumbai";

console.log(user.address.city);
// Mumbai
```

The outer object is frozen, but the nested `address` object is not.

```javascript
console.log(Object.isFrozen(user));
// true

console.log(Object.isFrozen(user.address));
// false
```

To freeze nested objects, use a recursive helper:

```javascript
function deepFreeze(obj, seen = new WeakSet()) {
  if (
    obj === null ||
    (typeof obj !== "object" && typeof obj !== "function") ||
    seen.has(obj)
  ) {
    return obj;
  }

  seen.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    const descriptor =
      Object.getOwnPropertyDescriptor(obj, key);

    if (descriptor && "value" in descriptor) {
      deepFreeze(descriptor.value, seen);
    }
  }

  return Object.freeze(obj);
}
```

This handles circular references and symbol-keyed properties, but does not make `Map` and `Set` entries immutable.

**Interview takeaway:** Freezing an object does not automatically freeze its nested objects.

## **5. Why does&#x20;**`JSON.stringify()`**&#x20;ignore symbol-keyed properties?**

JSON object keys must be strings. Symbol-keyed properties are therefore excluded from JSON serialization.

```javascript
const id = Symbol("id");

const user = {
  name: "Sudhir",
  age: 30,
  [id]: 101
};

console.log(JSON.stringify(user));
```

Output:

```javascript
{"name":"Sudhir","age":30}
```

Even if the symbol property's value is a normal string, it is ignored.

```javascript
const obj = {};

obj[Symbol("secret")] = "hello";

console.log(JSON.stringify(obj));
// {}
```

To inspect symbol properties, use:

```javascript
console.log(Object.getOwnPropertySymbols(user));
console.log(Reflect.ownKeys(user));
```

**Interview takeaway:** `JSON.stringify()` serializes enumerable own string-keyed properties, not symbol-keyed properties.

## **6. How does a JSON replacer function work?**

A replacer function allows you to customize the serialization of values before they become JSON.

It receives two arguments:

- `key`: The current property key.
- `value`: The current property value.

### **Example 1: Convert undefined into null**

```javascript
const user = {
  name: "Sudhir",
  age: undefined,
  city: "Pune"
};

const result = JSON.stringify(
  user,
  (key, value) => {
    return value === undefined ? null : value;
  }
);

console.log(result);
```

Output:

```javascript
{"name":"Sudhir","age":null,"city":"Pune"}
```

### **Example 2: Remove sensitive fields**

```javascript
const user = {
  name: "Sudhir",
  email: "user@example.com",
  password: "secret123",
  age: 30
};

const result = JSON.stringify(
  user,
  (key, value) => {
    if (key === "password") {
      return undefined;
    }

    return value;
  }
);

console.log(result);
```

Output:

```javascript
{"name":"Sudhir","email":"user@example.com","age":30}
```

### **Example 3: Convert BigInt into a string**

```javascript
const data = {
  id: 123n
};

const result = JSON.stringify(
  data,
  (key, value) =>
    typeof value === "bigint"
      ? value.toString()
      : value
);

console.log(result);
// {"id":"123"}
```

**Important:** Returning `undefined` from the replacer omits an object property or produces `null` for an array element.

**Interview takeaway:** Replacers are useful for filtering sensitive fields, converting unsupported values, and customizing API serialization.

## **7. Why does&#x20;**`Object.freeze()`**&#x20;not make a Map immutable?**

`Object.freeze()` freezes the ordinary properties of a `Map` object, but it does not freeze the Map's internal collection of entries.

```javascript
const map = new Map();

map.set("name", "Sudhir");

Object.freeze(map);

map.set("age", 30);

console.log(map.get("age"));
// 30
```

Why?

A `Map` stores its entries in internal collection state, not ordinary own object properties.

Freezing the object does not disable `Map.prototype.set()`, `delete()`, or `clear()`.

### **One possible read-only wrapper**

```javascript
function readonlyMap(source) {
  const map = new Map(source);

  return Object.freeze({
    get: key => map.get(key),
    has: key => map.has(key),
    entries: () => map.entries(),
    keys: () => map.keys(),
    values: () => map.values(),
    get size() {
      return map.size;
    }
  });
}

const data = readonlyMap([
  ["name", "Sudhir"]
]);

console.log(data.get("name"));
// Sudhir

console.log(data.set);
// undefined
```

This exposes no mutation methods, but it is a read-only interface rather than a universal immutable Map. For example, returned nested objects may still be mutable.

**Interview takeaway:** `Object.freeze()` does not freeze internal state maintained by built-in collections such as `Map` and `Set`.

## **8. What happens when you freeze an object with getters and setters?**

Freezing an accessor property makes its descriptor non-configurable, but does not remove or disable its getter and setter functions.

```javascript
let internalValue = 10;

const user = {
  get value() {
    return internalValue;
  },

  set value(newValue) {
    internalValue = newValue;
  }
};

Object.freeze(user);

user.value = 50;

console.log(user.value);
// 50
```

Why does this work?

Accessor descriptors have:

- `get`
- `set`
- `enumerable`
- `configurable`

They do not have a `writable` property.

Freezing prevents replacing or removing the accessor, but its setter can still execute.

Inspect the descriptor:

```javascript
console.log(
  Object.getOwnPropertyDescriptor(user, "value")
);
```

Output:

```javascript
{
  get: [Function: get],
  set: [Function: set],
  enumerable: true,
  configurable: false
}
```

**Interview takeaway:** `Object.freeze()` prevents reconfiguration of accessors, not the execution of existing setters.

## **9. How do property descriptors affect object spread?**

Object spread copies only the source object's own enumerable properties, including enumerable symbol properties.

However, it does not preserve the original property descriptors.

### **Example: Non-enumerable property**

```javascript
const user = {};

Object.defineProperty(user, "id", {
  value: 101,
  enumerable: false
});

user.name = "Sudhir";

const copy = { ...user };

console.log(copy);
// { name: "Sudhir" }
```

The non-enumerable `id` property is ignored.

### **Example: Read-only property**

```javascript
const user = {};

Object.defineProperty(user, "name", {
  value: "Sudhir",
  writable: false,
  enumerable: true,
  configurable: false
});

const copy = { ...user };

console.log(copy.name);
// Sudhir

console.log(
  Object.getOwnPropertyDescriptor(copy, "name")
);
```

Output:

```javascript
{
  value: "Sudhir",
  writable: true,
  enumerable: true,
  configurable: true
}
```

The copied property has ordinary writable, enumerable, and configurable defaults.

### **Example: Getter property**

```javascript
const user = {
  get fullName() {
    return "Sudhir Jedhe";
  }
};

const copy = { ...user };

console.log(copy.fullName);
// Sudhir Jedhe

console.log(
  Object.getOwnPropertyDescriptor(copy, "fullName")
);
```

The getter is invoked during copying, and its returned value becomes a regular data property in the copy.

**Interview takeaway:** Object spread performs a shallow copy of own enumerable properties. It does not preserve property descriptors, getters, setters, or prototypes.

## **10. How would you distinguish a missing API field from a field explicitly set to null?**

This is a common real-world API integration scenario.

Imagine an API returns:

```javascript
const response1 = {
  name: "Sudhir",
  email: null
};

const response2 = {
  name: "Sudhir"
};
```

These responses have different meanings:

- `email: null`: The field exists, but the API explicitly provided a null value.
- Missing `email`: The API did not provide the field.

### **Recommended implementation**

```javascript
function getFieldStatus(obj, key) {
  if (!Object.hasOwn(obj, key)) {
    return "MISSING";
  }

  if (obj[key] === null) {
    return "NULL";
  }

  if (obj[key] === undefined) {
    return "UNDEFINED";
  }

  return "VALUE";
}
```

Usage:

```javascript
console.log(getFieldStatus(response1, "email"));
// NULL

console.log(getFieldStatus(response2, "email"));
// MISSING

console.log(
  getFieldStatus({ email: undefined }, "email")
);
// UNDEFINED

console.log(
  getFieldStatus({ email: "test@example.com" }, "email")
);
// VALUE
```

### **Real-world React example**

Suppose an update API uses three different meanings:

| API value     | Possible meaning      |
| ------------- | --------------------- |
| Missing field | Keep existing value   |
| `null`        | Clear existing value  |
| Actual value  | Update existing value |

You can implement this distinction:

```javascript
function updateEmail(user, payload) {
  if (!Object.hasOwn(payload, "email")) {
    return user;
  }

  return {
    ...user,
    email: payload.email
  };
}
```

Example:

```javascript
const user = {
  name: "Sudhir",
  email: "old@example.com"
};

console.log(updateEmail(user, {}));
// Original email remains unchanged

console.log(updateEmail(user, { email: null }));
// Email becomes null

console.log(
  updateEmail(user, { email: "new@example.com" })
);
// Email is updated
```

This is especially useful in PATCH APIs, form updates, configuration merging, and partial state updates.

**Interview takeaway:** Never use only `payload.email === undefined` when you need to distinguish a missing field from an explicitly present field.

## **Final revision table**

| #   | Concept                     | Key point                                               |
| --- | --------------------------- | ------------------------------------------------------- |
| 1   | `Object.hasOwn` vs `in`     | Own vs inherited properties                             |
| 2   | Undefined + non-enumerable  | Property can exist but be hidden from enumeration       |
| 3   | Non-configurable + writable | Value can change even when deletion is blocked          |
| 4   | Frozen nested objects       | Freeze is shallow                                       |
| 5   | Symbol serialization        | Symbol keys are ignored by JSON                         |
| 6   | JSON replacer               | Customize serialization                                 |
| 7   | Frozen Map                  | Internal entries remain mutable                         |
| 8   | Frozen accessors            | Existing setters can still execute                      |
| 9   | Object spread               | Does not preserve descriptors                           |
| 10  | API field validation        | Distinguish missing, null, undefined, and actual values |

**Senior developer interview tip:** Questions 7, 8, 9, and 10 are particularly useful for demonstrating deeper JavaScript knowledge because they test behavior that is easy to misunderstand when relying only on basic object operations.
