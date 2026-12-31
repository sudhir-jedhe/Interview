In React, we can fetch API data **without using&#x20;**`useEffect()` in several ways. The best approach depends on when you want to fetch data and how you manage loading, errors, caching, and re-fetching.

Here are 7 approaches, with senior React interview considerations.

## **1. Using&#x20;**`use()`**&#x20;hook (React 19)**

React 19 provides the `use()` API to read a Promise during rendering.

```javascript
import { use, Suspense } from "react";

function fetchUsers() {
  return fetch("https://jsonplaceholder.typicode.com/users").then((res) => {
    if (!res.ok) throw new Error("Failed to fetch");
    return res.json();
  });
}

const usersPromise = fetchUsers();

function Users() {
  const users = use(usersPromise);

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <Suspense fallback={<p>Loading users...</p>}>
      <Users />
    </Suspense>
  );
}
```

**Important:**

- `use()` can read a Promise.
- Suspense handles the pending state.
- Error Boundary handles rejected promises.
- Keep the Promise stable; don't create a new Promise on every render.

## **2. Using React Router Loader**

Best for fetching data before rendering a route.

```javascript
import {
  createBrowserRouter,
  RouterProvider,
  useLoaderData,
} from "react-router-dom";

async function usersLoader() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!response.ok) {
    throw new Response("Failed to fetch users", {
      status: response.status,
    });
  }

  return response.json();
}

function Users() {
  const users = useLoaderData();

  return users.map((user) => <p key={user.id}>{user.name}</p>);
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Users />,
    loader: usersLoader,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
```

**Advantages:**

- Fetch before route rendering.
- Supports navigation-level loading and errors.
- Supports request cancellation through the loader's request signal.

## **3. Using TanStack Query (React Query)**

One of the best approaches for production applications.

```javascript
import {
  useQuery,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

const queryClient = new QueryClient();

function Users() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );

      if (!response.ok) {
        throw new Error("API failed");
      }

      return response.json();
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>{error.message}</p>;

  return data.map((user) => <p key={user.id}>{user.name}</p>);
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Users />
    </QueryClientProvider>
  );
}
```

Notice that `useQuery()` internally manages fetching and subscriptions without requiring you to write `useEffect()`.

**Advantages:**

- Caching.
- Automatic refetching.
- Retry mechanism.
- Request deduplication.
- Background updates.
- Stale data management.

## **4. Using SWR**

Another popular data-fetching library.

```javascript
import useSWR from "swr";

const fetcher = (url) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error("API failed");
    return res.json();
  });

function Users() {
  const { data, error, isLoading } = useSWR(
    "https://jsonplaceholder.typicode.com/users",
    fetcher,
  );

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong</p>;

  return data.map((user) => <p key={user.id}>{user.name}</p>);
}
```

## **5. Using Event Handlers**

Fetch data when a user performs an action, such as clicking a button.

```javascript
import { useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchUsers() {
    try {
      setLoading(true);

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );

      if (!response.ok) throw new Error("API failed");

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button onClick={fetchUsers}>Fetch Users</button>

      {loading && <p>Loading...</p>}

      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </>
  );
}
```

Useful for:

- Search buttons.
- Form submissions.
- Manual refresh.
- User-triggered operations.

## **6. Using Server Components (Next.js)**

In React Server Components, you can fetch data directly inside an async server component.

```javascript
async function Users() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  const users = await response.json();

  return (
    <div>
      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default Users;
```

**Advantages:**

- No client-side `useEffect`.
- Data fetching happens on the server.
- Can reduce client-side JavaScript.
- Server-only credentials can remain on the server.

Note: This is for frameworks supporting React Server Components, such as Next.js.

## **7. Using Redux Toolkit Query (RTK Query)**

Useful when your application already uses Redux Toolkit.

```javascript
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const usersApi = createApi({
  reducerPath: "usersApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com/",
  }),

  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => "users",
    }),
  }),
});

export const { useGetUsersQuery } = usersApi;
```

Component:

```javascript
function Users() {
  const { data = [], isLoading, error } = useGetUsersQuery();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>API Error</p>;

  return data.map((user) => <p key={user.id}>{user.name}</p>);
}
```

## **Comparison: Which approach should we use?**

| Approach            | Best use case                         |
| ------------------- | ------------------------------------- |
| React `use()`       | Promise-based rendering with Suspense |
| React Router Loader | Route-level fetching                  |
| TanStack Query      | Production server-state management    |
| SWR                 | Lightweight server-state management   |
| Event Handler       | User-triggered API calls              |
| Server Components   | Server-side data fetching             |
| RTK Query           | Redux-based applications              |

## **Senior React interview questions**

These are important follow-up questions:

1. Why should we not call `fetch()` directly inside the component body?
2. What happens if we create a new Promise on every render when using React 19 `use()`?
3. How does TanStack Query avoid duplicate API requests?
4. How do we prevent stale API responses from updating the UI?
5. How does Suspense handle pending Promises?
6. What's the difference between `use()` and `useEffect()`?
7. Can we fetch data inside `useMemo()`?
8. How do we cancel an API request when a component unmounts?
9. What's the difference between client-side fetching and React Server Components?
10. How do we handle dependent API calls without `useEffect()`?

**My recommendation for senior React interviews:** Understand React Router loaders, React 19 `use()`, TanStack Query, and RTK Query deeply. These demonstrate different approaches to server-state management and data-fetching architecture.

# **Senior React Interview: API Fetching Without&#x20;**`useEffect()`

These 10 questions cover React rendering, Promise lifecycle, Suspense, caching, race conditions, cancellation, and server-state management.

Let's understand each with practical examples and interview-ready answers.

## **1. Why should we not call&#x20;**`fetch()`**&#x20;directly inside the component body?**

**Answer:** Because React components can render multiple times. Calling `fetch()` inside the component body starts a new API request on every render.

### **Incorrect approach**

```javascript
function Users() {
  const [count, setCount] = useState(0);

  fetch("/api/users")
    .then((res) => res.json())
    .then((data) => console.log(data));

  return <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>;
}
```

Every state update causes another render and another API request.

**Problems:**

- Duplicate API requests.
- Unnecessary network traffic.
- Race conditions.
- Difficult loading and error management.
- Potential infinite rendering if fetching causes state updates.

### **Better approaches**

- Use event handlers for user-triggered requests.
- Use TanStack Query for client-side server state.
- Use React Router loaders for route data.
- Use stable Promises with Suspense and `use()`.
- Use Server Components for server-side fetching.

**Interview takeaway:** Rendering should remain pure. Don't trigger uncontrolled side effects during rendering.

## **2. What happens if we create a new Promise on every render when using React 19&#x20;**`use()`**?**

**Answer:** React receives a different Promise on each render. If the Promise is pending, React suspends and retries rendering. The retry may create another Promise, potentially causing repeated requests or an endless loading state.

### **Incorrect approach**

```javascript
import { use, Suspense } from "react";

function Users() {
  const users = use(fetch("/api/users").then((res) => res.json()));

  return users.map((user) => <p key={user.id}>{user.name}</p>);
}

function App() {
  return (
    <Suspense fallback="Loading...">
      <Users />
    </Suspense>
  );
}
```

### **Correct approach: Stable Promise**

```javascript
import { use, Suspense } from "react";

const usersPromise = fetch("/api/users").then((res) => {
  if (!res.ok) throw new Error("API failed");
  return res.json();
});

function Users() {
  const users = use(usersPromise);

  return users.map((user) => <p key={user.id}>{user.name}</p>);
}

function App() {
  return (
    <Suspense fallback="Loading...">
      <Users />
    </Suspense>
  );
}
```

**Important:** For parameter-dependent requests, create and cache the Promise outside the component or use a supported data-fetching framework. A module-level Promise is only suitable when the request is intended to be shared.

## **3. How does TanStack Query avoid duplicate API requests?**

**Answer:** TanStack Query uses a query cache and query keys to identify requests.

When multiple components request the same query while it is already in flight, they can share the same Promise.

### **Example**

```javascript
function UserOne() {
  const { data } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  return <div>{data?.length}</div>;
}

function UserTwo() {
  const { data } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  return <div>{data?.length}</div>;
}
```

Both components use the same query key:

```javascript
["users"];
```

TanStack Query can deduplicate the simultaneous request.

### **How it works**

**Component A + Component B**

**Query Cache**

Same query key

**One in-flight Promise**

**API response shared by both components**

Important concepts:

- `queryKey`: Identifies the query.
- `staleTime`: Controls how long data is considered fresh.
- `gcTime`: Controls when inactive cached data can be garbage-collected.
- `refetch`: Manually requests fresh data.

**Interview follow-up:** Does the same query key always mean only one network request?

No. Simultaneous requests can be deduplicated, but stale queries may refetch on mount, focus, reconnect, or explicit invalidation.

## **4. How do we prevent stale API responses from updating the UI?**

**Answer:** Use request cancellation, request identification, or a data-fetching library that handles these concerns.

Consider an autocomplete search:

1. User searches `react`.
2. API request A starts.
3. User searches `redux`.
4. API request B starts.
5. B finishes first.
6. A finishes later.

Without protection, the old `react` response could overwrite the latest `redux` results.

### **Solution 1: AbortController + request ID**

```javascript
import { useRef, useState } from "react";

function SearchUsers() {
  const [users, setUsers] = useState([]);
  const requestId = useRef(0);
  const controller = useRef(null);

  async function search(query) {
    const id = ++requestId.current;

    controller.current?.abort();

    const abortController = new AbortController();
    controller.current = abortController;

    try {
      const response = await fetch(
        `/api/users?q=${encodeURIComponent(query)}`,
        { signal: abortController.signal },
      );

      if (!response.ok) throw new Error("API failed");

      const data = await response.json();

      // Only latest request can update state
      if (id === requestId.current) {
        setUsers(data);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }

  return (
    <div>
      <input
        onChange={(e) => search(e.target.value)}
        placeholder="Search users"
      />

      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}
```

### **Why use both AbortController and request ID?**

| Mechanism       | Responsibility                                |
| --------------- | --------------------------------------------- |
| AbortController | Attempts to cancel unnecessary network work   |
| Request ID      | Prevents outdated results from updating state |

Even if a request cannot be cancelled or has already completed, the request ID protects the UI.

**Interview takeaway:** Cancellation and stale-response protection solve related but different problems.

## **5. How does Suspense handle pending Promises?**

**Answer:** Suspense displays a fallback UI when a child component suspends while waiting for a resource.

Example:

```javascript
import { Suspense, use } from "react";

const userPromise = fetch("/api/users").then((res) => {
  if (!res.ok) throw new Error("Failed");
  return res.json();
});

function Users() {
  const users = use(userPromise);

  return users.map((user) => <p key={user.id}>{user.name}</p>);
}

function App() {
  return (
    <Suspense fallback={<p>Loading users...</p>}>
      <Users />
    </Suspense>
  );
}
```

### **Internal flow**

**React renders Users**

**use(userPromise)**

Pending

**Suspense fallback**

Loading...

Resolved

**Render content**

Users list

There are three important outcomes:

| Promise state | React behavior                        |
| ------------- | ------------------------------------- |
| Pending       | Shows Suspense fallback               |
| Fulfilled     | Renders component with resolved value |
| Rejected      | Propagates error to an Error Boundary |

**Important interview point:** Suspense does not automatically fetch data. It coordinates rendering with a Suspense-enabled data source.

## **6. What's the difference between&#x20;**`use()`**&#x20;and&#x20;**`useEffect()`**?**

| Feature           | `use()`                                    | `useEffect()`                     |
| ----------------- | ------------------------------------------ | --------------------------------- |
| Purpose           | Read resources such as Promises or Context | Synchronize with external systems |
| Execution         | During rendering                           | After commit                      |
| Suspense          | Supports suspension                        | Does not suspend rendering        |
| Promise           | Can read Promise value                     | Can start async work manually     |
| Conditional usage | Can be used conditionally                  | Cannot be called conditionally    |
| Cleanup           | Not an effect cleanup API                  | Supports cleanup                  |
| Dependency array  | No                                         | Yes                               |

### **Example:&#x20;**`useEffect()`

```javascript
function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then(setUsers);
  }, []);

  return <div>{users.length}</div>;
}
```

### **Example:&#x20;**`use()`

```javascript
const usersPromise = fetch("/api/users").then((res) => res.json());

function Users() {
  const users = use(usersPromise);

  return <div>{users.length}</div>;
}
```

**When to use what?**

- `use()`: Reading a Promise or Context during rendering.
- `useEffect()`: Subscribing to WebSockets, synchronizing external systems, browser APIs, and other post-commit side effects.

One important distinction: `use()` is not a general replacement for `useEffect()`.

## **7. Can we fetch data inside&#x20;**`useMemo()`**?**

**Answer: No, we should not use&#x20;**`useMemo()`**&#x20;for API fetching.**

`useMemo()` is intended to cache the result of a pure calculation, not to perform side effects.

### **Incorrect approach**

```javascript
function Users() {
  const users = useMemo(() => {
    return fetch("/api/users").then((res) => res.json());
  }, []);

  return <div>Users loaded</div>;
}
```

Problems:

- `useMemo()` does not wait for the Promise.
- It does not manage loading or errors.
- React may discard memoized values.
- It is not a request lifecycle management mechanism.

### **Correct use of&#x20;**`useMemo()`

```javascript
function Users({ users }) {
  const activeUsers = useMemo(() => {
    return users.filter((user) => user.active);
  }, [users]);

  return activeUsers.map((user) => <p key={user.id}>{user.name}</p>);
}
```

Here, `useMemo()` caches an expensive calculation.

**Interview takeaway:**

- `useMemo()` → Cache calculations.
- `useCallback()` → Cache function references.
- `useEffect()` → Synchronize external systems.
- `use()` → Read resources during rendering.

## **8. How do we cancel an API request when a component unmounts?**

**Answer:** Use `AbortController` to cancel an in-flight fetch request.

When using `useEffect()`, return a cleanup function.

### **Traditional approach**

```javascript
function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const response = await fetch("/api/users", {
          signal: controller.signal,
        });

        if (!response.ok) throw new Error("Failed");

        const data = await response.json();
        setUsers(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    loadUsers();

    return () => controller.abort();
  }, []);

  return <div>{users.length}</div>;
}
```

### **Without&#x20;**`useEffect()`**: TanStack Query**

TanStack Query provides an `AbortSignal` to the query function.

```javascript
function Users() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["users"],

    queryFn: async ({ signal }) => {
      const response = await fetch("/api/users", {
        signal,
      });

      if (!response.ok) throw new Error("Failed");

      return response.json();
    },
  });

  if (isLoading) return <p>Loading...</p>;

  return data.map((user) => <p key={user.id}>{user.name}</p>);
}
```

When the query becomes inactive and is cancelled under the applicable conditions, TanStack Query can abort the request if the query function consumes the signal.

**Senior interview follow-up:**

What if the API does not support cancellation?

You cannot necessarily stop the server from processing the request. However, you can ignore outdated results using request IDs or query lifecycle management.

## **9. What's the difference between client-side fetching and React Server Components?**

**Answer:** The main difference is where the API request executes and where the data is rendered.

### **Client-side fetching**

The browser makes the API request.

```javascript
function Users() {
  const { data, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  if (isLoading) return <p>Loading...</p>;

  return data.map((user) => <p key={user.id}>{user.name}</p>);
}
```

### **Server Component fetching**

The server fetches the data before returning the rendered component.

```javascript
async function Users() {
  const response = await fetch("https://api.example.com/users");

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  const users = await response.json();

  return (
    <div>
      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}
```

### **Comparison**

| Feature            | Client Component | Server Component          |
| ------------------ | ---------------- | ------------------------- |
| Execution          | Browser          | Server                    |
| API request        | Browser          | Server                    |
| `useEffect`        | Supported        | Not supported             |
| `useState`         | Supported        | Not supported             |
| Browser APIs       | Supported        | Not directly              |
| Secret credentials | Never expose     | Can remain server-side    |
| Initial rendering  | May show loading | Can include fetched data  |
| Interactivity      | Supported        | Requires Client Component |

**Important:** Server Components are not simply client components with `useEffect()` removed. They have a different execution model.

## **10. How do we handle dependent API calls without&#x20;**`useEffect()`**?**

Consider this scenario:

- API 1: Fetch countries.
- API 2: Fetch states using selected country ID.
- API 3: Fetch cities using selected state ID.

We need dependent API calls.

There are two good approaches.

### **Approach 1: TanStack Query with&#x20;**`enabled`

```javascript
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

function fetchCountries() {
  return fetch("/api/countries").then((res) => res.json());
}

function fetchStates(countryId) {
  return fetch(`/api/states/${countryId}`).then((res) => res.json());
}

function fetchCities(stateId) {
  return fetch(`/api/cities/${stateId}`).then((res) => res.json());
}

function LocationForm() {
  const [countryId, setCountryId] = useState("");
  const [stateId, setStateId] = useState("");

  // API 1
  const countriesQuery = useQuery({
    queryKey: ["countries"],
    queryFn: fetchCountries,
  });

  // API 2: Runs only when countryId exists
  const statesQuery = useQuery({
    queryKey: ["states", countryId],
    queryFn: () => fetchStates(countryId),
    enabled: !!countryId,
  });

  // API 3: Runs only when stateId exists
  const citiesQuery = useQuery({
    queryKey: ["cities", stateId],
    queryFn: () => fetchCities(stateId),
    enabled: !!stateId,
  });

  return (
    <>
      <select
        value={countryId}
        onChange={(e) => {
          setCountryId(e.target.value);
          setStateId("");
        }}
      >
        <option value="">Select country</option>

        {countriesQuery.data?.map((country) => (
          <option key={country.id} value={country.id}>
            {country.name}
          </option>
        ))}
      </select>

      <select
        value={stateId}
        onChange={(e) => setStateId(e.target.value)}
        disabled={!countryId}
      >
        <option value="">Select state</option>

        {statesQuery.data?.map((state) => (
          <option key={state.id} value={state.id}>
            {state.name}
          </option>
        ))}
      </select>

      <select disabled={!stateId}>
        <option value="">Select city</option>

        {citiesQuery.data?.map((city) => (
          <option key={city.id} value={city.id}>
            {city.name}
          </option>
        ))}
      </select>
    </>
  );
}
```

**How it works:**

**API 1: Countries**

Always enabled

**Select Country**

**API 2: States**

enabled: !!countryId

**Select State**

**API 3: Cities**

enabled: !!stateId

Notice that when the country changes, we reset the state selection. This prevents cities from being fetched for an outdated state.

### **Approach 2: React Router Loader**

When the data is needed for a route, we can sequentially fetch dependent resources inside a loader.

```javascript
async function locationLoader({ request }) {
  const countriesResponse = await fetch("/api/countries", {
    signal: request.signal,
  });

  if (!countriesResponse.ok) {
    throw new Error("Countries API failed");
  }

  const countries = await countriesResponse.json();

  const countryId = new URL(request.url).searchParams.get("countryId");

  if (!countryId) {
    return { countries, states: [] };
  }

  const statesResponse = await fetch(
    `/api/states/${encodeURIComponent(countryId)}`,
    { signal: request.signal },
  );

  if (!statesResponse.ok) {
    throw new Error("States API failed");
  }

  const states = await statesResponse.json();

  return { countries, states };
}
```

This approach is useful when route navigation determines the required data.

# **Important senior-level interview revision**

Here is a quick reference for choosing the right technique.

| Scenario                         | Recommended approach     |
| -------------------------------- | ------------------------ |
| Fetch on button click            | Event handler            |
| Fetch on route navigation        | React Router Loader      |
| Shared API data and caching      | TanStack Query           |
| Redux-based application          | RTK Query                |
| Promise-based Suspense rendering | React `use()`            |
| Fetch on server                  | React Server Components  |
| WebSocket subscription           | `useEffect()`            |
| Dependent API requests           | TanStack Query `enabled` |
| Cancel in-flight requests        | AbortController          |
| Prevent stale responses          | Request ID / query keys  |

## **Practical interview challenge**

Try designing this real-world scenario:

**Financial Dashboard**

You have these APIs:

1. Fetch logged-in user details.
2. Fetch user portfolio using user ID.
3. Fetch transactions using portfolio ID.
4. Fetch transaction details when a transaction is selected.
5. Refresh portfolio data every 30 seconds.
6. Cancel unnecessary requests when the user switches portfolios.
7. Prevent older responses from overwriting newer data.
8. Show cached data while refreshing in the background.

**Implementation checklist**

0/7 completed

Design the API dependency chain.

Implement queries using TanStack Query.

Handle loading, error and empty states.

Implement request cancellation.

Handle stale responses and cache invalidation.

Implement background refetching.

Explain how you would test race conditions.

**My suggestion:** Master questions 2, 3, 4, 5 and 10 first. These test whether you understand React's rendering model, asynchronous JavaScript, caching, concurrency, and production API architecture rather than just knowing React hooks.
