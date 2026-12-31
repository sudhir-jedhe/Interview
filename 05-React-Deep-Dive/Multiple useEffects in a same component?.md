Yes. **You can use multiple&#x20;**`useEffect()`**&#x20;hooks inside the same React component.** In fact, it is recommended when you have different side effects with separate responsibilities.

## **1. Example: Multiple useEffects**

```javascript
import { useEffect, useState } from "react";

function UserDashboard() {
  const [user, setUser] = useState(null);
  const [count, setCount] = useState(0);

  // Effect 1: Fetch user
  useEffect(() => {
    fetch("/api/user")
      .then((res) => res.json())
      .then(setUser);
  }, []);

  // Effect 2: Update document title
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  // Effect 3: Log user changes
  useEffect(() => {
    console.log("User updated:", user);
  }, [user]);

  return <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>;
}
```

## **2. How do multiple useEffects execute?**

React executes effects in the order they are declared after the component commits.

For example:

```javascript
useEffect(() => {
  console.log("Effect 1");
}, []);

useEffect(() => {
  console.log("Effect 2");
}, []);

useEffect(() => {
  console.log("Effect 3");
}, []);
```

Output on initial mount:

```plaintext
Effect 1
Effect 2
Effect 3
```

When dependencies change, React runs the cleanup of the previous effect (if present), then runs the new effect setup.

## **3. Do multiple useEffects cause performance issues?**

Not necessarily.

React runs effects based on their dependencies.

```javascript
useEffect(() => {
  console.log("Runs when userId changes");
}, [userId]);

useEffect(() => {
  console.log("Runs when count changes");
}, [count]);
```

Changing `count` does not cause the first effect to rerun.

Note: The component itself still rerenders when state changes; React evaluates each effect's dependencies to decide whether its setup needs to run.

## **4. Can one useEffect depend on another?**

Yes, but be careful.

```javascript
const [user, setUser] = useState(null);
const [posts, setPosts] = useState([]);

useEffect(() => {
  fetchUser().then(setUser);
}, []);

useEffect(() => {
  if (!user) return;

  fetchPosts(user.id).then(setPosts);
}, [user]);
```

Here, the second effect runs when the user is available.

For production code, also handle loading, errors, cancellation, and stale responses.

## **5. Senior React interview questions**

1. What happens if multiple effects update the same state?
2. What is the execution order of multiple effects?
3. Does `useEffect` run before or after browser painting?
4. What is the difference between `useEffect` and `useLayoutEffect`?
5. What happens to multiple effects in React StrictMode?
6. Can one effect's cleanup execute before another effect's setup?
7. Should related effects be combined or separated?

**Interview tip:** Organize effects by independent synchronization responsibilities, not simply by grouping all API calls together. Multiple focused effects are generally easier to maintain, test, and debug.

# **React&#x20;**`useEffect`**&#x20;– 7 Senior-Level Interview Questions**

## **1. What happens if multiple effects update the same state?**

Multiple effects can update the same state. React schedules those updates and processes them according to React's state update rules.

### **Example**

```javascript
function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(10);
  }, []);

  useEffect(() => {
    setCount(20);
  }, []);

  return <h1>{count}</h1>;
}
```

**Result:** `20`

Why?

- Both effects run after the initial commit.
- First effect schedules `setCount(10)`.
- Second effect schedules `setCount(20)`.
- Both updates are processed, and the later replacement value wins.

### **Important: Functional updates**

```javascript
useEffect(() => {
  setCount((prev) => prev + 1);
}, []);

useEffect(() => {
  setCount((prev) => prev + 1);
}, []);
```

**Result:** `2`

Because functional updates calculate from the latest queued state.

**Interview point:** Multiple state updates can be batched, but replacement updates and functional updates have different behavior.

## **2. What is the execution order of multiple effects?**

Effects execute in declaration order within the same component.

```javascript
function App() {
  useEffect(() => {
    console.log("Effect 1");
    return () => console.log("Cleanup 1");
  }, []);

  useEffect(() => {
    console.log("Effect 2");
    return () => console.log("Cleanup 2");
  }, []);

  return <h1>Hello</h1>;
}
```

Initial mount:

```plaintext
Effect 1
Effect 2
```

On unmount:

```plaintext
Cleanup 1
Cleanup 2
```

On an update where both dependencies change:

```plaintext
Cleanup 1
Cleanup 2
Effect 1
Effect 2
```

The cleanup functions run before the corresponding new setups.

Note: This describes effects within one component. Don't rely on a particular execution order between separate components.

## **3. Does&#x20;**`useEffect`**&#x20;run before or after browser painting?**

Generally, `useEffect` runs after the browser paints.

However, there is an important exception: effects caused by certain interactions may run before the browser paints.

Example:

```javascript
useEffect(() => {
  console.log("Effect executed");
}, []);
```

Typical sequence:

```plaintext
1. React renders component
2. React commits DOM changes
3. Browser paints
4. useEffect executes
```

React may run an interaction-related effect before paint in some circumstances, so don't depend on this timing for visual synchronization.

**Interview tip:** If you need to measure layout or synchronously adjust layout before the user sees it, consider `useLayoutEffect`.

## **4. Difference between&#x20;**`useEffect`**&#x20;and&#x20;**`useLayoutEffect`

**useEffect**

Non-blocking visual work

- Runs after commit, generally after paint.
- Suitable for API calls, subscriptions, timers and external synchronization.
- Doesn't block browser painting in the normal case.

**useLayoutEffect**

Before paint

- Runs synchronously after DOM mutations and before repaint.
- Suitable for layout measurement and visual positioning.
- Can block painting.

### **Example: Measuring element dimensions**

```javascript
function Tooltip() {
  const ref = useRef(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const rect = ref.current.getBoundingClientRect();
    setHeight(rect.height);
  }, []);

  return <div ref={ref}>Tooltip height: {height}</div>;
}
```

Why use `useLayoutEffect`?

Because we want to measure the DOM and update layout before the browser paints the updated screen.

**Senior-level point:** Avoid using `useLayoutEffect` everywhere because it can delay painting and hurt responsiveness. For server-rendered React, also consider its SSR limitations because there is no browser layout during server rendering.

## **5. What happens to multiple effects in React StrictMode?**

In React development StrictMode, React performs an extra setup-cleanup-setup cycle for effects on initial mounting.

Example:

```javascript
useEffect(() => {
  console.log("Effect setup");

  return () => {
    console.log("Effect cleanup");
  };
}, []);
```

Development StrictMode output:

```plaintext
Effect setup
Effect cleanup
Effect setup
```

Production:

```plaintext
Effect setup
```

This is intentional. It helps detect effects that don't correctly clean up their external resources.

### **Real-world example**

Incorrect:

```javascript
useEffect(() => {
  const socket = new WebSocket(url);
}, []);
```

The socket isn't cleaned up.

Correct:

```javascript
useEffect(() => {
  const socket = new WebSocket(url);

  socket.onopen = () => {
    console.log("Connected");
  };

  return () => {
    socket.close();
  };
}, []);
```

**Important:** StrictMode's extra effect cycle is a development check, not a guarantee that production effects run exactly once. Effects can rerun when dependencies change or components remount.

For API calls, use cancellation or a data-fetching library to manage stale requests and caching.

## **6. Can one effect's cleanup execute before another effect's setup?**

Yes.

Suppose both effects have changing dependencies:

```javascript
function App({ userId }) {
  useEffect(() => {
    console.log("Effect 1 setup");

    return () => {
      console.log("Effect 1 cleanup");
    };
  }, [userId]);

  useEffect(() => {
    console.log("Effect 2 setup");

    return () => {
      console.log("Effect 2 cleanup");
    };
  }, [userId]);

  return <div>{userId}</div>;
}
```

When `userId` changes:

```plaintext
Effect 1 cleanup
Effect 2 cleanup

Effect 1 setup
Effect 2 setup
```

React cleans up the previous effects before setting up their replacements.

### **Important interview distinction**

Cleanup is not limited to unmounting.

It executes when:

1. The component unmounts.
2. An effect's dependencies change.
3. React performs the additional StrictMode development check.

Don't make one effect's cleanup depend on another effect's setup having completed unless you explicitly coordinate that lifecycle.

## **7. Should related effects be combined or separated?**

**Separate effects based on independent synchronization responsibilities.**

### **Bad approach: Unrelated responsibilities in one effect**

```javascript
useEffect(() => {
  fetchUser(userId);

  document.title = userName;

  const timer = setInterval(() => {
    console.log("Running");
  }, 1000);

  return () => clearInterval(timer);
}, [userId, userName]);
```

Problem:

- Changing `userName` restarts the timer.
- Changing `userId` also triggers document-title synchronization.
- Different responsibilities share one lifecycle.

### **Better approach: Separate effects**

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function loadUser() {
    try {
      const response = await fetch(`/api/users/${userId}`, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Failed to fetch user");
      }

      const result = await response.json();
      setUser(result);
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }

  loadUser();

  return () => controller.abort();
}, [userId]);

useEffect(() => {
  document.title = userName;
}, [userName]);

useEffect(() => {
  const timer = setInterval(() => {
    console.log("Running");
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

Now each effect has its own lifecycle.

However, if two operations represent one tightly coupled synchronization process and share the same dependencies and cleanup, combining them can be appropriate.

## **8. Quick revision table**

| Question                            | Key answer                                                      |
| ----------------------------------- | --------------------------------------------------------------- |
| Multiple effects update same state? | Updates are queued; functional updates use latest queued state. |
| Execution order?                    | Declaration order within the component.                         |
| `useEffect` timing?                 | Generally after paint, with timing exceptions.                  |
| `useLayoutEffect`?                  | After DOM mutation, before repaint.                             |
| StrictMode?                         | Extra setup → cleanup → setup in development.                   |
| Cleanup timing?                     | Before replacement setup and on unmount.                        |
| Combine or separate?                | Separate independent synchronization responsibilities.          |

## **9. Senior-level follow-up scenarios**

Try answering these without looking at the solutions:

**Test your understanding**

5/5 revealed

**1. Two effects both call setCount(10) and setCount(20). What is the final state?**

20, assuming both are processed in declaration order and neither update is superseded by another update.

Hide answer

**2. An effect fetches user A. Before it finishes, userId changes to B. How do you prevent A's response overwriting B?**

Abort the previous request and/or use a request identity guard. Also handle AbortError.

Hide answer

**3. A WebSocket is created in useEffect. What happens in StrictMode if cleanup is missing?**

The development setup-cleanup-setup check can leave multiple active connections because the first connection was not closed.

Hide answer

**4. Why should a tooltip useLayoutEffect instead of useEffect?**

When its positioning depends on DOM measurements and must be corrected before paint to avoid visual flicker.

Hide answer

**5. Can you use useEffect to derive fullName from firstName and lastName?**

Usually no. Calculate fullName during render; avoid unnecessary state and an extra render.

Hide answer

**Most important senior React concept:** `useEffect` is for synchronizing React with external systems, not for calculating values that can already be derived during rendering.
