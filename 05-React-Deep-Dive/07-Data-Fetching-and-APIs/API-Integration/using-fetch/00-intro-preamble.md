# ApiIntegration.jsx

Here is a complete, production-ready React component demonstrating how to perform **asynchronous API integration** using **`useState`** and `useEffect`.

This example fetches data from a public API (`JSONPlaceholder`), handles loading states, catches network errors, and displays the data cleanly with Tailwind CSS.

### `ApiIntegration.jsx`

```js
import React, { useState, useEffect } from "react";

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

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );

        // Check if HTTP response is successful (status 200-299)
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        console.error("Failed to fetch users:", err);
        setError(err.message || "Something went wrong while fetching data.");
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
        <span className="ml-3 text-sm text-gray-500 font-medium">
          Loading data...
        </span>
      </div>
    );
  }

  // Render: Error State
  if (error) {
    return (
      <div className="max-w-md mx-auto mt-10 p-4 bg-red-50 border border-red-200 rounded-xl text-center">
        <p className="text-sm font-semibold text-red-600 mb-1">
          Failed to load data
        </p>
        <p className="text-xs text-red-500">{error}</p>
      </div>
    );
  }

  // Render: Success Data State
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100 font-sans">
      <h1 className="text-xl font-bold text-gray-800 mb-4 text-center">
        User Directory (API)
      </h1>

      <ul className="space-y-3 max-h-80 overflow-y-auto pr-1">
        {users.map((user) => (
          <li
            key={user.id}
            className="p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors flex flex-col"
          >
            <span className="text-sm font-semibold text-gray-800">
              {user.name}
            </span>
            <span className="text-xs text-gray-500">{user.email}</span>
            <span className="text-xs text-blue-600 mt-1">
              {user.company.name}
            </span>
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

- **Answer:** The native `fetch` API **only rejects its promise on network failures** (e.g., DNS failure, no internet, CORS block) or when the request is aborted. For HTTP error statuses like `404 Not Found` or `500 Internal Server Error`, `fetch` still **resolves** normally with `response.ok === false`.
- **Why it matters:** Without that check, your code would proceed to `await response.json()`, potentially throwing a confusing JSON parse error on an HTML error page or silently setting error data as `users`.

### Q2. Why does `fetch` require two `await` calls (`await fetch(...)` and `await response.json()`)?

- **Answer:** The first `await` resolves as soon as the **HTTP headers** arrive from the server. The second `await` (`response.json()`) reads and parses the **response body stream** into a JavaScript object, which happens asynchronously because large payloads arrive in chunks.

### Q3. Why is `useEffect` paired with an empty dependency array `[]` here, and what would happen if you removed it?

- **Answer:** `[]` tells React to run the effect only after the initial mount (note: twice in development under React 18+ Strict Mode). If you removed `[]`, the effect would run after **every render**: `fetchUsers()` calls `setUsers(data)` → triggers a re-render → runs `useEffect` again → creates an **infinite loop** of API calls.

---

## 2. Intermediate / Code-Specific Gotchas

### Q4. What happens if the server returns `204 No Content` or an HTML error page, and you call `await response.json()`?

- **Answer:** `response.json()` throws a `SyntaxError` (e.g., `Unexpected end of JSON input` or `Unexpected token < in JSON`).
- **Fix:** Check `response.status !== 204` and inspect `response.headers.get('content-type')?.includes('application/json')` before calling `response.json()`.

### Q5. In `ApiIntegration.jsx`, there is no request timeout. What happens if the server hangs indefinitely?

- **Answer:** Unlike Axios (where you set `timeout: 10000`), native `fetch` has **no built-in `timeout` option** by default. The loading spinner will spin indefinitely until the browser or OS kills the socket.
- **Fix:** Use `AbortSignal.timeout(10000)` (in modern browsers) or a manual `setTimeout` wired to an `AbortController`.

### Q6. What happens if the user navigates away before `fetch` completes (or in React Strict Mode double-mount)?

- **Answer:** Just like in the Axios `useEffect` version, the request keeps running and calls `setUsers`/`setError`/`setLoading` after unmount, risking race conditions and stale UI updates.
- **Fix:** Wire an `AbortController` cleanup into `useEffect`:

```js
useEffect(() => {
  const controller = new AbortController();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        {
          signal: controller.signal,
        },
      );
      if (!response.ok)
        throw new Error(`HTTP error! Status: ${response.status}`);
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      if (err.name === "AbortError") return;
      setError(err.message || "Something went wrong while fetching data.");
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

- **Cookies:** `fetch` does **not** send cookies on cross-origin requests unless you explicitly pass `credentials: 'include'`.
- **Interceptors:** `fetch` has no built-in request/response interceptors. To replicate your Axios `api.js` pattern (auth header injection, `401` token refresh queue, global logging), you have to write a custom wrapper function around `fetch`.
- **Request Bodies:** When sending `POST`/`PUT` data, `fetch` requires you to manually call `JSON.stringify(body)` and set `'Content-Type': 'application/json'`; Axios handles this automatically.

### Q8. Scenario: You need to protect `ApiIntegration.jsx` against a flaky API that returns `503 Service Unavailable`. How would you add retry logic with exponential backoff?

- **Answer:** Create a small helper around `fetch` that loops up to `retries` times, only retrying on network errors or `5xx` status codes (not `4xx` client errors like `400` or `401`), waiting `delay * 2 ** attempt` ms between tries while still respecting `signal` cancellation.

### Q9. Scenario: A user types into a search bar that triggers `fetch('/users?q=' + query)`. Typing "alex" fires 4 requests, and the response for `"al"` arrives _after_ `"alex"`. How do you prevent stale data?

- **Answer:** Pass a fresh `AbortController.signal` inside the `useEffect` that depends on `[query]`, and abort the previous controller in the cleanup function (paired with debouncing the input by ~300ms so you fire fewer requests in the first place).

---

## 4. Security-Related Questions

### Q10. Notice `ApiIntegration.jsx` calls `fetch('[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)')` directly with no `credentials` or auth headers. What security issues arise when you later adapt this for a private authenticated API?

- **No `HttpOnly` cookie forwarding by default:** If your backend sets `HttpOnly` cookies on another origin/subdomain, you must add `credentials: 'include'`—and ensure the backend configures strict CORS (`Access-Control-Allow-Origin` set to your exact origin, **not** `*`, plus `Access-Control-Allow-Credentials: true`).
- **CSRF risk:** Once `credentials: 'include'` is enabled, browsers attach cookies automatically, so combine it with `SameSite=Lax/Strict` cookies and a CSRF token header on state-changing requests (`POST`, `PUT`, `DELETE`).

### Q11. In `user.company.name`, what happens if the API returns a malformed or missing `company` object?

- **Answer:** It throws a runtime `TypeError: Cannot read properties of undefined (reading 'name')` and crashes the entire React component tree (unless wrapped in an **Error Boundary**). Always validate API payloads (e.g., with Zod/TypeScript guards) or use optional chaining (`user.company?.name`).

### Q12. Is displaying `{error}` in JSX safe from XSS?

- **Answer:** React escapes strings inside `{error}` by default, so raw `<script>` tags won't execute. The real risk is **information leakage** if you ever swap `HTTP error! Status: ${response.status}` for raw server error text containing stack traces or internal details.

---

---

This `fetch + useState + useEffect` implementation is a good foundation for Senior React Developer interview preparation.

I would organize the interview questions around the actual code, moving from basic JavaScript and React behavior to production-level API architecture.

One important correction before proceeding: **Q3's statement that **`useEffect([])`** runs only once is a simplification.** In production, it runs after the initial mount. In React Strict Mode development, React can perform an additional setup-and-cleanup cycle to detect unsafe effects. It is not an absolute guarantee of one network request.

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
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        setState((prev) => ({
          ...prev,
          loading: true,
          error: null,
        }));

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal },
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
          error: null,
        });
      } catch (error) {
        if (error.name === "AbortError") return;

        setState((prev) => ({
          ...prev,
          loading: false,
          error: error.message,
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

1.  The user changes a search query rapidly. How do you prevent stale responses?
2.  Three components request the same customer data simultaneously. How do you make only one API request?
3.  A component unmounts while the request is running. Should the request always be cancelled?
4.  The API takes 30 seconds to respond. How do you implement timeout handling?
5.  The API returns 503 intermittently. How do you implement retry with exponential backoff?
6.  The API returns partial data. How do you render available data without crashing?
7.  The user clicks Refresh multiple times. How do you prevent overlapping requests?
8.  How do you implement pagination without losing previously loaded records?
9.  How do you prevent an older response from overwriting newer data?
10. How would you implement API caching across multiple components?

### **Level 3 – Senior architecture and security**

1.  How would you build a centralized Fetch client with request and response interceptors?
2.  How would you handle simultaneous 401 responses using a single token-refresh request?
3.  How would you implement request deduplication?
4.  How would you handle API cancellation when multiple components share one request?
5.  How would you implement optimistic updates with rollback?
6.  How would you handle browser refresh while a mutation is pending?
7.  How would you prevent duplicate POST requests?
8.  How would you implement CSRF protection with cookie-based authentication?
9.  How would you prevent sensitive information from leaking through error logs?
10. How would you migrate this implementation to TanStack Query or Redux Toolkit Query?

## **Let's start with a real-world senior-level scenario**

Interview question 1

**Scenario: Multiple components request the same API simultaneously.**

Your React application has three components:

- `Header` requests customer details.
- `Profile` requests customer details.
- `AccountSummary` requests customer details.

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
