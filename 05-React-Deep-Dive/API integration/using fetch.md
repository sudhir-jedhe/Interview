***using fetch.md***

Here is a complete, production-ready React component demonstrating how to perform **asynchronous API integration** using **`useState`** and `useEffect`.

This example fetches data from a public API (`JSONPlaceholder`), handles loading states, catches network errors, and displays the data cleanly with Tailwind CSS.

### `ApiIntegration.jsx`

```jsx
import React, { useState, useEffect } from 'react';

export default function ApiIntegration() {
  // 1. Define states for data, loading, and error handling
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. Fetch data asynchronously inside useEffect on component mount
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        // Check if HTTP response is successful (status 200-299)
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        console.error('Failed to fetch users:', err);
        setError(err.message || 'Something went wrong while fetching data.');
      } finally {
        setLoading(false); // Always stop loading whether success or failure
      }
    };

    fetchUsers();
  }, []); // Empty dependency array ensures it runs once on mount

  // Render: Loading State
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-sm text-gray-500 font-medium">Loading data...</span>
      </div>
    );
  }

  // Render: Error State
  if (error) {
    return (
      <div className="max-w-md mx-auto mt-10 p-4 bg-red-50 border border-red-200 rounded-xl text-center">
        <p className="text-sm font-semibold text-red-600 mb-1">Failed to load data</p>
        <p className="text-xs text-red-500">{error}</p>
      </div>
    );
  }

  // Render: Success Data State
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100 font-sans">
      <h1 className="text-xl font-bold text-gray-800 mb-4 text-center">User Directory (API)</h1>
      
      <ul className="space-y-3 max-h-80 overflow-y-auto pr-1">
        {users.map((user) => (
          <li
            key={user.id}
            className="p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors flex flex-col"
          >
            <span className="text-sm font-semibold text-gray-800">{user.name}</span>
            <span className="text-xs text-gray-500">{user.email}</span>
            <span className="text-xs text-blue-600 mt-1">{user.company.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

```

---

### Key Patterns Explained

1. **`async/await` with `try...catch...finally`:** Ensures clean asynchronous syntax while gracefully handling network faults or JSON parsing errors.
2. **Loading State (`loading`):** Renders a spinner or skeleton loader while the network request is in flight.
3. **Error State (`error`):** Catches failed requests (e.g., 404, 500, or network offline issues) and informs the user instead of letting the application crash.
4. **`useEffect` with Empty Dependency Array (`[]`):** Guarantees that the asynchronous API call triggers **only once** when the component first mounts.

Here is a curated set of interview questions based on your **`fetch` + `useState` + `useEffect` (`ApiIntegration.jsx`)** implementation, progressing from **fundamentals** to **advanced scenarios** and **security**—matching the structure of the previous two guides.

---

## 1. Basic / Fundamentals

### Q1. Why do you have to manually check `if (!response.ok)` when using `fetch`, whereas Axios didn't require it?

* **Answer:** The native `fetch` API **only rejects its promise on network failures** (e.g., DNS failure, no internet, CORS block) or when the request is aborted. For HTTP error statuses like `404 Not Found` or `500 Internal Server Error`, `fetch` still **resolves** normally with `response.ok === false`.
* **Why it matters:** Without that check, your code would proceed to `await response.json()`, potentially throwing a confusing JSON parse error on an HTML error page or silently setting error data as `users`.

### Q2. Why does `fetch` require two `await` calls (`await fetch(...)` and `await response.json()`)?

* **Answer:** The first `await` resolves as soon as the **HTTP headers** arrive from the server. The second `await` (`response.json()`) reads and parses the **response body stream** into a JavaScript object, which happens asynchronously because large payloads arrive in chunks.

### Q3. Why is `useEffect` paired with an empty dependency array `[]` here, and what would happen if you removed it?

* **Answer:** `[]` tells React to run the effect only after the initial mount (note: twice in development under React 18+ Strict Mode). If you removed `[]`, the effect would run after **every render**: `fetchUsers()` calls `setUsers(data)` → triggers a re-render → runs `useEffect` again → creates an **infinite loop** of API calls.

---

## 2. Intermediate / Code-Specific Gotchas

### Q4. What happens if the server returns `204 No Content` or an HTML error page, and you call `await response.json()`?

* **Answer:** `response.json()` throws a `SyntaxError` (e.g., `Unexpected end of JSON input` or `Unexpected token < in JSON`).
* **Fix:** Check `response.status !== 204` and inspect `response.headers.get('content-type')?.includes('application/json')` before calling `response.json()`.

### Q5. In `ApiIntegration.jsx`, there is no request timeout. What happens if the server hangs indefinitely?

* **Answer:** Unlike Axios (where you set `timeout: 10000`), native `fetch` has **no built-in `timeout` option** by default. The loading spinner will spin indefinitely until the browser or OS kills the socket.
* **Fix:** Use `AbortSignal.timeout(10000)` (in modern browsers) or a manual `setTimeout` wired to an `AbortController`.

### Q6. What happens if the user navigates away before `fetch` completes (or in React Strict Mode double-mount)?

* **Answer:** Just like in the Axios `useEffect` version, the request keeps running and calls `setUsers`/`setError`/`setLoading` after unmount, risking race conditions and stale UI updates.
* **Fix:** Wire an `AbortController` cleanup into `useEffect`:

```jsx
useEffect(() => {
  const controller = new AbortController();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('https://jsonplaceholder.typicode.com/users', {
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError(err.message || 'Something went wrong while fetching data.');
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  };

  fetchUsers();
  return () => controller.abort();
}, []);

```

---

## 3. Advanced / Real-World Scenarios

### Q7. How does `fetch` differ from Axios when it comes to **credentials (cookies)**, **interceptors**, and **JSON serialization**?

* **Cookies:** `fetch` does **not** send cookies on cross-origin requests unless you explicitly pass `credentials: 'include'`.
* **Interceptors:** `fetch` has no built-in request/response interceptors. To replicate your Axios `api.js` pattern (auth header injection, `401` token refresh queue, global logging), you have to write a custom wrapper function around `fetch`.
* **Request Bodies:** When sending `POST`/`PUT` data, `fetch` requires you to manually call `JSON.stringify(body)` and set `'Content-Type': 'application/json'`; Axios handles this automatically.

### Q8. Scenario: You need to protect `ApiIntegration.jsx` against a flaky API that returns `503 Service Unavailable`. How would you add retry logic with exponential backoff?

* **Answer:** Create a small helper around `fetch` that loops up to `retries` times, only retrying on network errors or `5xx` status codes (not `4xx` client errors like `400` or `401`), waiting `delay * 2 ** attempt` ms between tries while still respecting `signal` cancellation.

### Q9. Scenario: A user types into a search bar that triggers `fetch('/users?q=' + query)`. Typing "alex" fires 4 requests, and the response for `"al"` arrives *after* `"alex"`. How do you prevent stale data?

* **Answer:** Pass a fresh `AbortController.signal` inside the `useEffect` that depends on `[query]`, and abort the previous controller in the cleanup function (paired with debouncing the input by ~300ms so you fire fewer requests in the first place).

---

## 4. Security-Related Questions

### Q10. Notice `ApiIntegration.jsx` calls `fetch('[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)')` directly with no `credentials` or auth headers. What security issues arise when you later adapt this for a private authenticated API?

* **No `HttpOnly` cookie forwarding by default:** If your backend sets `HttpOnly` cookies on another origin/subdomain, you must add `credentials: 'include'`—and ensure the backend configures strict CORS (`Access-Control-Allow-Origin` set to your exact origin, **not** `*`, plus `Access-Control-Allow-Credentials: true`).
* **CSRF risk:** Once `credentials: 'include'` is enabled, browsers attach cookies automatically, so combine it with `SameSite=Lax/Strict` cookies and a CSRF token header on state-changing requests (`POST`, `PUT`, `DELETE`).

### Q11. In `user.company.name`, what happens if the API returns a malformed or missing `company` object?

* **Answer:** It throws a runtime `TypeError: Cannot read properties of undefined (reading 'name')` and crashes the entire React component tree (unless wrapped in an **Error Boundary**). Always validate API payloads (e.g., with Zod/TypeScript guards) or use optional chaining (`user.company?.name`).

### Q12. Is displaying `{error}` in JSX safe from XSS?

* **Answer:** React escapes strings inside `{error}` by default, so raw `<script>` tags won't execute. The real risk is **information leakage** if you ever swap `HTTP error! Status: ${response.status}` for raw server error text containing stack traces or internal details.

---

************************

This `fetch + useState + useEffect` implementation is a good foundation for Senior React Developer interview preparation.

I would organize the interview questions around the actual code, moving from basic JavaScript and React behavior to production-level API architecture.

One important correction before proceeding: **Q3's statement that&#x20;**`useEffect([])`**&#x20;runs only once is a simplification.** In production, it runs after the initial mount. In React Strict Mode development, React can perform an additional setup-and-cleanup cycle to detect unsafe effects. It is not an absolute guarantee of one network request.

## **Important corrections to your guide**

| Topic                | Technical clarification                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------- |
| `fetch()`            | HTTP 404/500 does not reject the Promise; check `response.ok`.                              |
| `response.json()`    | Reads and parses the body asynchronously; it can fail on empty or invalid JSON.             |
| `useEffect([])`      | Runs on mount, with an additional development Strict Mode cycle where applicable.           |
| Unmount cancellation | Use `AbortController`; distinguish cancellation from genuine errors.                        |
| Timeout              | `AbortSignal.timeout()` is supported in modern environments.                                |
| Retry                | Retry only appropriate transient failures; respect `Retry-After` and use jitter.            |
| Search requests      | Combine debounce, cancellation, and stale-response protection.                              |
| Cookies              | Cross-origin cookie requests require `credentials: 'include'` and compatible CORS settings. |
| XSS                  | React escapes ordinary text interpolation, but unsafe HTML rendering remains dangerous.     |
| Error Boundary       | Does not generally catch errors from asynchronous callbacks such as fetch rejection.        |

## **One important production improvement**

Your current component has three independent state variables:

```javascript
const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
```

For a larger application, I would consider a reusable custom hook that manages the complete API lifecycle.

```javascript
import { useEffect, useState } from "react";

function useUsers() {
  const [state, setState] = useState({
    data: [],
    loading: true,
    error: null
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        setState(prev => ({
          ...prev,
          loading: true,
          error: null
        }));

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid API response");
        }

        setState({
          data,
          loading: false,
          error: null
        });

      } catch (error) {
        if (error.name === "AbortError") return;

        setState(prev => ({
          ...prev,
          loading: false,
          error: error.message
        }));
      }
    }

    loadUsers();

    return () => controller.abort();
  }, []);

  return state;
}

export default useUsers;
```

This separates API lifecycle logic from UI rendering and makes the logic reusable.

## **Senior React interview questions based on this implementation**

Let's continue with practical scenarios rather than only definitions.

### **Level 1 – React and Fetch fundamentals**

1. Why does Fetch resolve for HTTP 500 while Axios rejects?
2. What happens if `response.json()` is called twice?
3. Why can't we directly make the `useEffect` callback `async`?
4. What happens if the dependency array is omitted?
5. How does React Strict Mode expose duplicate API calls?
6. What happens if the API returns `204 No Content`?
7. How do you handle an empty array versus a null response?
8. Why should API response data be validated?
9. What is the difference between `AbortError` and a network error?
10. Can `useState` updates be batched after an asynchronous API response?

### **Level 2 – Real-world API scenarios**

 1. The user changes a search query rapidly. How do you prevent stale responses?
 2. Three components request the same customer data simultaneously. How do you make only one API request?
 3. A component unmounts while the request is running. Should the request always be cancelled?
 4. The API takes 30 seconds to respond. How do you implement timeout handling?
 5. The API returns 503 intermittently. How do you implement retry with exponential backoff?
 6. The API returns partial data. How do you render available data without crashing?
 7. The user clicks Refresh multiple times. How do you prevent overlapping requests?
 8. How do you implement pagination without losing previously loaded records?
 9. How do you prevent an older response from overwriting newer data?
10. How would you implement API caching across multiple components?

### **Level 3 – Senior architecture and security**

 1. How would you build a centralized Fetch client with request and response interceptors?
 2. How would you handle simultaneous 401 responses using a single token-refresh request?
 3. How would you implement request deduplication?
 4. How would you handle API cancellation when multiple components share one request?
 5. How would you implement optimistic updates with rollback?
 6. How would you handle browser refresh while a mutation is pending?
 7. How would you prevent duplicate POST requests?
 8. How would you implement CSRF protection with cookie-based authentication?
 9. How would you prevent sensitive information from leaking through error logs?
10. How would you migrate this implementation to TanStack Query or Redux Toolkit Query?

## **Let's start with a real-world senior-level scenario**

Interview question 1

**Scenario: Multiple components request the same API simultaneously.**

Your React application has three components:

* `Header` requests customer details.
* `Profile` requests customer details.
* `AccountSummary` requests customer details.

All three components call:

```javascript
fetch("/api/customers/101");
```

All components mount simultaneously.

Your backend receives three identical API requests, increasing server load and causing unnecessary database queries.

**How would you design a centralized Fetch-based solution to ensure that only one API request is made and all three components receive the same response?**

Consider:

1. In-flight request deduplication.
2. Promise caching.
3. Error cleanup.
4. Component unmounting.
5. Cache expiration and stale data.

Try answering this as you would in a Senior React Developer interview. I'll evaluate your approach out of 10 and explain any missing production-level considerations.

# **React API Integration – All 30 Interview Questions and Answers**

**Senior React Developer Interview Preparation**

Below are answers to all 30 questions, with practical explanations, real-world scenarios, code examples, and senior-level considerations.

We'll use modern React, JavaScript, Fetch API, `AbortController`, and production-oriented patterns.

# **Level 1 – React and Fetch fundamentals**

## **1. Why does Fetch resolve for HTTP 500 while Axios rejects?**

**Answer:**

Fetch rejects only when a network-level error occurs, such as a network failure or an invalid request URL. It does not automatically reject for HTTP error status codes like 400, 401, 404, or 500.

Axios automatically rejects responses outside its configured successful status range (by default, 200–299).

**Fetch implementation:**

```javascript
async function getUsers() {
  try {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error);
  }
}
```

**Real-world scenario:**

Your customer API returns HTTP 500. Without checking `response.ok`, your application might incorrectly treat the response as successful.

**Senior-level point:** Always centralize HTTP status validation in your API client rather than repeating it in every component.

## **2. What happens if&#x20;**`response.json()`**&#x20;is called twice?**

**Answer:**

Fetch response bodies are streams. Once the body is consumed, it cannot be consumed again.

Calling `response.json()` twice on the same response normally throws a `TypeError` because the response body has already been used.

**Incorrect:**

```javascript
const response = await fetch("/api/users");

const first = await response.json();
const second = await response.json();
```

**Correct:**

```javascript
const response = await fetch("/api/users");

const data = await response.json();

console.log(data);
console.log(data);
```

If you genuinely need to consume the response twice, clone it before consuming either body.

```javascript
const response = await fetch("/api/users");

const clonedResponse = response.clone();

const data1 = await response.json();
const data2 = await clonedResponse.json();
```

**Senior-level point:** Avoid unnecessary response cloning because it can increase memory usage.

## **3. Why can't we directly make the&#x20;**`useEffect`**&#x20;callback async?**

**Answer:**

An async function always returns a Promise.

However, React expects an effect callback to return either:

* Nothing (`undefined`).
* A cleanup function.

React uses the cleanup function to clean up subscriptions, timers, and other effects.

**Incorrect:**

```javascript
useEffect(async () => {
  const response = await fetch("/api/users");
  const data = await response.json();

  setUsers(data);
}, []);
```

**Correct:**

```javascript
useEffect(() => {
  async function fetchUsers() {
    try {
      const response = await fetch("/api/users");

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  }

  fetchUsers();
}, []);
```

**Senior-level point:** Keep the effect callback synchronous and define the asynchronous operation inside it.

## **4. What happens if the dependency array is omitted?**

**Answer:**

The effect executes after every committed render.

Consider:

```javascript
useEffect(() => {
  fetchUsers();
});
```

If `fetchUsers()` updates state, the component renders again, triggering another API request.

This can create an infinite request-render cycle.

**Three dependency scenarios:**

| Dependency          | Execution                                                        |
| ------------------- | ---------------------------------------------------------------- |
| No dependency array | After every committed render                                     |
| `[]`                | After initial mount, with Strict Mode development considerations |
| `[userId]`          | When `userId` changes                                            |

Example:

```javascript
useEffect(() => {
  fetchUser(userId);
}, [userId]);
```

**Senior-level point:** Include every reactive value used by the effect in its dependency array. Don't use an empty array simply to suppress dependency warnings.

## **5. How does React Strict Mode expose duplicate API calls?**

**Answer:**

In React 18 and later, Strict Mode performs an additional effect setup and cleanup cycle in development to identify unsafe side effects.

For example:

```javascript
useEffect(() => {
  fetch("/api/users");
}, []);
```

You might observe two requests in development.

This is not the normal production behavior.

**Correct implementation using AbortController:**

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function fetchUsers() {
    try {
      const response = await fetch("/api/users", {
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error("API failed");
      }

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }

  fetchUsers();

  return () => {
    controller.abort();
  };
}, []);
```

**Real-world scenario:**

Your application loads customer information when the dashboard opens. Strict Mode helps identify missing cleanup logic.

**Senior-level point:** Do not disable Strict Mode just to hide duplicate requests. Design effects to tolerate setup and cleanup correctly. Also remember that aborting a request does not guarantee that the server never received it.

## **6. What happens if the API returns 204 No Content?**

**Answer:**

HTTP 204 means the request succeeded, but the server returned no response body.

Calling `response.json()` on an empty response will fail.

**Incorrect:**

```javascript
const response = await fetch("/api/users/101");

const data = await response.json();
```

**Correct:**

```javascript
const response = await fetch("/api/users/101");

if (!response.ok) {
  throw new Error("Request failed");
}

if (response.status === 204) {
  return null;
}

return await response.json();
```

**Real-world scenario:**

A user deletes a customer record. The backend returns 204 because there is no data to return.

Your React application should update the UI without trying to parse a nonexistent response body.

## **7. How do you handle an empty array versus a null response?**

**Answer:**

An empty array and null represent different situations.

* `[]`: The API successfully returned a collection, but no records exist.
* `null`: No value is available, which might represent missing or unavailable data.

Example:

```javascript
function CustomerList({ customers }) {
  if (customers === null) {
    return <p>Customer data is unavailable.</p>;
  }

  if (!Array.isArray(customers)) {
    return <p>Invalid customer response.</p>;
  }

  if (customers.length === 0) {
    return <p>No customers found.</p>;
  }

  return (
    <ul>
      {customers.map(customer => (
        <li key={customer.id}>
          {customer.name}
        </li>
      ))}
    </ul>
  );
}
```

**Senior-level point:** Distinguish between loading, successful empty results, missing data, and API errors.

## **8. Why should API response data be validated?**

**Answer:**

Never assume that an API always returns the expected structure.

The backend might return:

* Missing properties.
* Null values.
* Incorrect data types.
* Unexpected response formats.
* Partial data because of a backend issue.

Example:

Expected response:

```json
{
  "id": 101,
  "name": "Sudhir",
  "email": "user@example.com"
}
```

Unexpected response:

```json
{
  "id": 101,
  "name": null
}
```

You can validate the response using Zod.

```javascript
import { z } from "zod";

const CustomerSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email()
});

async function getCustomer() {
  const response = await fetch("/api/customer/101");

  if (!response.ok) {
    throw new Error("Failed to fetch customer");
  }

  const data = await response.json();

  return CustomerSchema.parse(data);
}
```

**Senior-level point:** Validate untrusted API responses at the application boundary, especially when handling financial, customer, or critical business data.

## **9. What is the difference between AbortError and a network error?**

**Answer:**

| AbortError                                           | Network error                                                      |
| ---------------------------------------------------- | ------------------------------------------------------------------ |
| Request was intentionally cancelled                  | Request failed because of a connectivity or transport problem      |
| Usually caused by AbortController                    | Can be caused by offline connectivity, DNS, or connection failures |
| Usually should not show an error message to the user | Usually should show an appropriate error message                   |
| Often expected during component cleanup              | Usually requires recovery or retry                                 |

Example:

```javascript
try {
  const response = await fetch("/api/users", {
    signal: controller.signal
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();

  setUsers(data);

} catch (error) {
  if (error.name === "AbortError") {
    console.log("Request cancelled");
  } else {
    console.error("Request failed", error);
    setError("Unable to load users");
  }
}
```

**Senior-level point:** Do not treat intentional cancellation as a user-facing API failure.

## **10. Can useState updates be batched after an asynchronous API response?**

**Answer:**

Yes. React 18 introduced automatic batching for updates from asynchronous operations, including Promise callbacks, timers, and native event handlers when using the modern root API.

Example:

```javascript
async function fetchUsers() {
  const response = await fetch("/api/users");
  const data = await response.json();

  setUsers(data);
  setLoading(false);
  setError(null);
}
```

React can batch these state updates into one render.

**Important distinction:**

```javascript
setCount(count + 1);

console.log(count);
```

The console might still show the previous value because state updates are scheduled, not immediately reflected in the current render.

For multiple updates based on previous state, use functional updates:

```javascript
setCount(prev => prev + 1);
```

**Senior-level point:** Batching reduces unnecessary renders, but it does not make state updates synchronous.

# **Level 2 – Real-world API scenarios**

## **11. The user changes a search query rapidly. How do you prevent stale responses?**

**Scenario:**

A customer searches for `React`, then quickly changes the search to `React Developer`.

The first API request takes longer than the second. The older response arrives last and overwrites the latest search results.

**Solution: AbortController + useEffect cleanup**

```javascript
import { useEffect, useState } from "react";

function SearchUsers({ search }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!search.trim()) {
      setUsers([]);
      return;
    }

    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await fetch(
          `/api/users?search=${encodeURIComponent(search)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();

        setUsers(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, [search]);

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**How it works:**

1. User enters a search query.
2. API request starts.
3. User changes the query.
4. React cleans up the previous effect.
5. Previous request is aborted.
6. New request starts.
7. Only the latest request can update the results.

**Senior-level point:** For search applications, combine cancellation with a debounce of approximately 300 ms to reduce unnecessary API calls.

## **12. Three components request the same customer data simultaneously. How do you make only one API request?**

**Scenario:**

Three components need customer ID 101.

* Header
* Customer Profile
* Account Summary

Without request sharing, three API requests might execute simultaneously.

**Solution: In-flight Promise caching**

```javascript
const requestCache = new Map();

function fetchCustomer(customerId) {
  if (requestCache.has(customerId)) {
    return requestCache.get(customerId);
  }

  const promise = fetch(`/api/customers/${customerId}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Customer API failed");
      }

      return response.json();
    })
    .catch(error => {
      requestCache.delete(customerId);
      throw error;
    });

  requestCache.set(customerId, promise);

  return promise;
}
```

Each component can call:

```javascript
const customer = await fetchCustomer(101);
```

All three components receive the same Promise result.

**Important production improvement:**

The example above only handles in-flight deduplication. Add cache expiration and remove completed Promises if you want subsequent calls to fetch fresh data.

**Senior-level point:** For a production application, prefer TanStack Query or RTK Query because they provide request deduplication, caching, subscriptions, retries, and lifecycle management.

## **13. A component unmounts while the request is running. Should the request always be cancelled?**

**Answer:**

No. Cancellation depends on whether another consumer still needs the request.

**Scenario:**

Three components share customer information.

* Header needs customer data.
* Profile needs customer data.
* Account Summary needs customer data.

The Profile component unmounts.

Should the request be cancelled?

No, because the other two components still need the data.

**Solution:**

Use shared request management with reference counting.

Concept:

```javascript
{
  customerId: 101,
  subscribers: 3,
  controller: AbortController
}
```

When a component subscribes:

```javascript
subscribers += 1;
```

When a component unsubscribes:

```javascript
subscribers -= 1;
```

Only abort when:

```javascript
if (subscribers === 0) {
  controller.abort();
}
```

**Senior-level point:**

Cancellation should be based on the shared request lifecycle, not the lifecycle of an individual component.

Libraries such as TanStack Query can manage shared observers and query lifecycles.

## **14. The API takes 30 seconds to respond. How do you implement timeout handling?**

**Scenario:**

The dashboard API takes 30 seconds to respond. The user sees a loading indicator indefinitely.

**Solution: AbortSignal.timeout()**

```javascript
async function fetchUsers() {
  try {
    const response = await fetch("/api/users", {
      signal: AbortSignal.timeout(10000)
    });

    if (!response.ok) {
      throw new Error("API failed");
    }

    return await response.json();

  } catch (error) {
    if (error.name === "TimeoutError") {
      console.error("Request timed out");
    } else {
      console.error(error);
    }

    throw error;
  }
}
```

Here the request timeout is 10 seconds.

**Alternative:** Combine user cancellation and timeout using `AbortSignal.any()`:

```javascript
const controller = new AbortController();

const signal = AbortSignal.any([
  controller.signal,
  AbortSignal.timeout(10000)
]);

fetch("/api/users", { signal });
```

**Senior-level point:** Configure timeout values based on API criticality. A dashboard read API and a payment mutation should not necessarily have identical timeout policies.

Also, a client timeout does not prove that the backend stopped processing the request.

## **15. The API returns 503 intermittently. How do you implement retry with exponential backoff?**

**Scenario:**

A customer API sometimes returns HTTP 503 because the backend service is temporarily unavailable.

Instead of immediately showing an error, retry the request.

**Solution:**

Exponential backoff increases the delay after every failed attempt.

Example:

* First retry: 1 second.
* Second retry: 2 seconds.
* Third retry: 4 seconds.

```javascript
const sleep = ms =>
  new Promise(resolve => setTimeout(resolve, ms));

async function fetchWithRetry(url, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url);

      if (response.ok) {
        return await response.json();
      }

      if (
        response.status !== 503 &&
        response.status !== 429 &&
        response.status < 500
      ) {
        throw new Error(`HTTP ${response.status}`);
      }

      if (attempt === retries) {
        throw new Error(`HTTP ${response.status}`);
      }

      const delay = Math.min(
        1000 * 2 ** attempt,
        10000
      );

      await sleep(delay);

    } catch (error) {
      if (attempt === retries) {
        throw error;
      }

      await sleep(Math.min(1000 * 2 ** attempt, 10000));
    }
  }
}
```

**Production considerations:**

* Add random jitter to avoid synchronized retries.
* Respect the `Retry-After` response header.
* Retry only appropriate failures.
* Avoid blindly retrying POST requests.
* Limit the total retry duration.

**Senior-level point:** Use exponential backoff with jitter to prevent retry storms when multiple clients experience the same backend outage.

## **16. The API returns partial data. How do you render available data without crashing?**

**Scenario:**

Your dashboard needs:

* Customer profile.
* Account balance.
* Transaction history.

The profile and balance APIs succeed, but transaction history fails.

Should the entire dashboard fail?

No.

**Solution: Promise.allSettled()**

```javascript
async function fetchDashboard() {
  const results = await Promise.allSettled([
    fetch("/api/profile").then(r => {
      if (!r.ok) throw new Error("Profile failed");
      return r.json();
    }),

    fetch("/api/balance").then(r => {
      if (!r.ok) throw new Error("Balance failed");
      return r.json();
    }),

    fetch("/api/transactions").then(r => {
      if (!r.ok) throw new Error("Transactions failed");
      return r.json();
    })
  ]);

  return {
    profile:
      results[0].status === "fulfilled"
        ? results[0].value
        : null,

    balance:
      results[1].status === "fulfilled"
        ? results[1].value
        : null,

    transactions:
      results[2].status === "fulfilled"
        ? results[2].value
        : null
  };
}
```

**Rendering:**

```javascript
function Dashboard({ data }) {
  return (
    <>
      {data.profile
        ? <Profile data={data.profile} />
        : <p>Profile unavailable</p>}

      {data.balance
        ? <Balance data={data.balance} />
        : <p>Balance unavailable</p>}

      {data.transactions
        ? <Transactions data={data.transactions} />
        : <p>Transactions unavailable</p>}
    </>
  );
}
```

**Senior-level point:** Design independent dashboard sections to fail independently. Also distinguish failed data from legitimate empty data.

## **17. The user clicks Refresh multiple times. How do you prevent overlapping requests?**

**Scenario:**

The user clicks Refresh five times while the previous request is still running.

You want only one active request.

**Solution: Loading state + request guard**

```javascript
import { useRef, useState } from "react";

function CustomerDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const requestInProgress = useRef(false);

  async function refresh() {
    if (requestInProgress.current) return;

    requestInProgress.current = true;
    setLoading(true);

    try {
      const response = await fetch("/api/customer");

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const result = await response.json();

      setData(result);
    } catch (error) {
      console.error(error);
    } finally {
      requestInProgress.current = false;
      setLoading(false);
    }
  }

  return (
    <>
      <button onClick={refresh} disabled={loading}>
        {loading ? "Refreshing..." : "Refresh"}
      </button>

      <pre>{JSON.stringify(data, null, 2)}</pre>
    </>
  );
}
```

**Why useRef?**

Updating a ref does not trigger a React render. It is useful for tracking an immediate request lock.

**Senior-level point:** Decide whether repeated refresh clicks should be ignored, queued, or cancel and replace the previous request. The correct strategy depends on the business requirement.

## **18. How do you implement pagination without losing previously loaded records?**

**Scenario:**

Your application displays 100,000 transactions.

You don't want to download all records at once.

Instead, load 10 records per API request.

**Solution: Append records to existing state.**

```javascript
import { useState } from "react";

function TransactionList() {
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  async function loadMore() {
    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch(
        `/api/transactions?page=${page}&limit=10`
      );

      if (!response.ok) {
        throw new Error("Failed to load transactions");
      }

      const result = await response.json();

      setTransactions(previous => [
        ...previous,
        ...result.data
      ]);

      setPage(previous => previous + 1);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {transactions.map(transaction => (
        <div key={transaction.id}>
          {transaction.description}
        </div>
      ))}

      <button onClick={loadMore} disabled={loading}>
        {loading ? "Loading..." : "Load More"}
      </button>
    </>
  );
}
```

**Important considerations:**

* Use functional state updates.
* Prevent duplicate page requests.
* Handle the last page.
* Consider cursor-based pagination.
* Avoid appending duplicate records.

**Senior-level point:** Cursor-based pagination is often preferable for frequently changing transaction datasets because offset pagination can skip or duplicate records when new data arrives.

## **19. How do you prevent an older response from overwriting newer data?**

**Scenario:**

The user selects customer 101, then quickly selects customer 102.

Request 102 completes first.

Request 101 completes later.

You must ensure that customer 101's response does not overwrite customer 102's data.

**Solution: Request ID tracking**

```javascript
import { useEffect, useRef, useState } from "react";

function Customer({ customerId }) {
  const [customer, setCustomer] = useState(null);
  const requestId = useRef(0);

  useEffect(() => {
    const currentRequest = ++requestId.current;

    async function fetchCustomer() {
      try {
        const response = await fetch(
          `/api/customers/${customerId}`
        );

        if (!response.ok) {
          throw new Error("API failed");
        }

        const data = await response.json();

        if (currentRequest === requestId.current) {
          setCustomer(data);
        }
      } catch (error) {
        console.error(error);
      }
    }

    fetchCustomer();
  }, [customerId]);

  return <pre>{JSON.stringify(customer, null, 2)}</pre>;
}
```

**How it works:**

Every request receives a unique ID.

Only the latest request is allowed to update the state.

**Alternative:** AbortController can cancel previous requests.

**Senior-level point:** Request identity checks protect the UI even when cancellation cannot prevent an older response from completing.

## **20. How would you implement API caching across multiple components?**

**Scenario:**

Your banking application has three components that need customer information.

You don't want each component to call the same API repeatedly.

**Solution: Cache API responses with expiration.**

```javascript
const cache = new Map();

async function getCustomer(customerId) {
  const key = `customer-${customerId}`;

  const cached = cache.get(key);

  if (cached && cached.expiry > Date.now()) {
    return cached.data;
  }

  const response = await fetch(
    `/api/customers/${customerId}`
  );

  if (!response.ok) {
    throw new Error("Customer API failed");
  }

  const data = await response.json();

  cache.set(key, {
    data,
    expiry: Date.now() + 60000
  });

  return data;
}
```

Here, the cache expiration is 60 seconds.

**Different caching strategies:**

| Strategy               | Purpose                                       |
| ---------------------- | --------------------------------------------- |
| In-memory cache        | Share data between components                 |
| Promise cache          | Prevent simultaneous duplicate requests       |
| TTL cache              | Expire data after a specific duration         |
| Stale-while-revalidate | Display cached data while fetching fresh data |
| Persistent cache       | Retain selected data across page refreshes    |

**Senior-level point:** Caching needs invalidation rules. When a customer updates their profile, invalidate or update the corresponding cached customer data.

For production, consider TanStack Query or Redux Toolkit Query.

# **Level 3 – Senior architecture and security**

## **21. How would you build a centralized Fetch client with request and response interceptors?**

**Scenario:**

Your React application has 100 API endpoints.

Every request needs:

* Authorization token.
* Common headers.
* Request logging.
* HTTP error handling.
* Token refresh handling.
* Consistent response parsing.

You don't want to repeat this logic in every component.

**Answer:**

Unlike Axios, Fetch does not provide built-in request and response interceptors.

We can build a centralized Fetch wrapper.

**Step 1: Create apiClient.js**

```javascript
const BASE_URL = "/api";

async function apiClient(endpoint, options = {}) {
  const token = localStorage.getItem("accessToken");

  // Request interceptor logic
  const requestOptions = {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
      ...(token && {
        Authorization: `Bearer ${token}`
      })
    }
  };

  try {
    const response = await fetch(
      `${BASE_URL}${endpoint}`,
      requestOptions
    );

    // Response interceptor logic
    if (!response.ok) {
      const error = new Error(
        `HTTP Error: ${response.status}`
      );

      error.status = response.status;

      throw error;
    }

    if (response.status === 204) {
      return null;
    }

    return await response.json();

  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}

export default apiClient;
```

**Step 2: Use it inside React components**

```javascript
const customer = await apiClient("/customers/101");

const transactions = await apiClient("/transactions");
```

**Step 3: POST request**

```javascript
const result = await apiClient("/customers", {
  method: "POST",
  body: JSON.stringify({
    name: "Sudhir",
    email: "user@example.com"
  })
});
```

**Senior-level improvements:**

* Support FormData without forcing JSON headers.
* Support AbortController.
* Implement refresh-token coordination.
* Normalize error responses.
* Add request correlation IDs.
* Never log authorization tokens.
* Handle different response content types.

**Important security note:** For production browser authentication, prefer secure HttpOnly cookies when the architecture supports them. Avoid storing sensitive authentication tokens in localStorage.

## **22. How would you handle simultaneous 401 responses using a single token-refresh request?**

**Scenario:**

Your dashboard makes five API requests simultaneously.

The access token expires.

All five requests receive HTTP 401.

If every request independently calls the refresh API, five refresh requests will execute.

This can cause race conditions and token rotation problems.

**Solution: Single shared refresh Promise.**

```javascript
let refreshPromise = null;

async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include"
    })
      .then(async response => {
        if (!response.ok) {
          throw new Error("Token refresh failed");
        }

        return response.json();
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}
```

Now create an API wrapper:

```javascript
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

**How it works:**

1. Five API calls receive 401.
2. First request starts token refresh.
3. Other four requests reuse the same Promise.
4. Refresh completes.
5. All five requests retry.

One refresh request

**Production considerations:**

* Prevent infinite retry loops.
* Retry only once.
* Do not retry failed refresh requests.
* Handle refresh-token expiration.
* Redirect to login when refresh fails.
* Coordinate refresh across browser tabs if necessary.
* Use the same idempotency strategy for retried mutations.

**Senior-level point:** This pattern is called a single-flight token refresh mechanism.

## **23. How would you implement request deduplication?**

**Scenario:**

Three components request:

```javascript
GET /api/customers/101
```

at almost the same time.

You want only one network request.

**Solution: Maintain a Map of pending Promises.**

```javascript
const pendingRequests = new Map();

function deduplicatedFetch(url, options = {}) {
  const key = `${options.method || "GET"}:${url}`;

  if (pendingRequests.has(key)) {
    return pendingRequests.get(key);
  }

  const promise = fetch(url, options)
    .then(async response => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      return response.json();
    })
    .finally(() => {
      pendingRequests.delete(key);
    });

  pendingRequests.set(key, promise);

  return promise;
}
```

Usage:

```javascript
const customer1 = deduplicatedFetch(
  "/api/customers/101"
);

const customer2 = deduplicatedFetch(
  "/api/customers/101"
);

const customer3 = deduplicatedFetch(
  "/api/customers/101"
);
```

All three receive the same result from one request.

**Important production considerations:**

The example is a simplified GET implementation.

A production implementation should:

* Deduplicate only safe, equivalent requests.
* Include relevant query parameters and authentication context in the cache key.
* Avoid deduplicating mutations by default.
* Clean up failed requests.
* Handle cancellation by individual consumers.
* Add caching separately if completed responses should be reused.

**Senior-level point:** Request deduplication and response caching are different concepts.

| Deduplication                            | Caching                                |
| ---------------------------------------- | -------------------------------------- |
| Prevents simultaneous duplicate requests | Prevents repeated requests over time   |
| Shares an in-flight Promise              | Reuses previously fetched data         |
| Ends when request completes              | Continues until invalidated or expired |

## **24. How would you handle API cancellation when multiple components share one request?**

**Scenario:**

Three components subscribe to customer ID 101.

One API request is shared.

The Profile component unmounts, but Header and Account Summary remain mounted.

You must not abort the request while other components still need it.

**Solution: Reference counting + AbortController.**

A simplified shared request manager:

```javascript
const requests = new Map();

function subscribeCustomer(customerId) {
  let request = requests.get(customerId);

  if (!request) {
    const controller = new AbortController();

    const promise = fetch(
      `/api/customers/${customerId}`,
      { signal: controller.signal }
    ).then(async response => {
      if (!response.ok) {
        throw new Error("Customer API failed");
      }

      return response.json();
    });

    request = {
      controller,
      promise,
      subscribers: 0
    };

    requests.set(customerId, request);

    promise.finally(() => {
      if (request.subscribers === 0) {
        requests.delete(customerId);
      }
    }).catch(() => {});
  }

  request.subscribers++;

  let released = false;

  return {
    promise: request.promise,

    unsubscribe() {
      if (released) return;

      released = true;
      request.subscribers--;

      if (request.subscribers === 0) {
        request.controller.abort();
        requests.delete(customerId);
      }
    }
  };
}
```

Usage:

```javascript
const subscription = subscribeCustomer(101);

subscription.promise.then(data => {
  console.log(data);
});

// When the component no longer needs the request:
subscription.unsubscribe();
```

**Important:** This is a simplified reference-counting example. A production implementation should also handle the race between an abort and a new subscription, prevent unhandled rejections, and manage completed-data caching separately.

**Senior-level point:** A shared network request should be cancelled only when its final active consumer unsubscribes.

## **25. How would you implement optimistic updates with rollback?**

**Scenario:**

A user updates their customer profile name.

The API takes three seconds to respond.

You don't want the user to wait three seconds before seeing the updated name.

**Answer:**

Optimistic updates immediately update the UI before the server confirms the operation.

If the API fails, restore the previous state.

**Implementation:**

```javascript
import { useState } from "react";

function CustomerProfile() {
  const [name, setName] = useState("Sudhir");
  const [error, setError] = useState("");

  async function updateName(newName) {
    const previousName = name;

    // Optimistic update
    setName(newName);
    setError("");

    try {
      const response = await fetch("/api/customer/101", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: newName
        })
      });

      if (!response.ok) {
        throw new Error("Update failed");
      }

      const result = await response.json();

      setName(result.name);

    } catch (error) {
      // Rollback
      setName(previousName);
      setError("Unable to update profile");
    }
  }

  return (
    <>
      <h2>{name}</h2>

      <button onClick={() => updateName("Sudhir Jedhe")}>
        Update Name
      </button>

      {error && <p>{error}</p>}
    </>
  );
}
```

**How it works:**

1. Save the previous value.
2. Update the UI immediately.
3. Send the API request.
4. If successful, accept the server response.
5. If unsuccessful, restore the previous value.

**Senior-level point:**

For concurrent optimistic updates, a simple rollback can overwrite newer changes.

Use mutation identifiers, version checks, or a query-cache rollback strategy.

TanStack Query provides `onMutate`, `onError`, `onSuccess`, and `onSettled` for implementing this pattern.

## **26. How would you handle browser refresh while a mutation is pending?**

**Scenario:**

A customer submits a ₹5,000 payment.

The API request is still processing.

The user accidentally refreshes the browser.

What happens?

The React component state disappears, and the client might lose track of the pending mutation.

**Answer:**

Do not rely on React component state as the source of truth for financial transactions.

Use a server-side transaction lifecycle.

**Recommended architecture:**

**React application**

User submits ₹5,000

**Backend payment API**

Create transaction ID and idempotency key

**Database**

Save transaction as PROCESSING

**Payment provider**

Process payment

When the user refreshes:

1. React application loads again.
2. Retrieve the pending transaction ID from a safe client-side reference or authenticated server session.
3. Call the backend transaction-status API.
4. Display PROCESSING, SUCCESS, or FAILED.
5. Do not submit a new payment automatically.

Example:

```javascript
async function getPaymentStatus(transactionId) {
  const response = await fetch(
    `/api/payments/${transactionId}`,
    { credentials: "include" }
  );

  if (!response.ok) {
    throw new Error("Unable to retrieve payment status");
  }

  return response.json();
}
```

**Senior-level point:**

For critical mutations, implement:

* Server-side transaction persistence.
* Idempotency keys.
* Payment-provider reconciliation.
* Webhooks.
* Transaction status polling.
* Durable background processing.

Browser refresh must never cause a second debit.

## **27. How would you prevent duplicate POST requests?**

**Scenario:**

The user clicks the Submit Payment button multiple times.

The browser sends multiple POST requests.

You must prevent duplicate transactions.

**Answer:**

Use multiple layers of protection.

**Frontend protection:**

```javascript
import { useState } from "react";

function PaymentForm() {
  const [loading, setLoading] = useState(false);

  async function submitPayment() {
    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch("/api/payments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          amount: 5000
        })
      });

      if (!response.ok) {
        throw new Error("Payment failed");
      }

      const result = await response.json();

      console.log(result);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button onClick={submitPayment} disabled={loading}>
      {loading ? "Processing..." : "Pay ₹5,000"}
    </button>
  );
}
```

**Backend protection: Idempotency key**

```javascript
const idempotencyKey = crypto.randomUUID();

await fetch("/api/payments", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Idempotency-Key": idempotencyKey
  },
  body: JSON.stringify({
    amount: 5000
  })
});
```

The same logical payment attempt must reuse the same key for retries.

The backend should:

1. Store the idempotency key.
2. Associate it with the transaction and request payload.
3. Enforce uniqueness in persistent storage.
4. Return the original result for duplicate requests.
5. Reject reuse of the same key with a different payload.

**Senior-level point:**

Frontend button disabling is a UX improvement, not a guarantee.

True duplicate prevention must happen on the backend, ideally with database-level uniqueness and payment-provider idempotency.

## **28. How would you implement CSRF protection with cookie-based authentication?**

**Scenario:**

Your banking application uses cookies to authenticate users.

A malicious website attempts to submit a request to your banking API using the user's existing authentication cookie.

This is a Cross-Site Request Forgery (CSRF) attack.

**Answer:**

Use multiple security mechanisms.

**1. Configure secure cookies**

```http
Set-Cookie: session=abc123;
HttpOnly;
Secure;
SameSite=Lax;
Path=/
```

* `HttpOnly`: JavaScript cannot read the cookie.
* `Secure`: Cookie is sent over HTTPS.
* `SameSite`: Restricts cross-site cookie sending.

**2. Implement CSRF token validation**

The backend generates a CSRF token.

The frontend sends it with state-changing requests.

```javascript
async function updateCustomer(data, csrfToken) {
  const response = await fetch("/api/customer", {
    method: "PATCH",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-Token": csrfToken
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error("Update failed");
  }

  return response.json();
}
```

**3. Backend validates the token**

The server checks whether the supplied token matches the expected token for that session.

**Additional protections:**

* Validate Origin and, where appropriate, Referer.
* Restrict CORS to trusted origins.
* Avoid state-changing GET requests.
* Use appropriate SameSite cookie settings.

**Senior-level point:**

HttpOnly prevents JavaScript from reading cookies, but it does not prevent CSRF by itself. CSRF protection and XSS protection address different security threats.

## **29. How would you prevent sensitive information from leaking through error logs?**

**Scenario:**

Your financial application sends API error objects to a centralized logging service.

The logs accidentally contain:

* Access tokens.
* Customer email addresses.
* Bank account numbers.
* Payment information.
* Passwords.

This creates a serious security risk.

**Answer:**

Implement centralized error sanitization.

**Example:**

```javascript
const sensitiveFields = [
  "password",
  "token",
  "accessToken",
  "refreshToken",
  "accountNumber",
  "cardNumber",
  "authorization"
];

function sanitizeData(data) {
  if (Array.isArray(data)) {
    return data.map(sanitizeData);
  }

  if (data && typeof data === "object") {
    return Object.fromEntries(
      Object.entries(data).map(([key, value]) => [
        key,
        sensitiveFields.includes(key)
          ? "[REDACTED]"
          : sanitizeData(value)
      ])
    );
  }

  return data;
}
```

Usage:

```javascript
try {
  await apiClient("/api/customer");
} catch (error) {
  const safeError = sanitizeData({
    message: error.message,
    status: error.status,
    requestId: error.requestId
  });

  console.error(safeError);
}
```

**Important:** Sanitizing only error objects is insufficient. Also sanitize request headers, request bodies, URLs, response bodies, and telemetry attributes.

**Senior-level security practices:**

1. Never log passwords or authentication tokens.
2. Mask personally identifiable information.
3. Avoid logging full payment payloads.
4. Use request correlation IDs.
5. Apply role-based access to logs.
6. Define log retention policies.
7. Encrypt logs in transit and at rest.
8. Sanitize data on the server as well as the frontend.

**Senior-level point:**

Prefer an allowlist of safe logging fields rather than attempting to identify every possible sensitive field using a denylist.

## **30. How would you migrate this implementation to TanStack Query or Redux Toolkit Query?**

**Scenario:**

Your React application has grown significantly.

You have implemented:

* API caching.
* Request deduplication.
* Loading states.
* Retry handling.
* Error handling.
* Request cancellation.
* Background refetching.
* Cache invalidation.

Maintaining all this custom logic has become difficult.

You want to migrate to a dedicated server-state management library.

**Answer:**

I would evaluate TanStack Query and Redux Toolkit Query based on the existing application architecture.

### **Option A: TanStack Query**

Install:

```bash
npm install @tanstack/react-query
```

**Step 1: Configure QueryClient**

```javascript
import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60000,
      retry: 2,
      refetchOnWindowFocus: true
    }
  }
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Dashboard />
    </QueryClientProvider>
  );
}

export default App;
```

**Step 2: Create a customer API**

```javascript
export async function fetchCustomer({ signal }) {
  const response = await fetch("/api/customers/101", {
    signal
  });

  if (!response.ok) {
    throw new Error("Customer API failed");
  }

  return response.json();
}
```

**Step 3: Use useQuery**

```javascript
import { useQuery } from "@tanstack/react-query";
import { fetchCustomer } from "./api";

function CustomerProfile() {
  const {
    data,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ["customer", 101],
    queryFn: fetchCustomer
  });

  if (isLoading) return <p>Loading...</p>;

  if (isError) {
    return <p>{error.message}</p>;
  }

  return <h2>{data.name}</h2>;
}
```

**Step 4: Implement mutation and cache invalidation**

```javascript
import {
  useMutation,
  useQueryClient
} from "@tanstack/react-query";

function UpdateCustomer() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async updatedCustomer => {
      const response = await fetch(
        "/api/customers/101",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(updatedCustomer)
        }
      );

      if (!response.ok) {
        throw new Error("Update failed");
      }

      return response.json();
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["customer", 101]
      });
    }
  });

  return (
    <button
      onClick={() => mutation.mutate({ name: "Sudhir" })}
      disabled={mutation.isPending}
    >
      Update Customer
    </button>
  );
}
```

### **Option B: Redux Toolkit Query**

RTK Query is particularly useful when your application already uses Redux Toolkit.

Install:

```bash
npm install @reduxjs/toolkit react-redux
```

**Step 1: Create API slice**

```javascript
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const customerApi = createApi({
  reducerPath: "customerApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "/api"
  }),

  tagTypes: ["Customer"],

  endpoints: builder => ({
    getCustomer: builder.query({
      query: id => `/customers/${id}`,
      providesTags: ["Customer"]
    }),

    updateCustomer: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/customers/${id}`,
        method: "PATCH",
        body
      }),

      invalidatesTags: ["Customer"]
    })
  })
});

export const {
  useGetCustomerQuery,
  useUpdateCustomerMutation
} = customerApi;
```

**Step 2: Configure Redux store**

```javascript
import { configureStore } from "@reduxjs/toolkit";
import { customerApi } from "./customerApi";

export const store = configureStore({
  reducer: {
    [customerApi.reducerPath]: customerApi.reducer
  },

  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(
      customerApi.middleware
    )
});
```

**Step 3: Use inside React**

```javascript
function CustomerProfile() {
  const {
    data,
    isLoading,
    isError
  } = useGetCustomerQuery(101);

  if (isLoading) return <p>Loading...</p>;

  if (isError) return <p>Unable to load customer</p>;

  return <h2>{data.name}</h2>;
}
```

### **TanStack Query vs Redux Toolkit Query**

| Feature                  | TanStack Query          | RTK Query                |
| ------------------------ | ----------------------- | ------------------------ |
| API caching              | Yes                     | Yes                      |
| Request deduplication    | Yes                     | Yes                      |
| Automatic loading states | Yes                     | Yes                      |
| Cache invalidation       | Query keys              | Tags                     |
| Mutations                | useMutation             | Mutation endpoints       |
| Redux dependency         | No                      | Yes                      |
| Background refetching    | Yes                     | Yes                      |
| Request cancellation     | Supported               | Supported                |
| Best fit                 | Server-state management | Redux-based applications |

**My senior-level approach:**

* Use TanStack Query when the primary requirement is server-state management without needing Redux.
* Use RTK Query when Redux Toolkit is already the application's central state-management solution.
* Keep local UI state in `useState` or `useReducer`.
* Keep server data in the query library.
* Avoid duplicating the same server data in Redux and TanStack Query.

# **Final senior-level interview revision**

These are the most important concepts to remember from all 30 questions.

| Topic                     | Key concept                        |
| ------------------------- | ---------------------------------- |
| Fetch fundamentals        | `response.ok`, `response.json()`   |
| React effects             | `useEffect`, dependencies, cleanup |
| Request cancellation      | `AbortController`                  |
| Stale responses           | Request ID, cancellation           |
| Duplicate requests        | Promise caching, deduplication     |
| Shared requests           | Reference counting                 |
| Timeout                   | `AbortSignal.timeout()`            |
| Retry                     | Exponential backoff + jitter       |
| Partial responses         | `Promise.allSettled()`             |
| Pagination                | Functional state updates, cursors  |
| API architecture          | Centralized API client             |
| Authentication            | Single-flight token refresh        |
| Optimistic updates        | Immediate update + rollback        |
| Payment reliability       | Idempotency keys, reconciliation   |
| Security                  | CSRF, HttpOnly, sanitization       |
| Advanced state management | TanStack Query, RTK Query          |

## **Which questions should you prioritize for a senior React interview?**

High priority

1. **Q11:** Preventing stale API responses.
2. **Q12:** Sharing one API request across multiple components.
3. **Q15:** Retry with exponential backoff.
4. **Q21:** Centralized Fetch architecture.
5. **Q22:** Handling simultaneous 401 responses.
6. **Q24:** Shared API cancellation.
7. **Q25:** Optimistic updates and rollback.
8. **Q27:** Preventing duplicate payment requests.
9. **Q28:** CSRF protection.
10. **Q30:** TanStack Query vs RTK Query.

**My recommendation:** Don't just memorize the answers. Practice explaining the architecture, writing the code, discussing edge cases, and identifying production risks.

The strongest senior-level answers explain not only *how to implement something*, but also *why that approach is safe and scalable in a real application*.

**Scenario: Multiple components request the same API simultaneously.**

Your React application has three components:

* `Header` requests customer details.
* `Profile` requests customer details.
* `AccountSummary` requests customer details.

All three components call:

```javascript
fetch("/api/customers/101");
```

All components mount simultaneously.

Your backend receives three identical API requests, increasing server load and causing unnecessary database queries.

**How would you design a centralized Fetch-based solution to ensure that only one API request is made and all three components receive the same response?**

Consider:

1. In-flight request deduplication.
2. Promise caching.
3. Error cleanup.
4. Component unmounting.
5. Cache expiration and stale data.

## **Solution: Centralized Fetch with Promise Caching**

I would implement a **centralized API service with in-flight request deduplication and response caching**.

Instead of allowing every component to call `fetch()` independently, all components call the same API service. The service maintains a shared Promise so simultaneous requests for the same customer reuse one network request.

### **1. Centralized API service**

Create a file named `customerService.js`.

```javascript

const cache = new Map();
const inFlightRequests = new Map();

const CACHE_TTL = 30 * 1000; // 30 seconds

export function getCustomer(customerId) {
  const cacheKey = `customer:${customerId}`;

  // 1. Return fresh cached response
  const cached = cache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return Promise.resolve(cached.data);
  }

  // 2. Reuse an existing in-flight request
  if (inFlightRequests.has(cacheKey)) {
    return inFlightRequests.get(cacheKey);
  }

  // 3. Create a new request
  const request = fetch(`/api/customers/${customerId}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      return response.json();
    })
    .then((data) => {
      // 4. Cache successful response
      cache.set(cacheKey, {
        data,
        timestamp: Date.now(),
      });

      return data;
    })
    .finally(() => {
      // 5. Always clean up the in-flight request
      inFlightRequests.delete(cacheKey);
    });

  // Store the Promise immediately
  inFlightRequests.set(cacheKey, request);

  return request;
}

```

### **2. Reusable custom hook**

All components can use the same custom hook.

```javascript

import { useEffect, useState } from "react";
import { getCustomer } from "./customerService";

export function useCustomer(customerId) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    setLoading(true);
    setError(null);

    getCustomer(customerId)
      .then((data) => {
        if (isMounted) {
          setCustomer(data);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [customerId]);

  return { customer, loading, error };
}

```

### **3. Use the hook in three components**

```javascript

function Header() {
  const { customer, loading } = useCustomer(101);

  if (loading) return <p>Loading...</p>;

  return <h2>{customer?.name}</h2>;
}

function Profile() {
  const { customer, loading } = useCustomer(101);

  if (loading) return <p>Loading...</p>;

  return <p>{customer?.email}</p>;
}

function AccountSummary() {
  const { customer, loading } = useCustomer(101);

  if (loading) return <p>Loading...</p>;

  return <p>Balance: {customer?.balance}</p>;
}

```

### **4. How does it work?**

**Three components mount simultaneously**

Header · Profile · AccountSummary

**getCustomer(101)**

Checks cache and in-flight request Map

**First component**

Creates request

**Other components**

Reuse Promise

**One Fetch API request**

GET /api/customers/101

**Same Promise resolves for all three components**

Each component updates its own state

### **5. Important production considerations**

| Scenario                    | Solution                                                            |
| --------------------------- | ------------------------------------------------------------------- |
| Three simultaneous requests | Share the same in-flight Promise                                    |
| API request fails           | `finally()` removes the Promise; next call can retry                |
| Component unmounts          | Ignore its result using `isMounted`; don't abort the shared request |
| Cache expires               | TTL determines when a new request is needed                         |
| Data becomes stale          | Use stale-while-revalidate if appropriate                           |
| Customer data changes       | Invalidate or update the cache after mutations                      |
| User logs out               | Clear user-specific cached data                                     |

**Important:** Do not let one component abort a shared request because the other two components may still need it. If cancellation is required, implement subscriber reference counting and abort only when all consumers have unsubscribed.

Also, production cache keys should include relevant identity and request context, such as tenant/user, so data is never shared across different users accidentally.

### **6. What happens if the API fails?**

Suppose all three components request customer `101`, and the backend returns HTTP 500.

1. All three receive the same rejected Promise.
2. All three can display an error state.
3. The `finally()` block removes the in-flight Promise.
4. The failed response is not stored in the success cache.
5. A later request can make a fresh API call.

This prevents a failed Promise from remaining cached indefinitely.

### **7. Interview-level conclusion**

I would explain it this way:

> I would create a centralized Fetch service using an in-flight Promise Map and a response cache. When multiple components request the same resource simultaneously, the first request creates and stores a Promise, while subsequent components reuse that Promise instead of triggering additional network calls. Once the request succeeds, I cache the response with a TTL. On failure, I remove the in-flight Promise so future requests can retry. For component unmounting, I avoid aborting a shared request while other consumers still need it. For production applications, I would also consider stale-while-revalidate, cache invalidation, and user-specific cache keys.

**Senior-level point:** This is essentially a simplified version of request deduplication and caching provided by libraries such as TanStack Query and RTK Query.

## **Next interview scenario**

**Scenario: Shared request cancellation**

Three components share the same customer API request:

* `Header` needs customer data.
* `Profile` needs customer data.
* `AccountSummary` needs customer data.

The API request is still running when `Profile` unmounts.

**How would you implement cancellation so that the request is aborted only when all three components have stopped needing the data?**

This tests:

* `AbortController`
* Subscriber reference counting
* Shared request lifecycle management
* Cleanup during component unmounting

## **Solution: AbortController with Subscriber Reference Counting**

I would maintain a centralized request manager that tracks how many components are currently subscribed to a particular API request.

**The key rule is: abort the request only when the subscriber count reaches zero.**

For example:

| Component      | Subscription |
| -------------- | ------------ |
| Header         | Active       |
| Profile        | Active       |
| AccountSummary | Active       |

When `Profile` unmounts, the count decreases from 3 to 2. The API request continues because two components still need the data.

When all three unmount, the count reaches zero and the request is aborted.

## **1. Centralized request manager**

Create `customerService.js`.

We need two Maps:

* `inFlightRequests`: stores active requests by customer ID.
* Each request entry stores its `AbortController`, shared Promise, and subscriber count.

```javascript

const inFlightRequests = new Map();

export function subscribeToCustomer(customerId) {
  const key = `customer:${customerId}`;

  let entry = inFlightRequests.get(key);

  // Create a request only if one doesn't already exist
  if (!entry) {
    const controller = new AbortController();

    entry = {
      controller,
      subscribers: 0,
      settled: false,
      promise: null,
    };

    const request = fetch(`/api/customers/${customerId}`, {
      signal: controller.signal,
    }).then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      return response.json();
    });

    entry.promise = request;

    inFlightRequests.set(key, entry);

    // Clean up after either success or failure.
    // Both handlers resolve, avoiding an unhandled rejection
    // from a separate finally() Promise.
    request.then(
      () => cleanup(),
      () => cleanup()
    );

    function cleanup() {
      entry.settled = true;

      // Don't delete a newer request for the same key
      if (inFlightRequests.get(key) === entry) {
        inFlightRequests.delete(key);
      }
    }
  }

  // Register this component as a subscriber
  entry.subscribers += 1;

  let released = false;

  return {
    promise: entry.promise,

    release() {
      // Prevent duplicate cleanup
      if (released) return;
      released = true;

      entry.subscribers -= 1;

      // Abort only when nobody needs this request
      if (entry.subscribers === 0 && !entry.settled) {
        // Remove immediately so a new subscriber can start
        // a fresh request rather than reuse an aborted one.
        if (inFlightRequests.get(key) === entry) {
          inFlightRequests.delete(key);
        }

        entry.controller.abort();
      }
    },
  };
}

```

## **2. Reusable React hook**

Each component subscribes when it mounts and releases its subscription when it unmounts.

```javascript

import { useEffect, useState } from "react";
import { subscribeToCustomer } from "./customerService";

export function useCustomer(customerId) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError(null);

    const subscription = subscribeToCustomer(customerId);

    subscription.promise
      .then((data) => {
        if (active) {
          setCustomer(data);
        }
      })
      .catch((err) => {
        if (active && err.name !== "AbortError") {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
      subscription.release();
    };
  }, [customerId]);

  return { customer, loading, error };
}

```

The `active` flag prevents an unmounted component from updating its state. The `release()` method manages the shared request's lifecycle.

## **3. How reference counting works**

**Initial state**

Active subscribers

# **3**

Header

Profile

AccountSummary

**Profile unmounts**

Active subscribers

# **2**

Header

AccountSummary

Profile

Request continues

**Header and AccountSummary unmount**

Active subscribers

# **0**

AbortController.abort()

The shared network request is cancelled.

## **4. Important edge cases**

| Situation                        | Expected behavior                                   |
| -------------------------------- | --------------------------------------------------- |
| One component unmounts           | Decrease subscriber count                           |
| Two components unmount           | Keep request running for remaining subscriber       |
| All components unmount           | Abort request                                       |
| API returns HTTP 500             | Shared Promise rejects; request entry is cleaned up |
| API is aborted                   | Ignore `AbortError` in unmounted components         |
| New component mounts after abort | Create a fresh request                              |
| API succeeds                     | Existing subscribers receive the same response      |

## **5. Senior-level considerations**

**A. Avoid duplicate release**

The `released` flag ensures that one component cannot accidentally decrement the subscriber count twice.

**B. Avoid deleting a newer request**

The identity check:

```javascript
if (inFlightRequests.get(key) === entry) {
  inFlightRequests.delete(key);
}
```

prevents an older request's cleanup from deleting a newer request for the same customer.

**C. React Strict Mode**

In development, React Strict Mode can run an effect's setup-cleanup-setup cycle. Immediate cancellation during cleanup can therefore cause an additional request.

A production-grade request manager can use a short cancellation grace period or a query library that manages observer lifecycles.

**D. AbortController limitations**

Aborting Fetch cancels the client-side request, but it does not guarantee that the backend has stopped processing it. Server-side cancellation requires backend and infrastructure support.

**E. Cache completed responses separately**

This example shares only in-flight requests. To avoid another request after the first one completes, add a response cache with TTL and invalidation, as in the previous scenario.

## **6. Interview-ready conclusion**

> I would implement a centralized request manager using AbortController and reference counting. Every component subscribing to the same API request increments the subscriber count. When a component unmounts, it releases its subscription and decrements the count. The request continues as long as at least one subscriber remains. When the count reaches zero, the manager aborts the request. I would also handle AbortError, prevent duplicate cleanup, clean up failed requests, and ensure that a new subscriber never reuses an already-aborted request.

**The key distinction:** Request deduplication ensures only one API request is created; reference counting ensures that shared request is cancelled only when nobody needs it.

## **Next senior React scenario**

**Scenario: API request race condition**

A user opens customer `101`, and the application starts an API request.

Before it finishes, the user navigates to customer `202`.

The response for customer `202` arrives first, followed by the delayed response for customer `101`.

**How would you prevent the old response for customer&#x20;**`101`**&#x20;from overwriting the latest customer&#x20;**`202`**&#x20;data?**

This tests request cancellation, stale response prevention, `AbortController`, and race-condition handling.

## **Solution: AbortController + Stale Response Prevention**

I would handle this using **AbortController and request lifecycle validation**.

The main problem is that API responses can arrive in a different order from the requests.

We must ensure that only the latest request is allowed to update the component state.

There are two important protections:

1. Cancel the previous request when the customer ID changes.
2. Ignore responses from outdated requests, even if cancellation is unsuccessful or too late.

## **1. React implementation using AbortController**

```javascript
import { useEffect, useState } from "react";

function CustomerProfile({ customerId }) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCustomer() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `/api/customers/${customerId}`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        // Prevent stale response from updating state
        if (!controller.signal.aborted) {
          setCustomer(data);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchCustomer();

    // Cancel previous request when customerId changes
    return () => {
      controller.abort();
    };
  }, [customerId]);

  if (loading) return <p>Loading customer...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>{customer?.name}</h2>
      <p>{customer?.email}</p>
    </div>
  );
}

export default CustomerProfile;
```

## **2. How does it work?**

**Step 1: User opens customer 101**

Request A starts: GET /api/customers/101

Request A running

**Step 2: User navigates to customer 202**

Effect cleanup aborts Request A. Request B starts.

Request A aborted

Request B running

**Step 3: Customer 202 response arrives**

Latest response accepted

setCustomer(data) updates the UI.

**Step 4: Delayed customer 101 response**

Stale response rejected

An aborted request cannot update the UI through this effect.

## **3. Alternative: Request ID approach**

Sometimes cancellation is not sufficient. For example:

* An API abstraction does not support AbortController.
* A response has already arrived and its processing has started.
* Some asynchronous processing continues after Fetch completes.

In that situation, use a request ID to identify the latest request.

```javascript
import { useEffect, useRef, useState } from "react";

function CustomerProfile({ customerId }) {
  const requestIdRef = useRef(0);
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    const currentRequestId = ++requestIdRef.current;

    async function fetchCustomer() {
      try {
        const response = await fetch(
          `/api/customers/${customerId}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch customer");
        }

        const data = await response.json();

        // Accept only the latest request
        if (currentRequestId === requestIdRef.current) {
          setCustomer(data);
        }
      } catch (error) {
        if (currentRequestId === requestIdRef.current) {
          console.error(error);
        }
      }
    }

    fetchCustomer();
  }, [customerId]);

  return <h2>{customer?.name}</h2>;
}
```

Here, `useRef` stores the latest request ID without triggering another render.

## **4. Comparison**

| Approach         | Purpose                                         |
| ---------------- | ----------------------------------------------- |
| AbortController  | Cancels unnecessary network work                |
| Request ID       | Prevents outdated responses from updating state |
| Cleanup function | Handles previous effect lifecycle               |
| `useRef`         | Stores request identity without rendering       |

**My recommendation:** Use AbortController plus a stale-response guard. They solve related but different problems. In complex applications, also consider how loading and error states are associated with the current request.

## **5. Interview-ready answer**

> I would use AbortController inside useEffect. Whenever the customer ID changes, React executes the previous effect's cleanup function, which aborts the previous API request. The new effect starts a request for the latest customer ID. I would also check whether the request was aborted before updating component state. If cancellation is not supported or asynchronous processing can continue after the response arrives, I would use a request ID with useRef to ensure that only the latest request updates the UI. This prevents stale API responses from overwriting current customer data.

## **Next senior React scenario**

**Scenario: Search API with rapid user input**

A user types `React`, one character at a time, into a search box.

Your application sends an API request for every keystroke:

* `R`
* `Re`
* `Rea`
* `Reac`
* `React`

The backend receives five requests, and responses may arrive out of order.

**How would you optimize this search functionality using debounce, AbortController, and stale response prevention?**

This tests real-world search optimization and asynchronous request management.

## **Solution: Debounce + AbortController + Stale Response Prevention**

I would combine three techniques to optimize the search functionality:

1. **Debounce:** Wait until the user stops typing before making an API request.
2. **AbortController:** Cancel the previous API request when a new search begins.
3. **Request ID:** Ensure only the latest request can update the UI.

This reduces unnecessary backend calls and prevents outdated search results from appearing.

## **1. Complete React implementation**

Create `SearchComponent.jsx`.

```javascript

import { useEffect, useRef, useState } from "react";

function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const requestIdRef = useRef(0);

  useEffect(() => {
    const query = searchTerm.trim();

    // Clear results for empty search
    if (!query) {
      setResults([]);
      setLoading(false);
      setError(null);
      return;
    }

    // 1. Create debounce timer
    const timer = setTimeout(async () => {
      const controller = new AbortController();

      // 2. Generate unique request ID
      const currentRequestId = ++requestIdRef.current;

      try {
        setLoading(true);
        setError(null);

        // 3. Make API request
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Search API failed");
        }

        const data = await response.json();

        // 4. Prevent stale response updates
        if (currentRequestId === requestIdRef.current) {
          setResults(data);
        }
      } catch (err) {
        if (
          err.name !== "AbortError" &&
          currentRequestId === requestIdRef.current
        ) {
          setError(err.message);
        }
      } finally {
        if (currentRequestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    }, 500);

    // 5. Cleanup previous timer and request
    return () => {
      clearTimeout(timer);
    };
  }, [searchTerm]);

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        placeholder="Search..."
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {loading && <p>Searching...</p>}
      {error && <p>{error}</p>}

      {results.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}

export default SearchComponent;

```

**Important correction:** The implementation above clears the debounce timer, but it does not abort an already-running request when the input changes. For complete cancellation, keep the controller outside the timer callback.

## **2. Improved production implementation**

This version handles all three requirements together.

```javascript

import { useEffect, useRef, useState } from "react";

function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const requestIdRef = useRef(0);

  useEffect(() => {
    const query = searchTerm.trim();

    // Invalidate previous requests immediately
    const currentRequestId = ++requestIdRef.current;

    if (!query) {
      setResults([]);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (currentRequestId === requestIdRef.current) {
          setResults(data);
        }
      } catch (err) {
        if (
          err.name !== "AbortError" &&
          currentRequestId === requestIdRef.current
        ) {
          setError(err.message);
        }
      } finally {
        if (currentRequestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    }, 500);

    return () => {
      // Cancel pending debounce
      clearTimeout(timer);

      // Abort previous running request
      controller.abort();
    };
  }, [searchTerm]);

  return (
    <div>
      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search products..."
      />

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {results.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}

export default SearchComponent;

```

## **3. How does debounce work?**

Suppose the user types `React` with a 500 ms debounce.

## **User typing timeline**

R

0 ms

Timer resets

Re

100 ms

Timer resets

Rea

200 ms

Timer resets

Reac

300 ms

Timer resets

React

400 ms

Timer resets

**500 ms after final keystroke**

One API request

Only the final query, `React`, is sent after the user pauses.

Without debounce, five requests are sent. With debounce, typically only one request is sent for this typing sequence.

## **4. Why do we need all three techniques?**

| Technique       | Responsibility                              |
| --------------- | ------------------------------------------- |
| Debounce        | Prevent excessive API calls                 |
| AbortController | Cancel previous network requests            |
| Request ID      | Prevent stale responses from updating state |

Consider this situation:

* Request A: Search `Re`
* Request B: Search `React`
* Request B completes first.
* Request A completes later.

Even if cancellation is too late, the request ID check prevents Request A from overwriting Request B's results.

## **5. Senior-level considerations**

1. **Debounce duration:** 300–500 ms is a reasonable starting point; tune it based on user experience.
2. **Minimum search length:** Avoid sending requests for one-character queries if the business requirement allows it.
3. **Loading state:** Associate loading with the latest request, not an older request.
4. **Empty query:** Clear results and cancel pending work.
5. **Backend optimization:** Add pagination, server-side filtering, rate limiting and appropriate database indexes.
6. **Caching:** Cache frequently repeated search queries where appropriate.
7. **Accessibility:** Announce loading and result counts using an accessible live region.

## **6. Interview-ready answer**

> I would implement a 500 ms debounce so the API is called only after the user stops typing. I would use AbortController to cancel the previous request whenever the search term changes. Additionally, I would maintain a request ID using useRef to ensure that only the latest request updates the component state. This protects against race conditions where older API responses arrive after newer responses. I would also clean up pending timers and requests inside the useEffect cleanup function.

## **Next senior React scenario**

**Scenario: Search API caching**

A user searches for `React`, then `Angular`, and then searches for `React` again.

Your application currently sends another API request for `React`, even though the same search results were fetched a few seconds ago.

**How would you implement a centralized search cache using Map, TTL, Promise caching and stale-while-revalidate?**

This tests API caching, request deduplication, cache invalidation and frontend performance.

## **Solution: Centralized Search Cache with Map, TTL and Stale-While-Revalidate**

I would implement a centralized search service that maintains:

1. **Response cache:** Stores completed search results.
2. **TTL (Time to Live):** Defines how long cached data remains fresh.
3. **Promise cache:** Prevents duplicate API requests for the same query while a request is running.
4. **Stale-while-revalidate:** Immediately displays previously cached results while fetching fresh data in the background.

The goal is to avoid unnecessary API calls without showing outdated data indefinitely.

## **1. Architecture**

We can maintain two Maps:

| Map                | Responsibility                                            |
| ------------------ | --------------------------------------------------------- |
| `responseCache`    | Stores search results and timestamps                      |
| `inFlightRequests` | Stores ongoing API Promises to prevent duplicate requests |

Example:

```javascript
responseCache = {
  React: {
    data: [...],
    timestamp: 123456789
  }
};
```

If the user searches for `React` again within the TTL, we can return the cached result immediately.

## **2. Centralized Fetch service implementation**

Create `searchService.js`.

```javascript

const responseCache = new Map();
const inFlightRequests = new Map();

const CACHE_TTL = 30 * 1000;       // 30 seconds
const MAX_STALE_TIME = 5 * 60 * 1000; // 5 minutes

// Fetch and cache search results
function fetchSearchResults(query) {
  const key = query.toLowerCase().trim();

  // Reuse an existing request
  if (inFlightRequests.has(key)) {
    return inFlightRequests.get(key);
  }

  const request = fetch(
    `/api/search?q=${encodeURIComponent(key)}`
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      return response.json();
    })
    .then((data) => {
      // Cache only successful responses
      responseCache.set(key, {
        data,
        timestamp: Date.now(),
      });

      return data;
    })
    .finally(() => {
      // Remove completed or failed request
      if (inFlightRequests.get(key) === request) {
        inFlightRequests.delete(key);
      }
    });

  inFlightRequests.set(key, request);

  return request;
}

// Public centralized search method
export function getSearchResults(query) {
  const key = query.toLowerCase().trim();

  if (!key) {
    return {
      data: [],
      isStale: false,
      promise: Promise.resolve([]),
    };
  }

  const cached = responseCache.get(key);
  const age = cached ? Date.now() - cached.timestamp : Infinity;

  // 1. Fresh cache: no API request
  if (cached && age < CACHE_TTL) {
    return {
      data: cached.data,
      isStale: false,
      promise: Promise.resolve(cached.data),
    };
  }

  // 2. Stale but usable cache:
  // Return old data and refresh in background
  if (cached && age < MAX_STALE_TIME) {
    return {
      data: cached.data,
      isStale: true,
      promise: fetchSearchResults(key),
    };
  }

  // 3. No usable cache: wait for API response
  return {
    data: null,
    isStale: true,
    promise: fetchSearchResults(key),
  };
}

// Cache invalidation
export function invalidateSearchCache(query) {
  responseCache.delete(query.toLowerCase().trim());
}

// Clear all cached search results
export function clearSearchCache() {
  responseCache.clear();
}

```

Notice that the in-flight Promise is stored immediately. If two components search for `React` simultaneously, both receive the same Promise.

## **3. Reusable React custom hook**

Create `useSearch.js`.

```javascript

import { useEffect, useState } from "react";
import { getSearchResults } from "./searchService";

export function useSearch(searchTerm) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const query = searchTerm.trim();

    if (!query) {
      setResults([]);
      setLoading(false);
      setRefreshing(false);
      setError(null);
      return;
    }

    const { data, isStale, promise } =
      getSearchResults(query);

    // Display cached data immediately
    if (data !== null) {
      setResults(data);
    }

    setLoading(data === null);
    setRefreshing(data !== null && isStale);
    setError(null);

    promise
      .then((freshData) => {
        if (active) {
          setResults(freshData);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
          setRefreshing(false);
        }
      });

    return () => {
      active = false;
    };
  }, [searchTerm]);

  return {
    results,
    loading,
    refreshing,
    error,
  };
}

```

The `active` flag prevents an old query's response from updating the UI after the user has moved to another query.

## **4. Use it in the search component**

```javascript

import { useState } from "react";
import { useSearch } from "./useSearch";

function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState("");

  const {
    results,
    loading,
    refreshing,
    error,
  } = useSearch(searchTerm);

  return (
    <div>
      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
      />

      {loading && <p>Loading...</p>}
      {refreshing && <p>Updating results...</p>}
      {error && <p>{error}</p>}

      {results.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}

export default SearchComponent;

```

For a real search box, I would combine this hook with the 500 ms debounce from the previous scenario. That way, caching and request deduplication work alongside reduced request frequency.

## **5. What happens in the React → Angular → React scenario?**

Assume the cache TTL is 30 seconds.

1. **User searches React**

   API request 1

   Backend returns React results. Results are stored in `responseCache`.
2. **User searches Angular**

   API request 2

   Angular results are stored separately using the Angular cache key.
3. **User searches React again within 30 seconds**

   Cache hit

   React results are returned immediately. No API request is made.
4. **User searches React after 30 seconds but within 5 minutes**

   Background refresh

   Old React results appear immediately while a new API request fetches updated results.
5. **User searches React after 5 minutes**

   Fresh API request

   The old cache entry is no longer considered usable.

## **6. How do the four caching techniques differ?**

| Technique              | Purpose                                     |
| ---------------------- | ------------------------------------------- |
| Map                    | Stores cached responses                     |
| TTL                    | Defines how long data is fresh              |
| Promise caching        | Prevents duplicate simultaneous requests    |
| Stale-while-revalidate | Displays old data while fetching fresh data |

### **Important production considerations**

**1. Cache invalidation**

When search-related data changes, invalidate affected cache entries. For example:

```javascript
invalidateSearchCache("react");
```

For a large search system, use versioning or generation checks so an older in-flight request cannot repopulate a cache after it has been invalidated.

**2. Cache key design**

Don't use only the search text if results depend on other parameters.

A production cache key might include:

```javascript
const key = JSON.stringify({
  query: searchTerm.toLowerCase().trim(),
  page: 1,
  category: "technology",
  tenantId: currentTenantId,
});
```

Include the relevant user or tenant identity to avoid sharing private results across accounts.

**3. Memory management**

A Map can grow indefinitely. Add:

* Maximum cache entries.
* LRU eviction.
* TTL cleanup.
* Cache clearing on logout.

**4. Error handling**

If background refresh fails, keep showing the previously cached results and indicate that refreshing failed. If there is no cached data, display the error normally.

**5. Shared request cancellation**

Don't abort a shared Promise just because one component unmounts. Use subscriber reference counting if cancellation is required.

## **7. Senior-level interview answer**

> I would implement a centralized search service using two Maps: one for completed API responses and another for in-flight Promises. Each cache entry would have a timestamp, allowing me to implement TTL-based expiration.
>
> When the user searches for a query, I first check whether fresh cached data exists. If it does, I return it without making an API call. If the data is stale but still usable, I immediately return the cached response and trigger a background refresh using stale-while-revalidate.
>
> If multiple components request the same query simultaneously, I reuse the existing in-flight Promise so only one network request is made.
>
> I would also implement cache invalidation, error cleanup, maximum cache size, and user-specific cache keys to make the solution production-ready.

**Senior developer insight:** This is a simplified implementation of caching and request deduplication provided by libraries such as TanStack Query and RTK Query.

## **Next senior React scenario**

**Scenario: Multiple components share cached data, but one component updates it.**

Three components display the same customer information:

* `Header` displays the customer name.
* `Profile` displays customer details.
* `AccountSummary` displays account information.

The Profile component updates the customer's name successfully through a PUT API request.

However, Header still displays the old customer name because its cached data has not been updated.

**How would you design centralized cache invalidation or cache updates so all three components stay synchronized without unnecessarily refetching every API?**

This tests cache invalidation, optimistic updates, shared state management, and server-state synchronization.

## **Solution: Centralized Cache Updates with Optimistic Updates**

I would maintain a **single source of truth for customer data** instead of allowing each component to maintain independent copies of the same API response.

When the Profile component updates the customer's name, I would update the centralized cache. All subscribed components would receive the updated data automatically.

There are two main approaches:

1. **Cache update:** Update the existing cached customer object without making another GET request.
2. **Cache invalidation:** Mark the cached data as stale and refetch only the affected resource when necessary.

For this scenario, I prefer a direct cache update because the PUT response already confirms the updated customer information.

## **1. Architecture**

**Profile component**

Updates customer name

**PUT /api/customers/101**

Update successful

**Centralized customer cache**

customer:101 updated once

HeaderUpdated

ProfileUpdated

AccountSummaryUpdated

## **2. Centralized cache implementation**

We can use a Map to store customer data and a subscription mechanism to notify components when the cache changes.

Create `customerStore.js`.

```javascript

const cache = new Map();
const listeners = new Map();

export function getCustomer(customerId) {
  return cache.get(customerId) || null;
}

export function subscribeCustomer(customerId, callback) {
  if (!listeners.has(customerId)) {
    listeners.set(customerId, new Set());
  }

  listeners.get(customerId).add(callback);

  return () => {
    const subscribers = listeners.get(customerId);

    subscribers?.delete(callback);

    if (subscribers?.size === 0) {
      listeners.delete(customerId);
    }
  };
}

export function setCustomer(customerId, customer) {
  cache.set(customerId, customer);

  // Notify all subscribed components
  listeners.get(customerId)?.forEach((callback) => {
    callback(customer);
  });
}

export function updateCustomerCache(customerId, updates) {
  const existingCustomer = cache.get(customerId);

  if (!existingCustomer) return;

  const updatedCustomer = {
    ...existingCustomer,
    ...updates,
  };

  setCustomer(customerId, updatedCustomer);
}

export function invalidateCustomer(customerId) {
  cache.delete(customerId);

  listeners.get(customerId)?.forEach((callback) => {
    callback(null);
  });
}

```

This provides:

* Centralized customer data.
* Component subscriptions.
* Automatic notifications.
* Direct cache updates.
* Targeted cache invalidation.

## **3. Reusable custom hook**

Use `useSyncExternalStore` to subscribe React components to the centralized store.

This is preferable to manually managing subscriptions with `useEffect` because React provides consistent external-store subscription behavior.

Create `useCustomer.js`.

```javascript

import { useSyncExternalStore } from "react";
import {
  getCustomer,
  subscribeCustomer,
} from "./customerStore";

export function useCustomer(customerId) {
  const subscribe = (callback) =>
    subscribeCustomer(customerId, callback);

  const getSnapshot = () => getCustomer(customerId);

  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    getSnapshot
  );
}

```

For server-side rendering, `getServerSnapshot` should return a suitable server snapshot rather than assuming the browser cache is populated.

## **4. Update customer from Profile component**

When the PUT API succeeds, update the centralized cache.

```javascript

import { updateCustomerCache } from "./customerStore";

function Profile({ customerId }) {
  async function updateName(newName) {
    try {
      const response = await fetch(
        `/api/customers/${customerId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: newName,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Customer update failed");
      }

      const updatedCustomer = await response.json();

      // Update centralized cache
      // All subscribed components receive the update
      updateCustomerCache(customerId, updatedCustomer);

    } catch (error) {
      console.error(error);
    }
  }

  return (
    <button onClick={() => updateName("John Smith")}>
      Update Customer
    </button>
  );
}

```

The backend response should contain the authoritative updated customer object. If it returns only a success status, merge the confirmed changes into the existing cache or refetch the customer.

## **5. Consume the same customer data in all components**

**Header component**

```javascript
function Header() {
  const customer = useCustomer("101");

  return <h2>{customer?.name}</h2>;
}
```

**Profile component**

```javascript
function CustomerProfile() {
  const customer = useCustomer("101");

  return (
    <div>
      <h2>{customer?.name}</h2>
      <p>{customer?.email}</p>
    </div>
  );
}
```

**AccountSummary component**

```javascript
function AccountSummary() {
  const customer = useCustomer("101");

  return (
    <div>
      <p>{customer?.name}</p>
      <p>Balance: {customer?.balance}</p>
    </div>
  );
}
```

When Profile updates the customer name, all three components receive the new snapshot and re-render.

**Important:** The initial customer fetch must populate this same store. In production, also handle loading, errors, cache freshness, and authentication changes.

## **6. Optimistic update vs cache invalidation**

| Approach            | Behavior                                  | When to use                                                    |
| ------------------- | ----------------------------------------- | -------------------------------------------------------------- |
| Direct cache update | Update cache using confirmed PUT response | Server returns updated object                                  |
| Optimistic update   | Update UI before API confirms success     | Fast user experience                                           |
| Cache invalidation  | Mark affected cache as stale and refetch  | Server response is incomplete or related data may have changed |

### **Example: Optimistic update**

Suppose the user changes the customer name from `John` to `John Smith`.

1. Immediately update the centralized cache to `John Smith`.
2. Send the PUT request.
3. If successful, replace the optimistic data with the server response.
4. If unsuccessful, restore the previous cached data and show an error.

```javascript
async function updateCustomerName(customerId, newName) {
  const previous = getCustomer(customerId);

  // Optimistic update
  updateCustomerCache(customerId, {
    name: newName,
  });

  try {
    const response = await fetch(
      `/api/customers/${customerId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: newName }),
      }
    );

    if (!response.ok) {
      throw new Error("Update failed");
    }

    const updatedCustomer = await response.json();

    // Replace optimistic data with authoritative response
    setCustomer(customerId, updatedCustomer);

  } catch (error) {
    // Rollback optimistic update
    if (previous) {
      setCustomer(customerId, previous);
    }

    throw error;
  }
}
```

For concurrent mutations, a simple rollback can overwrite another successful update. A production implementation should track mutation versions or use a query library with mutation lifecycle handling.

## **7. How I would implement this using TanStack Query**

For a production React application, I would generally prefer TanStack Query rather than maintaining a custom cache and subscription system.

```javascript
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

function useCustomer(customerId) {
  return useQuery({
    queryKey: ["customer", customerId],
    queryFn: async () => {
      const response = await fetch(
        `/api/customers/${customerId}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch customer");
      }

      return response.json();
    },
  });
}

function useUpdateCustomer(customerId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (updates) => {
      const response = await fetch(
        `/api/customers/${customerId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updates),
        }
      );

      if (!response.ok) {
        throw new Error("Update failed");
      }

      return response.json();
    },

    onSuccess: (updatedCustomer) => {
      queryClient.setQueryData(
        ["customer", customerId],
        updatedCustomer
      );
    },
  });
}
```

All three components using the same query key automatically observe the updated cache.

If the PUT response doesn't contain the complete customer object, use:

```javascript
queryClient.invalidateQueries({
  queryKey: ["customer", customerId],
});
```

This triggers a targeted refetch rather than refetching every API.

## **8. Senior-level interview conclusion**

> I would maintain a centralized cache as the single source of truth for customer data. All components subscribe to the same customer query or store entry. When the Profile component successfully updates the customer, I update the cache using the authoritative API response. This automatically synchronizes Header, Profile, and AccountSummary without additional GET requests.
>
> If the API response is incomplete, I invalidate only the affected customer query and refetch it. For a better user experience, I can use optimistic updates with rollback on failure. In production, I would prefer TanStack Query or RTK Query because they provide cache synchronization, subscriptions, invalidation, and mutation lifecycle management.

## **Next senior React scenario**

**Scenario: Concurrent updates to the same customer**

Two components edit the same customer simultaneously:

* Profile updates the customer name to `John Smith`.
* AccountSettings updates the customer's phone number.
* Both components submit their PUT requests almost simultaneously.

One API response arrives before the other. The second response contains an older customer object and overwrites the first update in the frontend cache.

**How would you prevent lost updates and stale cache overwrites while maintaining synchronization across all components?**

This tests optimistic concurrency, versioning, ETags, cache update strategies, and concurrent mutation handling.

## **Solution: Optimistic Concurrency Control + Versioning + Cache Synchronization**

This scenario has two separate problems:

1. **Backend lost update:** One API request can overwrite another request's changes.
2. **Frontend stale cache overwrite:** An older API response can overwrite newer customer data in the React cache.

I would solve both using **optimistic concurrency control, entity versioning, and centralized cache updates**.

## **1. Understand the problem**

Assume the initial customer record is:

```javascript
{
  id: 101,
  name: "John",
  phone: "9876543210",
  version: 1
}
```

Two components submit updates simultaneously.

| Request   | Component       | Update             |
| --------- | --------------- | ------------------ |
| Request A | Profile         | Name = John Smith  |
| Request B | AccountSettings | Phone = 9999999999 |

Both requests initially read version `1`.

Suppose the backend processes them independently.

* Request A updates the name.
* Request B updates the phone using an older customer object.
* Request B overwrites the name with the old value.

The final record could become:

```javascript
{
  id: 101,
  name: "John",
  phone: "9999999999",
  version: 2
}
```

The name update is lost.

We need to prevent this.

## **2. Backend solution: Optimistic concurrency control**

I would introduce a version column in the customer database.

Example:

| Customer ID | Name | Phone      | Version |
| ----------- | ---- | ---------- | ------- |
| 101         | John | 9876543210 | 1       |

When updating a customer, the client sends the version it originally read.

Example request:

```http
PUT /api/customers/101
Content-Type: application/json
```

```json
{
  "name": "John Smith",
  "version": 1
}
```

The backend executes an atomic conditional update:

```sql
UPDATE customers
SET
    name = 'John Smith',
    version = version + 1
WHERE
    id = 101
    AND version = 1;
```

If one row is updated, the operation succeeds.

If zero rows are updated, another request has already modified the record.

The backend returns:

```http
409 Conflict
```

The frontend can then fetch the latest customer record and resolve the conflict.

**Important:** The backend must apply only the requested field changes. It should not replace the entire customer record with an old object received from the client.

## **3. Alternative: ETag and If-Match headers**

HTTP also provides a standard mechanism for optimistic concurrency.

The backend returns:

```http
ETag: "customer-101-v1"
```

The frontend sends that ETag with the update:

```http
PUT /api/customers/101
If-Match: "customer-101-v1"
Content-Type: application/json
```

If the record has changed, the server responds:

```http
412 Precondition Failed
```

The frontend knows that its version is outdated.

| Mechanism               | Conflict response       |
| ----------------------- | ----------------------- |
| Database version column | 409 Conflict            |
| ETag + If-Match         | 412 Precondition Failed |

Both approaches prevent stale writes when implemented correctly on the backend.

## **4. Frontend solution: Centralized cache with version checking**

Even if the backend protects the database, the frontend can still receive responses out of order.

For example:

* Request A returns version 2.
* Request B returns version 3.
* Request B updates the cache first.
* Request A arrives later with version 2.

We must prevent version 2 from overwriting version 3.

Create a centralized cache update function.

```javascript

const customerCache = new Map();

export function setCustomer(customerId, incomingCustomer) {
  const existing = customerCache.get(customerId);

  // Ignore an older response
  if (
    existing &&
    incomingCustomer.version < existing.version
  ) {
    return existing;
  }

  customerCache.set(customerId, incomingCustomer);

  return incomingCustomer;
}

```

This ensures that older server responses cannot overwrite newer cached records.

**Note:** This version comparison assumes the backend provides a monotonically increasing version for each customer and that all updates return the complete customer object.

## **5. Handle partial updates safely**

Another important improvement is to send only the changed fields instead of sending the entire customer object.

For example, Profile sends:

```javascript
{
  name: "John Smith"
}
```

AccountSettings sends:

```javascript
{
  phone: "9999999999"
}
```

The backend updates only the specified fields.

This reduces accidental overwrites of unrelated fields.

However, partial updates alone do not solve concurrent updates to the same field. Version checking is still necessary.

## **6. React implementation using TanStack Query**

For a production React application, I would use TanStack Query to maintain shared server state.

```javascript
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

function useUpdateCustomer(customerId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ updates, version }) => {
      const response = await fetch(
        `/api/customers/${customerId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...updates,
            version,
          }),
        }
      );

      if (response.status === 409) {
        throw new Error("CUSTOMER_VERSION_CONFLICT");
      }

      if (!response.ok) {
        throw new Error("Customer update failed");
      }

      return response.json();
    },

    onSuccess: (updatedCustomer) => {
      queryClient.setQueryData(
        ["customer", customerId],
        (current) => {
          if (
            current &&
            updatedCustomer.version < current.version
          ) {
            return current;
          }

          return updatedCustomer;
        }
      );
    },

    onError: async (error) => {
      if (error.message === "CUSTOMER_VERSION_CONFLICT") {
        await queryClient.invalidateQueries({
          queryKey: ["customer", customerId],
        });
      }
    },
  });
}
```

Both components use the same mutation hook:

```javascript
const updateCustomer = useUpdateCustomer(101);

// Profile
updateCustomer.mutate({
  updates: { name: "John Smith" },
  version: customer.version,
});

// AccountSettings
updateCustomer.mutate({
  updates: { phone: "9999999999" },
  version: customer.version,
});
```

If both requests use version 1, only one should succeed. The other receives a conflict and must reconcile with the latest server state.

## **7. How should the conflict be resolved?**

Suppose Profile's name update succeeds and increments the version to 2.

AccountSettings receives a conflict because it submitted version 1.

The correct flow is:

1. Fetch the latest customer record.
2. Preserve the latest name from the backend.
3. Reapply the user's intended phone update.
4. Submit the phone update using version 2.
5. Update the shared cache using the latest server response.

**Conflict resolution example**

Initial version

**1**

Profile updates name

Version 2

AccountSettings submits version 1

Conflict

Fetch latest customer

Version 2

Retry phone update with version 2

Version 3

**Final customer record**

```json
{
  "id": 101,
  "name": "John Smith",
  "phone": "9999999999",
  "version": 3
}
```

The retry should be bounded and only performed when the operation is safe to reapply. If the same field was changed by another user, the application may need to show a conflict-resolution UI instead of silently choosing a value.

## **8. Important senior-level considerations**

| Problem                       | Recommended solution                                             |
| ----------------------------- | ---------------------------------------------------------------- |
| Lost database updates         | Version column / ETag                                            |
| Old response overwrites cache | Compare server versions                                          |
| Unrelated fields overwritten  | PATCH with partial updates                                       |
| Simultaneous mutations        | Conflict detection and reconciliation                            |
| Failed optimistic update      | Rollback or refetch                                              |
| Multiple components           | Shared query cache                                               |
| Multiple browser tabs         | Server remains authoritative; optionally broadcast cache changes |
| Duplicate mutation submission | Idempotency key where appropriate                                |

**One important distinction:** A frontend request ID only protects the order of requests within a particular UI workflow. It cannot replace backend concurrency control because multiple users, browser tabs, and application servers can update the same customer.

## **9. Interview-ready conclusion**

> I would solve this at both the backend and frontend levels. On the backend, I would implement optimistic concurrency using a version column or ETag with If-Match, ensuring that stale updates cannot overwrite newer database records. I would use PATCH requests to update only the fields that changed.
>
> On the frontend, I would maintain a centralized customer cache using TanStack Query. Whenever an update succeeds, I would update the cache only if the incoming server version is newer than the cached version. If the backend returns a conflict, I would fetch the latest customer data and reconcile the user's intended changes before retrying.
>
> This prevents lost updates, stale cache overwrites, and unnecessary API requests while keeping all components synchronized.

## **Next senior React scenario**

**Scenario: Optimistic updates with multiple simultaneous mutations**

A customer changes their name and phone number almost simultaneously.

Your React application optimistically updates the cache for both operations. The name update succeeds, but the phone update fails.

A simple rollback restores the entire previous customer object, accidentally reverting the successfully updated name too.

**How would you implement safe optimistic updates and rollback without undoing another successful mutation?**

This tests mutation isolation, patch-based rollback, concurrent optimistic updates, and cache consistency.

## **Solution: Field-Level Optimistic Updates + Patch-Based Rollback**

The problem occurs because both mutations operate on the same customer object.

If we save the entire previous object and restore it when one mutation fails, we can accidentally undo another mutation that has already succeeded.

**My approach would be to use field-level optimistic updates, mutation-specific rollback, and server-version reconciliation.**

The key principle is:

> Roll back only the fields changed by the failed mutation. Never restore the entire previous customer object blindly.

## **1. Understand the problem**

Initial customer data:

```javascript
{
  id: 101,
  name: "John",
  phone: "9876543210"
}
```

Two mutations happen almost simultaneously.

| Mutation   | Operation                  | Result  |
| ---------- | -------------------------- | ------- |
| Mutation A | Update name to John Smith  | Success |
| Mutation B | Update phone to 9999999999 | Failed  |

Expected final cache:

```javascript
{
  id: 101,
  name: "John Smith",
  phone: "9876543210"
}
```

Incorrect rollback:

```javascript
// Restoring the entire old object
{
  id: 101,
  name: "John",
  phone: "9876543210"
}
```

This loses the successful name update.

## **2. Solution: Field-level optimistic updates**

Instead of storing the complete previous customer object, store only the previous value of the field being changed.

For example:

* Name mutation stores the old name.
* Phone mutation stores the old phone.

When the phone update fails, restore only the phone field.

```javascript

const customerCache = new Map();

function getCustomer(id) {
  return customerCache.get(id);
}

function setCustomer(id, customer) {
  customerCache.set(id, customer);
}

// Update only one field
function updateCustomerField(id, field, value) {
  const customer = getCustomer(id);

  if (!customer) return;

  customerCache.set(id, {
    ...customer,
    [field]: value,
  });
}

// Roll back only the failed field
function rollbackCustomerField(id, field, previousValue) {
  const customer = getCustomer(id);

  if (!customer) return;

  customerCache.set(id, {
    ...customer,
    [field]: previousValue,
  });
}

```

This prevents a failed phone mutation from reverting a successful name mutation.

However, this simple implementation assumes there is no newer mutation to the same field. We need additional protection for that case.

## **3. Mutation-specific optimistic update**

Create a reusable function that captures the previous field value and restores it only if the failed mutation still owns the current optimistic value.

```javascript

async function updateCustomerFieldAPI(
  customerId,
  field,
  newValue
) {
  const previousCustomer = getCustomer(customerId);

  if (!previousCustomer) {
    throw new Error("Customer not found");
  }

  const previousValue = previousCustomer[field];

  // Optimistic update
  updateCustomerField(customerId, field, newValue);

  try {
    const response = await fetch(
      `/api/customers/${customerId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          [field]: newValue,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Update failed");
    }

    const updatedField = await response.json();

    // Apply only the confirmed field value.
    updateCustomerField(
      customerId,
      field,
      updatedField[field]
    );

  } catch (error) {
    const currentCustomer = getCustomer(customerId);

    // Roll back only if this mutation's value
    // is still present in the cache.
    if (
      currentCustomer &&
      currentCustomer[field] === newValue
    ) {
      rollbackCustomerField(
        customerId,
        field,
        previousValue
      );
    }

    throw error;
  }
}

```

This handles independent fields reasonably well.

For production, I would improve this further using mutation IDs or per-field versions. Value comparison alone is insufficient when two mutations set the same field to the same value.

## **4. Better solution: Mutation IDs and patch tracking**

Consider another scenario:

* Mutation A changes phone to `9999999999`.
* Mutation B changes phone to `8888888888`.
* Mutation B succeeds.
* Mutation A fails later.

A simple rollback from A must not restore the old phone because B has already updated it.

We can track which mutation currently owns each optimistic field update.

```javascript

const customerCache = new Map();
const fieldMutationIds = new Map();

function getMutationKey(customerId, field) {
  return `${customerId}:${field}`;
}

function optimisticUpdate(
  customerId,
  field,
  value,
  mutationId
) {
  const customer = customerCache.get(customerId);

  if (!customer) return;

  const key = getMutationKey(customerId, field);

  const previousValue = customer[field];

  customerCache.set(customerId, {
    ...customer,
    [field]: value,
  });

  fieldMutationIds.set(key, mutationId);

  return previousValue;
}

function rollbackUpdate(
  customerId,
  field,
  previousValue,
  mutationId
) {
  const key = getMutationKey(customerId, field);

  // Only the latest mutation can roll back the field
  if (fieldMutationIds.get(key) !== mutationId) {
    return;
  }

  const customer = customerCache.get(customerId);

  if (!customer) return;

  customerCache.set(customerId, {
    ...customer,
    [field]: previousValue,
  });

  fieldMutationIds.delete(key);
}

```

This prevents an older failed mutation from rolling back a newer mutation on the same field.

A production implementation also needs to track successful mutations and remove their tracking entries without allowing an older completion to erase newer ownership.

## **5. Recommended production approach: TanStack Query**

For complex applications, I would use TanStack Query with mutation-specific cache updates.

For independent fields, the optimistic update can be implemented like this:

```javascript

function useUpdateCustomerField(customerId, field) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (value) => {
      const response = await fetch(
        `/api/customers/${customerId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            [field]: value,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Update failed");
      }

      return response.json();
    },

    onMutate: async (value) => {
      const key = ["customer", customerId];

      await queryClient.cancelQueries({
        queryKey: key,
      });

      const previousValue =
        queryClient.getQueryData(key);

      // Update only the requested field
      queryClient.setQueryData(key, (old) => ({
        ...old,
        [field]: value,
      }));

      return {
        previousValue,
        optimisticValue: value,
      };
    },

    onError: (error, value, context) => {
      const key = ["customer", customerId];

      queryClient.setQueryData(key, (current) => {
        if (!current || !context?.previousValue) {
          return current;
        }

        // Do not undo a newer update to this field
        if (current[field] !== context.optimisticValue) {
          return current;
        }

        return {
          ...current,
          [field]: context.previousValue[field],
        };
      });
    },

    onSuccess: (serverCustomer) => {
      const key = ["customer", customerId];

      queryClient.setQueryData(key, (current) => {
        if (!current) return serverCustomer;

        // Merge only the field this mutation owns.
        return {
          ...current,
          [field]: serverCustomer[field],
        };
      });
    },
  });
}

```

This is an illustrative field-level strategy, not a complete solution for arbitrary overlapping mutations. If two mutations update the same field, use mutation IDs or serialize those mutations. If the server returns a full object, don't blindly replace the cache with it because it may contain stale values for other fields.

## **6. How the final state is maintained**

**Initial customer cache**

```json
{
  "name": "John",
  "phone": "9876543210"
}
```

**Mutation A: Update name**

Success

```json
{
  "name": "John Smith",
  "phone": "9876543210"
}
```

**Mutation B: Update phone**

Failed

Restore only the phone field, not the complete customer object.

Correct final cache

```json
{
  "name": "John Smith",
  "phone": "9876543210"
}
```

## **7. Important senior-level considerations**

| Problem                                   | Solution                                              |
| ----------------------------------------- | ----------------------------------------------------- |
| Independent fields updated simultaneously | Field-level rollback                                  |
| Same field updated multiple times         | Mutation IDs or per-field sequencing                  |
| Old mutation fails after newer success    | Verify mutation ownership before rollback             |
| Server returns stale full object          | Merge only owned fields or compare server versions    |
| Backend concurrent writes                 | Version column / ETag                                 |
| Complex overlapping mutations             | Mutation queue or operation-based optimistic state    |
| Unknown server outcome                    | Refetch and reconcile instead of blindly rolling back |

**Important distinction:** Frontend mutation IDs protect the UI cache. They do not prevent backend lost updates. The backend must still enforce concurrency using versions or ETags.

For highly concurrent applications, an even stronger design is to keep confirmed server state separate from pending optimistic operations. Render the UI by applying pending patches over the confirmed state. When a mutation fails, remove only that operation and recompute the visible state. This avoids restoring an old whole-object snapshot.

## **8. Interview-ready conclusion**

> I would avoid restoring the entire previous customer object during optimistic rollback. Instead, I would track the fields changed by each mutation and capture their previous values. When a mutation fails, I would roll back only the affected field, provided that the failed mutation still owns the latest optimistic value. For overlapping mutations on the same field, I would use mutation IDs or per-field sequencing. I would also maintain backend optimistic concurrency using version numbers or ETags to prevent lost updates. This ensures that one failed mutation cannot undo another successful mutation.

## **Next senior React scenario**

**Scenario: Optimistic update succeeds in the UI, but the API times out.**

A customer changes their name from `John` to `John Smith`.

Your UI immediately displays `John Smith`, but the API request times out.

You don't know whether the backend:

* Never received the request.
* Updated the database successfully, but the response was lost.
* Is still processing the request.

**How would you reconcile the frontend cache with the backend without incorrectly rolling back a successful update or submitting the same operation twice?**

This tests idempotency keys, uncertain mutation outcomes, retry strategies, and reconciliation.

## **Solution: Idempotency Key + Mutation Status Tracking + Backend Reconciliation**

This is a classic distributed-systems problem: **a request timeout does not mean the operation failed.**

The backend might have successfully updated the customer, but the response may have been lost.

Therefore, I would not immediately roll back the optimistic UI or generate a new mutation request.

I would use:

1. Idempotency keys to prevent duplicate operations.
2. Mutation status tracking to represent uncertain outcomes.
3. Safe retries using the same idempotency key.
4. Backend reconciliation to confirm the actual result.
5. Cache updates only after authoritative confirmation.

## **1. Understand the three possible outcomes**

Customer changes the name from `John` to `John Smith`.

**Scenario A: Backend never received the request**

Outcome unknown to client

The database still contains John. A safe retry is needed.

**Scenario B: Backend updated successfully**

Database updated

Database contains John Smith, but the response was lost.

**Scenario C: Backend is still processing**

Processing / unknown

The operation may still complete. A duplicate request could cause problems.

The frontend cannot distinguish these outcomes from a timeout alone.

## **2. Generate an idempotency key**

Before sending the request, generate a unique operation ID.

```javascript
const idempotencyKey = crypto.randomUUID();
```

Send it with the API request:

```http
PATCH /api/customers/101
Idempotency-Key: 7d8f-1234-5678
Content-Type: application/json
```

```json
{
  "name": "John Smith"
}
```

The backend stores the idempotency key with the operation result.

If the same request is submitted again with the same key, the backend returns the existing operation result instead of applying the operation again.

**Important:** The same key must be reused for retries of the same logical operation. A new key represents a new operation.

## **3. Backend implementation**

I would maintain an idempotency table.

Example:

| Idempotency Key | Customer ID | Status     | Result     |
| --------------- | ----------- | ---------- | ---------- |
| key-123         | 101         | SUCCESS    | John Smith |
| key-456         | 102         | PROCESSING | Pending    |

A simplified database structure:

```sql
CREATE TABLE idempotency_records (
    idempotency_key VARCHAR(100) PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    request_hash VARCHAR(255) NOT NULL,
    status VARCHAR(20) NOT NULL,
    response_body JSON,
    created_at TIMESTAMP
);
```

Backend processing:

1. Receive the request and idempotency key.
2. Check whether the key already exists.
3. If SUCCESS, return the previously stored result.
4. If PROCESSING, return the operation status or a retryable response.
5. If new, atomically register the operation.
6. Update customer data and record the result in the same database transaction.
7. Return the response.

Conceptual transaction:

```sql
BEGIN;

-- Register the operation with a unique key.
INSERT INTO idempotency_records (
    idempotency_key,
    customer_id,
    status
)
VALUES (
    'key-123',
    101,
    'PROCESSING'
);

-- Update the customer.
UPDATE customers
SET name = 'John Smith'
WHERE id = 101;

-- Store the completed operation result.
UPDATE idempotency_records
SET
    status = 'SUCCESS',
    response_body = '{"id":101,"name":"John Smith"}'
WHERE idempotency_key = 'key-123';

COMMIT;
```

In a real implementation, duplicate-key handling, request-hash validation, and transaction isolation are also required.

If the customer update and idempotency result are stored in the same database, they should commit atomically.

## **4. Frontend implementation**

I would track the mutation lifecycle using explicit statuses.

| Status    | Meaning                                     |
| --------- | ------------------------------------------- |
| `IDLE`    | No operation                                |
| `PENDING` | Request submitted                           |
| `UNKNOWN` | Request timed out; outcome uncertain        |
| `SUCCESS` | Backend confirmed success                   |
| `FAILED`  | Backend definitively rejected the operation |

Example implementation:

```javascript

async function updateCustomerName(customerId, newName) {
  const operation = {
    idempotencyKey: crypto.randomUUID(),
    customerId,
    newName,
    status: "PENDING",
  };

  const previousCustomer = getCustomer(customerId);

  // Optimistic UI update
  updateCustomerField(customerId, "name", newName);

  try {
    const response = await fetch(
      `/api/customers/${customerId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": operation.idempotencyKey,
        },
        body: JSON.stringify({
          name: newName,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP_${response.status}`);
    }

    const updatedCustomer = await response.json();

    // Authoritative confirmation
    setCustomer(customerId, updatedCustomer);

    operation.status = "SUCCESS";

    return updatedCustomer;

  } catch (error) {
    if (
      error.name === "TypeError" ||
      error.name === "TimeoutError" ||
      error.name === "AbortError"
    ) {
      // Do not roll back an uncertain operation
      operation.status = "UNKNOWN";

      console.log("Checking operation status...");

      return operation;
    }

    // Only roll back on a definitive failure
    setCustomer(customerId, previousCustomer);

    operation.status = "FAILED";

    throw error;
  }
}

```

This is a simplified example. In production, `AbortError` should be classified according to why cancellation happened; it does not automatically mean the backend operation failed. Also, retain the operation and idempotency key in durable client-side state if recovery after a page reload is required.

## **5. Reconcile the operation**

When the request times out, query the backend using the same operation ID.

For example:

```http
GET /api/operations/key-123
```

Possible responses:

**Case A: Operation succeeded**

```json
{
  "status": "SUCCESS",
  "customer": {
    "id": 101,
    "name": "John Smith"
  }
}
```

Update the cache with the authoritative customer response.

**Case B: Operation is processing**

```json
{
  "status": "PROCESSING"
}
```

Keep the optimistic value visible and check again with bounded backoff.

**Case C: Operation failed**

```json
{
  "status": "FAILED",
  "reason": "Validation failed"
}
```

Restore the appropriate previous value and display the error.

**Case D: Operation not found**

This does not always prove the original request never arrived. It might still be in transit, or the status lookup might be eventually consistent.

After the backend's contract establishes that it is safe to retry, submit the same operation with the same idempotency key.

## **6. Complete reconciliation flow**

**User changes John → John Smith**

Generate idempotency key and optimistically update UI

**Send PATCH request**

Idempotency-Key: key-123

**Request times out**

Outcome UNKNOWN

Do not immediately roll back or create a new operation.

**Check operation status**

GET /api/operations/key-123

SUCCESS

Update cache with confirmed server data.

PROCESSING

Poll again with bounded backoff.

FAILED

Roll back and display the error.

NOT FOUND

Retry safely using the same key when permitted.

## **7. Important senior-level considerations**

| Concern                                       | Solution                             |
| --------------------------------------------- | ------------------------------------ |
| Duplicate submission                          | Same idempotency key                 |
| Response lost after DB commit                 | Query operation status               |
| Backend still processing                      | Return PROCESSING and poll           |
| Network timeout                               | Keep outcome UNKNOWN                 |
| Definitive validation failure                 | Roll back optimistic change          |
| Browser refresh                               | Persist pending operation metadata   |
| Multiple retries                              | Exponential backoff with jitter      |
| Old response overwrites newer cache           | Compare customer versions            |
| Idempotency key reused with different payload | Reject using request-hash validation |

One more important point: idempotency does not replace concurrency control. If two different operations update the same customer simultaneously, the backend should still use version checking or ETags.

## **8. Interview-ready conclusion**

> I would never treat a timeout as a definitive failure because the backend may have committed the operation while the response was lost. I would generate an idempotency key for every logical mutation and maintain a mutation status such as PENDING, UNKNOWN, SUCCESS, or FAILED.
>
> After a timeout, I would preserve the optimistic UI state and query the backend for the operation status. If it succeeded, I would update the cache with the authoritative response. If it is still processing, I would poll with exponential backoff. If it definitively failed, I would roll back the optimistic update. If retry is safe, I would reuse the original idempotency key rather than generate a new one.
>
> This prevents duplicate operations and avoids incorrectly reverting a successful backend update.

## **Next senior React scenario**

**Scenario: Multiple browser tabs update the same customer**

A customer opens the same banking application in two browser tabs.

* Tab A changes the customer name to `John Smith`.
* Tab B changes the phone number to `9999999999`.
* Both tabs have their own React Query cache.
* Tab A updates successfully, but Tab B still displays the old customer information.

**How would you synchronize server-state changes across multiple browser tabs without unnecessarily refetching all APIs?**

This tests `BroadcastChannel`, cross-tab synchronization, cache invalidation, versioning, and multi-tab consistency.

## **Solution: BroadcastChannel + React Query Cache Synchronization + Versioning**

Each browser tab runs its own JavaScript environment, so each tab has a separate React Query cache.

Updating the cache in Tab A does **not automatically update Tab B**.

I would implement cross-tab communication using the browser's `BroadcastChannel` API and update only the affected customer query in the receiving tab.

The key principle is:

**Broadcast the changed entity and its version, not an instruction to refetch every API.**

## **1. Understand the problem**

Initially, both tabs have the same customer data:

```json
{
  "id": 101,
  "name": "John",
  "phone": "8888888888",
  "version": 1
}
```

Tab A changes the name:

```json
{
  "id": 101,
  "name": "John Smith",
  "phone": "8888888888",
  "version": 2
}
```

Tab B changes the phone:

```json
{
  "id": 101,
  "name": "John",
  "phone": "9999999999",
  "version": 3
}
```

Without synchronization, Tab B may continue displaying stale data.

There are two separate problems to solve:

1. Synchronize cache updates between browser tabs.
2. Prevent concurrent updates from overwriting each other's changes.

## **2. Use BroadcastChannel**

The `BroadcastChannel` API allows different tabs on the same origin to communicate.

[Broadcast Channel API: Simplifying Communication Between Tabs](https://images.openai.com/static-rsc-4/hKN8EJvIZQoeqYpxbVyRpvC_nGCU1rEKwRHKmMOzSkfCq6IqFPuPHy6SKy7jvQ5Mria_cMBj9vH9cD3FTPt0jRRz1bw-NcbUsHB056Qv-096WpduHiv-yo4OeUeW3efkV3dD7Gjd6LpUKgJYgJSBHOX-Hv6Em0hJZc2_FUW_YEM?purpose=inline)

[linkedin.com](https://www.linkedin.com/pulse/broadcast-channel-api-simplifying-communication-tabs-priyashantha--whfrc?utm_source=chatgpt.com)

Create a shared channel:

```javascript
const channel = new BroadcastChannel("customer-updates");
```

After Tab A successfully updates the customer, broadcast the updated data:

```javascript
channel.postMessage({
  type: "CUSTOMER_UPDATED",
  customerId: 101,
  version: 2,
  customer: {
    id: 101,
    name: "John Smith",
    phone: "8888888888",
    version: 2
  }
});
```

Tab B listens for the message and updates its React Query cache.

## **3. Implement a reusable cross-tab synchronization hook**

```javascript

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

const CHANNEL_NAME = "customer-updates";

export function useCustomerSync() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const channel = new BroadcastChannel(CHANNEL_NAME);

    channel.onmessage = (event) => {
      const message = event.data;

      if (message.type !== "CUSTOMER_UPDATED") {
        return;
      }

      const queryKey = [
        "customer",
        message.customerId
      ];

      queryClient.setQueryData(queryKey, (oldData) => {
        if (!oldData) {
          return oldData;
        }

        // Ignore older or duplicate updates
        if (oldData.version >= message.version) {
          return oldData;
        }

        return message.customer;
      });
    };

    return () => {
      channel.close();
    };
  }, [queryClient]);
}

```

Call this hook once in the authenticated application layout:

```javascript
function AppLayout() {
  useCustomerSync();

  return <Dashboard />;
}
```

Now every tab using this hook can receive customer updates.

**Why&#x20;**`setQueryData`**&#x20;instead of&#x20;**`invalidateQueries`**?**

* `setQueryData` updates the cache directly.
* `invalidateQueries` marks data stale and can trigger a network request.
* When the broadcast contains a complete, authoritative customer response, a direct cache update avoids an unnecessary API call.

If the message contains only changed fields, use a safe merge or targeted invalidation instead.

## **4. Broadcast after a successful mutation**

In Tab A, broadcast only after the backend confirms the update.

```javascript
import { useMutation, useQueryClient } from "@tanstack/react-query";

function useUpdateCustomer() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: updateCustomerApi,

    onSuccess: (updatedCustomer) => {
      const queryKey = [
        "customer",
        updatedCustomer.id
      ];

      // Update current tab
      queryClient.setQueryData(
        queryKey,
        updatedCustomer
      );

      // Notify other tabs
      const channel = new BroadcastChannel(
        "customer-updates"
      );

      channel.postMessage({
        type: "CUSTOMER_UPDATED",
        customerId: updatedCustomer.id,
        version: updatedCustomer.version,
        customer: updatedCustomer
      });

      channel.close();
    }
  });

  return mutation;
}
```

In production, I would reuse a shared channel rather than create one for every mutation. The example keeps the mutation flow simple.

## **5. Handle concurrent updates using versioning**

This is the most important senior-level consideration.

Suppose both tabs initially have version `1`.

* Tab A updates the name and receives version `2`.
* Tab B updates the phone using its old version `1`.

If the backend accepts full-object updates, Tab B might overwrite Tab A's name with the old value.

I would use optimistic concurrency control on the backend.

For example:

```http
PATCH /api/customers/101
If-Match: "version-1"
```

```json
{
  "phone": "9999999999"
}
```

The backend performs a conditional update:

```sql
UPDATE customers
SET
    phone = '9999999999',
    version = version + 1
WHERE id = 101
AND version = 1;
```

If zero rows are updated, the version is outdated.

The backend returns:

```http
412 Precondition Failed
```

Tab B then:

1. Fetches the latest customer data.
2. Gets the updated version and name.
3. Reapplies its intended phone-number change.
4. Submits the PATCH with the latest version.
5. Updates its cache after success.

The final customer record should contain both changes:

```json
{
  "id": 101,
  "name": "John Smith",
  "phone": "9999999999",
  "version": 3
}
```

This avoids the lost-update problem.

## **6. Avoid overwriting local optimistic changes**

There is another subtle issue.

Suppose Tab B has an optimistic phone update in progress when it receives Tab A's broadcast.

Blindly replacing the entire cache with Tab A's customer object could remove Tab B's pending phone update.

I would maintain confirmed server data separately from pending optimistic mutations, or reapply pending local patches after receiving the broadcast.

Conceptually:

```javascript
const nextCustomer = {
  ...broadcastCustomer,
  ...pendingLocalChanges
};
```

This is illustrative: in production, pending patches should be tracked by mutation ID and field, and reconciled when their server responses arrive. Do not blindly merge arbitrary stale data.

## **7. Production architecture**

**Tab A**

React Query cache

Update customer name

**PATCH API**

**Backend**

Validate version → update database → increment version

**Confirmed response**

**BroadcastChannel**

CUSTOMER_UPDATED + customer ID + version + authoritative data

**Tab A**

Cache updated

**Tab B**

Cache synchronized

### **Additional production considerations**

| Concern                      | Solution                                                 |
| ---------------------------- | -------------------------------------------------------- |
| Multiple tabs                | BroadcastChannel                                         |
| Old messages                 | Version comparison                                       |
| Concurrent updates           | ETag / If-Match                                          |
| Duplicate messages           | Ignore already-applied versions                          |
| Incomplete broadcast payload | Targeted query invalidation                              |
| Pending optimistic changes   | Preserve and reapply local patches                       |
| Logout                       | Close channel and clear user-specific cache              |
| Browser compatibility        | Consider a `localStorage` event fallback                 |
| Sensitive data               | Broadcast minimal necessary data; validate message scope |

**Security note:** BroadcastChannel is limited to the same origin, but messages should still be validated and scoped to the authenticated user or tenant. Do not treat a broadcast as authorization or as a trusted server response.

## **8. Interview-ready conclusion**

> Each browser tab has its own React Query cache, so I would use BroadcastChannel to synchronize updates between tabs.
>
> When a mutation succeeds, the originating tab updates its cache and broadcasts the updated entity, customer ID, and server version. Other tabs listen for the message and update only the corresponding React Query cache using `setQueryData`, avoiding unnecessary API calls.
>
> To prevent stale data and lost updates, I would implement backend optimistic concurrency using version numbers or ETags. If a tab submits an update using an outdated version, the backend returns a conflict, and that tab fetches the latest data and reapplies its intended field-level change.
>
> I would also preserve pending optimistic changes and ignore older broadcast messages.

## **Next scenario: Cross-tab logout and session expiration**

**Scenario:**

A user opens the banking application in three browser tabs.

* The user logs out from Tab A.
* Tab B still displays the account dashboard.
* Tab C has an API request in progress.
* The authentication token or session is no longer valid.

**How would you synchronize logout across all tabs, clear sensitive React Query cache data, cancel pending requests, and prevent a logged-out user from accessing protected screens?**

This tests BroadcastChannel, authentication lifecycle, cache cleanup, request cancellation, and route protection.

## **Solution: BroadcastChannel + Centralized Auth State + React Query Cleanup + Route Protection**

In a banking application, logout must be synchronized across every browser tab.

I would implement a centralized authentication lifecycle with four responsibilities:

1. Broadcast logout events to other tabs.
2. Clear sensitive React Query cache data.
3. Cancel pending API requests.
4. Redirect users away from protected routes.

**Important principle:** Logging out in one tab must immediately invalidate the user's session across all tabs. Hiding the dashboard alone is not sufficient.

## **1. Understand the architecture**

Suppose the user has three tabs:

* Tab A: User clicks Logout.
* Tab B: Dashboard is still visible.
* Tab C: Customer API request is running.

When Tab A logs out, it should:

1. Call the backend logout endpoint.
2. Invalidate the session.
3. Broadcast a logout event.
4. Clear its local authentication state and sensitive cache.
5. Redirect to the login page.

Tabs B and C receive the logout event and perform the same local cleanup.

**Tab A — User clicks Logout**

**Backend session invalidation**

**BroadcastChannel: AUTH_LOGOUT**

**Tab B**

* Clear cache
* Clear auth state
* Redirect to login

**Tab C**

* Abort requests
* Clear cache
* Redirect to login

## **2. Create a shared authentication channel**

Use the BroadcastChannel API.

```javascript
const authChannel = new BroadcastChannel("auth-channel");
```

When logout succeeds in Tab A:

```javascript
authChannel.postMessage({
  type: "AUTH_LOGOUT",
  reason: "USER_LOGOUT"
});
```

Other tabs listen for the event:

```javascript
authChannel.onmessage = (event) => {
  if (event.data?.type === "AUTH_LOGOUT") {
    handleCrossTabLogout();
  }
};
```

I would register this listener once in the application's authentication provider or root layout, rather than separately in every page.

## **3. Cancel pending API requests**

This is especially important for Tab C.

Suppose Tab C has an API request running:

```javascript
fetch("/api/customer/101");
```

After logout, that request should no longer be allowed to update sensitive UI state.

I would use `AbortController` and integrate it with React Query's cancellation mechanism.

Example API function:

```javascript
async function fetchCustomer({ signal }) {
  const response = await fetch(
    "/api/customer/101",
    { signal }
  );

  if (!response.ok) {
    throw new Error("Customer API failed");
  }

  return response.json();
}
```

React Query:

```javascript
const customerQuery = useQuery({
  queryKey: ["customer", 101],
  queryFn: ({ signal }) => fetchCustomer({ signal })
});
```

On logout:

```javascript
await queryClient.cancelQueries();
```

React Query supplies an `AbortSignal` to the query function. Passing that signal to `fetch` allows the request to be aborted.

**Important:** Cancellation only stops client-side waiting or processing where supported. It does not guarantee the backend has stopped executing an operation.

## **4. Clear sensitive React Query cache**

After cancelling pending queries, clear the cache.

```javascript
queryClient.clear();
```

This removes cached queries and mutations from the current QueryClient.

For a banking application, I would clear all user-specific server state, not just the customer profile.

For example:

* Customer profile
* Account balances
* Transaction history
* Payment details
* Beneficiary information
* Investment portfolio
* User permissions

If the application has public queries that should remain cached, use a deliberate user-specific cache partitioning strategy instead of clearing indiscriminately.

## **5. Implement centralized logout handling**

I would create one reusable logout function.

```javascript

async function logout({
  queryClient,
  authStore,
  navigate,
  broadcast = true
}) {
  // Prevent repeated logout execution
  if (authStore.getState().isLoggingOut) {
    return;
  }

  authStore.setLoggingOut(true);

  try {
    // Invalidate server-side session
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include"
    });
  } catch (error) {
    // Local logout must still happen if network fails.
    console.error("Logout request failed", error);
  } finally {
    // Notify other tabs
    if (broadcast) {
      const channel = new BroadcastChannel("auth-channel");

      channel.postMessage({
        type: "AUTH_LOGOUT",
        reason: "USER_LOGOUT"
      });

      channel.close();
    }

    // Stop pending queries
    await queryClient.cancelQueries();

    // Clear sensitive cache
    queryClient.clear();

    // Clear local authentication state
    authStore.clearAuth();

    // Redirect to login
    navigate("/login", { replace: true });
  }
}

```

This is a simplified example. `authStore` represents a centralized authentication state manager such as Context, Redux, or Zustand.

In production, logout should be idempotent, and cleanup should run even if the server is unavailable. Also, ensure the backend invalidates the server session and any refresh-token family where applicable.

## **6. Build a reusable cross-tab authentication listener**

Use an authentication provider to listen for logout events.

```javascript

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

function AuthSyncProvider({ children }) {
  const queryClient = useQueryClient();

  useEffect(() => {
    const channel = new BroadcastChannel("auth-channel");

    channel.onmessage = async (event) => {
      if (event.data?.type === "AUTH_LOGOUT") {
        // Cancel pending requests
        await queryClient.cancelQueries();

        // Clear all cached user data
        queryClient.clear();

        // Clear authentication state
        authStore.clearAuth();

        // Navigate to login
        window.location.replace("/login");
      }
    };

    return () => {
      channel.close();
    };
  }, [queryClient]);

  return children;
}

```

Mount it once near the application root:

```javascript
<QueryClientProvider client={queryClient}>
  <AuthSyncProvider>
    <App />
  </AuthSyncProvider>
</QueryClientProvider>
```

Notice that `window.location.replace()` performs a full-page navigation. Alternatively, use React Router's `useNavigate` through a component inside the router.

Also, centralize cleanup so that simultaneous logout events do not run the cleanup multiple times unnecessarily.

## **7. Protect routes after logout**

Even after clearing the cache, a user might try to navigate directly to:

```plaintext
/accounts
/transactions
/payments
```

I would implement a protected route.

```javascript
function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
```

Usage:

```javascript
<Routes>
  <Route path="/login" element={<Login />} />

  <Route
    path="/accounts"
    element={
      <ProtectedRoute>
        <AccountDashboard />
      </ProtectedRoute>
    }
  />
</Routes>
```

The backend must independently validate authentication and authorization on every protected API request. Frontend route protection is not a security boundary.

## **8. Handle session expiration from the backend**

Now consider another situation.

The user does not click Logout. Instead, their session expires while all three tabs are open.

The backend returns:

```http
401 Unauthorized
```

I would handle this centrally through the Axios response interceptor.

```javascript
axiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    if (error.response?.status === 401) {
      await handleSessionExpiration();
    }

    return Promise.reject(error);
  }
);
```

The session-expiration handler should:

1. Mark authentication as invalid.
2. Broadcast the expiration event to other tabs.
3. Cancel pending queries.
4. Clear sensitive cache.
5. Redirect to login.

Avoid infinite redirect loops and repeated handling of multiple simultaneous 401 responses.

A `403 Forbidden` should not automatically trigger logout: it normally means the user is authenticated but lacks permission.

## **9. Production considerations**

| Problem                              | Solution                             |
| ------------------------------------ | ------------------------------------ |
| Logout in one tab                    | BroadcastChannel                     |
| Session expiration                   | Centralized 401 handling             |
| Pending API requests                 | AbortSignal + cancelQueries          |
| Sensitive cached data                | queryClient.clear()                  |
| Protected screens                    | ProtectedRoute                       |
| Network unavailable during logout    | Clear local state regardless         |
| Multiple simultaneous 401s           | Single-flight logout handler         |
| Browser tab does not receive event   | Revalidate session on focus          |
| Backend session remains active       | Server-side session/token revocation |
| User returns through browser history | Route guard and server authorization |

### **Important banking security consideration**

If authentication uses an HttpOnly cookie, JavaScript cannot directly remove that cookie. The backend should expire it using `Set-Cookie` and invalidate the associated server session or refresh token.

For stronger session-expiration detection, tabs can revalidate authentication when they regain focus. BroadcastChannel alone is not sufficient because a tab may be suspended or miss an event.

## **10. Interview-ready conclusion**

> I would implement centralized authentication lifecycle management using BroadcastChannel to synchronize logout events across browser tabs.
>
> When a user logs out, I would invalidate the backend session, broadcast the logout event, cancel pending React Query requests using AbortSignal, clear sensitive cached data using queryClient.clear(), reset the authentication state, and redirect the user to the login page.
>
> For session expiration, I would use a centralized Axios interceptor to detect 401 responses and trigger the same cleanup flow. I would also implement protected routes and ensure the backend validates every protected request.
>
> Finally, I would handle simultaneous logout events, browser tab suspension, and network failures so that sensitive data cannot remain accessible after logout.

## **Next senior React scenario: Token refresh across multiple tabs**

**Scenario:**

A banking application uses access tokens and refresh tokens.

Three browser tabs are open. The access token expires.

* Tab A receives a `401` and starts refreshing the token.
* Tab B also receives a `401` and starts refreshing.
* Tab C has multiple API requests waiting.
* The backend allows a refresh token to be used only once because refresh-token rotation is enabled.

**How would you prevent multiple tabs from refreshing simultaneously, avoid refresh-token reuse, queue pending API requests, and recover if the refresh operation fails?**

This tests cross-tab locking, refresh-token rotation, request queues, Axios interceptors, and authentication race conditions.

## **Solution: Cross-Tab Locking + Token Refresh Coordination + Axios Request Queue**

This is a critical authentication race condition, especially in banking applications using **refresh-token rotation**.

The main problem is that each browser tab has its own JavaScript runtime and Axios instance.

If all three tabs try to refresh simultaneously using the same refresh token:

* Tab A refreshes successfully and receives a new refresh token.
* Tab B tries to use the old refresh token, which may now be invalid.
* Tab C may also attempt refresh and cause another failure.
* The backend may detect refresh-token reuse and revoke the token family, depending on its security policy.

I would solve this using four mechanisms:

1. Cross-tab coordination using Web Locks API or another reliable lock.
2. BroadcastChannel to notify other tabs when a token is refreshed.
3. A single-flight refresh mechanism and request queue inside each tab.
4. Centralized logout and recovery when refresh fails.

**Important distinction:** A JavaScript Promise queue prevents duplicate refresh calls inside one tab. It does not coordinate different tabs. Cross-tab locking is required for that.

## **1. Understand the architecture**

**Tab A**

401 received

**Tab B**

401 received

**Tab C**

Requests waiting

**Cross-tab refresh coordination**

**One refresh operation**

Single refresh owner

Other tabs wait for the new token

**Broadcast new token version**

**All tabs resume pending API requests**

## **2. Use Web Locks API for cross-tab coordination**

The Web Locks API allows tabs from the same origin to coordinate access to a named lock.

```javascript
await navigator.locks.request(
  "auth-refresh-lock",
  async () => {
    // Only one tab executes this block at a time.
    await refreshAccessToken();
  }
);
```

If Tab A acquires the lock, Tabs B and C wait until it is released.

This prevents concurrent refresh operations, provided every tab uses the same lock name and origin.

However, a lock alone is not enough. When Tab B finally gets the lock, it must check whether Tab A already refreshed the token. Otherwise, Tab B could unnecessarily refresh again.

The sequence should be:

1. Receive 401.
2. Wait for the cross-tab lock.
3. Check whether a newer access token is available.
4. If yes, use that token.
5. Otherwise, perform the refresh.
6. Publish the new token version to other tabs.
7. Release the lock.

## **3. Share the refreshed access token between tabs**

I would use BroadcastChannel to notify the other tabs.

```javascript
const authChannel = new BroadcastChannel("auth-channel");

// After successful refresh
authChannel.postMessage({
  type: "TOKEN_REFRESHED",
  accessToken: newAccessToken,
  tokenVersion: newTokenVersion
});
```

Other tabs listen:

```javascript
authChannel.onmessage = (event) => {
  if (event.data?.type === "TOKEN_REFRESHED") {
    setAccessToken(event.data.accessToken);
    setTokenVersion(event.data.tokenVersion);
  }
};
```

A security consideration: **never broadcast the refresh token.** It should remain in a Secure, HttpOnly, appropriately SameSite-configured cookie.

The access token can be kept in memory and shared through the same-origin channel if the architecture requires it. For stricter isolation, use a SharedWorker or service-worker-based token broker.

I would avoid storing long-lived credentials in `localStorage`.

## **4. Implement single-flight refresh inside each tab**

Even with cross-tab locking, multiple requests in Tab A can receive 401 responses at almost the same time.

Without protection, Tab A could start multiple refresh operations.

I would maintain one shared Promise:

```javascript
let refreshPromise = null;

function refreshOnce() {
  if (!refreshPromise) {
    refreshPromise = refreshAccessToken()
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}
```

Now all requests in the same tab share the same refresh operation.

## **5. Combine Web Locks and single-flight refresh**

This is the central coordination logic.

```javascript

async function getValidAccessToken() {
  // Fast path: token already available in memory
  if (isAccessTokenValid()) {
    return getAccessToken();
  }

  // One refresh Promise per tab
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = navigator.locks.request(
    "auth-refresh-lock",
    async () => {
      // Another tab might have refreshed while
      // this tab was waiting for the lock.
      if (isAccessTokenNewerThanLastAttempt()) {
        return getAccessToken();
      }

      // Only the lock owner refreshes.
      const result = await refreshAccessToken();

      setAccessToken(result.accessToken);
      setTokenVersion(result.tokenVersion);

      authChannel.postMessage({
        type: "TOKEN_REFRESHED",
        accessToken: result.accessToken,
        tokenVersion: result.tokenVersion
      });

      return result.accessToken;
    }
  ).finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
}

```

This is conceptual code. In production, I would also handle browsers without Web Locks, lock acquisition failures, and a refresh request that times out.

**Important:** The token freshness check must use a reliable shared version or generation marker. A tab should not simply assume its old in-memory token is still current after waiting for the lock.

## **6. Queue pending Axios requests**

Now consider Tab C.

It has three API requests waiting:

* Account balance
* Transaction history
* Customer profile

All receive 401 because the access token has expired.

I would queue them behind the same refresh Promise.

Once refresh succeeds, each original request is retried with the new access token.

Example Axios interceptor:

```javascript

import axios from "axios";

const api = axios.create({
  baseURL: "/api"
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/refresh")
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      // All requests share one refresh operation.
      const newToken = await getValidAccessToken();

      originalRequest.headers.Authorization =
        `Bearer ${newToken}`;

      // Retry the original request once.
      return api(originalRequest);

    } catch (refreshError) {
      await handleAuthenticationFailure();

      return Promise.reject(refreshError);
    }
  }
);

export default api;

```

The important part is:

```javascript
const newToken = await getValidAccessToken();
```

All pending requests wait for the same refresh operation instead of independently calling the refresh endpoint.

The `_retry` flag prevents an infinite loop if the retried request also returns 401.

Also, only refresh when the 401 represents an expired or invalid access token. A 401 caused by a different authentication problem should not automatically trigger refresh.

## **7. What happens if refresh fails?**

There are several possible outcomes.

| Situation                  | Expected handling                        |
| -------------------------- | ---------------------------------------- |
| Refresh succeeds           | Retry queued requests                    |
| Refresh token expired      | Logout all tabs                          |
| Refresh token revoked      | Logout all tabs                          |
| Network unavailable        | Keep session state pending; retry safely |
| Refresh returns 401        | Clear authentication and redirect        |
| Refresh returns 500        | Apply bounded retry policy               |
| Refresh response times out | Reconcile before retrying                |

One particularly important case is a **refresh request timeout**.

The backend might have rotated the refresh token successfully, but the response containing the new token was lost.

Blindly retrying with the old refresh token could trigger refresh-token reuse detection.

I would handle this at the backend level using one or more of:

* An idempotent refresh-operation identifier.
* A short, carefully designed rotation grace/recovery mechanism.
* A session-status or refresh-operation reconciliation endpoint.

The client must not assume that a timeout means the refresh failed.

If refresh is definitively rejected, broadcast a logout event:

```javascript
authChannel.postMessage({
  type: "AUTH_LOGOUT",
  reason: "REFRESH_FAILED"
});
```

All tabs then:

1. Cancel pending API queries.
2. Clear React Query cache.
3. Clear in-memory access tokens.
4. Reset authentication state.
5. Redirect to login.

## **8. What if Web Locks API is unavailable?**

For browsers that do not support Web Locks, I would consider:

* A SharedWorker as a centralized token coordinator.
* A carefully implemented localStorage-based lease with expiration and ownership checks.
* A backend-supported refresh rotation strategy that safely handles concurrent refresh attempts.

A simple `localStorage` flag is not a reliable lock because two tabs can read and write it simultaneously.

For a banking application, I would prefer Web Locks where supported, with a robust fallback and backend protection.

## **9. Recommended production architecture**

**Multiple API requests receive 401**

Each tab queues requests behind its refresh Promise

**Cross-tab refresh lock**

One refresh owner

Other tabs wait and check the latest token version

**Refresh token rotation**

Backend validates old refresh token and issues new credentials

**Broadcast token update**

Notify other tabs; never broadcast refresh tokens

**Retry queued requests**

Authentication restored

## **10. Senior-level considerations**

| Technical concern                      | Recommended approach                     |
| -------------------------------------- | ---------------------------------------- |
| Multiple refresh requests in one tab   | Single-flight Promise                    |
| Multiple refresh requests across tabs  | Web Locks API                            |
| New token synchronization              | BroadcastChannel                         |
| Refresh-token security                 | HttpOnly Secure cookie                   |
| Infinite interceptor loop              | `_retry` flag                            |
| Refresh endpoint interceptor recursion | Exclude refresh endpoint                 |
| Refresh timeout                        | Backend reconciliation                   |
| Refresh token reuse                    | Server-side rotation and reuse detection |
| Pending requests                       | Promise-based request queue              |
| Logout after refresh failure           | Broadcast logout                         |
| Browser compatibility                  | SharedWorker or robust fallback          |

**One more important point:** Refresh-token rotation and cross-tab locking must work together. Frontend coordination reduces concurrent refreshes, but backend refresh-token reuse detection and recovery remain essential because tabs can crash, suspend, or lose network connectivity.

## **11. Interview-ready conclusion**

> I would implement a single-flight refresh mechanism within each tab and cross-tab coordination using the Web Locks API.
>
> When multiple requests receive 401 responses, I would queue them behind one shared refresh Promise. Before refreshing, the tab acquires a shared lock and checks whether another tab has already refreshed the token.
>
> If a new token is available, it uses that token. Otherwise, it performs the refresh operation, updates its in-memory access token, and broadcasts the new token version through BroadcastChannel.
>
> All waiting requests then retry with the new access token, with a retry flag to prevent infinite loops.
>
> If refresh fails permanently, I would invalidate authentication across all tabs, cancel pending requests, clear sensitive React Query cache data, and redirect to login.
>
> I would also handle refresh timeouts carefully because the backend may have rotated the refresh token even though the response was lost. Backend-side idempotency and refresh-token reuse protection are essential.

## **Next scenario: API requests during token refresh and partial failure**

**Scenario:**

A banking dashboard loads five APIs simultaneously:

* Customer profile
* Account balance
* Transaction history
* Beneficiary list
* Investment portfolio

The access token expires while these requests are running.

The refresh operation succeeds, but:

* Three APIs succeed after retry.
* One API returns 403 Forbidden.
* One API times out again.

**How would you manage partial API failures, avoid retrying successful requests, preserve successfully loaded data, and show appropriate error states without logging the user out unnecessarily?**

This tests advanced Axios interceptors, `Promise.allSettled`, React Query error boundaries, retry policies, and partial dashboard rendering.

## **Solution: Promise.allSettled + React Query + Selective Retry + Partial Dashboard Rendering**

I would design the dashboard so that **each API is independent**.

A failure in the beneficiary API should not prevent the customer profile, account balance, or transaction history from rendering.

In this scenario:

| API                  | Result        | Action                 |
| -------------------- | ------------- | ---------------------- |
| Customer profile     | Success       | Display data           |
| Account balance      | Success       | Display data           |
| Transaction history  | Success       | Display data           |
| Beneficiary list     | 403 Forbidden | Show permission error  |
| Investment portfolio | Timeout       | Allow controlled retry |

**Important principle:** A 403 is not an authentication failure, and a timeout is not a reason to log the user out.

## **1. Use Promise.allSettled instead of Promise.all**

Consider:

```javascript
const results = await Promise.all([
  fetchCustomer(),
  fetchBalance(),
  fetchTransactions(),
  fetchBeneficiaries(),
  fetchInvestments()
]);
```

The problem is that `Promise.all()` rejects as soon as one Promise rejects.

That makes it unsuitable when independent dashboard sections should succeed or fail independently.

Instead:

```javascript
const results = await Promise.allSettled([
  fetchCustomer(),
  fetchBalance(),
  fetchTransactions(),
  fetchBeneficiaries(),
  fetchInvestments()
]);
```

`Promise.allSettled()` waits for every operation and returns each result separately.

Example:

```javascript
[
  { status: "fulfilled", value: customer },
  { status: "fulfilled", value: balance },
  { status: "fulfilled", value: transactions },
  { status: "rejected", reason: forbiddenError },
  { status: "rejected", reason: timeoutError }
]
```

This allows the dashboard to preserve successful results.

## **2. Prefer independent React Query queries**

For a production dashboard, I would generally use separate React Query queries rather than one large `Promise.allSettled()` query.

Why?

* Each API has its own loading state.
* Each API has its own error state.
* Successful data remains cached.
* One failed API does not affect other sections.
* Retry policies can differ for each endpoint.

Example:

```javascript

function BankingDashboard() {
  const profile = useQuery({
    queryKey: ["customer-profile"],
    queryFn: fetchCustomer,
    retry: 1
  });

  const balance = useQuery({
    queryKey: ["account-balance"],
    queryFn: fetchBalance,
    retry: 2
  });

  const transactions = useQuery({
    queryKey: ["transactions"],
    queryFn: fetchTransactions,
    retry: 2
  });

  const beneficiaries = useQuery({
    queryKey: ["beneficiaries"],
    queryFn: fetchBeneficiaries,
    retry: (failureCount, error) => {
      // Do not retry authorization failures.
      if (error.response?.status === 403) {
        return false;
      }

      return failureCount < 2;
    }
  });

  const investments = useQuery({
    queryKey: ["investment-portfolio"],
    queryFn: fetchInvestments,
    retry: (failureCount, error) => {
      // Retry temporary network failures only.
      if (error.response?.status === 403) {
        return false;
      }

      return failureCount < 2;
    }
  });

  return (
    <div>
      <ProfileSection query={profile} />
      <BalanceSection query={balance} />
      <TransactionSection query={transactions} />
      <BeneficiarySection query={beneficiaries} />
      <InvestmentSection query={investments} />
    </div>
  );
}

```

Here, each query owns its own lifecycle. React Query automatically retains successful query data while another query is failing.

## **3. Handle 401, 403 and timeout differently**

This distinction is essential.

| HTTP/network result | Meaning                           | Action                                 |
| ------------------- | --------------------------------- | -------------------------------------- |
| 401                 | Authentication missing or invalid | Attempt token refresh when appropriate |
| 403                 | Authenticated, but access denied  | Show permission error                  |
| 404                 | Resource not found                | Show not-found state                   |
| 429                 | Rate limit exceeded               | Retry according to `Retry-After`       |
| 500 / 503           | Server-side temporary failure     | Bounded retry                          |
| Network timeout     | Outcome uncertain                 | Retry safe reads with limits           |

For this scenario:

* Three APIs have succeeded: preserve their data.
* Beneficiaries return 403: show an authorization message.
* Investments time out: retry that query only.
* Do not trigger logout because of the 403 or timeout.

A 401 from an expired access token should be handled centrally by the authentication interceptor.

## **4. Make the Axios interceptor retry only the failed request**

Suppose all five APIs receive 401 because the token expires.

The interceptor should:

1. Start or join one shared refresh operation.
2. Wait for the new access token.
3. Retry only the original request that received 401.
4. Avoid retrying requests that have already succeeded.

Example:

```javascript

api.interceptors.response.use(
  response => response,

  async error => {
    const originalRequest = error.config;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/refresh")
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const newToken = await getValidAccessToken();

      originalRequest.headers.Authorization =
        `Bearer ${newToken}`;

      return api(originalRequest);

    } catch (refreshError) {
      await handleAuthenticationFailure();

      return Promise.reject(refreshError);
    }
  }
);

```

For example, if the account-balance request succeeds after refresh, it is not submitted again just because the investment API later times out.

The retry is attached to the individual failed request, not the entire dashboard.

## **5. Preserve successful data and show section-specific errors**

I would design each dashboard section to handle its own state.

**Customer profile**

Loaded

Customer information is displayed normally.

**Account balance**

Loaded

# **₹1,25,000**

**Transaction history**

Loaded

Recent transactions remain visible.

**Beneficiaries**

403 Forbidden

You don't have permission to view beneficiaries. Contact your administrator if you think this is incorrect.

**Investment portfolio**

Temporary error

Portfolio data could not be loaded. Your other dashboard information is still available.

These values illustrate the UI states; actual financial figures would come from the API.

A reusable section component can implement this pattern:

```javascript

function DashboardSection({ query, title, children }) {
  if (query.isPending) {
    return <SectionSkeleton title={title} />;
  }

  if (query.isError && !query.data) {
    if (query.error.response?.status === 403) {
      return (
        <SectionError
          title={title}
          message="You do not have permission to access this section."
        />
      );
    }

    return (
      <SectionError
        title={title}
        message="Unable to load this section."
        onRetry={() => query.refetch()}
      />
    );
  }

  return (
    <section>
      {query.isError && (
        <p>Showing previously loaded data. Refresh failed.</p>
      )}

      {children(query.data)}
    </section>
  );
}

```

Notice the check:

```javascript
query.isError && !query.data
```

This is important because a background refetch may fail even though the cache contains valid data. In that case, I would retain the existing data and show a small warning instead of replacing the entire section with an error screen.

## **6. Retry only the investment API**

For the investment API, the timeout should trigger a limited retry, not a dashboard-wide reload.

Example:

```javascript
const investments = useQuery({
  queryKey: ["investment-portfolio"],

  queryFn: fetchInvestments,

  retry: (failureCount, error) => {
    // Never retry authorization or validation failures.
    if ([400, 401, 403, 404].includes(error.response?.status)) {
      return false;
    }

    // Maximum two retries.
    return failureCount < 2;
  },

  retryDelay: attempt =>
    Math.min(1000 * 2 ** attempt, 5000)
});
```

This produces an exponential backoff:

* First retry: approximately 1 second.
* Second retry: approximately 2 seconds.
* Then stop retrying.

For banking applications, I would also:

* Respect the server's `Retry-After` header for 429 responses.
* Avoid retrying non-idempotent mutations automatically.
* Use request timeouts and cancellation.
* Avoid retrying when the user has logged out.

For GET requests, bounded retries are generally safe. For payment or transfer mutations, retry only with appropriate idempotency protection.

## **7. When would I use Promise.allSettled?**

There are situations where `Promise.allSettled()` is appropriate.

For example, if I need to load a one-time dashboard snapshot and process all results together:

```javascript
async function loadDashboard() {
  const results = await Promise.allSettled([
    fetchCustomer(),
    fetchBalance(),
    fetchTransactions(),
    fetchBeneficiaries(),
    fetchInvestments()
  ]);

  return {
    customer: results[0],
    balance: results[1],
    transactions: results[2],
    beneficiaries: results[3],
    investments: results[4]
  };
}
```

I can then render each result independently.

However, for a continuously updating dashboard, I prefer separate React Query queries because they provide independent caching, background refetching, retries, and invalidation.

## **8. React Query error boundaries**

I would not allow one dashboard section's API error to crash the entire dashboard.

I would use section-level error handling.

For example:

```javascript
<Dashboard>
  <ProfileSection />
  <BalanceSection />
  <TransactionSection />
  <BeneficiarySection />
  <InvestmentSection />
</Dashboard>
```

Each section manages its own loading and error state.

I would reserve React Error Boundaries for unexpected rendering errors, rather than ordinary API failures.

## **9. Production architecture**

**Five independent API requests**

Axios interceptor handles expired access tokens

**Single-flight token refresh**

**Retry only requests that received 401**

**Independent React Query results**

3 successful

Preserve and display data.

1 forbidden

Show permission error.

1 timeout

Retry only the failed investment query with bounded backoff.

## **10. Interview-ready conclusion**

> I would treat all five dashboard APIs independently using React Query instead of making the entire dashboard dependent on one Promise.
>
> When the access token expires, Axios interceptors coordinate a single token refresh and retry only the original requests that received 401.
>
> After refresh, successful API responses remain cached and displayed. A 403 response is handled as an authorization issue, not a logout condition. The investment API timeout receives a limited retry with exponential backoff.
>
> I would use section-level loading and error states so one failed API does not affect the rest of the dashboard. I would also preserve previously loaded data during background refetch failures and clearly indicate when financial information may be stale.
>
> This provides fault isolation, better user experience, and avoids unnecessary API calls.

## **Next senior React scenario: Real-time dashboard updates**

**Scenario:**

A banking dashboard displays account balances and transactions.

The backend pushes real-time updates through WebSockets.

* A customer receives a new transaction.
* The account balance changes.
* Multiple components display the same balance.
* A WebSocket message arrives while a REST API refetch is running.
* Occasionally, WebSocket messages arrive out of order or are duplicated.

**How would you synchronize REST API data and WebSocket events with React Query without displaying stale balances, applying transactions twice, or causing unnecessary re-renders?**

This tests WebSockets, event ordering, deduplication, React Query cache updates, and real-time consistency.

## **Solution: WebSockets + React Query Cache + Event Versioning + Deduplication**

For a banking dashboard, I would use **REST APIs for the initial authoritative snapshot and WebSockets for incremental updates**.

React Query would act as the centralized client-side server-state cache.

The main challenge is not simply receiving WebSocket messages. It is ensuring that REST responses and WebSocket events cannot overwrite newer data with older data.

I would implement:

1. One shared WebSocket connection per authenticated application session.
2. React Query as the single source of truth for displayed server state.
3. Event IDs for duplicate detection.
4. Sequence numbers or entity versions for ordering.
5. Safe reconciliation between REST responses and WebSocket events.
6. Targeted cache updates to minimize re-renders.

## **1. Understand the race condition**

Suppose the initial balance is ₹50,000.

The following events occur:

| Time | Event                                     | Balance                   |
| ---- | ----------------------------------------- | ------------------------- |
| T1   | REST API starts                           | ₹50,000                   |
| T2   | New transaction arrives through WebSocket | ₹45,000                   |
| T3   | REST API returns an older snapshot        | ₹50,000                   |
| T4   | React Query updates its cache             | Incorrectly shows ₹50,000 |

The problem is that an older REST response overwrites a newer WebSocket update.

I would solve this using server-generated versions or sequence numbers.

## **2. Define a reliable WebSocket event contract**

The backend should send structured events containing unique identifiers and ordering information.

Example:

```json
{
  "eventId": "evt-1001",
  "eventType": "TRANSACTION_COMPLETED",
  "accountId": "101",
  "sequenceNumber": 105,
  "accountVersion": 25,
  "transaction": {
    "id": "txn-501",
    "amount": 5000,
    "type": "DEBIT"
  },
  "balance": 45000
}
```

Important fields:

| Field            | Purpose                               |
| ---------------- | ------------------------------------- |
| `eventId`        | Detect duplicate events               |
| `accountId`      | Identify the affected account         |
| `sequenceNumber` | Detect ordering and missing events    |
| `accountVersion` | Prevent stale cache updates           |
| `transaction.id` | Prevent duplicate transaction entries |
| `balance`        | Authoritative updated balance         |

I would prefer the backend to send the authoritative resulting balance rather than asking the frontend to calculate it from a transaction.

For financial applications, the backend must remain responsible for balance calculations.

## **3. Maintain one shared WebSocket connection**

I would create a reusable WebSocket manager instead of opening a separate connection in every component.

```javascript
class WebSocketManager {
  constructor() {
    this.socket = null;
    this.listeners = new Set();
  }

  connect(token) {
    if (this.socket) return;

    this.socket = new WebSocket(
      `wss://api.example.com/stream`
    );

    this.socket.onmessage = (event) => {
      const message = JSON.parse(event.data);

      this.listeners.forEach(listener => {
        listener(message);
      });
    };
  }

  subscribe(listener) {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  }

  disconnect() {
    this.socket?.close();
    this.socket = null;
    this.listeners.clear();
  }
}

export const wsManager = new WebSocketManager();
```

In production, authentication should be handled securely during the WebSocket handshake, and the server should authorize subscriptions to individual accounts.

I would also implement reconnection with exponential backoff and resubscribe after reconnecting.

## **4. Update React Query cache from WebSocket events**

When a new transaction arrives, update only the affected account and transaction queries.

```javascript
function handleTransactionEvent(queryClient, event) {
  const balanceKey = [
    "account-balance",
    event.accountId
  ];

  const transactionKey = [
    "transactions",
    event.accountId
  ];

  // Update balance only if the event is newer.
  queryClient.setQueryData(balanceKey, (oldData) => {
    if (!oldData) return oldData;

    if (event.accountVersion <= oldData.version) {
      return oldData;
    }

    return {
      ...oldData,
      balance: event.balance,
      version: event.accountVersion
    };
  });

  // Add transaction only once.
  queryClient.setQueryData(transactionKey, (oldData) => {
    if (!oldData) return oldData;

    const alreadyExists = oldData.items.some(
      item => item.id === event.transaction.id
    );

    if (alreadyExists) return oldData;

    return {
      ...oldData,
      items: [
        event.transaction,
        ...oldData.items
      ]
    };
  });
}
```

This provides two protections:

* Account version prevents older events from overwriting newer balances.
* Transaction ID prevents duplicate transaction entries.

For large transaction lists, I would use a bounded cache or a paginated query strategy rather than retaining every transaction indefinitely.

## **5. Prevent duplicate and out-of-order events**

Suppose the server sends:

| Event         | Sequence | Balance |
| ------------- | -------- | ------- |
| Event A       | 105      | ₹45,000 |
| Event B       | 106      | ₹42,000 |
| Event A again | 105      | ₹45,000 |

If Event A is processed again, the balance must not go back to ₹45,000.

I would maintain the latest processed sequence number per account.

```javascript
const lastSequence = new Map();

function shouldProcessEvent(event) {
  const previous =
    lastSequence.get(event.accountId) ?? 0;

  if (event.sequenceNumber <= previous) {
    return false;
  }

  lastSequence.set(
    event.accountId,
    event.sequenceNumber
  );

  return true;
}
```

However, there is an important distinction:

**A sequence number is not just a duplicate detector; it can also reveal missing events.**

For example:

* Last processed sequence: 105
* New event sequence: 107
* Sequence 106 is missing.

I would not blindly assume that event 107 represents the complete state.

Instead:

1. Detect the sequence gap.
2. Buffer event 107.
3. Request missing events from the backend, or fetch an authoritative account snapshot.
4. Apply events in order.
5. Resume normal processing.

The backend should expose a mechanism such as:

```http
GET /api/accounts/101/events?afterSequence=105
```

This is useful when WebSocket connections temporarily disconnect.

For multiple event types, sequence numbers should be scoped to the account or stream whose ordering they represent. Do not compare unrelated global sequences as though they were interchangeable.

## **6. Solve the REST and WebSocket race condition**

This is the most important part of the scenario.

Suppose:

1. REST query starts at account version 24.
2. WebSocket delivers account version 25.
3. React Query cache updates to version 25.
4. The old REST response returns version 24.

We must prevent version 24 from overwriting version 25.

I would use two protections.

**Protection A: Cancel the in-flight query when a WebSocket event arrives.**

```javascript
await queryClient.cancelQueries({
  queryKey: ["account-balance", event.accountId],
  exact: true
});
```

The query function must consume React Query's `AbortSignal` for cancellation to abort the underlying HTTP request.

**Protection B: Compare versions before accepting REST data.**

Cancellation alone is not sufficient. The server may already have completed the request, or the response may race with the event.

A version-aware query function can protect the cache:

```javascript
async function fetchAccountBalance({
  queryKey,
  signal
}) {
  const [, accountId] = queryKey;

  const response = await fetch(
    `/api/accounts/${accountId}/balance`,
    { signal }
  );

  if (!response.ok) {
    throw new Error("Unable to fetch balance");
  }

  const incoming = await response.json();

  const current = queryClient.getQueryData([
    "account-balance",
    accountId
  ]);

  // Never replace newer cached data with an older snapshot.
  if (current && incoming.version < current.version) {
    return current;
  }

  return incoming;
}
```

Here, `queryClient` is the shared QueryClient instance.

In a real application, I would also ensure the query function and WebSocket event processor use consistent version semantics, including handling equal versions and snapshot consistency.

## **7. Build the complete WebSocket-to-React-Query integration**

I would connect the WebSocket manager to React Query once in an application-level provider.

```javascript

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

function RealtimeProvider({ children }) {
  const queryClient = useQueryClient();

  useEffect(() => {
    const unsubscribe = wsManager.subscribe(
      async (event) => {
        if (event.eventType !== "TRANSACTION_COMPLETED") {
          return;
        }

        // Ignore duplicates and old events.
        if (!shouldProcessEvent(event)) {
          return;
        }

        const balanceKey = [
          "account-balance",
          event.accountId
        ];

        // Cancel an older in-flight balance request.
        await queryClient.cancelQueries({
          queryKey: balanceKey,
          exact: true
        });

        // Update balance using server version.
        queryClient.setQueryData(
          balanceKey,
          (oldData) => {
            if (
              !oldData ||
              event.accountVersion <= oldData.version
            ) {
              return oldData;
            }

            return {
              ...oldData,
              balance: event.balance,
              version: event.accountVersion
            };
          }
        );

        // Update transaction list without duplicates.
        queryClient.setQueryData(
          ["transactions", event.accountId],
          (oldData) => {
            if (!oldData) return oldData;

            const exists = oldData.items.some(
              item => item.id === event.transaction.id
            );

            if (exists) return oldData;

            return {
              ...oldData,
              items: [
                event.transaction,
                ...oldData.items
              ]
            };
          }
        );
      }
    );

    return unsubscribe;
  }, [queryClient]);

  return children;
}

```

This is an illustrative integration. In production, I would serialize event processing per account, implement sequence-gap recovery, and handle subscription lifecycle, reconnects, and missing initial cache data.

## **8. Avoid unnecessary React re-renders**

Suppose the dashboard has three components:

* AccountBalance
* TransactionHistory
* CustomerProfile

A transaction arrives.

I would update only:

* Account balance query.
* Transaction history query.

I would not update the customer profile query because it has not changed.

I would also use React Query's `select` option when a component needs only part of the cached data.

```javascript
function AccountBalance({ accountId }) {
  const { data } = useQuery({
    queryKey: ["account-balance", accountId],
    queryFn: fetchAccountBalance,
    select: data => data.balance
  });

  return <h2>₹{data}</h2>;
}
```

Other recommendations:

* Keep query keys specific to the account.
* Avoid replacing entire cache objects unnecessarily.
* Preserve object references for unchanged data.
* Use stable component props.
* Avoid storing duplicate server state in Redux or local component state.

React Query already uses structural sharing for JSON-compatible data, which helps prevent unnecessary updates.

## **9. Handle WebSocket disconnection and reconnection**

WebSocket connections are not guaranteed to remain active.

For example:

* User loses internet connectivity.
* Browser goes into sleep mode.
* WebSocket disconnects.
* Several transactions occur on the backend.
* Connection is restored.

I would implement:

1. Automatic reconnection with exponential backoff.
2. Reauthentication or session validation when reconnecting.
3. Resubscription to the user's authorized accounts.
4. Send the last processed sequence number to the backend.
5. Retrieve missed events or request a fresh snapshot.
6. Resume live event processing.

Example:

```javascript
socket.onclose = () => {
  scheduleReconnect();
};

function reconnect() {
  connectWebSocket();

  // After reconnecting:
  // Request events after the last processed sequence.
  requestMissingEvents(lastSequence);
}
```

If the event history is unavailable, fetch a fresh authoritative snapshot and reset the sequence checkpoint to the snapshot's version.

Also, if the initial REST query has not populated the cache when a WebSocket event arrives, do not silently discard that event. Buffer it or invalidate the relevant query and reconcile against a fresh snapshot.

## **10. Production architecture**

**Initial REST API snapshot**

Account balance + transactions + versions

**React Query cache**

Centralized server state

Live WebSocket events

**Event processing layer**

* Validate event
* Deduplicate by event ID
* Check account version
* Detect missing sequence numbers

**Targeted React Query cache updates**

Update balance and transaction queries only

**React components render updated data**

## **11. Interview-ready conclusion**

> I would use REST APIs to load the initial account snapshot and WebSockets to receive incremental updates. React Query would act as the centralized server-state cache.
>
> Every WebSocket event should contain a unique event ID and a server-generated account version or sequence number. I would use these to reject duplicate and stale events and detect missing events.
>
> When an event arrives, I would update only the affected React Query cache entries using `setQueryData`. I would cancel any outdated in-flight REST query and compare server versions before accepting responses, preventing an older REST response from overwriting a newer WebSocket update.
>
> For duplicate transactions, I would use transaction IDs. For out-of-order or missing events, I would buffer and reconcile with the backend.
>
> Finally, I would implement WebSocket reconnection and event recovery so that temporary disconnections do not leave the dashboard permanently inconsistent.

## **Next senior React scenario: Real-time balance consistency across multiple users**

**Scenario:**

Two users are viewing the same joint bank account.

* User A transfers ₹5,000.
* User B transfers ₹3,000 almost simultaneously.
* Both users have open dashboards receiving WebSocket updates.
* The backend processes the transactions concurrently.
* One user receives the WebSocket events in a different order.
* One browser temporarily disconnects and reconnects.

**How would you ensure both users eventually see the correct account balance and transaction history without losing updates or displaying incorrect intermediate balances?**

This tests optimistic concurrency, event ordering, distributed consistency, WebSocket recovery, and server-authoritative financial state.

## **Solution: Server-Authoritative Balance + Event Sequencing + Idempotency + WebSocket Recovery**

This is a distributed consistency problem, not just a React state-management problem.

Because two users are transferring money from the same joint account, I would **never calculate the final account balance independently in each browser and treat it as authoritative**.

The backend must own the financial state. React Query should maintain a synchronized view of that state.

My approach would use:

1. Database transactions and concurrency control.
2. Idempotency keys to prevent duplicate transfers.
3. Account-level event sequence numbers to detect missing or out-of-order events.
4. WebSocket event deduplication.
5. REST reconciliation after reconnecting.
6. Version-aware React Query cache updates.

## **1. Understand the problem**

Suppose the joint account initially contains ₹50,000.

Two users initiate transfers:

| Operation              | Amount      |
| ---------------------- | ----------- |
| Initial balance        | ₹50,000     |
| User A transfers       | -₹5,000     |
| User B transfers       | -₹3,000     |
| Expected final balance | **₹42,000** |

The backend might process these operations in either order.

**Possible backend event order**

**Event 101 — User A transfer**

# **₹45,000**

Previous balance ₹50,000

**Event 102 — User B transfer**

# **₹42,000**

Previous balance ₹45,000

But User B might receive event 102 before event 101.

If the frontend blindly applies every event, it could temporarily show an incorrect balance or overwrite newer data with older data.

**The solution is to order and validate events using server-generated versions.**

## **2. Backend must guarantee correct financial balance**

The most important part is preventing concurrent transfers from overwriting each other.

A dangerous implementation would be:

```javascript
const balance = await getBalance(accountId);

const newBalance = balance - transferAmount;

await updateBalance(accountId, newBalance);
```

Both requests could read ₹50,000 before either update commits.

For example:

* User A calculates ₹45,000.
* User B calculates ₹47,000.
* Both write their results.
* One transfer effectively gets lost.

I would use a database transaction with row-level locking or an atomic conditional update.

### **Example using SQL row locking**

```sql
BEGIN;

SELECT balance, version
FROM accounts
WHERE account_id = 101
FOR UPDATE;

-- Validate sufficient funds.

UPDATE accounts
SET
    balance = balance - 5000,
    version = version + 1
WHERE account_id = 101;

INSERT INTO transactions (
    account_id,
    amount,
    transaction_type,
    status
)
VALUES (
    101,
    5000,
    'DEBIT',
    'SUCCESS'
);

COMMIT;
```

The second transfer must wait for the first transaction to commit before reading the updated balance.

The backend should also enforce:

* Sufficient balance.
* Account ownership and transfer permissions.
* Idempotency keys for each transfer.
* Atomic transaction and ledger updates.
* A monotonically increasing account version.

For example:

| Operation       | Balance | Account version |
| --------------- | ------- | --------------- |
| Initial         | ₹50,000 | 100             |
| User A transfer | ₹45,000 | 101             |
| User B transfer | ₹42,000 | 102             |

This guarantees that the backend has one authoritative sequence of account changes.

## **3. Include version numbers in WebSocket events**

I would ask the backend to publish events containing the account ID, transaction ID, sequence number, and authoritative resulting balance.

Example event:

```json
{
  "eventId": "evt-101",
  "type": "ACCOUNT_BALANCE_UPDATED",
  "accountId": "101",
  "accountVersion": 101,
  "transaction": {
    "transactionId": "txn-501",
    "amount": 5000,
    "type": "DEBIT",
    "status": "SUCCESS"
  },
  "balance": 45000
}
```

The next event:

```json
{
  "eventId": "evt-102",
  "type": "ACCOUNT_BALANCE_UPDATED",
  "accountId": "101",
  "accountVersion": 102,
  "transaction": {
    "transactionId": "txn-502",
    "amount": 3000,
    "type": "DEBIT",
    "status": "SUCCESS"
  },
  "balance": 42000
}
```

Now the frontend can identify:

* Duplicate events using `eventId`.
* Out-of-order events using `accountVersion`.
* Missing events using version gaps.
* Authoritative balance using the server-provided balance.

**I would not calculate the balance by subtracting the transaction amount from the current frontend balance.** The event should carry the server-confirmed balance and version.

## **4. Implement event ordering and deduplication**

Suppose User B receives:

1. Version 102.
2. Version 101.

The frontend must not overwrite version 102 with version 101.

I would maintain the latest processed version for each account.

Example:

```javascript

function processAccountEvent(event, queryClient) {
  const queryKey = ["account", event.accountId];

  const current = queryClient.getQueryData(queryKey);

  if (!current) {
    queryClient.invalidateQueries({ queryKey });
    return;
  }

  // Ignore duplicate or older events.
  if (event.accountVersion <= current.version) {
    return;
  }

  // Detect missing events.
  if (event.accountVersion > current.version + 1) {
    queryClient.invalidateQueries({
      queryKey,
      exact: true
    });

    queryClient.invalidateQueries({
      queryKey: ["transactions", event.accountId]
    });

    return;
  }

  // Apply only the next expected version.
  queryClient.setQueryData(queryKey, {
    ...current,
    balance: event.balance,
    version: event.accountVersion
  });
}

```

For transaction history, I would also deduplicate using `transactionId`.

```javascript
function addTransaction(existingTransactions, transaction) {
  const alreadyExists = existingTransactions.some(
    item => item.transactionId === transaction.transactionId
  );

  if (alreadyExists) {
    return existingTransactions;
  }

  return [
    transaction,
    ...existingTransactions
  ];
}
```

In production, I would combine these operations carefully so that the balance and transaction history are reconciled as one account update.

**Important:** If version 102 arrives before 101, I would not simply discard 102 permanently. I would buffer it, wait briefly for 101, and process events in sequence. If the missing event does not arrive, I would reconcile with the backend.

## **5. Synchronize React Query cache**

Multiple components may display the same account balance:

* Account summary.
* Dashboard header.
* Transaction overview.
* Account details.

I would use one shared React Query key:

```javascript
["account", accountId]
```

Every component subscribes to the same query.

```javascript
function useAccount(accountId) {
  return useQuery({
    queryKey: ["account", accountId],
    queryFn: () => fetchAccount(accountId)
  });
}
```

When a valid WebSocket event arrives, update the shared cache using `setQueryData`.

All subscribed components receive the updated data without making separate API calls.

For transaction history, use a separate key:

```javascript
["transactions", accountId]
```

Update that cache only when the event contains enough information to safely insert the transaction. Otherwise, invalidate that specific query.

## **6. Handle out-of-order WebSocket events**

I would maintain an event buffer for each account.

For example, current account version is 100.

The browser receives:

* Version 102.
* Version 101.

Instead of applying version 102 immediately, buffer it until version 101 arrives.

Conceptual implementation:

```javascript
const eventBuffers = new Map();

function receiveAccountEvent(event) {
  const accountId = event.accountId;

  if (!eventBuffers.has(accountId)) {
    eventBuffers.set(accountId, new Map());
  }

  const buffer = eventBuffers.get(accountId);

  buffer.set(event.accountVersion, event);

  processBufferedEvents(accountId);
}

function processBufferedEvents(accountId) {
  const buffer = eventBuffers.get(accountId);

  let current = queryClient.getQueryData([
    "account",
    accountId
  ]);

  if (!current) return;

  while (buffer.has(current.version + 1)) {
    const nextEvent = buffer.get(current.version + 1);

    buffer.delete(current.version + 1);

    current = {
      ...current,
      balance: nextEvent.balance,
      version: nextEvent.accountVersion
    };

    queryClient.setQueryData(
      ["account", accountId],
      current
    );
  }
}
```

If version 101 never arrives, the frontend should not wait forever.

I would trigger reconciliation after a bounded waiting period or immediately when a gap is detected.

The server should provide an authoritative snapshot or missing events.

## **7. Handle browser disconnection and reconnection**

This is another critical scenario.

Suppose User B disconnects while these events are published:

* Version 101: ₹45,000.
* Version 102: ₹42,000.
* Version 103: ₹40,000.

When User B reconnects, the dashboard might still show version 100 and ₹50,000.

Simply reconnecting the WebSocket does not guarantee that missed events will be delivered.

I would implement a recovery mechanism.

**Step 1: Maintain the last processed version.**

```javascript
const lastVersion = 100;
```

**Step 2: Reconnect and request missing events.**

```http
GET /api/accounts/101/events?afterVersion=100
```

The backend returns versions 101, 102 and 103 in order.

**Step 3: Process events sequentially.**

Update the account balance and transaction history.

**Step 4: Resume live WebSocket updates.**

If the event history has expired or is unavailable, fetch a fresh account snapshot and transaction history.

For stronger consistency, the backend can support a snapshot with a version and event replay from that version. This avoids a race between fetching the snapshot and subscribing to live events.

## **8. Prevent duplicate transfers using idempotency**

Consider User A clicks Transfer twice because the UI appears unresponsive.

The frontend should generate one idempotency key for that logical transfer.

```javascript
const transferRequest = {
  idempotencyKey: crypto.randomUUID(),
  accountId: 101,
  amount: 5000,
  beneficiaryId: 501
};
```

Send it to the backend:

```http
POST /api/transfers
Idempotency-Key: transfer-123
```

If the same operation is retried, the backend returns the existing result rather than creating another transfer.

The backend should enforce uniqueness of the idempotency key and persist the transaction result atomically.

For a banking application, this is essential because WebSocket deduplication alone does not prevent duplicate financial transactions.

## **9. Handle optimistic UI carefully**

I would not immediately subtract ₹5,000 from the authoritative balance and assume the transfer succeeded.

Instead, maintain two separate concepts:

* Confirmed balance from the backend.
* Pending transfers initiated by the current user.

Example:

**Joint account**

# **₹50,000**

Last confirmed balance

**Pending transfers**

User A transfer

**−₹5,000**

User B transfer

**−₹3,000**

**Estimated balance**\
**₹42,000**

Awaiting server confirmation

Illustrative UI: pending amounts are not yet confirmed transactions.

Once the backend confirms both transfers, replace the pending state with the authoritative balance of ₹42,000.

If a transfer fails, remove only that pending operation.

This prevents an optimistic update from being mistaken for confirmed financial data.

## **10. Backend event reliability: Transactional Outbox**

There is one more senior-level issue.

Suppose the database successfully commits the transfer, but the backend crashes before publishing the WebSocket event.

The database contains the correct balance, but connected users never receive the update.

I would use the Transactional Outbox pattern.

Within the same database transaction:

1. Update the account balance.
2. Insert the transaction record.
3. Increment the account version.
4. Insert an event into the outbox table.
5. Commit everything together.

A background publisher reads the outbox and publishes events to the WebSocket infrastructure.

This ensures that a committed financial update has a corresponding event waiting to be published.

The publisher may deliver an event more than once, so consumers must still deduplicate it.

**Backend transaction**

* Update account balance.
* Insert transaction.
* Increment account version.
* Insert outbox event.

**Database commit**

**Outbox publisher**

**WebSocket event delivery**

Both users receive the authoritative account update.

## **11. Production architecture**

| Problem                           | Solution                                  |
| --------------------------------- | ----------------------------------------- |
| Concurrent transfers              | Database transactions and row locking     |
| Duplicate transfers               | Idempotency keys                          |
| Incorrect event order             | Account sequence/version                  |
| Duplicate WebSocket messages      | Event ID and transaction ID deduplication |
| Missing events                    | Version-gap detection                     |
| Browser disconnection             | Reconnect and event replay                |
| Missed event history              | REST snapshot reconciliation              |
| Multiple balance components       | Shared React Query cache                  |
| Pending transfers                 | Separate optimistic mutation state        |
| Database committed but event lost | Transactional Outbox                      |

## **12. Interview-ready conclusion**

> I would make the backend the single source of truth for financial balances. Concurrent transfers would be serialized using database transactions and optimistic or pessimistic concurrency control.
>
> Every committed account update would increment a monotonically increasing account version. WebSocket events would contain the account ID, transaction ID, event ID, version, and authoritative resulting balance.
>
> On the frontend, I would use React Query as the shared cache. I would deduplicate events, ignore older versions, buffer out-of-order events, and reconcile whenever a version gap occurs.
>
> If a browser disconnects, it would reconnect using its last processed version and request missed events through a REST recovery endpoint. If replay is unavailable, it would fetch a fresh snapshot.
>
> I would also use idempotency keys for transfers, keep optimistic transfers separate from confirmed balances, and use the Transactional Outbox pattern to ensure committed transactions eventually produce reliable events.
>
> This ensures both users eventually see the same authoritative balance and transaction history without losing or double-counting financial updates.

## **Next senior React scenario: Real-time updates with high traffic**

**Scenario:**

A banking application has 50,000 customers connected through WebSockets.

* A large number of account updates happen simultaneously.
* Some users receive hundreds of events per second.
* React components re-render too frequently.
* The browser CPU usage increases.
* The transaction history becomes slow to render.
* Some users have slow network connections.

**How would you optimize WebSocket event processing, React rendering, and transaction history performance without losing financial updates?**

This tests event batching, React rendering optimization, virtualization, backpressure, WebSocket scalability, and event processing architecture.

## **Solution: Event Batching + WebSocket Backpressure + React Optimization + Virtualization**

This scenario involves two different performance problems:

1. **Backend scalability:** Handling 50,000 simultaneous WebSocket connections and delivering events reliably.
2. **Frontend performance:** Processing hundreds of events per second without triggering excessive React renders.

I would not solve this by simply adding `React.memo` everywhere.

My approach would be to optimize the complete event pipeline:

1. Scale WebSocket infrastructure.
2. Process and batch incoming events.
3. Preserve every financial event.
4. Update React Query cache efficiently.
5. Minimize unnecessary component renders.
6. Virtualize large transaction lists.
7. Handle slow network connections through backpressure and recovery.

## **1. Understand the architecture**

**Backend financial services**

Transactions, balances and account events

**Message broker / Event streaming**

Partitioning, durable event delivery and replay

**WebSocket gateway cluster**

50,000 connected customers across multiple servers

**Browser event processor**

Validate → deduplicate → sequence → batch

**React Query**

Shared server-state cache

**Virtualized UI**

Efficient transaction rendering

## **2. Scale WebSocket infrastructure**

For 50,000 concurrent connections, I would not run one WebSocket server instance.

I would use horizontally scalable WebSocket gateways behind a load balancer.

For example:

* Gateway 1: 10,000 connections.
* Gateway 2: 10,000 connections.
* Gateway 3: 10,000 connections.
* Gateway 4: 10,000 connections.
* Gateway 5: 10,000 connections.

These are illustrative allocations, not fixed capacity recommendations. Actual capacity depends on connection activity, payload size, memory, network bandwidth and infrastructure limits.

A distributed message broker such as Kafka or another suitable streaming platform can distribute events between services and gateway instances.

Important considerations:

* Partition events by account ID where account ordering matters.
* Authenticate WebSocket connections.
* Authorize subscriptions to individual accounts.
* Use heartbeats and connection timeouts.
* Support reconnect and event replay.
* Monitor gateway CPU, memory, connection count and outbound bandwidth.

**Important:** WebSocket connections should not be treated as durable event storage. The broker or event store must support recovery.

## **3. Batch incoming WebSocket events**

Suppose the browser receives 200 events per second.

If every event updates React Query immediately, multiple components may render excessively.

Instead, I would collect incoming events in a buffer and process them in batches.

For example, process events every 50 milliseconds.

```javascript

const eventBuffer = [];

let flushScheduled = false;

function receiveWebSocketEvent(event) {
  eventBuffer.push(event);

  if (!flushScheduled) {
    flushScheduled = true;

    setTimeout(() => {
      flushEvents();
    }, 50);
  }
}

function flushEvents() {
  flushScheduled = false;

  const events = eventBuffer.splice(0);

  processEvents(events);
}

```

This reduces the frequency of cache updates.

However, there is an important banking consideration:

**Batching must never mean dropping financial events.**

I would deduplicate, validate and sequence every event before applying it. Batching only changes when the UI is updated, not whether events are processed.

For larger workloads, I would use a Web Worker to move event processing away from the main browser thread.

## **4. Process events efficiently**

I would group events by account and maintain the latest authoritative balance version.

Example:

```javascript
function processEvents(events) {
  const accountUpdates = new Map();

  for (const event of events) {
    if (!isValidEvent(event)) continue;

    if (isDuplicateEvent(event.eventId)) continue;

    rememberEvent(event.eventId);

    const current = accountUpdates.get(event.accountId);

    if (
      !current ||
      event.accountVersion > current.accountVersion
    ) {
      accountUpdates.set(event.accountId, event);
    }
  }

  for (const [accountId, latestEvent] of accountUpdates) {
    updateAccountCache(accountId, latestEvent);
  }
}
```

This example assumes the incoming events are complete snapshots containing the authoritative resulting balance.

If events are incremental deltas, I must not discard intermediate events simply because a later event exists. Every required transaction must be applied or recovered, even if the UI only renders the latest aggregate state.

I would also use:

* A bounded deduplication store.
* Per-account sequence validation.
* Missing-event detection.
* Reconciliation when a sequence gap occurs.

## **5. Avoid unnecessary React re-renders**

Suppose the dashboard contains:

* Account balance.
* Customer profile.
* Transaction history.
* Investment portfolio.

A transaction event should not unnecessarily re-render the entire dashboard.

I would use targeted React Query cache updates.

```javascript
queryClient.setQueryData(
  ["account", accountId],
  (oldData) => {
    if (!oldData) return oldData;

    if (event.accountVersion <= oldData.version) {
      return oldData;
    }

    return {
      ...oldData,
      balance: event.balance,
      version: event.accountVersion
    };
  }
);
```

Only components subscribed to the affected query need to update.

For the transaction list, use a separate query:

```javascript
["transactions", accountId]
```

This separates balance updates from transaction-history rendering.

### **Additional React optimizations**

| Technique                    | Purpose                           |
| ---------------------------- | --------------------------------- |
| `React.memo`                 | Prevent unnecessary child renders |
| `useMemo`                    | Avoid expensive recalculations    |
| `useCallback`                | Stabilize callbacks when useful   |
| Stable object references     | Avoid unnecessary prop changes    |
| Selector-based subscriptions | Subscribe to only required state  |
| Event batching               | Reduce cache update frequency     |

I would profile first using React DevTools Profiler rather than applying these optimizations blindly.

## **6. Virtualize transaction history**

Suppose the transaction history contains 50,000 records.

Rendering all 50,000 rows creates unnecessary DOM nodes and increases browser memory and CPU usage.

I would use list virtualization with libraries such as:

* TanStack Virtual.
* React Virtuoso.
* React Window.

Example using TanStack Virtual:

```javascript

import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";

function TransactionList({ transactions }) {
  const parentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: transactions.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 65,
    overscan: 5
  });

  return (
    <div
      ref={parentRef}
      style={{
        height: 500,
        overflow: "auto"
      }}
    >
      <div
        style={{
          height: virtualizer.getTotalSize(),
          position: "relative"
        }}
      >
        {virtualizer.getVirtualItems().map((item) => {
          const transaction = transactions[item.index];

          return (
            <div
              key={transaction.transactionId}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: item.size,
                transform: `translateY(${item.start}px)`
              }}
            >
              <TransactionRow
                transaction={transaction}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

```

Now the browser renders only the visible rows and a small overscan buffer instead of every transaction.

I would also use server-side pagination or cursor-based infinite queries rather than downloading the entire transaction history.

## **7. Handle slow network connections using backpressure**

A slow browser may receive events faster than it can process them.

This creates a growing backlog.

I would introduce backpressure and recovery.

Possible strategies:

1. Bound the client-side event buffer.
2. Monitor event processing lag.
3. Send only necessary account updates to each subscriber.
4. Coalesce replaceable state snapshots.
5. Preserve transaction events in durable storage.
6. Reconnect and replay missing events when the client falls behind.

An important distinction:

* Balance snapshots can often be coalesced to the newest version.
* Financial transaction events cannot simply be dropped or coalesced.

For example, if 100 balance snapshots arrive, the UI may only need to display the newest confirmed balance. But the transaction history still needs all 100 corresponding transactions.

If the client falls too far behind, I would stop attempting to process an unbounded backlog and initiate a snapshot-plus-event-replay recovery.

## **8. Move expensive processing to a Web Worker**

For very high event volumes, I would consider a Web Worker.

The worker can handle:

* Event validation.
* Duplicate detection.
* Version ordering.
* Event buffering.
* Aggregation.
* Gap detection.

The main thread receives processed batches and updates React Query.

Example:

```javascript
// Main thread
const worker = new Worker(
  new URL("./eventWorker.js", import.meta.url)
);

worker.onmessage = (event) => {
  const updates = event.data;

  applyUpdatesToReactQuery(updates);
};

// Forward incoming WebSocket events
socket.onmessage = (message) => {
  worker.postMessage(JSON.parse(message.data));
};
```

The worker must preserve per-account ordering and report missing sequence numbers. It should not silently discard events.

Also, WebSocket processing and React rendering should remain separate responsibilities.

## **9. Recommended production architecture**

**Backend event stream**

Durable account and transaction events

**WebSocket gateway cluster**

Horizontal scaling and account subscriptions

**Browser event processor / Web Worker**

Validate, deduplicate, order and batch events

**React Query**

Targeted cache updates

**Virtualized UI**

Efficient transaction rendering

**Dashboard**

Latest balance and complete transaction history

## **10. Important senior-level considerations**

| Problem                         | Solution                                |
| ------------------------------- | --------------------------------------- |
| 50,000 simultaneous connections | Horizontally scaled WebSocket gateways  |
| Hundreds of events per second   | Event batching                          |
| Duplicate events                | Event ID deduplication                  |
| Out-of-order events             | Account version sequencing              |
| Excessive React renders         | Targeted cache updates                  |
| Large transaction history       | Virtualization and pagination           |
| Slow browser                    | Web Worker and bounded buffering        |
| Slow network                    | Backpressure and replay                 |
| Lost financial events           | Durable event stream and reconciliation |
| Gateway crash                   | Reconnection and event recovery         |

Monitor both backend and frontend performance:

* WebSocket connection count.
* Event delivery latency.
* Event processing lag.
* Reconnection frequency.
* Browser CPU and memory usage.
* React render duration.
* Transaction-list rendering time.
* Missing-event and reconciliation frequency.

## **11. Interview-ready conclusion**

> I would optimize the complete real-time data pipeline rather than focusing only on React rendering.
>
> On the backend, I would horizontally scale WebSocket gateways and use a durable event-streaming platform with account-based partitioning.
>
> On the frontend, I would validate, deduplicate, sequence and batch incoming events. I would update only the relevant React Query cache entries rather than triggering a complete dashboard re-render.
>
> For large transaction histories, I would use server-side pagination and virtualization. For high event volumes, I would move expensive event processing into a Web Worker.
>
> For slow connections, I would implement bounded buffering, backpressure, reconnection and event replay. I would never drop financial transaction events simply to improve UI performance.
>
> This approach provides scalability, responsiveness and financial data consistency.

## **Next senior React scenario: Microfrontend architecture in banking**

**Scenario:**

A banking application is divided into multiple independently developed microfrontends:

* Customer Profile.
* Account Dashboard.
* Payments.
* Investments.

Each microfrontend has its own React application and development team.

Problems arise:

* Different microfrontends use different React versions.
* Authentication state needs to be shared.
* The same customer API is called multiple times.
* One microfrontend upgrade breaks another.
* Global CSS from Payments affects the Investments UI.

**How would you design a scalable microfrontend architecture using React, Module Federation, shared authentication, API management, and CSS isolation?**

This tests senior-level architecture, module federation, shared dependencies, communication between microfrontends, and independent deployments.

# **Solution: Scalable Microfrontend Architecture for a Banking Application**

I would design the banking application using **Webpack Module Federation**, with a centralized application shell and independently deployable React microfrontends.

The main objective is to achieve:

1. Independent development and deployment.
2. Consistent authentication across applications.
3. Shared API communication and caching.
4. Compatible React dependencies.
5. CSS isolation.
6. Reliable communication between microfrontends.
7. Fault isolation so one application failure does not crash the entire banking portal.

## **1. Design the overall architecture**

I would divide the application into four independently developed microfrontends.

**Banking application shell**

Routing · Authentication · Navigation · Layout · Error boundaries

**Customer Profile**

Team A

**Account Dashboard**

Team B

**Payments**

Team C

**Investments**

Team D

**Shared platform capabilities**

Authentication · API client · Design system · Shared dependencies · Monitoring

**Backend services**

Customer · Accounts · Payments · Investments

The application shell owns the global layout and loads the required microfrontends dynamically.

Each team owns its business logic, UI components, tests and deployment pipeline.

## **2. Solve different React versions using Module Federation**

The problem is that different teams may use different React versions.

For example:

* Customer Profile uses React 18.
* Account Dashboard uses React 18.
* Payments uses React 19.
* Investments uses React 18.

If multiple React instances are loaded into the same application, problems can occur, especially when components and hooks cross React instance boundaries.

### **My approach**

I would establish a platform compatibility policy.

For microfrontends that render React components directly into the same React application tree, I would enforce compatible React and React DOM versions and share them as singletons.

Example: Payments `webpack.config.js`.

```javascript

const ModuleFederationPlugin =
  require("webpack/lib/container/ModuleFederationPlugin");

module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: "payments",

      filename: "remoteEntry.js",

      exposes: {
        "./PaymentsApp": "./src/PaymentsApp"
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^18.2.0"
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "^18.2.0"
        }
      }
    })
  ]
};

```

Host configuration:

```javascript
new ModuleFederationPlugin({
  name: "bankingShell",

  remotes: {
    customer:
      "customer@https://cdn.bank.com/customer/remoteEntry.js",

    dashboard:
      "dashboard@https://cdn.bank.com/dashboard/remoteEntry.js",

    payments:
      "payments@https://cdn.bank.com/payments/remoteEntry.js",

    investments:
      "investments@https://cdn.bank.com/investments/remoteEntry.js"
  },

  shared: {
    react: {
      singleton: true,
      requiredVersion: "^18.2.0"
    },

    "react-dom": {
      singleton: true,
      requiredVersion: "^18.2.0"
    }
  }
});
```

**Important senior-level point:**

`singleton: true` does not automatically make incompatible React versions safe.

I would define an approved React version range and validate compatibility during CI/CD. An incompatible remote should fail deployment validation rather than unexpectedly breaking production.

If a microfrontend needs a different React major version, I would consider isolating it behind a custom element or iframe rather than sharing React internals across incompatible runtimes.

## **3. Centralize authentication**

Suppose the customer logs in through the Banking Shell.

The customer navigates between:

* Customer Profile.
* Account Dashboard.
* Payments.
* Investments.

I would avoid implementing separate login and token-refresh logic inside every microfrontend.

Instead, authentication belongs to the application shell or a shared authentication platform.

Responsibilities:

* Login and logout.
* Session validation.
* Token refresh.
* Authorization.
* Session expiry.
* Cross-tab session synchronization.

### **Example authentication context**

```javascript
import {
  createContext,
  useContext
} from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children, auth }) {
  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
```

The shell wraps the application:

```javascript
<AuthProvider auth={authService}>
  <BankingRouter />
</AuthProvider>
```

A microfrontend can consume the shared authentication service:

```javascript
function PaymentsApp() {
  const { user, hasPermission } = useAuth();

  if (!hasPermission("MAKE_PAYMENT")) {
    return <div>Access denied</div>;
  }

  return <PaymentDashboard user={user} />;
}
```

### **Security consideration**

For banking applications:

* Prefer Secure, HttpOnly, SameSite cookies for session/refresh credentials where appropriate.
* Do not expose refresh tokens to microfrontends.
* Never trust frontend permission checks as the security boundary.
* Every backend API must independently validate authentication and authorization.
* Avoid storing sensitive credentials in localStorage.

The shell can expose a limited authentication interface, rather than exposing raw tokens.

## **4. Prevent duplicate API calls**

Suppose Customer Profile and Account Dashboard both need customer details.

Without shared caching:

```plaintext
Customer Profile  → GET /api/customer/101
Account Dashboard → GET /api/customer/101
Payments          → GET /api/customer/101
```

Three microfrontends make three requests.

I would introduce a shared API client and shared server-state cache.

A practical solution is to share a compatible React Query client instance through the application shell.

### **Shell configuration**

```javascript
import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";

const queryClient = new QueryClient();

function BankingApp() {
  return (
    <QueryClientProvider client={queryClient}>
      <BankingRouter />
    </QueryClientProvider>
  );
}
```

### **Shared customer hook**

```javascript
import { useQuery } from "@tanstack/react-query";

export function useCustomer(customerId) {
  return useQuery({
    queryKey: ["customer", customerId],

    queryFn: () =>
      apiClient.get(`/customers/${customerId}`),

    staleTime: 60_000
  });
}
```

Both Customer Profile and Account Dashboard use the same hook and query key.

```javascript
function CustomerProfile() {
  const { data } = useCustomer("101");

  return <div>{data?.name}</div>;
}

function AccountDashboard() {
  const { data } = useCustomer("101");

  return <div>Welcome {data?.name}</div>;
}
```

React Query can reuse the same cached data and deduplicate simultaneous in-flight requests when both components use the same query client and query key.

**Important:** Sharing the query client alone is not sufficient. The React Query version, query-key conventions and API response contract must also be compatible.

For independent applications that cannot share a runtime cache, I would use a backend-for-frontend (BFF), or another suitable shared data service, rather than relying on separate caches magically synchronizing.

## **5. Prevent one microfrontend from breaking another**

One team deploys a new Payments version, but it introduces a breaking change.

I would use independent deployment with contract validation.

For example:

```plaintext
Payments v1
  └── PaymentApp exports

Payments v2
  └── PaymentApp exports

Banking Shell
  └── Loads a compatible Payments version
```

My deployment strategy:

1. Build and test each microfrontend independently.
2. Validate its exposed module contract.
3. Run integration tests against the shell.
4. Deploy to a versioned CDN path.
5. Update the shell's remote manifest to point to the approved version.
6. Monitor errors and performance.
7. Roll back the manifest if a deployment fails.

I would avoid deploying directly to a mutable production `remoteEntry.js` without a controlled release process.

### **Error isolation**

The shell should use React Error Boundaries around each microfrontend.

```javascript
class MicrofrontendErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Microfrontend failed:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return <div>Unable to load this section.</div>;
    }

    return this.props.children;
  }
}
```

Usage:

```javascript
<MicrofrontendErrorBoundary>
  <PaymentsApp />
</MicrofrontendErrorBoundary>
```

If Payments fails, Customer Profile and Account Dashboard should remain functional.

For a dynamically loaded remote, I would also handle network failures, loading timeouts and retry policies.

## **6. Prevent CSS conflicts**

Suppose Payments defines:

```css
button {
  background: red;
}

.container {
  padding: 20px;
}
```

These global styles can affect Investments.

I would apply CSS isolation.

Possible strategies:

| Strategy               | Use case                                 |
| ---------------------- | ---------------------------------------- |
| CSS Modules            | Component-level scoped styles            |
| CSS naming conventions | Namespaced styles                        |
| Shadow DOM             | Strong style encapsulation               |
| Design system          | Consistent shared components             |
| CSS-in-JS              | Scoped styling with controlled injection |

### **Example using CSS Modules**

Payments:

```javascript
import styles from "./Payments.module.css";

function PaymentsApp() {
  return (
    <div className={styles.container}>
      <button className={styles.payButton}>
        Make Payment
      </button>
    </div>
  );
}
```

`Payments.module.css`:

```css
.container {
  padding: 20px;
}

.payButton {
  background: blue;
  color: white;
}
```

The generated CSS class names are scoped, reducing conflicts with Investments.

I would also avoid global selectors such as `button`, `div`, and `*` in microfrontend stylesheets.

## **7. Communication between microfrontends**

Suppose a customer updates their profile name.

The Customer Profile microfrontend updates successfully, and the Account Dashboard must reflect the new name.

I would avoid tightly coupling microfrontends by importing each other's internal components or state.

Instead, I would use a small, versioned event contract.

Example:

```javascript
// Shared event contract
const CUSTOMER_UPDATED = "customer:updated";

// Customer Profile
function publishCustomerUpdate(customer) {
  window.dispatchEvent(
    new CustomEvent(CUSTOMER_UPDATED, {
      detail: {
        customerId: customer.id,
        version: customer.version
      }
    })
  );
}
```

Account Dashboard:

```javascript
useEffect(() => {
  const handleCustomerUpdate = (event) => {
    const { customerId } = event.detail;

    queryClient.invalidateQueries({
      queryKey: ["customer", customerId]
    });
  };

  window.addEventListener(
    "customer:updated",
    handleCustomerUpdate
  );

  return () => {
    window.removeEventListener(
      "customer:updated",
      handleCustomerUpdate
    );
  };
}, [queryClient]);
```

I would publish an event after the backend confirms the update, not merely after an optimistic UI change.

For applications that run in separate browser contexts, I would consider `BroadcastChannel` or a backend event service.

For this architecture, I would keep the event contracts small and documented.

## **8. Routing strategy**

The application shell should own top-level navigation.

Example:

| Route          | Microfrontend     |
| -------------- | ----------------- |
| `/profile`     | Customer Profile  |
| `/accounts`    | Account Dashboard |
| `/payments`    | Payments          |
| `/investments` | Investments       |

The shell can use React Router to select the relevant remote application.

```javascript
<Routes>
  <Route
    path="/profile/*"
    element={<CustomerRemote />}
  />

  <Route
    path="/accounts/*"
    element={<DashboardRemote />}
  />

  <Route
    path="/payments/*"
    element={<PaymentsRemote />}
  />

  <Route
    path="/investments/*"
    element={<InvestmentsRemote />}
  />
</Routes>
```

Each microfrontend can own its internal routes beneath its assigned route prefix.

## **9. Independent CI/CD architecture**

Each team should own its deployment pipeline.

**Independent team pipelines**

**Customer Profile**

Build → Test → Contract check → Deploy

**Account Dashboard**

Build → Test → Contract check → Deploy

**Payments**

Build → Test → Contract check → Deploy

**Investments**

Build → Test → Contract check → Deploy

**Remote manifest / Release management**

Select compatible remote versions and support rollback

**Banking Shell**

Loads approved microfrontend versions

This allows Payments to deploy without requiring Investments to deploy at the same time.

## **10. Final architecture decisions**

| Challenge                | Recommended solution                                                         |
| ------------------------ | ---------------------------------------------------------------------------- |
| Different React versions | Shared singleton React for compatible remotes; isolate incompatible runtimes |
| Shared authentication    | Central authentication service owned by shell/platform                       |
| Duplicate customer APIs  | Shared API client and React Query cache                                      |
| Breaking deployments     | Versioned remotes, contract tests and rollback                               |
| CSS conflicts            | CSS Modules and design system                                                |
| Cross-app communication  | Versioned custom events                                                      |
| Remote failure           | Per-microfrontend Error Boundaries                                           |
| Navigation               | Shell-owned routing                                                          |
| Independent development  | Separate repositories and CI/CD pipelines                                    |

## **11. Interview-ready conclusion**

> I would implement a shell-based microfrontend architecture using Webpack Module Federation.
>
> The application shell would own authentication, routing, navigation and shared platform capabilities, while individual teams would independently develop and deploy Customer Profile, Account Dashboard, Payments and Investments.
>
> I would share compatible React and React DOM dependencies as singletons, use a shared React Query client to avoid duplicate API requests, and centralize API communication through a common API client.
>
> For deployment reliability, I would use versioned remote entries, contract testing, integration testing and rollback mechanisms.
>
> I would isolate CSS using CSS Modules and establish a shared design system. For communication, I would use versioned custom events instead of tightly coupling microfrontends.
>
> Finally, I would implement Error Boundaries so that a failure in one microfrontend does not bring down the entire banking application.
>
> This provides independent deployment, team autonomy, maintainability and controlled integration.

## **Important follow-up questions for a senior interview**

These are the deeper questions an interviewer may ask after your main answer:

1. What happens if two microfrontends require incompatible React versions?
2. How would you share authentication without exposing access or refresh tokens?
3. What happens if the remote entry file is unavailable during production?
4. How would you share a React Query cache between independently deployed applications?
5. How would you prevent a memory leak when microfrontends register global event listeners?
6. Would you choose Module Federation or iframe-based microfrontends for a highly sensitive banking application?
7. How would you implement a canary deployment and rollback for a remote application?

**My recommendation for interview preparation:** Pay particular attention to questions 1, 3 and 4. They test whether you understand the operational limitations of Module Federation, not just its configuration.

# **Senior React Interview: 7 Advanced Microfrontend Questions and Answers**

These are important senior-level follow-up questions because they test production architecture, security, deployment reliability and practical React knowledge.

## **1. What happens if two microfrontends require incompatible React versions?**

**Scenario:**

* Customer Profile uses React 18.
* Payments uses React 19.
* Both are loaded inside the same Banking Shell.

### **Problem**

If both applications share the same React runtime incorrectly, compatibility issues can occur.

For example:

* Invalid hook call errors.
* React and React DOM version mismatches.
* Runtime rendering problems.
* Shared dependency resolution conflicts.

### **Solution**

I would consider three approaches.

**Approach 1: Enforce a common React version (preferred)**

For microfrontends rendered within the same React tree, establish a common supported React and React DOM version.

```javascript
shared: {
  react: {
    singleton: true,
    requiredVersion: "^18.2.0",
    strictVersion: true
  },

  "react-dom": {
    singleton: true,
    requiredVersion: "^18.2.0",
    strictVersion: true
  }
}
```

This helps prevent incompatible dependency versions from being silently accepted.

**Approach 2: Isolate incompatible microfrontends**

If Payments absolutely requires React 19 while the shell uses React 18, I would consider:

* Web Components with Shadow DOM.
* An iframe.
* A separately mounted application with its own React runtime.

The application would communicate through an explicit interface instead of sharing React components or hooks.

**Approach 3: Upgrade progressively**

I would plan a controlled React upgrade:

1. Test the shared design system.
2. Upgrade the shell.
3. Upgrade compatible microfrontends.
4. Run integration and regression tests.
5. Deploy progressively.

Interview takeaway

`singleton: true` does not make incompatible React versions compatible. For microfrontends sharing one React tree, compatible React and React DOM versions are essential.

## **2. How would you share authentication without exposing access or refresh tokens?**

**Scenario:**

The user logs into the Banking Shell.

Payments and Investments need to know whether the user is authenticated and whether they have permission to perform operations.

### **Problem**

If I pass tokens directly to every microfrontend:

```javascript
<PaymentsApp accessToken={accessToken} />
```

There are risks:

* Tokens can be exposed through component props.
* Microfrontends may accidentally log tokens.
* Multiple applications may implement token refresh differently.
* Refresh-token handling becomes difficult to control.

### **Solution: Centralized authentication service**

I would keep authentication management inside the shell or a trusted authentication platform.

Architecture:

```plaintext
              Banking Shell
                   |
           Authentication Service
                   |
        -------------------------
        |           |           |
     Profile     Payments   Investments
```

The microfrontends receive only the authentication information they need.

Example:

```javascript
const authService = {
  getCurrentUser() {},

  isAuthenticated() {},

  hasPermission(permission) {},

  logout() {}
};
```

A microfrontend can use:

```javascript
function PaymentsApp() {
  const { user, hasPermission } = useAuth();

  if (!hasPermission("MAKE_PAYMENT")) {
    return <div>Access denied</div>;
  }

  return <PaymentDashboard user={user} />;
}
```

### **Token storage strategy**

| Credential     | Recommended handling                                            |
| -------------- | --------------------------------------------------------------- |
| Session cookie | Secure, HttpOnly, SameSite                                      |
| Refresh token  | Keep server-side or in an HttpOnly cookie                       |
| Access token   | Prefer a BFF-managed server session where possible              |
| User profile   | Shared application state                                        |
| Permissions    | Expose necessary permission information, but verify server-side |

For a banking application, I would strongly consider a Backend-for-Frontend (BFF).

The browser communicates with the BFF using a secure session cookie. The BFF manages OAuth tokens and communicates with downstream services.

```plaintext
Browser / Microfrontends
          |
    Secure HttpOnly
       Cookie
          |
          v
        BFF
          |
    OAuth / Token
      Management
          |
          v
    Banking APIs
```

The browser does not need direct access to refresh tokens.

I would also implement CSRF protection for cookie-authenticated state-changing requests.

**Interview takeaway:** Share authentication capabilities and session state, not raw credentials.

## **3. What happens if the remote entry file is unavailable during production?**

**Scenario:**

The Banking Shell loads Payments using:

```javascript
const Payments = React.lazy(
  () => import("payments/PaymentsApp")
);
```

But the remote entry file is unavailable because:

* CDN outage.
* Deployment issue.
* Network failure.
* Incorrect remote URL.
* Version mismatch.

### **Problem**

The dynamic import fails.

Without error handling, the Payments section may show a blank screen or an unhandled error.

### **Solution: Error Boundary + Retry + Fallback**

First, use a loading fallback:

```javascript
<Suspense fallback={<div>Loading Payments...</div>}>
  <Payments />
</Suspense>
```

Then add an Error Boundary:

```javascript
class RemoteErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div>
          Payments is temporarily unavailable.
          Please try again later.
        </div>
      );
    }

    return this.props.children;
  }
}
```

Usage:

```javascript
<RemoteErrorBoundary>
  <Suspense fallback={<div>Loading Payments...</div>}>
    <Payments />
  </Suspense>
</RemoteErrorBoundary>
```

### **Production improvements**

I would also implement:

1. Retry remote loading with bounded exponential backoff and jitter.
2. CDN availability and health monitoring.
3. Versioned remote URLs.
4. A last-known-good release as a fallback where safe.
5. A deployment health check before updating the production manifest.
6. Error monitoring with remote name and version.

Example:

```plaintext
Payments remote v2
       |
       v
Load remote entry
       |
   Success?
    /    \
  Yes     No
   |       |
 Render   Retry
           |
       Still failing?
           |
      Fallback UI
```

**Important:** An Error Boundary catches rendering and descendant lifecycle errors. It does not, by itself, handle every asynchronous remote-loading failure. The dynamic import failure must also be handled through the loading mechanism.

**Interview takeaway:** One unavailable remote should not make the entire banking application unavailable.

## **4. How would you share a React Query cache between independently deployed applications?**

**Scenario:**

Customer Profile and Account Dashboard both need:

```plaintext
GET /api/customers/101
```

I want to avoid making duplicate requests.

### **Solution: Shared QueryClient**

I would create the QueryClient in the Banking Shell and share the same runtime instance with compatible microfrontends.

```javascript
import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";

const queryClient = new QueryClient();

function BankingShell() {
  return (
    <QueryClientProvider client={queryClient}>
      <BankingRouter />
    </QueryClientProvider>
  );
}
```

The microfrontends must use the compatible React Query package and the same QueryClient instance.

For example, the shared configuration might include:

```javascript
shared: {
  react: {
    singleton: true
  },

  "react-dom": {
    singleton: true
  },

  "@tanstack/react-query": {
    singleton: true
  }
}
```

### **Shared customer hook**

```javascript
import { useQuery } from "@tanstack/react-query";

export function useCustomer(customerId) {
  return useQuery({
    queryKey: ["customer", customerId],

    queryFn: async () => {
      const response = await apiClient.get(
        `/customers/${customerId}`
      );

      return response.data;
    },

    staleTime: 60000
  });
}
```

Both microfrontends call the same hook:

```javascript
function CustomerProfile() {
  const { data } = useCustomer("101");

  return <div>{data?.name}</div>;
}
```

```javascript
function AccountDashboard() {
  const { data } = useCustomer("101");

  return <div>{data?.name}</div>;
}
```

React Query can share the cached response and deduplicate simultaneous in-flight requests.

### **Important production considerations**

* Use the same QueryClient instance.
* Use compatible React Query versions.
* Establish consistent query-key conventions.
* Configure cache invalidation centrally.
* Clear sensitive cached data on logout.
* Avoid exposing one customer's data to another customer.

**What if the microfrontends are completely independent applications?**

Then I would not assume they share memory.

Each application has its own JavaScript runtime and cache. I would consider:

* A BFF to reduce duplicate backend work.
* BroadcastChannel for cross-tab notifications.
* Server-side caching.
* Explicit cache synchronization events.

Interview takeaway

Sharing the React Query package is not the same as sharing the QueryClient instance. Both must be shared correctly for a common in-memory cache.

## **5. How would you prevent memory leaks when microfrontends register global event listeners?**

**Scenario:**

Payments registers an event listener:

```javascript
window.addEventListener(
  "customer:updated",
  handleCustomerUpdate
);
```

The user navigates away from Payments.

The event listener remains registered.

If the user repeatedly opens Payments, multiple listeners may accumulate.

### **Problem**

This can cause:

* Duplicate event processing.
* Unexpected state updates.
* Increased memory usage.
* Performance degradation.
* Updates after component unmounting.

### **Solution: Cleanup using useEffect**

```javascript
import { useEffect } from "react";

function PaymentsApp() {
  useEffect(() => {
    const handleCustomerUpdate = (event) => {
      console.log(event.detail);
    };

    window.addEventListener(
      "customer:updated",
      handleCustomerUpdate
    );

    return () => {
      window.removeEventListener(
        "customer:updated",
        handleCustomerUpdate
      );
    };
  }, []);

  return <div>Payments Application</div>;
}
```

React executes the cleanup when the component unmounts.

### **Additional production practices**

| Resource               | Cleanup                          |
| ---------------------- | -------------------------------- |
| Window event listeners | `removeEventListener`            |
| WebSocket connections  | `close()`                        |
| Timers                 | `clearTimeout` / `clearInterval` |
| API requests           | `AbortController.abort()`        |
| RxJS subscriptions     | `unsubscribe()`                  |
| Observers              | `disconnect()`                   |

For example, an AbortController can also simplify event-listener cleanup:

```javascript
useEffect(() => {
  const controller = new AbortController();

  window.addEventListener(
    "customer:updated",
    handleCustomerUpdate,
    { signal: controller.signal }
  );

  return () => {
    controller.abort();
  };
}, []);
```

For multiple microfrontends, I would consider a shared event-bus abstraction with explicit subscribe/unsubscribe methods.

**Interview takeaway:** Every microfrontend must have a clear lifecycle and release resources when it unmounts.

## **6. Would you choose Module Federation or iframe-based microfrontends for a highly sensitive banking application?**

This is an architectural decision. Neither option is universally better.

### **Comparison**

[How we broke up the monolith into micro frontends on the client side | by System Design with Sage | Medium](https://images.openai.com/static-rsc-4/as4unaR-lDzdSgZge7DRff-Rk8LNKr2vVsNOSJa0vKhZWW0y8tbcTyc2BodNmVLiJDKaUgxLl4Czg12B6zlmAkekvrew6kwlhelIICfHChpkZeEA57aeTiZ9KaPgTnd99_K2SzKYYntW9AWTKYABJs-GzCmCoVJMsqy87hCdcwI?purpose=inline)

**Module Federation**

Shared browser runtime

[Building a New-Gen Chat Widget: CSS and JavaScript Isolation with Cross-Origin Iframes - DEV Community](https://images.openai.com/static-rsc-4/T94gb19LlI-xzXvvwC4GgZBO_f3bKVSUO4BK8TAXOIQlFTBMbyK7mOPdNgSdSYgcQLMcFU3sYVTZKT1zNzMOXR0ClXSIX3-XElf9OsYPjA6kcqswKm5etHLI8XdzKHRuox8-jVRRTF36P7mkcI63I8CtjVIwSs29HIAknw_MzvU?purpose=inline)

**Iframe**

Separate browser context

| Feature                | Module Federation          | Iframe                    |
| ---------------------- | -------------------------- | ------------------------- |
| React sharing          | Possible                   | No                        |
| CSS isolation          | Needs strategy             | Stronger                  |
| Runtime isolation      | Limited                    | Stronger                  |
| Performance            | Usually better integration | Additional overhead       |
| Communication          | Direct/shared contracts    | `postMessage`             |
| Independent deployment | Yes                        | Yes                       |
| Security boundary      | Same origin/runtime risks  | Stronger origin isolation |
| User experience        | More seamless              | Requires integration work |

### **My recommendation**

For Customer Profile and Account Dashboard, I would generally choose Module Federation because they need close integration with the shell.

For a highly sensitive payment authorization or third-party financial application, I would seriously consider iframe isolation.

For example:

```plaintext
Banking Shell
     |
     | iframe
     v
Payment Authorization
     |
     v
Separate origin
```

The iframe should be hosted on a separate trusted origin and configured with an appropriate restrictive `sandbox` policy.

Communication should use validated `postMessage` contracts:

```javascript
iframe.contentWindow.postMessage(
  {
    type: "PAYMENT_COMPLETED",
    paymentId: "PAY123"
  },
  "https://payments.bank.com"
);
```

The receiver should validate:

* `event.origin`
* `event.source`
* Message structure
* Allowed message types

Never trust a payment-completed message as proof that a payment succeeded. The backend must verify the transaction independently.

**Interview takeaway:** Use Module Federation for close application integration; consider iframes when stronger isolation is a requirement. Neither replaces backend authorization and security controls.

## **7. How would you implement canary deployment and rollback for a remote application?**

**Scenario:**

Payments team releases version 2.0.

Instead of releasing it to all customers, we want to test it with 10% of users.

### **Solution: Canary deployment**

I would maintain multiple versioned remote builds.

```plaintext
Payments v1.0  → Stable
Payments v2.0  → Canary
```

The shell uses a remote manifest to determine which version to load.

Example:

```json
{
  "payments": {
    "stable": "https://cdn.bank.com/payments/v1/remoteEntry.js",
    "canary": "https://cdn.bank.com/payments/v2/remoteEntry.js",
    "canaryPercentage": 10
  }
}
```

The shell or deployment platform assigns a user to a release cohort.

For example:

```javascript
function selectPaymentsVersion(
  userId,
  canaryPercentage
) {
  const hash = stableHash(userId) % 100;

  return hash < canaryPercentage
    ? "canary"
    : "stable";
}
```

`stableHash` represents a deterministic hashing function that must be implemented and tested.

Using a stable user assignment ensures that the same customer does not randomly switch versions on every page load.

### **Deployment stages**

1. **Deploy version 2.0**

   Publish the new remote to a versioned CDN path without changing the stable release.
2. **Internal testing**

   Route employees and QA users to version 2.0.
3. **10% canary**

   Route a controlled group of customers to version 2.0.
4. **Monitor production metrics**

   Monitor JavaScript errors, remote load failures, API failures, latency and business-critical payment metrics.
5. **Gradual rollout**

   Increase to 25%, 50%, and finally 100% if release health remains acceptable.
6. **Rollback if necessary**

   Change the manifest back to version 1.0.

### **Example rollback**

Before:

```json
{
  "payments": {
    "url": "https://cdn.bank.com/payments/v2/remoteEntry.js"
  }
}
```

After rollback:

```json
{
  "payments": {
    "url": "https://cdn.bank.com/payments/v1/remoteEntry.js"
  }
}
```

The shell loads the previously approved version for new sessions or page loads.

### **Important production considerations**

* Keep previous remote versions available.
* Use immutable, versioned CDN assets.
* Use cache-controlled manifests so rollback propagates promptly.
* Monitor canary and stable cohorts separately.
* Define automatic rollback thresholds.
* Ensure API contracts remain backward-compatible.
* Do not roll back database changes blindly; use backward-compatible schema migrations.
* Treat in-progress payments carefully: a frontend rollback must never repeat or reverse a financial operation.

**Interview takeaway:** Canary deployment reduces release risk by exposing a new remote to a controlled user group before full rollout.

# **Quick revision sheet**

| Question                    | Best answer                                                      |
| --------------------------- | ---------------------------------------------------------------- |
| Incompatible React versions | Common version or runtime isolation                              |
| Secure authentication       | Central auth + BFF + HttpOnly session                            |
| Remote entry unavailable    | Retry + Error Boundary + fallback                                |
| Shared React Query cache    | Same QueryClient instance and compatible package                 |
| Memory leaks                | Cleanup listeners, sockets, timers and subscriptions             |
| Banking security isolation  | Module Federation for integration, iframe for stronger isolation |
| Canary deployment           | Versioned remotes + gradual rollout + manifest rollback          |

## **Test yourself: Senior architect follow-up**

**Senior React knowledge check**

0/4 answered

**1. Two microfrontends use the same React Query package but create separate QueryClient instances. Will they share cached data?**

Yes, because the package is shared

No, because the cache belongs to each QueryClient instance

Yes, if query keys are identical

Only when React.memo is used

**2. A remote entry fails to load. Which mechanism alone is insufficient to handle every remote loading failure?**

Error Boundary

Dynamic import error handling

Retry mechanism

Fallback UI

**3. Which credential should generally never be exposed to individual microfrontends?**

Customer display name

Permission list

Refresh token

Customer ID

**4. What is the main benefit of a stable canary assignment?**

Every refresh selects a random version

The same user consistently receives the assigned release

It removes the need for monitoring

It prevents API errors

Submit answers
