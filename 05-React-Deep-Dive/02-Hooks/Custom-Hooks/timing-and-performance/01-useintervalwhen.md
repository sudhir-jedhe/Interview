# Implementation (Modern useEffectEvent — React 19.2+)

`useIntervalWhen` is a custom React hook that runs a `callback` repeatedly at a given `delay` only while a boolean `when` condition is `true`. When `when` flips to `false`, the interval pauses automatically and clears its timer; when `when` flips back to `true`, it resumes cleanly—giving you full declarative start, pause, and resume control.

### Implementation (Modern `useEffectEvent` — React 19.2+)

Using React's `useEffectEvent` ensures the interval callback always accesses the freshest props and state without resetting the active `setInterval` timer every time the parent component re-renders:

```javascript
import { useEffect, useEffectEvent } from "react";

export function useIntervalWhen(
  callback,
  { ms = 1000, when = true, startImmediately = false } = {},
) {
  const onTick = useEffectEvent(callback);

  useEffect(() => {
    if (!when || ms === null || ms < 0) return;

    if (startImmediately) {
      onTick();
    }

    const id = setInterval(() => {
      onTick();
    }, ms);

    return () => clearInterval(id);
  }, [ms, when, startImmediately]);
}
```

### Standard React 18+ Alternative (Using `useRef`)

For React 18 codebases (or when supporting `@uidotdev/usehooks`'s positional parameter signature `useIntervalWhen(cb, { ms, when, startImmediately })`), storing `callback` in a `useRef` achieves the exact same non-restarting timer behavior:

```javascript
import { useEffect, useRef } from "react";

export function useIntervalWhen(
  callback,
  { ms = 1000, when = true, startImmediately = false } = {},
) {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    if (!when || ms === null || ms < 0) return;

    if (startImmediately) {
      callbackRef.current();
    }

    const id = setInterval(() => {
      callbackRef.current();
    }, ms);

    return () => clearInterval(id);
  }, [ms, when, startImmediately]);
}
```

### Usage Example: Start / Pause / Resume Stopwatch & Auto-Refresh

Because `when` is just a boolean expression, you can tie it directly to UI toggle state, `document.visibilityState`, or network status:

```js
import { useState } from "react";
import { useIntervalWhen } from "./useIntervalWhen";

function StopwatchTimer() {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // Ticks every 1000ms only while `isRunning` is true
  useIntervalWhen(
    () => {
      setElapsedSeconds((prev) => prev + 1);
    },
    { ms: 1000, when: isRunning },
  );

  const handleReset = () => {
    setIsRunning(false);
    setElapsedSeconds(0);
  };

  return (
    <div>
      <h3>Elapsed: {elapsedSeconds}s</h3>

      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" onClick={() => setIsRunning((prev) => !prev)}>
          {isRunning ? "Pause" : elapsedSeconds > 0 ? "Resume" : "Start"}
        </button>
        <button
          type="button"
          onClick={handleReset}
          disabled={elapsedSeconds === 0 && !isRunning}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
```

### Key Design Details & Edge Cases

- **No timer drift from parent re-renders:** Passing an inline arrow function (`() => setCount(count + 1)`) does not include `callback` in `useEffect`'s dependency array, so changing component state never resets the countdown mid-tick.
- **Immediate leading execution (`startImmediately`):** By default, `setInterval` waits one full `ms` cycle before firing the first tick. Setting `startImmediately: true` invokes `callback()` synchronously the moment `when` transitions to `true`—useful for polling endpoints immediately when a user opens a dashboard tab.
- **Self-pausing countdowns:** Because `when` is evaluated on every render, you can pass `when: isRunning && secondsLeft > 0` so the timer automatically stops itself the instant a countdown hits zero without manual cleanup logic.

| Option                 | Default | Behavior                                                                                   |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------ |
| **`ms`**               | `1000`  | Interval duration in milliseconds (`null` or negative values keep the timer paused).       |
| **`when`**             | `true`  | Boolean flag controlling whether the interval is active (`true`) or paused (`false`).      |
| **`startImmediately`** | `false` | Fires `callback` immediately when `when` becomes `true` before starting the interval loop. |
