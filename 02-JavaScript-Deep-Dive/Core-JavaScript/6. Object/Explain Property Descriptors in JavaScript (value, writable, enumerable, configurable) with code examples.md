***Explain Property Descriptors in JavaScript (value, writable, enumerable, configurable) with code examples.md***

In JavaScript, object properties are not just simple key-value pairs. Under the hood, every property is backed by an internal record called a **Property Descriptor**.

A Property Descriptor is a configuration object that defines the exact behavior of a property—whether it can be overwritten, looped over, or deleted.

---

## The Four Attributes of a Data Descriptor

When you define a standard property (e.g., `obj.key = 'value'`), JavaScript creates a **Data Descriptor** containing four attributes:

| Attribute          | Type      | Default (via `defineProperty`) | Default (via Direct Assignment) | Description                                                                                       |
| ------------------ | --------- | ------------------------------ | ------------------------------- | ------------------------------------------------------------------------------------------------- |
| **`value`**        | `any`     | `undefined`                    | Assigned value                  | The actual value stored in the property.                                                          |
| **`writable`**     | `boolean` | `false`                        | `true`                          | Controls whether the property's value can be changed using an assignment operator (`=`).          |
| **`enumerable`**   | `boolean` | `false`                        | `true`                          | Controls whether the property shows up during loops (`for...in`) or inspection (`Object.keys()`). |
| **`configurable`** | `boolean` | `false`                        | `true`                          | Controls whether the property can be **deleted** or its descriptor attributes modified.           |

> ⚠️ **Crucial Default Difference:** When properties are created via direct assignment (`obj.a = 1`), `writable`, `enumerable`, and `configurable` default to `true`. When created using `Object.defineProperty()`, unspecified attributes default to `false`!

---

## Inspecting Descriptors: `Object.getOwnPropertyDescriptor`

You can inspect the property descriptor of any own property using `Object.getOwnPropertyDescriptor()`:

```javascript
const user = { name: 'Alice' };

const descriptor = Object.getOwnPropertyDescriptor(user, 'name');
console.log(descriptor);
/* Output:
{
  value: 'Alice',
  writable: true,
  enumerable: true,
  configurable: true
}
*/

```

---

## Detailed Breakdown of Attributes

### 1. `writable` (Can the value be changed?)

When `writable` is set to `false`, attempting to reassign the property value will fail. In non-strict mode, it fails silently; in strict mode (`'use strict'`), it throws a `TypeError`.

```javascript
'use strict';

const config = {};

Object.defineProperty(config, 'API_URL', {
  value: 'https://api.example.com',
  writable: false,     // Read-only!
  enumerable: true,
  configurable: true
});

console.log(config.API_URL); // "https://api.example.com"

// Attempting to overwrite:
config.API_URL = 'https://hacked.com'; 
// ❌ TypeError: Cannot assign to read only property 'API_URL' of object '#<Object>'

```

---

### 2. `enumerable` (Does it show up in loops?)

When `enumerable` is set to `false`, the property becomes "hidden" from standard iteration mechanisms like `for...in` loops, `Object.keys()`, and `JSON.stringify()`. However, it can still be accessed directly via `obj.key` or inspected using `Object.getOwnPropertyNames()`.

```javascript
const user = { username: 'alice99' };

// Define a hidden ID property
Object.defineProperty(user, 'internalId', {
  value: 'USR-891023',
  enumerable: false, // Hidden from enumeration!
  writable: true,
  configurable: true
});

console.log(user.internalId); // "USR-891023" (Direct access still works!)

// Iteration behavior:
console.log(Object.keys(user)); // ['username'] (internalId is ignored)

for (let key in user) {
  console.log(key); // Outputs ONLY 'username'
}

console.log(JSON.stringify(user)); // '{"username":"alice99"}' (internalId is omitted)

```

---

### 3. `configurable` (Can it be deleted or reconfigured?)

The `configurable` attribute is the "lock" on the property descriptor itself. When `configurable` is `false`:

1. The property **cannot be deleted** using the `delete` operator.
2. The property descriptor attributes **cannot be modified** (except changing `writable` from `true` to `false`).
3. The property type cannot be converted between a Data Descriptor and an Accessor Descriptor (getter/setter).

```javascript
'use strict';

const database = {};

Object.defineProperty(database, 'connectionString', {
  value: 'postgres://localhost:5432',
  writable: true,
  enumerable: true,
  configurable: false // Cannot be deleted or reconfigured!
});

// A. Attempting to delete:
delete database.connectionString;
// ❌ TypeError: Cannot delete property 'connectionString' of #<Object>

// B. Attempting to reconfigure descriptor:
Object.defineProperty(database, 'connectionString', {
  enumerable: false
});
// ❌ TypeError: Cannot redefine property: connectionString

```

---

## Accessor Descriptors (Getters and Setters)

Instead of a `value` and `writable` attribute, a property can be defined as an **Accessor Descriptor** using `get` and `set` functions.

```javascript
const account = {
  _balance: 1000
};

Object.defineProperty(account, 'formattedBalance', {
  get() {
    return `$${this._balance.toFixed(2)}`;
  },
  set(amount) {
    if (amount < 0) throw new Error('Balance cannot be negative');
    this._balance = amount;
  },
  enumerable: true,
  configurable: true
  // Note: 'value' and 'writable' CANNOT be present on an Accessor Descriptor!
});

console.log(account.formattedBalance); // "$1000.00"

account.formattedBalance = 2500;
console.log(account._balance); // 2500

```

---

## Object-Level Freeze & Seal Methods

JavaScript provides higher-level helper methods that modify descriptors across an entire object at once:

| Method                              | Can add new properties? | Can delete properties? (`configurable: false`) | Can modify values? (`writable: false`) |
| ----------------------------------- | ----------------------- | ---------------------------------------------- | -------------------------------------- |
| **`Object.preventExtensions(obj)`** | ❌ No                    | ✅ Yes                                          | ✅ Yes                                  |
| **`Object.seal(obj)`**              | ❌ No                    | ❌ **No** (Sets all `configurable: false`)      | ✅ Yes                                  |
| **`Object.freeze(obj)`**            | ❌ No                    | ❌ **No** (Sets all `configurable: false`)      | ❌ **No** (Sets all `writable: false`)  |

### Example: `Object.freeze()` in Action

```javascript
const immutableConfig = Object.freeze({
  env: 'production',
  port: 8080
});

// Inspecting descriptors after freezing:
console.log(Object.getOwnPropertyDescriptor(immutableConfig, 'env'));
/* Output:
{
  value: 'production',
  writable: false,      <-- Set to false automatically
  enumerable: true,
  configurable: false   <-- Set to false automatically
}
*/

```

---

## Summary Reference Table

| Goal                         | `value` / `get` / `set` | `writable` | `enumerable` | `configurable` |
| ---------------------------- | ----------------------- | ---------- | ------------ | -------------- |
| **Standard Property**        | Defined                 | `true`     | `true`       | `true`         |
| **Read-Only Constant**       | Defined                 | `false`    | `true`       | `false`        |
| **Hidden Metadata Key**      | Defined                 | `true`     | `false`      | `true`         |
| **Locked Computed Property** | `get` / `set`           | N/A        | `true`       | `false`        |

# `property-descriptors.md`**&#x20;– JavaScript Property Descriptors**

Your explanation is accurate and covers the four main attributes. For senior JavaScript interviews, let's extend it with practical examples, descriptor edge cases, inheritance, object immutability, and common interview traps.

## **1. What is a Property Descriptor?**

A property descriptor defines the behavior of an object's property.

JavaScript has two types of property descriptors:

1. **Data Descriptor:** Contains `value` and `writable`.
2. **Accessor Descriptor:** Contains `get` and `set`.

Both types can have `enumerable` and `configurable`.

**Data Descriptor**

```javascript
{
  value: "John",
  writable: true,
  enumerable: true,
  configurable: true
}
```

**Accessor Descriptor**

```javascript
{
  get() { return this._name; },
  set(value) { this._name = value; },
  enumerable: true,
  configurable: true
}
```

## **2. Four property attributes**

| Attribute      | Purpose                                | When false                            |
| -------------- | -------------------------------------- | ------------------------------------- |
| `value`        | Stores property value                  | Not applicable                        |
| `writable`     | Allows value assignment                | Cannot assign a new value             |
| `enumerable`   | Controls property enumeration          | Hidden from standard enumeration      |
| `configurable` | Allows deletion and descriptor changes | Cannot normally delete or reconfigure |

### **Direct assignment vs Object.defineProperty()**

```javascript
const user = {};

user.name = "John";

Object.defineProperty(user, "age", {
  value: 30,
});

console.log(
  Object.getOwnPropertyDescriptor(user, "name")
);

console.log(
  Object.getOwnPropertyDescriptor(user, "age")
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

{
  value: 30,
  writable: false,
  enumerable: false,
  configurable: false
}
```

**Interview point:** When using `Object.defineProperty()`, unspecified descriptor attributes default to `false`.

## **3. Understanding writable**

```javascript
"use strict";

const user = {};

Object.defineProperty(user, "name", {
  value: "John",
  writable: false,
  enumerable: true,
  configurable: true,
});

console.log(user.name); // John

user.name = "David"; // TypeError
```

Changing `writable` to `false` prevents assignment to the property.

However, this does not make nested objects immutable.

```javascript
"use strict";

const user = {};

Object.defineProperty(user, "address", {
  value: { city: "Pune" },
  writable: false,
});

user.address.city = "Mumbai";

console.log(user.address.city); // Mumbai
```

Why? Because `writable: false` prevents replacing the object reference, not modifying the referenced object.

## **4. Understanding enumerable**

An enumerable property appears in common object enumeration methods.

```javascript
const user = {
  name: "John",
};

Object.defineProperty(user, "password", {
  value: "secret",
  enumerable: false,
});

console.log(Object.keys(user));
// ["name"]

console.log(Object.values(user));
// ["John"]

console.log(Object.entries(user));
// [["name", "John"]]

console.log(user.password);
// secret

console.log(Object.getOwnPropertyNames(user));
// ["name", "password"]
```

### **Which methods respect enumerable?**

| Method                         | Own properties | Inherited properties | Non-enumerable properties |
| ------------------------------ | -------------- | -------------------- | ------------------------- |
| `Object.keys()`                | Yes            | No                   | No                        |
| `Object.values()`              | Yes            | No                   | No                        |
| `Object.entries()`             | Yes            | No                   | No                        |
| `for...in`                     | Yes            | Yes                  | No                        |
| `Object.getOwnPropertyNames()` | Yes            | No                   | Yes                       |
| `Reflect.ownKeys()`            | Yes            | No                   | Yes                       |

`Object.keys()`, `Object.values()`, and `Object.entries()` also ignore symbol-keyed properties.

## **5. Understanding configurable**

The `configurable` attribute controls whether a property can be deleted or reconfigured.

```javascript
"use strict";

const user = {};

Object.defineProperty(user, "id", {
  value: 101,
  writable: true,
  enumerable: true,
  configurable: false,
});

delete user.id; // TypeError
```

### **Important exception: writable can change from true to false**

```javascript
const user = {};

Object.defineProperty(user, "age", {
  value: 25,
  writable: true,
  configurable: false,
});

Object.defineProperty(user, "age", {
  writable: false,
});

console.log(user.age); // 25
```

This is allowed.

But changing it back is not:

```javascript
Object.defineProperty(user, "age", {
  writable: true,
}); // TypeError
```

When `configurable` is false, you cannot:

- Change `enumerable`.
- Change `configurable` back to true.
- Change a data descriptor into an accessor descriptor.
- Change the value of a non-writable data property to a different value.
- Change `writable` from false to true.

There are limited compatible redefinitions allowed, such as setting the same value again.

## **6. Accessor descriptors – Getters and setters**

Accessor descriptors allow you to control how values are read and updated.

```javascript
const user = {
  _name: "John",
};

Object.defineProperty(user, "name", {
  get() {
    return this._name;
  },

  set(value) {
    if (typeof value !== "string") {
      throw new TypeError("Name must be a string");
    }

    this._name = value;
  },

  enumerable: true,
  configurable: true,
});

console.log(user.name); // John

user.name = "David";

console.log(user.name); // David
```

Notice that accessor descriptors use `get` and `set`, not `value` and `writable`.

You cannot combine the two descriptor types in one descriptor.

## **7. Object.preventExtensions() vs seal() vs freeze()**

These methods operate at the object level.

| Behavior               | preventExtensions                           | seal             | freeze     |
| ---------------------- | ------------------------------------------- | ---------------- | ---------- |
| Add properties         | No                                          | No               | No         |
| Delete properties      | Yes, if configurable                        | No               | No         |
| Change writable values | Yes, if writable                            | Yes, if writable | No         |
| Change descriptors     | Generally yes, within existing restrictions | Restricted       | Restricted |
| Prevent extensions     | Yes                                         | Yes              | Yes        |

### **Example**

```javascript
const user = {
  name: "John",
  age: 25,
};

Object.preventExtensions(user);

user.age = 30; // Allowed
user.city = "Pune"; // Fails in strict mode
delete user.name; // Allowed
```

```javascript
const user = {
  name: "John",
  age: 25,
};

Object.seal(user);

user.age = 30; // Allowed
delete user.name; // Fails in strict mode
user.city = "Pune"; // Fails in strict mode
```

```javascript
const user = {
  name: "John",
  age: 25,
};

Object.freeze(user);

user.age = 30; // Fails in strict mode
delete user.name; // Fails in strict mode
user.city = "Pune"; // Fails in strict mode
```

### **Important: Freeze is shallow**

```javascript
const user = Object.freeze({
  name: "John",
  address: {
    city: "Pune",
  },
});

user.address.city = "Mumbai";

console.log(user.address.city); // Mumbai
```

`Object.freeze()` does not recursively freeze nested objects.

## **8. Practical example: Creating read-only configuration**

Suppose an application contains configuration values that should not be overwritten accidentally.

```javascript
const config = {};

Object.defineProperties(config, {
  API_URL: {
    value: "https://api.example.com",
    writable: false,
    enumerable: true,
    configurable: false,
  },

  APP_VERSION: {
    value: "1.0.0",
    writable: false,
    enumerable: true,
    configurable: false,
  },
});

console.log(config.API_URL);
console.log(Object.keys(config));
```

Output:

```javascript
https://api.example.com

["API_URL", "APP_VERSION"]
```

`Object.defineProperties()` allows you to define multiple properties in one operation.

## **9. Important descriptor APIs**

| API                                  | Purpose                                                   |
| ------------------------------------ | --------------------------------------------------------- |
| `Object.defineProperty()`            | Define or modify one property                             |
| `Object.defineProperties()`          | Define multiple properties                                |
| `Object.getOwnPropertyDescriptor()`  | Inspect one property                                      |
| `Object.getOwnPropertyDescriptors()` | Inspect all own properties                                |
| `Object.getOwnPropertyNames()`       | Get all own string property names                         |
| `Reflect.ownKeys()`                  | Get all own string and symbol keys                        |
| `Object.preventExtensions()`         | Prevent adding properties                                 |
| `Object.seal()`                      | Prevent adding and deleting properties                    |
| `Object.freeze()`                    | Prevent adding, deleting, and ordinary data-value changes |

### **Inspect all descriptors**

```javascript
const user = {
  name: "John",
  age: 30,
};

console.log(
  Object.getOwnPropertyDescriptors(user)
);
```

## **10. Senior interview questions**

**Interview revision**

12/12 answered

1\. What are the two types of property descriptors?

Data descriptors use value and writable. Accessor descriptors use get and set. Both can have enumerable and configurable.

2\. What are the default attributes of Object.defineProperty()?

Unspecified value defaults to undefined, and writable, enumerable, and configurable default to false for a newly created data property.

3\. What happens when writable is false?

Assignment cannot replace the property's value. Strict mode throws TypeError; non-strict assignment generally fails silently.

4\. Can you delete a property when configurable is false?

No. In strict mode delete throws TypeError; in non-strict mode it returns false.

5\. Can writable change from true to false when configurable is false?

Yes. This is a specifically permitted descriptor transition.

6\. Can writable change from false to true when configurable is false?

No.

7\. What is the difference between enumerable false and configurable false?

Enumerable controls visibility in standard enumeration. Configurable controls deletion and descriptor reconfiguration.

8\. Does Object.freeze() perform a deep freeze?

No. It freezes only the object's own properties. Nested objects remain mutable unless frozen separately.

9\. Can an accessor property have writable?

No. Accessor descriptors use get and set instead of value and writable.

10\. What is the difference between Object.keys() and Reflect.ownKeys()?

Object.keys() returns own enumerable string keys. Reflect.ownKeys() returns all own string and symbol keys, including non-enumerable ones.

11\. Does Object.assign() preserve property descriptors?

No. It copies enumerable own properties by reading their values and assigning them to the target. Use Object.defineProperties() with Object.getOwnPropertyDescriptors() when descriptor preservation is needed.

12\. Can you modify a frozen object's nested properties?

Yes, if the nested objects themselves are not frozen. Object.freeze() is shallow.

Hide all answers

## **11. Final interview cheat sheet**

| Attribute      | Interview keyword            |
| -------------- | ---------------------------- |
| `value`        | Actual property data         |
| `writable`     | Assignment permission        |
| `enumerable`   | Visibility during iteration  |
| `configurable` | Deletion and reconfiguration |

**Remember these three distinctions:**

1. `writable: false` does not mean the property cannot be deleted.
2. `enumerable: false` does not mean the property cannot be accessed.
3. `Object.freeze()` does not mean nested objects are immutable.

These distinctions are particularly useful in senior JavaScript interviews involving object immutability, API data handling, and JavaScript internals.
