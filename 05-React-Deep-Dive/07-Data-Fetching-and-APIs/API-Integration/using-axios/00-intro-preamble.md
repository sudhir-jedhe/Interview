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

This is a good Senior React Developer interview preparation set covering Axios integration, React hooks, request lifecycle, interceptors, concurrency and security.

I would keep the structure, but there are a few technical points worth correcting before using it in an interview.

## **Important corrections and improvements**

### **1. Q4 – Component unmount and Axios cancellation**

The statement that calling state setters after unmount necessarily causes a React warning is outdated. The main concerns are wasted network activity, stale responses and unnecessary work.

Also, use `axios.isCancel(err)` or check `err.code === 'ERR_CANCELED'` depending on the Axios version.

### **2. Q5 – React 18 Strict Mode**

Strict Mode performs an additional effect setup-and-cleanup cycle in development.

It does not mean every production mount makes two API calls.

Use cleanup with `AbortController`, or use a query library that supports request deduplication. Remember that aborting a browser request does not guarantee the server stopped processing it.

### **3. Q8 – Token refresh concurrency**

The refresh lock and queue approach is valid, but a production implementation should also handle:

* Refresh endpoint returning 401.
* Refresh token expiration.
* Rejecting all queued requests if refresh fails.
* Retrying each original request only once.
* Preventing the refresh request itself from entering the refresh interceptor loop.
* Multiple browser tabs refreshing simultaneously.

For multiple tabs, consider backend-managed refresh-token rotation and cross-tab coordination.

### **4. Q11 and Q12 – Token storage**

HttpOnly cookies reduce JavaScript-based token theft, but they do not eliminate XSS.

Likewise, `SameSite` cookies and CSRF tokens must be configured according to the application's origin and cross-site requirements. `withCredentials: true` also requires correct CORS configuration.

### **5. Q13 – Authorization token leakage**

This is an especially important senior-level security question.

A safer interceptor should attach the token only to the trusted API origin.

```javascript
api.interceptors.request.use((config) => {
  const targetUrl = new URL(
    config.url,
    config.baseURL
  );

  const trustedOrigin = new URL(api.defaults.baseURL).origin;

  if (targetUrl.origin === trustedOrigin) {
    const token = localStorage.getItem("app_auth_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});
```

In production, also ensure that untrusted callers cannot modify the Axios instance's `baseURL` or configuration.

## **Additional senior-level interview scenarios**

These are useful extensions of your Axios implementation.

| #   | Scenario                                                                                                           | Main concept tested                  |
| --- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| 15  | Two components request the same API simultaneously. How do you avoid duplicate requests?                           | Request deduplication                |
| 16  | User searches rapidly: `R`, `Re`, `Rea`, `React`. Old API responses arrive last. How do you prevent stale results? | Race conditions                      |
| 17  | Five API calls fail with 503 simultaneously. How do you prevent retry storms?                                      | Retry and backoff                    |
| 18  | An API request succeeds on the server, but the browser times out. Should you retry?                                | Idempotency                          |
| 19  | A user logs out while five requests are running. How do you prevent old responses updating the new session?        | Request lifecycle and authentication |
| 20  | Two Axios instances use different base URLs and authentication mechanisms. How do you isolate them?                | API architecture                     |
| 21  | A component makes three API calls, and the second fails. How do you manage partial success?                        | Promise.allSettled                   |
| 22  | An interceptor is registered whenever a component mounts. Why can this cause duplicate interceptors?               | Interceptor lifecycle                |
| 23  | How do you implement request cancellation when multiple components share the same API call?                        | Shared request management            |
| 24  | How would you implement API rate limiting and concurrency control on the frontend?                                 | Request scheduler                    |

## **Let's practice one scenario at a time**

Senior-level · Scenario 15

**Duplicate API requests from multiple components**

Your React application has three components:

* Header
* UserProfile
* AccountSummary

All three components call:

```javascript
api.get("/users/101");
```

They mount almost simultaneously.

Currently, the browser sends three identical HTTP requests.

**How would you design a centralized Axios-based solution to ensure only one API request is made and all three components receive the same response?**

Consider:

* In-flight request deduplication.
* Promise caching.
* Error cleanup.
* Component unmounting.
* Cache expiration and stale data.

Try answering this as you would in a senior developer interview. I'll evaluate your answer out of 10 and provide an improved implementation.

## **Senior-level answer: Axios request deduplication**

I would implement a **centralized API request manager using Promise caching and an in-flight request registry**.

The objective is to ensure that when Header, UserProfile and AccountSummary request the same user data simultaneously, only one HTTP request is sent. All three components receive the same response.

### **1. Create a centralized request manager**

Maintain a `Map` where:

* Key = API URL + HTTP method + relevant parameters.
* Value = In-flight Promise.
* If the same request is already running, return the existing Promise.
* Otherwise, create a new Axios request and store its Promise.

**apiRequestManager.js**

```javascript

import { api } from "./axiosInstance";

const requestCache = new Map();

export function getUser(userId) {
  const cacheKey = `GET:/users/${userId}`;

  // Reuse an existing in-flight request
  if (requestCache.has(cacheKey)) {
    return requestCache.get(cacheKey);
  }

  const requestPromise = api
    .get(`/users/${userId}`)
    .then((response) => response.data)
    .finally(() => {
      // Remove the in-flight Promise after completion
      requestCache.delete(cacheKey);
    });

  requestCache.set(cacheKey, requestPromise);

  return requestPromise;
}

```

### **2. Use the centralized function in all components**

**Header.jsx**

```javascript

import { useEffect, useState } from "react";
import { getUser } from "./apiRequestManager";

function Header() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser(101).then(setUser).catch(console.error);
  }, []);

  return <div>{user?.name}</div>;
}

export default Header;

```

**UserProfile.jsx**

```javascript

import { useEffect, useState } from "react";
import { getUser } from "./apiRequestManager";

function UserProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser(101).then(setUser).catch(console.error);
  }, []);

  return <div>{user?.email}</div>;
}

export default UserProfile;

```

**AccountSummary.jsx** follows the same pattern.

Result

**Header**

GET /users/101

**UserProfile**

GET /users/101

**AccountSummary**

GET /users/101

**One shared Promise**

**One Axios HTTP request**

GET /users/101

**Same response delivered to all three components**

## **3. Important production improvements**

The above implementation handles basic in-flight deduplication, but a production application needs additional safeguards.

### **A. Error cleanup**

The `finally()` block removes the Promise whether the request succeeds or fails.

This is important because otherwise a rejected Promise could remain cached, preventing future requests from retrying.

### **B. Component unmounting**

Each component should prevent state updates after its effect has been cleaned up.

```javascript
useEffect(() => {
  let active = true;

  getUser(101)
    .then((data) => {
      if (active) setUser(data);
    })
    .catch((error) => {
      if (active) console.error(error);
    });

  return () => {
    active = false;
  };
}, []);
```

Notice that this only prevents state updates. It does not cancel the shared request.

**Important:** Do not abort the shared Axios request just because one component unmounts. Other components may still need it.

### **C. Add response caching with expiration**

Promise caching handles only requests that are currently running.

If a fourth component mounts after the original request completes, it will make another HTTP request.

To prevent that, maintain a separate response cache with a TTL (time to live).

```javascript
const responseCache = new Map();

const CACHE_TTL = 30 * 1000; // 30 seconds

export async function getUser(userId) {
  const key = `user:${userId}`;

  const cached = responseCache.get(key);

  if (cached && Date.now() < cached.expiry) {
    return cached.data;
  }

  const response = await getDeduplicatedUser(userId);

  responseCache.set(key, {
    data: response,
    expiry: Date.now() + CACHE_TTL
  });

  return response;
}
```

Here, `getDeduplicatedUser()` represents the in-flight Promise manager from the earlier implementation.

### **D. Handle stale data**

For enterprise applications, I would distinguish:

* Fresh data: Return cached data.
* Stale data: Return cached data immediately and trigger a background refresh.
* Missing data: Make a new API request.

For banking applications, account balances and transaction statuses require more careful freshness rules. I would not rely on a generic 30-second cache for financial information without defining the consistency requirements.

## **4. Recommended architecture**

**React components**

Header · UserProfile · AccountSummary

**Centralized API service**

**In-flight cache**

Promise deduplication

**Response cache**

TTL and stale data

**Axios instance**

Interceptors · Authorization · Error handling

**Backend API**

## **5. Senior-level considerations**

| Problem                               | Solution                                                   |
| ------------------------------------- | ---------------------------------------------------------- |
| Same API requested simultaneously     | In-flight Promise registry                                 |
| API request fails                     | Remove rejected Promise                                    |
| Component unmounts                    | Prevent its state update                                   |
| Other components still need request   | Keep shared request running                                |
| New component mounts after completion | Response cache                                             |
| Cached response becomes old           | TTL / stale-while-revalidate                               |
| User logs out                         | Clear user-specific cache                                  |
| Different users request same URL      | Include identity/tenant context in cache key               |
| POST requests                         | Avoid generic deduplication; use business idempotency keys |

**One important limitation:** The simple implementation above is suitable for GET requests. For a production application with complex caching, retries, invalidation, focus refetching and shared subscriptions, I would strongly consider TanStack Query or RTK Query rather than maintaining all these features manually.

## **Interview-ready conclusion**

"I would create a centralized Axios service with an in-flight Promise registry keyed by request identity. If multiple components request the same resource simultaneously, they receive the same Promise, so only one HTTP request is made. I would remove the Promise from the registry in finally to handle both success and failure. I would maintain a separate TTL-based response cache for subsequent requests. For component unmounting, I would prevent local state updates but would not abort a request still required by other subscribers. For a larger application, I would use TanStack Query or RTK Query for mature caching and request lifecycle management."

## **Next scenario – Shared request cancellation**

Three components share the same API request for customer `101`.

* Header is still mounted.
* AccountSummary is still mounted.
* UserProfile gets unmounted.

**How would you implement cancellation so that the Axios request is aborted only when all three components have stopped needing the data?**

This tests reference counting, subscriber management, `AbortController`, and shared request lifecycle management.

## **Senior-level answer: Shared Axios request cancellation**

I would implement a **centralized request manager using reference counting (subscriber tracking) and AbortController**.

The key principle is:

**Cancel the HTTP request only when the last component subscribed to that request has unsubscribed.**

In this scenario:

* Header subscribes → subscriber count = 1.
* AccountSummary subscribes → subscriber count = 2.
* UserProfile subscribes → subscriber count = 3.
* UserProfile unmounts → subscriber count = 2.
* Header unmounts → subscriber count = 1.
* AccountSummary unmounts → subscriber count = 0 → abort request.

### **1. Centralized request manager**

Maintain a Map containing:

| Property      | Purpose                        |
| ------------- | ------------------------------ |
| `key`         | Unique request identity        |
| `promise`     | Shared Axios Promise           |
| `controller`  | AbortController                |
| `subscribers` | Active component subscriptions |
| `status`      | Pending, success or error      |

### **2. Implementation**

**sharedRequestManager.js**

```javascript

import { api } from "./axiosInstance";

const requestRegistry = new Map();

export function subscribeToCustomer(customerId, callback) {
  const key = `customer:${customerId}`;

  let request = requestRegistry.get(key);

  // Create request only if one doesn't already exist
  if (!request) {
    const controller = new AbortController();

    request = {
      controller,
      subscribers: new Set(),
      status: "pending",
      promise: null
    };

    requestRegistry.set(key, request);

    request.promise = api
      .get(`/customers/${customerId}`, {
        signal: controller.signal
      })
      .then((response) => {
        request.status = "success";
        return response.data;
      })
      .catch((error) => {
        request.status = "error";
        throw error;
      })
      .finally(() => {
        // Remove only if this is still the active request
        if (requestRegistry.get(key) === request) {
          requestRegistry.delete(key);
        }
      });
  }

  // Register a unique subscription
  const subscriptionId = Symbol(key);

  request.subscribers.add(subscriptionId);

  let active = true;

  request.promise
    .then((data) => {
      if (active) {
        callback(null, data);
      }
    })
    .catch((error) => {
      if (active && error.code !== "ERR_CANCELED") {
        callback(error, null);
      }
    });

  // Return an unsubscribe function
  return function unsubscribe() {
    if (!active) return;

    active = false;
    request.subscribers.delete(subscriptionId);

    // Cancel only when nobody needs this request
    if (
      request.subscribers.size === 0 &&
      request.status === "pending"
    ) {
      requestRegistry.delete(key);
      request.controller.abort();
    }
  };
}

```

### **3. Integrate with React components**

Create a reusable custom hook.

**useCustomer.js**

```javascript

import { useEffect, useState } from "react";
import { subscribeToCustomer } from "./sharedRequestManager";

export function useCustomer(customerId) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError(null);

    const unsubscribe = subscribeToCustomer(
      customerId,
      (err, data) => {
        if (!active) return;

        if (err) {
          setError(err.message);
        } else {
          setCustomer(data);
        }

        setLoading(false);
      }
    );

    return () => {
      active = false;
      unsubscribe();
    };
  }, [customerId]);

  return { customer, loading, error };
}

```

Now all three components use the same hook:

```javascript
function Header() {
  const { customer, loading } = useCustomer(101);

  if (loading) return <span>Loading...</span>;

  return <h2>{customer?.name}</h2>;
}
```

`UserProfile` and `AccountSummary` use the same hook. Each component gets its own subscription, but all subscriptions share one Axios request.

### **4. Understand the cancellation lifecycle**

**Customer 101 – Shared request lifecycle**

1. **Three components subscribe**

   3 subscribers

   One Axios request starts.
2. **UserProfile unmounts**

   2 subscribers

   Request continues. Header and AccountSummary still need it.
3. **Header unmounts**

   1 subscriber

   Request continues.
4. **AccountSummary unmounts**

   0 subscribers

   AbortController aborts the Axios request.

### **5. Important production considerations**

| Scenario                                    | Recommended handling                            |
| ------------------------------------------- | ----------------------------------------------- |
| One component unmounts                      | Remove only its subscription                    |
| All components unmount                      | Abort the HTTP request                          |
| New component subscribes while request runs | Reuse existing Promise                          |
| Request fails                               | Remove registry entry                           |
| Request is aborted                          | Remove registry entry and allow a fresh request |
| New component mounts after completion       | Use response cache if desired                   |
| Same customer ID, different tenant          | Include tenant identity in request key          |
| React Strict Mode cleanup/remount           | Consider a short cancellation grace period      |

**Important senior-level detail:** Reference counting should track unique subscription IDs, not just component names or a numeric counter. This makes unsubscribe operations idempotent and prevents accidental negative counts.

Also, React Strict Mode can run an effect cleanup followed by another setup in development. Immediate cancellation can cause an unnecessary second HTTP request. A short cancellation grace period or a mature query library can help.

For a production banking application, I would also ensure that:

* Cancellation is not treated as a business failure.
* An aborted request cannot update component state.
* A new subscriber never joins an already-aborted request.
* Server-side operations are independently idempotent; aborting a browser request does not guarantee the server stopped processing it.

## **Interview-ready conclusion**

"I would create a centralized Axios request manager with a Map keyed by request identity. Each component registers a unique subscription, and all components share the same Promise and AbortController. When a component unmounts, it releases only its own subscription. The request is aborted only when the subscriber count reaches zero. I would also handle rejected Promises, stale registry entries, Strict Mode behavior and response caching. This gives us request deduplication and safe shared cancellation."

## **Next scenario – Request cancellation and retry race condition**

Three components share the customer `101` request.

1. The first request starts.
2. All three components unmount, so the request is aborted.
3. Before the old Axios Promise finishes rejecting, a new component mounts.
4. A new request starts.
5. The old request's `finally()` executes.

**How would you prevent the old request's cleanup from accidentally deleting the new request from the registry?**

This tests request identity, race conditions, Promise lifecycle management and safe cache cleanup.

## **Senior-level answer: Preventing Axios cleanup race conditions**

I would use **request identity validation (identity-safe cleanup)**.

The problem occurs because two different requests use the same registry key:

```plaintext
Key: customer:101

Old request starts → Registry[key] = Request A
Request A is aborted

New request starts → Registry[key] = Request B

Request A finally() executes
```

If Request A blindly executes:

```javascript
requestRegistry.delete(key);
```

it accidentally deletes Request B.

### **1. Solution: Compare request identity before deleting**

Before deleting an entry, verify that the registry still contains the same request instance.

```javascript
const requestRegistry = new Map();

function createCustomerRequest(customerId) {
  const key = `customer:${customerId}`;

  const controller = new AbortController();

  const request = {
    id: Symbol(key),
    controller,
    subscribers: new Set(),
    status: "pending",
    promise: null
  };

  requestRegistry.set(key, request);

  request.promise = api
    .get(`/customers/${customerId}`, {
      signal: controller.signal
    })
    .then((response) => {
      request.status = "success";
      return response.data;
    })
    .catch((error) => {
      request.status = "error";
      throw error;
    })
    .finally(() => {
      // Identity-safe cleanup
      if (requestRegistry.get(key) === request) {
        requestRegistry.delete(key);
      }
    });

  return request;
}
```

The important condition is:

```javascript
if (requestRegistry.get(key) === request) {
  requestRegistry.delete(key);
}
```

JavaScript object references allow us to identify whether the registry still contains the exact same request object.

### **2. Understand how it prevents the race condition**

**Request registry lifecycle**

**Step 1: Old request**

Registry: customer:101

Request A

**Step 2: Request A aborted**

Old request is still completing its Promise lifecycle.

**Step 3: New request**

Registry: customer:101

Request B

**Step 4: Request A finally() executes**

Registry contains B, but cleanup belongs to A.

Identity mismatch

**Request B is preserved.**

### **3. Why this works**

| Comparison                  | Result           |
| --------------------------- | ---------------- |
| Registry contains Request A | Delete Request A |
| Registry contains Request B | Do not delete    |
| Registry has no entry       | Do nothing       |

This prevents an older asynchronous operation from modifying a newer request's state.

### **4. Additional production safeguards**

I would also consider:

* **Unique request IDs:** Use `Symbol()` or a monotonically increasing ID.
* **Abort cleanup:** Remove the old registry entry immediately when the final subscriber unsubscribes.
* **Fresh request creation:** Never allow new subscribers to join an aborted request.
* **Idempotent unsubscribe:** Repeated cleanup must not decrement subscriber counts twice.
* **Error handling:** Ensure rejected requests are removed without creating unhandled Promise rejections.
* **Subscriber isolation:** Old request callbacks must not update state belonging to new subscribers.

### **Interview-ready conclusion**

"I would use identity-safe cleanup. Every request gets a unique request object or ID. When its Promise settles, the finally block compares the registry's current entry with the original request object. It deletes the entry only if they match. This prevents an older aborted request from deleting a newer request registered under the same key. This pattern is useful for any asynchronous cache or request registry where operations can overlap."

## **Next scenario – Shared API request with different parameters**

Three components call the same endpoint:

```javascript
api.get("/customers", {
  params: {
    page: 1,
    limit: 10
  }
});
```

But another component calls:

```javascript
api.get("/customers", {
  params: {
    page: 2,
    limit: 10
  }
});
```

**How would you design the request deduplication key so that identical requests share one Promise, but requests with different query parameters never share the wrong response?**

Consider:

* HTTP method and URL.
* Query parameter normalization.
* Request headers and user/tenant context.
* Request body for mutations.
* Stable cache keys.

For a senior-level React application, I would design a **centralized request deduplication manager** that generates a deterministic key from the complete identity of a request.

The key principle is:

> Two requests should share the same Promise only when they are semantically identical. If any response-affecting parameter differs, they must have different keys.

## **1. What should the deduplication key contain?**

I would construct the key using these dimensions:

| Dimension           | Example                | Why it matters                                              |
| ------------------- | ---------------------- | ----------------------------------------------------------- |
| HTTP method         | `GET`, `POST`          | GET and POST must not share responses.                      |
| URL                 | `/customers`           | Different endpoints return different data.                  |
| Query parameters    | `page=1&limit=10`      | Different pagination or filters require separate requests.  |
| Relevant headers    | `Accept-Language`      | Different representations may be returned.                  |
| User/tenant context | `user-101`, `tenant-5` | Prevents sharing data across users or tenants.              |
| Request body        | `{amount: 5000}`       | Different mutation payloads represent different operations. |

## **2. Normalize query parameters**

Consider these requests:

```javascript
api.get("/customers", {
  params: { page: 1, limit: 10 }
});

api.get("/customers", {
  params: { limit: 10, page: 1 }
});
```

These are semantically identical, so they should generate the same key.

However:

```javascript
api.get("/customers", {
  params: { page: 2, limit: 10 }
});
```

Must generate a different key.

I would sort object keys before serialization.

## **3. Implement a stable key generator**

```javascript
function stableStringify(value) {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }

  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(",")}]`;
  }

  const sortedKeys = Object.keys(value).sort();

  return `{${sortedKeys
    .map(
      key =>
        `${JSON.stringify(key)}:${stableStringify(value[key])}`
    )
    .join(",")}}`;
}

function generateRequestKey(config, context) {
  const method = (config.method || "GET").toUpperCase();

  const url = new URL(
    config.url,
    config.baseURL || window.location.origin
  );

  const params = {
    ...Object.fromEntries(url.searchParams.entries()),
    ...(config.params || {})
  };

  const normalizedParams = stableStringify(params);

  const relevantHeaders = {
    accept: config.headers?.Accept || config.headers?.accept,
    language:
      config.headers?.["Accept-Language"] ||
      config.headers?.["accept-language"]
  };

  const body = config.data
    ? stableStringify(config.data)
    : "";

  return stableStringify({
    method,
    url: `${url.origin}${url.pathname}`,
    params: normalizedParams,
    headers: relevantHeaders,
    userId: context.userId,
    tenantId: context.tenantId,
    body
  });
}
```

**Important production considerations:**

* Use the same parameter serialization rules as Axios. The example above is illustrative; it does not fully handle nested parameters or repeated query parameters.
* Preserve array ordering unless the API explicitly treats array values as unordered.
* Include only headers that affect the response.
* Never put raw access tokens or sensitive credentials into cache keys.
* Include stable authenticated user and tenant identifiers to prevent cross-user data leakage.
* Do not generically deduplicate mutations. Use explicit idempotency keys for operations such as payments.

## **4. Use the key in a centralized Promise registry**

```javascript
const inFlightRequests = new Map();

async function deduplicatedRequest(config, context) {
  const key = generateRequestKey(config, context);

  // Reuse an existing in-flight request.
  if (inFlightRequests.has(key)) {
    return inFlightRequests.get(key);
  }

  const requestPromise = api(config)
    .then(response => response.data)
    .finally(() => {
      // Delete only this request's entry.
      if (inFlightRequests.get(key) === requestPromise) {
        inFlightRequests.delete(key);
      }
    });

  inFlightRequests.set(key, requestPromise);

  return requestPromise;
}
```

### **5. Expected behavior**

Suppose three components make these requests:

| Component       | Request                          | Behavior                   |
| --------------- | -------------------------------- | -------------------------- |
| Header          | `GET /customers?page=1&limit=10` | Starts API call            |
| Profile         | `GET /customers?limit=10&page=1` | Shares existing Promise    |
| Account Summary | `GET /customers?page=2&limit=10` | Starts a separate API call |

Result: 2 API calls instead of 3

The first two requests share the same Promise because their normalized request keys match. The third has a different page parameter, so it gets its own request.

## **6. Important production considerations**

For a banking or financial application, I would additionally handle:

1. **Error cleanup:** Always remove failed requests from the in-flight registry so subsequent calls can retry.
2. **Cache expiration:** Keep completed-response caching separate from in-flight Promise deduplication.
3. **Authentication changes:** Invalidate cached data when the user or tenant changes.
4. **Mutation safety:** Use server-supported idempotency keys for payment and transaction operations.
5. **Cancellation:** Track subscribers and abort a shared request only when no component needs it.
6. **Race conditions:** Use identity checks during cleanup so an older request cannot delete a newer request's registry entry.

## **7. Recommended architecture**

**React Components**

Header · Profile · Account Summary

**Centralized API Request Manager**

Normalize request → Generate stable key

**In-flight Map**

Share existing Promise

**Response Cache**

TTL and stale data

**Axios Instance → Backend API**

**Interview-ready conclusion:**

"I would generate a deterministic request key using the HTTP method, normalized URL, sorted query parameters, relevant headers, authenticated user/tenant context, and request body where appropriate. I would use that key in a centralized Map to share in-flight Promises. This ensures identical requests are deduplicated while requests with different parameters or security contexts remain isolated. I would also separate in-flight deduplication from response caching and use idempotency keys for financial mutations."

## **Next senior-level scenario**

**Scenario: Cache invalidation after an update**

Three components share the cached customer response for customer `101`.

One component updates the customer:

```javascript
await api.put("/customers/101", {
  name: "Rahul",
  city: "Pune"
});
```

The update succeeds, but the other two components still display the old cached customer data.

**How would you design cache invalidation and synchronization so all three components receive the updated customer data without unnecessary API calls?**

I would implement a **centralized cache manager with cache invalidation, optimistic updates, and subscriber notifications**.

The objective is to ensure that when one component updates customer `101`, all components using that customer's data receive the latest information without making three separate API calls.

## **1. Understand the problem**

Suppose three components share the same customer data:

* Header
* Customer Profile
* Account Summary

Initially, all three use:

```javascript
GET /customers/101
```

The API response is cached:

```javascript
{
  id: 101,
  name: "Rahul",
  city: "Mumbai"
}
```

The Profile component updates the customer:

```javascript
await api.put("/customers/101", {
  name: "Rahul",
  city: "Pune"
});
```

The backend successfully updates the customer, but the other components still display Mumbai.

We need to synchronize the shared cache.

## **2. Centralized cache architecture**

I would maintain three things:

1. **Response cache:** Stores customer data.
2. **Subscriber registry:** Tracks components interested in customer `101`.
3. **In-flight request registry:** Prevents duplicate API requests.

**Shared Customer Cache**

Customer 101 · Latest data

Header

Profile

Account Summary

**Cache Update / Notification**

One successful update → all subscribers notified

## **3. Implement a centralized cache manager**

For a simple custom implementation:

```javascript
const cache = new Map();
const subscribers = new Map();
const inFlightRequests = new Map();

function notifySubscribers(key, data) {
  const listeners = subscribers.get(key);

  listeners?.forEach(callback => callback(data));
}

function setCache(key, data) {
  cache.set(key, {
    data,
    updatedAt: Date.now()
  });

  notifySubscribers(key, data);
}

function subscribe(key, callback) {
  if (!subscribers.has(key)) {
    subscribers.set(key, new Set());
  }

  subscribers.get(key).add(callback);

  // Immediately provide cached data.
  const cached = cache.get(key);

  if (cached) {
    callback(cached.data);
  }

  return () => {
    subscribers.get(key)?.delete(callback);

    if (subscribers.get(key)?.size === 0) {
      subscribers.delete(key);
    }
  };
}
```

This allows all three components to subscribe to the same customer cache entry.

## **4. Fetch customer data with request deduplication**

```javascript
async function getCustomer(customerId) {
  const key = `customer:${customerId}`;

  // Return cached data if available.
  const cached = cache.get(key);

  if (cached) {
    return cached.data;
  }

  // Reuse an existing API request.
  if (inFlightRequests.has(key)) {
    return inFlightRequests.get(key);
  }

  const request = api
    .get(`/customers/${customerId}`)
    .then(response => {
      setCache(key, response.data);
      return response.data;
    })
    .finally(() => {
      if (inFlightRequests.get(key) === request) {
        inFlightRequests.delete(key);
      }
    });

  inFlightRequests.set(key, request);

  return request;
}
```

In a real implementation, I would add TTL and stale-data policies rather than returning cached data indefinitely.

## **5. Update the cache after a successful PUT**

This is the important part.

```javascript
async function updateCustomer(customerId, payload) {
  const key = `customer:${customerId}`;

  const response = await api.put(
    `/customers/${customerId}`,
    payload
  );

  // Update shared cache with authoritative server response.
  setCache(key, response.data);

  return response.data;
}
```

Now the sequence is:

1. Profile calls the PUT API.
2. Backend updates the customer.
3. Backend returns the updated customer.
4. Centralized cache is updated.
5. Subscribers are notified.
6. Header, Profile, and Account Summary render the new data.

One PUT request, zero additional GET requests

This assumes the PUT response contains the complete updated customer representation.

## **6. What if the PUT response does not return updated data?**

There are two approaches:

**Approach A: Invalidate the cache**

```javascript
cache.delete(`customer:${customerId}`);
```

Mark the cache stale and trigger one shared GET request when a subscriber needs fresh data.

**Approach B: Optimistically update the cache**

```javascript
const key = `customer:${customerId}`;
const previous = cache.get(key);

setCache(key, {
  ...previous.data,
  ...payload
});
```

Then call the PUT API. If it fails, restore the previous cache value and notify subscribers again.

For financial or sensitive customer information, I prefer using the server response as the authoritative data rather than assuming the optimistic value is correct.

## **7. How I would handle this in production: TanStack Query**

For a production React application, I would generally prefer TanStack Query rather than maintaining this infrastructure manually.

```javascript
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

function useCustomer(customerId) {
  return useQuery({
    queryKey: ["customer", customerId],
    queryFn: async () => {
      const response = await api.get(`/customers/${customerId}`);
      return response.data;
    },
    staleTime: 30_000
  });
}
```

Mutation:

```javascript
function useUpdateCustomer(customerId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async payload => {
      const response = await api.put(
        `/customers/${customerId}`,
        payload
      );

      return response.data;
    },

    onSuccess: updatedCustomer => {
      queryClient.setQueryData(
        ["customer", customerId],
        updatedCustomer
      );
    }
  });
}
```

All three components call:

```javascript
const { data, isLoading } = useCustomer(101);
```

Because they use the same query key, TanStack Query shares the cached data and coordinates the request lifecycle.

When `setQueryData` updates the customer, all components using that query key receive the updated data.

## **8. Important senior-level considerations**

| Scenario                                      | Solution                                          |
| --------------------------------------------- | ------------------------------------------------- |
| Multiple components request the same customer | Query-key-based deduplication                     |
| Customer successfully updated                 | Update shared cache                               |
| Update fails                                  | Preserve or restore previous cache                |
| Cache becomes stale                           | Invalidate and refetch once                       |
| User changes tenant                           | Include tenant in query key                       |
| Multiple browser tabs                         | BroadcastChannel or server-driven synchronization |
| Another user updates the customer             | WebSocket/SSE notification or polling             |
| Concurrent updates                            | Versioning or optimistic concurrency using ETags  |

For concurrent updates, I would consider HTTP ETags and `If-Match` to prevent one user's stale update from overwriting another user's changes.

## **Interview-ready conclusion**

"I would maintain a centralized cache keyed by customer ID and ensure all components subscribe to the same cache entry. After a successful update, I would update the cache using the authoritative server response and notify all subscribers. This avoids unnecessary GET requests and keeps the UI synchronized. For production, I would use TanStack Query with consistent query keys, `setQueryData`, and targeted invalidation. I would also handle rollback, cache expiration, tenant isolation, and concurrent updates."

## **Next senior React scenario**

**Scenario: Concurrent updates and stale responses**

Two components update the same customer almost simultaneously.

* Component A changes the city to Pune.
* Component B changes the phone number.
* Both requests start before either response returns.
* Component B's response arrives first.
* Component A's response arrives later with an older customer representation.

**How would you prevent the older response from overwriting the latest customer data in the shared cache?**

This tests race-condition handling, optimistic concurrency, request sequencing, ETags, and cache versioning.

I would solve this using **optimistic concurrency control, versioning, and cache update coordination**.

The important point is that **response arrival order must not determine which data becomes the latest cache value**.

In your scenario, Component A's response arrives last, but it may contain older customer data. I must prevent it from overwriting newer data already stored in the shared cache.

## **1. Understand the race condition**

Assume the initial customer record is:

```javascript
{
  id: 101,
  name: "Rahul",
  city: "Mumbai",
  phone: "9999999999",
  version: 1
}
```

Two components update the same customer.

## **Concurrent update timeline**

1. **Component A starts**

   Updates city to Pune.

   Request A
2. **Component B starts**

   Updates phone number.

   Request B
3. **Request B returns first**

   Returns updated phone number.

   Response B received
4. **Request A returns later**

   Returns an older customer representation.

   Stale response risk

**Expected result:** The shared cache must retain the latest valid customer state, not blindly accept the last response.

## **2. Solution 1: Use version numbers**

I would maintain a monotonically increasing version number on the backend.

For example:

```javascript
{
  id: 101,
  name: "Rahul",
  city: "Pune",
  phone: "8888888888",
  version: 3
}
```

Whenever the customer record changes, the backend increments its version.

The frontend compares the incoming response version with the cached version.

```javascript
function updateCustomerCache(customerId, incomingData) {
  const key = `customer:${customerId}`;
  const existing = cache.get(key);

  if (
    !existing ||
    incomingData.version > existing.data.version
  ) {
    setCache(key, incomingData);
  }
}
```

For example:

| Response    | Version | Cache decision  |
| ----------- | ------- | --------------- |
| Component B | 3       | Accept          |
| Component A | 2       | Reject as stale |

This prevents an older server representation from replacing a newer one.

**Important:** The backend must generate and enforce these versions. A frontend-generated counter alone cannot establish the true server-side ordering.

## **3. Solution 2: Use ETags and If-Match**

For enterprise applications, I would also consider HTTP optimistic concurrency control.

The backend returns:

```http
ETag: "customer-v1"
```

When updating the customer, the frontend sends:

```http
PUT /customers/101
If-Match: "customer-v1"
```

If another request has already updated the record, the version has changed.

The backend rejects the stale update with:

```http
HTTP/1.1 412 Precondition Failed
```

The frontend then fetches the latest customer representation and handles the conflict.

This prevents lost updates at the database level.

**Important distinction:**

* Version comparison protects the frontend cache from stale responses.
* ETag / `If-Match` protects the backend from conflicting writes.

Ideally, I would use both.

## **4. Solution 3: Use request sequencing in the frontend**

I can also assign a sequence number to each mutation.

```javascript
const mutationSequence = new Map();

function nextSequence(customerId) {
  const next =
    (mutationSequence.get(customerId) || 0) + 1;

  mutationSequence.set(customerId, next);

  return next;
}
```

When a mutation starts:

```javascript
async function updateCustomer(customerId, payload) {
  const sequence = nextSequence(customerId);

  const response = await api.put(
    `/customers/${customerId}`,
    payload
  );

  // Ignore responses from older requests.
  if (mutationSequence.get(customerId) !== sequence) {
    return response.data;
  }

  setCache(`customer:${customerId}`, response.data);

  return response.data;
}
```

This prevents an earlier-started request from overwriting a later-started request's cache result.

However, there is an important limitation:

**Request sequencing alone is not sufficient for correctness.**

Suppose Component A changes the city and Component B changes the phone number. If both requests send complete customer representations based on the same original data, one update may overwrite the other's field on the server.

The backend must handle concurrent writes correctly.

Also, ignoring an older response does not mean the corresponding server update was ignored.

## **5. My preferred production architecture**

For a banking or customer-management application, I would combine:

1. Backend versioning or ETags.
2. Conditional updates using `If-Match`.
3. Shared cache updates based on server versions.
4. Targeted refetch after a concurrency conflict.
5. Field-level or patch-based updates where appropriate.

Example mutation using ETags:

```javascript
async function updateCustomer(customerId, payload, etag) {
  try {
    const response = await api.patch(
      `/customers/${customerId}`,
      payload,
      {
        headers: {
          "If-Match": etag
        }
      }
    );

    const updatedCustomer = response.data;

    updateCustomerCache(customerId, {
      ...updatedCustomer,
      version: updatedCustomer.version
    });

    return updatedCustomer;

  } catch (error) {
    if (error.response?.status === 412) {
      // Another update changed the record.
      const latest = await api.get(
        `/customers/${customerId}`
      );

      updateCustomerCache(customerId, latest.data);

      throw new Error(
        "Customer data changed. Please review the latest information."
      );
    }

    throw error;
  }
}
```

The backend should atomically check the ETag/version and apply the update. A conflict should not silently overwrite another user's changes.

## **6. Important interview distinction**

| Technique                | What it solves                                                             |
| ------------------------ | -------------------------------------------------------------------------- |
| Request sequencing       | Prevents older-started requests from replacing newer-started cache results |
| Backend versioning       | Establishes authoritative data ordering                                    |
| ETag / If-Match          | Prevents stale writes                                                      |
| Cache version comparison | Prevents stale responses from overwriting newer cached data                |
| PATCH                    | Allows partial field updates instead of replacing entire objects           |
| Refetch after conflict   | Retrieves the authoritative latest state                                   |

## **Interview-ready conclusion**

"I would not rely on API response arrival order. I would use backend-generated version numbers or ETags to identify the latest customer representation. The shared cache would accept an incoming response only if its version is newer than the cached version. For concurrent mutations, I would use conditional updates with If-Match so stale writes are rejected by the backend. On a 412 conflict, I would refetch the latest record and let the user resolve the conflict. This protects both the frontend cache and the actual backend data from race conditions."

## **Next senior-level scenario**

**Scenario: Partial updates with optimistic UI**

Two components update different fields of the same customer:

* Component A updates `city`.
* Component B updates `phone`.
* Both optimistically update the shared cache.
* Component A's API request fails.
* Component B's API request succeeds.

**How would you roll back Component A's failed update without accidentally removing Component B's successful update?**

This tests optimistic update rollback, immutable cache updates, mutation isolation, and concurrent state management.

I would solve this using **field-level optimistic updates, mutation tracking, and selective rollback**.

The biggest mistake would be restoring the entire previous customer object when Component A's request fails. That could accidentally remove Component B's successful phone-number update.

The key principle is:

> Roll back only the fields changed by the failed mutation, not the entire shared cache object.

## **1. Understand the scenario**

Initial customer data:

```javascript
{
  id: 101,
  name: "Rahul",
  city: "Mumbai",
  phone: "9999999999"
}
```

Two components update different fields.

| Operation                     | City   | Phone      |
| ----------------------------- | ------ | ---------- |
| Initial state                 | Mumbai | 9999999999 |
| Component A optimistic update | Pune   | 9999999999 |
| Component B optimistic update | Pune   | 8888888888 |
| Component A API fails         | Mumbai | 8888888888 |
| Component B API succeeds      | Mumbai | 8888888888 |

Expected final state

```javascript
{
  id: 101,
  name: "Rahul",
  city: "Mumbai",
  phone: "8888888888"
}
```

City returns to Mumbai, but the successful phone update remains intact.

## **2. Why full-object rollback is dangerous**

Consider this implementation:

```javascript
const previousData = cache.get("customer:101");

setCache("customer:101", {
  ...previousData,
  city: "Pune"
});
```

Component B then updates the phone:

```javascript
setCache("customer:101", {
  ...cache.get("customer:101"),
  phone: "8888888888"
});
```

If Component A fails and restores its original snapshot:

```javascript
setCache("customer:101", previousData);
```

The phone update is lost.

This is called a **stale snapshot rollback problem**.

## **3. Solution: Field-level rollback**

Instead of restoring the entire object, update only the field associated with the failed mutation.

```javascript
function rollbackCustomerField(
  customerId,
  field,
  previousValue
) {
  const key = `customer:${customerId}`;

  const currentData = cache.get(key).data;

  setCache(key, {
    ...currentData,
    [field]: previousValue
  });
}
```

Component A:

```javascript
async function updateCity(customerId, city) {
  const key = `customer:${customerId}`;

  const previousCity = cache.get(key).data.city;

  // Optimistic update.
  setCache(key, {
    ...cache.get(key).data,
    city
  });

  try {
    const response = await api.patch(
      `/customers/${customerId}`,
      { city }
    );

    setCache(key, {
      ...cache.get(key).data,
      city: response.data.city
    });

  } catch (error) {
    // Roll back only city.
    rollbackCustomerField(
      customerId,
      "city",
      previousCity
    );

    throw error;
  }
}
```

Component B independently updates the phone field.

This avoids restoring unrelated fields.

**But there is another race condition:** If two mutations update the same field, blindly restoring the previous value could still overwrite a newer successful update.

For example, Component A changes the city to Pune, Component B changes it to Mumbai, and then A fails. A's rollback must not overwrite B's newer value.

We need mutation identity.

## **4. Production solution: Mutation IDs and field-level tracking**

I would maintain mutation metadata alongside the cache.

```javascript
const pendingMutations = new Map();
let mutationCounter = 0;

function applyOptimisticUpdate(customerId, field, value) {
  const key = `customer:${customerId}`;
  const mutationId = ++mutationCounter;

  const current = cache.get(key).data;
  const previousValue = current[field];

  if (!pendingMutations.has(key)) {
    pendingMutations.set(key, {});
  }

  pendingMutations.get(key)[field] = {
    mutationId,
    previousValue,
    optimisticValue: value
  };

  setCache(key, {
    ...current,
    [field]: value
  });

  return {
    key,
    field,
    mutationId,
    previousValue
  };
}
```

Rollback:

```javascript
function rollbackOptimisticUpdate(operation) {
  const {
    key,
    field,
    mutationId,
    previousValue
  } = operation;

  const fieldMutation =
    pendingMutations.get(key)?.[field];

  // Roll back only if this mutation still owns the field.
  if (fieldMutation?.mutationId !== mutationId) {
    return;
  }

  const current = cache.get(key).data;

  setCache(key, {
    ...current,
    [field]: previousValue
  });

  delete pendingMutations.get(key)[field];
}
```

This protects against an older failed mutation rolling back a newer mutation on the same field.

For successful mutations, I would also clear their pending metadata and reconcile the server response carefully.

## **5. How I would implement this with TanStack Query**

In production, TanStack Query provides optimistic updates and rollback context.

However, I would avoid blindly restoring a full snapshot when concurrent mutations can touch the same cache entry.

A simplified field-level approach:

```javascript
function useUpdateCustomerField(customerId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ field, value }) => {
      const response = await api.patch(
        `/customers/${customerId}`,
        { [field]: value }
      );

      return response.data;
    },

    onMutate: async ({ field, value }) => {
      const queryKey = ["customer", customerId];

      await queryClient.cancelQueries({
        queryKey
      });

      const previousValue =
        queryClient.getQueryData(queryKey)?.[field];

      queryClient.setQueryData(queryKey, old => ({
        ...old,
        [field]: value
      }));

      return {
        field,
        previousValue
      };
    },

    onError: (_error, _variables, context) => {
      queryClient.setQueryData(
        ["customer", customerId],
        current => ({
          ...current,
          [context.field]: context.previousValue
        })
      );
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["customer", customerId]
      });
    }
  });
}
```

This illustrates the idea, but it is not fully concurrency-safe for overlapping mutations on the same field. In a real implementation, I would use mutation IDs or an operation log and reconcile pending optimistic changes against the latest confirmed server state.

## **6. My preferred production architecture: Confirmed state + pending operations**

For complex enterprise applications, I prefer separating:

* **Confirmed state:** Last authoritative server response.
* **Pending operations:** Optimistic changes not yet confirmed.
* **Visible state:** Confirmed state with pending operations applied.

For example:

**Confirmed customer state**

```javascript
{
  city: "Mumbai",
  phone: "9999999999"
}
```

**Pending operations**

Update city to Pune

Pending

Update phone to 8888888888

Confirmed

**Visible UI state**

```javascript
{
  city: "Pune",
  phone: "8888888888"
}
```

When the city mutation fails, remove only that pending operation and recompute the visible state.

This is safer than snapshot rollback because each mutation is independently tracked.

For mutations affecting the same field, I would additionally use backend versioning or ETags to prevent conflicting writes.

## **7. Important interview points**

| Technique               | Purpose                                   |
| ----------------------- | ----------------------------------------- |
| Immutable updates       | Preserve unrelated customer fields        |
| Field-level rollback    | Avoid reverting successful updates        |
| Mutation IDs            | Identify which operation owns a change    |
| Operation log           | Reconstruct visible state safely          |
| Backend versioning      | Prevent conflicting server writes         |
| Targeted reconciliation | Synchronize cache with authoritative data |

## **Interview-ready conclusion**

"I would avoid restoring the complete previous cache snapshot because concurrent mutations may have successfully updated other fields. Instead, I would track optimistic operations independently using mutation IDs and perform field-level rollback. For more complex scenarios, I would maintain confirmed server state separately from pending optimistic operations and derive the visible UI from both. This ensures a failed city update cannot accidentally remove a successful phone update. I would also use backend versioning or ETags to protect against conflicting writes."

## **Next senior-level scenario**

**Scenario: Component unmounts during an optimistic mutation**

A user updates the customer city to Pune. The UI immediately displays Pune. Before the API responds, the component unmounts because the user navigates to another page.

The API subsequently fails.

**How would you ensure the shared cache is rolled back correctly even though the component that initiated the mutation no longer exists?**

This tests mutation lifecycle ownership, centralized cache management, component independence, and optimistic rollback.

I would handle this using a **centralized mutation manager where the mutation lifecycle is independent of the React component lifecycle**.

The most important principle is:

> A component may unmount, but an API mutation and its cache reconciliation must continue independently.

The component should not own the rollback logic. The centralized data layer should own it.

## **1. Understand the scenario**

Initial customer data:

```javascript
{
  id: 101,
  name: "Rahul",
  city: "Mumbai"
}
```

The user updates the city:

```javascript
{
  city: "Pune"
}
```

Expected sequence:

1. **User clicks Update**

   Shared cache immediately displays Pune.

   Optimistic update
2. **API request starts**

   Mutation manager tracks the operation.
3. **User navigates away**

   React component unmounts. The API mutation continues.
4. **API returns an error**

   Mutation manager restores Mumbai in the shared cache.

   Rollback
5. **Another component reads customer data**

   It receives the corrected value: Mumbai.

## **2. Why component-owned rollback is problematic**

Consider this implementation:

```javascript
function CustomerProfile() {
  const [city, setCity] = useState("Mumbai");

  async function updateCity() {
    setCity("Pune");

    try {
      await api.patch("/customers/101", {
        city: "Pune"
      });
    } catch {
      setCity("Mumbai");
    }
  }
}
```

Problems:

* The component owns the optimistic state.
* When it unmounts, its local state is no longer available.
* Other components may continue displaying stale shared data.
* Rollback logic is coupled to the component lifecycle.

I would move this responsibility into a centralized service or query-cache layer.

## **3. Solution A: Centralized mutation manager**

The mutation manager should maintain:

* Shared customer cache.
* Pending mutation records.
* Previous values for rollback.
* Mutation IDs.
* API request lifecycle.

Example:

```javascript
const cache = new Map();
const pendingMutations = new Map();

let mutationCounter = 0;

function setCustomerCache(customerId, data) {
  cache.set(`customer:${customerId}`, data);
}

async function updateCustomerCity(customerId, city) {
  const key = `customer:${customerId}`;
  const mutationId = ++mutationCounter;

  const previousData = cache.get(key);

  // Track the mutation independently of React.
  pendingMutations.set(mutationId, {
    customerId,
    previousCity: previousData.city,
    optimisticCity: city
  });

  // Apply optimistic update.
  setCustomerCache(customerId, {
    ...previousData,
    city
  });

  try {
    const response = await api.patch(
      `/customers/${customerId}`,
      { city }
    );

    // Reconcile using the server response.
    setCustomerCache(customerId, response.data);

    return response.data;

  } catch (error) {
    const mutation = pendingMutations.get(mutationId);

    if (mutation) {
      const currentData = cache.get(key);

      // Restore only if this mutation still owns the city value.
      if (currentData.city === mutation.optimisticCity) {
        setCustomerCache(customerId, {
          ...currentData,
          city: mutation.previousCity
        });
      }
    }

    throw error;

  } finally {
    pendingMutations.delete(mutationId);
  }
}
```

The component simply calls:

```javascript
function CustomerProfile() {
  const handleUpdate = () => {
    updateCustomerCity(101, "Pune")
      .catch(error => {
        console.error("Customer update failed", error);
      });
  };

  return (
    <button onClick={handleUpdate}>
      Update City
    </button>
  );
}
```

Notice that there is no component-specific rollback logic.

**Production caveat:** The equality check above is only a simplified safeguard. If multiple mutations update the same field, mutation ownership or an operation log is needed. Also, a server response should not blindly replace a cache containing newer optimistic changes.

## **4. Solution B: Use TanStack Query**

For a production React application, I would prefer TanStack Query because it manages mutation lifecycle independently of the component that initiated it.

Example:

```javascript
function useUpdateCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ customerId, city }) => {
      const response = await api.patch(
        `/customers/${customerId}`,
        { city }
      );

      return response.data;
    },

    onMutate: async ({ customerId, city }) => {
      const queryKey = ["customer", customerId];

      await queryClient.cancelQueries({ queryKey });

      const previousCustomer =
        queryClient.getQueryData(queryKey);

      queryClient.setQueryData(queryKey, old => ({
        ...old,
        city
      }));

      return { queryKey, previousCustomer };
    },

    onError: (_error, _variables, context) => {
      if (context?.previousCustomer) {
        queryClient.setQueryData(
          context.queryKey,
          context.previousCustomer
        );
      }
    },

    onSuccess: (updatedCustomer, variables) => {
      queryClient.setQueryData(
        ["customer", variables.customerId],
        updatedCustomer
      );
    },

    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["customer", variables.customerId]
      });
    }
  });
}
```

The mutation callbacks are managed by the query client, not by the component's local state.

**Important:** This snapshot rollback is suitable for a simple isolated mutation. For overlapping mutations, I would use field-level mutation tracking or an operation log to avoid reverting another successful update.

## **5. What happens if the user navigates away?**

There are two separate lifecycles:

| Lifecycle           | Responsibility                            |
| ------------------- | ----------------------------------------- |
| Component lifecycle | Rendering, local state, subscriptions     |
| Mutation lifecycle  | API execution, success, failure, rollback |

Unmounting should unsubscribe the component from the shared cache.

It should not automatically cancel the mutation.

Why?

Because the server may already be processing the update. Aborting the browser request does not guarantee the server stopped processing it.

For important operations, I would let the mutation finish and reconcile its result.

## **6. Additional production considerations**

For an enterprise banking application, I would also consider:

1. **Concurrent mutations:** Use mutation IDs and field-level rollback.
2. **Navigation:** Keep mutation state in a shared query client or application-level data service.
3. **Server conflicts:** Use ETags or version numbers.
4. **Network failures:** Treat timeouts as potentially ambiguous outcomes; reconcile with the server rather than assuming the update failed.
5. **Duplicate submissions:** Use server-supported idempotency keys for operations that must not execute twice.
6. **User feedback:** Show pending, success, and failure notifications even if the initiating component is no longer mounted.

## **7. Interview-ready conclusion**

"I would separate mutation lifecycle from component lifecycle. The component triggers the mutation, but a centralized data layer owns optimistic updates, API execution, error handling, and rollback. When the component unmounts, only its subscription is removed; the mutation continues. If the API fails, the centralized manager restores the affected field in the shared cache and notifies any remaining subscribers. For complex concurrent updates, I would track mutation IDs and maintain confirmed state separately from pending optimistic operations."

## **Next senior-level scenario**

**Scenario: User navigates away and refreshes the browser while a payment mutation is pending.**

A user initiates a ₹5,000 payment. The UI optimistically displays `Payment Successful`, but the browser is refreshed before the API response arrives.

When the user logs in again, the payment status is unknown.

**How would you design the frontend and backend so that the payment status is recovered correctly without creating a duplicate payment?**

This tests mutation persistence, idempotency keys, payment reconciliation, and reliable transaction status recovery.

I would solve this using **server-side idempotency, durable payment records, and payment-status reconciliation**.

The most important principle is:

> Never treat an optimistic frontend state as proof that a payment succeeded. The backend and payment provider must establish the authoritative payment status.

In this scenario, the browser refresh must not cause another debit. When the user returns, the application should recover the original payment's status using its transaction ID or idempotency key.

## **1. Understand the failure scenario**

A customer initiates a payment of ₹5,000.

1. Frontend sends a payment request.
2. Backend creates a payment record with `PROCESSING` status.
3. Backend sends the payment request to the payment provider.
4. Provider processes the payment successfully.
5. Browser refreshes before the frontend receives confirmation.
6. Customer logs in again and sees an unknown payment status.

The payment may have succeeded even though the frontend never received the response.

**Payment lifecycle**

1. **Payment initiated**

   PROCESSING

2. **Payment provider processes ₹5,000**

   The provider may successfully debit the customer.

3. **Browser refreshes**

   Frontend loses its in-memory state.

4. **Customer returns**

   Application retrieves the existing payment status.

5. **Backend reconciles provider status**

   SUCCESS

    or the appropriate final status.

## **2. Frontend: Generate an idempotency key**

Before submitting the payment, generate a unique idempotency key.

```javascript
const idempotencyKey = crypto.randomUUID();
```

Send it with the payment request:

```javascript
async function initiatePayment(amount) {
  const idempotencyKey = crypto.randomUUID();

  return api.post(
    "/payments",
    { amount },
    {
      headers: {
        "Idempotency-Key": idempotencyKey
      }
    }
  );
}
```

The same logical payment attempt must reuse the same key when retried.

**Important:** Do not generate a new key every time the user clicks Retry. Otherwise, the backend may interpret it as a completely new payment.

The key should be associated with a durable payment attempt on the server. Browser storage can help recover the attempt ID, but it must not be the source of truth.

## **3. Backend: Store the payment attempt before calling the provider**

The backend should maintain a durable payment record.

Example database structure:

| Field              | Example    |
| ------------------ | ---------- |
| payment_id         | `PAY-1001` |
| customer_id        | `CUST-101` |
| amount             | ₹5,000     |
| currency           | INR        |
| idempotency_key    | `abc-123`  |
| provider_reference | `PROV-789` |
| status             | PROCESSING |
| created_at         | Timestamp  |

I would enforce a unique database constraint on the appropriate combination, such as:

```sql
UNIQUE (customer_id, idempotency_key)
```

The backend should also store a request fingerprint containing the relevant payment details.

For example:

```javascript
{
  customerId: 101,
  amount: 5000,
  currency: "INR",
  paymentMethodId: "PM-123"
}
```

If the same idempotency key arrives again:

* Same payload: Return the existing payment attempt.
* Different payload: Reject the request with a conflict response.
* Existing successful payment: Return its existing successful result.
* Existing processing payment: Return its current status.

This prevents a retry from creating a second payment.

## **4. Use the same idempotency key with the payment provider**

The backend should pass a stable idempotency key to the payment provider when supported.

```javascript
const providerResponse = await paymentProvider.createPayment({
  amount: 5000,
  currency: "INR",
  customerId: 101
}, {
  idempotencyKey: payment.idempotencyKey
});
```

This provides another layer of protection.

Even if the backend times out after the provider processes the payment, retrying with the same provider idempotency key should return the original operation rather than create another debit.

The provider's actual idempotency contract, including its retention period and supported operations, must be verified.

## **5. Frontend: Recover the payment after browser refresh**

I would introduce a payment-status recovery API.

```http
GET /payments/PAY-1001
```

Possible response:

```json
{
  "paymentId": "PAY-1001",
  "amount": 5000,
  "currency": "INR",
  "status": "PROCESSING"
}
```

When the user returns to the application:

1. Retrieve the pending payment reference.
2. Call the payment-status API.
3. Display the current backend status.
4. If still processing, poll with controlled backoff or use server-sent events.
5. Stop polling when a terminal status is reached.

Example React implementation:

```javascript
function usePaymentStatus(paymentId) {
  return useQuery({
    queryKey: ["payment", paymentId],

    queryFn: async () => {
      const response = await api.get(
        `/payments/${paymentId}`
      );

      return response.data;
    },

    enabled: Boolean(paymentId),

    refetchInterval: query => {
      const status = query.state.data?.status;

      return status === "PROCESSING" ||
        status === "UNKNOWN"
        ? 3000
        : false;
    }
  });
}
```

For recovery, I would store the payment attempt reference in application-level persistent state or recover pending attempts from a backend endpoint such as:

```http
GET /payments?status=PROCESSING
```

The backend must verify that the authenticated user owns the payment. I would not rely on a browser-stored status or payment ID as proof of ownership or payment success.

## **6. Backend: Webhooks and reconciliation**

Polling alone is not enough. I would use provider webhooks as the primary asynchronous notification mechanism, with reconciliation as a recovery mechanism.

**Payment status synchronization**

**Payment Provider**

Payment result / webhook

**Backend Webhook Handler**

Verify signature · Deduplicate event · Validate transaction

**Payment Database**

Update authoritative payment status

**Frontend Status API**

All components receive the latest status

The webhook handler should:

* Verify the provider's webhook signature.
* Deduplicate webhook events using the provider event ID.
* Verify the provider payment reference and amount.
* Apply valid state transitions transactionally.
* Record the event for auditing.
* Handle duplicate and out-of-order webhook delivery safely.

A scheduled reconciliation job should periodically inspect payments that remain in `PROCESSING` or `UNKNOWN` beyond an expected duration.

It should query the provider using the existing provider reference and update the existing payment record. It must not initiate a new charge.

## **7. Handle payment status transitions correctly**

I would define an explicit payment state machine.

| Current status | Event                           | New status |
| -------------- | ------------------------------- | ---------- |
| CREATED        | Payment request accepted        | PROCESSING |
| PROCESSING     | Provider confirms payment       | SUCCESS    |
| PROCESSING     | Provider confirms decline       | FAILED     |
| PROCESSING     | Provider response unavailable   | UNKNOWN    |
| UNKNOWN        | Reconciliation confirms success | SUCCESS    |
| UNKNOWN        | Reconciliation confirms failure | FAILED     |

**Important:** A network timeout does not mean payment failure. The provider might have completed the transaction even though the response was lost.

Never automatically retry with a new payment ID just because the original request timed out.

## **8. Make backend processing reliable**

I would use a database transaction and transactional outbox pattern.

A simplified flow:

1. Create the payment record and outbox event in one database transaction.
2. Commit the transaction.
3. A background worker reads the outbox event.
4. Worker submits the payment to the provider using the same idempotency key.
5. Save the provider reference and update payment status.
6. Webhook or reconciliation completes the status update.

This avoids losing the payment-processing instruction if the backend crashes between saving the payment record and dispatching the provider request.

The payment database remains the authoritative record, while the provider remains authoritative for whether the external debit actually occurred.

## **9. What should the customer see?**

I would never show `Payment Successful` just because the frontend optimistically updated its UI.

PROCESSING

**Payment is being processed**

