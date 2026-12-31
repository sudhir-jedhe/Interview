# Fix 2: Proper Dependency Array

#### Fix 2: Proper Dependency Array

Include the state variable in `useEffect`'s dependency array so React re-subscribes with a fresh closure when the variable changes:

```jsx
useEffect(() => {
  const timer = setInterval(() => {
    setSeconds(seconds + 1);
  }, 1000);

  return () => clearInterval(timer);
}, [seconds]); // ✅ Re-runs effect & creates fresh closure whenever 'seconds' changes
```

---

### 3. Preserving Mutability without Closures (`useRef`)

If you want a function/timer to access a value that changes **without requiring a new closure or causing a re-render**, use `useRef`.

`useRef` returns a mutable object whose `.current` property persists across renders without being trapped by old closure snapshots:

```jsx
function FreshValueTimer() {
  const [seconds, setSeconds] = useState(0);
  const secondsRef = useRef(seconds);

  // Keep ref synchronized with latest state
  secondsRef.current = seconds;

  useEffect(() => {
    const timer = setInterval(() => {
      // Always reads the latest value via ref, bypassing stale closure!
      console.log("Current value:", secondsRef.current);
    }, 1000);

    return () => clearInterval(timer);
  }, []); // Empty deps is now safe

  return <h1>{seconds}</h1>;
}
```

---

### 4. Closures and React Hooks Hooks Mechanics

React's built-in hooks (`useState`, `useCallback`, `useMemo`) rely on closures internally:

- **`useCallback(fn, [deps])`**: Memoizes the function instance so it isn't recreated on every render. However, it **must** list all referenced state/props in its dependency array; otherwise, the memoized callback will be trapped in a stale closure.
- **`useState`**: Modern React maintains an internal array/linked-list of state slots. The state updater (`setCount`) is a closure bound to that component's specific fiber node index.

---

### Summary Checklist for React Developers

| Concept                             | What Happens                                             | How to Fix / Avoid Issues                                                  |
| ----------------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------- |
| **Render Snapshots**                | Event handlers capture props/state at render time.       | Expected behavior for user actions (e.g., clicking send on a comment).     |
| **Stale Closures in `useEffect**`   | Timer or event listener reads old state variable.        | Use functional updates (`setCount(c => c + 1)`) or add variable to `deps`. |
| **Stale Closures in `useCallback**` | Callback returns old data after state update.            | Add updated state to `useCallback`'s dependency array.                     |
| **Ref Escape Hatch**                | Need latest value without re-triggering effects/renders. | Use `useRef` to store and access mutable state.                            |

Show examples of building custom React hooks where stale closures often happen and how to fix them.

Custom React hooks are one of the most common places where **stale closures** cause hard-to-find bugs. When logic is encapsulated inside a custom hook, timers, event listeners, or callbacks can easily capture initial state/props and hold onto those outdated values forever.

Here are the **4 most common custom hook scenarios** where stale closures happen and how to fix them cleanly.

---

### Scenario 1: The Event Listener Hook (`useEventListener`)

**The Goal:** A custom hook to safely attach a browser event listener (e.g., `window.addEventListener('keydown')`) that automatically cleans itself up on unmount.

#### ❌ The Stale Closure Bug

```jsx
// BUGGY CUSTOM HOOK
function useEventListener(eventType, handler) {
  useEffect(() => {
    window.addEventListener(eventType, handler);
    return () => window.removeEventListener(eventType, handler);
  }, [eventType]); // Missing `handler` in deps!
}

// COMPONENT USAGE
function KeyTracker() {
  const [count, setCount] = useState(0);

  // This handler closes over `count = 0` on initial render
  useEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      // 🚨 Bug: `count` is trapped at 0! Every Enter press sets count to 1.
      setCount(count + 1);
    }
  });

  return <h1>Enter pressed: {count} times</h1>;
}
```

- **Why it fails:** The effect only runs once on mount because `eventType` doesn't change. When the user presses Enter, the callback still references `count = 0` from the first render.
- **Why adding `handler` to `[eventType, handler]` is problematic:** If the inline arrow function in the component is recreated on every render, the event listener will be removed and re-added on *every single re-render*, causing performance drag and potential listener flicker.

#### ✅ The Fix: "Latest Ref" Pattern (`useRef`)

Store the latest callback inside a mutable `useRef` so the event listener always executes the newest function without re-subscribing:

```jsx
import { useEffect, useRef } from "react";

function useEventListener(eventType, handler) {
  // 1. Create a ref to store the latest handler
  const handlerRef = useRef(handler);

  // 2. Keep ref synchronized on every render
  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  // 3. Attach event listener once; delegate to the ref!
  useEffect(() => {
    const listener = (event) => handlerRef.current(event);
    window.addEventListener(eventType, listener);
    return () => window.removeEventListener(eventType, listener);
  }, [eventType]); // Safe empty/stable dependency array!
}
```

---

### Scenario 2: The Interval Hook (`useInterval`)

**The Goal:** A custom hook that wraps `setInterval` for recurring tasks like polling or clocks.

#### ❌ The Stale Closure Bug

```jsx
// BUGGY CUSTOM HOOK
function useInterval(callback, delay) {
  useEffect(() => {
    const id = setInterval(callback, delay);
    return () => clearInterval(id);
  }, [delay]); // Missing `callback` in deps!
}

// COMPONENT USAGE
function AutoSaveForm() {
  const [formData, setFormData] = useState({ title: "" });

  useInterval(() => {
    // 🚨 Bug: Always sends `{ title: '' }` because callback captured initial state!
    console.log("Auto-saving data:", formData);
    api.save(formData);
  }, 5000);

  return (
    <input
      value={formData.title}
      onChange={(e) => setFormData({ title: e.target.value })}
    />
  );
}
```

#### ✅ The Fix: Dan Abramov’s `useInterval` Pattern

Keep the active callback inside a `useRef` so the interval timer never needs to be torn down and recreated, while still reading updated component state:

```jsx
function useInterval(callback, delay) {
  const savedCallback = useRef(callback);

  // Always remember the latest callback function
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // Set up the interval
  useEffect(() => {
    if (delay !== null) {
      const tick = () => savedCallback.current();
      const id = setInterval(tick, delay);
      return () => clearInterval(id);
    }
  }, [delay]);
}
```

---

### Scenario 3: The Debounced Callback Hook (`useDebounce`)

**The Goal:** Delay executing an API request until the user stops typing in an input field for 500ms.

#### ❌ The Stale Closure Bug

```jsx
// BUGGY CUSTOM HOOK
function useDebouncedCallback(callback, delay) {
  const timerRef = useRef(null);

  return (...args) => {
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      // 🚨 Bug: `callback` inside setTimeout is trapped from when the hook was instantiated!
      callback(...args);
    }, delay);
  };
}
```

#### ✅ The Fix: Ref Sync + `useCallback`

Combine a `useRef` (for saving the latest callback) with `useCallback` (to return a stable debounced trigger function across renders):

```jsx
import { useRef, useCallback, useEffect } from "react";

function useDebouncedCallback(callback, delay) {
  const callbackRef = useRef(callback);

  // Always keep ref updated with the fresh callback closure
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  // Return a memoized function that triggers the timer
  return useCallback(
    (...args) => {
      if (callbackRef.current.timer) {
        clearTimeout(callbackRef.current.timer);
      }

      callbackRef.current.timer = setTimeout(() => {
        callbackRef.current(...args);
      }, delay);
    },
    [delay],
  );
}
```

---

### Scenario 4: Custom `useAsync` / Data Fetching Hook

**The Goal:** A custom hook to fetch data with loading, error, and data states.

#### ❌ The Stale Closure Bug

```jsx
// BUGGY CUSTOM HOOK
function useFetch(url) {
  const [data, setData] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    fetch(url)
      .then((res) => res.json())
      .then((result) => {
        // If component unmounts or URL changes mid-flight, ignore result
        if (!isCancelled) {
          setData(result);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, []); // 🚨 Bug: Empty deps! Changing the `url` prop won't fetch new data!
}
```

#### ✅ The Fix: Correct Dependencies or `AbortController`

Pass `url` to `useEffect`'s dependency array and cancel network calls via `AbortController` when dependencies change:

```jsx
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    fetch(url, { signal: controller.signal })
      .then((res) => res.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error(err);
          setLoading(false);
        }
      });

    // Cleanup: Cancel in-flight network call when `url` changes or component unmounts
    return () => controller.abort();
  }, [url]); // ✅ Correctly refetches when `url` updates!

  return { data, loading };
}
```

---

### Summary Rule of Thumb for Custom Hooks

Whenever you pass a **user-defined callback** into a custom hook:

1. **If the callback runs inside a long-lived API (`setTimeout`, `setInterval`, `addEventListener`):** Use the **`useRef` pattern** to keep a reference to the latest callback so the subscription doesn't re-trigger unnecessarily.
2. **If the callback runs inside an effect:** Make sure all state, props, and functions accessed inside are explicitly listed in the `useEffect` **dependency array** (or linted using `eslint-plugin-react-hooks`).
