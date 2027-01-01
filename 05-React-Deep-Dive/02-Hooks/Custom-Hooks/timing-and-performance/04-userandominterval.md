# Implementation (Modern useEffectEvent — React 19.2+)

useRandomInterval
Execute a callback function at a random interval with useRandomInterval.

`useRandomInterval` is a custom React hook (originally popularized by Josh W. Comeau) that repeatedly executes a `callback` function after a randomly chosen delay between `minDelay` and `maxDelay` milliseconds on every tick. Because `setInterval` uses a fixed duration, `useRandomInterval` chains recursive `setTimeout` calls—recalculating a fresh random delay after each execution and returning a `cancel` function so the caller can stop the loop imperatively at any time.

### Implementation (Modern `useEffectEvent` — React 19.2+)

Using React's `useEffectEvent` allows the recursive timeout loop to always invoke the freshest `callback` closure without resetting or restarting the active timer when parent state changes:

```javascript
import { useEffect, useRef, useCallback, useEffectEvent } from "react";

function getRandomDelay(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function useRandomInterval(callback, { minDelay, maxDelay }) {
  const timeoutId = useRef(null);
  const onTick = useEffectEvent(callback);

  useEffect(() => {
    const isEnabled =
      typeof minDelay === "number" &&
      typeof maxDelay === "number" &&
      minDelay >= 0 &&
      maxDelay >= minDelay;

    if (!isEnabled) return;

    let isCancelled = false;

    const handleTick = () => {
      const nextDelay = getRandomDelay(minDelay, maxDelay);

      timeoutId.current = window.setTimeout(() => {
        if (isCancelled) return;
        onTick();
        handleTick();
      }, nextDelay);
    };

    handleTick();

    return () => {
      isCancelled = true;
      window.clearTimeout(timeoutId.current);
    };
  }, [minDelay, maxDelay]);

  const cancel = useCallback(() => {
    window.clearTimeout(timeoutId.current);
  }, []);

  return cancel;
}
```

### Standard React 18+ Alternative (Using `useRef`)

For React 18 codebases (or when supporting `@uidotdev/usehooks`'s signature `useRandomInterval(cb, { minDelay, maxDelay })`), storing `callback` in a `useRef` achieves identical timer stability without `useEffectEvent`:

```javascript
import { useEffect, useRef, useCallback } from "react";

function getRandomDelay(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function useRandomInterval(callback, { minDelay, maxDelay }) {
  const timeoutId = useRef(null);
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    const isEnabled =
      typeof minDelay === "number" &&
      typeof maxDelay === "number" &&
      minDelay >= 0 &&
      maxDelay >= minDelay;

    if (!isEnabled) return;

    let isCancelled = false;

    const handleTick = () => {
      const nextDelay = getRandomDelay(minDelay, maxDelay);

      timeoutId.current = window.setTimeout(() => {
        if (isCancelled) return;
        callbackRef.current?.();
        handleTick();
      }, nextDelay);
    };

    handleTick();

    return () => {
      isCancelled = true;
      window.clearTimeout(timeoutId.current);
    };
  }, [minDelay, maxDelay]);

  const cancel = useCallback(() => {
    window.clearTimeout(timeoutId.current);
  }, []);

  return cancel;
}
```

### Usage Example: Organic Sparkle / Ambient Particle Generator

Fixed-rate timers feel mechanical in animations and simulations. `useRandomInterval` gives sparkles, ambient notifications, or simulated live events a natural, irregular cadence—and passing `null` for `minDelay`/`maxDelay` (or calling `cancel()`) cleanly pauses execution:

```js
import { useState } from "react";
import { useRandomInterval } from "./useRandomInterval";

const SPARKLE_COLORS = ["#fbbf24", "#38bdf8", "#f472b6", "#34d399"];

function OrganicSparkleField() {
  const [isActive, setIsActive] = useState(true);
  const [sparkles, setSparkles] = useState([]);

  const cancel = useRandomInterval(
    () => {
      const now = Date.now();
      const newSparkle = {
        id: `${now}-${Math.random().toString(36).slice(2, 6)}`,
        x: Math.floor(Math.random() * 90) + 5,
        y: Math.floor(Math.random() * 80) + 10,
        color:
          SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
      };

      // Keep only recent sparkles (last 2 seconds)
      setSparkles((prev) => [
        ...prev.filter((s) => now - Number(s.id.split("-")[0]) < 2000),
        newSparkle,
      ]);
    },
    {
      minDelay: isActive ? 200 : null,
      maxDelay: isActive ? 1200 : null,
    },
  );

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button type="button" onClick={() => setIsActive((prev) => !prev)}>
          {isActive ? "Pause Sparkles" : "Resume Sparkles"}
        </button>
        <button type="button" onClick={cancel} disabled={!isActive}>
          Stop Permanently (cancel)
        </button>
      </div>

      <div
        style={{
          position: "relative",
          height: 160,
          border: "1px solid #cbd5e1",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        {sparkles.map((s) => (
          <span
            key={s.id}
            style={{
              position: "absolute",
              left: `${s.x}%`,
              top: `${s.y}%`,
              color: s.color,
              fontSize: 20,
              userSelect: "none",
            }}
          >
            ✦
          </span>
        ))}
      </div>
    </div>
  );
}
```

### Key Design Details & Edge Cases

- **Declarative pause via `null`:** Passing `{ minDelay: null, maxDelay: null }` skips scheduling the timeout without unmounting the component—and changing back to numbers automatically resumes the loop.
- **Imperative `cancel()` vs. declarative pause:** Calling the returned `cancel()` function clears the active `timeoutId` immediately without waiting for a state re-render, which is useful inside event handlers or when an upper event threshold is reached.
- **Cancellation guard (`isCancelled`):** Setting `isCancelled = true` in the `useEffect` cleanup prevents a subtle race condition where an async or synchronous callback triggers a re-render right as the component unmounts, ensuring `handleTick()` never schedules an orphaned timer.

| Parameter / Return     | Type         | Description                                                       |
| ---------------------- | ------------ | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **`callback`**         | `() => void` | Function invoked at each randomized interval tick.                |
| **`options.minDelay`** | `number      | null`                                                             | Minimum delay in milliseconds before the next execution (`null` disables the timer). |
| **`options.maxDelay`** | `number      | null`                                                             | Maximum delay in milliseconds before the next execution (`null` disables the timer). |
| **Return (`cancel`)**  | `() => void` | Stable callback that immediately clears the pending `setTimeout`. |
