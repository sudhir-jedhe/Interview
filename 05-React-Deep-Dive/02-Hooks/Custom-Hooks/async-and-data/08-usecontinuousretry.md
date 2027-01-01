# Implementation (Using useEffectEvent — React 19.2+ / Experimental)

`useContinuousRetry` is a custom React hook that repeatedly invokes a `callback` function on a fixed `interval` until either the callback returns a truthy value (`true`) or an optional `maxRetries` cap is reached. It returns a boolean (`hasResolved`) indicating whether the callback has succeeded, automatically stopping the interval timer once resolved or exhausted.

### Implementation (Using `useEffectEvent` — React 19.2+ / Experimental)

The `@uidotdev/usehooks` implementation uses React's `useEffectEvent` (stabilized in React 19.2 after originating in experimental builds) so the interval callback always reads the latest `callback` closure without resetting or restarting the `setInterval` timer on every parent re-render:

```javascript
import { useState, useEffect, useEffectEvent } from "react";

export function useContinuousRetry(callback, interval = 100, options = {}) {
  const { maxRetries = Infinity } = options;
  const [hasResolved, setHasResolved] = useState(false);

  // Always invokes the freshest `callback` without re-triggering the interval effect
  const onInterval = useEffectEvent(callback);

  useEffect(() => {
    if (hasResolved) return;

    let retries = 0;

    const id = setInterval(() => {
      if (onInterval()) {
        setHasResolved(true);
        clearInterval(id);
      } else if (retries >= maxRetries) {
        clearInterval(id);
      } else {
        retries += 1;
      }
    }, interval);

    return () => clearInterval(id);
  }, [interval, maxRetries, hasResolved]);

  return hasResolved;
}
```

### Standard React 18+ Alternative (Without `useEffectEvent`)

If your project runs on React 18 (where `useEffectEvent` is unavailable), you can achieve the exact same non-restarting timer behavior by storing `callback` in a `useRef`:

```javascript
import { useState, useEffect, useRef } from "react";

export function useContinuousRetry(callback, interval = 100, options = {}) {
  const { maxRetries = Infinity } = options;
  const [hasResolved, setHasResolved] = useState(false);

  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    if (hasResolved) return;

    let retries = 0;

    const id = setInterval(() => {
      if (callbackRef.current()) {
        setHasResolved(true);
        clearInterval(id);
      } else if (retries >= maxRetries) {
        clearInterval(id);
      } else {
        retries += 1;
      }
    }, interval);

    return () => clearInterval(id);
  }, [interval, maxRetries, hasResolved]);

  return hasResolved;
}
```

### Usage Example: Polling for an External SDK or Job Readiness

`useContinuousRetry` is ideal for waiting until a third-party script attaches to `window`, polling a synchronous readiness check, or kicking off background checks until a condition becomes truthy:

```js
import { useState } from "react";
import { useContinuousRetry } from "./useContinuousRetry";

function AnalyticsReadyBanner() {
  const [attempts, setAttempts] = useState(0);

  // Polls every 250ms up to 20 times until `window.myAnalyticsSDK` is injected
  const isSdkReady = useContinuousRetry(
    () => {
      setAttempts((prev) => prev + 1);
      return Boolean(window.myAnalyticsSDK?.initialized);
    },
    250,
    { maxRetries: 20 },
  );

  return (
    <div>
      <p>
        SDK Status:{" "}
        <strong>
          {isSdkReady ? "Initialized & Ready" : "Waiting for SDK..."}
        </strong>
      </p>
      <small>Checks performed: {attempts}</small>
    </div>
  );
}
```

### Key Caveats & Design Details

- **Synchronous return check (`if (onInterval())`):** Because `useContinuousRetry` evaluates `if (onInterval())` synchronously, passing an `async` function directly will always resolve on the first tick (since a `Promise` object is always truthy). For async API polling, track completion in a ref or state variable that the synchronous callback reads, or extend the hook to `await` promises and prevent overlapping requests.
- **No immediate execution on tick `0`:** `setInterval` waits `interval` milliseconds before firing the first check. If you want an immediate check on mount before starting the timer, invoke `onInterval()` synchronously at the top of `useEffect`.
- **Automatic cleanup:** Once `hasResolved` flips to `true` (or `retries >= maxRetries`), `clearInterval(id)` stops polling immediately, and the `useEffect` cleanup prevents timer leaks if the component unmounts mid-retry.

| Parameter / Option       | Default    | Description                                                                                              |
| ------------------------ | ---------- | -------------------------------------------------------------------------------------------------------- |
| **`callback`**           | _Required_ | Function called on each tick; returning any truthy value stops polling and sets `hasResolved` to `true`. |
| **`interval`**           | `100`      | Delay in milliseconds between attempts.                                                                  |
| **`options.maxRetries`** | `Infinity` | Maximum retry ticks before giving up and clearing the interval (`hasResolved` stays `false`).            |
