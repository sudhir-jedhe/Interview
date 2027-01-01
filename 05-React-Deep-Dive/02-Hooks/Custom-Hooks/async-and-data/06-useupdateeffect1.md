# Implementation (Built on useIsFirstRender)

`useUpdateEffect` is a custom React hook with the exact same signature as `useEffect` (`(effect, deps)`), except it skips executing the effect callback on the component's initial mount and only triggers when dependencies change on subsequent renders.

### Implementation (Built on `useIsFirstRender`)

Using the render-body flip variant of `useIsFirstRender` ensures that even when React 18+ `<StrictMode>` double-invokes mount effects in development (`setup → cleanup → setup`), both mount passes see `isFirst === true` (if guarded properly) or `isFirstRender` cleanly skips the initial mount cycle:

```javascript
import { useEffect, useRef } from "react";

export function useIsFirstRender() {
  const isFirst = useRef(true);

  if (isFirst.current) {
    isFirst.current = false;
    return true;
  }

  return isFirst.current;
}

export function useUpdateEffect(effect, deps) {
  const isFirstRender = useIsFirstRender();

  useEffect(() => {
    if (isFirstRender) return;

    return effect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
```

### Handling React 18+ `<StrictMode>` Double-Mount Effects

In React 18+ `<StrictMode>` (development only), React mounts a component, runs its `useEffect`, immediately runs its cleanup, and re-runs `useEffect` a second time without unmounting the Fiber. With the render-body `useIsFirstRender` above:

- **Mount Pass 1:** `isFirstRender` is `true` → `useEffect` captures `isFirstRender = true` in its closure. Both Strict Mode effect runs on mount see `true` and return early without firing `effect()`.
- **First Dependency Update:** `isFirstRender` is `false` → `useEffect` captures `isFirstRender = false` and runs `effect()` normally (plus returns any cleanup function you provide).

### Usage Example: Auto-Saving Settings Only After User Edits

`useUpdateEffect` prevents firing unnecessary network requests or toast notifications when initial default values load on mount:

```js
import { useState } from "react";
import { useUpdateEffect } from "./useUpdateEffect";

function NotificationPreferences({ initialFrequency = "daily" }) {
  const [frequency, setFrequency] = useState(initialFrequency);
  const [saveStatus, setSaveStatus] = useState("Saved");

  // Skips initial mount; only triggers when `frequency` actually changes
  useUpdateEffect(() => {
    let cancelled = false;
    setSaveStatus("Saving...");

    const timerId = setTimeout(() => {
      if (!cancelled) {
        setSaveStatus(`Saved preference: ${frequency}`);
      }
    }, 400);

    // Cleanup functions work identically to standard `useEffect`
    return () => {
      cancelled = true;
      clearTimeout(timerId);
    };
  }, [frequency]);

  return (
    <div>
      <label>
        Email Digest Frequency:{" "}
        <select
          value={frequency}
          onChange={(e) => setFrequency(e.target.value)}
        >
          <option value="realtime">Real-time</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
        </select>
      </label>

      <p>Status: {saveStatus}</p>
    </div>
  );
}
```

### Key Caveats & Linter Configuration

- **Cleanup support:** Always write `return effect();` inside `useUpdateEffect` so that any teardown function returned by the caller (timers, subscriptions, `AbortController`) runs before the next update and on unmount.
- **ESLint `exhaustive-deps` rule:** By default, `eslint-plugin-react-hooks` only validates dependency arrays for built-in hooks (`useEffect`, `useMemo`, `useCallback`). To get automatic missing-dependency warnings for `useUpdateEffect`, add it to `additionalHooks` in your ESLint config:

```json
{
  "rules": {
    "react-hooks/exhaustive-deps": [
      "warn",
      { "additionalHooks": "(useUpdateEffect|useUpdateLayoutEffect)" }
    ]
  }
}
```

- **Event handlers vs. `useUpdateEffect`:** If an update is triggered directly by a single user event (such as clicking "Save"), executing the side effect inside the `onClick` / `onChange` handler is usually cleaner than reacting to state changes in an effect. Reserve `useUpdateEffect` for reacting to prop changes from parent components or synchronizing external systems when multiple state variables converge.
