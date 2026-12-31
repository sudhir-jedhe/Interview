In JavaScript, **mutable** means that a value or data structure's internal contents can be changed after it is created **without creating an entirely new value in memory**.

---

### Mutable vs. Immutable Types

JavaScript types are divided into two fundamental memory categories:

```text
┌─────────────────────────────────────────────────────────────┐
│ 1. Immutable (Primitives)                                   │
│    • Stored by VALUE in memory                              │
│    • Cannot be altered in-place                             │
│    • string, number, boolean, null, undefined, symbol,      │
│      bigint                                                 │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ 2. Mutable (Reference Types)                                │
│    • Stored by REFERENCE in memory                          │
│    • Can be mutated in-place                                │
│    • Objects (`{}`), Arrays (`[]`), Functions, Maps, Sets   │
└─────────────────────────────────────────────────────────────┘

```

---

### 1. How Mutation Works in Reference Types

When you modify an object or array, you mutate the data in the existing memory heap location:

```javascript
// Arrays are mutable
const numbers = [1, 2, 3];
numbers.push(4);      // Mutated in-place
numbers[0] = 99;      // Mutated in-place

console.log(numbers); // [99, 2, 3, 4] (Same array reference)

// Objects are mutable
const user = { name: "Alice" };
user.name = "Bob";    // Mutated property
user.age = 30;        // Added property

console.log(user);    // { name: "Bob", age: 30 }

```

---

### 2. The Mutation Side Effect (Shared References)

Because mutable objects are passed by reference (pointing to the same memory address), mutating an object through one variable affects all other variables pointing to that same reference:

```javascript
const original = { theme: "light" };
const copy = original; // Copies the REFERENCE, not the data

copy.theme = "dark";   // Mutates the shared object

console.log(original.theme); // "dark" (Unintended side effect!)

```

---

### 3. Contrast: Primitives are Immutable

Primitives cannot be modified in place. Operations that appear to change them actually return a **new value**:

```javascript
let str = "hello";

// Attempting to mutate an index fails silently (or throws in strict mode)
str[0] = "H";
console.log(str); // "hello" (Unchanged)

// String methods return a NEW string; they do not mutate `str`
const upper = str.toUpperCase();
console.log(str);   // "hello" (Original remains untouched)
console.log(upper); // "HELLO" (New memory allocation)

```

---

### Summary: Array Method Mutability Cheat Sheet

This is an excellent cheat sheet structure. JavaScript's array methods are heavily split between those that alter the original array (mutating) and those that return a brand new array (immutable).

Here is your **Array Method Mutability Cheat Sheet**, cleanly organized for quick reference:

| Operation Type               | Mutable (Modifies in-place)               | Immutable (Returns new copy)                           |
| ---------------------------- | ----------------------------------------- | ------------------------------------------------------ |
| **Adding / Removing**        | `push()`, `pop()`, `shift()`, `unshift()` | `concat()`, `[...arr, item]`, `slice()`                |
| **Reordering / Modifying**   | `sort()`, `reverse()`, `splice()`         | `toSorted()`, `toReversed()`, `toSpliced()`            |
| **Transforming / Filtering** | `fill()`, `copyWithin()`                  | `map()`, `filter()`, `reduce()`, `flat()`, `flatMap()` |
| **Replacing at Index**       | `arr[index] = value`                      | `with(index, value)`                                   |

### The "Copying" Counterparts (Introduced in ES2023)

Historically, you had to manually copy an array (e.g., `[...arr].sort()`) to avoid mutating it when sorting or reversing. The newest methods (the `to...` prefix and `with()`) do this automatically:

* **`toSorted()`**: Returns a new sorted array.
* **`toReversed()`**: Returns a new reversed array.
* **`toSpliced()`**: Returns a new array with elements removed/replaced.
* **`with()`**: Returns a new array with a specific index replaced (e.g., `arr.with(1, "newVal")` instead of `arr[1] = "newVal"`).        |

In JavaScript, **`const` prevents variable reassignment**, but it **does not make objects immutable**. To make object values immutable, you must use methods like `Object.freeze()`, `Object.seal()`, or deep-freezing utilities.

---

### 1. `const`: Immutable Variable Binding (Not Value)

`const` creates an immutable binding to a memory address. It prevents reassigning the variable identifier to a new value, but properties inside a reference object can still be mutated.

```javascript
const user = { name: "Alice", age: 25 };

// ❌ Reassignment is blocked:
user = { name: "Bob" }; // TypeError: Assignment to constant variable.

// ✅ Internal property mutation is ALLOWED:
user.age = 26;
user.role = "Admin";
delete user.name;

console.log(user); // { age: 26, role: 'Admin' }

```

---
Note: Object.freeze doe shallow object freeze not nested oject

### 2. Making Objects Immutable: Methods Comparison

JavaScript provides native `Object` methods with increasing levels of immutability:

| Method                              | Add New Properties? | Delete Properties? | Modify Existing Values? | Reconfigure Descriptors? |
| ----------------------------------- | ------------------- | ------------------ | ----------------------- | ------------------------ |
| **Normal Object**                   | ✅ Yes               | ✅ Yes              | ✅ Yes                   | ✅ Yes                    |
| **`Object.preventExtensions(obj)`** | ❌ No                | ✅ Yes              | ✅ Yes                   | ✅ Yes                    |
| **`Object.seal(obj)`**              | ❌ No                | ❌ No               | ✅ Yes                   | ❌ No                     |
| **`Object.freeze(obj)`**            | ❌ No                | ❌ No               | ❌ No                    | ❌ No                     |

---

### 3. Using `Object.freeze()` (Shallow Immutability)

`Object.freeze()` makes an object's direct properties read-only (`writable: false, configurable: false`):

```javascript
const config = Object.freeze({
  endpoint: "https://api.example.com",
  timeout: 5000,
});

config.timeout = 10000; // Ignored in non-strict mode; throws TypeError in "use strict"
config.retries = 3;     // ❌ Cannot add
delete config.endpoint; // ❌ Cannot delete

console.log(config.timeout); // 5000

```

---

### 4. The Nested Object Trap: Shallow Freezing

`Object.freeze()` only freezes top-level keys. Nested objects remain mutable by default:

```javascript
const profile = Object.freeze({
  name: "Alice",
  preferences: {
    theme: "dark", // Nested reference is NOT frozen
  },
});

profile.preferences.theme = "light"; // ✅ Allowed!
console.log(profile.preferences.theme); // "light"

```

#### Solution: Recursive Deep Freeze Function

```javascript
function deepFreeze(obj) {
  // Retrieve property names
  const propNames = Reflect.ownKeys(obj);

  // Freeze properties before freezing self
  for (const name of propNames) {
    const value = obj[name];
    if (value && typeof value === "object") {
      deepFreeze(value);
    }
  }

  return Object.freeze(obj);
}

const safeProfile = deepFreeze({
  name: "Alice",
  preferences: { theme: "dark" },
});

safeProfile.preferences.theme = "light"; // ❌ Cannot mutate nested values

```

---

### Summary

* **`const`**: Protects the **variable identifier** from reassignment (prevents `user = ...`).
* **`Object.freeze()`**: Protects the **top-level object properties** from mutation, addition, or deletion.
* **`deepFreeze()` / Immutable libraries (e.g., Immer, Immutable.js)**: Protects the **entire nested data structure**.

*********************

# **2.3.4 What Is Mutable in JavaScript? – Senior React Developer Interview Preparation**

Your notes cover an important JavaScript concept. For senior React interviews, you should understand not only what mutation means, but also how it affects object references, React rendering, state management, performance, and debugging.

One important correction: JavaScript does not formally divide all values into "primitives stored by value" and "objects stored by reference" as a literal memory-layout guarantee. A better way to explain it is that **primitive values are immutable, while objects are mutable, and variables holding objects contain references to those objects.**

## **1. What is mutability?**

Mutability means the ability to change an existing object's internal state after it has been created.

Example:

```js
const user = {
  name: "Alice",
  age: 25
};

// Mutating existing object
user.age = 30;

console.log(user);
// { name: "Alice", age: 30 }
```

We modified the existing object without creating a replacement object.

**Immutable operation:**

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

console.log(user === updatedUser); // false
```

Here, we created a new object and retained the original object unchanged.

## **2. Mutable vs immutable data types**

| JavaScript type | Mutable? | Example              |
| --------------- | -------- | -------------------- |
| String          | No       | `"hello"`            |
| Number          | No       | `100`                |
| Boolean         | No       | `true`               |
| Undefined       | No       | `undefined`          |
| Null            | No       | `null`               |
| Symbol          | No       | `Symbol("id")`       |
| BigInt          | No       | `100n`               |
| Object          | Yes      | `{ name: "Alice" }`  |
| Array           | Yes      | `[1, 2, 3]`          |
| Map             | Yes      | `new Map()`          |
| Set             | Yes      | `new Set()`          |
| Date            | Yes      | `new Date()`         |
| Function object | Yes      | `function test() {}` |

Remember that a function's properties can be mutated, even though its executable behavior is not generally changed by modifying those properties.

## **3. How object mutation works**

Consider two variables referencing the same object.

```js
const original = {
  name: "Alice"
};

const copy = original;

copy.name = "Bob";

console.log(original.name); // Bob
console.log(copy.name);     // Bob

console.log(original === copy); // true
```

**Reference-sharing concept**

**original**

**copy**

**Same object**

# **name: "Bob"**

One object, two references

Changing the object through either reference is visible through the other.

The assignment `copy = original` does not create another object. It copies the reference.

### **Interview question: Is JavaScript pass-by-reference?**

JavaScript is technically **pass-by-value**.

When an object is passed to a function, the value being copied is the object reference.

```js
const user = {
  name: "Alice"
};

function updateUser(person) {
  person.name = "Bob";
}

updateUser(user);

console.log(user.name); // Bob
```

The function receives a copy of the reference, which still points to the same object.

But reassignment behaves differently:

```js
const user = {
  name: "Alice"
};

function replaceUser(person) {
  person = {
    name: "Bob"
  };
}

replaceUser(user);

console.log(user.name); // Alice
```

Reassigning the function parameter does not replace the caller's variable.

This distinction is frequently tested in senior JavaScript interviews.

## **4. Why primitive values are immutable**

Primitive values cannot be changed in place.

```js
let message = "hello";

message.toUpperCase();

console.log(message); // hello
```

`toUpperCase()` returns a new string.

```js
const original = "hello";

const updated = original.toUpperCase();

console.log(original); // hello
console.log(updated);  // HELLO
```

Another example:

```js
let count = 10;

count = count + 5;

console.log(count); // 15
```

This does not mutate the original number. It calculates another primitive value and reassigns the variable.

## **5. **`const`** does not make an object immutable**

This is one of the most important interview concepts.

`const` prevents reassignment of the variable binding. It does not prevent modification of the referenced object.

```js
const user = {
  name: "Alice",
  age: 25
};

// Allowed
user.age = 30;

// Allowed
user.role = "Admin";

// Not allowed
user = {
  name: "Bob"
};

console.log(user);
```

| Operation                | Allowed with `const` object? |
| ------------------------ | ---------------------------- |
| Modify existing property | Yes                          |
| Add new property         | Yes                          |
| Delete property          | Yes                          |
| Reassign variable        | No                           |
| Modify nested object     | Yes                          |

**Interview answer:** `const` provides binding immutability, not object immutability.

## **6. Mutable vs immutable array methods**

This is especially important for React developers.

### **A. Mutating array methods**

These modify the original array.

| Method         | Purpose                             |
| -------------- | ----------------------------------- |
| `push()`       | Add element at end                  |
| `pop()`        | Remove last element                 |
| `shift()`      | Remove first element                |
| `unshift()`    | Add element at beginning            |
| `splice()`     | Add, remove, or replace elements    |
| `sort()`       | Sort original array                 |
| `reverse()`    | Reverse original array              |
| `fill()`       | Fill elements with a value          |
| `copyWithin()` | Copy elements within the same array |

Example:

```js
const numbers = [3, 1, 2];

numbers.sort();

console.log(numbers); // [1, 2, 3]
```

The original array has changed.

### **B. Non-mutating array methods**

These return a result without modifying the original array.

| Method         | Purpose                               |
| -------------- | ------------------------------------- |
| `map()`        | Transform elements                    |
| `filter()`     | Filter elements                       |
| `reduce()`     | Accumulate a result                   |
| `slice()`      | Extract a portion                     |
| `concat()`     | Combine arrays                        |
| `flat()`       | Flatten nested arrays                 |
| `flatMap()`    | Map and flatten                       |
| `toSorted()`   | Return a sorted copy                  |
| `toReversed()` | Return a reversed copy                |
| `toSpliced()`  | Return a modified copy                |
| `with()`       | Return a copy with one index replaced |

Example:

```js
const numbers = [3, 1, 2];

const sortedNumbers = numbers.toSorted();

console.log(numbers);        // [3, 1, 2]
console.log(sortedNumbers);  // [1, 2, 3]
```

The copying methods `toSorted()`, `toReversed()`, `toSpliced()`, and `with()` were introduced in ES2023.

### **C. Important distinction: **`map()`** is not automatically deeply immutable**

```js
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

const updatedUsers = users.map(user => user);

updatedUsers[0].name = "John";

console.log(users[0].name); // John
```

Why?

`map()` creates a new array, but it reuses the original object references.

Correct approach:

```js
const updatedUsers = users.map(user =>
  user.id === 1
    ? { ...user, name: "John" }
    : user
);
```

This creates a new array and a new object for the modified user. The unchanged user object is reused.

## **7. Object mutability methods**

JavaScript provides three important methods to control object modification.

| Capability                  | Normal object | `preventExtensions()` | `seal()` | `freeze()` |
| --------------------------- | ------------- | --------------------- | -------- | ---------- |
| Add properties              | Yes           | No                    | No       | No         |
| Delete properties           | Yes           | Yes                   | No       | No         |
| Modify existing data values | Yes           | Yes                   | Yes      | No         |
| Reconfigure descriptors     | Yes           | Yes                   | No       | No         |
| Prevent extensions          | No            | Yes                   | Yes      | Yes        |

All three methods operate shallowly.

### **A. Object.preventExtensions()**

Prevents adding new properties, but existing properties remain mutable and configurable.

```js
const user = {
  name: "Alice"
};

Object.preventExtensions(user);

user.name = "Bob"; // Allowed
delete user.name;  // Allowed

user.age = 30; // Blocked

console.log(user); // {}
```

### **B. Object.seal()**

Prevents adding and deleting properties, and prevents reconfiguring existing properties. Existing writable data properties can still change.

```js
const user = {
  name: "Alice",
  age: 25
};

Object.seal(user);

user.name = "Bob"; // Allowed
delete user.age;   // Blocked
user.role = "Admin"; // Blocked

console.log(user);
```

### **C. Object.freeze()**

Prevents adding, deleting, and changing own data property values.

```js
const user = Object.freeze({
  name: "Alice",
  age: 25
});

user.age = 30;
user.role = "Admin";
delete user.name;

console.log(user);
// { name: "Alice", age: 25 }
```

### **Important: Shallow freezing**

```js
const profile = Object.freeze({
  name: "Alice",
  preferences: {
    theme: "dark"
  }
});

profile.name = "Bob"; // Blocked

profile.preferences.theme = "light"; // Allowed

console.log(profile.preferences.theme); // light
```

The nested `preferences` object is not frozen.

### **D. Recursive deep freeze**

A more robust implementation can recursively freeze nested objects and handle circular references.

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
    const descriptor =
      Object.getOwnPropertyDescriptor(obj, key);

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

const profile = deepFreeze({
  name: "Alice",
  preferences: {
    theme: "dark"
  }
});

profile.preferences.theme = "light";

console.log(profile.preferences.theme); // dark
```

This implementation:

* Handles nested objects.
* Handles arrays.
* Handles circular references through `WeakSet`.
* Traverses symbol and non-enumerable properties through `Reflect.ownKeys()`.
* Avoids invoking getters while traversing data properties.

**Senior-level caveat:** This is not a universal deep-immutability solution. `Map`, `Set`, `Date`, typed arrays, proxies, and accessor side effects require special consideration. `Object.freeze()` does not prevent changes to `Map` or `Set` internal entries.

## **8. Why immutability is important in React**

This is one of the most important practical connections for a senior React developer.

React frequently uses object identity to determine whether state or props have changed.

### **Scenario 1: Incorrect state mutation**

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

**Problem:**

* Existing state object is mutated.
* Same object reference is passed to `setAccount`.
* React may skip the update because the new state is `Object.is`-equal to the previous state.

### **Correct implementation**

```jsx
import { useState } from "react";

function Account() {
  const [account, setAccount] = useState({
    balance: 5000
  });

  function updateBalance() {
    setAccount(previous => ({
      ...previous,
      balance: 6000
    }));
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

Now React receives a new object reference.

### **Scenario 2: Updating nested state**

Suppose a financial dashboard has nested customer information.

```js
const customer = {
  id: 101,
  profile: {
    name: "Alice",
    address: {
      city: "Pune"
    }
  }
};
```

Incorrect mutation:

```text
customer.profile.address.city = "Mumbai";
```

Correct immutable update:

```js
const updatedCustomer = {
  ...customer,
  profile: {
    ...customer.profile,
    address: {
      ...customer.profile.address,
      city: "Mumbai"
    }
  }
};

console.log(customer.profile.address.city); 
// Pune

console.log(updatedCustomer.profile.address.city);
// Mumbai
```

This is called **structural sharing**: only the objects along the modified path are recreated, while unchanged data is reused.

**Structural sharing**

**Original**

Customer

Profile

Address

**Pune**

**Updated**

New Customer

New Profile

New Address

**Mumbai**

Only the changed path receives new object references. Unchanged branches can retain their references.

### **Scenario 3: React.memo and object references**

```js
import React from "react";

const UserProfile = React.memo(function UserProfile({ user }) {
  console.log("UserProfile rendered");

  return <p>{user.name}</p>;
});
```

If the parent mutates `user` but passes the same reference, `React.memo` may skip rendering because its default prop comparison uses `Object.is` for individual props.

A new object reference makes the change detectable:

```js
setUser(previous => ({
  ...previous,
  name: "John"
}));
```

**Important:** Immutability makes React's identity-based change detection reliable, but does not automatically guarantee fewer renders.

## **9. Immer: Simplifying immutable updates**

In complex applications with deeply nested state, manually spreading every nested level can become difficult.

Immer allows you to write code that looks mutable while producing an immutable result.

```js
import { produce } from "immer";

const account = {
  id: 101,
  profile: {
    name: "Alice",
    address: {
      city: "Pune"
    }
  }
};

const updatedAccount = produce(account, draft => {
  draft.profile.address.city = "Mumbai";
});

console.log(account.profile.address.city);
// Pune

console.log(updatedAccount.profile.address.city);
// Mumbai
```

Why use Immer?

* Simplifies nested updates.
* Preserves the original state.
* Uses structural sharing.
* Helps reduce repetitive spread syntax.
* Commonly used through Redux Toolkit.

Remember: Immer's draft is mutable-looking, but the produced state is immutable from the application's perspective.

## **10. Senior-level interview questions and answers**

**Q1. What is mutation in JavaScript?**

Mutation means modifying the existing internal state of an object or array without creating a replacement object.

**Q2. Is JavaScript pass-by-reference?**

No. JavaScript uses pass-by-value. When passing objects, the copied value is a reference to the same object.

**Q3. What is the difference between mutation and reassignment?**

Mutation changes the contents of an existing object. Reassignment changes which value a variable refers to.

**Q4. Does **`const`** make objects immutable?**

No. It prevents variable reassignment but allows object property changes.

**Q5. Is spread syntax a deep copy?**

No. Spread syntax creates a shallow copy. Nested objects retain their original references.

**Q6. Why should we avoid direct state mutation in React?**

React relies heavily on identity comparisons. Mutating an existing state object and passing the same reference back can prevent React from recognizing the update.

**Q7. What is structural sharing?**

It means creating new references only for the objects that change while reusing references for unchanged parts of the data structure.

**Q8. Does **`Object.freeze()`** deeply freeze an object?**

No. It only freezes the object's own properties. Nested objects need separate handling.

**Q9. What is the difference between **`map()`** and **`forEach()`** regarding mutation?**

Neither method automatically mutates the original array. However, callbacks can mutate referenced objects or the original array if they explicitly do so. `map()` returns a new array; `forEach()` returns undefined.

**Q10. Is **`sort()`** mutable?**

Yes. `sort()` modifies the original array. Use `toSorted()` or `[...array].sort()` to avoid changing the original.

**Q11. Can a frozen Map be modified?**

Yes. `Object.freeze()` does not prevent changing Map entries using `.set()` or `.delete()`.

**Q12. How do you update deeply nested React state?**

Use immutable updates with spread syntax, or use Immer for complex nested state.

## **11. Tricky JavaScript coding questions**

Predict the output before revealing the answers.

**JavaScript mutability quiz**

5/5 answered

**1. What is the output?**

const a = { value: 10 };\
const b = a;\
b.value = 20;\
console.log(a.value);

10

20

undefined

TypeError

**Correct**

Both variables reference the same object. Mutating through b changes what a observes.

**2. What is the output?**

let count = 10;\
let another = count;\
another = 20;\
console.log(count);

10

20

undefined

TypeError

**Correct**

Primitive values are copied. Reassigning another does not affect count.

**3. What is the output?**

const arr = [1, 2, 3];\
const copy = [...arr];\
copy.push(4);\
console.log(arr.length, copy.length);

4 4

3 4

3 3

4 3

**Correct**

Spread creates a new array. Pushing into the copy does not change the original.

**4. What is the output?**

const users = [{ name: 'Alice' }];\
const copy = [...users];\
copy[0].name = 'Bob';\
console.log(users[0].name);

Alice

Bob

undefined

TypeError

**Correct**

The outer array is copied, but the nested object reference is shared.

**5. What is the output?**

const obj = Object.freeze({ nested: { x: 1 } });\
obj.nested.x = 5;\
console.log(obj.nested.x);

1

5

undefined

TypeError

**Correct**

Object.freeze is shallow. The nested object remains mutable.

Check answersReset

## **5 / 5 correct**

## **12. Interview-ready answer**

If the interviewer asks, **"What is mutability in JavaScript, and why is immutability important in React?"**, you can answer:

> Mutability means changing an existing object's internal data without creating a new object. JavaScript objects, arrays, Maps, and Sets are mutable, whereas primitive values such as strings, numbers, and booleans are immutable.
>
> One important concept is reference sharing. If two variables point to the same object, modifying that object through one variable affects the other.
>
> In React, I avoid directly mutating state because React relies on object identity to detect changes. Instead, I use immutable updates with spread syntax, map, filter, or Immer. For nested objects, I create new references along the changed path while reusing unchanged references. This is called structural sharing.
>
> This makes state updates predictable, supports React.memo and other identity-based optimizations, and makes debugging easier.

## **13. Quick revision sheet**

| Concept            | Key point                                            |
| ------------------ | ---------------------------------------------------- |
| Mutable            | Existing object can be changed                       |
| Immutable          | Value cannot be changed in place                     |
| Reference sharing  | Multiple variables can reference the same object     |
| `const`            | Prevents reassignment, not mutation                  |
| Spread             | Creates a shallow copy                               |
| `Object.freeze()`  | Shallow object freezing                              |
| `deepFreeze()`     | Recursive freezing with special-type limitations     |
| `map()`            | Creates a new array, but does not deep-copy elements |
| `toSorted()`       | Returns a sorted copy                                |
| Structural sharing | Reuses unchanged object references                   |
| Immer              | Simplifies immutable state updates                   |
| React state        | Prefer immutable updates                             |

**Next logical topic:** `Object.preventExtensions()` vs `Object.seal()` vs `Object.freeze()` — internal property descriptor changes, `Object.isFrozen()`, `Object.isSealed()`, and tricky senior-level coding questions.
