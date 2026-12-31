# **3.2.8. JavaScript — Object References, Pass-by-Value vs Pass-by-Reference, Referential Equality, and React Memoization**

These concepts are extremely important for senior React developer interviews because they explain:

- Why changing an object does not always trigger a React re-render.
- Why `React.memo()` sometimes fails to prevent unnecessary renders.
- Why `useMemo()` and `useCallback()` are useful.
- Why two objects with identical properties can be considered different.
- Why mutating nested state causes bugs.
- How JavaScript compares objects and primitive values.

Let's understand these concepts step by step with real-world React examples.

## **1. Understanding JavaScript memory and object references**

JavaScript has primitive values and objects.

**Primitive types:**

- String
- Number
- Boolean
- Undefined
- Null
- BigInt
- Symbol

**Non-primitive values:** Objects, including arrays and functions.

When you assign a primitive value to another variable, the value is copied.

```js
let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20
```

Each variable has its own value.

### **Object assignment**

When you assign an object to another variable, the reference value is copied.

```js
const user1 = {
  name: "Sudhir",
  age: 30
};

const user2 = user1;

user2.name = "Rahul";

console.log(user1.name); // Rahul
console.log(user2.name); // Rahul

console.log(user1 === user2); // true
```

Both variables refer to the same object.

**Object reference**

**user1**

Reference value

**user2**

Copied reference value

Same object

**Heap object**

name: "Rahul"

age: 30

Note: This is a conceptual model. ECMAScript specifies object identity and reference behavior, not a mandatory physical memory layout.

## **2. Pass-by-value vs pass-by-reference**

This is one of the most common JavaScript interview questions.

### **A. Pass-by-value**

A primitive value is passed to a function by value.

```js
function updateValue(value) {
  value = 100;
}

let number = 10;

updateValue(number);

console.log(number); // 10
```

Why?

The function receives a copy of the primitive value.

Changing its local parameter does not change the original variable.

### **B. Objects passed to functions**

JavaScript is technically **pass-by-value**, including when objects are passed to functions.

The value copied for an object is its reference value.

```js
function updateUser(user) {
  user.name = "Rahul";
}

const user = {
  name: "Sudhir"
};

updateUser(user);

console.log(user.name); // Rahul
```

Why does the original object change?

Because the parameter and the original variable contain references to the same object.

### **C. Reassigning the parameter**

Now consider this example:

```js
function updateUser(user) {
  user = {
    name: "Rahul"
  };
}

const original = {
  name: "Sudhir"
};

updateUser(original);

console.log(original.name); // Sudhir
```

Why doesn't the original change?

Because the function reassigns its local parameter to a different object. It does not change the caller's variable.

**Important distinction**

`user.name = "Rahul"`

Mutates shared object

`user = { name: "Rahul" }`

Reassigns local parameter

### **Interview answer**

JavaScript uses pass-by-value. For objects, the copied value is an object reference. Therefore, a function can mutate the shared object, but reassigning its local parameter does not reassign the caller's variable.

## **3. Object equality vs primitive equality**

JavaScript compares primitives by value and objects by identity.

### **Primitive comparison**

```js
console.log(10 === 10);             // true
console.log("React" === "React");   // true
console.log(true === true);         // true
```

### **Object comparison**

```js
const obj1 = { name: "Sudhir" };
const obj2 = { name: "Sudhir" };

console.log(obj1 === obj2); // false
```

Although the properties are identical, they are two different objects.

```js
const obj1 = { name: "Sudhir" };
const obj2 = obj1;

console.log(obj1 === obj2); // true
```

Both variables refer to the same object.

### **Array comparison**

```js
const arr1 = [1, 2, 3];
const arr2 = [1, 2, 3];

console.log(arr1 === arr2); // false
```

Even though the array contents are identical, their identities are different.

| Comparison            | Result | Reason                     |
| --------------------- | ------ | -------------------------- |
| `10 === 10`           | true   | Same primitive value       |
| `"A" === "A"`         | true   | Same primitive value       |
| `{a:1} === {a:1}`     | false  | Different objects          |
| `[] === []`           | false  | Different arrays           |
| `obj1 === obj1`       | true   | Same object                |
| `Object.is(NaN, NaN)` | true   | Special Object.is behavior |
| `Object.is(+0, -0)`   | false  | Signed zero distinction    |

Remember: `===` and `Object.is()` differ for `NaN` and signed zero. Both compare ordinary objects by identity.

## **4. What is referential equality?**

Referential equality means checking whether two object references identify the same object.

Example:

```js
const user1 = {
  name: "Sudhir"
};

const user2 = user1;

const user3 = {
  name: "Sudhir"
};

console.log(user1 === user2); // true
console.log(user1 === user3); // false
```

- `user1` and `user2` have the same reference.
- `user1` and `user3` have different references.

This concept is heavily used in React performance optimization.

### **Practical example**

```js
const user = {
  name: "Sudhir"
};

const updatedUser = {
  ...user
};

console.log(user === updatedUser); // false
```

Even though the values are the same, spread creates a new object.

This matters because React commonly uses reference-based comparisons to determine whether values have changed.

## **5. What is shallow comparison?**

Shallow comparison checks the top-level properties of two objects.

It does not recursively compare nested objects.

Example:

```js
const obj1 = {
  name: "Sudhir",
  address: {
    city: "Pune"
  }
};

const obj2 = {
  name: "Sudhir",
  address: {
    city: "Pune"
  }
};

console.log(obj1.name === obj2.name);       // true
console.log(obj1.address === obj2.address); // false
```

A shallow comparison sees:

- `name`: equal.
- `address`: different references.

Therefore, the objects are not shallowly equal.

### **Another example**

```js
const address = {
  city: "Pune"
};

const obj1 = {
  name: "Sudhir",
  address
};

const obj2 = {
  name: "Sudhir",
  address
};

console.log(obj1.address === obj2.address); // true
```

The top-level properties have equal values or references, so these objects are shallowly equal under a typical shallow comparison.

### **Simple shallow comparison implementation**

```js
function shallowEqual(obj1, obj2) {
  if (Object.is(obj1, obj2)) {
    return true;
  }

  if (
    obj1 === null ||
    obj2 === null ||
    typeof obj1 !== "object" ||
    typeof obj2 !== "object"
  ) {
    return false;
  }

  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) {
    return false;
  }

  for (const key of keys1) {
    if (
      !Object.hasOwn(obj2, key) ||
      !Object.is(obj1[key], obj2[key])
    ) {
      return false;
    }
  }

  return true;
}
```

Test:

```js
const a = {
  name: "Sudhir",
  address: {
    city: "Pune"
  }
};

const b = {
  name: "Sudhir",
  address: a.address
};

const c = {
  name: "Sudhir",
  address: {
    city: "Pune"
  }
};

console.log(shallowEqual(a, b)); // true
console.log(shallowEqual(a, c)); // false
```

This is an educational implementation for ordinary objects. It does not cover every edge case, such as symbols, prototypes, custom collections, or special object semantics.

## **6. How React uses object identity**

React uses reference comparisons in several important places.

| React feature | Comparison behavior                                 |
| ------------- | --------------------------------------------------- |
| `useState`    | Uses `Object.is` to compare previous and next state |
| `useReducer`  | Uses `Object.is` for previous and next state        |
| `React.memo`  | Shallowly compares props by default                 |
| `useMemo`     | Compares dependencies using `Object.is`             |
| `useCallback` | Compares dependencies using `Object.is`             |
| Context       | Compares provider values using `Object.is`          |

Let's understand each one with practical examples.

## **7. React.memo() and referential equality**

`React.memo()` is a higher-order component that can skip rendering a component when its props have not changed according to its comparison function.

### **Without React.memo()**

```jsx
import { useState } from "react";

function UserProfile({ name }) {
  console.log("UserProfile rendered");

  return <h2>{name}</h2>;
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Increment: {count}
      </button>

      <UserProfile name="Sudhir" />
    </div>
  );
}
```

Every time the parent renders, `UserProfile` renders again.

### **With React.memo()**

```jsx
import React, { useState } from "react";

const UserProfile = React.memo(function UserProfile({ name }) {
  console.log("UserProfile rendered");

  return <h2>{name}</h2>;
});

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Increment: {count}
      </button>

      <UserProfile name="Sudhir" />
    </div>
  );
}
```

Now:

- Parent renders when count changes.
- `UserProfile` receives the same string prop.
- React.memo's default shallow prop comparison finds no change.
- React can skip rendering `UserProfile`.

**React.memo execution**

Parent state changes

Parent renders

Compare previous and next child props

Same props

**Skip render**

Changed props

**Render child**

Important: `React.memo()` is an optimization, not a guarantee that a component will never render. Its own state, consumed context, and other React rendering behavior can still cause it to render.

## **8. React.memo() problem with object props**

This is a very important interview scenario.

Consider:

```jsx
import React, { useState } from "react";

const UserProfile = React.memo(function UserProfile({ user }) {
  console.log("UserProfile rendered");

  return <h2>{user.name}</h2>;
});

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Increment: {count}
      </button>

      <UserProfile user={{ name: "Sudhir" }} />
    </div>
  );
}
```

Question: Why does `UserProfile` render again even though its data is unchanged?

Because this expression creates a new object on every parent render:

```text
{ name: "Sudhir" }
```

Previous and next props have different references.

```js
const previous = { name: "Sudhir" };
const next = { name: "Sudhir" };

console.log(previous === next); // false
```

Therefore, React.memo's shallow comparison detects a changed prop.

### **Solution: useMemo()**

```jsx
import React, { useMemo, useState } from "react";

const UserProfile = React.memo(function UserProfile({ user }) {
  console.log("UserProfile rendered");

  return <h2>{user.name}</h2>;
});

function App() {
  const [count, setCount] = useState(0);

  const user = useMemo(() => {
    return {
      name: "Sudhir"
    };
  }, []);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Increment: {count}
      </button>

      <UserProfile user={user} />
    </div>
  );
}
```

Now the same memoized object reference is reused across renders while its dependencies remain unchanged.

**Important:** `useMemo()` is a performance optimization, not a semantic guarantee. React may discard a memoized value in certain circumstances, so code should remain correct even without the cache.

## **9. useMemo() — Memoizing values**

`useMemo()` caches the result of a calculation between renders while dependencies remain unchanged.

Syntax:

```js
const memoizedValue = useMemo(() => {
  return calculateSomething();
}, [dependencies]);
```

### **Real-world example: Banking transaction filtering**

Imagine you have 10,000 transactions.

```jsx
import { useMemo, useState } from "react";

function TransactionList({ transactions }) {
  const [search, setSearch] = useState("");

  const filteredTransactions = useMemo(() => {
    console.log("Filtering transactions");

    return transactions.filter((transaction) =>
      transaction.description
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [transactions, search]);

  return (
    <div>
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search transactions"
      />

      {filteredTransactions.map((transaction) => (
        <p key={transaction.id}>
          {transaction.description}
        </p>
      ))}
    </div>
  );
}
```

The filtering calculation runs again when:

- `transactions` changes by reference.
- `search` changes.

If an unrelated state changes, React can reuse the memoized result.

### **Another useMemo() scenario: Stable object reference**

```js
const options = useMemo(() => {
  return {
    sortBy: "date",
    order: "descending"
  };
}, []);
```

Useful when passing object props to memoized children or when an object is a dependency of another Hook.

## **10. useCallback() — Memoizing function references**

Functions are objects in JavaScript.

Every time a function component executes, a function declared inside it is generally created as a new function object.

Example:

```jsx
function App() {
  const handleClick = () => {
    console.log("Clicked");
  };

  return <button onClick={handleClick}>Click</button>;
}
```

When `App` renders again, a new `handleClick` function is created.

```js
const fn1 = () => console.log("Hello");
const fn2 = () => console.log("Hello");

console.log(fn1 === fn2); // false
```

### **Problem with React.memo()**

```jsx
import React, { useState } from "react";

const Child = React.memo(function Child({ onClick }) {
  console.log("Child rendered");

  return <button onClick={onClick}>Child Button</button>;
});

function App() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("Child clicked");
  };

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Increment: {count}
      </button>

      <Child onClick={handleClick} />
    </>
  );
}
```

Even though the callback performs the same operation, its reference changes on every render.

React.memo detects a changed function prop and renders the child again.

### **Solution: useCallback()**

```jsx
import React, { useCallback, useState } from "react";

const Child = React.memo(function Child({ onClick }) {
  console.log("Child rendered");

  return <button onClick={onClick}>Child Button</button>;
});

function App() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Child clicked");
  }, []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Increment: {count}
      </button>

      <Child onClick={handleClick} />
    </>
  );
}
```

Now React can reuse the callback reference while dependencies remain unchanged.

Syntax:

```js
const memoizedFunction = useCallback(() => {
  // Function logic
}, [dependencies]);
```

### **useCallback vs useMemo**

| Feature      | useMemo                     | useCallback                   |
| ------------ | --------------------------- | ----------------------------- |
| Purpose      | Memoizes a calculated value | Memoizes a function reference |
| Returns      | Cached result               | Cached function               |
| Common use   | Expensive calculations      | Stable callbacks              |
| Dependencies | Compared with Object.is     | Compared with Object.is       |

Important relationship:

```text
useCallback(fn, dependencies);
```

is conceptually equivalent to:

```js
useMemo(() => fn, dependencies);
```

## **11. Important: useCallback and stale closures**

This is another common senior React interview question.

Consider:

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log(count);
  }, []);

  return (
    <button onClick={handleClick}>
      Count: {count}
    </button>
  );
}
```

What happens?

The callback captures the initial `count` value. Because the dependency array is empty, the callback is not recreated when count changes.

It can therefore log a stale value.

