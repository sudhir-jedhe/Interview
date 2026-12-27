***using Axios.md***

Here is a complete, production-ready example of how to perform asynchronous API integration using **`useState`**, **`useEffect`**, and a centralized **Axios instance with Interceptors** for handling requests, responses, authorization tokens, and global error handling.

### 1. Axios Instance & Interceptors Setup (`axiosInstance.js`)

This file configures a custom Axios instance.

* **Request Interceptor:** Automatically attaches an auth token (e.g., Bearer token from `localStorage`) to outgoing headers.
* **Response Interceptor:** Globally intercepts errors (such as `401 Unauthorized` or network failures) so you don't have to handle them repeatedly in every component.

```javascript
import axios from 'axios';

// Create a customized Axios instance
export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// 1. Request Interceptor: Attach Auth Token dynamically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('app_auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 2. Response Interceptor: Handle Global Errors & Responses
api.interceptors.response.use(
  (response) => {
    // Return data directly or keep full response object
    return response;
  },
  (error) => {
    // Global error handling (e.g., auto logout on 401 Unauthorized)
    if (error.response && error.response.status === 401) {
      console.warn('Unauthorized access - clearing token or redirecting to login.');
      localStorage.removeItem('app_auth_token');
      // window.location.href = '/login'; // Optional redirect
    }
    return Promise.reject(error);
  }
);

```

---

### 2. Component Integration (`UserDirectory.jsx`)

This component uses `useState` and `useEffect` to call your configured Axios instance asynchronously, managing loading, error states, and rendering.

```javascript
import React, { useState, useEffect } from 'react';
import { api } from './axiosInstance';

export default function UserDirectory() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        // Call the endpoint using our custom Axios instance
        const response = await api.get('/users');

        setUsers(response.data);
      } catch (err) {
        console.error('API call failed:', err);
        // Extract error message provided by Axios or fallback
        const errorMessage =
          err.response?.data?.message || err.message || 'Failed to fetch data.';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Render: Loading State
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-sm text-gray-500 font-medium">Loading via Axios interceptor...</span>
      </div>
    );
  }

  // Render: Error State
  if (error) {
    return (
      <div className="max-w-md mx-auto mt-10 p-4 bg-red-50 border border-red-200 rounded-xl text-center">
        <p className="text-sm font-semibold text-red-600 mb-1">Request Error</p>
        <p className="text-xs text-red-500">{error}</p>
      </div>
    );
  }

  // Render: Success Data State
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100 font-sans">
      <h1 className="text-xl font-bold text-gray-800 mb-4 text-center">User Directory (Axios)</h1>
      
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

Here is a curated set of interview questions based on your **`useState` + `useEffect` + Axios (`axiosInstance.js` & `UserDirectory.jsx`)** implementation, progressing from **fundamentals** to **advanced React/Axios scenarios** and **security**.

---

## 1. Basic / Fundamentals

### Q1. Why create a custom Axios instance (`axios.create(...)`) instead of using the global `axios` default?

* **Answer:** A custom instance isolates configuration (`baseURL`, `timeout`, default headers, and interceptors) for a specific backend API.
* **Why it matters:** If your app talks to multiple services (e.g., your own REST API + a public third-party API like Stripe or Maps), global `axios` interceptors would apply to *all* of them—accidentally sending your auth headers or wrong `baseURL` to external domains.

### Q2. In `axiosInstance.js`, what is the difference between a Request Interceptor and a Response Interceptor?

* **Request Interceptor:** Runs *before* the HTTP request leaves the browser. Commonly used to attach `Authorization` headers, correlation/trace IDs, or transform outgoing payloads.
* **Response Interceptor:** Runs *after* the HTTP response (or error) arrives, *before* it reaches your component's `try/catch` or `.then()/.catch()`. Commonly used for global error handling (`401`, `403`, `5xx`), unwrapping `response.data`, or silent token refresh.

### Q3. Why is the `async` function defined *inside* `useEffect` instead of writing `useEffect(async () => { ... }, [])`?

* **Answer:** An `async` function always returns a `Promise`. However, `useEffect` expects its callback to return either `undefined` or a synchronous **cleanup function** (to run on unmount or before the next effect). Returning a Promise breaks React's cleanup contract and triggers a React warning/TypeScript error.

---

## 2. Intermediate / React & Axios Gotchas

### Q4. In `UserDirectory.jsx`, what happens if the user navigates away before `api.get('/users')` resolves?

* **Answer:** The HTTP request continues in the background, and when it settles, `setUsers`, `setError`, or `setLoading` is called for an unmounted component (a wasted network request and potential race condition if the user navigates back quickly).
* **How to fix it:** Pass an `AbortController` signal to Axios and abort it in the `useEffect` cleanup function:

```javascript
useEffect(() => {
  const controller = new AbortController();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/users', { signal: controller.signal });
      setUsers(response.data);
    } catch (err) {
      if (axios.isCancel(err)) return; // Ignore intentional abort
      setError(err.response?.data?.message || err.message || 'Failed to fetch data.');
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  };

  fetchUsers();
  return () => controller.abort();
}, []);

```

### Q5. In React 18 Strict Mode (development), `useEffect` runs twice on mount. What happens in your `UserDirectory` component?

* **Answer:** `api.get('/users')` fires twice. Without an `AbortController` cleanup (or a boolean `ignore` flag), the first request could resolve *after* the second one and overwrite newer state with stale data.

### Q6. Look at your `finally` block: `setLoading(false)`. What happens if you add `AbortController` without checking `controller.signal.aborted`?

* **Answer:** When the first request is aborted, execution enters `catch` (where you ignore the cancel error), and then still runs `finally { setLoading(false) }`. If a *second* request is already in flight, `setLoading(false)` prematurely turns off the loading spinner while data is still fetching.

### Q7. In your Response Interceptor, you kept `return response;` and `return Promise.reject(error);`. Why is preserving the full `error` object better than rejecting with just a string?

* **Answer:** Rejecting with the full `error` preserves `error.response.status` (e.g., `404` vs `500`), headers, and Axios metadata (`error.code === 'ERR_CANCELED'`, `ECONNABORTED` for timeouts). Your component or interceptor can then make smart decisions—like ignoring cancellations or retrying `503` errors.

---

## 3. Advanced / Real-World Scenarios

### Q8. Scenario: Your access token expires (`401`), and 4 components mount at the same time and all get `401`. How do you handle silent token refresh without firing 4 refresh requests?

* **Answer:** In `axiosInstance.js`, implement a refresh lock and a pending queue:

1. Keep `let isRefreshing = false;` and `let failedQueue = [];` at module scope.
2. Mark the retried request with `originalRequest._retry = true` so a second `401` doesn't cause an infinite loop.
3. On the first `401`, set `isRefreshing = true` and call `/auth/refresh`.
4. While refreshing, queue the other 3 failed requests by returning a new Promise whose `resolve`/`reject` callbacks are pushed into `failedQueue`.
5. When the new token arrives, update storage/headers, replay all queued requests, and reset `isRefreshing = false`.

### Q9. Scenario: What happens if a `GET /users` request times out after 10 seconds (`timeout: 10000`)? What does `error.response` equal?

* **Answer:** When a timeout (or offline network failure) occurs, the server never sent a response, so `error.response` is **`undefined`**.
* Notice your interceptor checks `if (error.response && error.response.status === 401)`—that safely avoids a `TypeError`.
* In `UserDirectory.jsx`, `err.response?.data?.message` is `undefined`, so it falls back to `err.message` (e.g., `"timeout of 10000ms exceeded"`).

### Q10. Why might a team replace this `useState` + `useEffect` + Axios pattern with TanStack Query (React Query) or RTK Query in production?

* **Answer:** Manual `useState`/`useEffect` doesn't give you:
* Request deduplication (if two components mount and both call `/users`, two requests fire).
* Caching and stale-while-revalidate background updates.
* Automatic retries with exponential backoff.
* Built-in pagination, polling, and window-focus refetching.

---

## 4. Security-Related Questions

### Q11. Storing `app_auth_token` in `localStorage` exposes your app to which major vulnerability?

* **Answer:** **XSS (Cross-Site Scripting)**. Any malicious script running on your origin can read `localStorage.getItem('app_auth_token')` and steal the token.
* **Better approach:** Store session/refresh tokens in **`HttpOnly`, `Secure`, `SameSite=Lax/Strict` cookies** set by the backend. JavaScript cannot read `HttpOnly` cookies, and Axios can send them automatically with `withCredentials: true`.

### Q12. If you switch to `HttpOnly` cookies with `withCredentials: true`, what *new* vulnerability must you defend against?

* **Answer:** **CSRF (Cross-Site Request Forgery)**, since browsers automatically attach cookies to cross-origin requests.
* **Mitigation:** Configure `SameSite=Lax` or `Strict` cookies on the backend and use a **CSRF token** (e.g., double-submit cookie pattern sent in a custom header by your Axios request interceptor).

### Q13. Your request interceptor attaches `Authorization: Bearer ${token}` unconditionally. How can this accidentally leak your user's token?

* **Answer:** If any code calls `api.get('[https://external-api.com/data](https://external-api.com/data)')`, Axios overrides `baseURL` with the external domain—but your interceptor **still runs and sends your user's Bearer token** to that third-party server.
* **Fix:** Validate that the request URL is relative (or matches your trusted `baseURL` origin) before attaching the `Authorization` header.

### Q14. In `UserDirectory.jsx`, you display `{error}` directly in the UI. Is this an XSS risk? What *is* the real risk?

* **Answer:** React escapes text inside `{error}` by default, so raw HTML/JS won't execute (low direct XSS risk). However, rendering raw `err.response?.data?.message` creates an **Information Disclosure** risk if the backend accidentally returns stack traces, database errors, or internal paths on `5xx` errors. Best practice is to show a generic user-friendly message for unexpected `5xx` responses and log details only to your monitoring tool (e.g., Sentry).

---
