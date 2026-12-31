`writable: false` makes a specific property of an object **read-only**. Once defined, its value cannot be overwritten with an assignment operator (`=`).

It is configured using `Object.defineProperty()` or `Object.defineProperties()`.

---

**Basic Usage**

```javascript
const user = {};

Object.defineProperty(user, "id", {
  value: 101,
  writable: false,     // Cannot be overwritten
  configurable: true,  // Can still be deleted or reconfigured
  enumerable: true     // Shows up in loops/keys
});

console.log(user.id); // 101

// Attempting to overwrite
user.id = 999; 

console.log(user.id); // 101 (reassignment was ignored)

```

> **Strict Mode Behavior:** In standard non-strict mode, reassigning a `writable: false` property fails silently. In **strict mode** (`"use strict";`), it throws a `TypeError: Cannot assign to read-only property 'id' of object`.

---

**Key Use Cases**

* **Constants on Objects:** Protecting critical metadata (like unique IDs, version numbers, or API endpoints) from accidental modification.
* **Libraries and APIs:** Safeguarding internal framework properties or prototype methods from being overwritten by external code.
* **Targeted Immutability:** Unlike `Object.freeze()` (which locks the *entire* object), `writable: false` lets you freeze specific properties while leaving others mutable:

```javascript
const account = {
  balance: 500
};

// Lock the account number, but leave balance mutable
Object.defineProperty(account, "accountNumber", {
  value: "ACC-987654",
  writable: false
});

account.balance += 100;    // Works! (balance is 600)
account.accountNumber = "ACC-000000"; // Blocked!

```

---

**`writable: false` vs `configurable: false**`

| Descriptor         | What it Controls                  | If set to `false`                                                                |
| ------------------ | --------------------------------- | -------------------------------------------------------------------------------- |
| **`writable`**     | The property's value              | You cannot change the value via assignment (`obj.prop = val`).                   |
| **`configurable`** | The property's setup and deletion | You cannot `delete obj.prop` and cannot modify its property descriptor settings. |

*(Note: If `writable: false` but `configurable: true`, someone can still delete the property or change `writable` back to `true` using `Object.defineProperty`.)*

*******************

# **2.3.2 **`writable: false`** – Senior JavaScript / React Developer Interview Preparation**

Your notes are correct. Let's go deeper into how `writable: false` works, how it differs from `configurable: false`, and where it is useful in real-world JavaScript and React applications.

## **1. What is **`writable: false`**?**

`writable` is a property descriptor attribute that determines whether the value of an object's **data property can be changed through assignment**.

* `writable: true`: The property value can be changed.
* `writable: false`: The property value cannot be changed through normal assignment.

```js
const user = {};

Object.defineProperty(user, "id", {
  value: 101,
  writable: false,
  enumerable: true,
  configurable: true
});

user.id = 999;

console.log(user.id); // 101
```

**Important:** `const` protects the variable binding, whereas `writable: false` protects an individual object property.

## **2. Strict mode vs non-strict mode**

The behavior changes depending on whether JavaScript is executing in strict mode.

**Non-strict mode:**

```js
const user = {};

Object.defineProperty(user, "id", {
  value: 101,
  writable: false
});

user.id = 999;

console.log(user.id); // 101
```

The assignment silently fails.

**Strict mode:**

```js
"use strict";

const user = {};

Object.defineProperty(user, "id", {
  value: 101,
  writable: false
});

user.id = 999; // TypeError
```

The assignment throws a `TypeError`.

Note: ES modules and class bodies are automatically strict mode. React application code commonly executes in strict mode depending on the build and execution environment.

## **3. Default property descriptor values**

One of the most important interview concepts is that omitted descriptor attributes default to `false` when using `Object.defineProperty()`.

```js
const employee = {};

Object.defineProperty(employee, "name", {
  value: "Sudhir"
});

console.log(employee.name); // Sudhir

console.log(
  Object.getOwnPropertyDescriptor(employee, "name")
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

Compare this with normal object properties:

```js
const employee = {
  name: "Sudhir"
};

console.log(
  Object.getOwnPropertyDescriptor(employee, "name")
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

**Interview takeaway:** Properties created through object literals are normally writable, enumerable, and configurable. Properties created through `Object.defineProperty()` default to all three being false unless explicitly specified.

## **4. **`writable: false`** vs **`configurable: false`

These two attributes control different aspects of a property.

| Operation                          | `writable: false`                | `configurable: false`       |
| ---------------------------------- | -------------------------------- | --------------------------- |
| Change value through assignment    | Blocked                          | Allowed if writable is true |
| Delete property                    | Allowed if configurable is true  | Blocked                     |
| Change enumerable                  | Possible if configurable is true | Blocked                     |
| Change writable from false to true | Possible if configurable is true | Blocked                     |
| Change writable from true to false | Allowed                          | Allowed                     |

### **Example A: Writable false, configurable true**

```js
const user = {};

Object.defineProperty(user, "id", {
  value: 101,
  writable: false,
  configurable: true
});

// Assignment is blocked
user.id = 999;

console.log(user.id); // 101

// But property can be deleted
delete user.id;

console.log(user.id); // undefined
```

### **Example B: Writable true, configurable false**

```js
const user = {};

Object.defineProperty(user, "id", {
  value: 101,
  writable: true,
  configurable: false
});

user.id = 999;

console.log(user.id); // 999

delete user.id;

console.log(user.id); // 999
```

Here, the value can change, but the property cannot be deleted.

### **Example C: Both false**

```js
const user = {};

Object.defineProperty(user, "id", {
  value: 101,
  writable: false,
  configurable: false
});

user.id = 999;
delete user.id;

console.log(user.id); // 101
```

The property is protected against both assignment and deletion.

## **5. Can **`writable`** be changed back to true?**

This is a common senior-level interview question.

**Yes, but only when **`configurable`** is true.**

```js
const account = {};

Object.defineProperty(account, "accountNumber", {
  value: "ACC-101",
  writable: false,
  configurable: true
});

Object.defineProperty(account, "accountNumber", {
  writable: true
});

account.accountNumber = "ACC-999";

console.log(account.accountNumber); // ACC-999
```

However:

```js
const account = {};

Object.defineProperty(account, "accountNumber", {
  value: "ACC-101",
  writable: false,
  configurable: false
});

Object.defineProperty(account, "accountNumber", {
  writable: true
}); // TypeError
```

A non-configurable, non-writable data property cannot be made writable again.

One nuance: a non-configurable property that is currently writable can be made non-writable, but cannot subsequently be made writable again.

## **6. **`writable: false`** does not make nested objects immutable**

This is especially important when working with API responses and React state.

```js
const account = {
  details: {
    balance: 500
  }
};

Object.defineProperty(account, "details", {
  writable: false
});

account.details = {}; // Blocked

account.details.balance = 1000; // Allowed!

console.log(account.details.balance); // 1000
```

Why?

Because `writable: false` prevents replacing the `details` property value. It does not prevent modifying the object referenced by that property.

To protect nested objects, you need a suitable deep immutability strategy.

## **7. **`writable: false`** vs **`Object.freeze()`

| Feature                     | `writable: false`             | `Object.freeze()`              |
| --------------------------- | ----------------------------- | ------------------------------ |
| Scope                       | Individual property           | All own properties             |
| Prevents assignment         | Yes, for that property        | Yes, for own data properties   |
| Prevents deletion           | Only if configurable is false | Yes                            |
| Prevents adding properties  | No                            | Yes                            |
| Shallow or deep             | Individual property only      | Shallow                        |
| Allows selective protection | Yes                           | No, freezes all own properties |

Example:

```js
const account = {
  accountNumber: "ACC-101",
  balance: 500
};

Object.defineProperty(account, "accountNumber", {
  writable: false
});

account.balance = 1000; // Allowed
account.accountNumber = "ACC-999"; // Blocked

console.log(account);
```

This is useful when only specific properties must remain unchanged.

## **8. **`writable: false`** with arrays**

Array elements are also object properties.

```js
const numbers = [10, 20, 30];

Object.defineProperty(numbers, "0", {
  writable: false
});

numbers[0] = 100;

console.log(numbers); // [10, 20, 30]

numbers[1] = 200;

console.log(numbers); // [10, 200, 30]
```

However, array methods can behave differently depending on which properties they need to modify.

```js
const numbers = [10, 20, 30];

Object.defineProperty(numbers, "0", {
  writable: false
});

numbers.push(40);

console.log(numbers); // [10, 20, 30, 40]
```

`push()` works because it writes to a new index.

But:

```text
numbers.shift(); // TypeError in strict mode
```

`shift()` needs to move elements between indexes, including writing to the non-writable index `0`.

## **9. Real-world React application scenarios**

### **Scenario 1: Protecting API metadata**

Suppose a banking application receives account information from an API. The account identifier should not accidentally change during processing.

```js
function protectAccountMetadata(account) {
  Object.defineProperty(account, "accountId", {
    writable: false,
    configurable: false
  });

  return account;
}

const account = {
  accountId: "ACC-101",
  balance: 5000
};

protectAccountMetadata(account);

account.balance = 6000; // Allowed
account.accountId = "ACC-999"; // Blocked
```

This protects against accidental mutation inside trusted application code. It is not a security boundary against malicious code or a substitute for server-side validation.

### **Scenario 2: Why this matters for React state**

Consider this example:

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
    <div>
      <p>Balance: {account.balance}</p>
      <button onClick={updateBalance}>
        Update Balance
      </button>
    </div>
  );
}
```

This mutates the existing state object and passes the same reference back to React. React may skip the update because the new state is `Object.is`-equal to the previous state.

**Correct approach:**

```js
function updateBalance() {
  setAccount(previous => ({
    ...previous,
    balance: 6000
  }));
}
```

In React applications, prefer immutable state updates rather than relying on `writable: false` to manage state immutability.

## **10. Senior JavaScript interview questions and answers**

**Q1. Does **`writable: false`** prevent deleting a property?**

No. Deletion is controlled by `configurable`, not `writable`.

**Q2. Can we modify another property if one property has **`writable: false`**?**

Yes. The restriction applies only to the specific property.

**Q3. Can we change a non-writable property using **`Object.defineProperty()`**?**

Yes, if the property is configurable. Otherwise, its value cannot be changed.

**Q4. Does **`writable: false`** protect nested objects?**

No. It prevents replacing the property's value, not modifying the referenced nested object.

**Q5. What happens if we assign a new value in strict mode?**

JavaScript throws a `TypeError`.

**Q6. What are the default descriptor values in **`Object.defineProperty()`**?**

`writable`, `enumerable`, and `configurable` default to `false`.

**Q7. Does **`writable: false`** make an object immutable?**

No. It makes only one data property non-writable. Other properties can remain mutable.

**Q8. Does **`Object.freeze()`** internally make properties non-writable?**

For own data properties, it sets `writable: false` and `configurable: false`, and prevents extensions. Accessor properties are made non-configurable, but their setters can still execute.

**Q9. Can **`writable: false`** prevent changes through **`Object.assign()`**?**

It can prevent assignment to the protected property. In strict-mode execution, `Object.assign()` generally throws a `TypeError` when it attempts to write to that property.

**Q10. Is **`writable: false`** a security mechanism?**

No. It helps prevent accidental modifications, but should not be treated as a security boundary.

## **11. Tricky output-based interview questions**

Try predicting the output before revealing the answers.

**Knowledge check**

4/4 answered

**1. What is the output?**

Predict the output

const obj = {};\
Object.defineProperty(obj, 'x', { value: 10 });\
obj.x = 20;\
console.log(obj.x);

10

20

undefined

TypeError

**Incorrect — 10**

writable defaults to false. In this non-strict example, assignment silently fails.

**2. What happens here?**

Predict the output

'use strict';\
const obj = {};\
Object.defineProperty(obj, 'x', { value: 10 });\
obj.x = 20;\
console.log(obj.x);

10

20

undefined

TypeError

**Correct**

The property is non-writable, and strict-mode assignment throws before console.log executes.

**3. Can this property be deleted?**

Predict the output

const obj = {};\
Object.defineProperty(obj, 'x', {\
  value: 10,\
  writable: false,\
  configurable: true\
});\
console.log(delete obj.x);\
console.log(obj.x);

false, 10

true, undefined

true, 10

TypeError

**Correct**

configurable is true, so deletion succeeds. writable does not control deletion.

**4. What is the final value?**

Predict the output

const obj = { nested: { value: 10 } };\
Object.defineProperty(obj, 'nested', { writable: false });\
obj.nested.value = 50;\
console.log(obj.nested.value);

10

50

undefined

TypeError

**Correct**

The nested reference cannot be replaced, but its referenced object's value property remains writable.

Check answersReset

## **3 / 4 correct**

## **12. Interview-ready answer**

If an interviewer asks, "What is `writable: false` in JavaScript?", you can answer:

> `writable: false` is a property descriptor attribute used with `Object.defineProperty()` or `Object.defineProperties()` to make a specific object's data property read-only. It prevents changing the property value through normal assignment. In non-strict mode, an invalid assignment silently fails, whereas strict mode throws a TypeError.
>
> It is different from `configurable: false`, which prevents deleting a property or changing its descriptor configuration. If `writable` is false but `configurable` is true, the property can still be deleted or reconfigured.
>
> In React applications, I generally prefer immutable state updates using spread syntax or tools like Immer rather than using property descriptors to manage state immutability.

## **Quick revision**

| Concept                   | Remember                                        |
| ------------------------- | ----------------------------------------------- |
| `writable: false`         | Prevents assignment                             |
| `configurable: false`     | Prevents deletion and most descriptor changes   |
| `enumerable: false`       | Excludes property from enumerable-key iteration |
| `Object.freeze()`         | Shallowly freezes an object                     |
| Strict mode               | Invalid assignment throws TypeError             |
| `Object.defineProperty()` | Omitted descriptor flags default to false       |

**Next topic in this JavaScript series:** `2.3.3 configurable: false` — property deletion, descriptor restrictions, and tricky interview output questions.
