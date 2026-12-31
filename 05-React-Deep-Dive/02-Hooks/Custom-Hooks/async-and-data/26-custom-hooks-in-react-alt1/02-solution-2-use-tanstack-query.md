### **Solution 2: Use TanStack Query**

```javascript
import { useQuery } from '@tanstack/react-query';

function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const response = await fetch('/api/products');

      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      return response.json();
    },
  });
}
```

Both components can call `useProducts()`. TanStack Query manages shared cached data and deduplicates concurrent requests with the same query key.

**Senior interview answer:** I avoid implementing request deduplication independently in every component. I prefer a shared server-state solution such as TanStack Query or RTK Query because it handles caching, request deduplication, retries, and invalidation.

## **2. How would you implement caching inside a data-fetching Hook?**

**Scenario:** A dashboard fetches customer information. Navigating between pages should not trigger unnecessary requests for recently fetched data.

A simple cache can use a JavaScript `Map`.

### **Implementation**

```javascript
const cache = new Map();

async function fetchWithCache(url) {
  if (cache.has(url)) {
    return cache.get(url);
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('API request failed');
  }

  const data = await response.json();

  cache.set(url, data);

  return data;
}
```

### **Important production considerations**

| Feature               | Purpose                                   |
| --------------------- | ----------------------------------------- |
| Cache key             | Identify cached data                      |
| TTL                   | Expire old data                           |
| Invalidation          | Remove outdated data                      |
| Request deduplication | Avoid concurrent duplicate requests       |
| Refetch               | Retrieve fresh data                       |
| Error handling        | Avoid permanently caching failed requests |

For example, a cache entry might expire after 60 seconds.

```javascript
const cache = new Map();

async function fetchWithCache(url) {
  const cached = cache.get(url);

  if (cached && Date.now() < cached.expiry) {
    return cached.data;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('API request failed');
  }

  const data = await response.json();

  cache.set(url, {
    data,
    expiry: Date.now() + 60_000,
  });

  return data;
}
```

**Senior-level point:** A module-level Map is a simple in-memory cache, not a complete production caching strategy. It needs policies for user-specific data, memory limits, invalidation, concurrent requests, and stale responses. For most applications, use TanStack Query or RTK Query.

## **3. How do you handle API retries and exponential backoff?**

**Scenario:** Your application calls a payment-history API, but the server temporarily returns HTTP 503.

Instead of immediately failing, you may retry transient failures with increasing delays.

### **What is exponential backoff?**

The waiting time increases after each failed attempt.

Example:

| Attempt      | Waiting time |
| ------------ | ------------ |
| First retry  | 1 second     |
| Second retry | 2 seconds    |
| Third retry  | 4 seconds    |
| Fourth retry | 8 seconds    |

In production, add random jitter to prevent many clients retrying simultaneously.

### **Implementation**

```javascript
async function fetchWithRetry(
  url,
  {
    retries = 3,
    baseDelay = 1000,
    signal,
  } = {}
) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, { signal });

      if (!response.ok) {
        // Retry only selected transient HTTP errors.
        if (![429, 500, 502, 503, 504].includes(response.status)) {
          throw new Error(`HTTP ${response.status}`);
        }

        if (attempt === retries) {
          throw new Error(`HTTP ${response.status}`);
        }
      } else {
        return await response.json();
      }
    } catch (error) {
      if (signal?.aborted) {
        throw error;
      }

      if (attempt === retries) {
        throw error;
      }

      if (error.name !== 'TypeError' &&
          !error.message.startsWith('HTTP 429') &&
          !error.message.match(/^HTTP 5/)) {
        throw error;
      }
    }

    const exponentialDelay = baseDelay * (2 ** attempt);
    const jitter = Math.random() * 300;

    await new Promise((resolve, reject) => {
      const timer = setTimeout(resolve, exponentialDelay + jitter);

      signal?.addEventListener(
        'abort',
        () => {
          clearTimeout(timer);
          reject(new DOMException('Aborted', 'AbortError'));
        },
        { once: true }
      );
    });
  }
}
```

This is an illustrative retry implementation; a production implementation should also clean up abort listeners and respect the server's `Retry-After` header for HTTP 429 or 503 responses.

### **Important interview points**

- Retry temporary network failures and selected 5xx responses.
- Do not automatically retry every 4xx response.
- Use exponential backoff with jitter.
- Respect `Retry-After`.
- Support cancellation.
- Avoid blindly retrying POST requests.

**Critical:** POST requests that create payments or orders should use backend-supported idempotency keys before retrying. Otherwise, a retry could create duplicate transactions.

## **4. How would you build a Custom Hook for infinite scrolling?**

**Scenario:** You have an e-commerce application displaying thousands of products.

Instead of loading all products at once, load 20 products initially and fetch another 20 when the user approaches the bottom.

A useful browser API for this is `IntersectionObserver`.

[Scrollify ‑ Infinite Scroll - Enable infinite scroll or Load More button with a one... | Shopify App Store](https://images.openai.com/static-rsc-4/gMCujoDwQ4xm_xULxBDBXEW8fhOrpsxS1QN8Na3HqK7QLhiDHWZvJ7OzZsh7cNVPaBq6Bgwo8O3NUGWvtsZFy1IY6VSaJ8ENFYGncFt7ZigTHvCj8tztEE5c8NjRDDxwL2EtQyrp-42fWV7JjDi_HEU-9QNM7as1i1xKXhqiL9M?purpose=inline)

### **Custom Hook implementation**

```javascript
import { useEffect, useRef, useState } from 'react';

function useInfiniteScroll(fetchPage) {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const observerRef = useRef(null);
  const loadingRef = useRef(false);

  const loadMore = async () => {
    if (loadingRef.current || !hasMore) return;

    loadingRef.current = true;
    setLoading(true);

    try {
      const result = await fetchPage(page);

      setItems(prev => [...prev, ...result.items]);
      setPage(prev => prev + 1);
      setHasMore(result.hasMore);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  };

  const lastItemRef = (node) => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    if (!node || !hasMore) return;

    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        loadMore();
      }
    });

    observerRef.current.observe(node);
  };

  useEffect(() => {
    return () => observerRef.current?.disconnect();
  }, []);

  return {
    items,
    loading,
    hasMore,
    lastItemRef,
  };
}

export default useInfiniteScroll;
```

### **Usage**

```javascript
function ProductList() {
  const fetchPage = async (page) => {
    const response = await fetch(
      `/api/products?page=${page}&limit=20`
    );

    if (!response.ok) {
      throw new Error('Unable to fetch products');
    }

    return response.json();
  };

  const {
    items,
    loading,
    hasMore,
    lastItemRef,
  } = useInfiniteScroll(fetchPage);

  return (
    <div>
      {items.map((product, index) => (
        <div
          key={product.id}
          ref={index === items.length - 1 ? lastItemRef : null}
        >
          {product.name}
        </div>
      ))}

      {loading && <p>Loading more products...</p>}
      {!hasMore && <p>No more products.</p>}
    </div>
  );
}
```

**Senior-level considerations:**

The example demonstrates the basic pattern, but production code should additionally handle:

- Initial loading and retry after failure.
- Request cancellation.
- Filter or search changes resetting the page.
- Stale responses when the query changes.
- Observer cleanup and repeated intersection events.
- Stable `fetchPage` references or appropriate dependency management.
- Duplicate records and backend pagination consistency.

For production, consider using TanStack Query's `useInfiniteQuery`, which already manages much of this behavior.

## **5. How do you prevent unnecessary re-renders in a Custom Hook?**

First, understand that **creating a Custom Hook does not automatically cause unnecessary re-renders**.

A component re-renders when its state changes, its parent renders, its consumed Context changes, or its subscribed external store changes.

### **Problem: Unnecessary object creation**

```javascript
function useUser() {
  const [user, setUser] = useState(null);

  return {
    user,
    setUser,
    isLoggedIn: Boolean(user),
  };
}
```

The returned object gets a new reference on each render.

### **Improvement**

```javascript
function useUser() {
  const [user, setUser] = useState(null);

  const isLoggedIn = Boolean(user);

  const updateUser = useCallback((newUser) => {
    setUser(newUser);
  }, []);

  return useMemo(() => ({
    user,
    updateUser,
    isLoggedIn,
  }), [user, updateUser, isLoggedIn]);
}
```

Other optimization techniques:

| Technique         | Purpose                                          |
| ----------------- | ------------------------------------------------ |
| `useMemo`         | Cache expensive calculations or stabilize values |
| `useCallback`     | Stabilize function references                    |
| `React.memo`      | Skip rendering when props are unchanged          |
| `useReducer`      | Organize complex state transitions               |
| Context splitting | Reduce unrelated Context updates                 |
| State colocation  | Keep state close to where it is needed           |

**Senior-level point:** Do not add `useMemo` and `useCallback` everywhere. Profile first and optimize when there is a measurable benefit.

## **6. What happens when a Custom Hook's dependencies change?**

Consider:

```javascript
function useUser(userId) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`/api/users/${userId}`)
      .then(response => response.json())
      .then(setUser);
  }, [userId]);

  return user;
}
```

When `userId` changes:

1. The component renders with the new `userId`.
2. React compares Effect dependencies.
3. React runs the previous Effect's cleanup, if one exists.
4. React runs the new Effect.
5. The API request executes using the new `userId`.
6. The component updates when the new state is set.

**Important:** If there is no cleanup, the previous request can still complete and overwrite the newer result. Use `AbortController` or request identity protection.

Also distinguish between these two things:

- Changing an Effect dependency triggers the Effect again.
- Changing a value returned by a Custom Hook does not automatically trigger an Effect unless that value is included in the consuming Effect's dependencies.

## **7. How do you handle dynamic initial values in **`useForm`**?**

**Scenario:** You have an edit-user form. Initially, the API returns user information after the component mounts.

For example:

```javascript
const [user, setUser] = useState(null);
```

Initially, the form has empty values. Later, the API returns:

```javascript
{
  name: 'John',
  email: 'john@example.com'
}
```

A common mistake is assuming `useState(initialValues)` automatically updates when `initialValues` changes. It does not.

### **Solution: Synchronize using **`useEffect`

```javascript
import { useEffect, useState } from 'react';

function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);

  useEffect(() => {
    setValues(initialValues);
  }, [initialValues]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setValues(initialValues);
  };

  return {
    values,
    handleChange,
    resetForm,
  };
}
```

Usage:

```javascript
function EditUser() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('/api/user/1')
      .then(response => response.json())
      .then(setUser);
  }, []);

  const form = useForm({
    name: user?.name ?? '',
    email: user?.email ?? '',
  });

  return (
    <form>
      <input
        name="name"
        value={form.values.name}
        onChange={form.handleChange}
      />

      <input
        name="email"
        value={form.values.email}
        onChange={form.handleChange}
      />
    </form>
  );
}
```

**Important improvement:** In this example, the initial values object is recreated on every render. That can cause unnecessary Effect executions.

In real applications, memoize the initial values or synchronize the form explicitly when the fetched user changes.

For example:

```javascript
const initialValues = useMemo(() => ({
  name: user?.name ?? '',
  email: user?.email ?? '',
}), [user]);

const form = useForm(initialValues);
```

**Senior-level consideration:** Decide when changing server data should overwrite user edits. Many forms should reset only when switching to another record, not whenever a background refetch occurs.

## **8. How would you combine **`useReducer`** and Context inside a Custom Hook?**

**Scenario:** An application has authentication state shared across multiple components.

You need to manage:

- Login
- Logout
- User information
- Loading state
- Authentication errors

`useReducer` manages state transitions, and Context distributes the state and actions.

### **Implementation**

```javascript
import {
  createContext,
  useContext,
  useReducer,
} from 'react';

const AuthContext = createContext(null);

const initialState = {
  user: null,
  loading: false,
  error: null,
};

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        loading: true,
        error: null,
      };

    case 'LOGIN_SUCCESS':
      return {
        ...state,
        loading: false,
        user: action.payload,
      };

    case 'LOGIN_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case 'LOGOUT':
      return initialState;

    default:
      return state;
  }
}

function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(
    authReducer,
    initialState
  );

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error('useAuth requires AuthProvider');
  }

  const { state, dispatch } = context;

  return {
    ...state,

    loginSuccess: (user) => {
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: user,
      });
    },

    loginFailure: (error) => {
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: error,
      });
    },

    logout: () => {
      dispatch({ type: 'LOGOUT' });
    },
  };
}

export { AuthProvider, useAuth };
```

### **Usage**

```javascript
function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div>
      <h2>Welcome {user?.name}</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

Wrap the application:

```javascript
function App() {
  return (
    <AuthProvider>
      <Dashboard />
    </AuthProvider>
  );
}
```

**Architecture explanation:**

**AuthProvider**

Provides shared authentication state

**useReducer**

Handles login, logout and error transitions

**useAuth Custom Hook**

Provides a clean API to consumers

**Header**

**Dashboard**

**Senior-level improvement:** For a large application, separate state and dispatch into two Contexts. Components that only dispatch actions then avoid Context updates caused by state changes. Also memoize provider values where appropriate.

## **9. How do you test asynchronous Custom Hooks?**

**Scenario:** You created a `useFetch` Hook and need to verify that it correctly handles loading, success, and failure.

Use:

- React Testing Library's `renderHook`.
- `act` for triggering updates.
- `waitFor` for asynchronous assertions.
- Mock Service Worker (MSW) or another API mocking approach for network requests.

### **Example Hook**

```javascript
import { useEffect, useState } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      setLoading(true);

      try {
        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Request failed');
        }

        setData(await response.json());
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}
```

### **Test example using Vitest**

```javascript
import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import useFetch from './useFetch';

describe('useFetch', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should fetch data successfully', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ name: 'John' }),
      })
    );

    const { result } = renderHook(() =>
      useFetch('/api/user')
    );

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toEqual({
      name: 'John',
    });

    expect(result.current.error).toBe(null);
  });
});
```

### **What should be tested?**

| Test case          | Expected result                        |
| ------------------ | -------------------------------------- |
| Initial render     | Loading is true                        |
| Successful request | Data is populated                      |
| Failed request     | Error is populated                     |
| URL changes        | New request is triggered               |
| Component unmounts | Previous request is aborted            |
| Rapid URL changes  | Old response cannot overwrite new data |

**Senior-level point:** Test behavior rather than internal implementation. For larger applications, MSW is particularly useful because it mocks network behavior at the request boundary.

## **10. When should you avoid creating a Custom Hook?**

Custom Hooks are useful, but they should not be created unnecessarily.

### **Example 1: Simple calculation**

Avoid:

```javascript
function useFullName(firstName, lastName) {
  return `${firstName} ${lastName}`;
}
```

Better:

```javascript
const fullName = `${firstName} ${lastName}`;
```

There is no meaningful reusable stateful behavior here.

### **Example 2: One-time simple logic**

Avoid creating a Custom Hook for a small operation used only once when it adds more abstraction than value.

### **Example 3: Shared state requirement**

If two components need the same state, calling the same Custom Hook independently will not share that state.

Use Context, a shared store, or lift state to a common parent.

### **Example 4: Complex server-state management**

Avoid reinventing:

- API caching
- Request deduplication
- Background synchronization
- Retry management
- Cache invalidation

Use TanStack Query or RTK Query when appropriate.

### **When to create a Custom Hook?**

| Situation                   | Recommendation                          |
| --------------------------- | --------------------------------------- |
| Repeated stateful logic     | Create a Custom Hook                    |
| Repeated event listeners    | Create a Custom Hook                    |
| Reusable form behavior      | Create a Custom Hook                    |
| Complex API behavior        | Consider a data-fetching library        |
| Simple one-line calculation | Normal function                         |
| Shared application state    | Context or external store               |
| Logic used only once        | Evaluate whether abstraction adds value |

## **Final senior interview revision**

| #   | Question               | Main concept                       |
| --- | ---------------------- | ---------------------------------- |
| 1   | Duplicate API requests | Request deduplication              |
| 2   | API caching            | Cache, TTL, invalidation           |
| 3   | API retries            | Exponential backoff and jitter     |
| 4   | Infinite scrolling     | IntersectionObserver               |
| 5   | Prevent re-renders     | Memoization and state organization |
| 6   | Dependency changes     | Effect cleanup and re-execution    |
| 7   | Dynamic form values    | Synchronization and reset          |
| 8   | Reducer + Context      | Shared state architecture          |
| 9   | Async Hook testing     | renderHook, waitFor, API mocking   |
| 10  | Avoid Custom Hooks     | Appropriate abstraction            |

**My top five recommendations for senior-level preparation:**

1. Request deduplication and caching.
2. API race conditions and cancellation.
3. Context + `useReducer` architecture.
4. Infinite scrolling with `IntersectionObserver`.
5. Custom Hook performance and testing.

These topics demonstrate that you understand not just how to write Custom Hooks, but how to design reusable React features that work reliably in larger applications.
