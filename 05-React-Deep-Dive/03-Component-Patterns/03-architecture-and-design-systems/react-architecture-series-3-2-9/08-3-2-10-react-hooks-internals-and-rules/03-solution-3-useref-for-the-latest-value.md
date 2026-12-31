### **Solution 3: useRef for the latest value**

A ref can retain mutable information without triggering rendering.

```jsx
function Timer() {
  const [count, setCount] = useState(0);
  const countRef = useRef(count);

  useEffect(() => {
    countRef.current = count;
  }, [count]);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log("Latest count:", countRef.current);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <h2>{count}</h2>
      <button onClick={() => setCount((c) => c + 1)}>
        Increment
      </button>
    </>
  );
}
```

Here the interval reads the latest value from the ref.

Use this approach when a callback needs the latest value but should not be recreated whenever that value changes.

## **8. Dependency arrays: useEffect, useMemo and useCallback**

Dependency arrays tell React which reactive values an effect or memoized calculation depends on.

### **A. useEffect**

```js
useEffect(() => {
  console.log("Effect executed");
}, [count]);
```

The effect synchronizes with `count`.

When a dependency changes according to `Object.is`, React runs the previous cleanup, if any, and then runs the new effect setup.

### **B. useMemo**

```js
const filteredTransactions = useMemo(() => {
  return transactions.filter((transaction) =>
    transaction.status === selectedStatus
  );
}, [transactions, selectedStatus]);
```

React can reuse the previous calculation result when dependencies remain equal.

### **C. useCallback**

```js
const handleDelete = useCallback((id) => {
  setTransactions((previous) =>
    previous.filter((item) => item.id !== id)
  );
}, []);
```

React can reuse the function reference while its dependencies remain equal.

### **Dependency array comparison**

| Dependency array    | Behavior                                                                                                             |
| ------------------- | -------------------------------------------------------------------------------------------------------------------- |
| No dependency array | Effect runs after every commit of the component                                                                      |
| `[]`                | Effect setup runs on mount, with cleanup on unmount; development StrictMode may perform an extra setup/cleanup cycle |
| `[count]`           | Effect re-synchronizes when `count` changes                                                                          |
| `[count, user]`     | Effect re-synchronizes when either dependency changes                                                                |

For `useMemo` and `useCallback`, the same dependency comparison principle applies, but they memoize values and functions rather than scheduling effects.

### **Important: Object identity**

Consider:

```jsx
function UserProfile() {
  const user = {
    name: "Sudhir"
  };

  useEffect(() => {
    console.log("User changed");
  }, [user]);

  return <h2>{user.name}</h2>;
}
```

Every render creates a new object.

Even if the contents are identical:

```text
{ name: "Sudhir" } !== { name: "Sudhir" }
```

The references are different.

Therefore, the effect runs again after every commit of this component.

A possible solution:

```jsx
function UserProfile() {
  const user = useMemo(() => ({
    name: "Sudhir"
  }), []);

  useEffect(() => {
    console.log("User changed");
  }, [user]);

  return <h2>{user.name}</h2>;
}
```

But do not add memoization automatically. If the object is only needed inside the effect, creating it inside the effect may be simpler.

```js
useEffect(() => {
  const user = {
    name: "Sudhir"
  };

  console.log(user.name);
}, []);
```

**Senior interview point:** Dependencies should represent the reactive values used by the effect or calculation. Do not omit dependencies just to prevent an effect from running.

## **9. Why useState updates are not immediately visible?**

Consider:

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);

    console.log(count);
  };

  return (
    <button onClick={handleClick}>
      {count}
    </button>
  );
}
```

The console prints zero on the first click.

Why?

`count` belongs to the current render's snapshot. Calling `setCount` requests a future render; it does not change the value in the currently executing function.

The next render receives the updated state.

### **Correct way to inspect the updated value**

```js
useEffect(() => {
  console.log("Updated count:", count);
}, [count]);
```

This effect observes the state value after a render commits.

### **Important distinction**

| Concept                | Meaning                            |
| ---------------------- | ---------------------------------- |
| State setter           | Requests an update                 |
| Current state variable | Snapshot from current render       |
| Next render            | Receives the calculated next state |
| useEffect              | Can observe the committed state    |

## **10. What is useRef internally?**

`useRef` stores a mutable object that persists across renders.

Example:

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  const renderCount = useRef(0);

  renderCount.current++;

  return (
    <div>
      <h2>Count: {count}</h2>
      <p>Render count: {renderCount.current}</p>

      <button onClick={() => setCount((c) => c + 1)}>
        Increment
      </button>
    </div>
  );
}
```

Conceptually, the ref object looks like:

```text
{
  current: 0
}
```

React preserves the ref object across renders.

### **useState vs useRef**

| useState                           | useRef                                          |
| ---------------------------------- | ----------------------------------------------- |
| Stores component state             | Stores mutable information                      |
| Updating requests a render         | Updating `.current` does not request a render   |
| State belongs to a render snapshot | Ref object persists across renders              |
| Used for UI data                   | Used for DOM references, timers, mutable values |

### **Real-world use case**

Store an interval ID:

```jsx
function Timer() {
  const timerRef = useRef(null);

  const startTimer = () => {
    if (timerRef.current !== null) return;

    timerRef.current = setInterval(() => {
      console.log("Timer running");
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </>
  );
}
```

This avoids storing a timer identifier in state when it does not need to be displayed.

## **11. What are Custom Hooks?**

A custom Hook is a JavaScript function whose name starts with `use` and that can call other Hooks.

Custom Hooks allow you to reuse stateful logic between components.

Example: API fetching.

```js
import { useEffect, useState } from "react";

function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("/api/users", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        setUsers(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, []);

  return {
    users,
    loading,
    error
  };
}
```

Use it in a component:

```js
function UserList() {
  const { users, loading, error } = useUsers();

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

Another component can reuse the same Hook:

```js
function UserDashboard() {
  const { users, loading, error } = useUsers();

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  return <h2>Total Users: {users.length}</h2>;
}
```

### **Important: Do Custom Hooks share state?**

No. Each component calling `useUsers()` gets its own Hook state.

For example:

```js
function ComponentA() {
  const users = useUsers();

  return <div>Component A</div>;
}

function ComponentB() {
  const users = useUsers();

  return <div>Component B</div>;
}
```

These are separate Hook instances.

They do not automatically share the same `users` state.

If you need shared server data, consider a shared data-fetching/cache solution such as TanStack Query, or a suitable shared store.

### **Custom Hooks vs utility functions**

| Custom Hook                           | Utility function                           |
| ------------------------------------- | ------------------------------------------ |
| Can call React Hooks                  | Cannot call React Hooks                    |
| Starts with `use` by convention       | Usually a normal descriptive name          |
| Reuses stateful React logic           | Reuses ordinary JavaScript logic           |
| Called from components or other Hooks | Can be called from regular JavaScript code |

## **12. What happens internally when a custom Hook is called?**

Consider:

```jsx
function useCounter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((previous) => previous + 1);
  };

  return { count, increment };
}

function App() {
  const { count, increment } = useCounter();

  return (
    <button onClick={increment}>
      {count}
    </button>
  );
}
```

The important point is that a custom Hook does not create an independent Fiber.

It calls its built-in Hooks as part of the calling component's render.

Conceptually, React sees:

```jsx
function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((previous) => previous + 1);
  };

  return <button onClick={increment}>{count}</button>;
}
```

The custom Hook is a way to organize and reuse logic.

Its internal Hooks are associated with the component that called it.

This is why the Rules of Hooks apply to custom Hooks too.

## **13. Common Hook mistakes in enterprise React applications**

### **Mistake 1: Calling Hooks conditionally**

Incorrect:

```jsx
function Dashboard({ isLoggedIn }) {
  if (isLoggedIn) {
    const [user, setUser] = useState(null);
  }

  return <div>Dashboard</div>;
}
```

Correct:

```jsx
function Dashboard({ isLoggedIn }) {
  const [user, setUser] = useState(null);

  if (!isLoggedIn) {
    return <p>Please log in</p>;
  }

  return <div>Dashboard</div>;
}
```

### **Mistake 2: Missing dependency**

Incorrect:

```js
useEffect(() => {
  fetchUser(userId);
}, []);
```

If `userId` changes, the effect will not synchronize with the new ID.

Correct:

```js
useEffect(() => {
  fetchUser(userId);
}, [userId]);
```

In production, also handle request cancellation or stale responses.

### **Mistake 3: Updating state during rendering**

Incorrect:

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  setCount(count + 1);

  return <h2>{count}</h2>;
}
```

This can cause an infinite render loop.

Update state in event handlers, effects, or other appropriate update logic.

### **Mistake 4: Mutating state directly**

Incorrect:

```text
const [user, setUser] = useState({
  name: "Sudhir",
  age: 30
});

user.name = "Rahul";

setUser(user);
```

This mutates the existing object and passes the same reference back to React.

Correct:

```js
setUser((previous) => ({
  ...previous,
  name: "Rahul"
}));
```

### **Mistake 5: Using useMemo for everything**

Incorrect mindset:

> Every object, function, and calculation must be memoized.

Memoization has a cost and adds complexity. Use it when it provides a meaningful benefit, such as avoiding an expensive calculation or preserving a reference needed by a memoized child.

## **14. React Hooks internals: Interview questions and answers**

| Interview question                                      | Senior-level answer                                                                                     |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| How does React identify Hooks?                          | Through their call order and Hook records associated with the component Fiber.                          |
| Where is Hook information stored?                       | In React's internal Fiber data structures, commonly linked through `memoizedState`.                     |
| Why can't Hooks be conditional?                         | Conditional calls change Hook order and break the association between calls and Hook records.           |
| What is a Hook linked list?                             | An internal sequence of Hook records connected through `next` references.                               |
| What is a state update queue?                           | A structure that stores state actions for processing during rendering.                                  |
| Why is useState asynchronous?                           | More precisely, the setter schedules an update; it does not mutate the current render's state snapshot. |
| What is a stale closure?                                | A callback retaining values from an earlier render.                                                     |
| How do you fix stale state?                             | Functional updates, correct dependencies, or refs depending on the use case.                            |
| Does a custom Hook share state?                         | No. Each calling component gets its own Hook state.                                                     |
| Does useRef trigger a render?                           | No, changing `.current` does not schedule a render.                                                     |
| What does a dependency array do?                        | Determines when an effect must re-synchronize or a memoized value/function must be recalculated.        |
| What is the difference between useMemo and useCallback? | `useMemo` caches a calculated value; `useCallback` caches a function reference.                         |
| Can a custom Hook return JSX?                           | Yes, technically. However, reusable Hooks generally return data and logic rather than JSX.              |

## **15. Senior-level practical scenario**

**Scenario: Banking transaction dashboard**

You are developing a transaction dashboard with:

- Search input.
- Transaction API.
- Filter dropdown.
- Pagination.
- Transaction table.
- Refresh button.

The user changes the search text quickly, and you notice:

1. API requests use outdated search values.
2. The transaction list occasionally displays outdated results.
3. The table renders unnecessarily.
4. The interval used for automatic refresh captures an old value.

How would you solve these issues?

### **Recommended approach**

**1. Handle API requests using dependencies and cancellation.**

```js
useEffect(() => {
  const controller = new AbortController();

  async function loadTransactions() {
    try {
      const response = await fetch(
        `/api/transactions?search=${encodeURIComponent(search)}`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("Unable to load transactions");
      }

      const result = await response.json();

      setTransactions(result);
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }

  loadTransactions();

  return () => controller.abort();
}, [search]);
```

**2. Prevent outdated responses from overwriting newer data.**

Abort the previous request when the search value changes. For APIs or asynchronous operations that cannot be cancelled, use a request identifier or ignore flag to ensure only the latest request updates state.

**3. Avoid unnecessary table rendering.**

```js
const TransactionTable = React.memo(function TransactionTable({
  transactions
}) {
  return (
    <table>
      <tbody>
        {transactions.map((transaction) => (
          <tr key={transaction.id}>
            <td>{transaction.description}</td>
            <td>{transaction.amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
});
```

Also ensure that the `transactions` prop retains its reference when its data has not changed.

**4. Fix stale interval state.**

```js
useEffect(() => {
  const timer = setInterval(() => {
    setRefreshCount((previous) => previous + 1);
  }, 30000);

  return () => clearInterval(timer);
}, []);
```

The functional updater avoids depending on a captured `refreshCount`.

**5. Improve search responsiveness.**

Use `useDeferredValue` or `useTransition` when expensive rendering needs lower priority. Use debouncing when you want to reduce the frequency of API requests. These solve different problems.

## **16. Quick revision: The complete mental model**

## **How React Hooks work**

1. **Component starts rendering**

   React identifies the Fiber currently being rendered.
2. **Hooks execute in order**

   React accesses the corresponding Hook records.
3. **State is read**

   `useState` returns the state snapshot for this render.
4. **Updates are scheduled**

   Setters enqueue updates and request rendering.
5. **React processes updates**

   React calculates the next state using the update queues.
6. **New render occurs**

   Components execute again and receive updated values.
7. **Commit phase**

   React applies the required UI changes and runs relevant commit-related work.

**Remember these five interview statements:**

1. Hooks are associated with the component's Fiber.
2. Hook ordering allows React to identify each Hook's state.
3. State setters schedule updates; they do not change the current render's snapshot.
4. Closures explain stale state in asynchronous callbacks.
5. Custom Hooks reuse logic, not automatically shared state.

## **17. Test your knowledge**

**React Hooks quiz**

8/8 answered

**1. How does React associate a useState call with its state?**

Variable name

Hook call order and Fiber Hook records

DOM element ID

Function name

**Answer: Hook call order and Fiber Hook records**

React associates Hook calls with Hook records based on their order during rendering.

**2. Where is a function component's Hook information stored internally?**

window object

React Fiber data structures

Local storage

DOM attributes

**Correct**

Hook information is associated with the component Fiber.

**3. Why are conditional Hook calls invalid?**

They make JavaScript slower

They can change Hook call order

They prevent JSX rendering

They disable batching

**Correct**

React relies on consistent Hook ordering between renders.

**4. What happens when three functional state updates increment count?**

Count increases by one

Count increases by two

Count increases by three

Count remains unchanged

**Answer: Count increases by three**

React processes functional updater functions sequentially.

**5. Why does a timeout sometimes log old state?**

React deletes state

The callback captures an earlier render's value

useState only works once

The browser caches the value

**Correct**

The callback closes over values from the render in which it was created.

**6. Does updating ref.current trigger a render?**

Always

Never automatically

Only in StrictMode

Only on production

**Correct**

Changing a ref's current property does not schedule a render.

**7. Do two components using the same custom Hook share state automatically?**

Yes

No

Only if useMemo is used

Only in StrictMode

**Correct**

Each component gets its own Hook state unless you explicitly introduce shared state.

**8. What does useCallback memoize?**

A calculated object

A function reference

An API response automatically

A DOM element

**Correct**

useCallback caches a function reference while its dependencies remain equal.

