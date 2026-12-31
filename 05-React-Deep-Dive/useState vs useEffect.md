## **1. Explain the use of&#x20;**`useState`**&#x20;hook in React**

`useState` is a React Hook that allows functional components to **store and manage state**.

When state changes, React schedules a re-render so the UI can display the updated value.

### **Syntax**

```javascript
const [state, setState] = useState(initialValue);
```

- `state`: Current state value.
- `setState`: Function used to update the state.
- `initialValue`: Initial state value.

### **Example: Counter**

```javascript
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={increment}>Increment</button>
    </div>
  );
}

export default Counter;
```

### **Functional state updates**

When the next state depends on the previous state, use the functional updater.

```javascript
setCount((prev) => prev + 1);
```

For example:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  const incrementThreeTimes = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  return (
    <>
      <h2>{count}</h2>
      <button onClick={incrementThreeTimes}>Increment by 3</button>
    </>
  );
}
```

**Why use functional updates?**

React may batch multiple state updates. Using the previous state ensures each update receives the latest queued state.

### **Important points**

1. State updates trigger a re-render when the value changes.
2. Never directly mutate state.
3. State updates may be batched.
4. The initial state is used during the component's initial render.
5. Use functional updates when the next value depends on the previous value.
6. Hooks must be called at the top level of React components or custom Hooks.

## **2. What is the useEffect hook, and why is it used?**

`useEffect` is a React Hook used to **synchronize a component with external systems**.

Common use cases:

- Fetching API data.
- Setting up event listeners.
- Managing subscriptions.
- Setting timers and intervals.
- Working with browser APIs.
- Synchronizing with third-party libraries.

### **Syntax**

```javascript
useEffect(() => {
  // Side-effect logic

  return () => {
    // Cleanup logic
  };
}, [dependencies]);
```

### **Example 1: useEffect without dependencies**

```javascript
useEffect(() => {
  console.log("Effect executed");
});
```

Runs after every committed render.

### **Example 2: Empty dependency array**

```javascript
useEffect(() => {
  console.log("Component mounted");
}, []);
```

Runs after the initial mount in production.

In React StrictMode, development may run an additional setup-and-cleanup cycle to help identify effect bugs.

### **Example 3: With dependencies**

```javascript
import { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <button onClick={() => setCount((prev) => prev + 1)}>Count: {count}</button>
  );
}
```

The effect runs after the initial render and whenever `count` changes.

### **Example 4: API call using useEffect**

```javascript
import { useState, useEffect } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    return () => {
      controller.abort();
    };
  }, []);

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

**Why use cleanup?**

- Prevents unnecessary ongoing requests.
- Removes subscriptions and event listeners.
- Clears timers.
- Helps prevent outdated asynchronous work from affecting the component.

### **Example 5: Event listener with cleanup**

```javascript
useEffect(() => {
  const handleResize = () => {
    console.log(window.innerWidth);
  };

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);
```

## **3. Difference between useState and useEffect**

| Feature            | useState                | useEffect                         |
| ------------------ | ----------------------- | --------------------------------- |
| Purpose            | Manage component state  | Synchronize with external systems |
| Triggers re-render | Yes, when state changes | Not directly                      |
| Cleanup            | Not required            | Supported                         |
| API calls          | Stores API results      | Can initiate API requests         |
| Dependency array   | No                      | Yes                               |
| Common use         | Form values, counters   | Fetching, subscriptions, timers   |

## **4. Common senior-level interview questions**

1. What happens if you update state inside `useEffect`?
2. What happens if you forget the dependency array?
3. What is the difference between `useEffect` and `useLayoutEffect`?
4. Why does `useEffect` run twice in React StrictMode during development?
5. Can we use an async function directly inside `useEffect`?
6. What happens if an API response arrives after a component unmounts?
7. How do you prevent race conditions when fetching API data?
8. What is a stale closure in `useEffect`?
9. Can multiple `useEffect` hooks exist in one component?
10. When should you avoid using `useEffect`?

**Senior developer takeaway:**

- Use `useState` to manage data that affects rendering.
- Use `useEffect` to synchronize with external systems.
- Avoid using effects for values that can be calculated directly during rendering.
- Always consider cleanup, dependencies, stale closures, and asynchronous race conditions.

# **React&#x20;**`useEffect`**&#x20;– 10 Senior-Level Interview Questions**

## **1. What happens if you update state inside&#x20;**`useEffect`**?**

Updating state inside `useEffect` schedules another render.

If the effect has no dependency array and updates state on every execution, it can create an **infinite render loop**.

### **Example: Infinite loop**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
  });

  return <h2>{count}</h2>;
}
```

**Execution:**

1. Component renders with `count = 0`.
2. Effect runs after the commit.
3. `setCount(1)` schedules another render.
4. Component renders with `count = 1`.
5. Effect runs again.
6. This continues indefinitely.

### **Correct approach**

```javascript
useEffect(() => {
  setCount(1);
}, []);
```

This updates state after the initial mount.

**Interview takeaway:** State updates inside effects are valid, but ensure the effect doesn't continuously trigger itself through its dependencies.

## **2. What happens if you forget the dependency array?**

When you omit the dependency array, the effect runs after every committed render.

```javascript
useEffect(() => {
  console.log("Effect executed");
});
```

There are three common cases:

| Dependency array | Behavior                                                   |
| ---------------- | ---------------------------------------------------------- |
| No array         | After every committed render                               |
| `[]`             | After initial mount; extra development cycle in StrictMode |
| `[count]`        | After mount and when `count` changes                       |

Example:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]);

  return <button onClick={() => setCount((c) => c + 1)}>Increment</button>;
}
```

**Interview takeaway:** Missing dependencies can cause unnecessary effect executions, stale values, or infinite loops.

## **3. What is the difference between&#x20;**`useEffect`**&#x20;and&#x20;**`useLayoutEffect`**?**

Both Hooks run after React commits changes to the DOM, but their timing differs.

- `useEffect`: Generally allows the browser to paint before running the effect.
- `useLayoutEffect`: Runs synchronously after DOM mutations but before the browser paints.

### **Example: useEffect**

```javascript
useEffect(() => {
  console.log("Effect executed");
}, []);
```

Useful for:

- API requests.
- Subscriptions.
- Event listeners.
- Timers.

### **Example: useLayoutEffect**

```javascript
import { useLayoutEffect, useRef } from "react";

function Tooltip() {
  const tooltipRef = useRef(null);

  useLayoutEffect(() => {
    const height = tooltipRef.current.getBoundingClientRect().height;

    console.log("Tooltip height:", height);
  }, []);

  return <div ref={tooltipRef}>Tooltip content</div>;
}
```

Useful when you need to measure or adjust layout before the browser paints.

### **Comparison**

| Feature         | useEffect             | useLayoutEffect |
| --------------- | --------------------- | --------------- |
| Timing          | Generally after paint | Before paint    |
| Blocking paint  | Generally no          | Yes             |
| DOM measurement | Possible              | Ideal           |
| API requests    | Suitable              | Usually avoid   |
| Performance     | Usually preferred     | Use carefully   |

**Interview takeaway:** Prefer `useEffect`. Use `useLayoutEffect` only when an operation must happen before the browser paints to avoid visual flicker.

## **4. Why does&#x20;**`useEffect`**&#x20;run twice in React StrictMode during development?**

React StrictMode intentionally performs an additional setup-and-cleanup cycle for effects during development.

For example:

```javascript
useEffect(() => {
  console.log("Effect setup");

  return () => {
    console.log("Effect cleanup");
  };
}, []);
```

You may see:

```plaintext
Effect setup
Effect cleanup
Effect setup
```

This helps identify:

- Missing cleanup functions.
- Duplicate subscriptions.
- Event listeners that aren't removed.
- Effects that aren't safe to restart.
- Side effects that incorrectly assume they execute only once.

**Important:**

- This behavior is a development-only StrictMode check.
- It does not mean production effects always execute twice.
- Don't remove StrictMode just to hide the behavior.
- Make effects safe to set up, clean up, and set up again.

### **Example: Correct event listener cleanup**

```javascript
useEffect(() => {
  const handleResize = () => {
    console.log(window.innerWidth);
  };

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);
```

## **5. Can we use an async function directly inside&#x20;**`useEffect`**?**

No. An effect callback should return either:

- Nothing (`undefined`).
- A cleanup function.

An `async` function always returns a Promise, which is not a valid effect cleanup function.

### **Incorrect approach**

```javascript
useEffect(async () => {
  const response = await fetch("/api/users");
  const data = await response.json();

  setUsers(data);
}, []);
```

### **Correct approach**

Define an async function inside the effect and call it.

```javascript
useEffect(() => {
  async function fetchUsers() {
    const response = await fetch("/api/users");
    const data = await response.json();

    setUsers(data);
  }

  fetchUsers();
}, []);
```

For production code, also handle errors and cancellation:

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function fetchUsers() {
    try {
      const response = await fetch("/api/users", {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }

  fetchUsers();

  return () => controller.abort();
}, []);
```

## **6. What happens if an API response arrives after a component unmounts?**

Consider this situation:

1. Component mounts.
2. API request starts.
3. Component unmounts.
4. API request completes.

React 18 and later generally ignore state updates from an unmounted component. However, the request may still consume network resources, and its result is no longer useful.

### **Solution: AbortController**

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function fetchData() {
    try {
      const response = await fetch("/api/users", {
        signal: controller.signal,
      });

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }

  fetchData();

  return () => {
    controller.abort();
  };
}, []);
```

**Why AbortController?**

- Cancels an in-flight fetch.
- Prevents unnecessary network work.
- Helps avoid processing obsolete responses.

Note: Aborting a client request does not guarantee that the server has stopped processing it.

## **7. How do you prevent race conditions when fetching API data?**

A race condition occurs when multiple API requests are running simultaneously and an older request finishes after a newer request.

### **Example scenario**

Suppose a search box makes these requests:

```plaintext
Request 1: "react"
Request 2: "redux"
```

Expected response order:

```plaintext
react → redux
```

But actual response order might be:

```plaintext
redux → react
```

If the older `react` response updates state last, the UI displays outdated results.

### **Solution 1: AbortController**

```javascript
function Search({ query }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    async function search() {
      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();
        setResults(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    search();

    return () => controller.abort();
  }, [query]);

  return (
    <ul>
      {results.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}
```

When `query` changes, the previous effect cleanup aborts its request.

### **Solution 2: Ignore outdated responses**

```javascript
useEffect(() => {
  let ignore = false;

  async function fetchData() {
    try {
      const response = await fetch(`/api/users/${userId}`);
      const data = await response.json();

      if (!ignore) {
        setUser(data);
      }
    } catch (error) {
      if (!ignore) {
        setError(error.message);
      }
    }
  }

  fetchData();

  return () => {
    ignore = true;
  };
}, [userId]);
```

### **Which approach should you use?**

| Approach        | Benefit                                               |
| --------------- | ----------------------------------------------------- |
| AbortController | Cancels supported in-flight requests                  |
| Ignore flag     | Prevents outdated results from updating state         |
| Request ID      | Ensures only the latest request updates state         |
| TanStack Query  | Provides caching, request lifecycle and deduplication |

**Senior takeaway:** For real-world API fetching, consider TanStack Query or another data-fetching library instead of manually implementing caching, retries, deduplication, and request lifecycle management.

## **8. What is a stale closure in&#x20;**`useEffect`**?**

A stale closure occurs when an effect or callback uses values captured from an older render instead of the latest values.

### **Example**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log(count);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <button onClick={() => setCount((c) => c + 1)}>Increment</button>;
}
```

**Problem:**

The effect runs only once and captures the initial value of `count`, which is `0`.

Even after clicking Increment, the interval continues logging `0`.

### **Solution 1: Add dependency**

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    console.log(count);
  }, 1000);

  return () => clearInterval(timer);
}, [count]);
```

The effect is recreated whenever `count` changes.

### **Solution 2: Use useRef**

```javascript
function Counter() {
  const [count, setCount] = useState(0);
  const countRef = useRef(count);

  useEffect(() => {
    countRef.current = count;
  }, [count]);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log(countRef.current);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <button onClick={() => setCount((c) => c + 1)}>Increment</button>;
}
```

The ref provides access to the latest committed value without recreating the interval.

**Interview takeaway:** Understand JavaScript closures and React render snapshots. Use dependencies, functional state updates, or refs depending on the requirement.

## **9. Can multiple&#x20;**`useEffect`**&#x20;hooks exist in one component?**

Yes. A component can have multiple `useEffect` hooks.

In fact, separating unrelated side effects often makes code easier to maintain.

### **Example**

```javascript
function Dashboard() {
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState([]);

  // Effect 1: Update document title
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  // Effect 2: Fetch users
  useEffect(() => {
    async function fetchUsers() {
      const response = await fetch("/api/users");
      const data = await response.json();

      setUsers(data);
    }

    fetchUsers();
  }, []);

  // Effect 3: Window resize listener
  useEffect(() => {
    const handleResize = () => {
      console.log(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <div>Users: {users.length}</div>;
}
```

### **Execution order**

For effects declared in the same component:

1. React commits the DOM updates.
2. Effects are processed in declaration order.
3. On subsequent renders, cleanup for changed effects runs before their next setup.
4. On unmount, cleanup functions run.

For passive effects, exact timing relative to browser paint can vary depending on how the update was scheduled.

**Should we combine effects?**

- Combine effects when they represent one synchronization process.
- Separate effects when they manage unrelated responsibilities.

## **10. When should you avoid using&#x20;**`useEffect`**?**

Avoid `useEffect` when you can solve the problem directly through rendering, event handlers, or other React features.

### **Case 1: Derived state**

Avoid

```javascript
const [firstName, setFirstName] = useState("John");
const [lastName, setLastName] = useState("Smith");

const [fullName, setFullName] = useState("");

useEffect(() => {
  setFullName(`${firstName} ${lastName}`);
}, [firstName, lastName]);
```

This creates an unnecessary extra render.

Better

```javascript
const fullName = `${firstName} ${lastName}`;
```

### **Case 2: Handling user events**

Avoid

```javascript
const [submitted, setSubmitted] = useState(false);

useEffect(() => {
  if (submitted) {
    saveUser();
  }
}, [submitted]);
```

Better

```javascript
function handleSubmit() {
  saveUser();
}
```

The save operation belongs in the event handler because it is caused by a user action.

### **Case 3: Transforming data**

Avoid

```javascript
const [filteredUsers, setFilteredUsers] = useState([]);

useEffect(() => {
  setFilteredUsers(users.filter((user) => user.active));
}, [users]);
```

Better

```javascript
const filteredUsers = users.filter((user) => user.active);
```

For expensive calculations, consider `useMemo`.

### **Case 4: Sharing server state**

Instead of manually managing API fetching, caching, retries, and synchronization through multiple effects, consider a data-fetching library such as TanStack Query.

## **Final interview revision**

| Question                      | Key answer                                         |
| ----------------------------- | -------------------------------------------------- |
| State update inside effect?   | Can cause another render or infinite loop          |
| Missing dependency array?     | Runs after every committed render                  |
| useEffect vs useLayoutEffect? | After paint generally vs before paint              |
| StrictMode twice?             | Development setup-cleanup-setup check              |
| Async directly in effect?     | No, use an inner async function                    |
| API after unmount?            | Abort obsolete requests                            |
| Race conditions?              | AbortController, ignore flag, request IDs          |
| Stale closure?                | Callback captures older render values              |
| Multiple effects?             | Yes, separate synchronization processes            |
| Avoid useEffect?              | Derived state, event handling, render calculations |

**Senior React interview tip:** Be prepared to implement a search component that handles all of these together: debouncing, API cancellation, stale responses, loading states, error handling, empty results, and cleanup. This is a common practical interview scenario.
