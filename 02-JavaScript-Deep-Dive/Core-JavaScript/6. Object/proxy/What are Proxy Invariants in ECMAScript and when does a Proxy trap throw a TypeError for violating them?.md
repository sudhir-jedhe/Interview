***What are Proxy Invariants in ECMAScript and when does a Proxy trap throw a TypeError for violating them?.md***

In the ECMAScript specification, **Proxy Invariants** are non-negotiable semantic guarantees enforced by the engine. They prevent a `Proxy` from fabricating behaviors that violate fundamental JavaScript object model rules regarding **non-configurable properties** and **non-extensible objects**.

If a trap returns a result that contradicts the actual state of the underlying target object, the engine immediately throws a **`TypeError`**—even if your trap code executed without errors.

---

### Why Invariants Exist

Proxies allow you to intercept almost every internal object method (`[[Get]]`, `[[Set]]`, `[[GetPrototypeOf]]`, etc.). However, without invariants:

* Code could freeze an object (`Object.freeze(target)`), but a Proxy could report that the property value changed anyway.
* Code could mark a property `configurable: false`, but a Proxy could claim it was successfully deleted.

Invariants guarantee that **integrity attributes on the target object are never violated or misrepresented**.

---

### Common Invariant Violations and `TypeError` Triggers

#### 1. The `get` Trap: Mutating Non-Configurable, Non-Writable Properties

* **The Invariant:** If `target.prop` is **non-configurable** and **non-writable**, the `get` trap MUST return the exact value currently on the target.

```javascript
const target = {};
Object.defineProperty(target, 'id', {
  value: 42,
  writable: false,
  configurable: false,
});

const proxy = new Proxy(target, {
  get(t, prop) {
    return 999; // ❌ Attempting to forge a new value
  },
});

proxy.id; 
// ❌ TypeError: 'get' on proxy: property 'id' is a read-only and non-configurable..

```

---

#### 2. The `set` Trap: Overwriting Non-Configurable, Non-Writable Properties

* **The Invariant:** A `set` trap cannot return `true` (indicating success) if the target property is **non-configurable** and **non-writable**.

```javascript
const target = {};
Object.defineProperty(target, 'fixed', {
  value: 'immutable',
  writable: false,
  configurable: false,
});

const proxy = new Proxy(target, {
  set(t, prop, val) {
    return true; // ❌ Claims write succeeded without modifying target
  },
});

proxy.fixed = 'new-value';
// ❌ TypeError: 'set' on proxy: trap returned truish for property 'fixed' which exists in the proxy target as a non-configurable and non-writable property

```

---

#### 3. The `deleteProperty` Trap: Deleting Non-Configurable Properties

* **The Invariant:** The `deleteProperty` trap cannot return `true` if the target property is **non-configurable**.

```javascript
const target = {};
Object.defineProperty(target, 'secret', {
  value: 'pass',
  configurable: false,
});

const proxy = new Proxy(target, {
  deleteProperty(t, prop) {
    return true; // ❌ Pretends the property was deleted
  },
});

delete proxy.secret;
// ❌ TypeError: 'deleteProperty' on proxy: trap returned truish for property 'secret' which is non-configurable in the proxy target

```

---

#### 4. The `has` Trap: Hiding Non-Configurable Keys or Non-Extensible Properties

* **The Invariant:**

1. Cannot return `false` if the target has a **non-configurable** property.
2. Cannot return `false` if the property exists and the target is **non-extensible**.

```javascript
const target = { hidden: true };
Object.preventExtensions(target); // Target is now non-extensible

const proxy = new Proxy(target, {
  has(t, prop) {
    return false; // ❌ Claims 'hidden' doesn't exist
  },
});

'hidden' in proxy;
// ❌ TypeError: 'has' on proxy: trap returned falsish for property 'hidden' but the proxy target is not extensible

```

---

#### 5. The `ownKeys` Trap: Omitting or Fabricating Keys on Non-Extensible Objects

* **The Invariant:**

1. The trap result **must include all non-configurable own property keys** of the target.
2. If the target is **non-extensible**, the result array must contain **every** existing key on the target and **no extra keys**.

```javascript
const target = { a: 1, b: 2 };
Object.preventExtensions(target);

const proxy = new Proxy(target, {
  ownKeys(t) {
    return ['a', 'extraKey']; // ❌ Omitted 'b' and added non-existent 'extraKey'
  },
});

Object.keys(proxy);
// ❌ TypeError: 'ownKeys' on proxy: trap returned extra keys but proxy target is non-extensible

```

---

#### 6. The `getPrototypeOf` Trap: Prototype Mismatches on Non-Extensible Targets

* **The Invariant:** If the target is **non-extensible**, the prototype returned by `getPrototypeOf` must be identical to `Object.getPrototypeOf(target)`.

```javascript
const target = {};
Object.preventExtensions(target);

const proxy = new Proxy(target, {
  getPrototypeOf(t) {
    return { customProto: true }; // ❌ Different prototype returned
  },
});

Object.getPrototypeOf(proxy);
// ❌ TypeError: 'getPrototypeOf' on proxy: proxy target is non-extensible but the trap did not return its actual prototype

```

---

### Complete Invariants Matrix

| Proxy Trap                     | Core Enforced Invariants                                                                                                                                  |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`get`**                      | Must return exact value for non-configurable, non-writable properties. Must return `undefined` for non-configurable accessor properties without a getter. |
| **`set`**                      | Cannot return `true` if target property is non-configurable and non-writable. Cannot change value if accessor has `set: undefined`.                       |
| **`has`**                      | Cannot return `false` for non-configurable properties or any existing properties on non-extensible targets.                                               |
| **`deleteProperty`**           | Cannot return `true` for non-configurable properties.                                                                                                     |
| **`ownKeys`**                  | Must contain all non-configurable keys. On non-extensible targets, must match the target's exact key list (no additions, no omissions).                   |
| **`getOwnPropertyDescriptor`** | Cannot report non-existent properties as non-configurable. Must report existing non-configurable properties accurately.                                   |
| **`getPrototypeOf`**           | On non-extensible targets, returned prototype must strictly equal the target's actual prototype.                                                          |
| **`isExtensible`**             | Must return the exact boolean returned by `Reflect.isExtensible(target)`.                                                                                 |

---

### Golden Rule to Avoid Invariant Errors

Always use **`Reflect`** methods inside your traps to keep your Proxy's state and return values synchronized with the target's internal state:

```javascript
const proxy = new Proxy(target, {
  get(target, prop, receiver) {
    // Perform custom logic / telemetry here
    return Reflect.get(target, prop, receiver); // ✅ Guarantees invariant compliance
  },
  set(target, prop, value, receiver) {
    // Perform validation here
    return Reflect.set(target, prop, value, receiver); // ✅ Returns correct boolean
  },
});

```

Your `Proxy Invariants` note is technically strong and covers the most important traps. The examples are mostly correct, but there are a few important details to add for a senior JavaScript interview.

The central concept is:

**A Proxy trap can customize an object's behavior, but it cannot contradict certain fundamental properties of its target.** When a trap violates an invariant, JavaScript throws a `TypeError` during the proxy operation.

# **1. Review of the eight Proxy traps**

## **1.&#x20;**`get`**&#x20;— correct**

Your example is correct.

A `get` trap must return the actual value when the target has an own data property that is both:

* Non-configurable.
* Non-writable.

There is another important case: a non-configurable accessor property with no getter must return `undefined`.

```javascript
const target = {};

Object.defineProperty(target, "name", {
  get: undefined,
  configurable: false
});

const proxy = new Proxy(target, {
  get() {
    return "John";
  }
});

console.log(proxy.name); // TypeError
```

## **2.&#x20;**`set`**&#x20;— correct, with one nuance**

A `set` trap cannot report success if:

* The target has a non-configurable, non-writable data property whose value differs from the assigned value.
* The target has a non-configurable accessor property with no setter.

```javascript
const target = {};

Object.defineProperty(target, "name", {
  value: "John",
  writable: false,
  configurable: false
});

const proxy = new Proxy(target, {
  set() {
    return true;
  }
});

proxy.name = "Alex"; // TypeError
```

Returning `false` is different: it reports failure. In strict mode, an assignment that fails this way throws a `TypeError` as well.

## **3.&#x20;**`deleteProperty`**&#x20;— correct**

A trap cannot report successful deletion of a non-configurable own property.

```javascript
const target = {};

Object.defineProperty(target, "id", {
  value: 101,
  configurable: false
});

const proxy = new Proxy(target, {
  deleteProperty() {
    return true;
  }
});

delete proxy.id; // TypeError
```

Returning `false` reports failure instead.

## **4.&#x20;**`has`**&#x20;— correct**

A `has` trap cannot hide:

* A non-configurable own property.
* An existing own property of a non-extensible target.

```javascript
const target = { id: 1 };

Object.preventExtensions(target);

const proxy = new Proxy(target, {
  has() {
    return false;
  }
});

console.log("id" in proxy); // TypeError
```

An important distinction: the invariant concerns own properties. An inherited property does not trigger this particular restriction.

## **5.&#x20;**`ownKeys`**&#x20;— correct, but clarify the rule**

The trap must:

* Include every non-configurable own key.
* Include every configurable own key when the target is non-extensible.
* Avoid reporting extra keys when the target is non-extensible.
* Return a list containing no duplicate keys.

```javascript
const target = { a: 1, b: 2 };

Object.preventExtensions(target);

const proxy = new Proxy(target, {
  ownKeys() {
    return ["a", "extra"];
  }
});

Reflect.ownKeys(proxy); // TypeError
```

Also, the trap result must be an object whose elements are strings or symbols.

## **6.&#x20;**`getPrototypeOf`**&#x20;— correct**

For a non-extensible target, the trap must return exactly the target's actual prototype.

```javascript
const target = {};

Object.preventExtensions(target);

const proxy = new Proxy(target, {
  getPrototypeOf() {
    return null;
  }
});

Object.getPrototypeOf(proxy); // TypeError
```

For an extensible target, the trap has more flexibility.

## **7.&#x20;**`isExtensible`**&#x20;— correct**

The trap must return the same extensibility status as the target.

```javascript
const target = {};

const proxy = new Proxy(target, {
  isExtensible() {
    return false;
  }
});

Object.isExtensible(proxy); // TypeError
```

The target is extensible, but the trap reports otherwise.

## **8.&#x20;**`getOwnPropertyDescriptor`**&#x20;— needs more detail**

This trap has several important invariants.

It cannot:

* Report a non-existent property as non-configurable.
* Hide a non-configurable property.
* Hide an existing property on a non-extensible target.
* Report an incompatible descriptor for a non-configurable property.
* Report a new property on a non-extensible target.

Example:

```javascript
const target = {};

const proxy = new Proxy(target, {
  getOwnPropertyDescriptor() {
    return {
      value: 100,
      configurable: false
    };
  }
});

Object.getOwnPropertyDescriptor(proxy, "id");
// TypeError: cannot report a non-existent property
// as non-configurable
```

This is an especially useful interview example because it demonstrates that descriptor traps must respect the target's actual property state.

# **2. Important missing traps from your matrix**

Your matrix lists eight traps, but the complete Proxy API has **13 traps**. These five should also be included.

## **9.&#x20;**`defineProperty`**&#x20;— defining properties**

The trap cannot claim success if the resulting property definition would violate the target's invariants.

For example, it cannot add a new non-configurable property to an extensible target without actually defining a compatible property on the target.

```javascript
const target = {};

const proxy = new Proxy(target, {
  defineProperty() {
    return true;
  }
});

Object.defineProperty(proxy, "id", {
  value: 100,
  configurable: false
}); // TypeError
```

Why? The trap claims that a non-configurable property was defined, but the target does not contain that property.

## **10.&#x20;**`setPrototypeOf`**&#x20;— changing the prototype**

For a non-extensible target, the trap cannot report success if the requested prototype differs from the actual prototype.

```javascript
const target = {};

Object.preventExtensions(target);

const proxy = new Proxy(target, {
  setPrototypeOf() {
    return true;
  }
});

Object.setPrototypeOf(proxy, { custom: true });
// TypeError
```

## **11.&#x20;**`preventExtensions`**&#x20;— preventing extensions**

The trap cannot report success unless the target is actually non-extensible.

```javascript
const target = {};

const proxy = new Proxy(target, {
  preventExtensions() {
    return true;
  }
});

Object.preventExtensions(proxy); // TypeError
```

The target remains extensible, so the trap's result is invalid.

## **12.&#x20;**`apply`**&#x20;— function invocation**

The target must be callable. The `apply` trap intercepts function calls.

```javascript
const target = function (a, b) {
  return a + b;
};

const proxy = new Proxy(target, {
  apply(target, thisArg, args) {
    return Reflect.apply(target, thisArg, args) * 2;
  }
});

console.log(proxy(10, 20)); // 60
```

There is no equivalent non-configurable-property invariant for the return value of `apply`. The trap can return a different value from the target function.

## **13.&#x20;**`construct`**&#x20;— object construction**

The target must be constructable, and the `construct` trap must return an object.

```javascript
function User(name) {
  this.name = name;
}

const proxy = new Proxy(User, {
  construct(target, args, newTarget) {
    return Reflect.construct(target, args, newTarget);
  }
});

const user = new proxy("John");

console.log(user.name); // John
```

Returning a primitive violates the invariant:

```javascript
const proxy = new Proxy(User, {
  construct() {
    return 100;
  }
});

new proxy("John"); // TypeError
```

# **3. Complete Proxy invariants matrix**

Here is the corrected matrix for your interview notes.

| Proxy trap                 | Important invariant                                                                                                                                        |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `get`                      | Must return the actual value for a non-configurable, non-writable data property. Must return `undefined` for a non-configurable accessor without a getter. |
| `set`                      | Cannot report success when changing a non-configurable, non-writable property's value or assigning to a non-configurable accessor without a setter.        |
| `has`                      | Cannot hide a non-configurable own property or an existing own property of a non-extensible target.                                                        |
| `deleteProperty`           | Cannot report successful deletion of a non-configurable own property.                                                                                      |
| `ownKeys`                  | Must include all non-configurable keys. For non-extensible targets, must return exactly the target's own keys, without duplicates or extra keys.           |
| `getOwnPropertyDescriptor` | Cannot invent incompatible descriptors, hide required properties, or report nonexistent properties as non-configurable.                                    |
| `defineProperty`           | Cannot claim a property definition that violates target extensibility or existing property descriptor constraints.                                         |
| `getPrototypeOf`           | For a non-extensible target, must return the actual prototype.                                                                                             |
| `setPrototypeOf`           | Cannot report success when changing the prototype of a non-extensible target to a different prototype.                                                     |
| `isExtensible`             | Must return the actual extensibility status of the target.                                                                                                 |
| `preventExtensions`        | Cannot report success unless the target actually becomes non-extensible.                                                                                   |
| `apply`                    | Target must be callable. The trap can return any value.                                                                                                    |
| `construct`                | Target must be constructable, and the trap must return an object.                                                                                          |

**One additional detail:** Some property-value invariants use the ECMAScript `SameValue` comparison, which corresponds closely to `Object.is()`, rather than ordinary `===`.

For example:

```javascript
console.log(Object.is(NaN, NaN)); // true
console.log(NaN === NaN);         // false
console.log(Object.is(0, -0));    // false
```

# **4. Why Reflect is recommended inside Proxy traps**

Your recommendation to use `Reflect` is good, but there is one important qualification:

**Reflect helps preserve the normal target behavior; it does not automatically make arbitrary custom trap logic invariant-safe.**

Example:

```javascript
const target = { id: 101 };

const proxy = new Proxy(target, {
  get(target, property, receiver) {
    console.log(`Reading: ${String(property)}`);

    return Reflect.get(target, property, receiver);
  }
});

console.log(proxy.id); // Reading: id
                      // 101
```

This is a good pattern for logging, monitoring, and validation.

However, changing the result can still violate an invariant:

```javascript
const target = {};

Object.defineProperty(target, "id", {
  value: 101,
  writable: false,
  configurable: false
});

const proxy = new Proxy(target, {
  get(target, property, receiver) {
    const value = Reflect.get(target, property, receiver);

    return property === "id" ? 999 : value;
  }
});

console.log(proxy.id); // TypeError
```

The `Reflect.get()` call itself succeeds. The custom transformation afterward violates the invariant.

# **5. Real-world use cases**

| Use case                        | Proxy trap       |
| ------------------------------- | ---------------- |
| Log object property access      | `get`            |
| Validate property assignments   | `set`            |
| Restrict deletion of properties | `deleteProperty` |
| Hide selected properties        | `has`            |
| Track property definitions      | `defineProperty` |
| Validate object construction    | `construct`      |
| Monitor function calls          | `apply`          |
| Create observable objects       | `get` and `set`  |

For React developers, Proxy knowledge is useful when understanding reactive systems, state tracking, and libraries that intercept object access. However, React itself does not require Proxies for ordinary state management.

# **6. Senior-level interview questions**

**Proxy interview practice**

14/14 revealed

1.Why does JavaScript enforce Proxy invariants?

To preserve fundamental object-model guarantees, especially property descriptors, extensibility, and prototype integrity.

2.Can a get trap return a different value for a frozen property?

No. A frozen data property is non-configurable and non-writable, so the trap must return its actual value.

3.Can a set trap return false without throwing a TypeError?

Yes, in non-strict mode an unsuccessful assignment can fail silently. In strict mode, the assignment throws a TypeError.

4.Can a Proxy hide an inherited property using the has trap?

Yes, the invariant restrictions discussed here concern non-configurable own properties and existing own properties of non-extensible targets.

5.What happens if ownKeys returns duplicate property keys?

The proxy operation throws a TypeError because the result must contain unique keys.

6.Can ownKeys return keys in a different order from the target?

Generally yes, provided the required key constraints are satisfied. The exact key set is mandatory for non-extensible targets, but its order need not match the target's original order.

7.Why does preventExtensions need an invariant?

Because a trap cannot claim the target is non-extensible while leaving it extensible.

8.What is the difference between apply and construct?

apply intercepts function calls; construct intercepts construction with new. The construct trap must return an object.

9.Does using Reflect inside every trap guarantee no TypeError?

No. Reflect forwards the operation and preserves normal semantics, but additional custom behavior can still violate invariants.

10.Can a Proxy change the prototype of a non-extensible target?

It cannot successfully report a different prototype. The actual prototype must remain consistent.

11.Can getOwnPropertyDescriptor invent a configurable property?

It can report a compatible configurable property on an extensible target, subject to descriptor compatibility rules. It cannot invent a non-configurable property.

12.What happens when a construct trap returns a primitive?

JavaScript throws a TypeError because construction must produce an object.

13.Can a Proxy make a frozen object appear mutable?

Not in a way that violates the invariants. For example, it cannot report successful changes to frozen data properties.

14.What is the difference between Object.freeze and Object.preventExtensions?

preventExtensions stops new own properties. freeze also prevents extensions and makes existing own properties non-configurable; data properties also become non-writable.

Hide all answers

## **Final senior-level takeaway**

Remember these five rules:

1. **Non-configurable properties:** A Proxy cannot contradict their protected characteristics.
2. **Non-writable properties:** A Proxy cannot fabricate a different value.
3. **Non-extensible targets:** A Proxy cannot invent or hide own properties or misrepresent the prototype.
4. **Property descriptors:** A Proxy cannot report incompatible descriptors.
5. **Function proxies:** `apply` requires a callable target; `construct` requires a constructable target and an object result.

These five concepts cover the majority of Proxy invariant interview scenarios.
