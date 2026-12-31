# **⚛️ React Practical Coding Challenge**

## **Build a Timer Application**

Requirements:

- Start: Begin counting from zero.
- Pause: Stop counting without resetting the value.
- Resume: Continue from the paused value.
- Reset: Stop the timer and reset the counter to zero.

Complete React implementation

### **Timer component**

```javascript
import { useEffect, useRef, useState } from "react";

function Timer() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const timerRef = useRef(null);

  useEffect(() => {
    if (!isRunning) return;

    timerRef.current = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setCount(0);
  };

  return (
    <div>
      <h2>Timer Application</h2>

      <h1>{count} seconds</h1>

      <button onClick={handleStart} disabled={isRunning}>
        Start
      </button>

      <button onClick={handlePause} disabled={!isRunning}>
        Pause
      </button>

      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default Timer;
```

### **How does it work?**

1. `count` stores the current timer value.
2. `isRunning` determines whether the timer should run.
3. `useEffect` creates the interval when `isRunning` becomes `true`.
4. `useRef` stores the interval ID.
5. Cleanup clears the previous interval when the timer pauses or the component unmounts.
6. Reset stops the timer and sets the count to zero.

### **Senior-level interview follow-up questions**

| Question                              | Expected concept                                         |
| ------------------------------------- | -------------------------------------------------------- |
| Why use `useRef` for the timer ID?    | Store mutable interval ID without rendering              |
| Why use functional state update?      | Avoid stale state inside interval callback               |
| What happens if cleanup is missing?   | Multiple intervals can keep running                      |
| Why disable Start while running?      | Prevent duplicate interval creation                      |
| What happens in StrictMode?           | Extra effect setup/cleanup cycle in development          |
| How would you implement milliseconds? | Higher-frequency interval or timestamp-based calculation |
| How would you persist timer state?    | Storage or backend, depending on requirements            |

**Important senior-level improvement:** For a stopwatch that must remain accurate even when browser tabs are inactive or timers are delayed, calculate elapsed time using `Date.now()` rather than assuming every interval callback runs exactly once per second.

