# useCounter.ts

A reusable, type-safe `useCounter` hook designed to eliminate stale closures, enforce `min`/`max` clamping on initialization and updates, and maintain referential stability for all returned handlers.

---

### `useCounter.ts`

```typescript
import { useCallback, useState } from "react";

export interface UseCounterOptions {
  /** Minimum allowed value (inclusive) */
  min?: number;
  /** Maximum allowed value (inclusive) */
  max?: number;
  /** Default step size for increment/decrement (defaults to 1) */
  step?: number;
}

export interface UseCounterReturn {
  count: number;
  increment: (customStep?: number) => void;
  decrement: (customStep?: number) => void;
  set: (value: number | ((prev: number) => number)) => void;
  reset: (newInitialValue?: number) => void;
  canIncrement: boolean;
  canDecrement: boolean;
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

export function useCounter(
  initialValue = 0,
  options: UseCounterOptions = {},
): UseCounterReturn {
  const {
    min = Number.NEGATIVE_INFINITY,
    max = Number.POSITIVE_INFINITY,
    step: defaultStep = 1,
  } = options;

  if (min > max) {
    throw new RangeError(
      `useCounter: min (${min}) cannot be greater than max (${max}).`,
    );
  }

  // Clamp initial value once on mount via lazy initializer
  const [count, setCount] = useState<number>(() =>
    clamp(initialValue, min, max),
  );

  const set = useCallback(
    (value: number | ((prev: number) => number)) => {
      setCount((prev) => {
        const nextValue = typeof value === "function" ? value(prev) : value;
        return clamp(nextValue, min, max);
      });
    },
    [min, max],
  );

  const increment = useCallback(
    (customStep?: number) => {
      const delta = typeof customStep === "number" ? customStep : defaultStep;
      setCount((prev) => clamp(prev + delta, min, max));
    },
    [defaultStep, min, max],
  );

  const decrement = useCallback(
    (customStep?: number) => {
      const delta = typeof customStep === "number" ? customStep : defaultStep;
      setCount((prev) => clamp(prev - delta, min, max));
    },
    [defaultStep, min, max],
  );

  const reset = useCallback(
    (newInitialValue?: number) => {
      const target =
        typeof newInitialValue === "number" ? newInitialValue : initialValue;
      setCount(clamp(target, min, max));
    },
    [initialValue, min, max],
  );

  return {
    count,
    increment,
    decrement,
    set,
    reset,
    canIncrement: count < max,
    canDecrement: count > min,
  };
}
```

---

### Usage Example (Quantity Stepper Component)

```js
import { useCounter } from "./useCounter";

export function QuantityStepper() {
  const { count, increment, decrement, reset, canIncrement, canDecrement } =
    useCounter(1, { min: 1, max: 10, step: 1 });

  return (
    <div role="group" aria-label="Item quantity">
      <button
        type="button"
        onClick={() => decrement()}
        disabled={!canDecrement}
        aria-label="Decrease quantity"
      >
        −
      </button>

      <output aria-live="polite">{count}</output>

      <button
        type="button"
        onClick={() => increment()}
        disabled={!canIncrement}
        aria-label="Increase quantity"
      >
        +
      </button>

      {/* Jump by custom step override */}
      <button
        type="button"
        onClick={() => increment(5)}
        disabled={!canIncrement}
      >
        +5
      </button>

      <button type="button" onClick={() => reset()}>
        Reset
      </button>
    </div>
  );
}
```

---

### Key Architectural Details

- **Zero Stale Closures:** Every state transition uses `setCount((prev) => ...)`, so `increment`, `decrement`, and `set` never depend on `count` in their dependency arrays. Their references remain stable across counter updates.
- **Event-Safe `customStep` Guard:** Checking `typeof customStep === 'number'` instead of relying solely on default parameters prevents runtime `NaN` bugs if someone accidentally passes `onClick={increment}` directly (where React passes a `SyntheticEvent` object as the first argument).
- **Derived Boundary Flags (`canIncrement`, `canDecrement`):** Computed directly during render rather than stored in separate boolean state, ensuring button `disabled` states can never drift out of sync with `count`.

Show how to combine useCounter with an interval hook or pointer events to support smooth press-and-hold incrementing with acceleration.

To support **smooth press-and-hold incrementing with acceleration**, you need to solve three classic UI timing problems cleanly:

1. **Immediate tap response + initial hold delay:** A single click should step once immediately, wait ~400ms (so quick taps don't accidentally fire twice), and then begin repeating.
2. **Smooth acceleration without `setInterval` tearing:** A static `setInterval` has a fixed tick speed. To accelerate smoothly (e.g., starting at 180ms per tick and ramping down to 40ms per tick—or scaling the step multiplier after 1.5 seconds), a **self-rescheduling `setTimeout` chain** backed by a `useRef` latest-callback pattern avoids stale closures and lets every tick dynamically compute the next delay.
3. **Pointer capture & edge-case cleanup:** Using **Pointer Events** (`onPointerDown`, `onPointerUp`, `onPointerCancel`, `onLostPointerCapture`) unifies mouse, touch, and stylus input, and prevents runaway timers if the user drags their finger off the button or the button becomes `disabled` mid-hold when hitting `min`/`max`.

---

### 1. Reusable `usePressAndHold` Hook (with Acceleration)

This hook encapsulates the timer lifecycle, acceleration curve, and automatic cleanup on unmount or `disabled` state changes.

```typescript
import { useCallback, useEffect, useRef } from "react";

export interface UsePressAndHoldOptions {
  /** Initial delay (ms) before auto-repeat kicks in (default: 400ms) */
  initialDelay?: number;
  /** Starting repeat interval (ms) once hold begins (default: 180ms) */
  startInterval?: number;
  /** Fastest repeat interval (ms) at peak acceleration (default: 35ms) */
  minInterval?: number;
  /** Multiplier applied to interval each tick (< 1 accelerates; default: 0.88) */
  accelerationFactor?: number;
  /** Disables interaction and immediately cancels active timers */
  disabled?: boolean;
}

export function usePressAndHold(
  callback: (tickCount: number) => void,
  options: UsePressAndHoldOptions = {},
) {
  const {
    initialDelay = 400,
    startInterval = 180,
    minInterval = 35,
    accelerationFactor = 0.88,
    disabled = false,
  } = options;

  // Latest-ref pattern: prevents stale closures inside recursive timeouts
  const latestCallback = useRef(callback);
  latestCallback.current = callback;

  const timerRef = useRef<number | null>(null);
  const isHoldingRef = useRef(false);

  const stop = useCallback(() => {
    isHoldingRef.current = false;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Automatically cancel if button hits min/max bound (`disabled` flips true) or unmounts
  useEffect(() => {
    if (disabled) {
      stop();
    }
    return stop;
  }, [disabled, stop]);

  const start = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      // Ignore secondary mouse buttons (e.g. right-click) or disabled state
      if (disabled || (e.pointerType === "mouse" && e.button !== 0)) return;

      // Capture pointer so moving slightly outside the button doesn't break hold,
      // while releasing anywhere reliably fires `onPointerUp` / `onLostPointerCapture`
      e.currentTarget.setPointerCapture(e.pointerId);

      stop();
      isHoldingRef.current = true;

      let tickCount = 0;
      let currentDelay = startInterval;

      // 1. Fire immediately on initial press
      latestCallback.current(tickCount);

      // 2. Schedule recursive accelerated ticks after initialDelay
      const scheduleNextTick = () => {
        if (!isHoldingRef.current) return;

        tickCount += 1;
        latestCallback.current(tickCount);

        // Accelerate next tick by shrinking delay down to `minInterval`
        currentDelay = Math.max(
          minInterval,
          Math.round(currentDelay * accelerationFactor),
        );
        timerRef.current = window.setTimeout(scheduleNextTick, currentDelay);
      };

      timerRef.current = window.setTimeout(scheduleNextTick, initialDelay);
    },
    [
      disabled,
      initialDelay,
      startInterval,
      minInterval,
      accelerationFactor,
      stop,
    ],
  );

  // Keyboard accessibility: trigger single step on Space/Enter without double-firing
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      if (disabled) return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        latestCallback.current(0);
      }
    },
    [disabled],
  );

  return {
    onPointerDown: start,
    onPointerUp: stop,
    onPointerCancel: stop,
    onLostPointerCapture: stop,
    onKeyDown,
  };
}
```

---

### 2. Combining `useCounter` + `usePressAndHold` (Dual-Stage Acceleration)

Notice how `usePressAndHold` passes `tickCount` to its callback. You can combine **frequency acceleration** (faster ticks) with **step-size acceleration** (jumping by `+1`, then `+5`, then `+10` as `tickCount` climbs) for large ranges like `0` to `1,000`:

```js
import { useCounter } from './useCounter';
import { usePressAndHold } from './usePressAndHold';

export function AcceleratedStepper() {
  const {
    count,
    increment,
    decrement,
    reset,
    canIncrement,
    canDecrement,
  } = useCounter(0, { min: 0, max: 1000, step: 1 });

  // Escalate step size after sustained holding
  const getDynamicStep = (tickCount: number): number => {
    if (tickCount > 25) return 10;
    if (tickCount > 10) return 5;
    return 1;
  };

  const incrementHandlers = usePressAndHold(
    (tick) => increment(getDynamicStep(tick)),
    { disabled: !canIncrement }
  );

  const decrementHandlers = usePressAndHold(
    (tick) => decrement(getDynamicStep(tick)),
    { disabled: !canDecrement }
  );

  return (
    <div role="group" aria-label="Accelerated quantity stepper" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <button
        type="button"
        disabled={!canDecrement}
        aria-label="Decrease value"
        style={{ touchAction: 'none', userSelect: 'none' }}
        {...decrementHandlers}
      >
        −
      </button>

      <output aria-live="polite" style={{ minWidth: 48, textAlign: 'center', fontVariantNumeric: 'tabular-nums' }}>
        {count}
      </output>

      <button
        type="button"
        disabled={!canIncrement}
        aria-label="Increase value"
        style={{ touchAction: 'none', userSelect: 'none' }}
        {...incrementHandlers}
      >
        +
      </button>

      <button type="button" onClick={() => reset()}>
        Reset
      </button>
    </div>
  );
}

```

---

### Key Implementation Safeguards

- **`setPointerCapture` + `onLostPointerCapture`:** On mobile touchscreens or trackpads, users often drift their finger slightly while holding a button. `setPointerCapture` keeps pointer events routed to the button, while `onLostPointerCapture` acts as a guaranteed fallback to clear the timeout if the OS interrupts the gesture (e.g., incoming notification or tab switch).
- **`touchAction: 'none'` & `userSelect: 'none'`:** Prevents mobile browsers from interpreting a long press as text selection or scrolling, which would otherwise trigger `onPointerCancel` prematurely.
- **Automatic Stop at Bounds (`disabled: !canIncrement`):** As soon as `count` reaches `max` (`1000`), `canIncrement` flips to `false`, triggering the `useEffect` cleanup inside `usePressAndHold` to stop scheduling unnecessary background timeouts.
- **Why `setTimeout` Beats `setInterval` Here:** `setInterval` locks in a single delay at creation time—changing speed requires clearing and recreating intervals on every tick. Chained `setTimeout` calls naturally recalculate `currentDelay * accelerationFactor` on every step with zero drift.
