Explain practical techniques for maintaining array and object immutability in JavaScript.

Immutability means that once an array or object is created, its values are never modified directly. Instead of changing (mutating) the existing data structure, you create and return a new copy containing the updated values.

---

## 1. Updating Objects Immutably

### Adding or Updating Properties

Use object spread syntax (`...`) to create a new object with the updated properties.

```javascript
const user = { name: "Alex", age: 28, role: "Developer" };

// ❌ Mutation:
// user.age = 29;

// ✅ Immutable update:
const updatedUser = {
  ...user,
  age: 29, // Overwrites 'age' while preserving 'name' and 'role'
};
```

### Deleting Properties

Use object rest destructuring to extract the property to remove and gather the rest into a new object.

```javascript
const user = { name: "Alex", age: 28, role: "Developer" };

// ❌ Mutation:
// delete user.role;

// ✅ Immutable removal:
const { role, ...userWithoutRole } = user;
console.log(userWithoutRole); // { name: "Alex", age: 28 }
```

### Updating Nested Objects

Spread syntax performs a **shallow copy**. For nested structures, every nested level being modified must be spread.

```javascript
const user = {
  name: "Alex",
  preferences: { theme: "light", notifications: true },
};

// ❌ Mutation:
// user.preferences.theme = "dark";

// ✅ Immutable nested update:
const updatedUser = {
  ...user,
  preferences: {
    ...user.preferences,
    theme: "dark",
  },
};
```

---

## 2. Updating Arrays Immutably

### Adding Elements

Avoid `push()` or `unshift()` (which mutate in place). Use spread syntax or `concat()`.

```javascript
const items = ["Apple", "Banana"];

// ❌ Mutation: items.push("Cherry");

// ✅ Immutable add to end:
const appended = [...items, "Cherry"]; // ["Apple", "Banana", "Cherry"]

// ✅ Immutable add to start:
const prepended = ["Mango", ...items]; // ["Mango", "Apple", "Banana"]
```

### Removing Elements

Avoid `splice()` or `pop()`. Use `filter()` or `slice()`.

```javascript
const numbers = [10, 20, 30, 40];

// ❌ Mutation: numbers.splice(1, 1);

// ✅ Immutable removal by condition:
const filtered = numbers.filter((n) => n !== 20); // [10, 30, 40]

// ✅ Immutable removal by index:
const removeIndex = 1;
const withoutIndex = [
  ...numbers.slice(0, removeIndex),
  ...numbers.slice(removeIndex + 1),
]; // [10, 30, 40]
```

### Modifying Elements

Avoid direct index assignment (`arr[0] = value`). Use `map()`, `with()`, or `slice()`.

```javascript
const fruits = ["Apple", "Banana", "Cherry"];

// ❌ Mutation: fruits[1] = "Blueberry";

// ✅ Immutable update using map():
const updatedMap = fruits.map((item, index) =>
  index === 1 ? "Blueberry" : item,
);

// ✅ Immutable update using Array.prototype.with() (Modern ES2023+):
const updatedWith = fruits.with(1, "Blueberry"); // ["Apple", "Blueberry", "Cherry"]
```

### Sorting or Reversing

Methods like `sort()` and `reverse()` mutate the original array. Use `toSorted()`, `toReversed()`, or spread before sorting.

```javascript
const numbers = [3, 1, 4, 2];

// ❌ Mutation: numbers.sort();

// ✅ Modern ES2023+ immutable methods:
const sorted = numbers.toSorted(); // [1, 2, 3, 4]
const reversed = numbers.toReversed(); // [2, 4, 1, 3]

// ✅ Pre-ES2023 fallback:
const legacySorted = [...numbers].sort();
```

---

## 3. Enforcing Immutability in Code

### Shallow Immutability: `Object.freeze()`

`Object.freeze()` prevents properties from being added, removed, or changed. However, it is only shallow.

```javascript
const config = Object.freeze({
  endpoint: "https://api.example.com",
  timeout: 5000,
  nested: { key: "value" },
});

config.timeout = 10000; // Fails silently (or throws TypeError in strict mode)
config.nested.key = "changed"; // ⚠️ Still mutates! Nested objects are not frozen.
```

### Deep Immutability Solutions

For complex state trees, shallow spreads become verbose and error-prone. Two main strategies prevent accidental mutations:

1. **Structured Clone for Deep Copies:** `structuredClone()` creates a deep copy before performing safe mutations on the draft.

```javascript
const deepCopy = structuredClone(complexObject);
deepCopy.nested.key = "new value"; // Safe to mutate the cloned copy
```

1. **Immer Library:** Allows writing code using native mutation syntax (`draft.a.b = 1`) while automatically generating an immutable structural copy behind the scenes.

---

## Summary Cheat Sheet

| Operation                | Mutating Method (Avoid)        | Immutable Alternative                           |
| ------------------------ | ------------------------------ | ----------------------------------------------- |
| **Add to Array**         | `push()`, `unshift()`          | `[...arr, val]`, `[val, ...arr]`                |
| **Remove from Array**    | `pop()`, `shift()`, `splice()` | `filter()`, `slice()`                           |
| **Update Array Item**    | `arr[i] = val`                 | `map()`, `arr.with(i, val)`                     |
| **Sort / Reverse Array** | `sort()`, `reverse()`          | `toSorted()`, `toReversed()`, `[...arr].sort()` |
| **Add/Update Object**    | `obj.key = val`                | `{ ...obj, key: val }`                          |
| **Delete Object Prop**   | `delete obj.key`               | `const { key, ...rest } = obj`                  |

Show how to implement a memoization wrapper function in JavaScript for pure functions.

Managing complex state immutably in React is essential because React relies on reference equality (`Object.is`) to detect state changes and trigger re-renders. If you mutate state directly, React will not re-render your component.

Here are practical, real-world patterns for handling nested objects, arrays of objects, dynamic keys, and state updates using `useState` and `useReducer`.

---

## 1. Updating Deeply Nested Objects

When dealing with nested form data or settings objects, every level of nesting that you touch must be spread.

### Scenario: Updating a user's address state

```js
import { useState } from "react";

function UserProfile() {
  const [user, setUser] = useState({
    id: 101,
    name: "Alex",
    contact: {
      email: "alex@example.com",
      address: {
        city: "Seattle",
        zip: "98101",
      },
    },
  });

  const updateCity = (newCity) => {
    setUser((prevUser) => ({
      ...prevUser, // Copy level 1
      contact: {
        ...prevUser.contact, // Copy level 2
        address: {
          ...prevUser.contact.address, // Copy level 3
          city: newCity, // Update value
        },
      },
    }));
  };

  return (
    <button onClick={() => updateCity("San Francisco")}>
      Move to SF (Current: {user.contact.address.city})
    </button>
  );
}
```

---

## 2. Managing Arrays of Objects

Common operations for lists include updating an item by ID, removing an item, and toggling a property.

### Scenario: Shopping Cart CRUD operations

```js
import { useState } from "react";

function ShoppingCart() {
  const [cart, setCart] = useState([
    { id: 1, name: "Laptop", quantity: 1, price: 999 },
    { id: 2, name: "Mouse", quantity: 2, price: 25 },
  ]);

  // 1. Update quantity of a specific item (using .map())
  const incrementQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  // 2. Remove an item from the cart (using .filter())
  const removeItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // 3. Add a new item to the cart (using spread operator)
  const addItem = (newItem) => {
    setCart((prevCart) => [...prevCart, newItem]);
  };

  return (
    <ul>
      {cart.map((item) => (
        <li key={item.id}>
          {item.name} - Qty: {item.quantity}
          <button onClick={() => incrementQuantity(item.id)}>+</button>
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </li>
      ))}
    </ul>
  );
}
```

---

## 3. Dynamic Form Inputs (Key-Value Objects)

When building complex forms, handling each field individually creates boilerplate. Use dynamic property names `[name]` to update state generically.

### Scenario: Generic form handler

```js
import { useState } from "react";

function Form() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "user",
    subscribe: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <form>
      <input
        name="username"
        value={formData.username}
        onChange={handleChange}
        placeholder="Username"
      />
      <input
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <label>
        <input
          type="checkbox"
          name="subscribe"
          checked={formData.subscribe}
          onChange={handleChange}
        />
        Subscribe
      </label>
    </form>
  );
}
```

---

## 4. Simplifying Complex State with `useReducer`

When state updates involve multiple sub-values or complex logic, `useReducer` centralizes state mutations and keeps updating logic clean.

### Scenario: Todo list manager with `useReducer`

```js
import { useReducer } from "react";

const initialState = {
  todos: [],
  filter: "all", // 'all', 'completed', 'pending'
};

function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [
          ...state.todos,
          { id: Date.now(), text: action.payload, completed: false },
        ],
      };

    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo,
        ),
      };

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };

    case "SET_FILTER":
      return {
        ...state,
        filter: action.payload,
      };

    default:
      return state;
  }
}

function TodoApp() {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  return (
    <div>
      <button
        onClick={() =>
          dispatch({ type: "ADD_TODO", payload: "Learn React Immutability" })
        }
      >
        Add Task
      </button>
      {state.todos.map((todo) => (
        <div key={todo.id}>
          <span
            style={{ textDecoration: todo.completed ? "line-through" : "none" }}
          >
            {todo.text}
          </span>
          <button
            onClick={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}
          >
            Toggle
          </button>
          <button
            onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
```

---

## 5. Alternative: Using `use-immer` for Clean Syntax

When state structures become too deeply nested to manually spread, the `use-immer` hook allows writing standard mutating syntax while producing immutable updates under the hood.

```js
import { useImmer } from "use-immer";

function DeepStateWithImmer() {
  const [person, updatePerson] = useImmer({
    name: "Alex",
    details: {
      preferences: {
        theme: "light",
      },
    },
  });

  const toggleTheme = () => {
    // Draft can be mutated directly! Immer creates a fresh immutable copy.
    updatePerson((draft) => {
      draft.details.preferences.theme =
        draft.details.preferences.theme === "light" ? "dark" : "light";
    });
  };

  return (
    <button onClick={toggleTheme}>
      Theme: {person.details.preferences.theme}
    </button>
  );
}
```

---

### Quick Selection Guide

| Situation                                     | Recommended Approach                                  |
| --------------------------------------------- | ----------------------------------------------------- |
| **Simple primitive values / Shallow objects** | `useState` with spread syntax (`...`)                 |
| **Arrays (add, remove, update item)**         | `useState` with `[...arr]`, `.filter()`, and `.map()` |
| **Complex state with interconnected logic**   | `useReducer` to consolidate transitions               |
| **3+ levels of nested object updates**        | `use-immer` hook or normalizer patterns               |

---

Your notes cover **JavaScript immutability, React state management, and memoization**. One requested topic is missing: the memoization wrapper for pure functions.

## **1. Memoization wrapper function in JavaScript**

Memoization is an optimization technique that stores the result of a function call and reuses it when the same inputs are provided again.

### **Practical example**

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      console.log("Fetching from cache");
      return cache.get(key);
    }

    console.log("Calculating result");

    const result = fn.apply(this, args);
    cache.set(key, result);

    return result;
  };
}

// Pure function
function multiply(a, b) {
  return a * b;
}

const memoizedMultiply = memoize(multiply);

console.log(memoizedMultiply(5, 10)); // Calculating result: 50
console.log(memoizedMultiply(5, 10)); // Fetching from cache: 50
console.log(memoizedMultiply(2, 5)); // Calculating result: 10
```

### **How does it work?**

1. `memoize(fn)` accepts a function.
2. `Map()` stores previously calculated results.
3. `JSON.stringify(args)` creates a cache key.
4. `cache.has(key)` checks whether the result exists.
5. If available, return the cached result.
6. Otherwise, execute the function and save its result.

### **Time complexity**

| Operation                 | Complexity          |
| ------------------------- | ------------------- |
| Cache lookup              | O(1) average        |
| Cache insertion           | O(1) average        |
| Actual function execution | Depends on function |

_Note:_ This is a basic implementation. JSON serialization has limitations with circular references, special values, and object identity. Production implementations may need a better cache-key strategy and cache-size limits.

## **2. Practical React example: useMemo**

React provides `useMemo` to memoize expensive calculations between renders.

```js
import React, { useMemo, useState } from "react";

function ProductList({ products }) {
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    console.log("Filtering products");

    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [products, search]);

  return (
    <>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products"
      />

      {filteredProducts.map((product) => (
        <div key={product.id}>{product.name}</div>
      ))}
    </>
  );
}
```

**Interview explanation:** `useMemo` caches a calculated value until its dependencies change. It helps avoid unnecessary expensive calculations, but should be used when profiling shows a meaningful performance benefit.

## **3. Important senior JavaScript interview questions**

Based on these topics, these are useful follow-up questions:

1. What is the difference between shallow copy and deep copy?
2. Why does object spread perform only a shallow copy?
3. Why is immutability important in React?
4. What happens if you directly mutate React state?
5. What is the difference between `structuredClone()` and JSON-based cloning?
6. How does Immer internally manage immutable updates?
7. What is the difference between `useMemo` and `React.memo`?
8. What is the difference between memoization and caching?
9. How would you implement memoization for recursive functions?
10. How would you prevent a memoization cache from growing indefinitely?

**Important interview point:** Immutability and memoization work together in React because immutable updates provide predictable references, which help React's memoization mechanisms identify when values have changed.

# **Senior JavaScript & React Interview Questions – Immutability and Memoization**

Below are practical explanations with code examples and real-world scenarios suitable for senior React developer interviews.

## **1. What is the difference between shallow copy and deep copy?**

**Shallow copy:** Creates a new outer object, but nested objects still reference the original objects.

**Deep copy:** Creates a completely independent copy, including nested objects.

### **Example: Shallow copy**

```javascript
const original = {
  name: "Alex",
  address: {
    city: "Pune",
  },
};

const copy = { ...original };

copy.name = "John";
copy.address.city = "Mumbai";

console.log(original.name); // Alex
console.log(original.address.city); // Mumbai
```

Why did the original city change?

Because both objects reference the same nested `address` object.

**Shallow copy reference**

Both outer objects point to the same nested object.

### **Example: Deep copy**

```javascript
const original = {
  name: "Alex",
  address: {
    city: "Pune",
  },
};

const copy = structuredClone(original);

copy.address.city = "Mumbai";

console.log(original.address.city); // Pune
console.log(copy.address.city); // Mumbai
```

| Shallow copy                 | Deep copy                      |
| ---------------------------- | ------------------------------ |
| Copies outer object          | Copies nested structures too   |
| Nested references are shared | Nested objects are independent |
| Generally faster             | Generally more expensive       |
| Spread, `Object.assign()`    | `structuredClone()`            |

**Real-world scenario:** When editing a nested user profile in React, use an immutable nested update or a suitable deep-copy strategy to avoid accidentally modifying existing state.

## **2. Why does object spread perform only a shallow copy?**

Object spread copies the object's own enumerable properties into a new object.

When a property contains another object, spread copies its reference rather than recursively copying that object.

```javascript
const user = {
  name: "Alex",
  address: {
    city: "Pune",
  },
};

const updatedUser = { ...user };

console.log(user === updatedUser); // false

console.log(user.address === updatedUser.address); // true
```

### **Correct way to update nested properties**

```javascript
const updatedUser = {
  ...user,
  address: {
    ...user.address,
    city: "Mumbai",
  },
};
```

Now:

```javascript
console.log(user.address.city); // Pune
console.log(updatedUser.address.city); // Mumbai

console.log(user.address === updatedUser.address); // false
```

**Interview point:** Spread syntax copies references for nested objects. It does not recursively clone the object tree.

## **3. Why is immutability important in React?**

React uses reference comparisons to determine whether certain values have changed.

Immutability helps React identify state changes and makes rendering predictable.

### **Example: Incorrect mutation**

```js
import { useState } from "react";

function Counter() {
  const [user, setUser] = useState({
    name: "Alex",
    age: 25,
  });

  const updateAge = () => {
    user.age = 26;
    setUser(user);
  };

  return (
    <>
      <h2>{user.age}</h2>
      <button onClick={updateAge}>Update Age</button>
    </>
  );
}
```

**Problem:** The same object reference is passed back to the state setter. React may skip the update because `Object.is(previousState, nextState)` returns `true`.

### **Correct implementation**

```javascript
const updateAge = () => {
  setUser((prevUser) => ({
    ...prevUser,
    age: 26,
  }));
};
```

Now React receives a new object reference.

### **Benefits of immutability**

1. Predictable state updates.
2. Better compatibility with `React.memo`.
3. More reliable `useMemo` and `useCallback` dependency comparisons.
4. Easier debugging and time-travel debugging.
5. Reduced accidental side effects.
6. Easier state comparison and testing.

**Real-world scenario:** In a financial dashboard, when updating one transaction, create a new transaction object and a new array instead of modifying the existing transaction directly.

## **4. What happens if you directly mutate React state?**

Direct mutation can cause several problems:

- React may not trigger a re-render.
- Components using `React.memo` may not detect changes.
- Previous state references can become corrupted.
- Debugging becomes difficult.
- Concurrent rendering assumptions can be violated.

### **Example**

```javascript
const [products, setProducts] = useState([
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mouse", price: 1000 },
]);

// ❌ Incorrect
const updatePrice = () => {
  products[0].price = 45000;
  setProducts(products);
};
```

### **Correct implementation**

```javascript
const updatePrice = () => {
  setProducts((prevProducts) =>
    prevProducts.map((product) =>
      product.id === 1 ? { ...product, price: 45000 } : product,
    ),
  );
};
```

### **Interview follow-up: Does React always re-render when we call setState?**

No.

For `useState`, React can skip rendering when the next state is identical to the previous state according to `Object.is`.

Also, React can batch state updates, so calling a setter does not mean the DOM updates immediately.

## **5. What is the difference between structuredClone() and JSON-based cloning?**

Both approaches can create copies, but they have different capabilities.

### **JSON-based cloning**

```javascript
const original = {
  name: "Alex",
  date: new Date(),
  value: undefined,
};

const copy = JSON.parse(JSON.stringify(original));

console.log(copy.date); // String, not Date
console.log(copy.value); // undefined property is missing
```

JSON serialization has limitations:

- `Date` becomes a string.
- `undefined` object properties are omitted.
- Functions and symbols are not preserved.
- Circular references cause errors.
- `Map` and `Set` do not retain their original types.

### **structuredClone()**

```javascript
const original = {
  name: "Alex",
  date: new Date(),
  scores: new Set([10, 20, 30]),
  details: new Map([["city", "Pune"]]),
};

const copy = structuredClone(original);

console.log(copy.date instanceof Date); // true
console.log(copy.scores instanceof Set); // true
console.log(copy.details instanceof Map); // true
```

| Feature             | JSON cloning             | structuredClone |
| ------------------- | ------------------------ | --------------- |
| Nested objects      | Yes, supported JSON data | Yes             |
| Date                | Converts to string       | Preserves Date  |
| Map / Set           | Not preserved            | Supported       |
| Undefined           | Lost in objects          | Preserved       |
| Circular references | Not supported            | Supported       |
| Functions           | Not supported            | Not supported   |
| DOM nodes           | Not supported            | Not supported   |

**Interview point:** `structuredClone()` is generally preferable for deep-cloning supported data types. It is not a universal clone for every JavaScript value.

## **6. How does Immer internally manage immutable updates?**

Immer allows developers to write mutation-like code while producing immutable state updates.

It uses JavaScript Proxy objects to track changes to a draft.

### **Example without Immer**

```javascript
const nextState = {
  ...state,
  user: {
    ...state.user,
    address: {
      ...state.user.address,
      city: "Mumbai",
    },
  },
};
```

### **Example with Immer**

```javascript
import { produce } from "immer";

const state = {
  user: {
    name: "Alex",
    address: {
      city: "Pune",
    },
  },
};

const nextState = produce(state, (draft) => {
  draft.user.address.city = "Mumbai";
});

console.log(state.user.address.city); // Pune
console.log(nextState.user.address.city); // Mumbai
```

### **How Immer works internally**

1. **Original state**

   Existing state remains unchanged.

2. **Create draft**

   Immer creates Proxy-based draft objects.

3. **Track modifications**

   Proxy traps detect property changes.

4. **Copy modified paths**

   Changed objects are copied; unchanged branches can be shared.

5. **Produce next state**

   Returns the new immutable state.

### **Important concept: Structural sharing**

Immer does not need to deep-clone the entire state.

It creates new references along modified paths and reuses unchanged branches.

**Real-world scenario:** A large banking application has nested customer, account, and transaction state. Immer simplifies updates without manually spreading every nested level.

## **7. What is the difference between useMemo and React.memo?**

Both are React performance optimization tools, but they optimize different things.

### **React.memo – Memoizes a component**

It can skip re-rendering a component when its props are unchanged according to shallow prop comparison by default.

```javascript
import React from "react";

const UserProfile = React.memo(function UserProfile({ name }) {
  console.log("UserProfile rendered");

  return <h2>{name}</h2>;
});

export default UserProfile;
```

If the parent re-renders but `name` remains unchanged, React can skip rendering `UserProfile`.

### **useMemo – Memoizes a calculated value**

```js
import { useMemo } from "react";

function ProductList({ products }) {
  const expensiveCalculation = useMemo(() => {
    console.log("Filtering products");

    return products.filter((product) => product.price > 1000);
  }, [products]);

  return (
    <div>
      {expensiveCalculation.map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}
    </div>
  );
}
```

### **Comparison**

| React.memo                        | useMemo                                 |
| --------------------------------- | --------------------------------------- |
| Higher-order component            | React Hook                              |
| Memoizes component rendering      | Memoizes calculated value               |
| Works with component props        | Works with dependencies                 |
| Used to optimize child components | Used to optimize expensive calculations |

### **Interview follow-up: Can React.memo fail to prevent re-rendering?**

Yes. Common reasons:

1. Parent passes a newly created object.
2. Parent passes a new array.
3. Parent passes a new callback function.
4. Component's own state changes.
5. A consumed context value changes.

Example:

```javascript
<Child user={{ name: "Alex" }} />
```

A new object is created on every parent render.

You can stabilize it using:

```js
const user = useMemo(
  () => ({
    name: "Alex",
  }),
  [],
);

return <Child user={user} />;
```

## **8. What is the difference between memoization and caching?**

These concepts are related, but they are not identical.

**Memoization** stores function results based on input arguments.

**Caching** is a broader technique that stores data or computed results for future reuse.

### **Memoization example**

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn(...args);

    cache.set(key, result);

    return result;
  };
}

function square(num) {
  console.log("Calculating...");
  return num * num;
}

const memoizedSquare = memoize(square);

console.log(memoizedSquare(5)); // Calculates: 25
console.log(memoizedSquare(5)); // Cached: 25
```

### **Caching example**

A React application may cache API responses:

```javascript
const apiCache = new Map();

async function getUser(id) {
  if (apiCache.has(id)) {
    return apiCache.get(id);
  }

  const response = await fetch(`/api/users/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  const data = await response.json();

  apiCache.set(id, data);

  return data;
}
```

### **Comparison**

| Memoization                      | Caching                                 |
| -------------------------------- | --------------------------------------- |
| Specific optimization technique  | General storage technique               |
| Usually based on function inputs | Can be based on any key                 |
| Stores function results          | Stores API responses, files, data, etc. |
| Often used for pure functions    | Used across many application layers     |

**Interview point:** Memoization is a form of caching, but not all caching is memoization.

## **9. How would you implement memoization for recursive functions?**

A classic example is the Fibonacci sequence.

### **Without memoization**

```javascript
function fibonacci(n) {
  if (n <= 1) return n;

  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(40));
```

The same calculations are repeated many times.

Time complexity: \\(O(2^n)\\) approximately.

### **With memoization**

```javascript
function fibonacci(n, cache = {}) {
  if (n <= 1) return n;

  if (cache[n] !== undefined) {
    return cache[n];
  }

  cache[n] = fibonacci(n - 1, cache) + fibonacci(n - 2, cache);

  return cache[n];
}

console.log(fibonacci(40));
```

Time complexity: \\(O(n)\\).

Space complexity: \\(O(n)\\), including cache and recursion stack.

### **Another approach: Closure-based memoization**

```javascript
function fibonacci() {
  const cache = new Map();

  function calculate(n) {
    if (n <= 1) return n;

    if (cache.has(n)) {
      return cache.get(n);
    }

    const result = calculate(n - 1) + calculate(n - 2);

    cache.set(n, result);

    return result;
  }

  return calculate;
}

const memoizedFib = fibonacci();

console.log(memoizedFib(40));
console.log(memoizedFib(40));
```

**Important interview point:** For recursive memoization, recursive calls must use the memoized function or share the same cache. Otherwise, repeated calculations will still happen.

## **10. How would you prevent a memoization cache from growing indefinitely?**

A normal `Map` keeps entries until they are explicitly deleted or the map becomes unreachable.

If an application receives many unique inputs, memory consumption can grow.
