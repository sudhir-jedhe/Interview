# **3.3 Primitive vs Reference Types in JavaScript**

**Topics:** Stack vs Heap, Memory Allocation, Copy by Value, Shallow Copy, Deep Copy, and Pass-by-Value vs Pass-by-Reference.

This is one of the most important JavaScript interview topics, especially for senior React developers. It helps explain object mutation, React state updates, stale references, shallow comparison, and unexpected changes in application data.

## **1. Primitive Types vs Reference Types**

JavaScript has seven primitive types and one non-primitive category: Object.

| Primitive types | Non-primitive types |
| --------------- | ------------------- |
| String          | Object              |
| Number          | Array               |
| Boolean         | Function            |
| Undefined       | Date                |
| Null            | RegExp              |
| BigInt          | Map                 |
| Symbol          | Set                 |

### **Primitive example**

```js
let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20
```

When we assign `a` to `b`, the primitive value is copied.

Changing `b` does not affect `a`.

### **Object example**

```js
const user1 = {
  name: "Alex"
};

const user2 = user1;

user2.name = "John";

console.log(user1.name); // John
console.log(user2.name); // John
```

Here, the object is not duplicated. The reference value is copied, so both variables access the same object.

**Primitive assignment**

**Object assignment**

Both variables contain references to the same object.

**Important interview point:** JavaScript does not technically have a separate pass-by-reference mechanism for objects. JavaScript always passes arguments by value. For objects, the copied value is the reference.

## **2. Stack vs Heap Memory**

You will frequently hear that JavaScript stores primitives in the stack and objects in the heap.

This is a useful teaching model, but it is not a strict ECMAScript memory-allocation rule.

### **Stack memory**

The stack is commonly associated with function execution and local execution state.

It typically contains or helps manage:

- Function call information.
- Local execution state.
- Parameters and references.
- Return addresses and other implementation details.

### **Heap memory**

The heap is commonly used for dynamically allocated objects and other data structures whose lifetimes may extend beyond a function call.

Examples:

- Objects.
- Arrays.
- Functions.
- Closures and their captured environments, depending on engine implementation.

### **Example**

```js
function createUser() {
  const age = 30;

  const user = {
    name: "Alex",
    age: age
  };

  return user;
}

const result = createUser();

console.log(result.name);
// Alex
```

Conceptually:

1. The function executes and has its own execution state.
2. `age` holds the primitive value `30`.
3. The `user` variable holds a reference to an object.
4. The object can remain accessible after the function returns because `result` receives its reference.
5. The object remains reachable and therefore cannot be garbage-collected while that reference is retained.

**Conceptual memory representation**

**Execution state**

age

**30**

user

Reference

Reference points to

**Heap (conceptual)**

Object

\*\*{ name: "Alex", age: 30 }

Illustrative model, not a guaranteed physical layout in V8 or any other JavaScript engine.

### **Important technical clarification**

Do not assume:

- Every primitive is physically stored on the stack.
- Every object always has a single heap allocation.
- Every local variable gets its own stack slot.
- Every closure creates a separate heap object.

JavaScript engines such as V8 optimize memory allocation using techniques such as registers, stack allocation, object allocation, escape analysis, and garbage collection.

**Interview answer:** Stack and heap are useful conceptual models for understanding execution and object lifetimes, but ECMAScript does not mandate an exact physical memory layout.

## **3. Copy by Value in JavaScript**

JavaScript uses copy-by-value for both primitive and object assignments.

The difference is what gets copied:

- Primitive: the actual primitive value.
- Object: the reference value that identifies the object.

### **Example 1: Copying a primitive**

```js
let original = 100;

let copied = original;

copied = 200;

console.log(original); // 100
console.log(copied);   // 200
```

The variables hold independent primitive values.

### **Example 2: Copying an object reference**

```js
const original = {
  name: "Alex"
};

const copied = original;

copied.name = "John";

console.log(original.name); // John
console.log(copied.name);   // John

console.log(original === copied); // true
```

Both variables refer to the same object.

### **Example 3: Reassigning an object reference**

```js
let original = {
  name: "Alex"
};

let copied = original;

copied = {
  name: "John"
};

console.log(original.name); // Alex
console.log(copied.name);   // John
```

Notice the difference:

- Mutating `copied.name` would affect the shared object.
- Reassigning `copied` makes it refer to another object.

This distinction is extremely important in JavaScript.

## **4. Shallow Copy vs Deep Copy**

When copying an object, we need to understand whether nested objects are also copied.

### **A. Shallow copy**

A shallow copy creates a new outer object but copies nested object references rather than recursively copying their contents.

Common shallow-copy techniques:

1. Spread syntax (`...`)
2. `Object.assign()`
3. `Array.prototype.slice()`
4. `Array.from()` for arrays

#### **Example 1: Object spread**

```js
const original = {
  name: "Alex",
  address: {
    city: "Pune",
    country: "India"
  }
};

const copied = { ...original };

// Modify outer property
copied.name = "John";

// Modify nested property
copied.address.city = "Mumbai";

console.log(original.name);
// Alex

console.log(original.address.city);
// Mumbai
```

Why?

The outer object is new, but the nested `address` object is shared.

**Shallow copy memory model**

**original**

name: Alex

address reference

**copied**

name: John

address reference

**Shared nested object**\
`address: { city: "Mumbai", country: "India" }`

Two outer objects, one shared nested address object.

#### **Example 2: Object.assign()**

```js
const original = {
  name: "Alex",
  skills: ["React", "JavaScript"]
};

const copied = Object.assign({}, original);

copied.name = "John";
copied.skills.push("TypeScript");

console.log(original.name);
// Alex

console.log(original.skills);
// ["React", "JavaScript", "TypeScript"]
```

`Object.assign()` creates a shallow copy, not a deep copy.

#### **Example 3: Array spread**

```js
const original = [
  10,
  20,
  {
    score: 30
  }
];

const copied = [...original];

copied[0] = 100;
copied[2].score = 300;

console.log(original[0]);
// 10

console.log(original[2].score);
// 300
```

The nested object is shared.

### **B. Deep copy**

A deep copy creates a new object and recursively copies nested objects, so the copied structure does not share those nested object references with the original.

#### **Example 1: **`structuredClone()`

Modern JavaScript provides `structuredClone()` for deep cloning supported values.

```js
const original = {
  name: "Alex",
  address: {
    city: "Pune",
    country: "India"
  },
  skills: ["React", "JavaScript"]
};

const copied = structuredClone(original);

copied.address.city = "Mumbai";
copied.skills.push("TypeScript");

console.log(original.address.city);
// Pune

console.log(original.skills);
// ["React", "JavaScript"]
```

This is generally a good choice for cloning supported data structures.

It supports many types, including:

- Plain objects and arrays.
- Date.
- Map and Set.
- ArrayBuffer and typed arrays.
- Circular references.

However, it does not clone every JavaScript value. For example, functions and DOM nodes cannot be cloned this way, and custom prototype chains and property descriptors are not generally preserved.

#### **Example 2: JSON serialization**

```js
const original = {
  name: "Alex",
  address: {
    city: "Pune"
  }
};

const copied = JSON.parse(JSON.stringify(original));

copied.address.city = "Mumbai";

console.log(original.address.city);
// Pune
```

This works for simple JSON-compatible data, but has important limitations.

| Value                   | JSON cloning behavior           |
| ----------------------- | ------------------------------- |
| String, Number, Boolean | Preserved                       |
| `null`                  | Preserved                       |
| `undefined` in object   | Property omitted                |
| `undefined` in array    | Converted to `null`             |
| Function                | Omitted in objects              |
| Symbol property         | Omitted                         |
| BigInt                  | Throws TypeError                |
| Date                    | Converted to string             |
| Map / Set               | Usually becomes an empty object |
| Circular reference      | Throws TypeError                |

Therefore, JSON serialization is not a general-purpose deep-cloning solution.

#### **Example 3: Manual deep cloning (simplified)**

```js
function deepClone(value) {
  if (value === null || typeof value !== "object") {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map(item => deepClone(item));
  }

  const result = {};

  for (const key of Object.keys(value)) {
    result[key] = deepClone(value[key]);
  }

  return result;
}

const original = {
  name: "Alex",
  address: {
    city: "Pune"
  }
};

const copied = deepClone(original);

copied.address.city = "Mumbai";

console.log(original.address.city);
// Pune
```

**Important:** This is a teaching implementation, not a production-ready deep-clone utility. It does not correctly handle circular references, Date, Map, Set, symbols, prototypes, getters/setters, property descriptors, or many other special cases.

### **Shallow copy vs deep copy comparison**

| Feature                  | Shallow copy              | Deep copy                           |
| ------------------------ | ------------------------- | ----------------------------------- |
| New outer object         | Yes                       | Yes                                 |
| Nested objects copied    | No                        | Yes, recursively                    |
| Nested references shared | Yes                       | No, for cloned supported structures |
| Performance              | Usually cheaper           | Usually more expensive              |
| Common techniques        | Spread, `Object.assign()` | `structuredClone()`                 |
| Use case                 | Updating one object level | Independent nested data             |

## **5. Pass-by-Value vs Pass-by-Reference**

This is one of the most frequently misunderstood JavaScript interview questions.

### **A. Pass-by-value**

A function receives a copy of the argument's value.

For primitives, changing the local parameter does not change the original variable.

```js
let salary = 50000;

function updateSalary(value) {
  value = 80000;
}

updateSalary(salary);

console.log(salary);
// 50000
```

### **B. Objects are also passed by value**

The copied value is an object reference.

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

The function can mutate the shared object because its local reference points to the same object.

### **C. Reassigning a function parameter**

Reassigning the local parameter does not change the caller's variable.

```js
const employee = {
  name: "Alex",
  salary: 50000
};

function replaceEmployee(person) {
  person = {
    name: "John",
    salary: 90000
  };
}

replaceEmployee(employee);

console.log(employee);
// { name: "Alex", salary: 50000 }
```

Why?

The function receives a copy of the reference. Reassigning that local copy does not replace the reference stored in `employee`.

### **D. Returning a new object**

If you want to replace the original variable, return the new object and assign it.

```js
let employee = {
  name: "Alex",
  salary: 50000
};

function updateEmployee(person) {
  return {
    ...person,
    salary: 90000
  };
}

employee = updateEmployee(employee);

console.log(employee);
// { name: "Alex", salary: 90000 }
```

### **Interview clarification**

| Operation inside function               | Original object affected?                     |
| --------------------------------------- | --------------------------------------------- |
| `person.name = "John"`                  | Yes                                           |
| `person.skills.push("React")`           | Yes, if array is shared                       |
| `person = { name: "John" }`             | No                                            |
| `person = null`                         | No                                            |
| Return new object and assign it outside | Yes, caller variable now refers to new object |

**Best interview answer:** JavaScript is pass-by-value. For objects, the value being passed is a reference to the object. This allows a function to mutate the shared object, but reassigning its local parameter does not reassign the caller's variable.

## **6. Practical React examples: Why does this matter?**

This topic is particularly important in React because React relies heavily on object identity and state updates.

### **Scenario 1: Incorrectly mutating React state**

```jsx
import { useState } from "react";

function EmployeeProfile() {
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
      <p>{employee.name}</p>
      <p>{employee.salary}</p>

      <button onClick={updateSalary}>
        Update Salary
      </button>
    </div>
  );
}
```

**Problem:**

- The existing object is mutated.
- The same object reference is passed to `setEmployee`.
- React may skip rendering because the new state is `Object.is`-equal to the previous state.

### **Correct approach: Create a new object**

```js
const updateSalary = () => {
  setEmployee(previous => ({
    ...previous,
    salary: 80000
  }));
};
```

Now React receives a new object reference.

### **Scenario 2: Nested state updates**

Incorrect:

```js
const updateCity = () => {
  employee.address.city = "Mumbai";

  setEmployee({
    ...employee
  });
};
```

Although the outer object is new, the nested `address` object was mutated.

Correct:

```js
const updateCity = () => {
  setEmployee(previous => ({
    ...previous,
    address: {
      ...previous.address,
      city: "Mumbai"
    }
  }));
};
```

This creates new references for both the outer employee object and the nested address object.

### **Scenario 3: Updating an array in React**

Incorrect:

```js
const [users, setUsers] = useState([
  { id: 1, name: "Alex" },
  { id: 2, name: "John" }
]);

const updateUser = () => {
  users[0].name = "David";

  setUsers(users);
};
```

Correct:

```js
const updateUser = () => {
  setUsers(previous =>
    previous.map(user =>
      user.id === 1
        ? { ...user, name: "David" }
        : user
    )
  );
};
```

This creates a new array and a new object for the modified user.

**Senior React interview point:** Immutable updates make state changes predictable and work correctly with React's identity-based optimizations, including `React.memo`, `useMemo`, and `useCallback`.

## **7. Garbage Collection and Object Memory**

Another important topic connected to stack and heap is garbage collection.

JavaScript engines automatically manage memory. Developers do not normally allocate and free memory manually.

### **What is garbage collection?**

Garbage collection is the process of identifying objects that are no longer reachable and reclaiming their memory.

Modern engines such as V8 primarily use reachability-based garbage collection, including generational and other collection strategies.

### **Example 1: Object becomes unreachable**

```js
let user = {
  name: "Alex"
};

user = null;
```

If no other references to the object exist, it becomes eligible for garbage collection.

Important: It does not mean the memory is released immediately.

### **Example 2: Multiple references**

```js
let user1 = {
  name: "Alex"
};

let user2 = user1;

user1 = null;

console.log(user2.name);
// Alex
```

The object is still reachable through `user2`, so it cannot be collected.

### **Example 3: Closure retains a reference**

```js
function createCounter() {
  let count = 0;

  return function increment() {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

The returned function retains access to the captured `count` binding.

The variable remains available because the closure is reachable.

### **Common causes of memory leaks**

- Event listeners not removed when no longer needed.
- Unnecessary timers or intervals.
- Long-lived references to large objects.
- Unbounded caches.
- Detached DOM nodes retained by JavaScript references.

React example:

```jsx
import { useEffect } from "react";

function Dashboard() {
  useEffect(() => {
    const handleResize = () => {
      console.log(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <h2>Dashboard</h2>;
}
```

The cleanup prevents the component from leaving an unnecessary event listener registered.

## **8. Common JavaScript interview traps**

Try predicting these outputs before reading the answers.

### **Question 1: Primitive assignment**

```js
let a = 10;
let b = a;

a = 20;

console.log(a, b);
```

Answer

```text
20 10
```

The primitive values are independent.

### **Question 2: Object reference**

```js
const a = {
  value: 10
};

const b = a;

a.value = 20;

console.log(b.value);
```

Answer

```text
20
```

Both variables reference the same object.

### **Question 3: Shallow copy**

```js
const a = {
  value: 10,
  nested: {
    count: 1
  }
};

const b = { ...a };

b.value = 20;
b.nested.count = 5;

console.log(a.value);
console.log(a.nested.count);
```

Answer

```text
10
5
```

The outer object is copied, but the nested object is shared.

### **Question 4: Function parameter reassignment**

```js
let user = {
  name: "Alex"
};

function update(person) {
  person = {
    name: "John"
  };
}

update(user);

console.log(user.name);
```

Answer

```text
Alex
```

The local parameter is reassigned. The original variable still references its original object.

### **Question 5: Mutating an object inside a function**

```js
let user = {
  name: "Alex"
};

function update(person) {
  person.name = "John";
}

update(user);

console.log(user.name);
```

Answer

```text
John
```

The function mutates the shared object.

### **Question 6: Object equality**

```js
const a = { name: "Alex" };
const b = { name: "Alex" };
const c = a;

console.log(a === b);
console.log(a === c);
```

Answer

```text
false
true
```

Objects are compared by identity, not by comparing their properties.

## **9. Quick revision table**

| Concept                | Key point                                       |
| ---------------------- | ----------------------------------------------- |
| Primitive assignment   | Copies primitive value                          |
| Object assignment      | Copies object reference                         |
| Stack                  | Conceptual execution-state storage              |
| Heap                   | Conceptual dynamically allocated object storage |
| Shallow copy           | New outer object, shared nested references      |
| Deep copy              | Recursively copies supported nested data        |
| `structuredClone()`    | Modern deep-cloning API for supported values    |
| `Object.assign()`      | Shallow copy                                    |
| Spread syntax          | Shallow copy                                    |
| Pass-by-value          | JavaScript's argument-passing model             |
| Object mutation        | Can affect the shared object                    |
| Parameter reassignment | Does not reassign the caller's variable         |
| Garbage collection     | Reclaims unreachable objects                    |
| React immutable update | Creates new references for changed state levels |

## **10. Senior developer interview questions**

These are useful follow-up questions to practice:

1. Is JavaScript pass-by-reference or pass-by-value?
2. What is the difference between copying an object and copying an object reference?
3. Why does changing a nested property in a shallow copy affect the original object?
4. What is the difference between `Object.assign()` and `structuredClone()`?
5. Why does React recommend immutable state updates?
6. How does React use object identity when comparing state?
7. What is the difference between `Object.is()` and `===`?
8. Can garbage collection happen immediately after an object becomes unreachable?
9. How can closures cause memory retention?
10. What is the difference between a memory leak and normal object retention?
11. How would you deep-clone an object containing Date, Map, Set, and circular references?
12. Why is JSON serialization not a reliable general-purpose deep-cloning solution?

### **Final senior-level takeaway**

The most important concept to remember is:

**JavaScript always passes values. When the value is an object reference, copying that value creates another reference to the same object—not a new object.**

For React applications, understand the difference between:

- Mutating an existing object.
- Creating a shallow copy.
- Creating new references at nested levels.
- Deep cloning when genuinely required.

These concepts are essential for debugging unexpected state changes, rendering problems, and performance issues in enterprise React applications.

