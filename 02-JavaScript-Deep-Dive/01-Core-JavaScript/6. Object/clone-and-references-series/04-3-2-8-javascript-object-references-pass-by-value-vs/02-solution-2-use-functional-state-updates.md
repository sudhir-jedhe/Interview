# Solution 2: Use functional state updates

### **Solution 2: Use functional state updates**

For state updates based on previous state:

```js
const increment = useCallback(() => {
  setCount((previousCount) => previousCount + 1);
}, []);
```

This avoids capturing the current count value in the callback.

**Interview tip:** `useCallback()` does not automatically make code faster. It is useful when stable function identity matters, such as passing callbacks to memoized children or avoiding unnecessary dependency changes.

## **12. React.memo vs useMemo vs useCallback**

## **React.memo()**

Component optimization

Wraps a component to allow React to skip rendering it when its props are unchanged according to the comparison.

```js
const Child = React.memo(ChildComponent);
```

## **useMemo()**

Value optimization

Memoizes a calculated value.

```js
const value = useMemo(() => calculate(), [dependency]);
```

## **useCallback()**

Function optimization

Memoizes a function reference.

```js
const fn = useCallback(() => doSomething(), [dependency]);
```

## **13. Real-world React scenario: Why a memoized child still renders**

Suppose a banking application displays customer information and transaction details.

```jsx
import React, { useState } from "react";

const CustomerDetails = React.memo(function CustomerDetails({ customer }) {
  console.log("CustomerDetails rendered");

  return <h2>{customer.name}</h2>;
});

function BankingDashboard() {
  const [balance, setBalance] = useState(50000);

  const customer = {
    id: 101,
    name: "Sudhir"
  };

  return (
    <div>
      <h1>Balance: {balance}</h1>

      <button onClick={() => setBalance(balance + 1000)}>
        Add money
      </button>

      <CustomerDetails customer={customer} />
    </div>
  );
}
```

**Interview question:** Why does CustomerDetails render every time the balance changes?

Because `customer` is recreated on every parent render.

### **Optimized implementation**

```jsx
import React, { useMemo, useState } from "react";

const CustomerDetails = React.memo(function CustomerDetails({ customer }) {
  console.log("CustomerDetails rendered");

  return <h2>{customer.name}</h2>;
});

function BankingDashboard() {
  const [balance, setBalance] = useState(50000);

  const customer = useMemo(() => ({
    id: 101,
    name: "Sudhir"
  }), []);

  return (
    <div>
      <h1>Balance: {balance}</h1>

      <button onClick={() => setBalance(balance + 1000)}>
        Add money
      </button>

      <CustomerDetails customer={customer} />
    </div>
  );
}
```

Now the customer reference remains stable across ordinary parent renders, allowing React.memo to skip the child render when its other props are unchanged.

In production, measure actual performance before introducing memoization. Modern React Compiler can also automatically optimize some component, value, and function re-render patterns when enabled.

## **14. Common mistakes and interview traps**

| Mistake                                         | Why it is wrong                        | Better approach               |
| ----------------------------------------------- | -------------------------------------- | ----------------------------- |
| `const copy = obj`                              | Copies reference only                  | Spread or appropriate clone   |
| Assuming spread is deep clone                   | Nested objects are shared              | Copy changed nested paths     |
| Mutating React state                            | Breaks immutable update assumptions    | Create new references         |
| Creating object props inline                    | New reference each render              | Consider useMemo              |
| Creating callbacks inline for memoized children | New function reference                 | Consider useCallback          |
| Using empty dependency arrays blindly           | Can cause stale closures               | Include required dependencies |
| Using useMemo everywhere                        | Adds complexity and overhead           | Measure first                 |
| Assuming React.memo prevents every render       | State/context changes can still render | Understand render triggers    |

## **15. Quick interview coding questions**

**Senior React interview quiz**

6/6 answered

**Q1. What is the output?**

let a = { value: 10 };\
let b = a;\
b.value = 20;\
console.log(a.value);

10

20

undefined

Error

**Correct answer: 20**

Both variables refer to the same object.

**Q2. What is the output?**

const a = { name: 'React' };\
const b = { name: 'React' };\
console.log(a === b);

true

false

undefined

Error

**Correct**

They are separate objects with separate identities.

**Q3. Why does React.memo fail to skip this child render?**

\<Child user={{ name: 'Sudhir' }} />

React.memo does not support objects

A new object is created on each render

Objects cannot be props

React.memo compares nested properties deeply

**Correct**

The object reference changes each time the parent renders.

**Q4. What does useCallback memoize?**

const fn = useCallback(() => doSomething(), []);

Function result

Component output

Function reference

State value

**Correct answer: Function reference**

useCallback caches a function reference while its dependencies remain unchanged.

**Q5. What comparison does useMemo use for dependencies?**

useMemo(() => calculate(), [user]);

Deep equality

JSON equality

Object.is

Always strict deep comparison

**Correct**

React compares dependency entries using Object.is.

**Q6. What is the best approach to update a nested React state object?**

setState(prev => ({ ...prev, user: { ...prev.user, name: 'Rahul' } }));

Mutate prev.user.name

Copy the changed path

JSON clone the state every time

Assign prev to a new variable

**Correct**

Copying the changed path provides immutable updates and structural sharing.

