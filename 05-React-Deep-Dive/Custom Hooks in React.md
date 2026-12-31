***Custom Hooks in React.md***

### **Custom Hooks in React**

A **custom hook** is a JavaScript function that allows you to reuse stateful logic across multiple components. Custom hooks provide a way to encapsulate logic that can be shared between different components without the need for higher-order components or render props.

Custom hooks leverage **React hooks** (like `useState`, `useEffect`, `useContext`, etc.) to extract logic and make it reusable, making your component code cleaner, more modular, and easier to maintain.

#### **Key Characteristics of Custom Hooks:**

1. **Starts with `use`**: Custom hooks must follow the naming convention of starting with the word `use` (e.g., `useFetch`, `useForm`), as React expects hooks to follow this convention to ensure proper validation of hooks rules.
2. **Encapsulates logic**: They are used to encapsulate complex logic or state management, which can be reused across different components.

3. **Returns state or functions**: Custom hooks can return any combination of state, functions, or other hooks, which can then be consumed by components.

### **Benefits of Using Custom Hooks:**

1. **Reusability**: Custom hooks help you share logic across multiple components without duplicating code.
2. **Separation of concerns**: By isolating specific functionality into hooks, you can separate concerns and make your components easier to read.
3. **Maintainability**: Custom hooks can help you maintain large applications by centralizing logic into small, manageable pieces.

---

### **Example of a Custom Hook**

Let’s consider an example where you want to create a custom hook for **fetching data from an API**.

#### **1. Custom Hook to Fetch Data (useFetch)**

```javascript
import { useState, useEffect } from "react";

// Custom Hook: useFetch
const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]); // Re-fetch when the URL changes

  return { data, loading, error };
};

export default useFetch;
```

#### **How it Works:**

- **State**: The hook manages three states: `data`, `loading`, and `error`.
- **Effect**: It uses `useEffect` to fetch data asynchronously when the component using the hook mounts (or when the `url` changes).
- **Return**: It returns the state (`data`, `loading`, and `error`), which the component can use to render the UI.

#### **Using the Custom Hook in a Component**

Now, you can use the `useFetch` hook in a component:

```javascript
import React from "react";
import useFetch from "./useFetch"; // Import the custom hook

const DataFetchingComponent = () => {
  const { data, loading, error } = useFetch("https://api.example.com/data");

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Fetched Data:</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default DataFetchingComponent;
```

In this example:

- The component **uses** the `useFetch` hook to fetch data.
- It **displays** loading text while waiting for the data, and an error message if the fetch fails.
- Once the data is fetched, it displays the result.

### **Another Example: Custom Hook for Form Handling (useForm)**

A custom hook can be used to manage the state of a form input.

#### **2. Custom Hook for Form Handling (useForm)**

```javascript
import { useState } from "react";

// Custom Hook: useForm
const useForm = (initialValues) => {
  const [values, setValues] = useState(initialValues);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues({
      ...values,
      [name]: value,
    });
  };

  const handleSubmit = (event, callback) => {
    event.preventDefault();
    callback(values); // Pass form data to callback
  };

  return {
    values,
    handleChange,
    handleSubmit,
  };
};

export default useForm;
```

#### **Using the Custom Hook in a Component**

```javascript
import React from "react";
import useForm from "./useForm";

const MyForm = () => {
  const { values, handleChange, handleSubmit } = useForm({
    name: "",
    email: "",
  });

  const submitForm = (formData) => {
    console.log("Form submitted:", formData);
  };

  return (
    <form onSubmit={(e) => handleSubmit(e, submitForm)}>
      <div>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
};

export default MyForm;
```

#### **How it Works:**

- **useForm** initializes form values (`name` and `email`).
- The `handleChange` function updates the state whenever an input changes.
- The `handleSubmit` function calls the passed `callback` with form data when the form is submitted.

---

### **When to Use Custom Hooks**

- **Shared Logic**: Use custom hooks when you have logic that is used in multiple components and needs to be reused (e.g., fetching data, form management, event listeners).
- **State Management**: If you need to manage complex state logic that doesn’t belong directly inside a component.
- **Effect Handling**: To handle side effects like data fetching, subscriptions, or timers in a reusable way.

### **Common Use Cases for Custom Hooks**

1. **Data Fetching**: A custom hook like `useFetch` to encapsulate the logic of making API requests and handling responses.
2. **Form Management**: A custom hook like `useForm` to manage form state and validation.
3. **Local Storage**: A custom hook to manage storing and retrieving data from `localStorage` or `sessionStorage`.
4. **Media Queries**: A custom hook like `useMediaQuery` to handle different screen sizes and update the UI based on window width.
5. **Event Listeners**: A custom hook to manage adding/removing event listeners, like `useWindowWidth`.

---

### **Summary**

- **Custom Hooks** allow you to extract and reuse component logic in a clean and modular way.
- They are just JavaScript functions that use other hooks like `useState`, `useEffect`, `useContext`, etc.
- Custom hooks help reduce redundancy and improve the maintainability of your codebase.

Your notes are a good introduction to Custom Hooks. Both examples (`useFetch` and `useForm`) demonstrate the basic concept correctly.

For a Senior React Developer interview, however, I would improve three areas:

1. **API fetching:** Handle request cancellation, race conditions, and loading/error state correctly.
2. **Form handling:** Avoid stale state updates and support validation and reset.
3. **Architecture:** Understand that Custom Hooks reuse logic, not state between component instances.

Below is a technical review and an improved version.

## **1. Key concepts**

| Concept           | Explanation                                                              |
| ----------------- | ------------------------------------------------------------------------ |
| Custom Hook       | Function that reuses stateful React logic                                |
| Naming convention | Starts with `use`, e.g. `useFetch`                                       |
| State             | Can use `useState` or `useReducer`                                       |
| Side effects      | Can use `useEffect`                                                      |
| Context           | Can consume Context using `useContext`                                   |
| Reusability       | Multiple components can use the same Hook logic                          |
| State sharing     | Each component gets independent Hook state unless a shared store is used |

**Important:** Custom Hooks do not create a separate React component. They allow components to reuse logic while keeping their own Hook state.

## **2. Review of your&#x20;**`useFetch`**&#x20;implementation**

Your original implementation works for a basic API request, but it has some production-level limitations.

| Problem                                        | Improvement                          |
| ---------------------------------------------- | ------------------------------------ |
| Request continues after unmount                | Use `AbortController`                |
| Old response can overwrite new response        | Cancel previous request              |
| Loading remains true if URL becomes empty      | Handle empty URL explicitly          |
| Old error remains after a new request          | Reset error                          |
| No distinction between HTTP and network errors | Check `response.ok`                  |
| No protection against stale updates            | Use cancellation or request identity |

## **3. Improved&#x20;**`useFetch`**&#x20;implementation**

This version handles cancellation, HTTP errors, and loading state.

```javascript

import { useEffect, useState } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) {
      setData(null);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `HTTP error: ${response.status}`
          );
        }

        const result = await response.json();
        setData(result);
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

    fetchData();

    return () => {
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
}

export default useFetch;

```

### **Why is this better?**

- `AbortController` cancels the previous request when the URL changes or the component unmounts.
- `response.ok` checks HTTP errors such as 404 and 500.
- `finally` resets loading after success or failure.
- Error state is cleared when a new request starts.
- The abort check prevents an obsolete request from updating loading state.

**Senior-level consideration:** This is a basic reusable fetching Hook, not a complete server-state management solution. For caching, request deduplication, background refetching, retries, and cache invalidation, consider TanStack Query or RTK Query.

## **4. Review of your&#x20;**`useForm`**&#x20;implementation**

Your original form Hook works, but this line can be improved:

```javascript
setValues({
  ...values,
  [name]: value,
});
```

Use a functional state update instead:

```javascript
setValues(prev => ({
  ...prev,
  [name]: value,
}));
```

This ensures the update is based on the latest state.

### **Improved&#x20;**`useForm`**&#x20;Hook**

```javascript

import { useState } from 'react';

function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues(prev => ({
      ...prev,
      [name]: value,
    }));

    setErrors(prev => ({
      ...prev,
      [name]: '',
    }));
  };

  const handleSubmit = (callback) => {
    return (event) => {
      event.preventDefault();
      callback(values);
    };
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
  };

  return {
    values,
    errors,
    setErrors,
    handleChange,
    handleSubmit,
    resetForm,
  };
}

export default useForm;

```

### **Using the improved Hook**

```javascript
function MyForm() {
  const {
    values,
    handleChange,
    handleSubmit,
    resetForm,
  } = useForm({
    name: '',
    email: '',
  });

  const submitForm = (formData) => {
    console.log('Submitted:', formData);
  };

  return (
    <form onSubmit={handleSubmit(submitForm)}>
      <input
        name="name"
        value={values.name}
        onChange={handleChange}
        placeholder="Name"
      />

      <input
        name="email"
        type="email"
        value={values.email}
        onChange={handleChange}
        placeholder="Email"
      />

      <button type="submit">Submit</button>
      <button type="button" onClick={resetForm}>
        Reset
      </button>
    </form>
  );
}
```

This is still a basic form Hook. For production forms, you would additionally consider:

- Required-field validation.
- Email and field-level validation.
- Async submission and API errors.
- Dirty and touched states.
- Resetting to updated initial values.
- Preventing duplicate submissions.

For complex forms, React Hook Form is often a better choice.

## **5. Important Rules of Custom Hooks**

These are frequently asked in senior interviews.

1. Custom Hook names must start with `use`.
2. Call Hooks only at the top level.
3. Do not call Hooks inside conditions, loops, or nested functions.
4. Call Hooks only from React components or other Custom Hooks.
5. One Custom Hook can call another Custom Hook.
6. Custom Hooks can return objects, arrays, functions, or other values.
7. Each component calling a Custom Hook gets independent state unless state is explicitly shared.

Example:

```javascript
function useCounter() {
  const [count, setCount] = useState(0);

  return { count, setCount };
}

function ComponentA() {
  const counter = useCounter();
}

function ComponentB() {
  const counter = useCounter();
}
```

Component A and Component B have separate counter states.

## **6. Custom Hooks vs other React patterns**

| Pattern         | Main purpose                           | Example        |
| --------------- | -------------------------------------- | -------------- |
| Custom Hook     | Reuse stateful logic                   | `useFetch()`   |
| Context API     | Share values across a component tree   | `AuthContext`  |
| HOC             | Reuse behavior by wrapping components  | `withAuth()`   |
| Render Props    | Share behavior through a function prop | `DataProvider` |
| Redux / Zustand | Shared application state               | Shopping cart  |
| TanStack Query  | Server-state management                | API caching    |

## **7. Common real-world Custom Hooks**

**API and data management**

- `useFetch` — Fetch API data.
- `usePagination` — Manage pagination.
- `useDebounce` — Delay search execution.
- `useInfiniteScroll` — Load additional data while scrolling.

**Browser and UI**

- `useWindowSize` — Track viewport dimensions.
- `useMediaQuery` — Detect media-query changes.
- `useOutsideClick` — Detect clicks outside an element.
- `useLocalStorage` — Synchronize state with local storage.

**Application logic**

- `useAuth` — Access authentication state.
- `useForm` — Manage form state.
- `useToggle` — Manage boolean state.
- `usePrevious` — Track previous values.

## **8. Senior-level interview questions**

Here are additional questions worth practising:

1. How do you prevent duplicate API requests when multiple components use the same Custom Hook?
2. How would you implement caching inside a data-fetching Hook?
3. How do you handle API retries and exponential backoff?
4. How would you build a Custom Hook for infinite scrolling?
5. How do you prevent unnecessary re-renders in a Custom Hook?
6. What happens when a Custom Hook's dependencies change?
7. How do you handle dynamic initial values in `useForm`?
8. How would you combine `useReducer` and Context inside a Custom Hook?
9. How do you test asynchronous Custom Hooks?
10. When should you avoid creating a Custom Hook?

## **9. Final interview takeaway**

The most important distinction to remember:

- **Custom Hooks reuse logic.**
- **Context shares state across components.**
- `useState`**&#x20;manages local component state.**
- `useReducer`**&#x20;manages more complex state transitions.**
- **TanStack Query manages server state and caching.**

One final architectural point: don't create a Custom Hook simply to move code into another file. Create one when it represents reusable behavior or a meaningful unit of component logic.

# **Senior React Interview: 10 Advanced Custom Hook Questions**

These questions focus on real-world application architecture, API performance, state management, and reusable logic.

## **1. How do you prevent duplicate API requests when multiple components use the same Custom Hook?**

**Scenario:** Two components call `useFetch('/api/products')` at the same time.

```javascript
function ProductList() {
  const { data } = useFetch('/api/products');
}

function FeaturedProducts() {
  const { data } = useFetch('/api/products');
}
```

If `useFetch` contains its own `useEffect` and `fetch`, both components can trigger separate API requests.

### **Solution 1: Shared request cache**

Maintain a shared map of in-flight requests.

```javascript
const requestCache = new Map();

function fetchOnce(url) {
  if (!requestCache.has(url)) {
    const promise = fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error('API request failed');
        }
        return response.json();
      })
      .catch(error => {
        requestCache.delete(url);
        throw error;
      });

    requestCache.set(url, promise);
  }

  return requestCache.get(url);
}
```

Now multiple callers using the same URL can reuse the same in-flight Promise.

**Important:** This example only deduplicates requests while they are in flight. It does not implement a complete cache with expiration, invalidation, or stale-data handling.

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

## **7. How do you handle dynamic initial values in&#x20;**`useForm`**?**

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

### **Solution: Synchronize using&#x20;**`useEffect`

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

## **8. How would you combine&#x20;**`useReducer`**&#x20;and Context inside a Custom Hook?**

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
