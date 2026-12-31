***common pitfalls when doing data fetching in React?.md***

Common pitfalls when doing data fetching in React include not handling loading and error states, leaking requests by not aborting them on unmount, ignoring race conditions when props or query params change, fetching during render (which loops), and triggering request waterfalls. In modern React (18+), use AbortController for cleanup, account for StrictMode's intentional double-invoke in development, and prefer purpose-built libraries like TanStack Query, SWR, or RTK Query for caching and deduplication. React 19's use() hook plus Suspense, and Server Components, are now the recommended way to read promises in components.

**Common pitfalls when doing data fetching in React**
**Not handling loading and error states**
When fetching data, it's crucial to manage the different states of the request: loading, success, and error. Failing to do so can lead to a poor user experience.

```js
import { useEffect, useState } from "react";

function MyComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://api.example.com/data")
      .then((response) => response.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  return <div>{JSON.stringify(data)}</div>;
}
```

**Not aborting in-flight requests on unmount**
If a component unmounts (or its effect re-runs) before a fetch resolves, calling setState afterwards is wasted work and previously triggered React's "state update on unmounted component" warning. Since React 18, the recommended fix is AbortController — it both stops the network request and prevents the resolve handler from running.

```js
import { useEffect, useState } from "react";

function MyComponent() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://api.example.com/data", { signal: controller.signal })
      .then((response) => response.json())
      .then((data) => setData(data))
      .catch((error) => {
        if (error.name !== "AbortError") setError(error);
      });

    return () => controller.abort();
  }, []);

  // ...
}
```

The older let isMounted = true flag pattern still works, but it doesn't cancel the network request and doesn't help with race conditions — prefer AbortController.
**Race conditions when props or query params change**
If a fetch depends on a prop (such as a user ID) and the prop changes before the previous request resolves, responses can arrive out of order and the stale one can overwrite the fresh one. Aborting the previous request on cleanup handles this for free:

```js
import { useEffect, useState } from "react";

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/users/${userId}`, { signal: controller.signal })
      .then((response) => response.json())
      .then((data) => setUser(data))
      .catch((error) => {
        if (error.name !== "AbortError") console.error(error);
      });

    return () => controller.abort();
  }, [userId]);

  // ...
}
```

**Forgetting StrictMode's intentional double-invoke**
In development with <StrictMode>, React intentionally mounts, unmounts, and remounts every component, which fires effects twice. If your fetch has visible side effects (logging, analytics, POSTs) you may notice duplicates in dev — this is a hint that the effect needs proper cleanup, not a bug to suppress.

**Fetching data during render**
Calling fetch directly in the render body kicks off a new request on every render. If the response then triggers setState, you get an infinite re-render loop. Note that fetch().then() returns a Promise, not the resolved value — JSON.stringify(promise) will not give you what you expect.

```js
// Incorrect — fetch runs every render
function MyComponent() {
  const [data, setData] = useState(null);

  // This fires a request on every render. If `setData` is called inside,
  // each render schedules another render → infinite loop.
  fetch("https://api.example.com/data")
    .then((response) => response.json())
    .then((data) => setData(data));

  return <div>{JSON.stringify(data)}</div>;
}

// Correct — run the side effect inside useEffect
function MyComponent() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://api.example.com/data", { signal: controller.signal })
      .then((response) => response.json())
      .then((data) => setData(data));
    return () => controller.abort();
  }, []);

  return <div>{JSON.stringify(data)}</div>;
}
```

**Missing or incorrect dependencies in useEffect**
The dependency array tells React when to re-run an effect. Omitting a value the effect actually reads (such as userId) leaves you with stale data. Including a value that changes on every render (such as a freshly created object or function) will re-fire the effect on every render, which usually means a fetch loop.

// Incorrect — uses `userId` but doesn't list it; data goes stale.

```js
useEffect(() => {
  fetch(`/api/users/${userId}`)
    .then((r) => r.json())
    .then(setUser);
}, []);

// Correct
useEffect(() => {
  fetch(`/api/users/${userId}`)
    .then((r) => r.json())
    .then(setUser);
}, [userId]);
```

Let eslint-plugin-react-hooks (exhaustive-deps) catch these for you.

**Request waterfalls**
Fetching one resource, waiting for it, then fetching the next from a child component creates a serial waterfall. If the requests don't depend on each other, kick them off in parallel with Promise.all, or hoist them to a parent / loader / Server Component so they start at the same time.
**Skipping caching, deduplication, and retries**
Hand-rolled useEffect + fetch has no cache, no deduping, no retries, no background refetching, no stale-while-revalidate. For anything beyond a one-off request, reach for a dedicated library:

TanStack Query (@tanstack/react-query) — caching, dedup, retries, background refresh.
SWR — small, focused on stale-while-revalidate.
RTK Query — built on Redux Toolkit, good fit if you already use Redux

Not using React 19's use() and Suspense
In React 19, you can read a promise directly with use() and let Suspense handle the loading state. Combined with Server Components or a framework that passes promises down, this removes most of the manual useState/useEffect/loading-flag boilerplate:

```js
import { use, Suspense } from "react";

function User({ userPromise }) {
  const user = use(userPromise); // suspends until the promise resolves
  return <div>{user.name}</div>;
}

function App({ userPromise }) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <User userPromise={userPromise} />
    </Suspense>
  );
}
```

For most apps, the right place to fetch is a React Server Component (in a framework like Next.js) or a route loader — the data lives close to where it's rendered, and the client never has to coordinate the request itself.

# **Common Pitfalls When Fetching Data in React – Senior-Level Review**

Your notes cover the major problems correctly. However, there are a few important inaccuracies and missing production scenarios that are worth fixing before using this as senior React interview material.

The most important distinction is:

**Fetching data is not just making an HTTP request. It involves request lifecycle management, caching, synchronization, concurrency, error recovery, and consistency.**

## **1. Not handling loading, success, and error states**

Your example is a good starting point, but it has two missing cases:

- HTTP errors such as `404` and `500` do not automatically reject a `fetch()` Promise.
- There is no retry or empty-data handling.

For example:

```javascript
const response = await fetch("/api/users");

if (!response.ok) {
  throw new Error(`HTTP error: ${response.status}`);
}

const data = await response.json();
```

A more complete state model:

```javascript
const [status, setStatus] = useState("idle");
const [data, setData] = useState(null);
const [error, setError] = useState(null);
```

Possible states:

| Status  | UI                      |
| ------- | ----------------------- |
| idle    | Initial state           |
| loading | Loading indicator       |
| success | Data displayed          |
| empty   | No records found        |
| error   | Error message and retry |

Avoid treating an empty array as an error. An API can succeed with zero records.

## **2. Not aborting in-flight requests**

Suppose a user opens a profile page and navigates away before the API responds.

The request may continue unnecessarily.

Use `AbortController`:

```javascript
import { useEffect, useState } from "react";

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUser() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `/api/users/${userId}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const result = await response.json();

        setUser(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadUser();

    return () => controller.abort();
  }, [userId]);

  if (loading) return <p>Loading user...</p>;
  if (error) return <p role="alert">{error.message}</p>;
  if (!user) return <p>User not found.</p>;

  return <h2>{user.name}</h2>;
}
```

**Senior-level clarification:**

React 18 removed the old warning about setting state on an unmounted component. That does not mean cleanup is unnecessary.

Aborting requests helps:

- Stop unnecessary network work when supported.
- Prevent obsolete requests from updating the component.
- Avoid wasting resources after navigation.
- Handle effect dependency changes correctly.

However, aborting a client request does not guarantee that the server stopped processing it.

## **3. Race conditions when props or query parameters change**

This is one of the most important senior-level scenarios.

Imagine:

```plaintext
userId = 101 → Request A starts
userId = 102 → Request B starts
Request B completes
Request A completes later
```

Without protection, the old user data can overwrite the new user data.

Your AbortController example is a good solution for ordinary fetch requests, but a request ID provides an additional safeguard.

```javascript
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    const controller = new AbortController();
    const requestId = ++requestIdRef.current;

    async function loadUser() {
      try {
        const response = await fetch(
          `/api/users/${userId}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to load user");
        }

        const result = await response.json();

        if (requestId === requestIdRef.current) {
          setUser(result);
        }
      } catch (error) {
        if (error.name !== "AbortError" &&
            requestId === requestIdRef.current) {
          console.error(error);
        }
      }
    }

    loadUser();

    return () => controller.abort();
  }, [userId]);

  return <div>{user?.name ?? "Loading..."}</div>;
}
```

This combines cancellation with stale-response protection.

## **4. Ignoring React StrictMode behavior**

In development, React StrictMode intentionally performs additional checks.

For effects, React performs an extra setup-cleanup-setup cycle on initial mounting in development.

Conceptually:

```plaintext
Effect setup
     ↓
Effect cleanup
     ↓
Effect setup again
```

This helps identify missing cleanup and unsafe side effects.

**Common mistake:**

```javascript
useEffect(() => {
  fetch("/api/users")
    .then(response => response.json())
    .then(setUsers);
}, []);
```

During StrictMode development checks, this can produce duplicate network requests because the first request isn't cancelled.

Better:

```javascript
useEffect(() => {
  const controller = new AbortController();

  fetch("/api/users", {
    signal: controller.signal
  })
    .then(response => {
      if (!response.ok) {
        throw new Error("Request failed");
      }

      return response.json();
    })
    .then(setUsers)
    .catch(error => {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    });

  return () => controller.abort();
}, []);
```

**Important interview point:** Don't disable StrictMode or add a `hasFetched` ref just to hide duplicate development requests. Make effects safe to restart.

For mutations such as creating an order or making a payment, trigger the operation from the appropriate user action or framework action, and use backend idempotency where needed.

## **5. Fetching data during render**

Incorrect:

```javascript
function Users() {
  const [users, setUsers] = useState([]);

  fetch("/api/users")
    .then(response => response.json())
    .then(setUsers);

  return <div>{users.length}</div>;
}
```

Why is it wrong?

1. React executes the component.
2. A fetch starts.
3. The response updates state.
4. React renders again.
5. Another fetch starts.

This can cause repeated requests and rendering loops.

Correct approach for a simple client-side fetch:

```javascript
function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      const response = await fetch("/api/users", {
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();

      setUsers(data);
    }

    loadUsers().catch(error => {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    });

    return () => controller.abort();
  }, []);

  return <div>{users.length} users</div>;
}
```

One nuance: modern React also supports Suspense-compatible data reading through `use()` and framework-integrated data fetching. The problem is starting arbitrary side effects during ordinary component rendering, not reading a properly managed cached Promise.

## **6. Missing or incorrect&#x20;**`useEffect`**&#x20;dependencies**

Incorrect:

```javascript
useEffect(() => {
  fetch(`/api/users/${userId}`);
}, []);
```

Here, `userId` is read but missing from the dependency list.

If the user ID changes, the effect won't fetch the new user.

Correct:

```javascript
useEffect(() => {
  fetch(`/api/users/${userId}`);
}, [userId]);
```

Another common issue is creating objects inside the component:

```javascript
const filters = {
  status: "active"
};

useEffect(() => {
  fetchUsers(filters);
}, [filters]);
```

Because `filters` is a new object on every render, the effect can repeatedly execute.

Prefer:

```javascript
useEffect(() => {
  fetchUsers({ status: "active" });
}, []);
```

Or, if the filter values are dynamic, depend on their primitive values:

```javascript
useEffect(() => {
  fetchUsers({ status, department });
}, [status, department]);
```

Use `eslint-plugin-react-hooks` to detect missing dependencies.

## **7. Request waterfalls**

Consider a dashboard that needs three independent API responses:

```plaintext
Fetch User
   ↓
Fetch Transactions
   ↓
Fetch Notifications
```

If these requests don't depend on each other, sequential fetching wastes time.

Use `Promise.all()`:

```javascript
async function loadDashboard() {
  const [user, transactions, notifications] =
    await Promise.all([
      fetch("/api/user").then(r => r.json()),
      fetch("/api/transactions").then(r => r.json()),
      fetch("/api/notifications").then(r => r.json())
    ]);

  return {
    user,
    transactions,
    notifications
  };
}
```

For independent requests, this allows them to run concurrently.

However, `Promise.all()` rejects when one request rejects. If each section should succeed or fail independently, use `Promise.allSettled()`.

```javascript
const results = await Promise.allSettled([
  fetch("/api/user").then(r => r.json()),
  fetch("/api/transactions").then(r => r.json()),
  fetch("/api/notifications").then(r => r.json())
]);
```

A further optimization is to move data fetching closer to the route loader or server when possible.

## **8. Skipping caching, deduplication, and retries**

A basic `useEffect` fetch does not automatically provide:

- Response caching.
- Request deduplication.
- Background refetching.
- Retry policies.
- Cache invalidation.
- Pagination management.
- Stale-while-revalidate behavior.

For larger applications, consider a dedicated data-fetching library.

| Library        | Best use case                                        |
| -------------- | ---------------------------------------------------- |
| TanStack Query | Server-state caching, retries, background refetching |
| SWR            | Lightweight stale-while-revalidate fetching          |
| RTK Query      | Applications already using Redux Toolkit             |

Example using TanStack Query:

```javascript
import { useQuery } from "@tanstack/react-query";

function Users() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ["users"],
    queryFn: async ({ signal }) => {
      const response = await fetch("/api/users", {
        signal
      });

      if (!response.ok) {
        throw new Error("Unable to fetch users");
      }

      return response.json();
    },
    staleTime: 60_000
  });

  if (isLoading) return <p>Loading...</p>;

  if (isError) {
    return (
      <div>
        <p>{error.message}</p>
        <button onClick={() => refetch()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <ul>
      {data.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

The query key identifies the cached data. The `signal` allows the query library to cancel the request when appropriate.

## **9. Misunderstanding React 19&#x20;**`use()`**&#x20;and Suspense**

Your notes say:

> React 19's use() hook plus Suspense is now the recommended way to read promises in components.

This needs qualification.

React 19 supports `use(Promise)` for reading a Promise during rendering, but it is not a universal replacement for `useEffect` or data-fetching libraries.

Example:

```javascript
import { use, Suspense } from "react";

function User({ userPromise }) {
  const user = use(userPromise);

  return <h2>{user.name}</h2>;
}

function App({ userPromise }) {
  return (
    <Suspense fallback={<p>Loading user...</p>}>
      <User userPromise={userPromise} />
    </Suspense>
  );
}
```

Important requirements:

- The Promise should have a stable identity and be managed by an appropriate cache or framework.
- Creating a fresh Promise on every render can cause repeated suspension.
- Suspense handles the pending state, not ordinary error UI.
- Use an Error Boundary or framework-supported error handling for rejected Promises.

### **Where should data fetching happen?**

| Approach             | Suitable situation                     |
| -------------------- | -------------------------------------- |
| `useEffect` + fetch  | Simple client-side requests            |
| TanStack Query / SWR | Client-side server-state management    |
| Route loaders        | Data needed before displaying a route  |
| Server Components    | Data that can be fetched on the server |
| `use()` + Suspense   | Reading supported Promise resources    |
| Server Actions       | Mutations and server-side operations   |

Server Components are framework-dependent, not a feature automatically enabled in every React application.

## **10. Additional pitfalls missing from your notes**

These are particularly important in senior interviews.

### **A. Not checking HTTP status codes**

`fetch()` rejects for network-level failures, but not for ordinary HTTP errors such as 404 or 500.

Always check:

```javascript
if (!response.ok) {
  throw new Error(`HTTP ${response.status}`);
}
```

### **B. Not handling pagination**

Fetching 100,000 records in one request is usually a bad design.

Prefer server-side pagination:

```plaintext
GET /api/transactions?page=1&limit=50
GET /api/transactions?page=2&limit=50
```

For frequently changing datasets, cursor-based pagination can provide more stable navigation than page numbers.

### **C. Not handling authentication expiration**

An API may return 401 or 403.

Your application should distinguish:

- 401: Authentication required or expired.
- 403: Authenticated but not authorized.

Do not blindly retry unauthorized requests.

### **D. Not handling duplicate submissions**

A user clicks Submit five times quickly.

For mutations, use:

- Loading state.
- Appropriate UI protection against repeated submissions.
- Backend idempotency keys for operations that must not execute twice.

A disabled button alone does not guarantee backend correctness.

### **E. Not considering stale cached data**

A user updates a transaction, but the dashboard continues showing the old transaction list.

You need a cache invalidation or update strategy.

For example, with TanStack Query:

```javascript
const queryClient = useQueryClient();

const mutation = useMutation({
  mutationFn: updateTransaction,

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["transactions"]
    });
  }
});
```

### **F. Not distinguishing client cancellation from server cancellation**

If the browser aborts an API request, the server may already have processed it.

This is especially important for:

- Booking seats.
- Creating orders.
- Payments.
- Financial transactions.

Use server-side operation IDs, idempotency, and status reconciliation.

## **11. Ten senior-level interview scenarios**

| #   | Scenario                                        | Expected solution                                   |
| --- | ----------------------------------------------- | --------------------------------------------------- |
| 1   | Two API calls finish out of order               | Request IDs and cancellation                        |
| 2   | Component unmounts during fetch                 | AbortController and cleanup                         |
| 3   | API returns 500                                 | Check `response.ok`, error state                    |
| 4   | API returns an empty array                      | Show an empty state                                 |
| 5   | Three independent APIs are required             | Promise.all                                         |
| 6   | API is called repeatedly by multiple components | Shared query cache and deduplication                |
| 7   | User submits five times                         | UI protection and backend idempotency               |
| 8   | User changes filters quickly                    | Debouncing, cancellation, latest-request protection |
| 9   | API succeeds but response is lost               | Reconcile with backend using operation ID           |
| 10  | Data changes on another device                  | Refetching, invalidation, or real-time updates      |

## **12. Important scenario: Search API with rapidly changing input**

This combines several concepts: debouncing, cancellation, stale-response protection, and loading state.

```javascript
import { useEffect, useRef, useState } from "react";

function SearchUsers() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const requestIdRef = useRef(0);

  useEffect(() => {
    if (!query.trim()) {
      setUsers([]);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    const requestId = ++requestIdRef.current;

    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `/api/users?q=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Search request failed");
        }

        const result = await response.json();

        if (requestId === requestIdRef.current) {
          setUsers(result);
        }
      } catch (err) {
        if (
          err.name !== "AbortError" &&
          requestId === requestIdRef.current
        ) {
          setError(err.message);
        }
      } finally {
        if (
          !controller.signal.aborted &&
          requestId === requestIdRef.current
        ) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <div>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search users..."
      />

      {loading && <p>Searching...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && query.trim() &&
        users.length === 0 && (
          <p>No users found.</p>
        )}

      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

This is a useful interview example because it combines four common requirements:

1. Debounce: avoid requesting on every keystroke.
2. AbortController: cancel obsolete requests.
3. Request ID: reject stale responses.
4. Loading and error states: provide appropriate feedback.

## **13. Interview-ready summary**

A strong senior React Developer answer:

"Common data-fetching problems include missing loading and error states, unhandled HTTP errors, memory/resource waste from uncleaned requests, race conditions, incorrect effect dependencies, and request waterfalls. I use AbortController for cancellation, request IDs when latest-response protection is needed, and Promise.all for independent requests. For larger applications, I prefer TanStack Query or RTK Query for caching, deduplication, retries, and invalidation. For mutations, I also consider idempotency and backend consistency. With React 19, I can use Suspense and `use()` where the framework or data source supports them, but I don't treat them as universal replacements for data-fetching libraries."

**My recommendation for interview preparation:** Focus especially on race conditions, StrictMode, cancellation, caching, and duplicate mutations. These are the topics that distinguish a developer who can make an API call from a senior developer who can design reliable data flows.
