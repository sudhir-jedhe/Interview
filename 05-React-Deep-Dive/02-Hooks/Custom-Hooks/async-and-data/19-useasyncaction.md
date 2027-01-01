# Implementation

Here is the complete implementation of `useAsyncAction` matching your exact specification, including race condition cancellation (newer runs ignore older resolutions), re-throwing errors from `run()`, and a `reset()` method.

---

### Implementation

```js
import { useState, useRef, useCallback, useEffect } from 'react';

export interface UseAsyncActionReturn<TArgs extends any[], TResult> {
  /** Starts the action. Re-throws if the action throws. */
  run: (...args: TArgs) => Promise<TResult>;
  /** True while the latest run is in flight. */
  isPending: boolean;
  /** Rejection from the latest finished run, or null. */
  error: unknown | null;
  /** Resolution from the latest successful run. */
  data: TResult | undefined;
  /** Clears pending, error, and data, and invalidates any in-flight runs. */
  reset: () => void;
}

/**
 * Wraps one async function for mutation/button UIs: pending, last data, last error, and run().
 * A newer run ignores an older in-flight result.
 */
export function useAsyncAction<TArgs extends any[], TResult>(
  action: (...args: TArgs) => Promise<TResult>
): UseAsyncActionReturn<TArgs, TResult> {
  const [isPending, setIsPending] = useState(false);
  const [data, setData] = useState<TResult | undefined>(undefined);
  const [error, setError] = useState<unknown | null>(null);

  // Always keep a ref to the latest action to prevent stale closures
  const actionRef = useRef(action);
  useEffect(() => {
    actionRef.current = action;
  });

  // Track the ID of the latest dispatched call
  const callIdRef = useRef(0);

  const reset = useCallback(() => {
    // Incrementing invalidates all current in-flight runs
    callIdRef.current += 1;
    setIsPending(false);
    setData(undefined);
    setError(null);
  }, []);

  const run = useCallback(async (...args: TArgs): Promise<TResult> => {
    const currentCallId = ++callIdRef.current;

    setIsPending(true);
    setError(null);

    try {
      const result = await actionRef.current(...args);

      // Only apply state if this is still the most recent invocation
      if (currentCallId === callIdRef.current) {
        setData(result);
        setIsPending(false);
      }

      return result;
    } catch (err) {
      if (currentCallId === callIdRef.current) {
        setError(err);
        setIsPending(false);
      }

      // Re-throw so callers can also handle failure locally if needed
      throw err;
    }
  }, []);

  return {
    run,
    isPending,
    error,
    data,
    reset,
  };
}

```

---

### Usage Example

```js
import React, { useState } from 'react';
import { useAsyncAction } from './useAsyncAction';

// Simulated async mutation API
async function saveUser(name: string): Promise<{ id: string; name: string }> {
  await new Promise((res) => setTimeout(res, 800));

  if (!name.trim()) {
    throw new Error('Name cannot be empty.');
  }

  return { id: 'usr_123', name };
}

export const SaveProfileButton = () => {
  const [name, setName] = useState('');

  const { run, isPending, error, data, reset } = useAsyncAction(saveUser);

  const handleSave = async () => {
    try {
      const savedUser = await run(name);
      console.log('Saved successfully:', savedUser);
    } catch (err) {
      // run() re-throws, so you can do toast notifications or local logging here
      console.error('Failed to save:', err);
    }
  };

  return (
    <div className="max-w-xs space-y-3 p-4 border rounded-lg bg-white">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter user name..."
        className="w-full border rounded px-3 py-1.5 text-sm"
      />

      <div className="flex gap-2">
        <button
          type="button"
          disabled={isPending}
          onClick={handleSave}
          className="flex-1 bg-indigo-600 text-white rounded px-3 py-1.5 text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
        >
          {isPending ? 'Saving...' : 'Save'}
        </button>

        <button
          type="button"
          onClick={reset}
          className="border border-gray-300 rounded px-2.5 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
        >
          Reset
        </button>
      </div>

      {/* Feedback States */}
      {data && (
        <p className="text-xs text-emerald-600 font-medium">
          Saved: {data.name} (ID: {data.id})
        </p>
      )}

      {error instanceof Error && (
        <p className="text-xs text-red-600 font-medium">
          {error.message}
        </p>
      )}
    </div>
  );
};

```

---

### Key Architectural Behaviors

- **Race-Condition Invalidation:** Uses an internal monotonic counter (`callIdRef`). If the user clicks **Run** again before a previous slow request completes, the counter increments. When the older request finally finishes, `currentCallId === callIdRef.current` evaluates to `false` and its result or error is silently dropped.
- **Latest Closure Access:** Passing `action` to a ref (`actionRef.current`) inside an unconstrained effect ensures callers don't have to wrap their mutation function in `useCallback` to avoid resetting the hook's identity.
- **Proper Error Re-throwing:** Per the specification, `run()` re-throws errors so calling handlers can still use `try...catch` blocks to trigger side effects (like showing a toast or updating external state) while the hook tracks the error for the UI.

How can I update useAsyncAction to pass an AbortSignal to the action and automatically abort prior in-flight requests when a new run begins?

To pass an `AbortSignal` and automatically cancel prior in-flight requests, manage an internal `AbortController` reference:

1. **Abort prior requests:** Call `abortControllerRef.current?.abort()` before initiating a new run or when invoking `reset()`.
2. **Inject the signal:** Provide `signal: AbortSignal` as the first argument (or as a property on an options object) into your async action function.
3. **Filter cancellation errors:** When an HTTP request is aborted, browsers throw a `DOMException` with `name: 'AbortError'`. The hook catches and suppresses this error from setting `error` state, while propagating genuine runtime and network failures.
4. **Cleanup on unmount:** Automatically abort any pending requests if the component unmounts mid-flight to avoid memory leaks.

---

### 1. Updated `useAsyncAction.ts`

```js
import { useState, useRef, useCallback, useEffect } from 'react';

export interface AsyncActionContext {
  /** The signal tied to the active run. Pass to fetch, axios, etc. */
  signal: AbortSignal;
}

export interface UseAsyncActionReturn<TArgs extends any[], TResult> {
  /** Dispatches the action, aborting any existing in-flight run. */
  run: (...args: TArgs) => Promise<TResult | undefined>;
  /** True while the latest run is executing. */
  isPending: boolean;
  /** Rejection from the latest finished run (ignores AbortError), or null. */
  error: unknown | null;
  /** Resolution from the latest successful run. */
  data: TResult | undefined;
  /** Cancels any active in-flight run and resets pending, error, and data. */
  reset: () => void;
  /** Manually cancels the in-flight request without clearing past data. */
  abort: () => void;
}

/** Check if an error was caused by AbortController.abort() */
function isAbortError(err: unknown): boolean {
  if (err instanceof DOMException && err.name === 'AbortError') return true;
  if (err instanceof Error && (err.name === 'AbortError' || err.name === 'CanceledError')) return true;
  return false;
}

/**
 * Wraps an async function for button and mutation UIs.
 * Injects an `AbortSignal` and automatically cancels prior pending executions.
 */
export function useAsyncAction<TArgs extends any[], TResult>(
  action: (context: AsyncActionContext, ...args: TArgs) => Promise<TResult>
): UseAsyncActionReturn<TArgs, TResult> {
  const [isPending, setIsPending] = useState(false);
  const [data, setData] = useState<TResult | undefined>(undefined);
  const [error, setError] = useState<unknown | null>(null);

  // Keep a ref to the latest action to avoid stale closures
  const actionRef = useRef(action);
  useEffect(() => {
    actionRef.current = action;
  });

  const abortControllerRef = useRef<AbortController | null>(null);
  const callIdRef = useRef(0);

  const abort = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    abort();
    callIdRef.current += 1;
    setIsPending(false);
    setData(undefined);
    setError(null);
  }, [abort]);

  // Clean up when the component unmounts
  useEffect(() => {
    return () => {
      abort();
    };
  }, [abort]);

  const run = useCallback(
    async (...args: TArgs): Promise<TResult | undefined> => {
      // 1. Abort previous in-flight invocation
      abort();

      const controller = new AbortController();
      abortControllerRef.current = controller;
      const currentCallId = ++callIdRef.current;

      setIsPending(true);
      setError(null);

      try {
        const result = await actionRef.current(
          { signal: controller.signal },
          ...args
        );

        if (currentCallId === callIdRef.current) {
          setData(result);
          setIsPending(false);
        }

        return result;
      } catch (err) {
        // If aborted, do not flag as an application error
        if (isAbortError(err)) {
          if (currentCallId === callIdRef.current) {
            setIsPending(false);
          }
          return undefined;
        }

        if (currentCallId === callIdRef.current) {
          setError(err);
          setIsPending(false);
        }

        throw err;
      }
    },
    [abort]
  );

  return {
    run,
    isPending,
    error,
    data,
    reset,
    abort,
  };
}

```

---

### 2. Usage with Native `fetch`

Pass `{ signal }` directly into `fetch` (or Axios via `{ signal: context.signal }`):

```js
import React, { useState } from 'react';
import { useAsyncAction } from './useAsyncAction';
import { Loader2 } from 'lucide-react';

interface ReportPayload {
  reportId: string;
  url: string;
}

export const ReportGeneratorButton = () => {
  const [reportType, setReportType] = useState('quarterly-summary');

  const { run, isPending, error, data, abort } = useAsyncAction(
    async ({ signal }, type: string): Promise<ReportPayload> => {
      const response = await fetch(`/api/reports/generate?type=${type}`, {
        method: 'POST',
        signal, // Connects the AbortSignal directly to the HTTP request
      });

      if (!response.ok) {
        throw new Error(`Report generation failed (${response.status})`);
      }

      return response.json();
    }
  );

  const handleClick = () => {
    // If the user clicks multiple times rapidly with different types,
    // prior HTTP requests are aborted at the TCP/browser level immediately.
    run(reportType).catch((err) => {
      console.warn('Action failed:', err);
    });
  };

  return (
    <div className="p-4 border rounded-xl max-w-sm space-y-3 bg-white">
      <select
        value={reportType}
        onChange={(e) => setReportType(e.target.value)}
        className="w-full border rounded-md p-2 text-sm"
      >
        <option value="quarterly-summary">Quarterly Summary</option>
        <option value="audit-log">Complete Audit Log (Slow)</option>
        <option value="inventory-report">Inventory Report</option>
      </select>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleClick}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
          {isPending ? 'Generating...' : 'Generate Report'}
        </button>

        {isPending && (
          <button
            type="button"
            onClick={abort}
            className="rounded-lg border border-gray-300 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
        )}
      </div>

      {data && (
        <p className="text-xs text-emerald-600 font-medium">
          Ready! Report ID: {data.reportId}
        </p>
      )}

      {error instanceof Error && (
        <p className="text-xs text-red-600 font-medium">
          {error.message}
        </p>
      )}
    </div>
  );
};

```

---

### Key Operational Safeguards

- **Network-Level Cancellation:** Unlike counter-only checks (which wait for the request to complete before discarding the response), `controller.abort()` cancels the open HTTP socket connection, saving client bandwidth and server compute time.
- **`AbortError` Filtering:** Normal aborts do not turn the button red or show an error banner—`isAbortError()` ensures canceled requests simply resolve quietly to `undefined` without setting `error`.
- **Component Unmount Safety:** If a user triggers a save and immediately navigates away to another route, the `useEffect` cleanup hook fires `abort()`, terminating background uploads or long-polling requests cleanly.

This `useAsyncAction` design is solid—especially pairing `callIdRef` with `AbortController`, filtering `AbortError`/`CanceledError`, and keeping `actionRef.current` updated so callers don't have to memoize inline mutations.

Before adding it to **`react-use-kit`** (or a production codebase), there are **two subtle edge cases** to catch:

---

### **1. `abort()` vs. `setIsPending(false)` Timing**

Currently, if the user clicks **Cancel** (`abort()`), `isPending` stays `true` until the aborted promise actually rejects and hits `catch (err)`. If an action doesn't propagate the `AbortSignal` synchronously (or swallows the error), the UI can remain stuck in a loading state.

- **Fix:** Increment `callIdRef.current += 1` and call `setIsPending(false)` directly inside `abort()` (or guard it cleanly when `abort()` is triggered manually vs. from the start of a new `run()`).

### **2. `abortControllerRef.current` Cleanup on Completion**

After a run finishes normally (`try` or non-abort `catch`), `abortControllerRef.current` still holds a reference to the finished `AbortController`. Clearing it when `currentCallId === callIdRef.current` avoids keeping stale controller references around:

```ts
if (currentCallId === callIdRef.current) {
  abortControllerRef.current = null;
  setData(result);
  setIsPending(false);
}
```

### **3. Quick Note on `useEffect` Unmount + React 18/19 Strict Mode**

In dev Strict Mode, React runs `mount → effect cleanup → remount`. Since `useAsyncAction` only creates an `AbortController` _inside `run()`_ (not on mount), the Strict Mode cleanup runs harmlessly with `abortControllerRef.current === null`—zero spurious aborts.

---

Give me a drop-in patched version of useAsyncAction.ts that immediately clears isPending on manual abort() and nulls out abortControllerRef on completion.

Here is the drop-in patched **`useAsyncAction.ts`**. It immediately clears `isPending` and invalidates the active run when `abort()` is called manually, and nulls out `abortControllerRef.current` as soon as the latest run completes (whether it resolves, aborts, or rejects).

```js
import { useState, useRef, useCallback, useEffect } from 'react';

export interface AsyncActionContext {
  /** The signal tied to the active run. Pass to fetch, axios, etc. */
  signal: AbortSignal;
}

export interface UseAsyncActionReturn<TArgs extends any[], TResult> {
  /** Dispatches the action, aborting any existing in-flight run. */
  run: (...args: TArgs) => Promise<TResult | undefined>;
  /** True while the latest run is executing. */
  isPending: boolean;
  /** Rejection from the latest finished run (ignores AbortError), or null. */
  error: unknown | null;
  /** Resolution from the latest successful run. */
  data: TResult | undefined;
  /** Cancels any active in-flight run and resets pending, error, and data. */
  reset: () => void;
  /** Manually cancels the in-flight request, immediately clearing isPending without clearing past data. */
  abort: () => void;
}

/** Check if an error was caused by AbortController.abort() */
function isAbortError(err: unknown): boolean {
  if (err instanceof DOMException && err.name === 'AbortError') return true;
  if (
    err instanceof Error &&
    (err.name === 'AbortError' || err.name === 'CanceledError')
  ) {
    return true;
  }
  return false;
}

/**
 * Wraps an async function for button and mutation UIs.
 * Injects an `AbortSignal` and automatically cancels prior pending executions.
 */
export function useAsyncAction<TArgs extends any[], TResult>(
  action: (context: AsyncActionContext, ...args: TArgs) => Promise<TResult>
): UseAsyncActionReturn<TArgs, TResult> {
  const [isPending, setIsPending] = useState(false);
  const [data, setData] = useState<TResult | undefined>(undefined);
  const [error, setError] = useState<unknown | null>(null);

  // Keep a ref to the latest action to avoid stale closures
  const actionRef = useRef(action);
  useEffect(() => {
    actionRef.current = action;
  });

  const abortControllerRef = useRef<AbortController | null>(null);
  const callIdRef = useRef(0);

  // Internal helper: cancels the active controller without triggering a React state update
  const cancelActiveController = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  // Public manual abort: cancels immediately, invalidates in-flight call, clears isPending
  const abort = useCallback(() => {
    callIdRef.current += 1;
    cancelActiveController();
    setIsPending(false);
  }, [cancelActiveController]);

  const reset = useCallback(() => {
    callIdRef.current += 1;
    cancelActiveController();
    setIsPending(false);
    setData(undefined);
    setError(null);
  }, [cancelActiveController]);

  // Clean up on unmount without updating state
  useEffect(() => {
    return () => {
      callIdRef.current += 1;
      cancelActiveController();
    };
  }, [cancelActiveController]);

  const run = useCallback(
    async (...args: TArgs): Promise<TResult | undefined> => {
      // 1. Cancel previous in-flight invocation (no extra isPending: false flash)
      cancelActiveController();

      const controller = new AbortController();
      abortControllerRef.current = controller;
      const currentCallId = ++callIdRef.current;

      setIsPending(true);
      setError(null);

      try {
        const result = await actionRef.current(
          { signal: controller.signal },
          ...args
        );

        if (currentCallId === callIdRef.current) {
          abortControllerRef.current = null;
          setData(result);
          setIsPending(false);
        }

        return result;
      } catch (err) {
        if (isAbortError(err)) {
          if (currentCallId === callIdRef.current) {
            abortControllerRef.current = null;
            setIsPending(false);
          }
          return undefined;
        }

        if (currentCallId === callIdRef.current) {
          abortControllerRef.current = null;
          setError(err);
          setIsPending(false);
        }

        throw err;
      }
    },
    [cancelActiveController]
  );

  return {
    run,
    isPending,
    error,
    data,
    reset,
    abort,
  };
}

```

### What Changed

- **`cancelActiveController()` helper:** Separates aborting the `AbortController` from updating React state so starting a new `run()` doesn't briefly flip `isPending` to `false`, and unmount cleanup doesn't fire state updates.
- **Immediate `abort()` clearing:** Increments `callIdRef.current`, aborts the active request, and sets `isPending` to `false` right away—so the button stops spinning even if the underlying promise is slow to reject.
- **Controller reference cleanup:** Clears `abortControllerRef.current = null` inside the `currentCallId === callIdRef.current` guards on success, `AbortError`, and failure.
