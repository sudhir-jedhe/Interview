# **3.2.7. JavaScript — Shallow Clone vs Deep Clone**

Shallow cloning and deep cloning are important JavaScript concepts, especially when working with nested objects, arrays, API responses, and React state management.

**Senior React developer interview question:**

> You receive a nested object from an API. You need to update one property without modifying the original object. How would you clone the object, and what is the difference between shallow and deep cloning?

Let's understand this with practical examples.

## **1. Understanding object references**

In JavaScript, objects and arrays are reference-type values.

When you assign an object to another variable, JavaScript copies the reference value, not an independent copy of the object.

```js
const user1 = {
  name: "Sudhir",
  address: {
    city: "Pune"
  }
};

const user2 = user1;

user2.name = "Rahul";
user2.address.city = "Mumbai";

console.log(user1.name);          // Rahul
console.log(user1.address.city);  // Mumbai

console.log(user1 === user2);     // true
```

**Why?**

Both variables refer to the same object.

**Reference assignment**

`user1` and `user2`

Same object

**Heap object**

name: "Sudhir"

address: 

Conceptual diagram: both variables hold references to the same object.

This is why understanding cloning is important.

## **2. What is shallow cloning?**

A shallow clone creates a new outer object, but nested objects and arrays are still shared by reference.

Example using the spread operator:

```js
const original = {
  name: "Sudhir",
  age: 30,
  address: {
    city: "Pune",
    country: "India"
  }
};

const copy = { ...original };

copy.name = "Rahul";
copy.address.city = "Mumbai";

console.log(original.name);
// Sudhir

console.log(original.address.city);
// Mumbai

console.log(original === copy);
// false

console.log(original.address === copy.address);
// true
```

**Explanation:**

- `copy` is a new outer object.
- `name` and `age` are primitive values, so their values are copied.
- `address` is an object, so its reference is copied.
- Modifying `copy.address.city` also affects the original.

**Shallow clone**

**Original**

name: "Sudhir"

address

Object A

**Copy**

name: "Sudhir"

address

Object A

The outer objects differ, but their nested address reference is shared.

## **3. Different ways to perform shallow cloning**

JavaScript provides several ways to create shallow copies.

### **A. Spread operator (**`...`**)**

For objects:

```js
const original = {
  name: "Sudhir",
  address: {
    city: "Pune"
  }
};

const copy = { ...original };

console.log(copy === original); // false
console.log(copy.address === original.address); // true
```

For arrays:

```js
const original = [1, 2, [3, 4]];

const copy = [...original];

copy[0] = 100;
copy[2][0] = 300;

console.log(original);
// [1, 2, [300, 4]]
```

The outer array is copied, but the nested array is shared.

### **B. Object.assign()**

`Object.assign()` copies enumerable own properties from one or more source objects into a target object.

```js
const original = {
  name: "Sudhir",
  address: {
    city: "Pune"
  }
};

const copy = Object.assign({}, original);

copy.address.city = "Mumbai";

console.log(original.address.city);
// Mumbai

console.log(copy === original);
// false
```

Important:

```text
Object.assign({}, original);
```

Creates a new outer object.

But:

```text
Object.assign(original, { name: "Rahul" });
```

Modifies the original object because `original` is the target.

### **C. Array methods**

Other common shallow-copy methods include:

```js
const original = [1, 2, 3];

const copy1 = original.slice();
const copy2 = Array.from(original);
const copy3 = [...original];

console.log(copy1); // [1, 2, 3]
console.log(copy2); // [1, 2, 3]
console.log(copy3); // [1, 2, 3]
```

All three create shallow copies.

## **4. What is deep cloning?**

A deep clone creates a new object and recursively creates independent copies of nested objects and arrays.

Example:

```js
const original = {
  name: "Sudhir",
  age: 30,
  address: {
    city: "Pune",
    country: "India"
  },
  skills: ["React", "JavaScript"]
};

const copy = structuredClone(original);

copy.name = "Rahul";
copy.address.city = "Mumbai";
copy.skills.push("TypeScript");

console.log(original.name);
// Sudhir

console.log(original.address.city);
// Pune

console.log(original.skills);
// ["React", "JavaScript"]

console.log(copy.skills);
// ["React", "JavaScript", "TypeScript"]
```

Here, the nested objects and arrays are independent.

**Deep clone**

**Original**

Address A

city: Pune

Skills A

React, JavaScript

**Copy**

Address B

city: Pune

Skills B

React, JavaScript

The outer object and nested objects/arrays are independent.

## **5. Different approaches to deep cloning**

There are several approaches, but they have different limitations.

### **A. structuredClone()**

`structuredClone()` is the modern built-in JavaScript API for deep cloning supported structured-cloneable values.

```js
const original = {
  name: "Sudhir",
  address: {
    city: "Pune"
  },
  skills: ["React", "JavaScript"],
  createdAt: new Date()
};

const copy = structuredClone(original);

console.log(copy !== original);
// true

console.log(copy.address !== original.address);
// true

console.log(copy.skills !== original.skills);
// true

console.log(copy.createdAt instanceof Date);
// true
```

**What does structuredClone support?**

| Type                | Supported? |
| ------------------- | ---------- |
| Plain objects       | Yes        |
| Arrays              | Yes        |
| Date                | Yes        |
| Map                 | Yes        |
| Set                 | Yes        |
| RegExp              | Yes        |
| ArrayBuffer         | Yes        |
| Typed arrays        | Yes        |
| Circular references | Yes        |
| Functions           | No         |
| DOM nodes           | No         |
| WeakMap / WeakSet   | No         |
| Symbol values       | No         |

Additional limitations:

- It does not preserve arbitrary class prototypes.
- It does not clone property descriptors or getters/setters as descriptors.
- It does not preserve functions.
- It can throw `DataCloneError` for unsupported values.
- It supports circular references and shared references.

**Interview tip:** `structuredClone()` is usually the best built-in option when you genuinely need a deep clone of supported data.

### **B. JSON.parse(JSON.stringify())**

This is a traditional deep-cloning technique.

```js
const original = {
  name: "Sudhir",
  age: 30,
  address: {
    city: "Pune"
  },
  skills: ["React", "JavaScript"]
};

const copy = JSON.parse(JSON.stringify(original));

copy.address.city = "Mumbai";

console.log(original.address.city);
// Pune
```

It works for simple JSON-compatible data, but it has important limitations.

#### **JSON cloning limitations**

```js
const original = {
  name: undefined,
  age: 30,
  salary: null,
  createdAt: new Date(),
  calculate: function () {},
  score: NaN,
  balance: Infinity
};

const copy = JSON.parse(JSON.stringify(original));

console.log(copy);
```

Conceptually, the resulting object is:

```text
{
  age: 30,
  salary: null,
  createdAt: "2026-12-22T00:00:00.000Z",
  score: null,
  balance: null
}
```

| Value                          | JSON cloning behavior |
| ------------------------------ | --------------------- |
| Object property with undefined | Omitted               |
| Array element with undefined   | Converted to null     |
| Function property              | Omitted               |
| Symbol property                | Omitted               |
| Date                           | Converted to string   |
| NaN                            | Converted to null     |
| Infinity                       | Converted to null     |
| Map / Set                      | Usually becomes `{}`  |
| BigInt                         | Throws TypeError      |
| Circular reference             | Throws TypeError      |
| RegExp                         | Usually becomes `{}`  |

JSON cloning is not a general-purpose deep-cloning solution.

### **C. Recursive deep cloning**

You can implement a recursive function yourself to understand how deep cloning works.

```js
function deepClone(value) {
  // Primitive values and null
  if (value === null || typeof value !== "object") {
    return value;
  }

  // Handle arrays
  if (Array.isArray(value)) {
    return value.map((item) => deepClone(item));
  }

  // Handle ordinary objects
  const result = {};

  for (const key of Object.keys(value)) {
    result[key] = deepClone(value[key]);
  }

  return result;
}
```

Example:

```js
const original = {
  name: "Sudhir",
  address: {
    city: "Pune"
  },
  skills: ["React", "JavaScript"]
};

const copy = deepClone(original);

copy.address.city = "Mumbai";

console.log(original.address.city);
// Pune
```

This is a useful learning implementation, but it is not a production-ready universal deep clone.

It does not correctly preserve:

- Date objects.
- Map and Set.
- RegExp.
- Class instances.
- Circular references.
- Shared references.
- Property descriptors and symbol keys.

Also, `map()` preserves sparse array holes rather than converting them to explicit undefined values.

## **6. How to handle circular references?**

This is an important senior-level interview topic.

Consider:

```js
const user = {
  name: "Sudhir"
};

user.self = user;

console.log(user.self === user);
// true
```

The object references itself.

A naive recursive deep clone will run indefinitely until the call stack overflows.

### **Solution: WeakMap**

A `WeakMap` stores the relationship between the original object and its cloned object.

```js
function deepClone(value, seen = new WeakMap()) {
  // Primitive values
  if (value === null || typeof value !== "object") {
    return value;
  }

  // Return previously cloned object
  if (seen.has(value)) {
    return seen.get(value);
  }

  // Create a new array or object
  const result = Array.isArray(value) ? [] : {};

  // Remember the new object before recursion
  seen.set(value, result);

  // Clone properties recursively
  for (const key of Object.keys(value)) {
    result[key] = deepClone(value[key], seen);
  }

  return result;
}
```

Test:

```js
const original = {
  name: "Sudhir"
};

original.self = original;

const copy = deepClone(original);

console.log(copy !== original);
// true

console.log(copy.self === copy);
// true
```

**Why store the object in WeakMap before recursion?**

Because when the recursive function reaches `self`, it can find the already-created clone and return it instead of creating another object or recursing forever.

### **Shared references are also preserved**

```js
const address = {
  city: "Pune"
};

const original = {
  home: address,
  office: address
};

const copy = deepClone(original);

console.log(copy.home === copy.office);
// true

console.log(copy.home === original.home);
// false
```

The cloned object maintains the same reference relationship as the original, but the cloned graph is separate from the original graph.

**Important:** The above custom function handles ordinary enumerable string-keyed objects and arrays. It does not handle every built-in JavaScript type. Use `structuredClone()` when its supported data types match your requirements.

## **7. Comparison: all cloning approaches**

| Method               | Shallow / Deep                  | Nested objects independent? | Circular references              |
| -------------------- | ------------------------------- | --------------------------- | -------------------------------- |
| `{ ...obj }`         | Shallow                         | No                          | Not applicable to cloning itself |
| `Object.assign()`    | Shallow                         | No                          | Not a deep clone                 |
| `array.slice()`      | Shallow                         | No                          | Not a deep clone                 |
| `Array.from()`       | Shallow                         | No                          | Not a deep clone                 |
| `structuredClone()`  | Deep                            | Yes                         | Yes                              |
| JSON parse/stringify | Deep for JSON data              | Yes                         | No                               |
| Basic recursion      | Deep for plain data             | Yes                         | No                               |
| Recursion + WeakMap  | Deep for supported custom types | Yes                         | Yes                              |

## **8. React state immutability — Real-world example**

This is where shallow and deep cloning become especially important.

Imagine a banking dashboard containing customer details and account information.

```js
const initialState = {
  customer: {
    name: "Sudhir",
    address: {
      city: "Pune"
    }
  },
  account: {
    balance: 50000
  }
};
```

Suppose you want to update the customer's city.

### **Incorrect approach: Direct mutation**

```js
function updateCity() {
  initialState.customer.address.city = "Mumbai";

  setState(initialState);
}
```

Problems:

- Existing state is mutated.
- The same outer object reference is passed back.
- React may skip a state update when the new value is `Object.is`-equal to the current state.
- Previous state snapshots are no longer reliable.

### **Incorrect approach: Shallow clone only**

```js
function updateCity() {
  const updatedState = { ...state };

  updatedState.customer.address.city = "Mumbai";

  setState(updatedState);
}
```

Why is this incorrect?

Because `updatedState.customer.address` still refers to the original nested address object.

The original state is mutated.

### **Correct approach: Copy only the changed path**

```js
function updateCity() {
  setState((previousState) => ({
    ...previousState,
    customer: {
      ...previousState.customer,
      address: {
        ...previousState.customer.address,
        city: "Mumbai"
      }
    }
  }));
}
```

This is the preferred React pattern for updating nested state.

It creates new references along the changed path while preserving references to unchanged data.

**React immutable update**

New state object

New reference

**customer**

New reference

address: new object

city: Mumbai

**account**

Same reference

balance: 50000

Only the changed path is copied; unchanged branches can retain their references.

### **Why not deep clone the entire React state?**

You could write:

```js
function updateCity() {
  const updatedState = structuredClone(state);

  updatedState.customer.address.city = "Mumbai";

  setState(updatedState);
}
```

This works for structured-cloneable state, but it has disadvantages:

1. It copies the entire state tree.
2. It creates new references for unchanged objects.
3. It can trigger unnecessary work in memoized child components.
4. It consumes additional memory and processing time.
5. It may not support functions or other non-cloneable values in your state.

**Senior developer takeaway:** React generally benefits from structural sharing: create new objects only along the path that changes, rather than deep-cloning the entire state.

## **9. Using Immer for complex React state**

For deeply nested state, manually copying every level can become difficult.

Libraries such as Immer simplify immutable updates.

Install:

```bash
npm install immer
```

Example:

```jsx
import { useState } from "react";
import { produce } from "immer";

function CustomerProfile() {
  const [state, setState] = useState({
    customer: {
      name: "Sudhir",
      address: {
        city: "Pune"
      }
    }
  });

  const updateCity = () => {
    setState(
      produce((draft) => {
        draft.customer.address.city = "Mumbai";
      })
    );
  };

  return (
    <div>
      <h2>{state.customer.name}</h2>
      <p>{state.customer.address.city}</p>

      <button onClick={updateCity}>
        Update City
      </button>
    </div>
  );
}

export default CustomerProfile;
```

Immer uses Proxy-based draft objects to let you write mutation-like code while producing an immutable result.

It also uses structural sharing so unchanged branches can retain their references.

## **10. Real-world enterprise scenarios**

| Scenario                            | Recommended approach                                | Reason                                       |
| ----------------------------------- | --------------------------------------------------- | -------------------------------------------- |
| Updating one React state property   | Spread / structural sharing                         | Copy only changed path                       |
| Copying a flat object               | Spread / Object.assign                              | Simple shallow copy                          |
| Cloning API JSON payload            | `structuredClone()` or tailored mapping             | Depends on payload requirements              |
| Cloning nested JSON-compatible data | `structuredClone()`                                 | Preserves supported structured data          |
| Handling circular references        | `structuredClone()` or WeakMap-based implementation | Handles object graphs                        |
| Updating deeply nested state        | Immer                                               | Reduces manual copying                       |
| Cloning class instances             | Custom implementation                               | Preserve class-specific behavior if required |
| Copying large datasets              | Avoid unnecessary cloning                           | Reduce memory and processing costs           |

## **11. Senior React interview questions and answers**

**Q1. What is the difference between shallow copy and deep copy?**

A shallow copy creates a new outer object but retains references to nested objects. A deep copy recursively creates independent copies of nested objects and arrays.

**Q2. Is the spread operator a deep clone?**

No. Object and array spread create shallow copies.

**Q3. Is Object.assign() a deep clone?**

No. It copies enumerable own properties into a target object. Nested objects remain shared references.

**Q4. What is the difference between structuredClone and JSON cloning?**

`structuredClone()` supports a broader range of data types, preserves circular references, and handles shared references. JSON cloning only supports JSON-compatible data and loses or transforms several JavaScript values.

**Q5. How do you handle circular references during deep cloning?**

Use a `WeakMap` to maintain a mapping between original objects and their cloned counterparts. Check the mapping before recursively cloning an object.

**Q6. Why is deep cloning not recommended for every React state update?**

Because it creates unnecessary copies of unchanged data, increases memory and processing costs, and destroys useful reference stability for memoized components.

**Q7. What is structural sharing?**

Structural sharing means creating new references only for changed parts of a data structure while reusing references for unchanged parts.

**Q8. Does React require deep cloning state?**

No. React requires that you update state immutably. Usually, shallow copies along the modified path are sufficient.

**Q9. Can structuredClone clone functions?**

No. Functions are not structured-cloneable, and attempting to clone an object containing one can throw `DataCloneError`.

**Q10. What happens if you use JSON cloning with BigInt?**

`JSON.stringify()` throws a `TypeError` when it encounters a BigInt unless custom serialization is provided.

## **12. Interview coding practice**

Try these five questions.

**JavaScript cloning quiz**

5/5 answered

**Q1. What is the output?**

const a = { user: { name: "Sudhir" } };\
const b = { ...a };\
b.user.name = "Rahul";\
console.log(a.user.name);

Sudhir

Rahul

undefined

TypeError

**Correct**

Spread makes a shallow copy. Both objects share the nested user object.

**Q2. Which method supports circular references?**

const a = {};\
a.self = a;\
const b = structuredClone(a);\
console.log(b.self === b);

JSON.parse(JSON.stringify(a))

structuredClone(a)

Object.assign({}, a)

{ ...a }

**Incorrect — structuredClone(a)**

structuredClone supports circular references and preserves the graph relationship.

**Q3. What is the output?**

const a = { x: 1 };\
const b = Object.assign(a, { x: 2 });\
console.log(a === b, a.x);

false, 2

true, 2

false, 1

true, 1

**Correct**

Object.assign uses a as the target, so it mutates and returns the same object.

**Q4. What is the recommended way to update a nested React state property?**

setState(prev => ({\
  ...prev,\
  user: {\
    ...prev.user,\
    city: "Mumbai"\
  }\
}));

Mutate prev.user.city

Deep-clone all state every time

Copy the changed path

Use JSON cloning always

**Incorrect — Copy the changed path**

Copying the changed path preserves immutability and structural sharing.

**Q5. Which statement about JSON cloning is correct?**

JSON.parse(JSON.stringify({ value: undefined, amount: NaN }))

value remains undefined and amount remains NaN

value is omitted and amount becomes null

Both become null

It always throws

**Incorrect — value is omitted and amount becomes null**

Undefined object properties are omitted; NaN serializes as null.

