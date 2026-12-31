***copy  How do you handle asynchronous data loading in React applications?.md***

```js
import React, { useState, useEffect } from "react";

const FetchAndDisplayData = () => {
  const [info, updateInfo] = useState(null);
  const [isLoading, toggleLoading] = useState(true);

  useEffect(() => {
    const retrieveData = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();
        updateInfo(data);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        toggleLoading(false);
      }
    };

    retrieveData();
  }, []);

  return (
    <div>
      {isLoading ? (
        <p>Fetching data, please wait...</p>
      ) : (
        <pre>{JSON.stringify(info, null, 2)}</pre>
      )}
    </div>
  );
};

export default FetchAndDisplayData;
```

In a modern React app, don't roll your own useEffect + fetch for data loading — the React docs explicitly recommend against it. Reach first for a dedicated data-fetching library: TanStack Query, SWR, or RTK Query for client-side fetching, or Server Components and route-level loaders (Next.js App Router, Remix/React Router) when you control the framework. In React 19, the new use() hook lets a component read a promise directly and suspend, which pairs naturally with <Suspense> for loading states and error boundaries for failures. A hand-written useEffect+fetch is a low-level fallback that needs an AbortController, a response.ok check, and careful state handling to avoid race conditions and stale updates.

**Handling asynchronous data loading in React**
Prefer a data-fetching library (recommended)
The React team's recommendation in react.dev is to use a framework's built-in data fetching or a dedicated library, because they correctly handle caching, deduplication, refetching, race conditions, retries, and loading/error states — all of which are easy to get wrong by hand.

**TanStack Query** is the de facto standard for client-side fetching:

```js
import { useQuery } from "@tanstack/react-query";

function Profile({ userId }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["user", userId],
    queryFn: async ({ signal }) => {
      const res = await fetch(`/api/users/${userId}`, { signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    },
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  return <h1>{data.name}</h1>;
}
```

**SWR** is a lightweight alternative with a similar mental model. RTK Query is the right pick if you already use Redux Toolkit.

These libraries give you for free:

An in-memory cache keyed by query parameters
Automatic deduplication of in-flight requests
Refetching on window focus, network reconnect, and on a stale interval
Cancellation via AbortSignal
Retries with backoff
Pagination, infinite scroll, and optimistic updates
**Server Components and framework loaders**
If you're using a framework, fetch on the server whenever possible — it's faster (no client waterfall) and ships less JS.

**Next.js App Router (React Server Components)** — async Server Components can await data directly and stream the result.
**React Router / Remix loaders** — co-locate a loader with the route; data is fetched in parallel with code.

```js
// Next.js Server Component (no useEffect needed)
async function UserPage({ params }) {
  const user = await fetch(`https://api.example.com/users/${params.id}`).then(
    (r) => r.json(),
  );
  return <h1>{user.name}</h1>;
}
```

**React 19: use() + <Suspense>**
React 19's use() hook lets a Client Component read a promise. While the promise is pending, the component suspends and the nearest <Suspense> boundary shows the fallback; if the promise rejects, the nearest error boundary catches it. The promise is typically created by a parent (often a Server Component) and passed down as a prop, so the request starts before the child renders.

```js
"use client";
import { use, Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

function UserName({ userPromise }) {
  const user = use(userPromise); // suspends until resolved
  return <h1>{user.name}</h1>;
}

function Page({ userPromise }) {
  return (
    <ErrorBoundary fallback={<div>Failed to load</div>}>
      <Suspense fallback={<div>Loading...</div>}>
        <UserName userPromise={userPromise} />
      </Suspense>
    </ErrorBoundary>
  );
}
```

Keeping the UI responsive: useTransition and useDeferredValue
When a user interaction triggers a re-fetch (filtering a list, switching tabs), wrap the state update that causes the new fetch in startTransition so the previous UI stays interactive while the new data loads. useDeferredValue gives you a lagging copy of a value — useful for letting an input stay snappy while a derived list re-renders against slower data.

```js
const [isPending, startTransition] = useTransition();

function onTabChange(next) {
  startTransition(() => setTab(next));
}
```

**Low-level: useEffect + fetch (when and how)**
Plain useEffect + fetch is a fine fallback for one-off fetches in a small app, or as an escape hatch. But you must handle two things the naive example always gets wrong: race conditions (an older request resolving after a newer one) and HTTP errors (fetch only rejects on network failure — a 500 still resolves).

```js
import { useEffect, useState } from "react";

function User({ id }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    (async () => {
      try {
        const res = await fetch(`/api/users/${id}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        setData(json);
      } catch (err) {
        if (err.name !== "AbortError") setError(err);
      } finally {
        setLoading(false);
      }
    })();

    // Cancel the in-flight request if `id` changes or the component unmounts
    return () => controller.abort();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  return <h1>{data.name}</h1>;
}
```

Even with these fixes, useEffect does not give you caching across components, deduplication, or refetch-on-focus — which is why a real app outgrows it quickly.

| Option                                | Use When                                                                                                |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **TanStack Query / SWR / RTK Query**  | Default choice for client-side data fetching, caching, deduplication, and synchronization.              |
| **Server Components / Route Loaders** | You control a full-stack framework (like Next.js or Remix) and want to fetch data closer to the server. |
| **`use(promise)` + `<Suspense>**`     | Streaming a promise down from a parent component (or Server Component) in React 19+.                    |
| **`useEffect` + `fetch**`             | One-off exploratory fetches, basic learning exercises, or as a low-level escape hatch only.             |

Here is a curated set of interview questions based on your **`How do you handle asynchronous data loading in React applications?.md`** guide—covering **TanStack Query, Server Components, React 19 `use()` + `<Suspense>`, `useTransition`, and low-level `useEffect` + `fetch`**—from fundamentals to advanced edge cases and security.

---

## 1. Basic / Fundamentals

### Q1. Why does the React documentation recommend *against* rolling your own `useEffect` + `fetch` in modern apps?

* **Answer:** Hand-written `useEffect` + `fetch` forces you to reinvent complex server-state features: **caching across components, request deduplication, race-condition handling, retries with backoff, and refetching on window focus/reconnect**. It also tends to create client-side **network waterfalls** (component renders → effect runs → request starts).

### Q2. In your `FetchAndDisplayData` example at the top, what two classic bugs exist?

* **Missing `if (!res.ok)` check:** `fetch()` only rejects on network failures or aborts, not on `404`/`500` HTTP statuses.
* **No `AbortController` cleanup & no user-facing error state:** Errors are only logged with `console.error`, leaving `info` as `null` when loading finishes, and unmounting mid-request can still trigger state updates.

### Q3. In TanStack Query, what is the role of `queryKey: ["user", userId]`?

* **Answer:** It uniquely identifies the cached data. Whenever `userId` changes, TanStack Query treats it as a distinct cache entry, automatically triggers a refetch (if stale or uncached), and cancels/deduplicates matching in-flight requests.

---

## 2. Intermediate / React 19 & Concurrency Gotchas

### Q4. In the React 19 `use(userPromise)` example, why shouldn't you create the promise directly *inside* the Client Component body (`const promise = fetch(...)`)?

* **Answer:** Creating a new promise on every render causes React to suspend on a *new* promise reference repeatedly (risking an **infinite suspend loop**). The promise should typically be created in a parent (such as a Server Component), cached by a library, or memoized outside the rendering cycle.

### Q5. Look closely at the `finally` block in the low-level `useEffect` + `fetch` example at the bottom of your note

```js
} catch (err) {
  if (err.name !== "AbortError") setError(err);
} finally {
  setLoading(false);
}

```

What subtle UI bug happens when `id` changes rapidly from `1` to `2`?

* **Answer:** Request `1` gets aborted, enters `catch` (where `AbortError` is ignored), and still executes `finally { setLoading(false) }`—turning off the loading spinner prematurely while Request `2` is still in flight.
* **Fix:** Guard it with `if (!controller.signal.aborted) setLoading(false);`.

### Q6. In the same low-level example, what happens if `loading` somehow becomes `false` while `data` is still `null` and `error` is `null`?

* **Answer:** `return <h1>{data.name}</h1>;` throws a `TypeError: Cannot read properties of null (reading 'name')`. Using optional chaining (`data?.name`) or an explicit `if (!data) return null;` guard prevents a crash.

### Q7. What is the difference between `useTransition` and `useDeferredValue` when handling async re-fetches?

* **`useTransition`:** You control the **state update** (e.g., `startTransition(() => setTab(next))`). It keeps the current tab interactive while the next tab's suspended/async UI loads, and gives you an `isPending` boolean to show subtle feedback.
* **`useDeferredValue`:** Used when you receive a **value** (e.g., a search query prop or input state) and want a lagging copy of it so the input stays responsive while the slower list re-renders.

---

## 3. Advanced / Real-World Scenarios

### Q8. Scenario: You fetch data in a Next.js App Router Server Component (`async function UserPage`), and you also have client-side interactive filters. How do you combine both without a waterfall?

* **Answer:** Start the initial data fetch on the server (or in a route loader), and either pass the **initial data** into a client component (e.g., as `initialData` to TanStack Query) or pass the **unresolved promise** down inside `<Suspense>` so React streams the result while the shell renders immediately.

### Q9. Scenario: A user switches tabs rapidly (`Tab A` → `Tab B` → `Tab C`) with TanStack Query. How does passing `{ signal }` into `queryFn` help?

* **Answer:** When `Tab A` unmounts or its query becomes unused before finishing, TanStack Query aborts the `AbortSignal` automatically, cancelling the wasted HTTP request at the browser level rather than letting it finish and discard the response.

### Q10. When is a Server Component *not* the right place to fetch data?

* **Answer:** For highly dynamic, user-driven client state that changes frequently without full route navigations—such as live search autocomplete, polling dashboards, WebSocket feeds, optimistic UI mutations, or browser-only APIs (`localStorage`, geolocation).

---

## 4. Security-Related Questions

### Q11. What is the main security benefit of fetching data in a Server Component (`UserPage`) instead of a Client Component?

* **Answer:** API keys, database credentials, and private service tokens stay strictly on the server and are never bundled into client-side JavaScript or exposed in the browser's Network tab.

### Q12. When rendering raw API payloads inside `<pre>{JSON.stringify(info, null, 2)}</pre>` (as in `FetchAndDisplayData`), what is the risk?

* **Answer:** React escapes the string inside `<pre>`, so direct XSS is generally prevented. However, dumping raw API responses directly to the UI risks **Sensitive Data Exposure** if the backend returns extra fields (e.g., internal IDs, emails, tokens, or debug metadata) that weren't meant to be displayed. Always project/whitelist only the fields the UI actually needs.

---

Rewrite the low-level useEffect + fetch User component from my note with the AbortController finally guard, data null check, and a timeout.

Here is the rewritten `User` component from your note with all three fixes applied:

1. **AbortController `finally` guard** (`if (!controller.signal.aborted)`) so an aborted older request doesn't turn off the loading spinner while a newer request is still running.
2. **Data null check** (`if (!data) return null;`) to prevent a `TypeError` if rendering ever occurs with `loading === false`, `error === null`, and `data === null`.
3. **Request timeout** using a `setTimeout` wired to the same `AbortController` (works consistently across browsers and lets you cleanly distinguish a timeout from a user/unmount cancellation).

```jsx
import { useEffect, useState } from "react";

function User({ id, timeoutMs = 10000 }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    let timedOut = false;

    const timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);

    setLoading(true);
    setError(null);

    (async () => {
      try {
        const res = await fetch(`/api/users/${id}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const json = await res.json();
        setData(json);
      } catch (err) {
        if (err.name === "AbortError") {
          if (timedOut) {
            setError(new Error(`Request timed out after ${timeoutMs}ms`));
          }
          // Otherwise, it was canceled due to unmount or `id` changing — ignore
          return;
        }
        setError(err);
      } finally {
        clearTimeout(timeoutId);
        // Only stop loading if this request wasn't aborted by a newer request/unmount
        if (!controller.signal.aborted || timedOut) {
          setLoading(false);
        }
      }
    })();

    // Cancel the in-flight request and clear the timer if `id`/`timeoutMs` changes or component unmounts
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [id, timeoutMs]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data) return null;

  return <h1>{data.name}</h1>;
}

export default User;

```

### What Changed (and Why)

* **Unified `timeoutId` + `controller.abort()`:** Rather than relying on `AbortSignal.timeout()` alone (which can be tricky to combine with a manual unmount abort without `AbortSignal.any()`), tracking a `timedOut` boolean lets the `catch` block tell the difference between *"user navigated away"* (ignore) and *"server hung for 10 seconds"* (show timeout error).
* **`clearTimeout(timeoutId)` in both `finally` and cleanup:** Prevents memory leaks and avoids firing a stray timer after a fast response finishes.
* **`if (!controller.signal.aborted || timedOut)`:** Ensures the spinner stays active if request #1 was aborted because request #2 started, while still stopping the spinner if request #1 actually timed out.

Yes, update this User component to safely check the response content-type before calling res.json() and add simple retry logic with backoff for 5xx errors.

Here is the updated `User` component with:

1. **Safe `content-type` checking** before calling `res.json()` (also guarding against `204 No Content`).
2. **Retry logic with exponential backoff** for `5xx` server errors (and transient network errors if desired), wired to the same `AbortController` so retries stop immediately if the component unmounts or `id` changes.
3. **Abortable delay helper** so a pending retry timer never leaks or triggers after unmount.

```jsx
import { useEffect, useState } from "react";

// Helper that waits `ms` milliseconds, or rejects immediately if aborted
function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true }
    );
  });
}

function User({
  id,
  timeoutMs = 10000,
  maxRetries = 3,
  baseDelayMs = 500,
}) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    let timedOut = false;

    const fetchWithTimeout = async (url) => {
      const timeoutId = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeoutMs);

      try {
        return await fetch(url, { signal: controller.signal });
      } finally {
        clearTimeout(timeoutId);
      }
    };

    const fetchUser = async () => {
      setLoading(true);
      setError(null);

      try {
        for (let attempt = 0; attempt <= maxRetries; attempt++) {
          timedOut = false;

          const res = await fetchWithTimeout(`/api/users/${id}`);

          // Retry on 5xx server errors (up to maxRetries)
          if (res.status >= 500 && res.status < 600) {
            if (attempt < maxRetries) {
              const delay = baseDelayMs * 2 ** attempt; // 500ms, 1000ms, 2000ms
              await wait(delay, controller.signal);
              continue;
            }
            throw new Error(`HTTP ${res.status} (after ${maxRetries} retries)`);
          }

          // Do not retry 4xx client errors (400, 401, 403, 404, etc.)
          if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
          }

          // Handle 204 No Content safely
          if (res.status === 204) {
            setData(null);
            return;
          }

          // Verify JSON content-type before calling res.json()
          const contentType = res.headers.get("content-type") || "";
          if (!contentType.includes("application/json")) {
            throw new Error(
              `Expected JSON response, received "${contentType || "unknown"}"`
            );
          }

          const json = await res.json();
          setData(json);
          return; // Success — exit retry loop
        }
      } catch (err) {
        if (err.name === "AbortError") {
          if (timedOut) {
            setError(new Error(`Request timed out after ${timeoutMs}ms`));
          }
          // Otherwise canceled by unmount or `id` change — ignore
          return;
        }
        setError(err);
      } finally {
        // Only stop loading if this request wasn't aborted by a newer request/unmount
        if (!controller.signal.aborted || timedOut) {
          setLoading(false);
        }
      }
    };

    fetchUser();

    return () => {
      controller.abort();
    };
  }, [id, timeoutMs, maxRetries, baseDelayMs]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data) return null;

  return <h1>{data.name}</h1>;
}

export default User;

```

### What Changed (and Why)

* **Per-attempt timeout (`fetchWithTimeout`):** Each retry gets its own fresh `timeoutMs` budget instead of sharing one timer across the entire retry loop.
* **Exponential backoff (`baseDelayMs * 2 ** attempt`):** Waits `500ms → 1000ms → 2000ms` between `5xx` retries, giving a struggling server room to recover.
* **Abortable `wait()` helper:** If the user switches to another `id` or leaves the page while sitting in the retry backoff delay, the delay rejects immediately with `AbortError` instead of firing a stale retry in the background.
* **Safe `content-type` guard:** Checks `contentType.includes("application/json")` and handles `204 No Content` before calling `res.json()`, avoiding cryptic `SyntaxError: Unexpected token < in JSON` crashes when a proxy or server returns an HTML error page or empty body.

Here is the reusable **`useFetch(url, options)`** custom hook extracted from your `User` component, preserving the **AbortController cleanup**, **per-attempt timeout**, **safe `content-type` & `204` check**, and **`5xx` retry with exponential backoff**.

### 1. The Custom Hook (`useFetch.js`)

```javascript
import { useEffect, useState } from "react";

// Helper that waits `ms` milliseconds, or rejects immediately if aborted
function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true }
    );
  });
}

export function useFetch(
  url,
  {
    timeoutMs = 10000,
    maxRetries = 3,
    baseDelayMs = 500,
    enabled = true,
  } = {}
) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(Boolean(url && enabled));

  useEffect(() => {
    if (!url || !enabled) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    let timedOut = false;

    const fetchWithTimeout = async (targetUrl) => {
      const timeoutId = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeoutMs);

      try {
        return await fetch(targetUrl, { signal: controller.signal });
      } finally {
        clearTimeout(timeoutId);
      }
    };

    const run = async () => {
      setLoading(true);
      setError(null);

      try {
        for (let attempt = 0; attempt <= maxRetries; attempt++) {
          timedOut = false;

          const res = await fetchWithTimeout(url);

          // Retry on 5xx server errors (up to maxRetries)
          if (res.status >= 500 && res.status < 600) {
            if (attempt < maxRetries) {
              const delay = baseDelayMs * 2 ** attempt; // e.g., 500ms, 1000ms, 2000ms
              await wait(delay, controller.signal);
              continue;
            }
            throw new Error(`HTTP ${res.status} (after ${maxRetries} retries)`);
          }

          // Do not retry 4xx client errors (400, 401, 403, 404, etc.)
          if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
          }

          // Handle 204 No Content safely
          if (res.status === 204) {
            setData(null);
            return;
          }

          // Verify JSON content-type before calling res.json()
          const contentType = res.headers.get("content-type") || "";
          if (!contentType.includes("application/json")) {
            throw new Error(
              `Expected JSON response, received "${contentType || "unknown"}"`
            );
          }

          const json = await res.json();
          setData(json);
          return; // Success — exit retry loop
        }
      } catch (err) {
        if (err.name === "AbortError") {
          if (timedOut) {
            setError(new Error(`Request timed out after ${timeoutMs}ms`));
          }
          // Otherwise canceled by unmount or dependency change — ignore
          return;
        }
        setError(err);
      } finally {
        // Only stop loading if this request wasn't aborted by a newer request/unmount
        if (!controller.signal.aborted || timedOut) {
          setLoading(false);
        }
      }
    };

    run();

    return () => {
      controller.abort();
    };
  }, [url, timeoutMs, maxRetries, baseDelayMs, enabled]);

  return { data, loading, error };
}

```

---

### 2. Using `useFetch` in `User.jsx`

```jsx
import { useFetch } from "./useFetch";

function User({ id }) {
  const { data, loading, error } = useFetch(
    id ? `/api/users/${id}` : null,
    { timeoutMs: 8000, maxRetries: 2, baseDelayMs: 400 }
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data) return null;

  return <h1>{data.name}</h1>;
}

export default User;

```

### Key Design Choices

* **Conditional fetching (`enabled` / falsy `url`):** Passing `url: null` or `enabled: false` skips the request cleanly without conditional hook calls.
* **Primitive option props in the dependency array:** Destructuring `{ timeoutMs, maxRetries, baseDelayMs, enabled }` directly in the parameter list prevents an infinite `useEffect` loop when callers pass an inline options object literal (`{ timeoutMs: 8000 }`).

Yes, update useFetch to include random jitter on exponential backoff and return a manual refetch() function.

Here is the updated **`useFetch`** custom hook with:

1. **Exponential backoff + random jitter** (`full jitter` formula: random value between `0` and `baseDelayMs * 2 ** attempt`) to prevent thundering-herd retries when many clients hit a recovering server at the same time.
2. **A manual `refetch()` function** using a `useCallback`-stabilized counter (`reloadKey`), which cleanly aborts any currently in-flight request via the `useEffect` cleanup and triggers a fresh fetch immediately.

### 1. Updated Custom Hook (`useFetch.js`)

```javascript
import { useCallback, useEffect, useState } from "react";

// Helper that waits `ms` milliseconds, or rejects immediately if aborted
function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true }
    );
  });
}

// Exponential backoff with full jitter, capped at `maxDelayMs`
function getBackoffDelay(baseDelayMs, attempt, maxDelayMs = 10000) {
  const exponential = Math.min(maxDelayMs, baseDelayMs * 2 ** attempt);
  return Math.floor(Math.random() * exponential);
}

export function useFetch(
  url,
  {
    timeoutMs = 10000,
    maxRetries = 3,
    baseDelayMs = 500,
    maxDelayMs = 10000,
    enabled = true,
  } = {}
) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(Boolean(url && enabled));
  const [reloadKey, setReloadKey] = useState(0);

  // Calling refetch() bumps reloadKey, aborting any in-flight request and re-running useEffect
  const refetch = useCallback(() => {
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (!url || !enabled) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    let timedOut = false;

    const fetchWithTimeout = async (targetUrl) => {
      const timeoutId = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeoutMs);

      try {
        return await fetch(targetUrl, { signal: controller.signal });
      } finally {
        clearTimeout(timeoutId);
      }
    };

    const run = async () => {
      setLoading(true);
      setError(null);

      try {
        for (let attempt = 0; attempt <= maxRetries; attempt++) {
          timedOut = false;

          const res = await fetchWithTimeout(url);

          // Retry on 5xx server errors (up to maxRetries) with jittered backoff
          if (res.status >= 500 && res.status < 600) {
            if (attempt < maxRetries) {
              const delay = getBackoffDelay(baseDelayMs, attempt, maxDelayMs);
              await wait(delay, controller.signal);
              continue;
            }
            throw new Error(`HTTP ${res.status} (after ${maxRetries} retries)`);
          }

          // Do not retry 4xx client errors
          if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
          }

          // Handle 204 No Content safely
          if (res.status === 204) {
            setData(null);
            return;
          }

          // Verify JSON content-type before calling res.json()
          const contentType = res.headers.get("content-type") || "";
          if (!contentType.includes("application/json")) {
            throw new Error(
              `Expected JSON response, received "${contentType || "unknown"}"`
            );
          }

          const json = await res.json();
          setData(json);
          return; // Success — exit retry loop
        }
      } catch (err) {
        if (err.name === "AbortError") {
          if (timedOut) {
            setError(new Error(`Request timed out after ${timeoutMs}ms`));
          }
          // Otherwise canceled by unmount, dependency change, or manual refetch — ignore
          return;
        }
        setError(err);
      } finally {
        if (!controller.signal.aborted || timedOut) {
          setLoading(false);
        }
      }
    };

    run();

    return () => {
      controller.abort();
    };
  }, [url, timeoutMs, maxRetries, baseDelayMs, maxDelayMs, enabled, reloadKey]);

  return { data, loading, error, refetch };
}

```

---

### 2. Using `refetch()` in `User.jsx`

```jsx
import { useFetch } from "./useFetch";

function User({ id }) {
  const { data, loading, error, refetch } = useFetch(
    id ? `/api/users/${id}` : null,
    { timeoutMs: 8000, maxRetries: 2, baseDelayMs: 400, maxDelayMs: 5000 }
  );

  if (loading) return <div>Loading...</div>;

  if (error) {
    return (
      <div>
        <p>Error: {error.message}</p>
        <button onClick={refetch}>Try again</button>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div>
      <h1>{data.name}</h1>
      <button onClick={refetch}>Refresh</button>
    </div>
  );
}

export default User;

```

### What Changed (and Why)

* **Full jitter (`getBackoffDelay`):** Caps the exponential delay at `maxDelayMs` (default `10000ms`), then picks a random delay in `[0, exponential)`. If 1,000 clients get a `503` simultaneously, their retries spread evenly instead of spiking together.
* **Race-safe `refetch()`:** Because `refetch` increments `reloadKey` in `useEffect`'s dependency array, clicking **Refresh** twice rapidly automatically aborts the first request via the cleanup function and only displays the second response.

Yes, update useFetch to accept custom fetch options (like headers, method, and body) without triggering infinite useEffect loops.

Here is the updated **`useFetch`** hook supporting custom `fetchOptions` (such as `method`, `headers`, `body`, `credentials`, etc.) **without** triggering infinite `useEffect` loops when callers pass inline object literals.

### How It Avoids Infinite Loops

If you put `fetchOptions` directly in `useEffect`'s dependency array, passing an inline object like `{ headers: { Authorization: 'Bearer ...' } }` creates a new object reference on every render and triggers an endless loop.

This version fixes that in two clean ways:

1. **Stable serialization key (`optionsKey`)** via `JSON.stringify(fetchOptions)` inside the dependency array for primitive/serializable options.
2. **`fetchOptionsRef`** to always read the latest options inside `useEffect` (so non-serializable values like `FormData` still work without breaking `JSON.stringify`), while ensuring `signal` from our internal `AbortController` takes precedence.

### 1. Updated Custom Hook (`useFetch.js`)

```javascript
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// Helper that waits `ms` milliseconds, or rejects immediately if aborted
function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true }
    );
  });
}

// Exponential backoff with full jitter, capped at `maxDelayMs`
function getBackoffDelay(baseDelayMs, attempt, maxDelayMs = 10000) {
  const exponential = Math.min(maxDelayMs, baseDelayMs * 2 ** attempt);
  return Math.floor(Math.random() * exponential);
}

// Safely serialize fetch options into a stable dependency key
function serializeOptions(options) {
  if (!options) return "";
  try {
    return JSON.stringify(options);
  } catch {
    // Fallback for non-serializable values (e.g., FormData, circular refs)
    return "";
  }
}

export function useFetch(
  url,
  {
    timeoutMs = 10000,
    maxRetries = 3,
    baseDelayMs = 500,
    maxDelayMs = 10000,
    enabled = true,
    fetchOptions = {},
  } = {}
) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(Boolean(url && enabled));
  const [reloadKey, setReloadKey] = useState(0);

  // Keep a ref to the latest fetchOptions so we don't re-run on new object references
  const fetchOptionsRef = useRef(fetchOptions);
  fetchOptionsRef.current = fetchOptions;

  // Compute a stable string key so changing actual option values *does* re-fetch
  const optionsKey = useMemo(() => serializeOptions(fetchOptions), [fetchOptions]);

  // Calling refetch() bumps reloadKey, aborting any in-flight request and re-running useEffect
  const refetch = useCallback(() => {
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (!url || !enabled) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    let timedOut = false;

    const fetchWithTimeout = async (targetUrl) => {
      const timeoutId = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeoutMs);

      try {
        return await fetch(targetUrl, {
          ...fetchOptionsRef.current,
          // Internal AbortController signal overrides any external signal
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timeoutId);
      }
    };

    const run = async () => {
      setLoading(true);
      setError(null);

      try {
        for (let attempt = 0; attempt <= maxRetries; attempt++) {
          timedOut = false;

          const res = await fetchWithTimeout(url);

          // Retry on 5xx server errors (up to maxRetries) with jittered backoff
          if (res.status >= 500 && res.status < 600) {
            if (attempt < maxRetries) {
              const delay = getBackoffDelay(baseDelayMs, attempt, maxDelayMs);
              await wait(delay, controller.signal);
              continue;
            }
            throw new Error(`HTTP ${res.status} (after ${maxRetries} retries)`);
          }

          // Do not retry 4xx client errors
          if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
          }

          // Handle 204 No Content safely
          if (res.status === 204) {
            setData(null);
            return;
          }

          // Verify JSON content-type before calling res.json()
          const contentType = res.headers.get("content-type") || "";
          if (!contentType.includes("application/json")) {
            throw new Error(
              `Expected JSON response, received "${contentType || "unknown"}"`
            );
          }

          const json = await res.json();
          setData(json);
          return; // Success — exit retry loop
        }
      } catch (err) {
        if (err.name === "AbortError") {
          if (timedOut) {
            setError(new Error(`Request timed out after ${timeoutMs}ms`));
          }
          // Otherwise canceled by unmount, dependency change, or manual refetch — ignore
          return;
        }
        setError(err);
      } finally {
        if (!controller.signal.aborted || timedOut) {
          setLoading(false);
        }
      }
    };

    run();

    return () => {
      controller.abort();
    };
  }, [
    url,
    timeoutMs,
    maxRetries,
    baseDelayMs,
    maxDelayMs,
    enabled,
    reloadKey,
    optionsKey,
  ]);

  return { data, loading, error, refetch };
}

```

---

### 2. Example Usage with Inline `method`, `headers`, and `body`

```jsx
import { useFetch } from "./useFetch";

function SearchUsers({ query, token }) {
  const { data, loading, error, refetch } = useFetch("/api/users/search", {
    timeoutMs: 8000,
    maxRetries: 2,
    enabled: Boolean(query),
    // Safe to pass inline — won't cause an infinite useEffect loop
    fetchOptions: {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ query }),
    },
  });

  if (loading) return <div>Searching...</div>;

  if (error) {
    return (
      <div>
        <p>Error: {error.message}</p>
        <button onClick={refetch}>Retry</button>
      </div>
    );
  }

  if (!data) return null;

  return (
    <ul>
      {data.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default SearchUsers;

```

### Note on Security & Retries for Non-`GET` Requests

* For **`POST` / `PATCH` / `DELETE`** requests, retrying on `5xx` errors can occasionally cause duplicate writes if the server processed the request before returning an error. In production, you typically want to pass `maxRetries: 0` for non-idempotent mutations (or include an `Idempotency-Key` header).

*******************************

Let's organize your `useFetch` custom hook into a clean, production-oriented structure. I'll separate the helper functions, hook implementation, usage examples, and important design decisions.

We'll also fix a few subtle issues in the previous implementation:

1. Avoid stale data when the URL changes.
2. Handle timeout separately from manual cancellation.
3. Prevent old requests from updating state.
4. Support JSON, text, and empty responses.
5. Retry only appropriate HTTP errors.
6. Support custom headers, methods, and request bodies.
7. Avoid unnecessary `useEffect` executions.
8. Provide manual `refetch()` functionality.

# **1. Recommended folder structure**

```plaintext
src/
 ├── hooks/
 │    ├── useFetch.js
 │    └── fetchUtils.js
 │
 ├── components/
 │    ├── UserList.jsx
 │    ├── UserDetails.jsx
 │    ├── CreateUser.jsx
 │    ├── SearchUsers.jsx
 │    └── ProductList.jsx
 │
 └── App.jsx
```

# **2. Fetch utility functions (**`fetchUtils.js`**)**

Keep reusable logic outside the custom hook.

```javascript

// fetchUtils.js

// 1. Check whether response contains JSON
export function isJsonResponse(response) {
  const contentType = response.headers.get("content-type") || "";

  return (
    contentType.includes("application/json") ||
    contentType.includes("+json")
  );
}

// 2. Generate exponential backoff with random jitter
export function getBackoffDelay(
  attempt,
  baseDelayMs = 500,
  maxDelayMs = 10000
) {
  const exponential = Math.min(
    maxDelayMs,
    baseDelayMs * 2 ** attempt
  );

  return Math.floor(Math.random() * exponential);
}

// 3. Abortable delay
export function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Request aborted", "AbortError"));
      return;
    }

    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    }, ms);

    function onAbort() {
      clearTimeout(timer);
      reject(new DOMException("Request aborted", "AbortError"));
    }

    signal.addEventListener("abort", onAbort, { once: true });
  });
}

// 4. Parse API response safely
export async function parseResponse(response, responseType = "json") {
  if (response.status === 204 || response.status === 205) {
    return null;
  }

  if (responseType === "text") {
    return response.text();
  }

  if (responseType === "blob") {
    return response.blob();
  }

  if (responseType === "arrayBuffer") {
    return response.arrayBuffer();
  }

  if (!isJsonResponse(response)) {
    throw new Error("API returned an unexpected content-type");
  }

  return response.json();
}

```

# **3. Complete custom hook (**`useFetch.js`**)**

This is the main reusable hook.

```javascript

import { useState, useEffect, useCallback, useRef } from "react";

import {
  getBackoffDelay,
  wait,
  parseResponse,
} from "./fetchUtils";

export function useFetch(
  url,
  {
    method = "GET",
    headers = {},
    body = null,

    timeoutMs = 10000,
    maxRetries = 3,
    baseDelayMs = 500,
    maxDelayMs = 10000,

    enabled = true,
    responseType = "json",
    keepPreviousData = false,

    // Change this when external request inputs change.
    requestKey = "",
  } = {}
) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(Boolean(url && enabled));
  const [reloadKey, setReloadKey] = useState(0);

  // Always access the latest request options.
  const optionsRef = useRef({ method, headers, body });

  optionsRef.current = { method, headers, body };

  // Manual refresh
  const refetch = useCallback(() => {
    setReloadKey((previous) => previous + 1);
  }, []);

  useEffect(() => {
    if (!url || !enabled) {
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    let active = true;
    let timedOut = false;

    const run = async () => {
      setLoading(true);
      setError(null);

      if (!keepPreviousData) {
        setData(null);
      }

      try {
        const { method, headers, body } = optionsRef.current;

        // Retry only safe/idempotent requests by default.
        const retryAllowed =
          ["GET", "HEAD", "OPTIONS", "PUT", "DELETE"].includes(
            method.toUpperCase()
          );

        const retries = retryAllowed ? maxRetries : 0;

        for (let attempt = 0; attempt <= retries; attempt++) {
          if (controller.signal.aborted) return;

          let timeoutId;

          try {
            timeoutId = setTimeout(() => {
              timedOut = true;
              controller.abort();
            }, timeoutMs);

            const response = await fetch(url, {
              method,
              headers,
              body,
              signal: controller.signal,
            });

            clearTimeout(timeoutId);

            // Retry server errors (5xx).
            if (response.status >= 500 && response.status < 600) {
              if (attempt < retries) {
                await wait(
                  getBackoffDelay(
                    attempt,
                    baseDelayMs,
                    maxDelayMs
                  ),
                  controller.signal
                );

                continue;
              }

              throw new Error(`Server error: HTTP ${response.status}`);
            }

            if (!response.ok) {
              throw new Error(`HTTP Error: ${response.status}`);
            }

            const result = await parseResponse(
              response,
              responseType
            );

            if (active && !controller.signal.aborted) {
              setData(result);
            }

            return;
          } finally {
            clearTimeout(timeoutId);
          }
        }
      } catch (err) {
        if (!active) return;

        if (timedOut) {
          setError(new Error(`Request timed out after ${timeoutMs}ms`));
        } else if (err.name !== "AbortError") {
          setError(err);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    run();

    return () => {
      active = false;
      controller.abort();
    };

  }, [
    url,
    enabled,
    timeoutMs,
    maxRetries,
    baseDelayMs,
    maxDelayMs,
    responseType,
    keepPreviousData,
    requestKey,
    reloadKey,
  ]);

  return {
    data,
    loading,
    error,
    refetch,
  };
}

```

**Important design note:** `requestKey` is an explicit trigger for changes to headers or body that should cause a new request. For example, use the search query or a token version. This avoids putting a newly created options object in the effect dependency array. Do not pass an unstable object as `requestKey`.

For mutations, this hook deliberately disables automatic retries for POST and PATCH-style requests. If you need mutation retries, use an API-supported idempotency key.

# **4. Real-world usage examples**

## **Example 1: GET request – Fetch user details**

Basic

```javascript

import { useFetch } from "../hooks/useFetch";

function UserDetails({ userId }) {
  const {
    data,
    loading,
    error,
    refetch
  } = useFetch(`/api/users/${userId}`);

  if (loading) return <p>Loading user...</p>;

  if (error) {
    return (
      <div>
        <p>{error.message}</p>
        <button onClick={refetch}>Retry</button>
      </div>
    );
  }

  if (!data) return <p>User not found.</p>;

  return (
    <div>
      <h2>{data.name}</h2>
      <p>{data.email}</p>
      <button onClick={refetch}>Refresh</button>
    </div>
  );
}

export default UserDetails;

```

## **Example 2: GET request – Fetch user list**

List rendering

```javascript

function UserList() {
  const { data, loading, error } = useFetch("/api/users");

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>{error.message}</p>;

  if (!Array.isArray(data) || data.length === 0) {
    return <p>No users available.</p>;
  }

  return (
    <ul>
      {data.map((user) => (
        <li key={user.id}>
          {user.name} - {user.email}
        </li>
      ))}
    </ul>
  );
}

```

## **Example 3: POST request – Create a user**

POST

```javascript

import { useState } from "react";
import { useFetch } from "../hooks/useFetch";

function CreateUser() {
  const [form, setForm] = useState({
    name: "",
    email: ""
  });

  const [requestKey, setRequestKey] = useState(0);

  const {
    data,
    loading,
    error
  } = useFetch(
    "/api/users",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form),
      enabled: false,
      requestKey
    }
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    setRequestKey((key) => key + 1);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <button type="submit">Create User</button>

      {loading && <p>Creating...</p>}
      {error && <p>{error.message}</p>}
      {data && <p>User created successfully!</p>}
    </form>
  );
}

```

*Note:* This example demonstrates request triggering, but for production mutations I would use a dedicated `useMutation` implementation (for example, TanStack Query), rather than treating a POST as ordinary query data.

## **Example 4: GET request – Search with dynamic query**

Real-world search

Scenario: A user searches employees by name. Every new search query triggers a new API request.

```javascript

import { useState } from "react";
import { useFetch } from "../hooks/useFetch";

function SearchUsers() {
  const [search, setSearch] = useState("");

  const {
    data,
    loading,
    error
  } = useFetch(
    `/api/users?search=${encodeURIComponent(search)}`,
    {
      enabled: search.trim().length >= 3,
      requestKey: search,
      keepPreviousData: true
    }
  );

  return (
    <div>
      <input
        value={search}
        placeholder="Search users..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Searching...</p>}
      {error && <p>{error.message}</p>}

      {Array.isArray(data) && (
        <ul>
          {data.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

```

## **Example 5: GET request – Authorization token**

Authentication

Scenario: Fetch the logged-in user's profile using an authorization token.

```javascript

function Profile({ token }) {
  const {
    data,
    loading,
    error
  } = useFetch("/api/profile", {
    headers: {
      Authorization: `Bearer ${token}`
    },
    enabled: Boolean(token),
    requestKey: token
  });

  if (loading) return <p>Loading profile...</p>;
  if (error) return <p>{error.message}</p>;
  if (!data) return null;

  return (
    <div>
      <h2>{data.name}</h2>
      <p>{data.email}</p>
    </div>
  );
}

```

In production, avoid exposing sensitive tokens in URLs or logs. Use an appropriate secure authentication strategy, such as HttpOnly cookies where applicable.

## **Example 6: Conditional API request**

Dependent API calls

Scenario: Fetch order details only after the user selects an order.

```javascript

function OrderDetails() {
  const [orderId, setOrderId] = useState("");

  const {
    data,
    loading,
    error
  } = useFetch(
    orderId ? `/api/orders/${orderId}` : null,
    {
      enabled: Boolean(orderId)
    }
  );

  return (
    <div>
      <select
        value={orderId}
        onChange={(e) => setOrderId(e.target.value)}
      >
        <option value="">Select order</option>
        <option value="101">Order 101</option>
        <option value="102">Order 102</option>
      </select>

      {loading && <p>Loading order...</p>}
      {error && <p>{error.message}</p>}
      {data && <p>Order: {data.orderNumber}</p>}
    </div>
  );
}

```

## **Example 7: Fetch plain text instead of JSON**

Different response types

Scenario: An API returns a plain-text server message.

```javascript

function ServerStatus() {
  const {
    data,
    loading,
    error,
    refetch
  } = useFetch("/api/server/status", {
    responseType: "text"
  });

  if (loading) return <p>Checking server...</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <div>
      <p>Server status: {data}</p>
      <button onClick={refetch}>Check again</button>
    </div>
  );
}

```

## **Example 8: Refresh API data manually**

Manual refetch

Scenario: An administrator updates records and wants to refresh the dashboard without reloading the page.

```javascript

function Dashboard() {
  const {
    data,
    loading,
    error,
    refetch
  } = useFetch("/api/dashboard");

  return (
    <div>
      <h2>Dashboard</h2>

      <button
        onClick={refetch}
        disabled={loading}
      >
        Refresh Dashboard
      </button>

      {loading && <p>Updating dashboard...</p>}
      {error && <p>{error.message}</p>}

      {data && (
        <div>
          <p>Total Users: {data.totalUsers}</p>
          <p>Total Orders: {data.totalOrders}</p>
        </div>
      )}
    </div>
  );
}

```

# **5. Important concepts for senior React interviews**

| Feature             | Purpose                                                  |
| ------------------- | -------------------------------------------------------- |
| AbortController     | Cancels unnecessary requests                             |
| useEffect           | Controls when fetching happens                           |
| useCallback         | Keeps refetch function stable                            |
| useRef              | Stores latest request options without triggering renders |
| Exponential backoff | Increases retry delay                                    |
| Random jitter       | Spreads retry requests                                   |
| Content-Type        | Validates response format                                |
| requestKey          | Triggers requests when external inputs change            |
| keepPreviousData    | Retains old data during a new request                    |
| enabled             | Controls conditional fetching                            |

# **6. Important improvements to make before production**

There are two corrections worth making to the examples above.

**Correction 1: POST example**

Change:

```javascript
enabled: false,
requestKey
```

To:

```javascript
enabled: requestKey > 0,
requestKey
```

Otherwise, the POST request will never execute because `enabled` remains false.

**Correction 2: Timeout should cover response parsing too**

In `useFetch.js`, remove the immediate `clearTimeout(timeoutId)` after `fetch()` resolves.

Instead, clear the timeout before entering retry backoff:

```javascript
if (response.status >= 500 && response.status < 600) {
  clearTimeout(timeoutId);

  if (attempt < retries) {
    await wait(
      getBackoffDelay(attempt, baseDelayMs, maxDelayMs),
      controller.signal
    );

    continue;
  }
}
```

The existing `finally` block will clear the timer after successful response parsing or an error. This ensures the timeout covers both receiving and parsing the response.

# **7. Which approach should you use in real projects?**

| Requirement                  | Recommended solution      |
| ---------------------------- | ------------------------- |
| Simple API calls             | Custom `useFetch`         |
| Large applications           | TanStack Query            |
| API caching                  | TanStack Query / SWR      |
| Redux-based applications     | RTK Query                 |
| POST, PUT, DELETE mutations  | Dedicated mutation hook   |
| Server-side fetching         | Next.js Server Components |
| Complex pagination           | TanStack Query            |
| Automatic background refetch | TanStack Query            |

**My recommendation:** Understand how to build `useFetch` yourself because it demonstrates advanced React knowledge. For large production applications, prefer TanStack Query rather than maintaining all this custom infrastructure yourself.

# **8. More senior-level interview scenarios**

Here are some practical questions based on this hook:

1. What happens if two API requests execute simultaneously for different user IDs?
2. How do you prevent an older API response from overwriting newer data?
3. How would you implement request cancellation when a user navigates away?
4. How would you implement API caching across multiple components?
5. How would you prevent duplicate API calls?
6. How would you implement pagination and infinite scrolling?
7. How would you implement optimistic updates?
8. How would you handle an expired authentication token?
9. How would you prevent retrying failed POST requests from creating duplicate records?
10. How would you handle 100 dashboard widgets making API calls simultaneously?

These are particularly useful topics for a senior React developer interview.

# **10 Senior React Developer Interview Questions – API Handling**

These are real-world scenarios based on your `useFetch` custom hook. I'll explain each with:

* Scenario
* Problem
* Recommended solution
* React code example
* Senior-level interview answer

The examples use React Hooks and JavaScript.

## **1. What happens if two API requests execute simultaneously for different user IDs?**

**Scenario:** You have a user profile page. The user clicks User 101 and immediately clicks User 102.

Two API requests are triggered:

```plaintext
Request 1 → /api/users/101
Request 2 → /api/users/102
```

**Problem:**

Suppose Request 2 completes first, followed by Request 1.

Without proper handling, the UI might display User 101 even though User 102 was selected.

[Secure, Compliant Digital Banking Messaging — Bird](https://images.openai.com/static-rsc-4/a-zX5p8OFXaF2yCKtTK7BhnBdD_Yjc83x8jxBRj0LzeEBi9fpBXLKuFPW4k_sqcnz1qgZakC6ai0afJsr6lNmhRzhqqQTTOIz0SJXU1sEYOuaPuKr30YbBmoqV2ditPuknRTsd-jxR7TtygFNrkJGrX9By1gERxYbqA0xXq7EaE?purpose=inline)

**Solution: AbortController + useEffect cleanup**

```javascript
import { useState, useEffect } from "react";

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUser() {
      setLoading(true);

      try {
        const response = await fetch(
          `/api/users/${userId}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch user");
        }

        const result = await response.json();

        if (!controller.signal.aborted) {
          setUser(result);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchUser();

    return () => controller.abort();

  }, [userId]);

  if (loading) return <p>Loading...</p>;

  return <h2>{user?.name}</h2>;
}
```

**Interview answer:**

When the user ID changes, React runs the previous effect's cleanup function. AbortController cancels the previous request, ensuring that an outdated response does not update the current UI.

## **2. How do you prevent an older API response from overwriting newer data?**

**Scenario:** An employee search screen has a search box.

The user types:

```plaintext
A → API Request 1
An → API Request 2
And → API Request 3
```

The third request finishes first, but the first request finishes last.

**Problem:** Older search results can overwrite the latest results.

**Solution 1: Request ID tracking**

```javascript
import { useEffect, useRef, useState } from "react";

function EmployeeSearch({ search }) {
  const [employees, setEmployees] = useState([]);
  const requestId = useRef(0);

  useEffect(() => {
    const currentRequestId = ++requestId.current;

    async function searchEmployees() {
      try {
        const response = await fetch(
          `/api/employees?search=${encodeURIComponent(search)}`
        );

        if (!response.ok) {
          throw new Error("API failed");
        }

        const result = await response.json();

        if (currentRequestId === requestId.current) {
          setEmployees(result);
        }
      } catch (error) {
        console.error(error);
      }
    }

    searchEmployees();

  }, [search]);

  return (
    <ul>
      {employees.map((employee) => (
        <li key={employee.id}>{employee.name}</li>
      ))}
    </ul>
  );
}
```

**Solution 2:** Use AbortController to cancel previous requests.

**Senior-level difference:**

* AbortController cancels unnecessary network work.
* Request ID tracking prevents stale responses from updating the UI.
* Both can be combined for additional protection.

## **3. How would you implement request cancellation when a user navigates away?**

**Scenario:** A user opens a product details page. The API takes five seconds to respond. Before completion, the user navigates to another page.

**Problem:** The previous request is no longer needed.

**Solution: AbortController with useEffect cleanup**

```javascript
function ProductDetails({ productId }) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `/api/products/${productId}`,
          {
            signal: controller.signal
          }
        );

        if (!response.ok) {
          throw new Error("Product API failed");
        }

        const result = await response.json();

        setProduct(result);

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    };

    fetchProduct();

    return () => {
      controller.abort();
    };

  }, [productId]);

  return <div>{product?.name}</div>;
}
```

**Interview answer:**

I use AbortController to cancel pending fetch requests during component unmounting or dependency changes. This prevents unnecessary network consumption and stale UI updates.

Note: React Router loaders and TanStack Query also provide cancellation mechanisms.

## **4. How would you implement API caching across multiple components?**

**Scenario:** Three components need the same employee information.

```plaintext
EmployeeHeader  → /api/employees/101
EmployeeDetails → /api/employees/101
EmployeeSidebar → /api/employees/101
```

**Problem:** Without caching, three components might make three separate API requests.

**Solution: TanStack Query**

```javascript
import {
  useQuery
} from "@tanstack/react-query";

function useEmployee(employeeId) {
  return useQuery({
    queryKey: ["employee", employeeId],

    queryFn: async () => {
      const response = await fetch(
        `/api/employees/${employeeId}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch employee");
      }

      return response.json();
    },

    staleTime: 5 * 60 * 1000
  });
}
```

Use the same hook in multiple components:

```javascript
function EmployeeHeader() {
  const { data, isLoading } = useEmployee(101);

  if (isLoading) return <p>Loading...</p>;

  return <h2>{data.name}</h2>;
}

function EmployeeDetails() {
  const { data } = useEmployee(101);

  return <p>{data?.email}</p>;
}

function EmployeeSidebar() {
  const { data } = useEmployee(101);

  return <p>{data?.department}</p>;
}
```

Configure the application:

```javascript
import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <EmployeeHeader />
      <EmployeeDetails />
      <EmployeeSidebar />
    </QueryClientProvider>
  );
}
```

**Interview answer:**

I use TanStack Query because it provides shared caching, request deduplication, stale-time management, background refetching, and cache invalidation. Components using the same query key can share cached data.

## **5. How would you prevent duplicate API calls?**

**Scenario:** Multiple components call the same API simultaneously, or a user clicks the Submit button multiple times.

**Problem:**

* Duplicate network requests.
* Unnecessary server load.
* Duplicate database operations.
* Inconsistent UI states.

There are two different situations to handle.

**A. Duplicate GET requests – TanStack Query**

```javascript
import { useQuery } from "@tanstack/react-query";

function useProducts() {
  return useQuery({
    queryKey: ["products"],

    queryFn: async () => {
      const response = await fetch("/api/products");

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      return response.json();
    }
  });
}
```

If multiple components use `useProducts()` with the same query key, TanStack Query can share the same in-flight request.

**B. Duplicate POST requests – Prevent multiple submissions**

```javascript
import { useState } from "react";

function CreateEmployee() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (submitting) return;

    setSubmitting(true);

    try {
      const response = await fetch("/api/employees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: "John"
        })
      });

      if (!response.ok) {
        throw new Error("Failed to create employee");
      }

      console.log("Employee created");

    } catch (error) {
      console.error(error);

    } finally {
      setSubmitting(false);
    }
  };

  return (
    <button
      disabled={submitting}
      onClick={handleSubmit}
    >
      {submitting ? "Submitting..." : "Create Employee"}
    </button>
  );
}
```

For stronger protection against rapid duplicate clicks, use a `useRef` lock because state updates are not synchronous.

```javascript
const submittingRef = useRef(false);

const handleSubmit = async () => {
  if (submittingRef.current) return;

  submittingRef.current = true;

  try {
    await createEmployee();
  } finally {
    submittingRef.current = false;
  }
};
```

**Interview answer:**

For GET requests, I use query caching and request deduplication. For POST requests, I prevent repeated submissions using a synchronous lock and disable the submit button. At the backend, I also use idempotency keys to prevent duplicate operations.

## **6. How would you implement pagination and infinite scrolling?**

**Scenario:** An employee management application contains 50,000 employee records.

Loading all records at once affects performance.

**Problem:**

* Large API responses.
* Slow rendering.
* High memory consumption.
* Poor user experience.

### **A. Pagination using page and limit**

```javascript
import { useState, useEffect } from "react";

function EmployeeList() {
  const [page, setPage] = useState(1);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  const limit = 10;

  useEffect(() => {
    const controller = new AbortController();

    async function fetchEmployees() {
      setLoading(true);

      try {
        const response = await fetch(
          `/api/employees?page=${page}&limit=${limit}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch employees");
        }

        const result = await response.json();

        setEmployees(result.data);

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchEmployees();

    return () => controller.abort();

  }, [page]);

  return (
    <div>
      {loading && <p>Loading...</p>}

      {employees.map((employee) => (
        <p key={employee.id}>{employee.name}</p>
      ))}

      <button
        disabled={page === 1 || loading}
        onClick={() => setPage((p) => p - 1)}
      >
        Previous
      </button>

      <span> Page {page} </span>

      <button
        disabled={loading || employees.length < limit}
        onClick={() => setPage((p) => p + 1)}
      >
        Next
      </button>
    </div>
  );
}
```

### **B. Infinite scrolling using IntersectionObserver**

Scenario: Load additional employees automatically when the user reaches the bottom of the list.

```javascript
import { useEffect, useRef, useState } from "react";

function InfiniteEmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const observerRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadEmployees() {
      setLoading(true);

      try {
        const response = await fetch(
          `/api/employees?page=${page}&limit=10`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to load employees");
        }

        const result = await response.json();

        if (controller.signal.aborted) return;

        setEmployees((previous) => [
          ...previous,
          ...result.data
        ]);

        setHasMore(result.data.length === 10);

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadEmployees();

    return () => controller.abort();

  }, [page]);

  useEffect(() => {
    if (loading || !hasMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPage((previous) => previous + 1);
        }
      },
      { threshold: 0.5 }
    );

    const current = observerRef.current;

    if (current) observer.observe(current);

    return () => observer.disconnect();

  }, [loading, hasMore]);

  return (
    <div>
      {employees.map((employee) => (
        <p key={employee.id}>{employee.name}</p>
      ))}

      {hasMore && <div ref={observerRef} />}

      {loading && <p>Loading more employees...</p>}

      {!hasMore && <p>No more records.</p>}
    </div>
  );
}
```

**Interview answer:**

For large datasets, I prefer server-side pagination because it reduces the amount of data transferred and rendered. For social feeds or continuously loaded lists, I use infinite scrolling with IntersectionObserver. For very large lists, I also use virtualization with libraries such as React Window or TanStack Virtual.

## **7. How would you implement optimistic updates?**

**Scenario:** A user clicks the Like button on a social media post.

Instead of waiting for the API response, the UI immediately updates the like count.

[Social media app, press the button like images](https://images.openai.com/static-rsc-4/EvcVpj2YFtndEIYxUeqXrQQxFDwyN9CSlSqTNMHho_AnAmnIlB4aT8V3pCYI9NNX49aMwazKZiEbk7MQGrq0rX4petGy1wB_pkUNfa0ZKq1d10E77tXEvP4rL1m0xKWvsZ-9HQflgbBNyogCTey1Qfq-Budz8M167eW1dCTj0JRnY5X_STiONhS7hxAU2qCM?purpose=inline)

**Problem:**

If the API takes two seconds to respond, the user experiences unnecessary delay.

**Solution: Update the UI before the API response and rollback if it fails.**

Using TanStack Query:

```javascript
import { useMutation, useQueryClient } from "@tanstack/react-query";

function LikePost({ post }) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (liked) => {
      const response = await fetch(
        `/api/posts/${post.id}/like`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ liked })
        }
      );

      if (!response.ok) {
        throw new Error("Unable to update like");
      }

      return response.json();
    },

    onMutate: async (liked) => {
      await queryClient.cancelQueries({
        queryKey: ["posts"]
      });

      const previousPosts = queryClient.getQueryData([
        "posts"
      ]);

      queryClient.setQueryData(["posts"], (old) =>
        old.map((item) =>
          item.id === post.id
            ? {
                ...item,
                liked,
                likes: item.likes + (liked ? 1 : -1)
              }
            : item
        )
      );

      return { previousPosts };
    },

    onError: (_error, _liked, context) => {
      queryClient.setQueryData(
        ["posts"],
        context.previousPosts
      );
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["posts"]
      });
    }
  });

  return (
    <button
      onClick={() => mutation.mutate(!post.liked)}
      disabled={mutation.isPending}
    >
      {post.liked ? "Unlike" : "Like"}
    </button>
  );
}
```

**Interview answer:**

Optimistic updates improve perceived performance by updating the UI before the server confirms the operation. I save the previous cache, update it immediately, roll back on failure, and invalidate the query after completion to synchronize with the server.

## **8. How would you handle an expired authentication token?**

**Scenario:** A user logs into a banking application. After some time, their access token expires while they are using the application.

**Problem:**

The API returns:

```plaintext
401 Unauthorized
```

The application should refresh the token instead of immediately forcing the user to log in again.

**Solution: Token refresh flow**

```plaintext

User makes API request
        |
        v
API returns 401
        |
        v
Check whether refresh is possible
        |
        v
Call refresh-token API
        |
        v
Receive new access token
        |
        v
Retry original API request
        |
        v
Success → Update UI
        |
        v
Refresh failed → Logout user

```

Example:

```javascript
let refreshPromise = null;

async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include"
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Session expired");
        }

        return response.json();
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

async function apiFetch(url, options = {}) {
  let response = await fetch(url, {
    ...options,
    credentials: "include"
  });

  if (response.status === 401) {
    await refreshAccessToken();

    response = await fetch(url, {
      ...options,
      credentials: "include"
    });
  }

  return response;
}
```

The `refreshPromise` ensures simultaneous 401 responses share one token-refresh operation instead of creating multiple refresh requests.

**Important security considerations:**

* Keep refresh tokens in Secure, HttpOnly, SameSite cookies where appropriate.
* Protect cookie-authenticated requests against CSRF.
* Avoid storing sensitive authentication tokens in localStorage.
* Do not retry indefinitely if the refreshed token also fails.
* Handle refresh failure by clearing the session and redirecting to login.

**Interview answer:**

I implement a centralized API interceptor or fetch wrapper. When a 401 occurs, I refresh the access token and retry the original request. I also use a shared refresh promise to prevent multiple simultaneous token-refresh calls.

## **9. How would you prevent retrying failed POST requests from creating duplicate records?**

**Scenario:** A customer clicks Pay Now. The frontend sends a payment request, but the server times out before returning a response.

The customer clicks Pay Now again.

**Problem:**

The first request might have successfully processed the payment even though the frontend never received the response.

Retrying can create duplicate payments.

**Solution: Idempotency Key**

Generate a unique key for each logical payment operation and send it with the request.

```javascript
async function makePayment(paymentData) {
  const idempotencyKey = crypto.randomUUID();

  const response = await fetch("/api/payments", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey
    },

    body: JSON.stringify(paymentData)
  });

  if (!response.ok) {
    throw new Error("Payment failed");
  }

  return response.json();
}
```

**Important:** The idempotency key must remain the same when retrying the same payment. Generate it once per payment operation, not once per network attempt.

Backend responsibilities:

1. Receive the idempotency key.
2. Check whether that key was already processed.
3. If already processed, return the previously stored result.
4. Otherwise, process the payment.
5. Store the result against that key atomically.

**Interview answer:**

I use idempotency keys to prevent duplicate operations. The frontend generates a unique key for each logical transaction, and the backend guarantees that repeated requests with the same key do not execute the operation again. I never blindly retry non-idempotent POST requests.

## **10. How would you handle 100 dashboard widgets making API calls simultaneously?**

Advanced senior-level scenario

**Scenario:** You are developing a wealth management dashboard containing 100 widgets.

Examples:

* Customer portfolio
* Investment summary
* Account balance
* Mutual fund performance
* Stock market data
* Transaction history
* Tax reports
* Insurance details
* Retirement planning
* Financial goals

[Finance - Dashboard by Dipa Product for Dipa Inhouse on Dribbble](https://images.openai.com/static-rsc-4/KQetGh_ghZcoRc8MhMwp_RlE9lJRVO8QfBgzwipOeyu0aa3JWiVagY5hOKx4tpLuzFqBuMLDxtQWcQhYyNaWJDVPtad1pgAcvrcIxWBQqzDfYf4KHBRa7cpXM41Be5uFn1hJsqRKsLsqz82ss1p9BcDJp-84zZq0kwu9MLqucAc?purpose=inline)

**Problem:**

If all 100 components independently make API requests:

* Browser network congestion.
* Backend API overload.
* Increased page loading time.
* Excessive React rendering.
* Duplicate requests.
* Poor user experience.

### **Solution 1: Use a dashboard aggregation API**

Instead of calling 100 individual endpoints, ask the backend to provide a consolidated dashboard response.

```javascript
function Dashboard() {
  const {
    data,
    loading,
    error
  } = useFetch("/api/dashboard/summary");

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <div>
      <PortfolioWidget data={data.portfolio} />

      <InvestmentWidget data={data.investments} />

      <TransactionWidget data={data.transactions} />

      <InsuranceWidget data={data.insurance} />
    </div>
  );
}
```

The backend can aggregate data from multiple services and return a single response.

### **Solution 2: Parallel API calls**

If independent APIs are required, use `Promise.allSettled()` so one failed widget doesn't prevent other widgets from displaying.

```javascript
import { useEffect, useState } from "react";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchDashboard() {
      const endpoints = [
        "portfolio",
        "investments",
        "transactions",
        "insurance"
      ];

      try {
        const results = await Promise.allSettled(
          endpoints.map(async (endpoint) => {
            const response = await fetch(
              `/api/${endpoint}`,
              { signal: controller.signal }
            );

            if (!response.ok) {
              throw new Error(`${endpoint} API failed`);
            }

            return response.json();
          })
        );

        if (controller.signal.aborted) return;

        const result = {};

        endpoints.forEach((endpoint, index) => {
          const item = results[index];

          result[endpoint] =
            item.status === "fulfilled"
              ? item.value
              : null;
        });

        setDashboardData(result);

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchDashboard();

    return () => controller.abort();

  }, []);

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <div>
      {dashboardData.portfolio && (
        <PortfolioWidget data={dashboardData.portfolio} />
      )}

      {dashboardData.investments && (
        <InvestmentWidget data={dashboardData.investments} />
      )}

      {dashboardData.transactions && (
        <TransactionWidget data={dashboardData.transactions} />
      )}

      {dashboardData.insurance && (
        <InsuranceWidget data={dashboardData.insurance} />
      )}
    </div>
  );
}
```

### **Solution 3: Limit concurrent API requests**

When you genuinely need many independent requests, don't start all 100 simultaneously.

A simple concurrency limiter:

```javascript
async function runWithConcurrency(tasks, limit = 5) {
  const results = new Array(tasks.length);
  let nextIndex = 0;

  async function worker() {
    while (true) {
      const index = nextIndex++;

      if (index >= tasks.length) return;

      results[index] = await tasks[index]();
    }
  }

  const workers = Array.from(
    { length: Math.min(limit, tasks.length) },
    () => worker()
  );

  await Promise.all(workers);

  return results;
}
```

Usage:

```javascript
const tasks = endpoints.map((endpoint) => {
  return () => fetch(`/api/${endpoint}`).then((res) => {
    if (!res.ok) throw new Error("API failed");
    return res.json();
  });
});

const results = await runWithConcurrency(tasks, 5);
```

This executes at most five tasks concurrently.

### **Solution 4: Use lazy loading**

Load important dashboard widgets first and defer less important widgets.

```javascript
import React, { lazy, Suspense } from "react";

const PortfolioWidget = lazy(
  () => import("./PortfolioWidget")
);

const TaxWidget = lazy(
  () => import("./TaxWidget")
);

function Dashboard() {
  return (
    <div>
      <PortfolioWidget />

      <Suspense fallback={<p>Loading tax widget...</p>}>
        <TaxWidget />
      </Suspense>
    </div>
  );
}
```

For actual on-demand loading, combine lazy imports with visibility-based rendering or route-based loading.

### **Solution 5: Use caching and virtualization**

* TanStack Query: Shared API cache and request deduplication.
* React.memo: Avoid unnecessary component rendering.
* useMemo: Cache expensive calculations.
* React.lazy: Split JavaScript bundles.
* TanStack Virtual: Render only visible rows.
* Debouncing: Reduce unnecessary search API calls.

**Interview answer:**

For a dashboard with 100 widgets, I would first evaluate whether the backend can provide an aggregation API. For independent endpoints, I would use parallel fetching with controlled concurrency, Promise.allSettled for independent failures, and TanStack Query for caching and deduplication. I would also prioritize important widgets, lazy-load less important sections, and use virtualization for large datasets.

# **11. Quick senior interview revision**

| No. | Interview question              | Main concept                |
| --- | ------------------------------- | --------------------------- |
| 1   | Simultaneous requests           | AbortController             |
| 2   | Older response overwrites newer | Request ID / cancellation   |
| 3   | Cancel requests on navigation   | useEffect cleanup           |
| 4   | Cache across components         | TanStack Query              |
| 5   | Prevent duplicate API calls     | Deduplication / idempotency |
| 6   | Pagination and infinite scroll  | IntersectionObserver        |
| 7   | Optimistic updates              | Cache update / rollback     |
| 8   | Expired authentication token    | Token refresh               |
| 9   | Duplicate POST requests         | Idempotency key             |
| 10  | 100 dashboard API calls         | Aggregation / concurrency   |

## **12. Test your senior React knowledge**

Try answering these additional scenario-based questions without looking at the answers.

**Practice questions**

5/5 revealed

**Q1. Your search API takes 3 seconds. The user types 10 characters quickly. How would you reduce unnecessary requests?**

**SUGGESTED ANSWER**

Use debounce, AbortController, and stale-response protection. For example, debounce the search input by 300ms and cancel the previous request.

Hide answer

**Q2. Two components update the same cached employee data. How do you keep them synchronized?**

**SUGGESTED ANSWER**

Use a shared TanStack Query cache with a common query key and invalidate or update that cache after mutations.

Hide answer

**Q3. Your dashboard has one API returning 500 while nine other APIs succeed. Should the entire dashboard fail?**

**SUGGESTED ANSWER**

No. Use Promise.allSettled or independently managed queries so successful widgets render while the failed widget displays its own error state.

Hide answer

**Q4. The user changes filters while an earlier API request is still running. How do you handle it?**

**SUGGESTED ANSWER**

Cancel the old request with AbortController or let TanStack Query manage cancellation using its AbortSignal. Ensure stale results cannot update the current view.

Hide answer

**Q5. A payment request times out, but the payment may have succeeded on the server. What should happen next?**

**SUGGESTED ANSWER**

Do not blindly send a new payment. Retry or check the transaction using the same idempotency key and let the backend return the original transaction result.

Hide answer

**My recommendation for your senior React interview preparation:** Focus particularly on request cancellation, race conditions, caching, optimistic updates, token refresh, and handling large dashboards. These topics demonstrate practical architecture and problem-solving skills beyond basic React Hooks.
