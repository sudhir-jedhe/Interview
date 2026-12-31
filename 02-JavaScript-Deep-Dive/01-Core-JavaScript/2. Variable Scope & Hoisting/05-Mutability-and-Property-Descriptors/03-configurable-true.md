`configurable: true` means the property can be **deleted** and its descriptor attributes (`writable`, `enumerable`, `configurable`) can be **redefined** later.

When you create a standard property using normal assignment (e.g., `obj.a = 1`), `configurable` defaults to `true`. When using `Object.defineProperty()`, it defaults to `false` unless explicitly set to `true`.

---

**What `configurable: true` Allows**

**1. Deleting the property:**

```javascript
const user = {};

Object.defineProperty(user, "role", {
  value: "admin",
  configurable: true // Allows deletion
});

delete user.role; // Returns true
console.log(user.role); // undefined

```

**2. Changing descriptor settings later:**

```javascript
const config = {};

// Initially defined as read-only (writable: false)
Object.defineProperty(config, "apiKey", {
  value: "SECRET_123",
  writable: false,
  configurable: true // Allows future descriptor changes
});

// Since configurable is true, we can toggle writable back to true
Object.defineProperty(config, "apiKey", {
  writable: true
});

config.apiKey = "NEW_KEY"; // Works!
console.log(config.apiKey); // "NEW_KEY"

```

**3. Switching between data and accessor descriptors:**

```javascript
const item = {};

Object.defineProperty(item, "price", {
  value: 100,
  configurable: true
});

// Convert standard value into getter/setter
Object.defineProperty(item, "price", {
  get() { return "$100"; }
});

console.log(item.price); // "$100"

```

---

**What Happens If `configurable: false`?**

* `delete obj.prop` fails (returns `false` or throws a `TypeError` in strict mode).
* Calling `Object.defineProperty()` to change `enumerable`, `configurable`, or to switch between getters/values throws a `TypeError`.
* **One Exception:** If `configurable: false` but `writable: true`, you can still flip `writable` from `true` to `false` (a one-way lock), but not back to `true`.

/**************************/

# **2.3.3 **`configurable`** – Senior JavaScript / React Developer Interview Preparation**

Your notes explain the main concept correctly. Let's explore the property descriptor rules, especially the differences between `configurable: true` and `configurable: false`, which are common senior JavaScript interview topics.

## **1. What is **`configurable`**?**

`configurable` is a property descriptor attribute that controls whether an object's property can be:

1. Deleted.
2. Reconfigured by changing its descriptor attributes.
3. Converted between a data property and an accessor property.

| Value                 | Meaning                                            |
| --------------------- | -------------------------------------------------- |
| `configurable: true`  | Property can be deleted or reconfigured.           |
| `configurable: false` | Property cannot be deleted or freely reconfigured. |

Example:

```js
const user = {};

Object.defineProperty(user, "role", {
  value: "admin",
  writable: true,
  enumerable: true,
  configurable: true
});

delete user.role;

console.log(user.role); // undefined
```

## **2. Default configurable values**

This is an important interview distinction.

**Using an object literal:**

```js
const user = {
  name: "Sudhir"
};

console.log(
  Object.getOwnPropertyDescriptor(user, "name")
);
```

Output:

```text
{
  value: "Sudhir",
  writable: true,
  enumerable: true,
  configurable: true
}
```

**Using **`Object.defineProperty()`**:**

```js
const user = {};

Object.defineProperty(user, "name", {
  value: "Sudhir"
});

console.log(
  Object.getOwnPropertyDescriptor(user, "name")
);
```

Output:

```text
{
  value: "Sudhir",
  writable: false,
  enumerable: false,
  configurable: false
}
```

**Remember:** When descriptor attributes are omitted in `Object.defineProperty()`, they default to `false`.

## **3. What does **`configurable: true`** allow?**

### **A. Deleting a property**

```js
const account = {};

Object.defineProperty(account, "accountId", {
  value: "ACC-101",
  configurable: true
});

console.log(delete account.accountId); // true
console.log(account.accountId); // undefined
```

The property can be deleted because `configurable` is true.

### **B. Changing descriptor attributes**

```js
const account = {};

Object.defineProperty(account, "accountId", {
  value: "ACC-101",
  writable: false,
  enumerable: false,
  configurable: true
});

Object.defineProperty(account, "accountId", {
  writable: true,
  enumerable: true
});

account.accountId = "ACC-999";

console.log(account.accountId); // ACC-999
console.log(Object.keys(account)); // ["accountId"]
```

Because the property is configurable, its descriptor can be changed.

### **C. Switching between data and accessor properties**

JavaScript supports two main property types:

* **Data property:** Stores a value and has `writable`.
* **Accessor property:** Uses `get` and/or `set` functions.

With `configurable: true`, you can convert one type into the other.

```js
const product = {};

Object.defineProperty(product, "price", {
  value: 100,
  writable: true,
  configurable: true
});

Object.defineProperty(product, "price", {
  get() {
    return "$100";
  }
});

console.log(product.price); // $100
```

The original data property has been converted into an accessor property.

Notice that the old `writable` attribute no longer applies. Accessor properties use getters and setters instead.

## **4. What happens with **`configurable: false`**?**

Let's examine the restrictions.

```js
"use strict";

const user = {};

Object.defineProperty(user, "role", {
  value: "admin",
  writable: true,
  enumerable: true,
  configurable: false
});
```

**Attempt 1: Delete the property**

```text
delete user.role; // TypeError
```

**Attempt 2: Change enumerable**

```text
Object.defineProperty(user, "role", {
  enumerable: false
}); // TypeError
```

**Attempt 3: Change the property value**

```js
user.role = "customer";

console.log(user.role); // customer
```

This works because `writable` is still true.

**Attempt 4: Convert data property into accessor property**

```text
Object.defineProperty(user, "role", {
  get() {
    return "customer";
  }
}); // TypeError
```

This fails because the property is non-configurable.

## **5. Important exception: One-way writable lock**

This is a particularly interesting senior-level interview question.

Even when `configurable` is false, JavaScript allows a writable data property to transition from `writable: true` to `writable: false`.

```js
const account = {};

Object.defineProperty(account, "balance", {
  value: 5000,
  writable: true,
  configurable: false
});

// Allowed: one-way transition
Object.defineProperty(account, "balance", {
  writable: false
});

console.log(account.balance); // 5000
```

But reversing it is not allowed:

```text
Object.defineProperty(account, "balance", {
  writable: true
}); // TypeError
```

Once a non-configurable data property becomes non-writable, it cannot become writable again.

## **6. **`configurable`** vs **`writable`** vs **`enumerable`

These three attributes serve different purposes.

| Attribute      | Controls                               | When false                                    |
| -------------- | -------------------------------------- | --------------------------------------------- |
| `writable`     | Changing property value                | Assignment is blocked                         |
| `configurable` | Deletion and descriptor changes        | Deletion and most reconfiguration are blocked |
| `enumerable`   | Visibility in enumerable-key iteration | Excluded from `Object.keys()` and `for...in`  |

Example demonstrating all three:

```js
const user = {};

Object.defineProperty(user, "id", {
  value: 101,
  writable: false,
  enumerable: false,
  configurable: false
});

console.log(user.id); // 101

console.log(Object.keys(user)); // []

console.log("id" in user); // true

console.log(
  Object.getOwnPropertyNames(user)
); // ["id"]
```

Important: `enumerable: false` does not make a property private or inaccessible.

## **7. **`configurable: true`** does not mean every descriptor change is unrestricted**

There are still JavaScript rules governing valid descriptors.

For example, changing a property from a data property to an accessor property is allowed when configurable is true, but you cannot specify both `value` and `get` in the same descriptor.

```js
const obj = {};

Object.defineProperty(obj, "name", {
  value: "Sudhir",
  configurable: true
});

Object.defineProperty(obj, "name", {
  value: "Developer",
  get() {
    return "Developer";
  }
}); // TypeError
```

A descriptor cannot simultaneously define a data value and an accessor getter/setter.

## **8. **`configurable: false`** vs **`Object.freeze()`

| Feature                               | `configurable: false` | `Object.freeze()` |
| ------------------------------------- | --------------------- | ----------------- |
| Prevent deleting existing properties  | Yes                   | Yes               |
| Prevent adding new properties         | No                    | Yes               |
| Prevent changing writable data values | Not necessarily       | Yes               |
| Prevent changing enumerable           | Yes                   | Yes               |
| Prevent changing configurable         | Yes                   | Yes               |
| Deeply immutable                      | No                    | No                |

Example:

```js
const account = {
  balance: 5000
};

Object.defineProperty(account, "balance", {
  configurable: false
});

account.balance = 6000; // Allowed
account.accountType = "Savings"; // Allowed

console.log(account);
```

The existing `balance` property cannot be deleted or reconfigured, but its value can change because `writable` remains true.

## **9. Real-world React application scenarios**

### **Scenario 1: Protecting configuration metadata**

Imagine a financial application where the API version should not accidentally be changed after initialization.

```js
const applicationConfig = {
  environment: "production"
};

Object.defineProperty(applicationConfig, "apiVersion", {
  value: "v1",
  writable: false,
  configurable: false,
  enumerable: true
});

applicationConfig.environment = "staging"; // Allowed

applicationConfig.apiVersion = "v2"; // Blocked in strict mode

console.log(applicationConfig.apiVersion); // v1
```

This is useful for preventing accidental changes to application metadata. It is not a replacement for secure configuration management or server-side security.

### **Scenario 2: Understanding React state immutability**

Consider:

```jsx
import { useState } from "react";

function Account() {
  const [account, setAccount] = useState({
    balance: 5000
  });

  function updateBalance() {
    account.balance = 6000;
    setAccount(account);
  }

  return (
    <button onClick={updateBalance}>
      Update Balance
    </button>
  );
}
```

This mutates the existing state object and passes the same reference back to React.

A better implementation:

```js
function updateBalance() {
  setAccount(previous => ({
    ...previous,
    balance: 6000
  }));
}
```

In React, immutable updates are generally the preferred approach. Property descriptors are useful JavaScript language features, but they are not a substitute for predictable state management.

## **10. Senior JavaScript interview questions**

**Q1. What is the difference between **`configurable: true`** and **`writable: true`**?**

`writable` controls whether a property's value can be changed through assignment. `configurable` controls whether the property can be deleted or reconfigured.

**Q2. Can we delete a property when **`writable`** is false?**

Yes, provided `configurable` is true.

**Q3. Can we change **`enumerable`** when **`configurable`** is false?**

No. Changing the enumerable attribute of a non-configurable property throws a `TypeError`.

**Q4. Can we change a non-configurable property's value?**

Yes, if it is writable.

**Q5. Can a non-configurable property become non-writable?**

Yes. A writable non-configurable data property can transition from writable true to false.

**Q6. Can we convert a data property into an accessor property?**

Yes, if the property is configurable. Otherwise, conversion is prohibited.

**Q7. Does **`configurable: false`** prevent adding new properties to an object?**

No. It only restricts the specific property. Use `Object.preventExtensions()` or `Object.freeze()` to prevent adding properties.

**Q8. How can you inspect a property's configurable attribute?**

Use:

```text
Object.getOwnPropertyDescriptor(obj, "propertyName");
```

**Q9. Is **`delete`** always an error for non-configurable properties?**

No. In non-strict mode, deletion generally returns false. In strict mode, it throws a `TypeError`.

**Q10. Does **`Object.freeze()`** make nested properties non-configurable?**

It freezes the object's own properties, not recursively nested objects. Nested objects need separate treatment.

## **11. Tricky output-based interview quiz**

**Test your understanding**

0/4 answered

**1. What is the output?**

const obj = {};\
Object.defineProperty(obj, 'x', {\
  value: 10,\
  configurable: true\
});\
console.log(delete obj.x);

true

false

undefined

TypeError

**2. What happens here?**

const obj = {};\
Object.defineProperty(obj, 'x', {\
  value: 10,\
  writable: true,\
  configurable: false\
});\
obj.x = 20;\
console.log(obj.x);

10

20

undefined

TypeError

**3. What happens here?**

const obj = {};\
Object.defineProperty(obj, 'x', {\
  value: 10,\
  writable: false,\
  configurable: false\
});\
Object.defineProperty(obj, 'x', {\
  writable: true\
});

Works

Returns false

TypeError

Sets x to undefined

**4. What is the output?**

const obj = {};\
Object.defineProperty(obj, 'x', {\
  value: 10,\
  configurable: true\
});\
Object.defineProperty(obj, 'x', {\
  get() { return 50; }\
});\
console.log(obj.x);

10

50

undefined

TypeError

Check answersReset

## **12. Interview-ready answer**

If the interviewer asks, "What is `configurable` in JavaScript?", answer:

> `configurable` is a property descriptor attribute that determines whether an object's property can be deleted or reconfigured. When it is true, we can delete the property, modify its descriptor attributes, and even convert a data property into an accessor property.
>
> When it is false, the property cannot be deleted or freely reconfigured. There is one important exception: if the property is currently writable, we can change writable from true to false, but cannot change it back.
>
> I use property descriptors when I need fine-grained control over object properties. In React applications, I generally prefer immutable state updates rather than relying on property descriptors for state management.

## **Quick revision**

| Attribute      | Main responsibility                         |
| -------------- | ------------------------------------------- |
| `writable`     | Can the value change?                       |
| `enumerable`   | Does it appear in enumerable-key iteration? |
| `configurable` | Can it be deleted or reconfigured?          |

**Next logical topic:** `Object.defineProperty()` vs `Object.defineProperties()` vs `Object.getOwnPropertyDescriptor()` — practical coding questions and descriptor manipulation.

# `Object.defineProperty()`** vs **`Object.defineProperties()`** vs **`Object.getOwnPropertyDescriptor()`** – Senior JavaScript Interview Preparation**

These three JavaScript methods are closely related, but each serves a different purpose:

1. `Object.defineProperty()` – Defines or modifies one property.
2. `Object.defineProperties()` – Defines or modifies multiple properties.
3. `Object.getOwnPropertyDescriptor()` – Reads the descriptor configuration of one property.

All three are important when working with property descriptors, immutability, JavaScript libraries, and object manipulation.

## **1. Object.defineProperty()**

`Object.defineProperty()` allows you to define or modify a single property with precise control over its descriptor attributes.

**Syntax:**

```text
Object.defineProperty(object, propertyName, descriptor);
```

Example:

```js
const user = {};

Object.defineProperty(user, "id", {
  value: 101,
  writable: false,
  enumerable: true,
  configurable: false
});

console.log(user.id); // 101

user.id = 999;

console.log(user.id); // 101 (non-strict mode)
```

### **Understanding the descriptor**

| Attribute      | Purpose                                        |
| -------------- | ---------------------------------------------- |
| `value`        | Property value                                 |
| `writable`     | Whether the value can be changed               |
| `enumerable`   | Whether it appears in enumerable-key iteration |
| `configurable` | Whether it can be deleted or reconfigured      |
| `get`          | Getter function                                |
| `set`          | Setter function                                |

Remember:

* Data properties use `value` and `writable`.
* Accessor properties use `get` and `set`.
* A descriptor cannot combine `value`/`writable` with `get`/`set`.

### **Example: Updating an existing property**

```js
const account = {
  balance: 5000
};

Object.defineProperty(account, "balance", {
  writable: false
});

console.log(account.balance); // 5000
```

When updating an existing property, omitted descriptor attributes retain their current values. They do not automatically become false.

This distinction is important:

```js
const account = {};

Object.defineProperty(account, "balance", {
  value: 5000
});

console.log(
  Object.getOwnPropertyDescriptor(account, "balance")
);
```

Output:

```text
{
  value: 5000,
  writable: false,
  enumerable: false,
  configurable: false
}
```

## **2. Object.defineProperties()**

`Object.defineProperties()` allows you to define or modify multiple properties in a single operation.

**Syntax:**

```text
Object.defineProperties(object, {
  property1: descriptor1,
  property2: descriptor2
});
```

Example:

```js
const account = {};

Object.defineProperties(account, {
  accountNumber: {
    value: "ACC-101",
    writable: false,
    enumerable: true,
    configurable: false
  },

  balance: {
    value: 5000,
    writable: true,
    enumerable: true,
    configurable: true
  },

  accountType: {
    value: "Savings",
    writable: true,
    enumerable: true,
    configurable: true
  }
});

console.log(account.accountNumber); // ACC-101
console.log(account.balance); // 5000
console.log(account.accountType); // Savings
```

All three properties have independent descriptor configurations.

### **Practical example: Banking application**

Suppose you are creating an account object with:

* Account ID: Read-only.
* Balance: Read-write.
* Account type: Read-only.
* Internal metadata: Non-enumerable.

```js
const account = {};

Object.defineProperties(account, {
  accountId: {
    value: "ACC-1001",
    writable: false,
    enumerable: true,
    configurable: false
  },

  balance: {
    value: 25000,
    writable: true,
    enumerable: true,
    configurable: true
  },

  accountType: {
    value: "Savings",
    writable: false,
    enumerable: true,
    configurable: false
  },

  internalCode: {
    value: "BANK-IND-01",
    writable: false,
    enumerable: false,
    configurable: false
  }
});

account.balance = 30000;

console.log(account.balance); // 30000
console.log(Object.keys(account));
// ["accountId", "balance", "accountType"]

console.log(account.internalCode); // BANK-IND-01
```

Notice that `internalCode` is still accessible even though it is not enumerable.

**Important:** `Object.defineProperties()` is not a general-purpose transaction system. If one descriptor is invalid, the operation can throw, and you should not assume that no earlier property definitions were applied.

## **3. Object.getOwnPropertyDescriptor()**

This method retrieves the descriptor of a specific own property.

**Syntax:**

```text
Object.getOwnPropertyDescriptor(object, propertyName);
```

Example:

```js
const user = {};

Object.defineProperty(user, "name", {
  value: "Sudhir",
  writable: false,
  enumerable: true,
  configurable: true
});

const descriptor =
  Object.getOwnPropertyDescriptor(user, "name");

console.log(descriptor);
```

Output:

```text
{
  value: "Sudhir",
  writable: false,
  enumerable: true,
  configurable: true
}
```

It returns a new descriptor object containing the property's descriptor information.

### **Example: Checking whether a property is writable**

```js
const account = {
  balance: 5000
};

const descriptor =
  Object.getOwnPropertyDescriptor(account, "balance");

if (descriptor.writable) {
  console.log("Balance can be modified");
} else {
  console.log("Balance is read-only");
}
```

Output:

```text
Balance can be modified
```

### **Important: Own property vs inherited property**

`Object.getOwnPropertyDescriptor()` only checks an object's own properties. It does not return inherited property descriptors.

```js
const parent = {
  role: "admin"
};

const child = Object.create(parent);

console.log(
  Object.getOwnPropertyDescriptor(child, "role")
); // undefined

console.log(child.role); // admin
```

To inspect the inherited descriptor:

```js
console.log(
  Object.getOwnPropertyDescriptor(parent, "role")
);
```

## **4. Comparison of all three methods**

| Feature                  | `defineProperty()`  | `defineProperties()`       | `getOwnPropertyDescriptor()`      |
| ------------------------ | ------------------- | -------------------------- | --------------------------------- |
| Main purpose             | Define one property | Define multiple properties | Inspect one property              |
| Modifies object          | Yes                 | Yes                        | No                                |
| Reads descriptor         | No                  | No                         | Yes                               |
| Supports getters/setters | Yes                 | Yes                        | Returns getter/setter information |
| Supports writable        | Yes                 | Yes                        | Reports writable                  |
| Supports enumerable      | Yes                 | Yes                        | Reports enumerable                |
| Supports configurable    | Yes                 | Yes                        | Reports configurable              |

**Easy way to remember:**

* `defineProperty` = Create or modify one.
* `defineProperties` = Create or modify many.
* `getOwnPropertyDescriptor` = Inspect one.

## **5. Practical descriptor manipulation**

Let's combine all three methods in one real-world example.

**Requirement:** Create a financial account object, protect its account ID, allow balance changes, and inspect its property descriptors.

```js
const account = {};

Object.defineProperties(account, {
  accountId: {
    value: "ACC-1001",
    writable: false,
    enumerable: true,
    configurable: false
  },

  balance: {
    value: 10000,
    writable: true,
    enumerable: true,
    configurable: true
  }
});

// Step 1: Read account ID descriptor
const idDescriptor =
  Object.getOwnPropertyDescriptor(account, "accountId");

console.log(idDescriptor.writable); // false

// Step 2: Read balance descriptor
const balanceDescriptor =
  Object.getOwnPropertyDescriptor(account, "balance");

console.log(balanceDescriptor.writable); // true

// Step 3: Update balance
account.balance = 15000;

console.log(account.balance); // 15000

// Step 4: Make balance read-only
Object.defineProperty(account, "balance", {
  writable: false
});

console.log(
  Object.getOwnPropertyDescriptor(account, "balance")
);
```

This demonstrates defining, inspecting, and modifying property descriptors.

## **6. Getter and setter manipulation**

Another important use case is controlling access to a property.

For example, instead of allowing direct balance modification, expose a getter and setter with validation.

```js
const account = {
  _balance: 5000
};

Object.defineProperty(account, "balance", {
  enumerable: true,
  configurable: false,

  get() {
    return this._balance;
  },

  set(value) {
    if (typeof value !== "number" || value < 0) {
      throw new Error("Invalid balance");
    }

    this._balance = value;
  }
});

account.balance = 7000;

console.log(account.balance); // 7000

account.balance = -100; // Error
```

**Important:** This is an example of validation, not true private storage. `_balance` remains accessible and mutable. For actual private instance data, consider JavaScript private fields (`#balance`).

### **Interview question: Can we use **`writable`** with getters and setters?**

No. Accessor descriptors use `get` and `set`, not `value` and `writable`.

## **7. Other useful descriptor-related methods**

These methods often appear in senior JavaScript interviews.

| Method                               | Purpose                                                              |
| ------------------------------------ | -------------------------------------------------------------------- |
| `Object.getOwnPropertyDescriptors()` | Retrieves all own property descriptors                               |
| `Object.getOwnPropertyNames()`       | Returns all own string property names, including non-enumerable ones |
| `Object.keys()`                      | Returns own enumerable string keys                                   |
| `Object.getOwnPropertySymbols()`     | Returns own symbol keys                                              |
| `Object.hasOwn()`                    | Checks whether an object has a specific own property                 |
| `Reflect.defineProperty()`           | Defines a property and returns a Boolean success result              |

### **Example: Inspecting all descriptors**

```js
const user = {
  name: "Sudhir",
  age: 30
};

Object.defineProperty(user, "id", {
  value: 101,
  enumerable: false
});

console.log(
  Object.getOwnPropertyDescriptors(user)
);
```

This retrieves descriptors for `name`, `age`, and `id`, including the non-enumerable property.

### `Object.defineProperty()`** vs **`Reflect.defineProperty()`

```js
const user = {};

const result = Reflect.defineProperty(user, "id", {
  value: 101,
  writable: false
});

console.log(result); // true
```

The difference:

* `Object.defineProperty()` returns the target object or throws an exception if the definition fails.
* `Reflect.defineProperty()` returns `true` or `false` when the definition succeeds or fails.

## **8. Senior-level interview questions and answers**

**Q1. What happens if you call **`Object.defineProperty()`** on an existing property without specifying all descriptor attributes?**

Existing descriptor attributes are preserved if omitted. For a new property, omitted descriptor attributes default to false.

**Q2. Can **`Object.defineProperties()`** define both data and accessor properties?**

Yes. Each property can independently be a data property or accessor property.

**Q3. What does **`Object.getOwnPropertyDescriptor()`** return for a missing property?**

It returns `undefined`.

**Q4. Does **`Object.getOwnPropertyDescriptor()`** inspect inherited properties?**

No. It only returns descriptors for own properties.

**Q5. How do you retrieve descriptors for all properties?**

Use `Object.getOwnPropertyDescriptors()`.

**Q6. Can we redefine a non-configurable property?**

Only within specific restrictions. For example, a writable non-configurable data property can have its value changed, and its writable attribute can be changed from true to false. Other descriptor changes are restricted.

**Q7. What is the difference between **`Object.keys()`** and **`Object.getOwnPropertyNames()`**?**

`Object.keys()` returns own enumerable string keys. `Object.getOwnPropertyNames()` returns all own string keys, including non-enumerable ones.

**Q8. Can we create a read-only property with **`Object.defineProperty()`**?**

Yes, set `writable: false`.

**Q9. Can **`Object.defineProperties()`** define properties on an existing object?**

Yes. It can add new properties or modify existing ones, subject to descriptor restrictions.

**Q10. What is the difference between an accessor property and a data property?**

A data property stores a value and can have a writable attribute. An accessor property uses getter and setter functions to control reading and writing.

## **9. Tricky coding interview questions**

Try predicting the output before checking the answers.

**JavaScript descriptor challenge**

5/5 answered

**1. What is the output?**

const obj = {};\
Object.defineProperty(obj, 'x', {\
  value: 10,\
  configurable: true\
});\
Object.defineProperty(obj, 'x', {\
  writable: true\
});\
obj.x = 20;\
console.log(obj.x);

10

20

undefined

TypeError

**Incorrect — 20**

The property is configurable, so writable can be changed to true. Assignment then succeeds.

**2. What does this return?**

const parent = { role: 'admin' };\
const child = Object.create(parent);\
console.log(Object.getOwnPropertyDescriptor(child, 'role'));

The parent descriptor

undefined

'admin'

TypeError

**Correct**

The method only inspects own properties. role is inherited from parent.

**3. What happens here?**

const obj = {};\
Object.defineProperties(obj, {\
  a: { value: 10, enumerable: true },\
  b: { value: 20, enumerable: true }\
});\
console.log(Object.keys(obj));

[]

['a']

['a', 'b']

TypeError

**Correct**

Both properties explicitly have enumerable: true.

**4. What is the output?**

const obj = {};\
Object.defineProperty(obj, 'x', {\
  value: 10,\
  writable: true,\
  configurable: false\
});\
Object.defineProperty(obj, 'x', {\
  writable: false\
});\
console.log(obj.x);

10

undefined

TypeError

false

**Correct**

A non-configurable writable property can be changed to non-writable. Its value remains 10.

**5. What does this return?**

const obj = { x: 10 };\
console.log(\
  Object.getOwnPropertyDescriptor(obj, 'missing')\
);

null

false

undefined

TypeError

**Incorrect — undefined**

A missing own property has no descriptor, so the method returns undefined.

Check answersReset

## **3 / 5 correct**

## **10. Real-world React interview scenario**

**Question: You receive an API response containing account details. How would you prevent accidental modification of important metadata while allowing the balance to change?**

Interview-ready response:

> First, I would identify which fields should be immutable and which fields need to remain mutable.
>
> For example, account ID and account creation metadata should not be modified accidentally, whereas balance may need to change through business operations.
>
> I can use `Object.defineProperties()` to configure individual property descriptors and `Object.getOwnPropertyDescriptor()` to inspect those settings.
>
> However, in React, I would keep server data and UI state management separate. I would use immutable state updates for balance changes, validate business operations, and enforce critical financial rules on the backend. Property descriptors are useful for controlling accidental mutation in JavaScript, but they are not a security boundary.

## **11. Interview-ready summary**

> `Object.defineProperty()` defines or modifies one property with specific descriptor attributes. `Object.defineProperties()` performs the same operation for multiple properties. `Object.getOwnPropertyDescriptor()` retrieves the descriptor of an object's own property, allowing us to inspect whether it is writable, enumerable, or configurable.
>
> These methods are useful when implementing controlled object properties, getters and setters, read-only metadata, and library APIs. In React applications, I would primarily use immutable state updates for predictable rendering and reserve property descriptors for specific object-level requirements.

## **Quick revision cheat sheet**

```text
// Define one property
Object.defineProperty(obj, "id", {
  value: 101,
  writable: false
});

// Define multiple properties
Object.defineProperties(obj, {
  name: { value: "Sudhir", enumerable: true },
  age: { value: 30, enumerable: true }
});

// Inspect one property
Object.getOwnPropertyDescriptor(obj, "id");

// Inspect all properties
Object.getOwnPropertyDescriptors(obj);
```

**Recommended next topic:** `Object.preventExtensions()` vs `Object.seal()` vs `Object.freeze()` — including internal descriptor changes, practical examples, and tricky output-based interview questions.
