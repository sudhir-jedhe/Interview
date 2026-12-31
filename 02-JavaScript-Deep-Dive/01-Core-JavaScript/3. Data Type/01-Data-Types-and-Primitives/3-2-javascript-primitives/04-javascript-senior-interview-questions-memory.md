# **JavaScript Senior Interview Questions: Memory, References, Cloning, and React**

These 12 questions cover important JavaScript fundamentals that senior React developers are expected to understand. Each answer includes the concept, code example, and practical interview explanation.

## **1. Is JavaScript pass-by-reference or pass-by-value?**

**Answer: JavaScript is pass-by-value.**

This applies to both primitive and object arguments.

The difference is the value being copied:

- Primitive argument: The primitive value is copied.
- Object argument: The object reference value is copied.

### **Example 1: Primitive argument**

```js
let salary = 50000;

function updateSalary(value) {
  value = 80000;
}

updateSalary(salary);

console.log(salary);
// 50000
```

The function receives a copy of the primitive value. Reassigning the parameter does not change the original variable.

### **Example 2: Object argument**

```js
const employee = {
  name: "Alex",
  salary: 50000
};

function updateEmployee(person) {
  person.salary = 80000;
}

updateEmployee(employee);

console.log(employee.salary);
// 80000
```

The function receives a copy of the object reference. Both references point to the same object, so mutations are visible outside the function.

### **Example 3: Reassigning an object parameter**

```js
const employee = {
  name: "Alex",
  salary: 50000
};

function updateEmployee(person) {
  person = {
    name: "John",
    salary: 90000
  };
}

updateEmployee(employee);

console.log(employee);
// { name: "Alex", salary: 50000 }
```

Reassigning the local parameter does not change the caller's variable.

**Interview-ready answer:**

JavaScript is always pass-by-value. For objects, the copied value is a reference to the object. This allows functions to modify shared object properties, but reassigning the local parameter does not affect the original variable.

## **2. What is the difference between copying an object and copying an object reference?**

**Answer:** Copying an object creates a new object. Copying an object reference creates another variable that points to the existing object.

### **Copying an object reference**

```js
const user1 = {
  name: "Alex"
};

const user2 = user1;

user2.name = "John";

console.log(user1.name);
// John

console.log(user1 === user2);
// true
```

Both variables reference the same object.

### **Creating a new object using shallow copy**

```js
const user1 = {
  name: "Alex"
};

const user2 = { ...user1 };

user2.name = "John";

console.log(user1.name);
// Alex

console.log(user2.name);
// John

console.log(user1 === user2);
// false
```

A new outer object is created.

### **Comparison**

| Feature                            | Reference copy | Object shallow copy |
| ---------------------------------- | -------------- | ------------------- |
| New outer object                   | No             | Yes                 |
| Same object identity               | Yes            | No                  |
| Changes to outer properties shared | Yes            | No                  |
| Nested objects shared              | Yes            | Yes                 |
| Common syntax                      | `b = a`        | `b = {...a}`        |

**Important:** A shallow copy is still not a complete independent copy when nested objects exist.

## **3. Why does changing a nested property in a shallow copy affect the original object?**

**Answer:** Because shallow copying creates a new outer object but copies nested object references rather than creating new nested objects.

### **Example**

```js
const original = {
  name: "Alex",
  address: {
    city: "Pune",
    country: "India"
  }
};

const copied = { ...original };

copied.name = "John";
copied.address.city = "Mumbai";

console.log(original.name);
// Alex

console.log(original.address.city);
// Mumbai
```

### **Why does this happen?**

After the shallow copy:

```text
copied !== original;
// true

copied.address === original.address;
// true
```

The outer objects are different, but their `address` properties refer to the same nested object.

### **Correct solution: Copy nested objects too**

```js
const copied = {
  ...original,
  address: {
    ...original.address
  }
};

copied.address.city = "Mumbai";

console.log(original.address.city);
// Pune

console.log(copied.address.city);
// Mumbai
```

For deeper structures, you need to copy each changed level or use an appropriate deep-cloning solution.

**React interview tip:** When updating nested state, create new references for every level you modify.

## **4. What is the difference between **`Object.assign()`** and **`structuredClone()`**?**

**Answer:** `Object.assign()` performs a shallow copy, whereas `structuredClone()` performs a deep clone of supported values.

### **Example 1: Object.assign()**

```js
const original = {
  name: "Alex",
  address: {
    city: "Pune"
  }
};

const copied = Object.assign({}, original);

copied.address.city = "Mumbai";

console.log(original.address.city);
// Mumbai
```

The nested object is shared.

### **Example 2: structuredClone()**

```js
const original = {
  name: "Alex",
  address: {
    city: "Pune"
  }
};

const copied = structuredClone(original);

copied.address.city = "Mumbai";

console.log(original.address.city);
// Pune
```

The nested object is independently cloned.

### **Comparison**

| Feature                 | Object.assign()                     | structuredClone()                             |
| ----------------------- | ----------------------------------- | --------------------------------------------- |
| Purpose                 | Copies properties                   | Deep-clones supported values                  |
| Shallow/deep            | Shallow                             | Deep                                          |
| Nested objects          | Shared                              | Cloned                                        |
| Date                    | Same Date reference                 | New Date instance                             |
| Map                     | Same Map reference                  | Cloned Map                                    |
| Set                     | Same Set reference                  | Cloned Set                                    |
| Circular references     | Copies reference                    | Supported                                     |
| Functions               | Copies function reference           | Throws DataCloneError                         |
| Symbol-keyed properties | Copies enumerable symbol properties | Not preserved                                 |
| Prototype chain         | Does not preserve source prototype  | Does not generally preserve custom prototypes |

### **Important **`Object.assign()`** detail**

It copies enumerable own properties from source objects to a target object.

```js
const source = {
  name: "Alex"
};

const target = Object.assign({}, source);

console.log(target);
// { name: "Alex" }
```

It also mutates the target object:

```js
const target = { age: 30 };

Object.assign(target, { name: "Alex" });

console.log(target);
// { age: 30, name: "Alex" }
```

### **When should you use them?**

- Use `Object.assign()` or spread syntax for shallow immutable updates.
- Use `structuredClone()` when you genuinely need an independent deep clone of supported data.

**Senior-level note:** `structuredClone()` is not a replacement for every cloning requirement. It does not preserve arbitrary class prototypes, methods, property descriptors, or functions.

## **5. Why does React recommend immutable state updates?**

**Answer:** React recommends immutable updates because it uses object identity and equality comparisons to determine whether state or props have changed.

If you mutate an existing object, its reference remains the same. React may not recognize the update as a new state value.

### **Incorrect approach**

```jsx
import { useState } from "react";

function Employee() {
  const [employee, setEmployee] = useState({
    name: "Alex",
    salary: 50000
  });

  const updateSalary = () => {
    employee.salary = 80000;

    setEmployee(employee);
  };

  return (
    <div>
      <p>{employee.salary}</p>
      <button onClick={updateSalary}>
        Update Salary
      </button>
    </div>
  );
}
```

**Problem:**

The existing object is mutated, and the same reference is passed to the state setter.

React may skip rendering because the new state is `Object.is`-equal to the previous state.

### **Correct approach**

```js
const updateSalary = () => {
  setEmployee(previous => ({
    ...previous,
    salary: 80000
  }));
};
```

Now a new object reference is created.

### **Benefits of immutable updates**

1. Predictable state management.
2. Reliable React rendering behavior.
3. Better compatibility with `React.memo`.
4. Better performance optimization with `useMemo`.
5. Easier debugging and state comparison.
6. Safer undo/redo and state history implementations.
7. Reduced accidental side effects.

**Enterprise React scenario:** Imagine a banking dashboard displaying customer account information. If multiple components share the same customer object and one component mutates it directly, other components may observe unexpected changes. Immutable updates help make state transitions predictable.

## **6. How does React use object identity when comparing state?**

**Answer:** React uses `Object.is()` to compare a new state value with the previous state value when deciding whether a state update can be skipped.

### **Example 1: Same object reference**

```js
const [user, setUser] = useState({
  name: "Alex"
});

const updateUser = () => {
  setUser(user);
};
```

The previous and next state are the same object reference.

```text
Object.is(user, user);
// true
```

React can skip rendering this update.

### **Example 2: New object reference**

```js
const updateUser = () => {
  setUser({
    ...user,
    name: "John"
  });
};
```

The new object has a different identity.

```js
const oldUser = { name: "Alex" };
const newUser = { ...oldUser, name: "John" };

console.log(Object.is(oldUser, newUser));
// false
```

React recognizes a different state value and schedules an update.

### **Example 3: React.memo and object identity**

```js
import React from "react";

const UserProfile = React.memo(function UserProfile({ user }) {
  console.log("UserProfile rendered");

  return <h2>{user.name}</h2>;
});
```

Parent component:

```jsx
function App() {
  const [count, setCount] = useState(0);

  const user = {
    name: "Alex"
  };

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <UserProfile user={user} />
    </>
  );
}
```

Even when `count` changes, the parent creates a new `user` object on every render.

Therefore, `React.memo` sees a different prop reference and renders `UserProfile` again.

### **Optimization using useMemo**

```jsx
function App() {
  const [count, setCount] = useState(0);

  const user = useMemo(() => ({
    name: "Alex"
  }), []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <UserProfile user={user} />
    </>
  );
}
```

Now the `user` reference remains stable across these parent renders.

**Important distinction:** React does not use reference equality as its only rendering rule. Component state, context changes, parent rendering, and other scheduling behavior also matter. `React.memo` performs shallow prop comparison by default, using `Object.is` for individual prop values.

## **7. What is the difference between **`Object.is()`** and **`===`**?**

**Answer:** Both compare values, but they differ in two special cases:

1. `NaN`
2. Positive zero and negative zero.

### **Example 1: NaN**

```js
console.log(NaN === NaN);
// false

console.log(Object.is(NaN, NaN));
// true
```

`Object.is()` considers two `NaN` values equal.

### **Example 2: Positive zero and negative zero**

```js
console.log(0 === -0);
// true

console.log(Object.is(0, -0));
// false
```

`Object.is()` distinguishes positive and negative zero.

### **Example 3: Objects**

```js
const a = { name: "Alex" };
const b = { name: "Alex" };
const c = a;

console.log(a === b);
// false

console.log(Object.is(a, b));
// false

console.log(Object.is(a, c));
// true
```

Both operators compare object identity, not object contents.

### **Comparison table**

| Comparison                             | `===` | `Object.is()` |
| -------------------------------------- | ----- | ------------- |
| `NaN` vs `NaN`                         | false | true          |
| `0` vs `-0`                            | true  | false         |
| `10` vs `10`                           | true  | true          |
| `"Alex"` vs `"Alex"`                   | true  | true          |
| Same object reference                  | true  | true          |
| Different objects with same properties | false | false         |

**Interview takeaway:** React uses `Object.is()` for state equality checks and several other comparison scenarios.

## **8. Can garbage collection happen immediately after an object becomes unreachable?**

\*\*Answer: No. An object becomes eligible for garbage collection when it is no longer reachable, but JavaScript does not guarantee that its memory will be reclaimed immediately.

### **Example**

```js
let user = {
  name: "Alex"
};

user = null;
```

After assigning `null`, the object may become unreachable if there are no other references.

The garbage collector can reclaim its memory later.

### **Another example: Multiple references**

```js
let user1 = {
  name: "Alex"
};

let user2 = user1;

user1 = null;

console.log(user2.name);
// Alex
```

The object remains reachable through `user2`.

### **How garbage collection works**

Modern JavaScript engines commonly use reachability-based garbage collection.

Conceptually:

1. Identify root references, such as active execution contexts and global references.
2. Traverse objects reachable from those roots.
3. Identify objects that cannot be reached.
4. Reclaim their memory during a garbage collection cycle.

### **Important terms**

| Term               | Meaning                                    |
| ------------------ | ------------------------------------------ |
| Reachable          | Object can be accessed from a root         |
| Unreachable        | No path exists from roots to the object    |
| Garbage collection | Reclaiming memory from unreachable objects |
| Memory leak        | Memory remains unnecessarily retained      |

**Interview takeaway:** Becoming unreachable makes an object eligible for collection; it does not guarantee immediate memory reclamation.

## **9. How can closures cause memory retention?**

**Answer:** A closure can retain access to variables from its outer lexical environment. If the closure remains reachable, the captured data may also remain reachable.

### **Example 1: Closure retaining data**

```js
function createUserManager() {
  const users = new Array(100000).fill("Alex");

  return function getUsers() {
    return users;
  };
}

const manager = createUserManager();

console.log(manager().length);
// 100000
```

The returned function retains access to `users`, even after `createUserManager()` has completed.

### **Example 2: Releasing the closure**

```js
let manager = createUserManager();

console.log(manager().length);

manager = null;
```

If no other references retain the function or its captured data, the associated data can eventually become eligible for garbage collection.

### **Example 3: Event listener retaining data**

```js
function setupDashboard() {
  const largeData = new Array(100000).fill("Customer");

  function handleClick() {
    console.log(largeData.length);
  }

  document
    .getElementById("dashboard")
    .addEventListener("click", handleClick);
}
```

The event listener keeps `handleClick` reachable. The closure can therefore retain access to `largeData`.

If the listener is no longer required but remains registered, it may retain unnecessary data.

### **Correct cleanup**

```js
function setupDashboard() {
  const largeData = new Array(100000).fill("Customer");

  function handleClick() {
    console.log(largeData.length);
  }

  const dashboard = document.getElementById("dashboard");

  dashboard.addEventListener("click", handleClick);

  return function cleanup() {
    dashboard.removeEventListener("click", handleClick);
  };
}
```

### **Important clarification**

Closures do not automatically cause memory leaks.

They retain data intentionally when that data is still needed. A memory leak occurs when references keep unnecessary data alive longer than intended.

## **10. What is the difference between a memory leak and normal object retention?**

**Answer:** Normal object retention happens when an object is still needed and reachable. A memory leak happens when an object is unnecessarily retained and cannot be reclaimed.

### **Normal object retention**

```js
function createCounter() {
  let count = 0;

  return function increment() {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter());
// 1
```

The closure retains `count` because the counter needs it.

This is expected behavior, not a leak.

### **Potential memory leak**

```js
const cache = [];

function storeData(data) {
  cache.push(data);
}
```

If this function continuously stores data without removing old entries, the cache can grow indefinitely.

### **Comparison**

| Feature           | Normal retention                | Memory leak                                  |
| ----------------- | ------------------------------- | -------------------------------------------- |
| Object reachable  | Yes                             | Usually yes                                  |
| Object needed     | Yes                             | No longer needed                             |
| Memory usage      | Expected                        | May grow unnecessarily                       |
| Garbage collector | Cannot collect reachable object | Cannot collect unnecessarily retained object |
| Example           | Active counter closure          | Unbounded cache                              |

### **How do you investigate memory leaks?**

For an enterprise React application:

1. Open Chrome DevTools.
2. Navigate to the Memory panel.
3. Take a heap snapshot.
4. Perform the suspected workflow.
5. Take another heap snapshot.
6. Compare retained objects.
7. Inspect retaining paths to identify references.
8. Check event listeners, timers, caches, and detached DOM nodes.

**Senior-level point:** A growing heap is not automatically a memory leak. Investigate retained objects and whether their growth is expected.

## **11. How would you deep-clone an object containing Date, Map, Set, and circular references?**

**Answer:** For supported structured-cloneable values, use the native `structuredClone()` API.

### **Example**

```js
const original = {
  name: "Alex",

  createdAt: new Date("2026-01-01"),

  skills: new Set([
    "React",
    "JavaScript"
  ]),

  settings: new Map([
    ["theme", "dark"],
    ["language", "English"]
  ])
};

// Create circular reference
original.self = original;

const copied = structuredClone(original);
```

### **Verify the result**

```js
console.log(copied !== original);
// true

console.log(copied.createdAt instanceof Date);
// true

console.log(copied.skills instanceof Set);
// true

console.log(copied.settings instanceof Map);
// true

console.log(copied.self === copied);
// true
```

### **Modify the cloned data**

```js
copied.skills.add("TypeScript");

copied.settings.set("theme", "light");

console.log(original.skills.has("TypeScript"));
// false

console.log(original.settings.get("theme"));
// dark
```

The cloned collections are independent.

### **Why does structuredClone support circular references?**

It uses an internal serialization algorithm that tracks previously visited objects during cloning.

This allows it to preserve circular relationships without endlessly recursing.

For example:

```js
const original = {};

original.self = original;

const copied = structuredClone(original);

console.log(copied.self === copied);
// true
```

### **When structuredClone is not sufficient**

It does not support every JavaScript value or object behavior.

| Value / feature         | Support                                     |
| ----------------------- | ------------------------------------------- |
| Date                    | Yes                                         |
| Map                     | Yes                                         |
| Set                     | Yes                                         |
| Circular references     | Yes                                         |
| BigInt                  | Yes                                         |
| ArrayBuffer             | Yes                                         |
| Functions               | No                                          |
| DOM nodes               | No                                          |
| WeakMap                 | No                                          |
| WeakSet                 | No                                          |
| Custom class prototypes | Not generally preserved                     |
| Property descriptors    | Not preserved as general object descriptors |

For specialized cloning requirements, use a well-tested library or implement a clone with a `WeakMap` for circular-reference tracking and explicit handling for the required types.

**Interview takeaway:** `structuredClone()` is generally the best native choice for deep-cloning supported data structures, including Date, Map, Set, and circular references.

## **12. Why is JSON serialization not a reliable general-purpose deep-cloning solution?**

**Answer:** JSON serialization only supports JSON-compatible data. It cannot faithfully represent all JavaScript values and object relationships.

The common technique is:

```js
const copied = JSON.parse(JSON.stringify(original));
```

It works for simple JSON-compatible objects, but has several limitations.

### **Example 1: Undefined properties are lost**

```js
const original = {
  name: "Alex",
  age: undefined
};

const copied = JSON.parse(JSON.stringify(original));

console.log(copied);
// { name: "Alex" }
```

The `age` property is removed.

### **Example 2: Date becomes a string**

```js
const original = {
  createdAt: new Date("2026-01-01")
};

const copied = JSON.parse(JSON.stringify(original));

console.log(copied.createdAt);
// "2026-01-01T00:00:00.000Z"

console.log(copied.createdAt instanceof Date);
// false
```

The Date object is converted into a string.

### **Example 3: Map and Set lose their data**

```js
const original = {
  map: new Map([["theme", "dark"]]),
  set: new Set(["React", "JavaScript"])
};

const copied = JSON.parse(JSON.stringify(original));

console.log(copied);
// { map: {}, set: {} }
```

### **Example 4: Circular references throw an error**

```js
const original = {};

original.self = original;

JSON.stringify(original);
// TypeError: Converting circular structure to JSON
```

### **Example 5: BigInt throws an error**

```js
const original = {
  amount: 100n
};

JSON.stringify(original);
// TypeError: Do not know how to serialize a BigInt
```

### **Complete comparison**

| Feature              | JSON clone                                        | structuredClone         |
| -------------------- | ------------------------------------------------- | ----------------------- |
| Nested plain objects | Yes                                               | Yes                     |
| Arrays               | Yes                                               | Yes                     |
| Undefined            | Lost or converted to null                         | Preserved               |
| Date                 | Becomes string                                    | Preserved as Date       |
| Map                  | Loses contents                                    | Supported               |
| Set                  | Loses contents                                    | Supported               |
| BigInt               | Throws                                            | Supported               |
| Circular references  | Throws                                            | Supported               |
| Functions            | Omitted or converted to null in certain positions | Unsupported             |
| Custom prototypes    | Not preserved                                     | Not generally preserved |

**Interview takeaway:** JSON cloning is acceptable for simple JSON-compatible data, but `structuredClone()` is more appropriate when working with richer JavaScript data structures.

