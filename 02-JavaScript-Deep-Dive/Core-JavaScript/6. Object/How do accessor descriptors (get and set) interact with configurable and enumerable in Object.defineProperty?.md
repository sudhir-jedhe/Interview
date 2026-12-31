***How do accessor descriptors (get and set) interact with configurable and enumerable in Object.defineProperty?.md***

In JavaScript, a property descriptor must be either a **Data Descriptor** (containing `value` and `writable`) or an **Accessor Descriptor** (containing `get` and `set`). They are mutually exclusive.

`configurable` and `enumerable` are **shared attributes** that apply to both types.

---

### The Accessor Descriptor Model

```
┌─────────────────────────────────────────────────────────────┐
│                    Accessor Property Descriptor             │
├──────────────────┬──────────────────────────────────────────┤
│ get: Function    │ Invoked on property read (returns value) │
├──────────────────┼──────────────────────────────────────────┤
│ set: Function    │ Invoked on assignment (receives value)   │
├──────────────────┼──────────────────────────────────────────┤
│ enumerable: bool │ Governs visibility (Object.keys, loops)  │
├──────────────────┼──────────────────────────────────────────┤
│ configurable: bool│ Governs redefinition & deletion          │
└──────────────────┴──────────────────────────────────────────┘

```

> **Mutual Exclusivity Rule:** An accessor descriptor cannot have `value` or `writable`. Attempting `{ get() {}, value: 1 }` throws a **`TypeError: Invalid property descriptor`**.

---

### 1. How `configurable` Interacts with Accessors

`configurable` controls whether you can **delete** the property or **change/redefine** its getter/setter functions.

#### Case A: `configurable: true` (Can redefine or delete)

```javascript
const user = { _name: "Alice" };

Object.defineProperty(user, 'name', {
  get() { return this._name; },
  set(val) { this._name = val; },
  configurable: true,
});

// 1. Deletion succeeds
delete user.name; // ✅ Returns true
console.log(user.name); // undefined

// 2. Redefining getter/setter succeeds
Object.defineProperty(user, 'name', {
  get() { return "Redefined"; },
  configurable: true,
});
console.log(user.name); // "Redefined"

```

#### Case B: `configurable: false` (Locked in place)

```javascript
const account = { _balance: 1000 };

Object.defineProperty(account, 'balance', {
  get() { return this._balance; },
  set(val) { this._balance = val; },
  configurable: false, // 🔒 Permanently locked
});

// 1. Deletion fails
delete account.balance; // ❌ Returns false (TypeError in 'use strict')

// 2. Redefining get or set fails
Object.defineProperty(account, 'balance', {
  get() { return 0; } // ❌ TypeError: Cannot redefine property: balance
});

// 3. Converting to a data property fails
Object.defineProperty(account, 'balance', {
  value: 500 // ❌ TypeError: Cannot redefine property: balance
});

```

---

### 2. How `enumerable` Interacts with Accessors

`enumerable` governs whether the property is exposed during enumeration. The getter is only executed during enumeration if the consumer actually reads the property value.

```javascript
const metrics = { _cpu: 45, _ram: 80 };

Object.defineProperty(metrics, 'cpu', {
  get() { return `${this._cpu}%`; },
  enumerable: true,
});

Object.defineProperty(metrics, 'ram', {
  get() { return `${this._ram}%`; },
  enumerable: false, // 👁️ Hidden from iteration
});

// 1. Object.keys() only includes enumerable keys:
console.log(Object.keys(metrics)); // ['_cpu', '_ram', 'cpu']

// 2. Spread operator / Object.assign invokes getters of enumerable properties only:
const cloned = { ...metrics };
console.log(cloned); // { _cpu: 45, _ram: 80, cpu: '45%' } (cloned.ram is omitted)

// 3. JSON.stringify includes enumerable accessors by running the getter:
console.log(JSON.stringify(metrics)); // {"_cpu":45,"_ram":80,"cpu":"45%"}

```

---

### 3. Asymmetric Accessors (Read-Only or Write-Only)

You can define read-only or write-only properties by omitting one of the functions. `writable` is not used here—the presence of `set` determines write capability.

```javascript
const sensor = { _temp: 22 };

// Read-only accessor property
Object.defineProperty(sensor, 'temp', {
  get() { return this._temp; },
  set: undefined,      // No setter -> Read-only
  configurable: false,
  enumerable: true,
});

sensor.temp = 30; // Fails silently in non-strict mode; throws TypeError in "use strict"
console.log(sensor.temp); // 22

```

---

### Summary Matrix

| Operation                                                  | `configurable: true`                   | `configurable: false`                  |
| ---------------------------------------------------------- | -------------------------------------- | -------------------------------------- |
| **`delete obj.prop`**                                      | ✅ Allowed                              | ❌ Forbidden (Throws in strict)         |
| **Change `get` / `set` function**                          | ✅ Allowed                              | ❌ Forbidden (`TypeError`)              |
| **Switch from Accessor $\leftrightarrow$ Data Descriptor** | ✅ Allowed                              | ❌ Forbidden (`TypeError`)              |
| **Change `enumerable` flag**                               | ✅ Allowed                              | ❌ Forbidden (`TypeError`)              |
| **Iterate in `for...in` / `Object.keys()**`                | Determined by `enumerable: true/false` | Determined by `enumerable: true/false` |

# **How do accessor descriptors (**`get`**&#x20;and&#x20;**`set`**) interact with&#x20;**`configurable`**&#x20;and&#x20;**`enumerable`**&#x20;in&#x20;**`Object.defineProperty()`**?**

This is an important JavaScript interview topic involving property descriptors, getters, setters, object immutability, and property enumeration.

Your explanation is correct overall. Let's go deeper into the behavior, including a few important interview edge cases.

## **1. Understanding accessor property descriptors**

JavaScript supports two types of property descriptors.

**Data descriptor**

Contains:

- `value`
- `writable`
- `enumerable`
- `configurable`

**Accessor descriptor**

Contains:

- `get`
- `set`
- `enumerable`
- `configurable`

`get` and `set` cannot be combined with `value` or `writable` in the same descriptor.

```javascript
const user = {};

Object.defineProperty(user, "name", {
  get() {
    return "John";
  },
  set(value) {
    console.log("New name:", value);
  },
  enumerable: true,
  configurable: true
});

console.log(user.name); // John
user.name = "David";    // New name: David
```

Notice that we don't call `user.name()`.

- Reading `user.name` invokes the getter.
- Assigning `user.name = "David"` invokes the setter.

## **2. How&#x20;**`configurable`**&#x20;interacts with getters and setters**

`configurable` controls whether a property can be deleted or redefined.

### **Case A:&#x20;**`configurable: true`

You can delete the property, change its getter or setter, change its enumerability, or convert it into a data property.

```javascript
const user = {};

Object.defineProperty(user, "name", {
  get() {
    return "Alice";
  },
  enumerable: true,
  configurable: true
});

// Read property
console.log(user.name); // Alice

// Redefine getter
Object.defineProperty(user, "name", {
  get() {
    return "David";
  }
});

console.log(user.name); // David

// Delete property
delete user.name;

console.log(user.name); // undefined
```

### **Case B:&#x20;**`configurable: false`

The property's descriptor becomes restricted.

```javascript
const user = {};

Object.defineProperty(user, "name", {
  get() {
    return "Alice";
  },
  configurable: false
});

// Cannot change getter
Object.defineProperty(user, "name", {
  get() {
    return "David";
  }
}); // TypeError
```

However, there is an important exception.

**You can redefine a non-configurable accessor using the exact same getter and setter functions.**

```javascript
function getName() {
  return "Alice";
}

const user = {};

Object.defineProperty(user, "name", {
  get: getName,
  configurable: false
});

// Allowed: same getter function
Object.defineProperty(user, "name", {
  get: getName
});

// Not allowed: different getter function
Object.defineProperty(user, "name", {
  get() {
    return "David";
  }
}); // TypeError
```

You can also explicitly change an omitted setter to `undefined` if it is already `undefined`, but you cannot introduce a different setter.

## **3. How&#x20;**`enumerable`**&#x20;interacts with getters and setters**

`enumerable` determines whether the property appears in enumeration operations.

```javascript
const employee = {
  _name: "John",
  _salary: 50000
};

Object.defineProperty(employee, "name", {
  get() {
    return this._name;
  },
  enumerable: true,
  configurable: true
});

Object.defineProperty(employee, "salary", {
  get() {
    return this._salary;
  },
  enumerable: false,
  configurable: true
});
```

Now check the output:

```javascript
console.log(Object.keys(employee));

// ["_name", "_salary", "name"]

console.log(employee.name);   // John
console.log(employee.salary); // 50000
```

The `salary` property exists and can be accessed, but it doesn't appear in `Object.keys()`.

**Important:** `enumerable: false` does not make a property inaccessible. It only excludes it from enumeration operations that respect enumerability.

## **4. Do spread and JSON.stringify execute getters?**

Yes. This is a particularly important interview question.

```javascript
const user = {};

Object.defineProperty(user, "name", {
  get() {
    console.log("Getter executed");
    return "John";
  },
  enumerable: true
});

console.log(Object.keys(user));
```

Output:

```plaintext
["name"]
```

The getter is not executed because `Object.keys()` retrieves property names, not values.

Now:

```javascript
const copy = { ...user };
```

Output:

```plaintext
Getter executed
```

The spread operation reads the enumerable property's value, invoking its getter.

Similarly:

```javascript
console.log(JSON.stringify(user));
```

Output:

```plaintext
Getter executed
{"name":"John"}
```

Comparison:

| Operation          | Includes enumerable accessor? | Executes getter?                        |
| ------------------ | ----------------------------- | --------------------------------------- |
| `Object.keys()`    | Yes                           | No                                      |
| `Object.values()`  | Yes                           | Yes                                     |
| `Object.entries()` | Yes                           | Yes                                     |
| Object spread      | Yes                           | Yes                                     |
| `Object.assign()`  | Yes                           | Yes                                     |
| `JSON.stringify()` | Usually yes                   | Yes, unless serialization rules omit it |

For `JSON.stringify()`, the getter may also be omitted if it returns `undefined`, a function, or a symbol.

## **5. Read-only and write-only accessor properties**

An accessor can have only a getter or only a setter.

### **Read-only accessor**

```javascript
const user = {
  _name: "John"
};

Object.defineProperty(user, "name", {
  get() {
    return this._name;
  },
  enumerable: true
});

user.name = "David";

console.log(user.name); // John
```

There is no setter, so assignment cannot change the property through that accessor.

In non-strict mode, assignment generally fails silently. In strict mode, it throws a `TypeError`.

### **Write-only accessor**

```javascript
const user = {
  _name: ""
};

Object.defineProperty(user, "name", {
  set(value) {
    this._name = value;
  },
  enumerable: true
});

user.name = "John";

console.log(user._name); // John
console.log(user.name);  // undefined
```

There is no getter, so reading the accessor returns `undefined`.

## **6. Important:&#x20;**`configurable`**&#x20;and&#x20;**`enumerable`**&#x20;defaults**

One of the most common interview mistakes is forgetting that omitted descriptor attributes default to `false`.

```javascript
const user = {};

Object.defineProperty(user, "name", {
  get() {
    return "John";
  }
});

console.log(user.name); // John

console.log(Object.keys(user));
// []

console.log(
  Object.getOwnPropertyDescriptor(user, "name")
);
```

Descriptor:

```javascript
{
  get: [Function: get],
  set: undefined,
  enumerable: false,
  configurable: false
}
```

Compare with ordinary assignment:

```javascript
const employee = {};

employee.name = "John";

console.log(
  Object.getOwnPropertyDescriptor(employee, "name")
);
```

Descriptor:

```javascript
{
  value: "John",
  writable: true,
  enumerable: true,
  configurable: true
}
```

**Remember:** `Object.defineProperty()` defaults `enumerable` and `configurable` to `false`, unlike ordinary property assignment.

## **7. Complete comparison table**

| Operation                         | Configurable true | Configurable false |
| --------------------------------- | ----------------- | ------------------ |
| Delete property                   | Allowed           | Not allowed        |
| Replace getter                    | Allowed           | Only if unchanged  |
| Replace setter                    | Allowed           | Only if unchanged  |
| Change enumerable                 | Allowed           | Not allowed        |
| Convert accessor to data property | Allowed           | Not allowed        |
| Convert data property to accessor | Allowed           | Not allowed        |
| Read property                     | Allowed           | Allowed            |
| Invoke setter                     | If present        | If present         |

One additional detail: `configurable: false` does not disable an existing setter. The setter can still execute and modify other properties or external state.

## **8. Real-world example: Validating data with a setter**

Accessor properties are useful when you want to validate values before storing them.

```javascript
const employee = {
  _age: 25
};

Object.defineProperty(employee, "age", {
  get() {
    return this._age;
  },

  set(value) {
    if (value < 18) {
      throw new Error("Age must be at least 18");
    }

    this._age = value;
  },

  enumerable: true,
  configurable: true
});

employee.age = 30;

console.log(employee.age); // 30

employee.age = 15;
// Error: Age must be at least 18
```

Here:

- Getter retrieves the stored value.
- Setter validates incoming values.
- `enumerable` controls property visibility during enumeration.
- `configurable` controls whether the property descriptor can be changed.

## **9. Senior JavaScript interview questions**

**Q1. Can we define both&#x20;**`get`**&#x20;and&#x20;**`value`**&#x20;in one property descriptor?**

No. Accessor and data descriptor attributes cannot be mixed.

**Q2. Does&#x20;**`enumerable: false`**&#x20;prevent accessing a property?**

No. The property can still be read and written if its accessor supports those operations.

**Q3. Does&#x20;**`configurable: false`**&#x20;mean the getter cannot execute?**

No. It only restricts reconfiguration and deletion. The getter continues to work.

**Q4. Can a non-configurable accessor's getter be replaced?**

No, unless the replacement is the exact same function.

**Q5. Does&#x20;**`Object.keys()`**&#x20;execute getters?**

No. It retrieves enumerable own property names without reading their values.

**Q6. Does object spread execute getters?**

Yes. It reads enumerable own property values and creates ordinary data properties in the new object.

**Q7. What happens if&#x20;**`get`**&#x20;is omitted?**

Reading the property returns `undefined`, unless some other behavior applies through a proxy or different property lookup.

**Q8. What happens if&#x20;**`set`**&#x20;is omitted?**

Assignment cannot update the accessor through a setter. In strict mode, assignment throws a `TypeError`.

## **10. Coding challenge**

What will be the output?

```javascript
const user = {};

Object.defineProperty(user, "name", {
  get() {
    console.log("Getter called");
    return "John";
  },
  enumerable: true,
  configurable: false
});

console.log(Object.keys(user));

const copy = { ...user };

console.log(copy.name);
```

**Choose the correct answer:**

Getter called once

Getter called twice

Getter never called

TypeError

Check answer

**Final interview takeaway:**

- `get` executes when a property is read.
- `set` executes when a property is assigned.
- `enumerable` controls visibility during enumeration.
- `configurable` controls deletion and descriptor changes.
- `writable` belongs to data descriptors, not accessor descriptors.
- Attributes omitted from `Object.defineProperty()` default to `false`.
