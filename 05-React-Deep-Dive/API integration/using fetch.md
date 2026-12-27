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
