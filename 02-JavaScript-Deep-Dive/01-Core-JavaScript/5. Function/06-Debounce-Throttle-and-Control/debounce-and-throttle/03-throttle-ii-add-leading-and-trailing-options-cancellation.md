# Execution Mechanics & Invariants

### Execution Mechanics & Invariants

A complete, production-grade `throttle` utility with `{ leading, trailing }` options, `.cancel()`, and `.flush()` must adhere to strict edge-case rules:

1. **`leading: true, trailing: true` (Default):**

- The first call fires immediately on the leading edge.
- If calls occur while throttled, the timer runs for the remaining cooldown.
- Once the timeout expires, the trailing call executes with the most recent arguments and context.

1. **`leading: false, trailing: true`:**

- The first call does **not** fire immediately; it schedules a timer.
- At the end of the wait interval, the function fires once with the latest invocation's parameters.

1. **`leading: true, trailing: false`:**

- Fires immediately on the leading edge.
- Any invocations during the cooldown window are discarded. No trailing call fires when the timer elapses.

1. **`leading: false, trailing: false`:**

- A no-op state; both edges are disabled. Calls should simply return `undefined`.

1. **`.cancel()`:**

- Clears pending timers and purges queued arguments/contexts without invoking the callback.

1. **`.flush()`:**

- Immediately executes any queued trailing call on demand, resets pending state, and returns the result.

---

### Implementation

```typescript
export interface ThrottleOptions {
  leading?: boolean;
  trailing?: boolean;
}

export interface ThrottledFunction<T extends (...args: any[]) => any> {
  (...args: Parameters<T>): ReturnType<T> | undefined;
  cancel: () => void;
  flush: () => ReturnType<T> | undefined;
}

export function throttle<T extends (...args: any[]) => any>(
  fn: T,
  wait: number,
  options: ThrottleOptions = {},
): ThrottledFunction<T> {
  const leading =
    options.leading !== undefined ? Boolean(options.leading) : true;
  const trailing =
    options.trailing !== undefined ? Boolean(options.trailing) : true;

  let timerId: ReturnType<typeof setTimeout> | null = null;
  let lastCallTime: number | null = null;
  let lastArgs: Parameters<T> | null = null;
  let lastThis: any = null;
  let result: ReturnType<T> | undefined;

  function invoke(time: number): ReturnType<T> {
    const args = lastArgs!;
    const thisArg = lastThis;

    lastArgs = null;
    lastThis = null;
    lastCallTime = time;

    result = fn.apply(thisArg, args);
    return result;
  }

  function startTimer(remaining: number): void {
    timerId = setTimeout(onTimerExpired, remaining);
  }

  function onTimerExpired(): void {
    const now = Date.now();
    timerId = null;

    if (trailing && lastArgs) {
      invoke(now);
      // Restart timer if further trailing calls need to respect wait window
      if (lastArgs) {
        startTimer(wait);
      }
    } else {
      // Clean up references to prevent memory leaks
      lastArgs = null;
      lastThis = null;
    }
  }

  const throttled = function (
    this: any,
    ...args: Parameters<T>
  ): ReturnType<T> | undefined {
    // Edge case: if both options are disabled, throttle is a no-op
    if (!leading && !trailing) {
      return undefined;
    }

    const now = Date.now();
    lastArgs = args;
    lastThis = this;

    const isFirstCall = lastCallTime === null;

    if (isFirstCall) {
      if (leading) {
        return invoke(now);
      } else {
        // When leading is false, initialize the baseline and queue the trailing timer
        lastCallTime = now;
        startTimer(wait);
        return result;
      }
    }

    const timeSinceLastCall = now - (lastCallTime ?? 0);

    if (timeSinceLastCall >= wait) {
      // Cooldown has completely elapsed
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }

      if (leading) {
        return invoke(now);
      } else {
        lastCallTime = now;
        startTimer(wait);
        return result;
      }
    }

    // Cooldown is active; schedule trailing invocation if not already running
    if (timerId === null && trailing) {
      const remaining = wait - timeSinceLastCall;
      startTimer(remaining);
    }

    return result;
  } as ThrottledFunction<T>;

  throttled.cancel = function (): void {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
    lastCallTime = null;
    lastArgs = null;
    lastThis = null;
  };

  throttled.flush = function (): ReturnType<T> | undefined {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }

    if (lastArgs) {
      return invoke(Date.now());
    }

    return result;
  };

  return throttled;
}
```

---

### React Hook Integration Example

```js
import { useEffect, useRef, useCallback } from 'react';

export function useThrottledCallback<T extends (...args: any[]) => any>(
  callback: T,
  wait: number,
  options?: ThrottleOptions
) {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  const throttledRef = useRef<ThrottledFunction<T> | null>(null);

  if (!throttledRef.current) {
    throttledRef.current = throttle(
      ((...args) => callbackRef.current(...args)) as T,
      wait,
      options
    );
  }

  // Teardown pending timers on unmount
  useEffect(() => {
    return () => {
      throttledRef.current?.cancel();
    };
  }, []);

  return throttledRef.current;
}

// Usage in a scroll-monitoring component:
export function ScrollMonitor() {
  const handleScroll = useThrottledCallback(
    (scrollY: number) => {
      console.log('Synchronizing scroll coordinates:', scrollY);
    },
    200,
    { leading: true, trailing: true }
  );

  return (
    <div
      onScroll={(e) => handleScroll(e.currentTarget.scrollTop)}
      style={{ height: '400px', overflowY: 'auto' }}
    >
      <div style={{ height: '2000px' }} />
    </div>
  );
}

```
