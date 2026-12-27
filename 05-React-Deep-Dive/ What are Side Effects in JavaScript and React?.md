## **What are Side Effects in JavaScript and React?**

**Side effects are operations performed by a function that interact with something outside its own scope or produce changes beyond returning a value.**

In simple terms, when a function does something beyond calculating and returning a result, it may be performing a side effect.

### **1. JavaScript examples**

**Example 1: Without side effects (Pure function)**

```javascript
function add(a, b) {
  return a + b;
}

console.log(add(10, 20)); // 30
```

This function:

- Takes input.
- Returns output.
- Does not modify external data.
- Does not interact with external systems.

It is a pure function.

**Example 2: With side effects**

```javascript
let count = 0;

function increment() {
  count++;
}
```

Here, the function modifies an external variable. This is a side effect.

### **2. Common examples of side effects in React**

| Side effect      | Example                     |
| ---------------- | --------------------------- |
| API calls        | Fetching user details       |
| DOM manipulation | Changing document title     |
| Timers           | `setTimeout`, `setInterval` |
| Event listeners  | `addEventListener`          |
| Subscriptions    | WebSocket connections       |
| Browser storage  | `localStorage.setItem()`    |
| Logging          | `console.log()`             |

### **3. How do you handle side effects in React?**

React provides the `useEffect` hook to synchronize a component with external systems.

**Example: Fetching API data**

```javascript
import { useEffect, useState } from "react";

function UserProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchUser() {
      const response = await fetch("/api/user");
      const data = await response.json();

      setUser(data);
    }

    fetchUser();
  }, []);

  return <div>{user?.name}</div>;
}
```

Here:

- `useEffect` executes after the component commits.
- API fetching is a side effect.
- `setUser()` updates React state with the response.

### **4. Why do we need cleanup in useEffect?**

Some side effects create resources that must be cleaned up.

For example, an event listener:

```javascript
useEffect(() => {
  function handleResize() {
    console.log(window.innerWidth);
  }

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);
```

The cleanup function prevents unnecessary event listeners from remaining active after the component unmounts.

Other examples requiring cleanup:

- Timers.
- WebSocket connections.
- Event listeners.
- Subscriptions.
- Abortable API requests.

### **5. Real-world banking application scenario**

Suppose you are developing a banking dashboard.

When a user opens the dashboard:

1. Fetch account details from the API.
2. Subscribe to transaction updates.
3. Update the document title.
4. Set up a timer to refresh permitted data periodically.

These are side effects because they interact with external systems.

When the component unmounts, you should clean up subscriptions, timers and other resources.

## **Interview-ready answer**

Side effects are operations that interact with external systems or modify something outside a function's local scope.

In JavaScript, examples include API calls, modifying global variables, timers, DOM manipulation and browser storage operations.

In React, we generally use the useEffect hook to synchronize components with external systems, such as fetching API data, subscribing to events and managing timers.

We also use cleanup functions inside useEffect to remove event listeners, clear timers and cancel subscriptions when they are no longer required.

For example, in a banking dashboard, fetching account details from an API and subscribing to real-time transaction updates are common side effects.

## **Senior-level follow-up questions**

1. What is the difference between a side effect and a pure function?
2. Is `setState` a side effect?
3. Is `useEffect` executed before or after rendering?
4. What happens if you don't provide a dependency array to `useEffect`?
5. Can you perform API calls inside the React render function?
6. What is the difference between `useEffect` and `useLayoutEffect`?
7. Why does `useEffect` execute twice in React Strict Mode during development?

These are important React interview questions, especially for understanding **React rendering, Hooks, and component lifecycle**. Let's discuss each with practical examples.

## **1. What is the difference between a side effect and a pure function?**

A **pure function** always returns the same output for the same input and does not modify anything outside itself.

A **side effect** is an operation that interacts with external systems or changes something outside the function's local scope.

**Pure function:**

```javascript
function calculateTotal(price, quantity) {
  return price * quantity;
}

console.log(calculateTotal(100, 2)); // 200
```

**Function with side effect:**

```javascript
let total = 0;

function calculateTotal(price, quantity) {
  total = price * quantity;
}
```

Here, the function modifies an external variable.

| Pure function                   | Side effect                                  |
| ------------------------------- | -------------------------------------------- |
| Same input produces same output | May interact with external systems           |
| Does not modify external state  | May modify external state                    |
| Easy to test                    | May require mocking external dependencies    |
| Example: calculations           | Example: API calls, timers, DOM manipulation |

**Interview point:** React encourages pure rendering because predictable rendering makes components easier to debug and optimize.

## **2. Is&#x20;**`setState`**&#x20;a side effect?**

This requires a little distinction.

In React, calling a state setter such as `setCount()` schedules a state update. It is not an external side effect like an API call or DOM manipulation.

However, it causes React to schedule another render.

Example:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  return (
    <button onClick={increment}>
      {count}
    </button>
  );
}
```

Here:

- `setCount()` schedules a state update.
- React processes the update.
- React renders the component again.

**Important:** Calling a state setter inside an event handler is normal. Calling it unconditionally during rendering can cause an infinite render loop.

## **3. Is&#x20;**`useEffect`**&#x20;executed before or after rendering?**

`useEffect` executes after React commits the rendered changes to the DOM.

Example:

```javascript
function Dashboard() {
  useEffect(() => {
    console.log("Effect executed");
  }, []);

  console.log("Component rendering");

  return <h1>Dashboard</h1>;
}
```

Typical execution:

```plaintext
Component rendering
Effect executed
```

The sequence is:

1. React executes the component function.
2. React calculates the UI.
3. React commits changes to the DOM.
4. React runs the Effect.

**Senior-level point:** `useEffect` generally allows the browser to paint before running the Effect, but React may run Effects earlier in certain interaction-related cases. Don't treat paint timing as an absolute guarantee.

## **4. What happens if you don't provide a dependency array to&#x20;**`useEffect`**?**

If you omit the dependency array, the Effect runs after every committed render.

Example:

```javascript
useEffect(() => {
  console.log("Effect executed");
});
```

| Syntax                         | When it executes                                                      |
| ------------------------------ | --------------------------------------------------------------------- |
| `useEffect(() => {})`          | After every commit                                                    |
| `useEffect(() => {}, [])`      | After initial mount, with an additional development Strict Mode cycle |
| `useEffect(() => {}, [count])` | After mount and when `count` changes                                  |

**Real-world example:**

```javascript
useEffect(() => {
  fetchUser();
}, []);
```

This requests user data when the component mounts.

If you omit `[]`, it runs after every render. If the Effect also updates state, it can create an infinite loop.

## **5. Can you perform API calls inside the React render function?**

Technically, JavaScript allows you to write a `fetch()` call inside a component function, but you should not do it.

Example of incorrect implementation:

```javascript
function Users() {
  const [users, setUsers] = useState([]);

  fetch("/api/users")
    .then(res => res.json())
    .then(data => setUsers(data));

  return <div>Users</div>;
}
```

**Why is this incorrect?**

1. Every render triggers another API request.
2. API response updates state.
3. State update triggers another render.
4. Another API request starts.
5. This can create an infinite request/render loop.

**Correct implementation:**

```javascript
function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await fetch("/api/users", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
        }
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, []);

  return <div>{users.length} users</div>;
}
```

For larger applications, I would also consider TanStack Query or RTK Query for API fetching, caching and request lifecycle management.

## **6. What is the difference between&#x20;**`useEffect`**&#x20;and&#x20;**`useLayoutEffect`**?**

Both Hooks run after React has committed DOM changes, but their timing is different.

| `useEffect`                              | `useLayoutEffect`                   |
| ---------------------------------------- | ----------------------------------- |
| Generally runs after browser paint       | Runs before browser paint           |
| Does not block painting in normal cases  | Blocks painting until it finishes   |
| Suitable for API calls and subscriptions | Suitable for DOM measurements       |
| Preferred for most Effects               | Use only when layout timing matters |

**Example:&#x20;**`useEffect`

```javascript
useEffect(() => {
  document.title = "Dashboard";
}, []);
```

**Example:&#x20;**`useLayoutEffect`

Suppose you need to measure a tooltip's height and position it correctly before the browser displays it.

```javascript
import { useLayoutEffect, useRef, useState } from "react";

function Tooltip() {
  const tooltipRef = useRef(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const measuredHeight =
      tooltipRef.current.getBoundingClientRect().height;

    setHeight(measuredHeight);
  }, []);

  return (
    <div ref={tooltipRef}>
      Tooltip height: {height}px
    </div>
  );
}
```

Here, React measures the DOM before the browser paints, helping avoid visible layout flickering.

**Interview tip:** Don't use `useLayoutEffect` for every API call or normal side effect. It can block browser painting and affect performance.

## **7. Why does&#x20;**`useEffect`**&#x20;execute twice in React Strict Mode during development?**

In React 18+ Strict Mode, React performs an additional development-only Effect setup and cleanup cycle to help identify unsafe side effects.

Example:

```javascript
useEffect(() => {
  console.log("Effect started");

  return () => {
    console.log("Effect cleanup");
  };
}, []);
```

In development Strict Mode, the sequence is:

```plaintext
Effect started
Effect cleanup
Effect started
```

Why does React do this?

- To identify missing cleanup logic.
- To detect unsafe side effects.
- To verify that Effects can correctly start and stop.
- To help prepare components for reusable state and lifecycle behavior.

**Important distinctions:**

| Environment                     | Behavior                      |
| ------------------------------- | ----------------------------- |
| Development with Strict Mode    | Extra setup and cleanup cycle |
| Development without Strict Mode | Normal Effect lifecycle       |
| Production                      | No extra Strict Mode cycle    |

### **Real-world example**

Suppose you subscribe to transaction updates through a WebSocket.

Incorrect:

```javascript
useEffect(() => {
  socket.connect();
}, []);
```

This doesn't clean up the connection.

Better:

```javascript
useEffect(() => {
  socket.connect();

  return () => {
    socket.disconnect();
  };
}, []);
```

Now React can run the extra development setup/cleanup cycle without leaving duplicate connections behind.

**Senior-level point:** Don't try to fix Strict Mode's extra Effect cycle using a `useRef` flag to force the Effect to execute only once. Fix the setup and cleanup logic instead.

## **Quick interview revision**

| Question                      | Key answer                                                     |
| ----------------------------- | -------------------------------------------------------------- |
| Pure function vs side effect  | Predictable calculation vs external interaction                |
| Is setState a side effect?    | It schedules a React state update; not an external side effect |
| When does useEffect execute?  | After DOM commit                                               |
| No dependency array?          | Runs after every commit                                        |
| API call during render?       | Avoid it; use an Effect or data-fetching solution              |
| useEffect vs useLayoutEffect? | Generally after paint vs before paint                          |
| Strict Mode executes twice?   | Development-only extra setup/cleanup cycle                     |

## **Test your understanding**

**Scenario:** You have a banking dashboard. Every time the component renders, the API is called again, and the component keeps re-rendering.

What is the most likely issue?

A. React.memo is missing.

B. API call is inside the render function or an Effect with incorrect dependencies.

C. useRef is missing.

D. CSS is causing unnecessary renders.

Check answer
