# Axios Instance with Interceptors (api.js)

Here is a complete, production-ready implementation of asynchronous API integration using **Redux Saga** (alongside a custom **Axios instance with interceptors**).

Redux Saga uses generator functions (`function*`) to handle side effects (like async API calls) as pure, testable, declarative processes.

### 1. Axios Instance with Interceptors (`api.js`)

```javascript
import axios from "axios";

export const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor: Inject Auth Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("app_auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response Interceptor: Global Error Handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.warn("Session expired. Clearing token.");
      localStorage.removeItem("app_auth_token");
    }
    return Promise.reject(error.response?.data?.message || error.message);
  },
);
```

---

### 2. Redux Store, Reducer, and Saga (`store.js`)

This file sets up the state machine, the generator worker/watcher sagas for asynchronous handling, and the Redux middleware connection.

```javascript
import { legacy_createStore as createStore, applyMiddleware } from "redux";
import createSagaMiddleware from "redux-saga";
import { call, put, takeEvery } from "redux-saga/effects";
import { api } from "./api";

// 1. Action Types
const TYPES = {
  FETCH_USERS_REQUEST: "FETCH_USERS_REQUEST",
  FETCH_USERS_SUCCESS: "FETCH_USERS_SUCCESS",
  FETCH_USERS_FAILURE: "FETCH_USERS_FAILURE",
};

// Action Creator
export const fetchUsersRequest = () => ({ type: TYPES.FETCH_USERS_REQUEST });

// 2. Saga Worker (Handles the Async Request)
function* handleFetchUsers() {
  try {
    // call() invokes the promise-based Axios method safely
    const response = yield call(api.get, "/users");
    // put() dispatches a successful action to the Redux store
    yield put({ type: TYPES.FETCH_USERS_SUCCESS, payload: response.data });
  } catch (err) {
    // put() dispatches failure payload if error occurs
    yield put({ type: TYPES.FETCH_USERS_FAILURE, payload: err });
  }
}

// 3. Saga Watcher (Listens for specific dispatched actions)
function* rootSaga() {
  yield takeEvery(TYPES.FETCH_USERS_REQUEST, handleFetchUsers);
}

// 4. Initial State & Reducer
const initialState = {
  list: [],
  loading: false,
  error: null,
};

function userReducer(state = initialState, action) {
  switch (action.type) {
    case TYPES.FETCH_USERS_REQUEST:
      return { ...state, loading: true, error: null };
    case TYPES.FETCH_USERS_SUCCESS:
      return { ...state, loading: false, list: action.payload };
    case TYPES.FETCH_USERS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

// 5. Configure Store with Saga Middleware
const sagaMiddleware = createSagaMiddleware();
export const store = createStore(userReducer, applyMiddleware(sagaMiddleware));

// Run the root saga
sagaMiddleware.run(rootSaga);
```

---

### 3. React Component (`UserDirectorySaga.jsx`)

```js
import React, { useEffect } from "react";
import { Provider, useSelector, useDispatch } from "react-redux";
import { store, fetchUsersRequest } from "./store";

function UserList() {
  const dispatch = useDispatch();
  const { list: users, loading, error } = useSelector((state) => state);

  useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  // Render: Loading State
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-sm text-gray-500 font-medium">
          Loading via Redux Saga & Axios...
        </span>
      </div>
    );
  }

  // Render: Error State
  if (error) {
    return (
      <div className="max-w-md mx-auto mt-10 p-4 bg-red-50 border border-red-200 rounded-xl text-center">
        <p className="text-sm font-semibold text-red-600 mb-1">API Error</p>
        <p className="text-xs text-red-500">{error}</p>
      </div>
    );
  }

  // Render: Success Data State
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100 font-sans">
      <h1 className="text-xl font-bold text-gray-800 mb-4 text-center">
        User Directory (Redux Saga)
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

// Wrapper with Redux Provider
export default function UserDirectorySaga() {
  return (
    <Provider store={store}>
      <UserList />
    </Provider>
  );
}
```

Here is a curated set of interview questions based on your exact **Redux Saga + Axios + React** implementation, progressing from **fundamentals** to **advanced architecture, edge-case scenarios, and security**.

---

## 1. Basic / Fundamentals

### Q1. Why use `call(api.get, '/users')` instead of `yield api.get('/users')`?

- **Answer:** Both work at runtime, because Redux Saga awaits promises yielded directly. However, `call()` is declarative—it returns a plain JavaScript effect description object (`{ type: 'CALL', payload: ... }`) rather than immediately executing the HTTP request.
- **Why it matters:** In unit tests, you can step through the generator (`gen.next()`) and assert `expect(gen.next().value).toEqual(call(api.get, '/users'))` without making real network calls or mocking Axios.

### Q2. What is the difference between `takeEvery`, `takeLatest`, and `takeLeading`?

In your `rootSaga`, you used `takeEvery`.

- **`takeEvery`**: Runs a new worker saga for _every_ dispatched action concurrently (risk of race conditions).
- **`takeLatest`**: Cancels any previously running worker saga of the same type and only keeps the latest one (ideal for **search autocomplete** or **filter dropdowns**).
- **`takeLeading`**: Ignores new actions while one is already running (ideal for preventing double-clicks on **payment/form submit** buttons).

### Q3. Why is `legacy_createStore` imported in `store.js`, and how would this look in modern Redux Toolkit (RTK)?

- **Answer:** Redux v4.2+ deprecated `createStore` in favor of `configureStore` from `@reduxjs/toolkit`. RTK comes with `redux-thunk` by default, so to use Saga with RTK, you disable thunk and append saga middleware:

```javascript
configureStore({
  reducer: userReducer,
  middleware: (getDefault) =>
    getDefault({ thunk: false }).concat(sagaMiddleware),
});
```

---

## 2. Intermediate / Code-Specific Bug & Design Hunting

### Q4. Look closely at `useSelector((state) => state)` in `UserList`. What is the performance issue here?

- **Answer:** Selecting the entire Redux state means `UserList` re-renders whenever _any_ slice of the store changes (even unrelated slices you add later). In a larger app, you should select only what you need (`state.list`, `state.loading`, `state.error`) or use memoized selectors via `reselect` (`createSelector`).

### Q5. In your Response Interceptor, you wrote: `return Promise.reject(error.response?.data?.message || error.message);`. What subtle problem does this cause?

- **Answer:** You are rejecting with a **string** instead of an **Error object** or structured response.
- You lose the HTTP `status` code (e.g., `404` vs `500` vs `403`).
- In `catch (err)` inside the saga, you cannot inspect `err.response.status` to decide whether to retry, redirect to a "Not Found" page, or show a toast.
- _Best practice:_ Reject with a normalized object `{ message, status, code }` or the original `error`.

### Q6. Notice your `userReducer` receives `payload: err`. What if `err` is an Error object?

- **Answer:** If the interceptor didn't stringify it, storing a raw `Error` instance in Redux violates Redux's **serializability principle**, breaking Redux DevTools time-travel debugging and state persistence.

---

## 3. Advanced / Real-World Scenarios

### Q7. Scenario: The user navigates away from `UserList` _before_ `/users` finishes loading. What happens?

- **Answer:** The Axios request continues in the background, and when it resolves, the saga still dispatches `FETCH_USERS_SUCCESS` to the store.
- **How to cancel the HTTP request properly:** Axios supports `AbortController`. You can wire Saga's `finally` + `cancelled()` effect to abort the underlying TCP request:

```javascript
function* handleFetchUsers() {
  const controller = new AbortController();
  try {
    const response = yield call(api.get, "/users", {
      signal: controller.signal,
    });
    yield put({ type: TYPES.FETCH_USERS_SUCCESS, payload: response.data });
  } catch (err) {
    if (axios.isCancel(err)) return; // Silently ignore cancellation
    yield put({ type: TYPES.FETCH_USERS_FAILURE, payload: err });
  } finally {
    if (yield cancelled()) {
      controller.abort();
    }
  }
}
```

### Q8. Scenario: Your access token expires (401), and 3 simultaneous API calls fail at the exact same moment. How do you handle silent token refresh without triggering 3 refresh requests?

- **Answer:** In your Axios Response Interceptor:

1. Maintain a module-level flag `isRefreshing = false` and a `failedQueue = []` array.
2. When the first `401` arrives, set `isRefreshing = true` and call `/auth/refresh`.
3. While refreshing, push the other 2 failed requests' promise resolvers into `failedQueue`.
4. Once the new token returns, update the token, replay all queued requests with the new `Authorization` header, and clear the queue.
5. If the refresh token itself fails, clear auth state and redirect to `/login`.

### Q9. Scenario: React 18 Strict Mode runs `useEffect` twice in development. What happens in your `UserDirectorySaga.jsx`?

- **Answer:** `fetchUsersRequest()` dispatches twice on mount. With `takeEvery`, two identical `GET /users` requests fire. Switching to `takeLatest` (or using `AbortController` cleanup in `useEffect` / `cancel` action on unmount) prevents stale data overwrites.

### Q10. Scenario: How would you implement exponential backoff retries in Redux Saga for flaky networks (e.g., 502/503 errors)?

- **Answer:** Use Redux Saga's built-in `retry` effect (or a custom `for` loop with `delay`):

```javascript
import { retry } from 'redux-saga/effects';
// Tries 3 times, waiting 1000ms between attempts
const response = yield retry(3, 1000, api.get, '/users');

```

---

## 4. Security-Related Questions

### Q11. Your Request Interceptor reads the JWT from `localStorage.getItem('app_auth_token')`. What is the primary security risk here?

- **Answer:** **XSS (Cross-Site Scripting)**. Any JavaScript executing in your origin (via a malicious npm package, unescaped user input, or compromised CDN) can read `localStorage` and exfiltrate the auth token.
- **Mitigation:** Store tokens in **`HttpOnly`, `Secure`, `SameSite=Strict/Lax` cookies** set by the backend. The browser attaches them automatically, and JavaScript cannot read them (`document.cookie` won't expose them).

### Q12. If you switch to `HttpOnly` cookies for security, what _new_ vulnerability do you expose yourself to?

- **Answer:** **CSRF (Cross-Site Request Forgery)**—because browsers automatically attach cookies on cross-origin requests.
- **Mitigation:** Use `SameSite=Lax` or `Strict` cookies and implement **CSRF tokens** (Double Submit Cookie or Synchronizer Token pattern) sent in a custom header via Axios.

### Q13. In `api.js`, your interceptor blindly attaches `Authorization: Bearer ${token}` to _every_ request made with `api`. When can this leak tokens?

- **Answer:** If a developer ever passes a full external URL to `api.get('[https://third-party.com/data](https://third-party.com/data)')`, Axios overrides `baseURL`, **but the request interceptor still runs and sends your user's Bearer token to the third-party domain**.
- **Fix:** Guard the interceptor by checking that the target URL is relative or matches your trusted `baseURL` origin before attaching the header.

### Q14. In `UserList`, you render `{error}` directly in JSX. Is this safe from XSS, and what _is_ the risk?

- **Answer:** React escapes strings inside `{error}` by default, so raw `<script>` tags won't execute (no direct XSS). **However**, it introduces an **Information Disclosure** risk: if your backend accidentally leaks stack traces, SQL errors, or internal service URLs in `error.response.data.message`, you render them straight to the end user. Always map server errors to safe, user-friendly messages on the frontend for `5xx` responses.

---

---

Your **Redux Saga + Axios implementation** is a good foundation for Senior React Developer interview preparation. It covers fundamentals, debugging, concurrency, cancellation, performance, and security.

However, there are a few important technical corrections worth making before treating it as production-ready.

## **1. Important corrections in your implementation**

| Area               | Issue                                                                                                                                 | Recommended correction                                                              |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Saga cancellation  | `cancelled()` with `AbortController` is appropriate, but `axios.isCancel()` is not sufficient for every Axios cancellation mechanism. | Handle `signal.aborted` or Axios cancellation errors.                               |
| API error handling | Interceptor rejects with a string.                                                                                                    | Preserve the original Axios error or normalize it into a serializable error object. |
| Redux state        | Raw `Error` objects are stored in Redux.                                                                                              | Store `{ message, status, code }`.                                                  |
| Strict Mode        | `takeLatest` does not prevent duplicate initial requests if both actions are dispatched sequentially.                                 | Use request deduplication or handle the development behavior deliberately.          |
| Authentication     | JWT stored in `localStorage`.                                                                                                         | Prefer secure HttpOnly cookies where the backend architecture supports them.        |
| API retries        | Retrying all errors is unsafe.                                                                                                        | Retry transient network errors and selected 5xx responses, not ordinary 4xx errors. |
| Loading state      | `takeEvery` allows concurrent requests to update the same loading state.                                                              | Track request IDs or use `takeLatest` where appropriate.                            |

## **2. Corrected Saga cancellation example**

One important improvement is to abort the actual Axios request when Saga cancels the worker.

```javascript
import axios from "axios";
import { call, put, cancelled } from "redux-saga/effects";
import { api } from "./api";

function* handleFetchUsers() {
  const controller = new AbortController();

  try {
    const response = yield call(api.get, "/users", {
      signal: controller.signal,
    });

    yield put({
      type: "FETCH_USERS_SUCCESS",
      payload: response.data,
    });
  } catch (error) {
    if (!controller.signal.aborted) {
      yield put({
        type: "FETCH_USERS_FAILURE",
        payload: {
          message: error.response?.data?.message || "Unable to fetch users",
          status: error.response?.status ?? null,
          code: error.code ?? null,
        },
      });
    }
  } finally {
    if (yield cancelled()) {
      controller.abort();
    }
  }
}
```

**Interview point:** Redux Saga cancellation and HTTP request cancellation are different things. Canceling a Saga does not automatically guarantee that the underlying Axios request is aborted. Connecting them with `AbortController` handles both.

## **3. Additional senior-level interview questions**

These are useful extensions beyond the 14 questions in your notes.

1. How would you prevent duplicate API calls when multiple components dispatch the same Saga action?
2. How would you implement API request deduplication in Redux Saga?
3. What is the difference between `fork`, `spawn`, and `call`?
4. How would you implement parallel API calls using `all`?
5. How would you implement dependent API calls using `call`?
6. How would you handle pagination and infinite scrolling using Redux Saga?
7. How would you implement optimistic updates with rollback?
8. How would you prevent an older API response from overwriting newer Redux state?
9. How would you implement polling with Saga and stop it when the user navigates away?
10. How would you handle WebSocket connections using Redux Saga?
11. What happens if a Saga worker throws an uncaught exception?
12. How would you test a Saga without making actual API requests?
13. How would you coordinate token refresh across multiple browser tabs?
14. How would you prevent duplicate payment submissions?
15. When would you choose Redux Toolkit Query or TanStack Query instead of Redux Saga?

## **4. Let's practise this as a senior-level interview**

Question 1 · Advanced Saga architecture

**Scenario:**

You are developing a banking dashboard using React, Redux Saga, and Axios.

Three components request the same customer information:

- Header component requests customer details.
- Profile component requests customer details.
- Account summary component requests customer details.

All three components dispatch `FETCH_CUSTOMER_REQUEST` when mounted.

**The problem:** Three identical API requests are sent to the backend.

**How would you solve this using Redux Saga?**

Explain:

1. How you would prevent duplicate API calls.
2. How you would share the API response across components.
3. How you would handle loading and error states.
4. How you would handle a new request if the customer ID changes.

Write your answer as if you were explaining it to a senior React interviewer. I'll evaluate it out of 10 and provide an ideal answer before moving to the next question.
