***counter.md***

// Create two buttons start and stop.
// On the start click, start a counter that will increment by 1 every second.
// On the stop click, pause the counter.
// When the start is clicked again, resume the counter.

```js
import React, {
  useState,
  useRef,
  useEffect,
} from "https://esm.sh/react@18.2.0";
import ReactDOM from "https://esm.sh/react-dom@18.2.0";

const App = () => {
  const [count, setCount] = useState(0);
  const timerIdRef = useRef(null);

  const onStart = () => {
    timerIdRef.current = setInterval(() => {
      setCount(count + 1);
    }, 1000);
  };

  const onStop = () => {
    clearInterval(timerIdRef.current);
  };

  return (
    <div className="box">
      <h1>Count: {count}</h1>
      <button onClick={onStart}>Start</button>
      <button onClick={onStop}>Stop</button>
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById("root"));

// In this solution, the only problem is the counter moves from 0 to 1 and gets stuck at 1, this is because inside setInterval every time count variable is accessed its value remains 0 only. setInterval is not able to get the updated value.

// To learn more about why this happens, read this article.

// To fix this, rather than accessing the count variable, we will access the prevCount from the callback function that the state update function accepts.

const onStart = () => {
  timerIdRef.current = setInterval(() => {
    setCount((prevCount) => prevCount + 1);
  }, 1000);
};

//   Solution 2: Using setTimeout and useEffect hook
// useEffect hook in React is invoked on three instances.

// When a component is mounted.
// When any value in the dependency array changes.
// When the component is about to unmount.
// Thus we will pass the count variable to the dependency array in the useEffect hook and whenever its value changes, the useEffect will be called again and inside it we will run a setTimeout that will update the count after 1 second.

// This will go in a loop every time,

// On start click, setTimeout will run and update the count.
// When count’s value changes, useEffect will be called again, inside this invoke the setTimeout again.
// It will again update the count and things will run in a loop.
// To stop the counter, stop the setTimeout, using the clearTimeout.

import React, {
  useState,
  useRef,
  useEffect,
} from "https://esm.sh/react@18.2.0";
import ReactDOM from "https://esm.sh/react-dom@18.2.0";

const App = () => {
  const [count, setCount] = useState(0);
  const [start, setStart] = useState(false);
  const timerIdRef = useRef(null);

  useEffect(() => {
    if (start) {
      timerIdRef.current = setTimeout(() => {
        setCount(count + 1);
      }, 1000);
    }

    () => {
      clearTimeout(timerIdRef.current);
    };
  }, [count, start]);

  const onStart = () => {
    setStart(true);
  };

  const onStop = () => {
    clearTimeout(timerIdRef.current);
    setStart(false);
  };

  return (
    <div className="box">
      <h1>Count: {count}</h1>
      <button onClick={onStart}>Start</button>
      <button onClick={onStop}>Stop</button>
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById("root"));
```

*****************
Your counter examples demonstrate two important React concepts: **stale closures** and **timer cleanup**.

Both approaches are useful interview topics, but there are a few bugs in your implementations that should be corrected.

# **1. Solution 1: Using&#x20;**`setInterval`**&#x20;and&#x20;**`useRef`

### **Problem in your original code**

```javascript
const onStart = () => {
  timerIdRef.current = setInterval(() => {
    setCount(count + 1);
  }, 1000);
};
```

The problem is a **stale closure**.

When `onStart` executes, the interval callback captures the current `count` value.

If `count` is initially `0`, every interval callback continues using `0`.

Therefore:

```javascript
setCount(0 + 1);
```

The counter becomes `1` and remains there.

### **Correct implementation**

```javascript

import React, { useState, useRef, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);
  const timerIdRef = useRef(null);

  const onStart = () => {
    // Prevent multiple intervals
    if (timerIdRef.current !== null) return;

    timerIdRef.current = setInterval(() => {
      setCount((prevCount) => prevCount + 1);
    }, 1000);
  };

  const onStop = () => {
    clearInterval(timerIdRef.current);
    timerIdRef.current = null;
  };

  useEffect(() => {
    return () => {
      clearInterval(timerIdRef.current);
    };
  }, []);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={onStart}>Start</button>
      <button onClick={onStop}>Stop</button>
    </div>
  );
}

export default App;

```

### **Why use functional state updates?**

```javascript
setCount((prevCount) => prevCount + 1);
```

React provides the latest queued state value to the updater function.

This avoids depending on the `count` value captured by the interval callback.

### **Why use&#x20;**`useRef`**?**

```javascript
const timerIdRef = useRef(null);
```

The timer ID is stored in a ref because:

- It must persist between renders.
- Updating it should not trigger a render.
- Event handlers and cleanup need access to the same timer ID.

# **2. Solution 2: Using&#x20;**`setTimeout`**&#x20;and&#x20;**`useEffect`

Your second approach uses recursive scheduling through React state changes.

The intended sequence is:

1. Start button sets `start` to `true`.
2. Effect schedules a timeout.
3. Timeout increments the counter.
4. Counter changes and triggers the effect again.
5. Another timeout is scheduled.
6. Stop changes `start` to `false`.

However, your cleanup function has a bug.

### **Your original code**

```javascript
useEffect(() => {
  if (start) {
    timerIdRef.current = setTimeout(() => {
      setCount(count + 1);
    }, 1000);
  }

  () => {
    clearTimeout(timerIdRef.current);
  };
}, [count, start]);
```

You created a cleanup function but did not return it.

### **Correct implementation**

```javascript

import React, { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (!start) return;

    const timerId = setTimeout(() => {
      setCount((prevCount) => prevCount + 1);
    }, 1000);

    return () => {
      clearTimeout(timerId);
    };
  }, [count, start]);

  const onStart = () => {
    setStart(true);
  };

  const onStop = () => {
    setStart(false);
  };

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={onStart}>Start</button>
      <button onClick={onStop}>Stop</button>
    </div>
  );
}

export default App;

```

**Important correction:** The cleanup function runs before the effect executes again and when the component unmounts. It does not run automatically just because the component is about to render.

# **3. Solution 1 vs Solution 2**

| Feature            | `setInterval`                  | Recursive `setTimeout`            |
| ------------------ | ------------------------------ | --------------------------------- |
| Scheduling         | Repeats automatically          | Schedules one callback at a time  |
| Timer management   | `clearInterval`                | `clearTimeout`                    |
| State updates      | Functional updater recommended | Functional updater recommended    |
| Cleanup            | Required                       | Required                          |
| Scheduling control | Less granular                  | More granular                     |
| Common use         | Simple repeating counter       | Polling and controlled scheduling |

One subtle difference: recursive `setTimeout` schedules the next callback after the previous effect cycle, so its timing includes React's update and rendering overhead. Neither approach guarantees exact one-second timing.

# **4. Ten senior-level interview questions**

**Interview questions**

10/10 reviewed

1\. Why does setInterval with setCount(count + 1) get stuck at 1?

The interval callback captures the count value from the render in which it was created. This is a stale closure. Use the functional updater setCount(prev => prev + 1), which receives the latest queued state.

2\. Why useRef instead of useState for the timer ID?

The timer ID is mutable bookkeeping information, not UI state. useRef preserves it across renders without triggering additional renders when it changes.

3\. What happens if the user clicks Start five times?

Without a guard, five intervals can run simultaneously and increment the counter multiple times per second. Store the timer ID in a ref and return early if a timer already exists.

4\. Why must we clear an interval when the component unmounts?

The timer can continue executing after the component disappears, wasting resources and potentially attempting state updates on an unmounted component. Cleanup prevents the timer from continuing.

5\. What is the difference between clearInterval and clearTimeout?

clearInterval cancels a repeating interval; clearTimeout cancels a scheduled timeout. Both cancel the corresponding timer handle, but use the matching function for clarity.

6\. Why does the second solution require count in the dependency array?

Each timeout callback uses the current render's count. When count changes, the effect cleanup runs and the effect schedules a new timeout with the latest render values.

7\. What happens if we forget to return the cleanup function from useEffect?

The timeout is not cancelled during effect cleanup. Previous scheduled callbacks may remain active and produce unexpected updates or duplicate scheduling.

8\. Does React Strict Mode cause this timer to execute twice?

In development, Strict Mode performs an additional Effect setup and cleanup cycle to expose missing cleanup. A correctly cleaned-up effect should not leave duplicate active timers.

9\. How would you implement Reset functionality?

Call the stop operation, then setCount(0). Stopping first ensures the existing timer cannot continue incrementing the reset value.

10\. How would you implement Pause and Resume without losing the count?

Keep count in React state and stop the timer on Pause. Resume by starting a new timer without resetting count. Keep a guard against multiple active timers.

# **5. Bonus: Complete counter with Start, Stop, Resume and Reset**

This is a clean interview-ready implementation using `useRef` and `setInterval`.

Interactive counter example

# **0**

Paused

&#x20;Reset

This is an illustrative live demo. Its timer is independent of the code snippets above.

**Final interview takeaway:**

- `useState` stores the counter value.
- `useRef` stores the timer ID.
- Functional state updates prevent stale-state bugs.
- `useEffect` cleanup prevents timers from surviving beyond their intended lifecycle.
- A guard prevents multiple intervals from running simultaneously.

These five points cover the core concepts an interviewer is testing with this counter problem.
