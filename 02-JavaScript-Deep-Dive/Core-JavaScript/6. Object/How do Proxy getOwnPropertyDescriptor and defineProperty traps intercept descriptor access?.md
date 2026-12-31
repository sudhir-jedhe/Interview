***How do Proxy getOwnPropertyDescriptor and defineProperty traps intercept descriptor access?.md***

JavaScript `Proxy` objects allow you to intercept and customize low-level engine operations using handler traps. The **`getOwnPropertyDescriptor`** and **`defineProperty`** traps specifically intercept the internal ECMAScript methods `[[GetOwnProperty]]` and `[[DefineOwnProperty]]`.

---

### 1. The `getOwnPropertyDescriptor` Trap

This trap intercepts operations that retrieve a property descriptor from an object.

#### Triggered By

* `Object.getOwnPropertyDescriptor(proxy, prop)`
* `Reflect.getOwnPropertyDescriptor(proxy, prop)`
* `Object.getOwnPropertyDescriptors(proxy)`

#### Signature

```javascript
handler.getOwnPropertyDescriptor(target, prop)

```

* **Return Value:** Must return either a **valid property descriptor object** (`{ value, writable, enumerable, configurable }` or `{ get, set, enumerable, configurable }`) or **`undefined`** if the property does not exist.

#### Example: Virtual Property Descriptor Masking

```javascript
const target = { _secretKey: 'xyz-123', visibleData: 'Public Info' };

const proxy = new Proxy(target, {
  getOwnPropertyDescriptor(target, prop) {
    if (prop.startsWith('_')) {
      // Hide private keys from reflection tools/spread
      return undefined;
    }
    // Forward standard descriptor for other properties
    return Reflect.getOwnPropertyDescriptor(target, prop);
  },
});

console.log(Object.getOwnPropertyDescriptor(proxy, '_secretKey'));
// undefined

console.log(Object.getOwnPropertyDescriptor(proxy, 'visibleData'));
// { value: 'Public Info', writable: true, enumerable: true, configurable: true }

```

---

### 2. The `defineProperty` Trap

This trap intercepts operations that declare or modify properties and their descriptors.

#### Triggered By

* `Object.defineProperty(proxy, prop, descriptor)`
* `Reflect.defineProperty(proxy, prop, descriptor)`
* Direct assignment `proxy.prop = val` *(when no existing setter is present, the engine calls `[[DefineOwnProperty]]` under the hood)*

#### Signature

```javascript
handler.defineProperty(target, prop, descriptor)

```

* **Return Value:** Must return a **boolean** (`true` if defined successfully, `false` otherwise). In strict mode, returning `false` causes a `TypeError`.

#### Example: Enforcing Validation & Read-Only Locks

```javascript
const target = {};

const proxy = new Proxy(target, {
  defineProperty(target, prop, descriptor) {
    // 1. Enforce data validation rules
    if (prop === 'age') {
      if (typeof descriptor.value !== 'number' || descriptor.value < 0) {
        throw new TypeError('Age must be a positive number');
      }
    }

    // 2. Force certain properties to always be non-enumerable
    if (prop.startsWith('meta_')) {
      descriptor.enumerable = false;
    }

    // 3. Delegate definition to the actual target
    return Reflect.defineProperty(target, prop, descriptor);
  },
});

// Valid definition
Object.defineProperty(proxy, 'age', { value: 25, configurable: true });
console.log(proxy.age); // 25

// Invalid definition
// Object.defineProperty(proxy, 'age', { value: -5 });
// ❌ TypeError: Age must be a positive number

```

---

### 3. Critical Invariant Rules (Engine Safeguards)

To maintain JavaScript language integrity, the runtime enforces strict **invariants** on these traps. Violating an invariant will immediately throw a `TypeError`.

| Trap                           | Invariant Rule                                                                                                                        | Violation Example                                                                                   |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **`getOwnPropertyDescriptor`** | Cannot report a property as **non-existent** (`undefined`) if it exists as a **non-configurable** property on the target.             | Returning `undefined` for a property on an `Object.freeze(target)` object.                          |
| **`getOwnPropertyDescriptor`** | Cannot report a property as **non-configurable** unless it actually exists as non-configurable on the target.                         | Synthesizing `{ value: 10, configurable: false }` for a property that doesn't exist on `target`.    |
| **`defineProperty`**           | Cannot add a property if the target is **non-extensible** (`Object.preventExtensions(target)`).                                       | Returning `true` when defining a new prop on a sealed/frozen target.                                |
| **`defineProperty`**           | Cannot define a property as **non-configurable** unless it already exists as non-configurable or is successfully written to `target`. | Returning `true` without calling `Reflect.defineProperty` with `configurable: false` on the target. |

```javascript
const lockedTarget = {};
Object.defineProperty(lockedTarget, 'id', {
  value: 42,
  configurable: false, // Locked
});

const badProxy = new Proxy(lockedTarget, {
  getOwnPropertyDescriptor(t, prop) {
    return undefined; // ❌ Violates invariant: cannot hide non-configurable property
  },
});

// Object.getOwnPropertyDescriptor(badProxy, 'id');
// ❌ TypeError: 'getOwnPropertyDescriptor' on proxy: trap result does not reflect
//              target's non-configurable property

```

---

### Summary of Differences

```
┌──────────────────────────────────────────────────────────────┐
│                    Proxy Reflection Hooks                    │
├──────────────────────────────┬───────────────────────────────┤
│ getOwnPropertyDescriptor     │ defineProperty                │
├──────────────────────────────┼───────────────────────────────┤
│ Reads / intercepts metadata  │ Modifies / enforces metadata  │
│ Returns Descriptor or undef  │ Returns Boolean (success)     │
│ Intercepts Object.getOwn...  │ Intercepts Object.define...   │
└──────────────────────────────┴───────────────────────────────┘

```

# **JavaScript Proxy:&#x20;**`getOwnPropertyDescriptor`**&#x20;and&#x20;**`defineProperty`**&#x20;Traps**

Your notes cover the main concepts correctly. Here is a senior-level interview explanation with a few important corrections, practical examples, and edge cases.

## **1.&#x20;**`getOwnPropertyDescriptor`**&#x20;trap**

This trap intercepts requests for an object's own property descriptor.

**Common operations that trigger it:**

* `Object.getOwnPropertyDescriptor()`
* `Reflect.getOwnPropertyDescriptor()`
* `Object.getOwnPropertyDescriptors()`

### **Example: Intercept descriptor access**

```javascript
const user = {
  name: "Alex",
  age: 25,
};

const proxy = new Proxy(user, {
  getOwnPropertyDescriptor(target, prop) {
    console.log(`Descriptor requested: ${String(prop)}`);

    return Reflect.getOwnPropertyDescriptor(target, prop);
  },
});

console.log(
  Object.getOwnPropertyDescriptor(proxy, "name")
);
```

Output:

```javascript
Descriptor requested: name

{
  value: "Alex",
  writable: true,
  enumerable: true,
  configurable: true
}
```

### **Practical use case: Hide internal metadata**

```javascript
const user = {
  name: "Alex",
  _internalId: 101,
};

const proxy = new Proxy(user, {
  getOwnPropertyDescriptor(target, prop) {
    if (prop === "_internalId") {
      return undefined;
    }

    return Reflect.getOwnPropertyDescriptor(target, prop);
  },
});

console.log(
  Object.getOwnPropertyDescriptor(proxy, "name")
); // Descriptor object

console.log(
  Object.getOwnPropertyDescriptor(proxy, "_internalId")
); // undefined
```

This works because `_internalId` is configurable by default.

**Important:** You cannot hide a non-configurable own property. The engine enforces Proxy invariants and throws a `TypeError`.

## **2.&#x20;**`defineProperty`**&#x20;trap**

This trap intercepts attempts to create or modify an object's own property descriptor.

**Common operations that trigger it:**

* `Object.defineProperty()`
* `Reflect.defineProperty()`
* `Object.defineProperties()`
* Some property assignments through a Proxy.

### **Example: Validate property definitions**

```javascript
const user = {};

const proxy = new Proxy(user, {
  defineProperty(target, prop, descriptor) {
    console.log(`Defining: ${String(prop)}`);

    if (
      prop === "age" &&
      typeof descriptor.value !== "number"
    ) {
      throw new TypeError("Age must be a number");
    }

    return Reflect.defineProperty(
      target,
      prop,
      descriptor
    );
  },
});

Object.defineProperty(proxy, "age", {
  value: 25,
  writable: true,
  enumerable: true,
  configurable: true,
});

console.log(proxy.age); // 25
```

Invalid definition:

```javascript
Object.defineProperty(proxy, "age", {
  value: "twenty-five",
  configurable: true,
});

// TypeError: Age must be a number
```

### **Practical use case: Prevent modifications to a property**

```javascript
const config = {};

const proxy = new Proxy(config, {
  defineProperty(target, prop, descriptor) {
    if (prop === "API_KEY") {
      throw new Error("API_KEY cannot be redefined");
    }

    return Reflect.defineProperty(
      target,
      prop,
      descriptor
    );
  },
});

Object.defineProperty(proxy, "API_KEY", {
  value: "secret",
  configurable: true,
});

// Error: API_KEY cannot be redefined
```

## **3. Important correction: Assignment does not always trigger&#x20;**`defineProperty`

Consider:

```javascript
const target = {};

const proxy = new Proxy(target, {
  set(target, prop, value, receiver) {
    console.log("set trap");

    return Reflect.set(
      target,
      prop,
      value,
      receiver
    );
  },

  defineProperty(target, prop, descriptor) {
    console.log("defineProperty trap");

    return Reflect.defineProperty(
      target,
      prop,
      descriptor
    );
  },
});

proxy.name = "Alex";
```

With this implementation, both traps can execute.

Why?

1. Assignment triggers the `set` trap.
2. `Reflect.set()` receives the Proxy as the receiver.
3. When defining a new own property on that receiver, the `defineProperty` trap can execute.

However, if you use:

```javascript
proxy.name = "Alex";
```

with only a `defineProperty` trap and no `set` trap, ordinary assignment generally does not invoke `defineProperty` on the Proxy.

This distinction is important in senior interviews.

## **4. Proxy invariants**

The JavaScript engine enforces rules to prevent Proxy traps from reporting impossible object states.

| Trap                       | Important restriction                                                           |
| -------------------------- | ------------------------------------------------------------------------------- |
| `getOwnPropertyDescriptor` | Cannot hide a non-configurable own property.                                    |
| `getOwnPropertyDescriptor` | Cannot invent a non-configurable property that does not exist on the target.    |
| `getOwnPropertyDescriptor` | Cannot report a property on a non-extensible target if it does not exist there. |
| `defineProperty`           | Cannot claim a new property was added to a non-extensible target.               |
| `defineProperty`           | Cannot claim an incompatible descriptor change succeeded.                       |

### **Example: Non-configurable property**

```javascript
const target = {};

Object.defineProperty(target, "id", {
  value: 101,
  configurable: false,
});

const proxy = new Proxy(target, {
  getOwnPropertyDescriptor(target, prop) {
    if (prop === "id") {
      return undefined;
    }

    return Reflect.getOwnPropertyDescriptor(
      target,
      prop
    );
  },
});

console.log(
  Object.getOwnPropertyDescriptor(proxy, "id")
);

// TypeError
```

The Proxy cannot hide the `id` property because it is non-configurable.

## **5. Comparison**

| Feature            | `getOwnPropertyDescriptor`        | `defineProperty`                   |
| ------------------ | --------------------------------- | ---------------------------------- |
| Purpose            | Inspect property metadata         | Create or modify property metadata |
| Internal operation | `[[GetOwnProperty]]`              | `[[DefineOwnProperty]]`            |
| Return value       | Descriptor or `undefined`         | Boolean                            |
| Main API           | `Object.getOwnPropertyDescriptor` | `Object.defineProperty`            |
| Typical use        | Reflection, metadata access       | Validation, access control         |

## **6. Senior React / JavaScript interview questions**

**Q1. Does&#x20;**`Object.keys(proxy)`**&#x20;trigger&#x20;**`getOwnPropertyDescriptor`**?**

Yes. It uses property enumeration and descriptor retrieval internally. It can invoke `ownKeys` and `getOwnPropertyDescriptor` traps.

**Q2. Does&#x20;**`Object.freeze(proxy)`**&#x20;trigger these traps?**

Yes. Freezing an object involves operations including:

* `preventExtensions`
* `ownKeys`
* `getOwnPropertyDescriptor`
* `defineProperty`

**Q3. Can&#x20;**`getOwnPropertyDescriptor`**&#x20;return a descriptor with&#x20;**`configurable: false`**&#x20;for a property that does not exist on the target?**

No. That violates Proxy invariants.

**Q4. Why use&#x20;**`Reflect.defineProperty()`**&#x20;inside the&#x20;**`defineProperty`**&#x20;trap?**

It forwards the operation to the actual target while preserving standard JavaScript descriptor semantics. It also returns a boolean rather than throwing for ordinary definition failures.

**Q5. Can both&#x20;**`set`**&#x20;and&#x20;**`defineProperty`**&#x20;execute for one assignment?**

Yes, depending on how the `set` trap delegates the operation and which receiver is used.

## **7. Quick practical exercise**

Predict the output:

```javascript
const target = {
  name: "Alex",
};

const proxy = new Proxy(target, {
  getOwnPropertyDescriptor(target, prop) {
    console.log("GET:", prop);

    return Reflect.getOwnPropertyDescriptor(
      target,
      prop
    );
  },

  defineProperty(target, prop, descriptor) {
    console.log("DEFINE:", prop);

    return Reflect.defineProperty(
      target,
      prop,
      descriptor
    );
  },
});

Object.getOwnPropertyDescriptor(proxy, "name");

Object.defineProperty(proxy, "age", {
  value: 25,
  configurable: true,
});
```

Expected output

```plaintext
GET: name
DEFINE: age
```

**Key interview takeaway:** `getOwnPropertyDescriptor` intercepts property inspection, while `defineProperty` intercepts property definition. Both are reflection-level Proxy traps, and both must respect the engine's invariants.
