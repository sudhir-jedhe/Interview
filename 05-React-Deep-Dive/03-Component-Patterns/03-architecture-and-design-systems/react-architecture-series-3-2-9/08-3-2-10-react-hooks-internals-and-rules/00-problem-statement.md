# **3.2.10. React Hooks Internals and Rules**

**Topics:** How Hooks Work Internally, Hook Linked Lists, State Update Queues, Closures, Dependency Arrays, Stale State, Custom Hooks, and Why Hooks Must Be Called in the Same Order.

React Hooks are one of the most important concepts for senior React developer interviews.

A typical interview question is:

> How does React know which state belongs to which useState call when a function component executes again?

The answer involves **Hook ordering, Fiber architecture, linked lists, and React's internal state management**.

Let's understand these concepts step by step.

## **1. What are React Hooks?**

Hooks are functions that allow function components to use React features such as:

- State management — `useState`, `useReducer`
- Side effects — `useEffect`, `useLayoutEffect`
- References — `useRef`
- Performance optimization — `useMemo`, `useCallback`
- Context — `useContext`
- External subscriptions — `useSyncExternalStore`

Before Hooks, developers primarily used class components for local state and lifecycle methods.

Example:

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

Here:

- `useState(0)` creates state for the component.
- `count` represents the current state value for this render.
- `setCount` requests a state update.
- React schedules a new render when the state changes.

**Important:** Hooks are not simply utility functions. React integrates them with the currently rendering component's Fiber.

## **2. How does React identify each Hook?**

This is the most important internal concept.

Consider:

```jsx
function UserProfile() {
  const [name, setName] = useState("Sudhir");
  const [age, setAge] = useState(30);
  const [city, setCity] = useState("Pune");

  return (
    <div>
      <h2>{name}</h2>
      <p>{age}</p>
      <p>{city}</p>
    </div>
  );
}
```

You might wonder:

How does React know that the first `useState` belongs to `name`, the second belongs to `age`, and the third belongs to `city`?

React relies on the order in which Hooks are called.

Conceptually, React maintains a linked list of Hook records associated with the component's Fiber.

**Simplified Hook linked list**

**UserProfile Fiber**

memoizedState → first Hook

**Hook 1**

useState

**Sudhir**

next → Hook 2

**Hook 2**

useState

**30**

next → Hook 3

**Hook 3**

useState

**Pune**

next → null

Illustrative representation of the Hook list. Actual internal Hook records contain additional fields.

### **Simplified internal Hook record**

A simplified representation of a Hook record looks like:

```js
const hook = {
  memoizedState: null,
  baseState: null,
  baseQueue: null,
  queue: null,
  next: null
};
```

What do these properties mean?

| Property        | Purpose                                            |
| --------------- | -------------------------------------------------- |
| `memoizedState` | State or memoized value for the Hook               |
| `baseState`     | Base state used when processing queued updates     |
| `baseQueue`     | Updates that need to be retained and rebased       |
| `queue`         | Update queue, particularly for state/reducer Hooks |
| `next`          | Reference to the next Hook record                  |

This is a simplified description of React's implementation, not a public API. Internal details can change between React versions.

### **How Hook ordering works**

On the initial render:

```text
First useState  → Hook 1
Second useState → Hook 2
Third useState  → Hook 3
```

On the next render, React expects the same Hook sequence:

```text
First useState  → Hook 1
Second useState → Hook 2
Third useState  → Hook 3
```

React associates each Hook call with the corresponding Hook record based on this ordering.

**Interview answer:**

React maintains Hook information on the component's Fiber. During rendering, React processes Hooks in call order, allowing it to associate each Hook invocation with its corresponding state or memoized value.

## **3. Why must Hooks be called in the same order?**

React depends on Hook call order to associate each Hook call with the correct Hook record.

Consider this incorrect example:

```jsx
function UserProfile({ isAdmin }) {
  const [name, setName] = useState("Sudhir");

  if (isAdmin) {
    const [role, setRole] = useState("Admin");
  }

  const [age, setAge] = useState(30);

  return <h2>{name}</h2>;
}
```

Suppose the first render has:

```text
isAdmin = true;
```

Hook order:

```text
Hook 1 → name
Hook 2 → role
Hook 3 → age
```

Now suppose the next render has:

```text
isAdmin = false;
```

Hook order:

```text
Hook 1 → name
Hook 2 → age
```

React now encounters a different Hook sequence.

The second Hook invocation is associated with a position previously used for `role`, not `age`.

This violates the Rules of Hooks and can cause React to throw a Hook ordering error.

### **Correct approach**

Call Hooks unconditionally at the top level.

```jsx
function UserProfile({ isAdmin }) {
  const [name, setName] = useState("Sudhir");
  const [role, setRole] = useState("User");
  const [age, setAge] = useState(30);

  return (
    <div>
      <h2>{name}</h2>

      {isAdmin && <p>{role}</p>}

      <p>{age}</p>
    </div>
  );
}
```

Now Hook order remains consistent.

### **Rules of Hooks**

**Rule 1: Only call Hooks at the top level.**

Do not call Hooks inside:

- Conditions
- Loops
- Nested functions
- `try/catch/finally` blocks
- Event handlers
- Regular JavaScript utility functions

**Rule 2: Only call Hooks from React function components or custom Hooks.**

Valid:

```jsx
function UserProfile() {
  const [name, setName] = useState("Sudhir");

  return <h2>{name}</h2>;
}
```

Valid custom Hook:

```js
function useUserName() {
  const [name, setName] = useState("Sudhir");

  return name;
}
```

Invalid:

```js
function getUserName() {
  const [name, setName] = useState("Sudhir");

  return name;
}
```

A normal utility function cannot independently use React Hooks.

**Important exception to understand:** Hooks are not allowed inside callbacks passed to `useMemo`, `useEffect`, or event handlers. Custom Hooks can call other Hooks at their own top level.

## **4. How does useState work internally?**

Let's understand what happens when you call:

```text
const [count, setCount] = useState(0);
```

Conceptually, React:

1. Identifies the currently rendering component.
2. Finds or creates the corresponding Hook record.
3. Initializes its state on mount.
4. Creates or accesses its update queue.
5. Returns the current state and a dispatch function.

When you execute:

```text
setCount(10);
```

React does not simply replace a variable in the existing function execution.

Instead, it schedules a state update through React's update queue.

On a subsequent render, React processes the queued updates and calculates the next state.

### **Simplified state Hook representation**

```js
const hook = {
  memoizedState: 0,

  queue: {
    pending: null,
    dispatch: setCount
  },

  next: null
};
```

This is illustrative pseudocode, not the exact current implementation.

### **State update flow**

**setCount(10)**

**Create / enqueue state update**

**Schedule React update**

**Process update queue during rendering**

**Calculate new state and commit UI**

## **5. Understanding React's state update queue**

Consider:

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  return (
    <>
      <h2>{count}</h2>
      <button onClick={increment}>Increment</button>
    </>
  );
}
```

What is the final count after clicking the button?

**Answer: 1**

Why?

Each `count` refers to the value captured by the current render.

If the current count is zero, all three calls request the value one.

```text
setCount(1);
setCount(1);
setCount(1);
```

React processes the queued updates, resulting in one.

### **Functional state updates**

Now consider:

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((previous) => previous + 1);
    setCount((previous) => previous + 1);
    setCount((previous) => previous + 1);
  };

  return (
    <>
      <h2>{count}</h2>
      <button onClick={increment}>Increment</button>
    </>
  );
}
```

Now the final count is three.

Conceptually, React processes the updater functions in sequence:

```text
Initial state = 0

Update 1: 0 + 1 = 1
Update 2: 1 + 1 = 2
Update 3: 2 + 1 = 3

Final state = 3
```

### **Direct updates vs functional updates**

| Direct update                                    | Functional update                                |
| ------------------------------------------------ | ------------------------------------------------ |
| `setCount(count + 1)`                            | `setCount(prev => prev + 1)`                     |
| Uses value captured by current render            | Receives pending state                           |
| Can overwrite updates based on the same snapshot | Processes updates sequentially                   |
| Useful when calculating from current snapshot    | Useful when next state depends on previous state |

### **What is an update queue internally?**

A state update can contain information such as:

- An action or updater function.
- A scheduling lane.
- A link to another update.

React can maintain pending updates and process them according to scheduling priorities.

React's actual update queue implementation is more sophisticated than a simple JavaScript array.

**Senior interview point:** React's state queue supports priority-aware processing. Updates that cannot be processed at the current priority can be retained and rebased during later renders.

## **6. What are closures in React?**

Closures are a fundamental JavaScript concept that explains many React state issues.

A closure is created when a function retains access to variables from its lexical scope.

Consider:

```js
function createCounter() {
  let count = 0;

  return function increment() {
    count++;
    console.log(count);
  };
}

const counter = createCounter();

counter(); // 1
counter(); // 2
counter(); // 3
```

The `increment` function retains access to the `count` variable from its outer function.

React function components also use closures.

### **React state and closures**

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setTimeout(() => {
      console.log(count);
    }, 3000);
  };

  return (
    <>
      <h2>{count}</h2>

      <button onClick={handleClick}>
        Log Count
      </button>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </>
  );
}
```

Scenario:

1. Initial count is zero.
2. Click Log Count.
3. Click Increment three times.
4. The timeout executes.

What will the console print?

**Answer: 0**

Why?

The timeout callback closes over the `count` value from the render in which `handleClick` was created.

Even though the component renders again with updated state, the already-created callback retains its original closure.

This is called a **stale closure**.

## **7. What is a stale closure?**

A stale closure occurs when a callback uses values captured from an earlier render even though newer values are available in subsequent renders.

### **Example: Stale state with setInterval**

```jsx
function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(count + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <h2>{count}</h2>;
}
```

This code has a bug.

Why?

The effect runs initially and captures `count = 0`.

Every interval callback requests:

```text
setCount(0 + 1);
```

Therefore, the count reaches one and remains there.

