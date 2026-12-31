***AbortController.md***

Managing asynchronous network requests with `AbortController` prevents **race conditions** (where an older, slower request overwrites newer data) and avoids memory/state updates after a component unmounts.

---

**Pattern 1: Declarative Data-Fetching Hook (`useFetch`)**

This hook cancels the in-flight request automatically whenever the `url` changes or the component unmounts.

```typescript
import { useState, useEffect } from 'react';

interface FetchState<T> {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
}

export function useFetch<T = unknown>(url: string | null): FetchState<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(Boolean(url));
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!url) {
      setData(null);
      setIsLoading(false);
      setError(null);
      return;
    }

    // 1. Create a new instance per effect run
    const controller = new AbortController();
    const { signal } = controller;

    setIsLoading(true);
    setError(null);

    fetch(url, { signal })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json() as Promise<T>;
      })
      .then((json) => {
        setData(json);
        setIsLoading(false);
      })
      .catch((err: Error) => {
        // 2. Ignore abort errors – they are expected cancellations
        if (err.name === 'AbortError') {
          return;
        }
        setError(err);
        setIsLoading(false);
      });

    // 3. Cleanup: abort in-flight fetch when url changes or component unmounts
    return () => {
      controller.abort();
    };
  }, [url]);

  return { data, isLoading, error };
}

```

---

**Pattern 2: Imperative / Debounced Async Hook (`useDebouncedFetch`)**

When requests are triggered by user actions (like a debounced search input), keep a mutable `controllerRef` to abort the previous in-flight request before dispatching a new one.

```typescript
import { useState, useRef, useEffect, useCallback } from 'react';

type FetcherFn<T, Args extends unknown[]> = (signal: AbortSignal, ...args: Args) => Promise<T>;

export function useDebouncedAsync<T, Args extends unknown[]>(
  fetcher: FetcherFn<T, Args>,
  delay = 300
) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const controllerRef = useRef<AbortController | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fetcherRef = useRef(fetcher);

  // Keep fetcher reference fresh
  useEffect(() => {
    fetcherRef.current = fetcher;
  }, [fetcher]);

  // Clean up any ongoing timer or request on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (controllerRef.current) controllerRef.current.abort();
    };
  }, []);

  const trigger = useCallback((...args: Args) => {
    // Clear scheduled timer
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(async () => {
      // 1. Abort previous in-flight request before starting a new one
      if (controllerRef.current) {
        controllerRef.current.abort();
      }

      const controller = new AbortController();
      controllerRef.current = controller;

      setIsLoading(true);
      setError(null);

      try {
        const result = await fetcherRef.current(controller.signal, ...args);
        setData(result);
      } catch (err: unknown) {
        const errorObject = err instanceof Error ? err : new Error(String(err));
        if (errorObject.name !== 'AbortError') {
          setError(errorObject);
        }
      } finally {
        // Clear active controller reference if this request was the current one
        if (controllerRef.current === controller) {
          controllerRef.current = null;
          setIsLoading(false);
        }
      }
    }, delay);
  }, [delay]);

  return { trigger, data, isLoading, error };
}

```

---

**Usage Example: Debounced Search Input**

```tsx
import React from 'react';
import { useDebouncedAsync } from './useDebouncedAsync';

interface User {
  id: number;
  name: string;
}

export function LiveUserSearch() {
  const { trigger, data: users, isLoading, error } = useDebouncedAsync(
    async (signal: AbortSignal, query: string): Promise<User[]> => {
      if (!query.trim()) return [];
      const res = await fetch(`https://jsonplaceholder.typicode.com/users?q=${encodeURIComponent(query)}`, {
        signal,
      });
      return res.json();
    },
    350
  );

  return (
    <div style={{ maxWidth: '350px', padding: '16px' }}>
      <input
        type="text"
        placeholder="Search users..."
        onChange={(e) => trigger(e.target.value)}
        style={{ width: '100%', padding: '8px' }}
      />

      {isLoading && <p style={{ color: '#666' }}>Searching...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error.message}</p>}

      <ul>
        {users?.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

```

---

**Key Guardrails**

* **Catch `AbortError`:** Aborted fetches reject with a DOMException named `'AbortError'`. Always filter out `err.name === 'AbortError'` in catch blocks to avoid treating normal cancellations as user-facing errors.
* **Axios Support:** Axios supports standard `AbortSignal` directly via its config: `axios.get(url, { signal: controller.signal })`.
* **Axios-specific error handling:** Check with `axios.isCancel(err)` or `err.name === 'CanceledError'`.

Your `AbortController` notes cover two important production patterns: **cancelling obsolete requests** and **cleaning up requests when components unmount**.

The implementation is generally good, but there are some subtle race conditions and state-management issues worth fixing before using it in a production React application.

# **1. Pattern 1: Declarative&#x20;**`useFetch`

Your implementation correctly:

* Creates a new `AbortController` for each Effect execution.
* Passes its signal to `fetch`.
* Aborts the previous request during cleanup.
* Ignores expected cancellation errors.
* Checks `response.ok`.

However, there are two important improvements.

### **Issue A: Old data can remain visible while a new URL loads**

Suppose:

1. URL A returns user details.
2. The URL changes to B.
3. The component starts loading B.
4. The old data from A remains visible until B responds.

This may be undesirable, especially if the UI displays data belonging to the wrong user.

You can reset data when starting a new request.

### **Issue B: Cancellation doesn't protect every asynchronous operation**

An aborted fetch normally rejects with `AbortError`, but other asynchronous work in the processing chain may not support cancellation.

A defensive `signal.aborted` check before committing results is useful.

**Improved implementation:**

```typescript

import { useEffect, useState } from "react";

interface FetchState<T> {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
}

export function useFetch<T = unknown>(
  url: string | null
): FetchState<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(url));
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!url) {
      setData(null);
      setIsLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;

    setData(null);
    setIsLoading(true);
    setError(null);

    async function loadData() {
      try {
        const response = await fetch(url, { signal });

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const result: T = await response.json();

        if (!signal.aborted) {
          setData(result);
          setIsLoading(false);
        }
      } catch (err: unknown) {
        if (signal.aborted) return;

        setError(
          err instanceof Error
            ? err
            : new Error(String(err))
        );
        setIsLoading(false);
      }
    }

    loadData();

    return () => {
      controller.abort();
    };
  }, [url]);

  return { data, isLoading, error };
}

```

This implementation also behaves correctly with React StrictMode's development Effect setup-and-cleanup cycle.

# **2. Pattern 2:&#x20;**`useDebouncedAsync`

This pattern is useful for search boxes, autocomplete, filters, and user-triggered API requests.

However, your current implementation has one important race condition.

### **Issue: Previous request is aborted too late**

Your code aborts the previous request inside the debounce timer:

```typescript
timerRef.current = setTimeout(async () => {
  if (controllerRef.current) {
    controllerRef.current.abort();
  }

  // Start new request
}, delay);
```

Consider this timeline:

| Time   | Event                                |
| ------ | ------------------------------------ |
| 0 ms   | User searches for `React`            |
| 350 ms | Request A starts                     |
| 400 ms | User changes search to `React Hooks` |
| 450 ms | Request A completes                  |
| 750 ms | Request B starts                     |

Request A can update the UI at 450 ms, even though the user has already entered a newer search query.

**Better approach:** Abort the previous request immediately when a new search is triggered, not after the debounce delay.

### **Improved implementation**

```typescript

import {
  useState,
  useRef,
  useEffect,
  useCallback,
} from "react";

type FetcherFn<T, Args extends unknown[]> = (
  signal: AbortSignal,
  ...args: Args
) => Promise<T>;

export function useDebouncedAsync<
  T,
  Args extends unknown[]
>(
  fetcher: FetcherFn<T, Args>,
  delay = 300
) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const controllerRef = useRef<AbortController | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fetcherRef = useRef(fetcher);
  const requestIdRef = useRef(0);

  useEffect(() => {
    fetcherRef.current = fetcher;
  }, [fetcher]);

  useEffect(() => {
    return () => {
      requestIdRef.current++;

      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }

      controllerRef.current?.abort();
    };
  }, []);

  const trigger = useCallback((...args: Args) => {
    // Invalidate previous results immediately.
    const requestId = ++requestIdRef.current;

    // Cancel pending debounce.
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }

    // Abort previous request immediately.
    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    setError(null);
    setIsLoading(true);

    timerRef.current = setTimeout(async () => {
      timerRef.current = null;

      try {
        const result = await fetcherRef.current(
          controller.signal,
          ...args
        );

        // Ignore stale results.
        if (
          requestId === requestIdRef.current &&
          !controller.signal.aborted
        ) {
          setData(result);
        }
      } catch (err: unknown) {
        if (
          requestId === requestIdRef.current &&
          !controller.signal.aborted
        ) {
          setError(
            err instanceof Error
              ? err
              : new Error(String(err))
          );
        }
      } finally {
        if (requestId === requestIdRef.current) {
          controllerRef.current = null;
          setIsLoading(false);
        }
      }
    }, delay);
  }, [delay]);

  return { trigger, data, isLoading, error };
}

```

The request ID provides an additional safeguard: even if an asynchronous operation does not properly respect the abort signal, an outdated result cannot overwrite the latest result.

One behavioral detail: this implementation sets `isLoading` immediately when the user types, including during the debounce period. You could introduce a separate `isDebouncing` state if the UI needs to distinguish those phases.

# **3. Improve your usage example**

Your search example should check `response.ok`.

```typescript
const { trigger, data: users, isLoading, error } =
  useDebouncedAsync(
    async (signal: AbortSignal, query: string): Promise<User[]> => {
      if (!query.trim()) return [];

      const response = await fetch(
        `/api/users?q=${encodeURIComponent(query)}`,
        { signal }
      );

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      return response.json();
    },
    350
  );
```

Otherwise, HTTP errors such as 404 and 500 can be treated as successful responses by `fetch`.

# **4. AbortController vs Debouncing vs Throttling**

These concepts are frequently confused in interviews.

| Technique       | Purpose                                | Example                                       |
| --------------- | -------------------------------------- | --------------------------------------------- |
| AbortController | Cancel an ongoing operation            | Cancel obsolete API request                   |
| Debouncing      | Wait until activity stops              | Search after typing pauses                    |
| Throttling      | Limit execution frequency              | Scroll handler runs at most once per interval |
| Request ID      | Prevent stale results from updating UI | Ignore older search responses                 |
| React.memo      | Avoid unnecessary component rendering  | Memoized search result component              |

They solve different problems and can be combined.

# **5. Important production considerations**

**1. Cancellation is not guaranteed server-side cancellation.**

Calling `controller.abort()` stops the client from continuing to consume the request, but the server may already have received and started processing it.

For important operations, such as payments or transactions, use server-side idempotency and proper operation management.

**2. AbortController is not exclusive to fetch.**

It also works with APIs that accept an `AbortSignal`, including Axios:

```typescript
const controller = new AbortController();

try {
  const response = await axios.get("/api/users", {
    signal: controller.signal,
  });
} catch (error) {
  if (axios.isCancel(error)) {
    console.log("Request cancelled");
  }
}
```

**3. Cancellation does not replace error handling.**

Network failures, HTTP errors, timeouts, and cancellations should be handled separately.

**4. Be careful with shared controllers.**

Each independent request should generally have its own controller. Otherwise, cancelling one operation could accidentally cancel another.

# **6. Senior React interview scenarios**

| Scenario                                              | Expected solution                                |
| ----------------------------------------------------- | ------------------------------------------------ |
| User types quickly; old results overwrite new results | AbortController + request ID                     |
| Component unmounts during API request                 | Abort in Effect cleanup                          |
| URL changes while previous request is pending         | Abort previous Effect request                    |
| Search should execute after typing stops              | Debouncing                                       |
| Search must update at most every 500 ms               | Throttling                                       |
| Axios request should be cancelled                     | Pass `signal`                                    |
| Server continues processing after browser aborts      | Server-side cancellation or operation management |
| Two independent requests run simultaneously           | Separate AbortController instances               |

Senior interview takeaway

**AbortController manages cancellation. Debouncing controls request frequency. Request IDs protect against stale results.**

Using all three appropriately is a strong approach for building reliable, high-frequency search and data-fetching experiences in React.
