***Redux Saga.md***

Here is a complete, production-ready implementation of asynchronous API integration using **Redux Saga** (alongside a custom **Axios instance with interceptors**).

Redux Saga uses generator functions (`function*`) to handle side effects (like async API calls) as pure, testable, declarative processes.

### 1. Axios Instance with Interceptors (`api.js`)

```javascript
import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Inject Auth Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('app_auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Global Error Handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.warn('Session expired. Clearing token.');
      localStorage.removeItem('app_auth_token');
    }
    return Promise.reject(error.response?.data?.message || error.message);
  }
);

```

---

### 2. Redux Store, Reducer, and Saga (`store.js`)

This file sets up the state machine, the generator worker/watcher sagas for asynchronous handling, and the Redux middleware connection.

```javascript
import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { call, put, takeEvery } from 'redux-saga/effects';
import { api } from './api';

// 1. Action Types
const TYPES = {
  FETCH_USERS_REQUEST: 'FETCH_USERS_REQUEST',
  FETCH_USERS_SUCCESS: 'FETCH_USERS_SUCCESS',
  FETCH_USERS_FAILURE: 'FETCH_USERS_FAILURE',
};

// Action Creator
export const fetchUsersRequest = () => ({ type: TYPES.FETCH_USERS_REQUEST });

// 2. Saga Worker (Handles the Async Request)
function* handleFetchUsers() {
  try {
    // call() invokes the promise-based Axios method safely
    const response = yield call(api.get, '/users');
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

```javascript
import React, { useEffect } from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { store, fetchUsersRequest } from './store';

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
        <span className="ml-3 text-sm text-gray-500 font-medium">Loading via Redux Saga & Axios...</span>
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
      <h1 className="text-xl font-bold text-gray-800 mb-4 text-center">User Directory (Redux Saga)</h1>
      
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

* **Answer:** Both work at runtime, because Redux Saga awaits promises yielded directly. However, `call()` is declarative—it returns a plain JavaScript effect description object (`{ type: 'CALL', payload: ... }`) rather than immediately executing the HTTP request.
* **Why it matters:** In unit tests, you can step through the generator (`gen.next()`) and assert `expect(gen.next().value).toEqual(call(api.get, '/users'))` without making real network calls or mocking Axios.

### Q2. What is the difference between `takeEvery`, `takeLatest`, and `takeLeading`?

In your `rootSaga`, you used `takeEvery`.

* **`takeEvery`**: Runs a new worker saga for *every* dispatched action concurrently (risk of race conditions).
* **`takeLatest`**: Cancels any previously running worker saga of the same type and only keeps the latest one (ideal for **search autocomplete** or **filter dropdowns**).
* **`takeLeading`**: Ignores new actions while one is already running (ideal for preventing double-clicks on **payment/form submit** buttons).

### Q3. Why is `legacy_createStore` imported in `store.js`, and how would this look in modern Redux Toolkit (RTK)?

* **Answer:** Redux v4.2+ deprecated `createStore` in favor of `configureStore` from `@reduxjs/toolkit`. RTK comes with `redux-thunk` by default, so to use Saga with RTK, you disable thunk and append saga middleware:

```javascript
configureStore({ reducer: userReducer, middleware: (getDefault) => getDefault({ thunk: false }).concat(sagaMiddleware) })

```

---

## 2. Intermediate / Code-Specific Bug & Design Hunting

### Q4. Look closely at `useSelector((state) => state)` in `UserList`. What is the performance issue here?

* **Answer:** Selecting the entire Redux state means `UserList` re-renders whenever *any* slice of the store changes (even unrelated slices you add later). In a larger app, you should select only what you need (`state.list`, `state.loading`, `state.error`) or use memoized selectors via `reselect` (`createSelector`).

### Q5. In your Response Interceptor, you wrote: `return Promise.reject(error.response?.data?.message || error.message);`. What subtle problem does this cause?

* **Answer:** You are rejecting with a **string** instead of an **Error object** or structured response.
* You lose the HTTP `status` code (e.g., `404` vs `500` vs `403`).
* In `catch (err)` inside the saga, you cannot inspect `err.response.status` to decide whether to retry, redirect to a "Not Found" page, or show a toast.
* *Best practice:* Reject with a normalized object `{ message, status, code }` or the original `error`.

### Q6. Notice your `userReducer` receives `payload: err`. What if `err` is an Error object?

* **Answer:** If the interceptor didn't stringify it, storing a raw `Error` instance in Redux violates Redux's **serializability principle**, breaking Redux DevTools time-travel debugging and state persistence.

---

## 3. Advanced / Real-World Scenarios

### Q7. Scenario: The user navigates away from `UserList` *before* `/users` finishes loading. What happens?

* **Answer:** The Axios request continues in the background, and when it resolves, the saga still dispatches `FETCH_USERS_SUCCESS` to the store.
* **How to cancel the HTTP request properly:** Axios supports `AbortController`. You can wire Saga's `finally` + `cancelled()` effect to abort the underlying TCP request:

```javascript
function* handleFetchUsers() {
  const controller = new AbortController();
  try {
    const response = yield call(api.get, '/users', { signal: controller.signal });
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

* **Answer:** In your Axios Response Interceptor:

1. Maintain a module-level flag `isRefreshing = false` and a `failedQueue = []` array.
2. When the first `401` arrives, set `isRefreshing = true` and call `/auth/refresh`.
3. While refreshing, push the other 2 failed requests' promise resolvers into `failedQueue`.
4. Once the new token returns, update the token, replay all queued requests with the new `Authorization` header, and clear the queue.
5. If the refresh token itself fails, clear auth state and redirect to `/login`.

### Q9. Scenario: React 18 Strict Mode runs `useEffect` twice in development. What happens in your `UserDirectorySaga.jsx`?

* **Answer:** `fetchUsersRequest()` dispatches twice on mount. With `takeEvery`, two identical `GET /users` requests fire. Switching to `takeLatest` (or using `AbortController` cleanup in `useEffect` / `cancel` action on unmount) prevents stale data overwrites.

### Q10. Scenario: How would you implement exponential backoff retries in Redux Saga for flaky networks (e.g., 502/503 errors)?

* **Answer:** Use Redux Saga's built-in `retry` effect (or a custom `for` loop with `delay`):

```javascript
import { retry } from 'redux-saga/effects';
// Tries 3 times, waiting 1000ms between attempts
const response = yield retry(3, 1000, api.get, '/users');

```

---

## 4. Security-Related Questions

### Q11. Your Request Interceptor reads the JWT from `localStorage.getItem('app_auth_token')`. What is the primary security risk here?

* **Answer:** **XSS (Cross-Site Scripting)**. Any JavaScript executing in your origin (via a malicious npm package, unescaped user input, or compromised CDN) can read `localStorage` and exfiltrate the auth token.
* **Mitigation:** Store tokens in **`HttpOnly`, `Secure`, `SameSite=Strict/Lax` cookies** set by the backend. The browser attaches them automatically, and JavaScript cannot read them (`document.cookie` won't expose them).

### Q12. If you switch to `HttpOnly` cookies for security, what *new* vulnerability do you expose yourself to?

* **Answer:** **CSRF (Cross-Site Request Forgery)**—because browsers automatically attach cookies on cross-origin requests.
* **Mitigation:** Use `SameSite=Lax` or `Strict` cookies and implement **CSRF tokens** (Double Submit Cookie or Synchronizer Token pattern) sent in a custom header via Axios.

### Q13. In `api.js`, your interceptor blindly attaches `Authorization: Bearer ${token}` to *every* request made with `api`. When can this leak tokens?

* **Answer:** If a developer ever passes a full external URL to `api.get('[https://third-party.com/data](https://third-party.com/data)')`, Axios overrides `baseURL`, **but the request interceptor still runs and sends your user's Bearer token to the third-party domain**.
* **Fix:** Guard the interceptor by checking that the target URL is relative or matches your trusted `baseURL` origin before attaching the header.

### Q14. In `UserList`, you render `{error}` directly in JSX. Is this safe from XSS, and what *is* the risk?

* **Answer:** React escapes strings inside `{error}` by default, so raw `<script>` tags won't execute (no direct XSS). **However**, it introduces an **Information Disclosure** risk: if your backend accidentally leaks stack traces, SQL errors, or internal service URLs in `error.response.data.message`, you render them straight to the end user. Always map server errors to safe, user-friendly messages on the frontend for `5xx` responses.

---

*******************************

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
import axios from 'axios';
import { call, put, cancelled } from 'redux-saga/effects';
import { api } from './api';

function* handleFetchUsers() {
  const controller = new AbortController();

  try {
    const response = yield call(api.get, '/users', {
      signal: controller.signal,
    });

    yield put({
      type: 'FETCH_USERS_SUCCESS',
      payload: response.data,
    });
  } catch (error) {
    if (!controller.signal.aborted) {
      yield put({
        type: 'FETCH_USERS_FAILURE',
        payload: {
          message:
            error.response?.data?.message ||
            'Unable to fetch users',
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

* Header component requests customer details.
* Profile component requests customer details.
* Account summary component requests customer details.

All three components dispatch `FETCH_CUSTOMER_REQUEST` when mounted.

**The problem:** Three identical API requests are sent to the backend.

**How would you solve this using Redux Saga?**

Explain:

1. How you would prevent duplicate API calls.
2. How you would share the API response across components.
3. How you would handle loading and error states.
4. How you would handle a new request if the customer ID changes.

Write your answer as if you were explaining it to a senior React interviewer. I'll evaluate it out of 10 and provide an ideal answer before moving to the next question.

# **15 Advanced Redux Saga Interview Questions – Answers**

These questions are particularly relevant for a Senior React Developer interview. Below are practical explanations, real-world scenarios, and code examples.

## **1. How would you prevent duplicate API calls when multiple components dispatch the same Saga action?**

**Scenario:** Header, Profile, and Account Summary components all request the same customer details.

**Answer:**

I would implement request deduplication using a combination of Redux state and Saga logic.

Before making an API request, check whether:

* Customer data is already available.
* A request for the same customer is already in progress.
* The cached data is still valid.

Example:

```javascript
import { call, put, select, takeEvery } from 'redux-saga/effects';

function* fetchCustomerSaga(action) {
  const customerId = action.payload;

  const customer = yield select(
    state => state.customers.byId[customerId]
  );

  const loading = yield select(
    state => state.customers.loadingById[customerId]
  );

  if (customer || loading) return;

  try {
    yield put({
      type: 'CUSTOMER_LOADING',
      payload: customerId,
    });

    const response = yield call(
      api.get,
      `/customers/${customerId}`
    );

    yield put({
      type: 'CUSTOMER_SUCCESS',
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: 'CUSTOMER_FAILURE',
      payload: {
        customerId,
        message: 'Unable to fetch customer',
      },
    });
  }
}
```

**Senior-level point:** The loading check and request registration must be coordinated carefully. A plain `takeEvery` worker can allow two workers to pass the loading check before either updates Redux state. For robust deduplication, use a centralized in-flight request registry or a keyed request coordinator.

## **2. How would you implement API request deduplication in Redux Saga?**

**Answer:**

I would maintain an in-flight request registry using a `Map`, where the key identifies the API request.

```javascript
const inFlightRequests = new Map();

function* fetchCustomer(action) {
  const customerId = action.payload;

  if (inFlightRequests.has(customerId)) {
    return;
  }

  inFlightRequests.set(customerId, true);

  try {
    const response = yield call(
      api.get,
      `/customers/${customerId}`
    );

    yield put({
      type: 'CUSTOMER_SUCCESS',
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: 'CUSTOMER_FAILURE',
      payload: error.message,
    });
  } finally {
    inFlightRequests.delete(customerId);
  }
}
```

**Important:** This simple example prevents duplicate requests but does not let multiple consumers await the same result. A production implementation should coordinate subscribers or use a query cache such as RTK Query or TanStack Query.

## **3. What is the difference between&#x20;**`fork`**,&#x20;**`spawn`**, and&#x20;**`call`**?**

| Effect  | Behaviour                                           | Use case                                   |
| ------- | --------------------------------------------------- | ------------------------------------------ |
| `call`  | Blocking; waits for the function or Saga to finish. | API requests and dependent operations.     |
| `fork`  | Non-blocking; creates a cancellable attached task.  | Background tasks managed by a parent Saga. |
| `spawn` | Non-blocking; creates a detached task.              | Independent background processes.          |

Example:

```javascript
import { call, fork, spawn } from 'redux-saga/effects';

function* workerSaga() {
  console.log('Worker started');
}

function* rootSaga() {
  // Waits until worker finishes
  yield call(workerSaga);

  // Starts worker without waiting
  yield fork(workerSaga);

  // Starts independent detached worker
  yield spawn(workerSaga);
}
```

**Interview tip:**

* `call` = wait.
* `fork` = start and manage.
* `spawn` = start independently.

A forked task's errors can propagate to its parent and its cancellation is linked to the parent task. A spawned task is detached from that parent lifecycle.

## **4. How would you implement parallel API calls using&#x20;**`all`**?**

**Scenario:** A banking dashboard needs customer details, account balances, and transaction history.

These APIs are independent, so they can execute simultaneously.

```javascript
import { all, call, put } from 'redux-saga/effects';

function* fetchDashboard() {
  try {
    const [customer, accounts, transactions] = yield all([
      call(api.get, '/customer'),
      call(api.get, '/accounts'),
      call(api.get, '/transactions'),
    ]);

    yield put({
      type: 'DASHBOARD_SUCCESS',
      payload: {
        customer: customer.data,
        accounts: accounts.data,
        transactions: transactions.data,
      },
    });
  } catch (error) {
    yield put({
      type: 'DASHBOARD_FAILURE',
      payload: error.message,
    });
  }
}
```

**Benefits:**

* Reduces total waiting time.
* Executes independent API calls concurrently.
* Makes the code easier to maintain.

**Senior-level point:** If one request fails, the normal `all` effect rejects and cancels the other running Saga effects. If individual widgets should succeed or fail independently, catch errors inside each worker instead.

## **5. How would you implement dependent API calls using&#x20;**`call`**?**

**Scenario:**

1. Fetch customer details.
2. Get the customer ID from the response.
3. Fetch the customer's accounts.
4. Fetch transactions for the selected account.

```javascript
function* fetchCustomerDetails() {
  try {
    const customerResponse = yield call(
      api.get,
      '/customer'
    );

    const customerId = customerResponse.data.id;

    const accountResponse = yield call(
      api.get,
      `/accounts/${customerId}`
    );

    const accountId = accountResponse.data[0].id;

    const transactionResponse = yield call(
      api.get,
      `/transactions/${accountId}`
    );

    yield put({
      type: 'CUSTOMER_DETAILS_SUCCESS',
      payload: {
        customer: customerResponse.data,
        accounts: accountResponse.data,
        transactions: transactionResponse.data,
      },
    });
  } catch (error) {
    yield put({
      type: 'CUSTOMER_DETAILS_FAILURE',
      payload: error.message,
    });
  }
}
```

**Key difference:**

* Parallel API calls: use `all`.
* Dependent API calls: use sequential `call`.

## **6. How would you handle pagination and infinite scrolling using Redux Saga?**

**Scenario:** A transaction history page loads 20 records initially and fetches more when the user scrolls.

```javascript
function* fetchTransactions(action) {
  const { page } = action.payload;

  try {
    const response = yield call(
      api.get,
      `/transactions?page=${page}&limit=20`
    );

    yield put({
      type: 'TRANSACTIONS_SUCCESS',
      payload: {
        items: response.data.items,
        page,
        hasMore: response.data.hasMore,
      },
    });
  } catch (error) {
    yield put({
      type: 'TRANSACTIONS_FAILURE',
      payload: error.message,
    });
  }
}
```

Reducer:

```javascript
const initialState = {
  items: [],
  page: 1,
  hasMore: true,
  loading: false,
};

function transactionReducer(state = initialState, action) {
  switch (action.type) {
    case 'TRANSACTIONS_REQUEST':
      return { ...state, loading: true };

    case 'TRANSACTIONS_SUCCESS':
      return {
        ...state,
        loading: false,
        items: [...state.items, ...action.payload.items],
        page: action.payload.page,
        hasMore: action.payload.hasMore,
      };

    case 'TRANSACTIONS_FAILURE':
      return { ...state, loading: false };

    default:
      return state;
  }
}
```

**Important considerations:**

* Prevent duplicate page requests.
* Track the current page.
* Stop requesting when `hasMore` is false.
* Avoid appending the same records twice.
* Consider virtual scrolling for large lists.

## **7. How would you implement optimistic updates with rollback?**

**Scenario:** A user updates their profile name. Instead of waiting for the API, update the UI immediately.

If the API fails, restore the previous value.

```javascript
function* updateProfileSaga(action) {
  const { userId, newName } = action.payload;

  const previousProfile = yield select(
    state => state.profile.data
  );

  try {
    yield put({
      type: 'PROFILE_OPTIMISTIC_UPDATE',
      payload: { name: newName },
    });

    yield call(
      api.put,
      `/profile/${userId}`,
      { name: newName }
    );

    yield put({
      type: 'PROFILE_UPDATE_SUCCESS',
    });
  } catch (error) {
    yield put({
      type: 'PROFILE_ROLLBACK',
      payload: previousProfile,
    });
  }
}
```

**Interview explanation:**

Optimistic updates improve perceived performance because the UI responds immediately. Rollback restores the previous state if the server rejects the update.

**Production consideration:** For concurrent updates, use mutation IDs or version numbers. Blindly restoring an old snapshot can overwrite a newer successful update.

## **8. How would you prevent an older API response from overwriting newer Redux state?**

**Scenario:**

A user searches for:

* `John`
* `John Smith`
* `John Smith Banking`

The first request completes last and overwrites the latest search results.

**Solution:** Use `takeLatest` and cancellation.

```javascript
import { takeLatest, call, put } from 'redux-saga/effects';

function* searchCustomerSaga(action) {
  try {
    const response = yield call(
      api.get,
      `/customers?q=${encodeURIComponent(action.payload)}`
    );

    yield put({
      type: 'SEARCH_SUCCESS',
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: 'SEARCH_FAILURE',
      payload: error.message,
    });
  }
}

function* rootSaga() {
  yield takeLatest(
    'SEARCH_REQUEST',
    searchCustomerSaga
  );
}
```

For stronger protection, use a request ID:

```javascript
case 'SEARCH_SUCCESS':
  if (action.meta.requestId !== state.currentRequestId) {
    return state;
  }

  return {
    ...state,
    results: action.payload,
  };
```

**Important:** `takeLatest` cancels the previous Saga task. Connect Saga cancellation to an `AbortController` to cancel the actual HTTP request too.

## **9. How would you implement polling with Saga and stop it when the user navigates away?**

**Scenario:** A banking dashboard checks transaction status every five seconds.

```javascript
import {
  call,
  put,
  delay,
  take,
  fork,
  cancel,
} from 'redux-saga/effects';

function* pollTransactions() {
  try {
    while (true) {
      const response = yield call(
        api.get,
        '/transactions/status'
      );

      yield put({
        type: 'TRANSACTION_STATUS_SUCCESS',
        payload: response.data,
      });

      yield delay(5000);
    }
  } finally {
    console.log('Polling stopped');
  }
}

function* watchPolling() {
  while (true) {
    yield take('START_POLLING');

    const task = yield fork(pollTransactions);

    yield take('STOP_POLLING');

    yield cancel(task);
  }
}
```

**Benefits:**

* Avoids unnecessary background requests.
* Prevents polling after leaving the page.
* Gives control over starting and stopping polling.

For production, also consider request cancellation, polling failures, exponential backoff, and preventing multiple polling tasks from starting.

## **10. How would you handle WebSocket connections using Redux Saga?**

**Scenario:** A trading dashboard receives live stock prices.

Redux Saga can manage the WebSocket lifecycle.

```javascript
import {
  eventChannel,
} from 'redux-saga';

import {
  call,
  put,
  take,
  fork,
  cancel,
} from 'redux-saga/effects';

function createSocketChannel(socket) {
  return eventChannel(emit => {
    socket.onmessage = event => {
      emit(JSON.parse(event.data));
    };

    socket.onerror = error => {
      emit({ type: 'SOCKET_ERROR', error: true });
    };

    return () => socket.close();
  });
}

function* watchSocket() {
  const socket = new WebSocket(
    'wss://example.com/prices'
  );

  const channel = yield call(
    createSocketChannel,
    socket
  );

  try {
    while (true) {
      const message = yield take(channel);

      yield put({
        type: 'PRICE_UPDATE',
        payload: message,
      });
    }
  } finally {
    channel.close();
  }
}
```

**Interview points:**

* `eventChannel` connects external event sources to Redux Saga.
* Saga listens to incoming messages.
* `put` updates Redux state.
* Channel cleanup closes the connection.

Production implementations should also handle reconnection, heartbeat/ping-pong, authentication expiry, and subscription cleanup.

## **11. What happens if a Saga worker throws an uncaught exception?**

**Answer:**

If a worker throws an error and does not catch it:

* The current Saga task fails.
* With an attached `fork`, the error can propagate to the parent Saga and cancel its attached tasks.
* With `spawn`, the task is detached from the parent.
* An uncaught error in the root Saga can terminate the root task.

**Solution:** Use `try/catch` inside workers and implement a root-level supervisor for critical long-running tasks.

```javascript
function* safeWorker() {
  try {
    yield call(api.get, '/users');
  } catch (error) {
    yield put({
      type: 'API_FAILURE',
      payload: {
        message: 'Something went wrong',
      },
    });
  }
}
```

## **12. How would you test a Saga without making actual API requests?**

**Answer:**

Use generator step testing or integration testing with mocked HTTP requests.

Example using Jest:

```javascript
import { call, put } from 'redux-saga/effects';
import { api } from './api';

function* fetchUsersSaga() {
  try {
    const response = yield call(api.get, '/users');

    yield put({
      type: 'FETCH_USERS_SUCCESS',
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: 'FETCH_USERS_FAILURE',
      payload: error.message,
    });
  }
}

test('fetchUsersSaga calls API', () => {
  const generator = fetchUsersSaga();

  expect(generator.next().value).toEqual(
    call(api.get, '/users')
  );

  const mockResponse = {
    data: [{ id: 1, name: 'John' }],
  };

  expect(
    generator.next(mockResponse).value
  ).toEqual(
    put({
      type: 'FETCH_USERS_SUCCESS',
      payload: mockResponse.data,
    })
  );

  expect(generator.next().done).toBe(true);
});
```

Other testing tools:

* Jest
* React Testing Library
* MSW (Mock Service Worker)
* `runSaga` for executing Saga tasks in tests

**Senior-level point:** Generator tests verify the effects yielded by the Saga. Integration tests with MSW verify the complete behavior without depending on a real backend.

## **13. How would you coordinate token refresh across multiple browser tabs?**

**Scenario:** A user opens the banking application in three tabs. The access token expires, and all three tabs receive a 401 response.

**Problem:** All tabs might independently call the refresh API.

**Solution:**

1. Use a shared refresh coordination mechanism.
2. Use `BroadcastChannel` to communicate authentication status between tabs.
3. Use Web Locks or another cross-tab locking mechanism where supported.
4. Allow only one tab to refresh at a time.
5. Notify other tabs when refresh succeeds or fails.
6. Retry their pending requests after successful refresh.

Example communication:

```javascript
const authChannel = new BroadcastChannel('auth');

authChannel.postMessage({
  type: 'TOKEN_REFRESHED',
});

authChannel.onmessage = event => {
  if (event.data.type === 'TOKEN_REFRESHED') {
    console.log('Another tab refreshed authentication');
  }
};
```

**Security point:** Avoid broadcasting access tokens unnecessarily. With an HttpOnly cookie-based session, tabs can coordinate refresh completion without exposing tokens to JavaScript messages. Server-side refresh-token rotation and reuse detection are also important.

## **14. How would you prevent duplicate payment submissions?**

**Scenario:** A customer clicks the Pay button multiple times because the API response is slow.

**Solution:**

Use frontend button disabling, Saga concurrency control, and backend idempotency.

React:

```javascript
<button
  disabled={loading}
  onClick={() => dispatch({
    type: 'PAYMENT_REQUEST',
    payload: paymentData,
  })}
>
  {loading ? 'Processing...' : 'Pay Now'}
</button>
```

Saga:

```javascript
import { takeLeading, call, put } from 'redux-saga/effects';

function* paymentSaga(action) {
  try {
    const response = yield call(
      api.post,
      '/payments',
      action.payload
    );

    yield put({
      type: 'PAYMENT_SUCCESS',
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: 'PAYMENT_FAILURE',
      payload: error.message,
    });
  }
}

function* rootSaga() {
  yield takeLeading('PAYMENT_REQUEST', paymentSaga);
}
```

**Most important:** Frontend protection alone is not enough. The backend must support idempotency keys so duplicate submissions cannot create duplicate payments.

```javascript
api.post('/payments', paymentData, {
  headers: {
    'Idempotency-Key': paymentRequestId,
  },
});
```

Use the same key when retrying the same logical payment. Do not generate a new key for every retry.

## **15. When would you choose Redux Toolkit Query or TanStack Query instead of Redux Saga?**

**Answer:**

I would choose based on the application's requirements.

| Requirement                           | Recommended tool           |
| ------------------------------------- | -------------------------- |
| API fetching and caching              | RTK Query / TanStack Query |
| Server-state synchronization          | RTK Query / TanStack Query |
| Cache invalidation                    | RTK Query / TanStack Query |
| Complex background workflows          | Redux Saga                 |
| WebSocket orchestration               | Redux Saga                 |
| Complex multi-step business processes | Redux Saga                 |
| API retries and request lifecycle     | RTK Query / TanStack Query |
| Global client-side state              | Redux Toolkit              |

**My senior-level approach:**

* Use Redux Toolkit for global client-side state.
* Use RTK Query or TanStack Query for server state.
* Use Redux Saga when the application needs complex side-effect orchestration, such as multi-step banking workflows, WebSocket coordination, or long-running background processes.

Redux Saga is not automatically the best choice for every API integration. For standard CRUD applications, RTK Query or TanStack Query often requires less boilerplate.

## **5. Important topics to revise before the interview**

**Redux Saga effects**

`call`, `put`, `take`, `takeEvery`, `takeLatest`, `takeLeading`, `fork`, `spawn`, `cancel`, `select`, `all`, `race`, `delay`, `cancelled`, `retry`, `eventChannel`.

**Real-world architecture**

* Request deduplication
* API cancellation
* Token refresh queues
* Error normalization
* Optimistic updates
* Pagination
* Polling
* WebSocket integration
* Idempotency
* Cross-tab authentication

  **Testing and performance**
* Jest
* React Testing Library
* MSW
* Redux DevTools
* Memoized selectors
* Race-condition handling

**My recommendation:** For a senior React interview, don't just memorize Saga effects. Be ready to explain why you would choose `takeLatest` instead of `takeEvery`, how you cancel the underlying HTTP request, and when you would avoid Redux Saga altogether.

## **Senior React Interview – Solution**

I would solve this using **Redux Saga request deduplication + centralized Redux state + customer ID-based caching**.

Instead of allowing every component to make an independent API call, I would maintain customer information in one Redux store and let all components read from that shared state.

### **1. Prevent duplicate API calls**

I would use a centralized Saga worker with an in-flight request registry.

The registry tracks which customer IDs are currently being fetched.

* If the customer data is already available, don't call the API again.
* If a request for the same customer ID is already in progress, don't start another request.
* Otherwise, make the API call.

### **2. Redux state structure**

I would maintain customer data by ID.

```javascript
const initialState = {
  customers: {
    byId: {},
    loadingById: {},
    errorById: {},
  },
};
```

This makes it easy to cache multiple customers independently.

### **3. Redux Saga implementation**

```javascript
import { call, put, select, takeEvery } from 'redux-saga/effects';
import { api } from './api';

const inFlightRequests = new Map();

function* fetchCustomerSaga(action) {
  const customerId = action.payload;

  // Check whether customer data already exists
  const customer = yield select(
    state => state.customers.byId[customerId]
  );

  if (customer) return;

  // Prevent duplicate requests
  if (inFlightRequests.has(customerId)) return;

  inFlightRequests.set(customerId, true);

  try {
    yield put({
      type: 'CUSTOMER_LOADING',
      payload: customerId,
    });

    const response = yield call(
      api.get,
      `/customers/${customerId}`
    );

    yield put({
      type: 'CUSTOMER_SUCCESS',
      payload: {
        customerId,
        data: response.data,
      },
    });

  } catch (error) {
    yield put({
      type: 'CUSTOMER_FAILURE',
      payload: {
        customerId,
        message: error.response?.data?.message ||
          'Unable to fetch customer details',
      },
    });

  } finally {
    inFlightRequests.delete(customerId);
  }
}

export function* customerSaga() {
  yield takeEvery(
    'FETCH_CUSTOMER_REQUEST',
    fetchCustomerSaga
  );
}
```

**Important senior-level correction:** This example demonstrates the concept, but a simple `Map` that skips duplicate requests does not make the second component wait for the first request. In a production implementation, I would use a centralized request coordinator or a cache such as RTK Query so all consumers can share the same in-flight result. Also, the in-flight registration must be atomic with respect to other Saga workers; avoid relying on a Redux loading update alone.

### **4. Reducer implementation**

```javascript
const initialState = {
  byId: {},
  loadingById: {},
  errorById: {},
};

function customerReducer(state = initialState, action) {
  switch (action.type) {
    case 'CUSTOMER_LOADING':
      return {
        ...state,
        loadingById: {
          ...state.loadingById,
          [action.payload]: true,
        },
        errorById: {
          ...state.errorById,
          [action.payload]: null,
        },
      };

    case 'CUSTOMER_SUCCESS': {
      const { customerId, data } = action.payload;

      return {
        ...state,
        byId: {
          ...state.byId,
          [customerId]: data,
        },
        loadingById: {
          ...state.loadingById,
          [customerId]: false,
        },
      };
    }

    case 'CUSTOMER_FAILURE': {
      const { customerId, message } = action.payload;

      return {
        ...state,
        loadingById: {
          ...state.loadingById,
          [customerId]: false,
        },
        errorById: {
          ...state.errorById,
          [customerId]: message,
        },
      };
    }

    default:
      return state;
  }
}
```

### **5. Share API response across components**

All three components read from the same Redux store.

**Header component**

```javascript
const customer = useSelector(
  state => state.customers.byId[customerId]
);
```

**Profile component**

```javascript
const customer = useSelector(
  state => state.customers.byId[customerId]
);
```

**Account Summary component**

```javascript
const customer = useSelector(
  state => state.customers.byId[customerId]
);
```

Each component dispatches the same request action, but the shared cache and request coordinator prevent unnecessary API calls.

### **6. Handle loading and error states**

```javascript
const loading = useSelector(
  state => state.customers.loadingById[customerId]
);

const error = useSelector(
  state => state.customers.errorById[customerId]
);
```

Rendering:

```javascript
if (loading) return <p>Loading customer...</p>;

if (error) return <p>{error}</p>;

if (!customer) return null;

return <h2>{customer.name}</h2>;
```

In a real dashboard, I would also consider keeping previously fetched customer data visible while refreshing it.

### **7. What if customer ID changes?**

Suppose the user switches from customer ID `101` to `102`.

I would dispatch the request with the new ID.

```javascript
useEffect(() => {
  dispatch({
    type: 'FETCH_CUSTOMER_REQUEST',
    payload: customerId,
  });
}, [customerId, dispatch]);
```

The Saga checks the cache for customer `102`.

* If cached, use existing data.
* If already loading, share the in-flight request.
* Otherwise, make a new API request.

Because data is stored by customer ID, the response for customer `101` cannot overwrite customer `102`'s record.

## **8. Ideal senior-level interview conclusion**

A strong way to explain the solution in an interview:

> I would avoid making API calls independently from each component. Instead, I would centralize API orchestration using Redux Saga and maintain customer information in a normalized Redux store using customer ID as the key.
>
> I would implement request deduplication using an in-flight request registry, cache successful responses, and maintain loading and error states per customer ID.
>
> All components would subscribe to the same Redux state using `useSelector`, so they receive the same customer data without making duplicate requests.
>
> If the customer ID changes, I would check the cache for the new ID and fetch only if the data is not already available.
>
> For production, I would also consider RTK Query because it provides request deduplication, caching, subscriptions, and cache invalidation out of the box.

## **9. Follow-up interview question**

Advanced scenario

Suppose three components dispatch `FETCH_CUSTOMER_REQUEST` for customer ID `101`.

Your Saga uses `takeEvery`, and the first request is still running.

**How would you ensure that all three components receive the result of the same API request instead of simply ignoring the second and third actions?**

This is the key difference between **preventing duplicate requests** and **sharing an in-flight request**.

The best solution is to implement **in-flight request deduplication with a shared Promise registry**.

Instead of ignoring the second and third requests, all three components should use the result of the same API request.

## **1. Approach**

Maintain a JavaScript `Map` where:

* Key = Customer ID.
* Value = Promise representing the ongoing API request.

When three components request customer `101`:

1. First request creates an API Promise and stores it in the Map.
2. Second request finds the existing Promise and waits for it.
3. Third request also finds the same Promise and waits for it.
4. When the API responds, all three Saga workers receive the same result.
5. Remove the Promise from the Map after completion.

## **2. Implementation using Redux Saga + Axios**

**customerService.js**

```javascript
import { api } from './api';

const inFlightRequests = new Map();

export function fetchCustomer(customerId) {
  // Return existing Promise if request is already running
  if (inFlightRequests.has(customerId)) {
    return inFlightRequests.get(customerId);
  }

  // Create a new API request
  const request = api
    .get(`/customers/${customerId}`)
    .then(response => response.data)
    .finally(() => {
      inFlightRequests.delete(customerId);
    });

  // Store Promise
  inFlightRequests.set(customerId, request);

  return request;
}
```

**customerSaga.js**

```javascript
import { call, put, takeEvery } from 'redux-saga/effects';
import { fetchCustomer } from './customerService';

function* handleFetchCustomer(action) {
  const customerId = action.payload;

  try {
    const customer = yield call(
      fetchCustomer,
      customerId
    );

    yield put({
      type: 'CUSTOMER_SUCCESS',
      payload: {
        customerId,
        data: customer,
      },
    });

  } catch (error) {
    yield put({
      type: 'CUSTOMER_FAILURE',
      payload: {
        customerId,
        message: error.message,
      },
    });
  }
}

export function* customerSaga() {
  yield takeEvery(
    'FETCH_CUSTOMER_REQUEST',
    handleFetchCustomer
  );
}
```

## **3. How does it work?**

**Three components request customer 101**

**Header**

Request 101

**Profile**

Request 101

**Account**

Request 101

**Shared Promise Registry**

Map.get(101)

One API request

**Axios GET /customers/101**

Backend called once

**Header**

Same result

**Profile**

Same result

**Account**

Same result

## **4. Important senior-level considerations**

* **Promise cleanup:** Use `finally()` so failed requests are also removed from the registry.
* **Caching:** Store successful responses in Redux so future requests don't need another API call.
* **Errors:** All waiting workers receive the same rejection and can dispatch failure actions.
* **Request identity:** Include relevant parameters in the registry key, not just customer ID, if filters or permissions change the response.
* **Cancellation:** One component unmounting should not cancel the shared request while other components still need it. Shared requests require subscriber-aware cancellation.
* **Freshness:** Add a cache expiration or invalidation strategy so outdated customer data isn't reused indefinitely.

**One important distinction:** This implementation shares the HTTP Promise, but each Saga worker still dispatches its own success action. In a refined design, I would centralize the success/failure dispatch in the request coordinator or use a shared cache to avoid redundant Redux actions.

## **5. Next senior-level interview question**

**Scenario:**

Three components share the same customer API request. The Profile component unmounts while the API is still running, but Header and Account Summary are still mounted.

**How would you implement cancellation so that the API request is aborted only when all three components have stopped needing the data?**

This tests shared-request lifecycle management, reference counting, and `AbortController` integration with Redux Saga.

Scenario:

Three components share the same customer API request. The Profile component unmounts while the API is still running, but Header and Account Summary are still mounted.

How would you implement cancellation so that the API request is aborted only when all three components have stopped needing the data?

This tests shared-request lifecycle management, reference counting, and AbortController integration with Redux Saga.

I would implement **shared request deduplication + a single retry sequence + reference counting + AbortController**.

The most important design decision is that retries must belong to the shared API request, not to individual components.

If three components share one request, they must also share one retry sequence.

## **1. Expected behaviour**

Suppose three components request customer `101`, and the API returns HTTP 503.

**Shared customer request: 101**

**Header**

Subscriber

**Profile**

Subscriber

**Account**

Subscriber

**One shared request manager**

3 subscribers · 1 retry sequence

**Exponential backoff**

Attempt 1 → 503

Wait 1s → Attempt 2

Wait 2s → Attempt 3

Wait 4s → Attempt 4

**One final result**

Delivered to all remaining subscribers

## **2. Implement a shared request manager**

I would maintain a `Map` containing:

* Customer ID.
* Shared Promise.
* AbortController.
* Subscriber count.
* Request lifecycle.

The retry sequence runs inside the shared request, not inside each Saga worker.

**customerService.js**

```javascript
import { api } from './api';

const requests = new Map();

const MAX_RETRIES = 3;
const BASE_DELAY = 1000;

function isRetryable(error) {
  const status = error.response?.status;

  return (
    !error.response || 
    [408, 429, 500, 502, 503, 504].includes(status)
  );
}

function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new Error('Request cancelled'));
      return;
    }

    const timer = setTimeout(() => {
      cleanup();
      resolve();
    }, ms);

    function onAbort() {
      clearTimeout(timer);
      cleanup();
      reject(new Error('Request cancelled'));
    }

    function cleanup() {
      signal.removeEventListener('abort', onAbort);
    }

    signal.addEventListener('abort', onAbort, {
      once: true,
    });
  });
}

async function fetchWithRetry(customerId, signal) {
  for (let attempt = 0; ; attempt++) {
    if (signal.aborted) {
      throw new Error('Request cancelled');
    }

    try {
      const response = await api.get(
        `/customers/${customerId}`,
        { signal }
      );

      return response.data;

    } catch (error) {
      if (
        signal.aborted ||
        attempt >= MAX_RETRIES ||
        !isRetryable(error)
      ) {
        throw error;
      }

      const backoff = BASE_DELAY * 2 ** attempt;

      // Add jitter to avoid synchronized retries.
      const jitter = Math.random() * 300;

      await sleep(backoff + jitter, signal);
    }
  }
}

export function acquireCustomer(customerId) {
  let entry = requests.get(customerId);

  if (!entry) {
    const controller = new AbortController();

    entry = {
      controller,
      subscribers: 0,
      promise: null,
    };

    requests.set(customerId, entry);

    entry.promise = fetchWithRetry(
      customerId,
      controller.signal
    ).finally(() => {
      if (requests.get(customerId) === entry) {
        requests.delete(customerId);
      }
    });
  }

  entry.subscribers++;

  let released = false;

  return {
    promise: entry.promise,

    release() {
      if (released) return;
      released = true;

      entry.subscribers--;

      if (
        entry.subscribers === 0 &&
        requests.get(customerId) === entry
      ) {
        // Abort current API request or backoff delay.
        entry.controller.abort();
      }
    },
  };
}
```

### **How exponential backoff works**

Example with 1-second base delay, excluding jitter.

| Attempt | Result        | Delay before next attempt |
| ------- | ------------- | ------------------------- |
| 1       | 503           | 1 second                  |
| 2       | 503           | 2 seconds                 |
| 3       | 503           | 4 seconds                 |
| 4       | Final failure | Stop                      |

This means one initial request and up to three retries.

Note that `429` may include a `Retry-After` header. In production, I would respect that server-provided delay instead of blindly applying exponential backoff.

## **3. Connect the shared request to Redux Saga**

Each Saga worker subscribes to the shared Promise.

```javascript
import {
  call,
  put,
  cancelled,
} from 'redux-saga/effects';

import { acquireCustomer } from './customerService';

function* fetchCustomerWorker(action) {
  const customerId = action.payload.customerId;

  const subscription = yield call(
    acquireCustomer,
    customerId
  );

  try {
    yield put({
      type: 'CUSTOMER_LOADING',
      payload: customerId,
    });

    const customer = yield call(
      () => subscription.promise
    );

    yield put({
      type: 'CUSTOMER_SUCCESS',
      payload: {
        customerId,
        data: customer,
      },
    });

  } catch (error) {
    if (!subscription.controllerAborted) {
      yield put({
        type: 'CUSTOMER_FAILURE',
        payload: {
          customerId,
          message: error.message,
        },
      });
    }
  } finally {
    subscription.release();
  }
}
```

The important lifecycle is:

* Three Saga workers acquire the same Promise.
* All three wait for the same result.
* Each worker releases its subscription when finished or cancelled.
* Only the last release aborts the shared request.

The example above illustrates the Saga integration; the `controllerAborted` property would need to be exposed by the service if used. A more reliable implementation uses a dedicated cancellation error type or checks the shared signal.

## **4. Cancel a subscription when a component unmounts**

Each component should have a unique subscription ID.

```javascript
useEffect(() => {
  const subscriptionId = crypto.randomUUID();

  dispatch({
    type: 'FETCH_CUSTOMER_REQUEST',
    payload: {
      customerId,
      subscriptionId,
    },
  });

  return () => {
    dispatch({
      type: 'CANCEL_CUSTOMER_SUBSCRIPTION',
      payload: { subscriptionId },
    });
  };
}, [customerId, dispatch]);
```

The Saga watcher maintains a map of running tasks by subscription ID and cancels the matching worker when it receives `CANCEL_CUSTOMER_SUBSCRIPTION`.

Conceptually:

```javascript
const subscriptionTasks = new Map();

// On request:
const task = yield fork(fetchCustomerWorker, action);
subscriptionTasks.set(subscriptionId, task);

// On unsubscribe:
const task = subscriptionTasks.get(subscriptionId);

if (task) {
  yield cancel(task);
  subscriptionTasks.delete(subscriptionId);
}
```

The worker's `finally` block releases its shared subscription.

**Important:** This watcher is illustrative; production code should also remove completed tasks from the registry and handle cancellation actions arriving before task registration.

## **5. How each requirement is satisfied**

| Requirement                   | Solution                                                               |
| ----------------------------- | ---------------------------------------------------------------------- |
| One retry sequence            | Retry logic lives in the shared request Promise.                       |
| All components receive result | All Saga workers await the same Promise.                               |
| Retry only retryable errors   | Check HTTP status and network errors.                                  |
| Stop when all unsubscribe     | Reference count reaches zero, then abort.                              |
| Don't abort prematurely       | Each worker releases only its own subscription.                        |
| Avoid stale registry entries  | Remove completed entries only if they still refer to the same request. |

## **6. Additional senior-level considerations**

For a real banking application, I would also implement:

1. **Request timeout:** Prevent requests from retrying indefinitely.
2. **Retry jitter:** Avoid multiple clients retrying at exactly the same time.
3. **Retry-After:** Respect server instructions for HTTP 429 and 503 when provided.
4. **Authentication:** Do not retry indefinitely on 401 or 403.
5. **Idempotency:** Be especially careful with retrying payment mutations; GET requests are generally safer to retry.
6. **Observability:** Log retry count, HTTP status, request ID, and final outcome.
7. **Cache invalidation:** Refresh customer data after profile or account updates.

## **7. Ideal interview answer**

> I would implement a centralized shared request manager using a Map keyed by customer ID.
>
> The first component creates the API request and starts the retry sequence. The other components subscribe to the same Promise, so they don't create additional requests or retry loops.
>
> I would implement exponential backoff with jitter, retrying only transient errors such as network failures, 502, 503, and 504, with a maximum retry count.
>
> Each component would have a unique subscription ID. When a component unmounts, its Saga task is cancelled and its subscription is released.
>
> I would maintain a reference count and abort the Axios request using AbortController only when the count reaches zero.
>
> This ensures one shared retry sequence, one API request at a time, and proper cancellation when no component needs the data.

## **8. Next interview question**

**Scenario: Customer switches accounts during retries**

Customer `101` is being fetched. The API returns 503, and the Saga waits for the next retry.

Before the retry happens, the user switches to customer `102`.

**How would you ensure that:**

1. The old customer `101` request is cancelled if nobody needs it anymore.
2. Customer `102` starts fetching immediately.
3. A late response for customer `101` cannot overwrite customer `102`'s data.
4. The shared request for customer `101` continues if another component still needs it?

This tests request isolation, cancellation, reference counting, and stale-response protection.

Scenario: Customer switches accounts during retries

Customer 101 is being fetched. The API returns 503, and the Saga waits for the next retry.

Before the retry happens, the user switches to customer 102.

How would you ensure that:

1. The old customer 101 request is cancelled if nobody needs it anymore.
2. Customer 102 starts fetching immediately.
3. A late response for customer 101 cannot overwrite customer 102's data.
4. The shared request for customer 101 continues if another component still needs it?
This tests request isolation, cancellation, reference counting, and stale-response protection.

I would implement a **centralized request scheduler** between Redux Saga and Axios.

Instead of allowing every customer card to call Axios directly, all requests go through the scheduler. The scheduler controls concurrency, priority, deduplication, and cancellation.

The architecture would look like this:

**100 Customer Cards**

Dispatch FETCH_CUSTOMER_REQUEST

**Redux Saga Request Coordinator**

Deduplication · Subscription tracking

**Priority Queue**

Visible cards

High priority

Off-screen cards

Normal priority

**Concurrency limiter**

# **5**

Maximum active Axios requests

**Axios API**

## **1. Maintain a centralized scheduler**

I would maintain these data structures:

```javascript
const MAX_CONCURRENT = 5;

const activeRequests = new Map();
const pendingQueue = [];

const requestRegistry = new Map();
```

* `activeRequests`: requests currently using one of the five slots.
* `pendingQueue`: requests waiting for a slot.
* `requestRegistry`: shared requests indexed by customer ID, for deduplication.

## **2. Priority-based queue**

Each request contains:

```javascript
{
  customerId: 101,
  priority: 1, // 1 = visible, 2 = background
  subscribers: new Set(),
  controller: new AbortController(),
  status: 'queued'
}
```

When a customer card becomes visible, it receives higher priority.

The scheduler always selects the highest-priority queued request first.

For requests with equal priority, use FIFO ordering so older requests are not unnecessarily delayed.

## **3. Scheduler execution**

A simplified implementation:

```javascript
function processQueue() {
  while (
    activeRequests.size < MAX_CONCURRENT &&
    pendingQueue.length > 0
  ) {
    // Highest priority first; FIFO for equal priority.
    pendingQueue.sort(
      (a, b) =>
        a.priority - b.priority ||
        a.createdAt - b.createdAt
    );

    const request = pendingQueue.shift();

    if (request.subscribers.size === 0) {
      continue;
    }

    executeRequest(request);
  }
}

async function executeRequest(request) {
  const { customerId, controller } = request;

  request.status = 'running';
  activeRequests.set(customerId, request);

  try {
    const response = await api.get(
      `/customers/${customerId}`,
      { signal: controller.signal }
    );

    notifySubscribers(request, {
      type: 'success',
      data: response.data
    });

  } catch (error) {
    if (!controller.signal.aborted) {
      notifySubscribers(request, {
        type: 'error',
        error
      });
    }
  } finally {
    activeRequests.delete(customerId);
    requestRegistry.delete(customerId);

    processQueue();
  }
}
```

The important rule is that a slot is released in `finally`, whether the request succeeds, fails, or is aborted.

This is a simplified scheduler; a production implementation must also handle request identity checks, retry lifecycle, queue updates, and race conditions.

## **4. Deduplicate requests**

Before creating a new request, check whether that customer already exists in the registry.

```javascript
function subscribeCustomer(customerId, subscriptionId, priority) {
  let request = requestRegistry.get(customerId);

  if (!request) {
    request = {
      customerId,
      priority,
      subscribers: new Set(),
      controller: new AbortController(),
      status: 'queued',
      createdAt: Date.now(),
    };

    requestRegistry.set(customerId, request);
    pendingQueue.push(request);
  } else {
    // Upgrade priority if a visible card joins.
    request.priority = Math.min(
      request.priority,
      priority
    );
  }

  request.subscribers.add(subscriptionId);

  processQueue();

  return () => unsubscribeCustomer(
    customerId,
    subscriptionId
  );
}
```

For example:

* Card A requests customer 101.
* Card B requests customer 101.
* Card C requests customer 102.

Only two API requests are created. Customer 101 has two subscribers sharing the same request.

## **5. Cancel requests when cards unmount**

The unsubscribe function handles both queued and running requests.

```javascript
function unsubscribeCustomer(customerId, subscriptionId) {
  const request = requestRegistry.get(customerId);

  if (!request) return;

  request.subscribers.delete(subscriptionId);

  // Other components still need this customer.
  if (request.subscribers.size > 0) return;

  if (request.status === 'queued') {
    const index = pendingQueue.indexOf(request);

    if (index !== -1) {
      pendingQueue.splice(index, 1);
    }

    requestRegistry.delete(customerId);
  }

  if (request.status === 'running') {
    request.controller.abort();
  }

  processQueue();
}
```

This gives us the required behavior:

| Situation                               | Action                 |
| --------------------------------------- | ---------------------- |
| Queued request loses all subscribers    | Remove from queue      |
| Running request loses all subscribers   | Abort Axios            |
| One of multiple subscribers leaves      | Continue request       |
| Another card requests the same customer | Reuse existing request |

## **6. Prioritize visible cards**

I would use the browser's `IntersectionObserver` to identify visible cards.

```javascript
useEffect(() => {
  const observer = new IntersectionObserver(([entry]) => {
    dispatch({
      type: entry.isIntersecting
        ? 'CUSTOMER_VISIBLE'
        : 'CUSTOMER_NOT_VISIBLE',
      payload: { customerId }
    });
  });

  observer.observe(cardRef.current);

  return () => observer.disconnect();
}, [customerId, dispatch]);
```

When a card becomes visible:

* Increase its request priority.
* If already queued, update its position.
* If already running, leave it running.

When it becomes invisible, lower its priority if it is still queued.

I would also use queue aging to prevent background requests from starving indefinitely.

## **7. Redux Saga integration**

React components should communicate with Saga through actions, rather than calling Axios directly.

```javascript
function* customerWorker(action) {
  const {
    customerId,
    subscriptionId,
    priority
  } = action.payload;

  const unsubscribe = yield call(
    subscribeCustomer,
    customerId,
    subscriptionId,
    priority
  );

  try {
    // The scheduler owns the request lifecycle
    // and publishes the result to Redux.
    yield take(
      event =>
        event.type === 'CUSTOMER_RESULT' &&
        event.payload.subscriptionId === subscriptionId
    );
  } finally {
    yield call(unsubscribe);
  }
}
```

This is illustrative: the scheduler needs a reliable event-delivery mechanism, such as an `eventChannel`, and must publish results to all active subscribers. Cancellation actions should cancel only the matching subscription's Saga task.

For a production implementation, I would also ensure:

* Each request has a unique request ID.
* Results are stored under `customers.byId[customerId]`.
* Old requests cannot delete newer registry entries.
* Retry attempts retain their concurrency slot, or explicitly release and reacquire it according to the scheduler's policy.
* A cancelled request never publishes a successful result after cancellation.

## **8. Final architecture**

**Request lifecycle**

1. **Subscribe**

   Card dispatches a customer request.
2. **Deduplicate**

   Reuse an existing request if the customer ID is already registered.
3. **Prioritize**

   Visible cards get higher priority in the queue.
4. **Schedule**

   Start requests only when fewer than five are active.
5. **Execute**

   Axios request runs with an AbortController.
6. **Release**

   On completion or cancellation, release the slot and process the next queued request.

**Senior-level interview answer:**

"I would implement a centralized request scheduler with a maximum concurrency of five. All customer requests would pass through this scheduler. I would maintain a priority queue for visible and background cards, and a request registry keyed by customer ID for deduplication.

Each request would maintain a subscriber set. When a component unmounts, it removes its subscription. If no subscribers remain, a queued request is removed or a running Axios request is aborted.

When a request completes, the scheduler releases its concurrency slot and starts the next eligible request. I would use request IDs and normalized Redux state to prevent stale responses, and queue aging to avoid starvation of background requests."

## **Next interview question – Retry and concurrency interaction**

**Scenario:** Five API requests are running. One request fails with HTTP 503 and needs to retry after two seconds. Meanwhile, 20 more requests are waiting in the queue.

Would you:

1. Keep the failed request's concurrency slot while waiting for retry?
2. Release the slot and re-enter the queue after two seconds?
3. Give the retry its original priority or lower priority?
4. Ensure the same customer does not have duplicate retry sequences?

Explain your design and the trade-offs.

I would choose **Option 2: Release the concurrency slot and re-enter the queue after the retry delay.**

This is generally better for a banking dashboard because a request waiting for two seconds should not block another customer request from using an available API slot.

## **1. Should we keep the concurrency slot?**

Recommended: Release the slot

Suppose five requests are running:

| Request      | Status          |
| ------------ | --------------- |
| Customer 101 | Failed with 503 |
| Customer 102 | Running         |
| Customer 103 | Running         |
| Customer 104 | Running         |
| Customer 105 | Running         |

Customer 101 needs to wait two seconds before retrying.

If we hold its slot, only four requests are actively using the API during that delay.

Instead:

1. Release customer 101's slot.
2. Schedule its retry for two seconds later.
3. Allow the next queued request to start immediately.
4. When the delay expires, put customer 101 back into the priority queue.

This improves throughput and resource utilization.

## **2. Retry queue architecture**

I would maintain three separate structures:

```javascript
const activeRequests = new Map();
const pendingQueue = [];
const retryTimers = new Map();

const MAX_CONCURRENT = 5;
```

* `activeRequests`: currently executing HTTP requests.
* `pendingQueue`: requests waiting for an available slot.
* `retryTimers`: requests waiting for their retry delay.

The request lifecycle becomes:

**API request**

**HTTP 503**

**Release concurrency slot**

**Wait 2 seconds**

Retry timer; no concurrency slot held

**Re-enter priority queue**

**Retry when a slot is available**

## **3. Retry implementation**

The scheduler should own the retry lifecycle rather than allowing each Saga worker to independently retry.

Here is a simplified example:

```javascript
async function executeRequest(request) {
  request.status = 'running';
  activeRequests.set(request.customerId, request);

  try {
    const response = await api.get(
      `/customers/${request.customerId}`,
      { signal: request.controller.signal }
    );

    publishSuccess(request, response.data);

  } catch (error) {
    if (request.controller.signal.aborted) {
      return;
    }

    if (isRetryable(error) && request.attempt < 3) {
      scheduleRetry(request, error);
    } else {
      publishFailure(request, error);
    }

  } finally {
    if (activeRequests.get(request.customerId) === request) {
      activeRequests.delete(request.customerId);
    }

    processQueue();
  }
}
```

Retry scheduling:

```javascript
function scheduleRetry(request) {
  request.attempt++;

  request.status = 'retry-waiting';

  const delay = 1000 * (2 ** (request.attempt - 1));

  const timer = setTimeout(() => {
    retryTimers.delete(request.customerId);

    if (request.subscribers.size === 0) {
      cleanupRequest(request);
      return;
    }

    request.status = 'queued';
    pendingQueue.push(request);

    processQueue();
  }, delay);

  retryTimers.set(request.customerId, timer);
}
```

For production, I would add jitter and respect the server's `Retry-After` header when present.

## **4. Should retry priority remain the same?**

My recommendation is to preserve the original priority, but add fairness.

For example:

| Request                       | Priority |
| ----------------------------- | -------- |
| Visible customer 101 retry    | High     |
| Visible customer 102          | High     |
| Background customer 103       | Normal   |
| Background customer 104 retry | Normal   |

A retry should not automatically become higher priority just because it failed.

I would use:

* Original priority as the baseline.
* FIFO ordering among equal priorities.
* Queue aging to prevent background requests from starving.
* Optional retry penalty if an endpoint is repeatedly failing.

For example, a visible card should generally remain more important than an off-screen card, even when the latter is retrying.

## **5. Prevent duplicate retry sequences**

This is particularly important.

Suppose three components request customer 101.

Without deduplication, all three could independently receive 503 and schedule three retries.

Instead, I would maintain one request entry:

```javascript
{
  customerId: 101,
  subscribers: new Set([
    'header',
    'profile',
    'account-summary'
  ]),
  attempt: 1,
  status: 'retry-waiting',
  retryTimer: null,
  controller: new AbortController()
}
```

All three components share this request entry and its retry lifecycle.

The scheduler must check the registry before creating another request:

```javascript
function getOrCreateRequest(customerId) {
  const existing = requestRegistry.get(customerId);

  if (existing) {
    return existing;
  }

  const request = createRequest(customerId);

  requestRegistry.set(customerId, request);

  return request;
}
```

When all subscribers unsubscribe:

```javascript
function cancelRequest(request) {
  if (request.subscribers.size > 0) return;

  clearTimeout(request.retryTimer);

  request.controller.abort();

  removeFromQueue(request);

  if (
    requestRegistry.get(request.customerId) === request
  ) {
    requestRegistry.delete(request.customerId);
  }
}
```

The same request entry must be reused throughout the retry lifecycle. A new subscription arriving during retry waiting should join that entry, not create another retry sequence.

## **6. Important production considerations**

| Concern                             | Solution                                   |
| ----------------------------------- | ------------------------------------------ |
| HTTP 503                            | Retry with exponential backoff             |
| HTTP 401                            | Handle authentication; don't blindly retry |
| HTTP 400                            | Normally don't retry                       |
| HTTP 429                            | Respect `Retry-After`                      |
| Network failure                     | Retry within a bounded policy              |
| All subscribers leave               | Cancel retry timer and request             |
| New subscriber arrives during retry | Join existing request                      |
| Old retry timer fires late          | Validate request identity and status       |
| Dashboard overload                  | Maximum five active requests               |

One important trade-off: releasing the slot during backoff improves throughput, but retries can compete with fresh requests. Priority and queue aging help balance this.

## **7. Ideal senior-level interview answer**

> I would release the concurrency slot immediately when an API request fails with a retryable error. I would schedule the retry using an exponential backoff timer and put the request back into the priority queue after the delay.
>
> I would not hold an active concurrency slot during the waiting period because that slot should be available for another customer request.
>
> I would preserve the original request priority, use FIFO ordering and queue aging for fairness, and maintain a centralized request registry keyed by customer ID.
>
> This ensures that multiple components requesting the same customer share one retry sequence. If all subscribers unsubscribe, I cancel the retry timer and abort any active HTTP request.
>
> This design gives us concurrency control, deduplication, cancellation, and fair scheduling.

## **Next interview question – Advanced scenario**

**Scenario: API rate limiting**

Your banking dashboard allows five concurrent requests. The backend starts returning HTTP 429 because its rate limit is 10 requests per second.

Even though your concurrency limit is five, you are still exceeding the backend's rate limit.

How would you implement:

1. Maximum five concurrent requests.
2. Maximum ten requests per second.
3. Respect `Retry-After` returned by the server.
4. Prevent all five workers from retrying simultaneously.
5. Ensure high-priority visible customer requests are handled fairly?

This tests the difference between **concurrency limiting and rate limiting**, a common senior-level architecture question.

I would implement **two independent controls in a centralized API scheduler**:

1. **Concurrency limiter:** Maximum 5 requests executing simultaneously.
2. **Rate limiter:** Maximum 10 requests starting within one second.

These solve different problems. A concurrency limit controls how many requests are in progress; a rate limit controls how frequently new requests are started.

## **1. Proposed architecture**

**Customer components**

Dispatch requests to Redux Saga

**Central request scheduler**

Deduplication + priority queue

**Concurrency limiter**

# **5**

Active requests

**Rate limiter**

# **10**

Starts per second

**Axios API**

A request can start only when both limits allow it.

## **2. Implement concurrency and rate limiting**

I would use a token-bucket or sliding-window rate limiter.

For this scenario, a sliding-window implementation is easy to explain:

```javascript
const MAX_CONCURRENT = 5;
const MAX_REQUESTS_PER_SECOND = 10;

let activeRequests = 0;
const requestStartTimes = [];

function canStartRequest() {
  const now = Date.now();

  // Keep only timestamps from the last second.
  while (
    requestStartTimes.length > 0 &&
    now - requestStartTimes[0] >= 1000
  ) {
    requestStartTimes.shift();
  }

  return (
    activeRequests < MAX_CONCURRENT &&
    requestStartTimes.length < MAX_REQUESTS_PER_SECOND
  );
}
```

Before starting Axios:

```javascript
async function executeRequest(request) {
  if (!canStartRequest()) return;

  activeRequests++;
  requestStartTimes.push(Date.now());

  try {
    const response = await api.get(
      `/customers/${request.customerId}`,
      { signal: request.controller.signal }
    );

    publishSuccess(request, response.data);

  } catch (error) {
    handleRequestError(request, error);

  } finally {
    activeRequests--;
    processQueue();
  }
}
```

The scheduler must reserve the concurrency slot and record the start timestamp synchronously before starting the request. That prevents multiple workers from passing the checks simultaneously.

In production, I would also use a single scheduler timer for the next eligible request rather than repeatedly polling.

## **3. Respect Retry-After for HTTP 429**

When the backend returns HTTP 429, it may provide:

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 3
```

This means the client should wait three seconds before retrying that request.

`Retry-After` can contain either:

* Delay in seconds.
* An HTTP date.

I would parse both:

```javascript
function getRetryAfterMs(error) {
  const value = error.response?.headers?.['retry-after'];

  if (!value) return null;

  const seconds = Number(value);

  if (Number.isFinite(seconds)) {
    return Math.max(0, seconds * 1000);
  }

  const date = Date.parse(value);

  if (!Number.isNaN(date)) {
    return Math.max(0, date - Date.now());
  }

  return null;
}
```

If the server returns a valid retry delay, I would use it rather than blindly applying my own backoff.

## **4. Prevent all five workers from retrying simultaneously**

This is where I would introduce a shared cooldown.

Suppose all five active requests receive 429 with a three-second retry delay.

I would not allow five independent timers to restart all five requests at exactly the same moment.

Instead, maintain:

```javascript
let rateLimitUntil = 0;
```

When receiving 429:

```javascript
function handleRateLimit(error) {
  const retryAfter = getRetryAfterMs(error);

  if (retryAfter !== null) {
    rateLimitUntil = Math.max(
      rateLimitUntil,
      Date.now() + retryAfter
    );
  }
}
```

The scheduler checks this shared cooldown before starting any request:

```javascript
function canStartRequest() {
  const now = Date.now();

  if (now < rateLimitUntil) {
    return false;
  }

  // Apply concurrency and sliding-window checks here.
  return (
    activeRequests < MAX_CONCURRENT &&
    getRecentRequestCount(now) < MAX_REQUESTS_PER_SECOND
  );
}
```

After the cooldown expires, the scheduler releases requests gradually according to the rate limiter, rather than restarting all five simultaneously.

I would also add randomized jitter to retry scheduling where appropriate, while never retrying earlier than the server's required `Retry-After` delay.

## **5. Prioritize visible customer cards fairly**

I would maintain two priority levels:

| Priority | Request type                |
| -------- | --------------------------- |
| High     | Visible customer cards      |
| Normal   | Background/off-screen cards |

The scheduler should:

1. Select visible requests first.
2. Use FIFO ordering within the same priority.
3. Apply queue aging to increase the priority of requests waiting too long.
4. Avoid allowing retries to jump ahead of every fresh request.
5. Preserve deduplication by customer ID.

For example:

```javascript
pendingQueue.sort((a, b) => {
  const priorityA =
    a.priority - getAgingBonus(a);

  const priorityB =
    b.priority - getAgingBonus(b);

  return (
    priorityA - priorityB ||
    a.createdAt - b.createdAt
  );
});
```

This is illustrative; in production, I would use a stable priority queue rather than sorting the entire queue on every scheduling cycle.

## **6. Complete scheduler decision**

Before executing any request, the scheduler checks:

```javascript
function shouldStartRequest() {
  return (
    activeRequests.size < 5 &&
    getRecentRequestCount(Date.now()) < 10 &&
    Date.now() >= rateLimitUntil
  );
}
```

Conceptual eligibility check; the actual scheduler must reserve the slot and rate-limit token atomically.

| Condition                              | Scheduler action            |
| -------------------------------------- | --------------------------- |
| 5 requests already active              | Wait for a slot             |
| 10 requests started in the last second | Wait for rate capacity      |
| Server cooldown active                 | Pause all new starts        |
| HTTP 429 received                      | Update shared cooldown      |
| Retry delay expires                    | Re-enter priority queue     |
| Subscriber count becomes zero          | Cancel queued/retry request |

## **7. Important senior-level consideration**

The rate limit may apply to:

* One API endpoint.
* One authenticated user.
* One API key.
* An entire organization.
* The backend globally.

Therefore, the limiter's scope must match the backend's actual rate-limit policy.

For example, if the backend allows 10 requests per second per API key, having a separate limiter in every browser tab can still exceed the limit.

In that case, coordination or rate limiting at a shared backend/API gateway is necessary. A browser-only scheduler cannot guarantee a global limit across multiple users or devices.

Also, five concurrent requests do not necessarily mean ten requests per second. If each request completes very quickly, the client can start many more than ten requests in one second without a rate limiter.

## **Ideal senior-level interview answer**

> I would implement a centralized scheduler with two independent mechanisms: a concurrency limiter and a rate limiter.
>
> The concurrency limiter allows a maximum of five active HTTP requests, while a sliding-window or token-bucket rate limiter allows a maximum of ten request starts per second.
>
> Whenever the backend returns HTTP 429, I would parse the Retry-After header and update a shared cooldown so all workers respect the server's rate limit.
>
> After the cooldown, requests would re-enter the priority queue instead of retrying simultaneously. I would use jitter, FIFO ordering, and queue aging to prevent retry storms and starvation.
>
> Finally, I would maintain a request registry keyed by customer ID so multiple components share one request and one retry lifecycle.

## **Next interview question – Distributed rate limiting**

**Scenario: Multiple browser tabs**

The banking dashboard is open in three browser tabs.

Each tab has its own scheduler configured for:

* Maximum 5 concurrent requests.
* Maximum 10 requests per second.

The backend rate limit is 10 requests per second per API key.

All three tabs are now sending requests, resulting in approximately 30 requests per second.

**How would you solve this?**

Consider:

1. Should each tab maintain its own rate limiter?
2. Would you use `BroadcastChannel` or `SharedWorker`?
3. How would you coordinate request tokens across tabs?
4. What happens if one tab closes unexpectedly?
5. Would you move rate limiting to the backend?

This is a strong senior-level question about distributed coordination and browser architecture.

I would solve this using **centralized rate limiting across browser tabs**, rather than allowing each tab to maintain an independent rate limiter.

Since the backend limit is **10 requests per second per API key**, all three tabs must share the same rate-limit budget.

My preferred production solution would be **backend/API gateway rate limiting**, with browser-side coordination as an optimization.

## **1. Why independent rate limiters fail**

Currently:

| Browser tab | Concurrent limit | Rate limit |
| ----------- | ---------------- | ---------- |
| Tab 1       | 5                | 10/sec     |
| Tab 2       | 5                | 10/sec     |
| Tab 3       | 5                | 10/sec     |
| **Total**   | **15**           | **30/sec** |

Problem

&#x20;The backend allows only 10 requests per second per API key.

The browser tabs do not know that they are sharing the same API key and rate-limit budget.

## **2. Proposed architecture**

I would introduce a shared coordinator.

**Tab 1**

Redux Saga

Local queue

**Tab 2**

Redux Saga

Local queue

**Tab 3**

Redux Saga

Local queue

**Shared rate-limit coordinator**

Shared request tokens · Coordination · Ownership

**Backend API Gateway**

# **10/sec**

Authoritative API-key rate limit

Each tab can still maintain its own maximum of five concurrent requests, but the shared coordinator controls the overall request-start rate.

## **3. BroadcastChannel vs SharedWorker**

There are two useful browser technologies.

[🔄 BroadcastChannel API in JavaScript & React: The Easiest Way to Sync Multiple Tabs | by Abdul Mufeed | Medium](https://images.openai.com/static-rsc-4/Wkj2YQzRAVD5CU01Q7uuJWDMaCKtZYgCkxyDdrdAU-5K6cZQa_kTtnD4t2Aem9_HF6Eicf-VvlCi6Ll289ruFHfM9oDbuDNdq9X6Tb9x34lDJriJVMOSQf1JHAzG_cBas8lej4jBLlt-e0CMwW_tUju-BeU9w2OuXL50OuYXELI?purpose=inline)

**BroadcastChannel API**

Allows multiple tabs from the same origin to exchange messages.

Example: Tab 1 broadcasts that it has consumed a rate-limit token.

[How we sped up Notion in the browser with WASM SQLite](https://images.openai.com/static-rsc-4/G-_47Rfz4JpPBL-kbIfSeU9Eas_6HV6B_Ok-4f2GB4vxFx_oj92Ena6aZG_yzNFDJOEqZKb38gQaeGmwtW5pjvitseVFUkQL4CgospeqkD76NqIhuF7-bV0N6WtRx36AYRzY1WkmV--AEa50OZcmxlVebP89r7dtWoEWNvvicJg?purpose=inline)

**SharedWorker**

Allows multiple tabs to communicate with one shared worker instance.

The worker can own the central request queue and rate limiter.

My preference:

* `BroadcastChannel`: Good for lightweight communication and notifications.
* `SharedWorker`: Better when I want one shared scheduler to own token allocation.
* Backend/API gateway: Best for enforcing the actual security and rate-limit boundary.

BroadcastChannel alone does not guarantee atomic token allocation. Two tabs might simultaneously believe a token is available.

## **4. SharedWorker implementation concept**

I would create one SharedWorker that manages the shared token bucket.

```javascript
// rateLimitWorker.js

const MAX_TOKENS = 10;
const REFILL_INTERVAL = 100; // 10 tokens per second

let tokens = MAX_TOKENS;
let lastRefill = Date.now();

const ports = new Set();

onconnect = (event) => {
  const port = event.ports[0];

  ports.add(port);

  port.onmessage = ({ data }) => {
    if (data.type === 'ACQUIRE_TOKEN') {
      refillTokens();

      if (tokens >= 1) {
        tokens--;

        port.postMessage({
          type: 'TOKEN_GRANTED',
          requestId: data.requestId
        });
      } else {
        port.postMessage({
          type: 'TOKEN_DENIED',
          requestId: data.requestId
        });
      }
    }
  };

  port.start();
};

function refillTokens() {
  const now = Date.now();
  const elapsed = now - lastRefill;

  const newTokens = Math.floor(
    elapsed / REFILL_INTERVAL
  );

  if (newTokens > 0) {
    tokens = Math.min(
      MAX_TOKENS,
      tokens + newTokens
    );

    lastRefill += newTokens * REFILL_INTERVAL;
  }
}
```

Each tab connects to the worker:

```javascript
const worker = new SharedWorker(
  '/rateLimitWorker.js'
);

worker.port.start();

worker.port.postMessage({
  type: 'ACQUIRE_TOKEN',
  requestId: crypto.randomUUID()
});
```

The tab sends its Axios request only after receiving `TOKEN_GRANTED`.

**Important:** This is a conceptual token-bucket example. A production worker should maintain a pending priority queue, wait for tokens rather than simply deny requests, handle port disconnections, and coordinate the five-request concurrency limit if that limit is also shared globally.

## **5. What happens when a tab closes unexpectedly?**

This is an important lifecycle issue.

Suppose Tab 1 closes while holding a reservation.

The shared coordinator should:

1. Detect the disconnected worker port.
2. Remove that tab's pending requests.
3. Release any unconsumed reservations.
4. Cancel its owned requests where possible.
5. Continue serving requests from the remaining tabs.

For a SharedWorker, closing a tab normally disconnects its port. However, an HTTP request already sent to the server cannot necessarily be undone just because the tab closes.

I would also use request ownership IDs and idempotent cleanup so a reservation cannot be released twice.

## **6. Should rate limiting move to the backend?**

Recommended for production

Absolutely.

Browser-side coordination is useful, but it cannot guarantee a global limit.

Consider:

* User opens another browser profile.
* User opens another device.
* Another application uses the same API key.
* A browser tab crashes.
* JavaScript is disabled or modified.

The backend must enforce the actual limit.

For example, the API gateway could use Redis-backed token-bucket or sliding-window rate limiting.

Conceptually:

```javascript
async function handleApiRequest(req, res) {
  const apiKey = req.user.apiKey;

  const allowed = await rateLimiter.consume(
    apiKey,
    1
  );

  if (!allowed) {
    return res
      .set('Retry-After', '2')
      .status(429)
      .json({
        message: 'Rate limit exceeded'
      });
  }

  return customerService.getCustomer(req, res);
}
```

In a distributed backend, Redis operations should be atomic, for example through a Lua script, so multiple API gateway instances cannot independently grant excess tokens.

The backend should also return rate-limit metadata where appropriate:

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 2
X-RateLimit-Limit: 10
X-RateLimit-Remaining: 0
```

## **7. Final architecture I would choose**

| Layer            | Responsibility                                   |
| ---------------- | ------------------------------------------------ |
| React components | Dispatch customer requests                       |
| Redux Saga       | Request lifecycle and cancellation               |
| SharedWorker     | Coordinate rate tokens across tabs               |
| Axios            | Execute HTTP requests                            |
| API Gateway      | Enforce global API-key rate limit                |
| Redis            | Shared rate-limit state across backend instances |

**One important distinction:** If the requirement is 10 requests per second across all tabs, the shared coordinator must also enforce that limit. If the five-concurrent-request limit is intended globally rather than per tab, the coordinator must manage concurrency too.

## **8. Ideal senior-level interview answer**

> I would not maintain independent rate limiters in each tab because all tabs share the same API key and backend rate-limit budget.
>
> I would use a SharedWorker to coordinate request tokens across tabs. Each tab would request permission before starting an Axios request. The worker would maintain a shared token bucket and priority queue.
>
> If a tab closes, the worker would clean up its pending requests and release any unconsumed reservations.
>
> However, browser coordination is not sufficient for production enforcement because requests can originate from multiple devices or applications. Therefore, I would implement authoritative rate limiting at the API gateway using a distributed store such as Redis.
>
> This gives us browser-level optimization and backend-level enforcement.

## **Next interview question – Advanced system design**

**Scenario: Banking dashboard with multiple users and API keys**

Your application now has 10,000 users. Each user can open multiple tabs, and each API key has a limit of 10 requests per second.

The backend runs on five API gateway instances.

**How would you design distributed rate limiting so that all five gateway instances enforce the same 10 requests/second limit for each API key?**

Consider:

1. Why is in-memory rate limiting insufficient?
2. How would Redis help?
3. How would you make token consumption atomic?
4. What happens if Redis becomes unavailable?
5. How would you prevent one user from affecting another user's rate limit?

I would implement **distributed rate limiting using Redis and an atomic Lua script**.

The main idea is that all five API gateway instances share one rate-limit store instead of maintaining separate counters in their local memory.

Each API key gets its own independent rate-limit bucket.

## **1. Why in-memory rate limiting is insufficient**

Suppose five gateway instances each allow 10 requests per second.

| Gateway                   | Local limit |
| ------------------------- | ----------- |
| Gateway 1                 | 10/sec      |
| Gateway 2                 | 10/sec      |
| Gateway 3                 | 10/sec      |
| Gateway 4                 | 10/sec      |
| Gateway 5                 | 10/sec      |
| **Actual possible total** | **50/sec**  |

The backend policy allows only 10 requests per second per API key.

The problem is that each gateway has its own memory and cannot see the counters maintained by other instances.

If a request reaches Gateway 1 and the next request reaches Gateway 3, both gateways might independently allow it.

**Solution:** Maintain shared rate-limit state in Redis.

## **2. Distributed architecture**

**10,000 users**

Multiple browser tabs and devices

**Gateway 1**

Rate-limit check

**Gateway 2**

Rate-limit check

**Gateway 3**

Rate-limit check

**Gateway 4**

Rate-limit check

**Gateway 5**

Rate-limit check

**Shared Redis**

Atomic token consumption · Per-API-key state

**Customer API**

All gateway instances consult the same Redis state before allowing a request.

## **3. Redis key design**

I would create a separate key for each API key:

```plaintext
rate_limit:{apiKey}:tokens
rate_limit:{apiKey}:last_refill
```

For example:

```plaintext
rate_limit:user_101:tokens
rate_limit:user_102:tokens
rate_limit:user_103:tokens
```

This ensures that one user's requests do not consume another user's rate-limit budget.

In production, I would use a stable, non-sensitive API-key identifier or a keyed hash of the API key rather than storing the raw secret in Redis keys.

## **4. Atomic token consumption using Redis Lua**

I would use the **token bucket algorithm**.

For each API key:

* Bucket capacity: 10 tokens.
* Refill rate: 10 tokens per second.
* Each incoming request consumes one token.
* If no token is available, return HTTP 429.

The important part is atomicity.

Imagine two gateway instances try to consume the last token simultaneously. Without atomic operations, both might read one available token and both allow their requests.

Redis Lua scripts solve this because the script executes atomically.

Example:

```lua
-- KEYS[1] = rate limit key
-- ARGV[1] = bucket capacity
-- ARGV[2] = refill rate per second
-- ARGV[3] = requested tokens

local capacity = tonumber(ARGV[1])
local refillRate = tonumber(ARGV[2])
local requested = tonumber(ARGV[3])

-- Use Redis server time to avoid gateway clock differences.
local time = redis.call('TIME')
local now = tonumber(time[1]) +
            tonumber(time[2]) / 1000000

local values = redis.call(
  'HMGET',
  KEYS[1],
  'tokens',
  'last_refill'
)

local tokens = tonumber(values[1]) or capacity
local lastRefill = tonumber(values[2]) or now

local elapsed = math.max(0, now - lastRefill)

tokens = math.min(
  capacity,
  tokens + elapsed * refillRate
)

local allowed = 0
local retryAfter = 0

if tokens >= requested then
  tokens = tokens - requested
  allowed = 1
else
  retryAfter = (requested - tokens) / refillRate
end

redis.call(
  'HSET',
  KEYS[1],
  'tokens', tokens,
  'last_refill', now
)

redis.call('EXPIRE', KEYS[1], 60)

return {allowed, tokens, retryAfter}
```

The gateway executes this script through Redis:

```javascript
const result = await redis.eval(
  tokenBucketScript,
  1,
  `rate_limit:${apiKeyHash}`,
  10, // Capacity
  10, // Refill per second
  1   // Tokens requested
);

const [allowed, remaining, retryAfter] = result;

if (!allowed) {
  return res
    .set('Retry-After', String(Math.ceil(retryAfter)))
    .status(429)
    .json({
      message: 'Rate limit exceeded'
    });
}

return next();
```

Because the token calculation and update happen in one atomic script, all five gateway instances share the same budget.

**Important:** This implementation allows a burst of up to 10 requests initially. If the requirement means strictly no more than 10 requests in every rolling one-second window, I would use an atomic sliding-window algorithm instead. Token bucket and strict sliding window have different burst characteristics.

## **5. What happens if Redis becomes unavailable?**

This is a critical banking-system design decision.

I would not silently allow unlimited requests when Redis is unavailable.

There are two possible strategies:

| Strategy    | Behaviour                              | Trade-off                                           |
| ----------- | -------------------------------------- | --------------------------------------------------- |
| Fail open   | Allow requests if Redis is unavailable | Better availability, but rate limit can be exceeded |
| Fail closed | Reject or temporarily block requests   | Protects backend, but affects availability          |

For sensitive banking APIs, I would generally choose **fail closed** for operations where exceeding the limit creates security or stability risks.

Example:

```javascript
async function rateLimitMiddleware(req, res, next) {
  try {
    const allowed = await consumeToken(
      req.user.apiKeyId
    );

    if (!allowed) {
      return res.status(429).json({
        message: 'Rate limit exceeded'
      });
    }

    next();

  } catch (error) {
    logger.error('Redis rate limiter unavailable', error);

    return res.status(503).json({
      message: 'Service temporarily unavailable'
    });
  }
}
```

I would return `503 Service Unavailable` for an infrastructure failure, not `429`, because the user has not necessarily exceeded their quota.

For less sensitive read-only APIs, a bounded local fallback may be acceptable, but it must not be presented as globally enforcing the original limit.

Other production safeguards:

* Redis connection timeouts.
* Health checks and monitoring.
* High availability using Redis Sentinel or a managed Redis service.
* Alerts for elevated Redis errors and latency.
* Controlled recovery after Redis reconnects.

## **6. Prevent one user from affecting another**

The rate-limit key must identify the correct quota owner.

For example:

```javascript
const rateLimitKey =
  `rate_limit:${authenticatedApiKeyId}`;
```

Do not use one global key such as:

```plaintext
rate_limit:all_users
```

Otherwise, one user's heavy traffic could consume everyone else's tokens.

I would also consider separate limits for different API operations:

```plaintext
rate_limit:user_101:customer_read
rate_limit:user_101:payment
rate_limit:user_101:account_summary
```

This allows us to protect sensitive operations independently.

For a banking application, I would also consider:

* Per-API-key limits.
* Per-user limits.
* Per-IP limits for abuse protection.
* Endpoint-specific limits.
* Organization-level limits where API keys are shared.

The effective policy can enforce several limits together. A request is allowed only when all applicable quotas permit it.

## **7. Production architecture**

**Request processing flow**

1. **Authenticate request**

   Identify the API key and its owner.
2. **Generate rate-limit key**

   Use a stable API-key identifier or keyed hash.
3. **Execute Redis Lua script**

   Atomically refill and consume a token.
4. **Check result**

   If allowed, forward the request. Otherwise, return HTTP 429.
5. **Monitor and recover**

   Track Redis failures, rate-limit violations, latency and quota usage.

One additional consideration: in Redis Cluster, keep all keys accessed by one Lua script in the same hash slot. The example uses one key per API key, which makes this straightforward.

## **8. Ideal senior-level interview answer**

> I would implement distributed rate limiting using Redis with an atomic Lua script.
>
> In-memory rate limiting is insufficient because each of the five API gateway instances maintains independent counters. This can allow up to 50 requests per second instead of the required 10.
>
> I would use a token bucket with a capacity of 10 and a refill rate of 10 tokens per second. Each API key would have an independent Redis key.
>
> Before processing a request, the gateway would execute a Lua script that atomically calculates available tokens and consumes one token. This prevents race conditions when multiple gateway instances receive requests simultaneously.
>
> If Redis becomes unavailable, I would apply a fail-closed policy for sensitive banking operations and return 503 rather than bypassing rate limiting.
>
> Finally, I would implement separate quotas for API keys, users and sensitive endpoints to prevent one user from affecting another.

## **Next interview question – Advanced distributed systems**

**Scenario: Redis failover and rate-limit consistency**

Your banking application uses Redis Cluster for rate limiting. The primary Redis node fails, and a replica is promoted.

During failover, some recently written rate-limit data is lost.

As a result, users temporarily receive more than 10 requests per second.

**How would you handle this?**

Consider:

1. Can Redis replication guarantee zero data loss?
2. How would you prevent a quota reset during failover?
3. Would you use a conservative fallback limit?
4. How would you handle Redis recovery without creating another traffic spike?
5. Which guarantees should be enforced at the API gateway versus the application backend?

I would treat this as a **distributed consistency and failover problem**, not just a Redis configuration issue.

My approach would be defense in depth:

1. Redis for distributed rate-limit state.
2. Conservative fallback during Redis failover.
3. Gateway-level enforcement.
4. Backend protection against unexpected traffic spikes.
5. Controlled recovery after Redis becomes healthy.

The important point is that **Redis replication alone cannot guarantee zero data loss during failover**.

## **1. Can Redis replication guarantee zero data loss?**

No. Redis Cluster replication is generally asynchronous.

Consider this sequence:

1. **Primary Redis**

   User consumes the 10th token.
2. **Replication pending**

   The write has not yet reached the replica.
3. **Primary crashes**

   The latest rate-limit update is lost.
4. **Replica promoted**

   The replica still has an older token count.
5. **Quota becomes available again**

   Additional requests may be incorrectly allowed.

Redis supports mechanisms such as `WAIT` to wait for replica acknowledgements, but this does not provide strong consistency or guarantee that acknowledged writes survive every failover.

For a banking system, I would not rely exclusively on asynchronous replication for strict quota enforcement.

## **2. How would I prevent quota reset during failover?**

I would introduce a conservative recovery strategy.

For example, suppose a user has a limit of 10 requests per second.

Before failover, the user has already consumed 8 tokens.

The new primary may have stale state showing that only 3 tokens were consumed.

Instead of trusting that stale state, I would temporarily restrict the user's request allowance.

Possible approaches:

**Approach A: Conservative fallback**

* Detect Redis failover.
* Temporarily reduce request allowance.
* Avoid immediately granting a fresh bucket of 10 tokens.
* Gradually restore normal capacity.

**Approach B: Durable rate-limit state**

For especially strict quotas, maintain authoritative usage state in a stronger consistency system or a dedicated rate-limit service.

Redis remains the fast enforcement layer, while durable state provides recovery information.

**Approach C: Gateway-level circuit breaker**

When Redis state cannot be trusted, temporarily reject or throttle requests rather than allowing unrestricted traffic.

For strict limits, this is safer than resetting the bucket.

## **3. Would I use a conservative fallback limit?**

Yes.

Suppose Redis becomes unavailable.

Instead of allowing every gateway to independently permit 10 requests per second, I would use a conservative fallback policy.

For example:

| State                   | Request policy                 |
| ----------------------- | ------------------------------ |
| Redis healthy           | Normal 10/sec quota            |
| Redis failover detected | Conservative throttling        |
| Redis unavailable       | Fail closed for sensitive APIs |
| Redis recovered         | Gradual restoration            |

An important detail: if each of five gateways independently permits two requests per second, the total becomes 10 requests per second per API key.

However, this is only safe if the gateways have a reliable way to coordinate that fallback allocation. Independent local limits alone cannot guarantee the aggregate quota.

For a strict limit, I would prefer a centralized fallback authority or rejecting requests until the authoritative limiter is available.

## **4. How would I handle Redis recovery?**

I would avoid immediately restoring the full token bucket.

Otherwise, thousands of users could suddenly receive a fresh quota and generate another traffic spike.

My recovery process would be:

1. Verify that Redis is healthy and the promoted primary is stable.
2. Reconstruct or conservatively initialize rate-limit state.
3. Avoid granting full token capacity immediately.
4. Resume traffic gradually.
5. Monitor 429 responses, request volume and Redis latency.

For example:

**Illustrative recovery policy**

Normal capacity

**10 requests/sec**

During recovery

**2 requests/sec**

After stabilization

**Gradually return to 10/sec**

Illustrative values, not a universal recovery configuration.

I would also add jitter to client retries so users do not all retry at exactly the same moment.

## **5. Gateway versus application backend responsibilities**

I would separate responsibilities.

| Layer               | Responsibility                                           |
| ------------------- | -------------------------------------------------------- |
| API Gateway         | Authenticate, enforce rate limits, reject excess traffic |
| Redis               | Maintain shared quota state                              |
| Rate-limit service  | Coordinate quota decisions and failover behavior         |
| Backend application | Protect critical business operations                     |
| Database            | Enforce transaction integrity and business constraints   |

For example, even if the gateway mistakenly allows duplicate payment requests, the payment service must still enforce idempotency.

Rate limiting is not a replacement for business-level protection.

For a banking application, I would additionally enforce:

* Idempotency keys for payment operations.
* Transaction limits.
* Duplicate transaction detection.
* Account-level business constraints.
* Audit logging.

## **6. Production architecture**

**API Gateway cluster**

Authentication and request throttling

**Distributed rate-limit service**

Atomic quota decisions and recovery policy

**Redis**

Fast shared state

**Durable state**

Recovery where required

**Banking application services**

Business rules and transaction integrity

One design decision matters here: I would not put every ordinary read request into a durable database transaction just to count rate-limit tokens. That would introduce latency and another bottleneck. Durable state is justified when the quota requires stronger guarantees than Redis replication can provide.

## **7. Ideal senior-level interview answer**

> Redis replication is asynchronous, so during failover, recently written rate-limit state can be lost. I would not assume that Redis guarantees zero data loss.
>
> I would implement a failover-aware rate-limit strategy. During Redis instability, sensitive APIs would use a conservative fallback or fail-closed policy instead of resetting quotas.
>
> After recovery, I would reconstruct or conservatively initialize quota state and gradually restore traffic to prevent a sudden spike.
>
> The API gateway would enforce request throttling, while backend services would independently protect critical business operations through idempotency, transaction limits and business validation.
>
> For strict regulatory or financial quotas, I would use a stronger consistency mechanism or dedicated quota authority rather than relying solely on asynchronously replicated Redis state.

## **Next interview question – Senior React + distributed systems**

**Scenario: Duplicate payment submission**

A customer clicks the Pay button twice because the first request appears slow.

Both requests reach the backend through different API gateway instances.

The customer has sufficient balance for only one payment.

**How would you guarantee that:**

1. The payment is processed only once.
2. Multiple API gateway instances cannot process it twice.
3. The user can safely retry after a network timeout.
4. The frontend displays the correct payment status.
5. A server crash during payment processing does not create an inconsistent transaction?

This tests idempotency, database transactions, distributed locking, and React request lifecycle management.

I would solve this using **idempotency keys + database transactions + unique constraints + payment status tracking**.

The most important principle is:

**The frontend can prevent accidental double-clicks, but only the backend and database can guarantee that a payment is processed once.**

Even if two requests reach different API gateway instances simultaneously, the database must ensure that only one payment is committed.

## **1. Overall architecture**

**React Pay Button**

Generate one idempotency key per payment intent

**Gateway 1**

**Gateway 2**

**Payment Service**

Idempotency validation

**Database transaction**

Unique constraint + balance update + payment record

**Payment result**

Same result returned for duplicate requests

## **2. Generate an idempotency key in React**

When the user starts a new payment, generate a unique key.

```javascript
const idempotencyKey = crypto.randomUUID();
```

Send the same key with every retry of that payment:

```javascript
await axios.post(
  '/api/payments',
  {
    fromAccount: 'ACC101',
    toAccount: 'ACC202',
    amount: 5000
  },
  {
    headers: {
      'Idempotency-Key': idempotencyKey
    }
  }
);
```

Important rules:

* Double-clicks for the same payment intent use the same key.
* Network retries use the same key.
* A genuinely new payment gets a new key.
* Do not generate a new key for every Axios retry.

I would persist the payment intent and its key until the payment reaches a terminal state, so a page refresh or network timeout does not accidentally create a new payment identity.

## **3. Backend idempotency validation**

I would maintain a payments table with a unique idempotency constraint.

Example:

```sql
CREATE TABLE payments (
    id BIGINT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    idempotency_key VARCHAR(100) NOT NULL,
    request_hash VARCHAR(64) NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP NOT NULL,

    UNIQUE(user_id, idempotency_key)
);
```

Why use a unique constraint?

Suppose two API gateway instances receive the same payment request simultaneously.

Both try to insert the same idempotency key.

The database allows only one insert. The other request finds the existing payment record and returns its result or current status.

I would also calculate a request hash from the payment's important fields.

If the same idempotency key is reused with a different amount or destination account, return a conflict rather than treating it as the original request.

## **4. Process payment inside a database transaction**

The payment record, debit, and credit must be committed atomically.

For an internal bank transfer, I would use a database transaction with appropriate row locking or conditional updates.

Example:

```sql
BEGIN;

-- Create the payment record.
INSERT INTO payments (
    user_id,
    idempotency_key,
    request_hash,
    amount,
    status
)
VALUES (
    101,
    'payment-key-123',
    'request-hash',
    5000,
    'PROCESSING'
);

-- Debit only if sufficient balance exists.
UPDATE accounts
SET balance = balance - 5000
WHERE account_id = 'ACC101'
  AND balance >= 5000;

-- Application checks that exactly one row was updated.
-- If zero rows were updated, roll back.

-- Credit the destination account.
UPDATE accounts
SET balance = balance + 5000
WHERE account_id = 'ACC202';

-- Record successful payment.
UPDATE payments
SET status = 'SUCCESS'
WHERE idempotency_key = 'payment-key-123'
  AND user_id = 101;

COMMIT;
```

This is conceptual SQL; production code must also validate account ownership, currency, account status, amount precision, and both account updates.

**Why this works:**

* If the debit fails, the transaction rolls back.
* If the credit fails, the debit also rolls back.
* If the server crashes before commit, the database rolls back the uncommitted transaction.
* If the transaction commits but the response is lost, a retry finds the existing payment.

For stronger banking ledger design, I would use double-entry accounting: create balanced debit and credit ledger entries in the same transaction rather than relying only on mutable account balances.

## **5. Handle concurrent duplicate requests**

Consider this situation:

| Request       | Gateway   | Idempotency key   |
| ------------- | --------- | ----------------- |
| First click   | Gateway 1 | `payment-key-123` |
| Second click  | Gateway 2 | `payment-key-123` |
| Network retry | Gateway 1 | `payment-key-123` |

The database unique constraint is the final protection against duplicate processing.

The payment service should behave as follows:

```javascript
async function processPayment(request) {
  try {
    return await db.transaction(async (tx) => {
      const payment = await tx.insertPayment({
        userId: request.userId,
        idempotencyKey: request.idempotencyKey,
        requestHash: hashRequest(request),
        amount: request.amount,
        status: 'PROCESSING'
      });

      await debitAccount(tx, request);
      await creditAccount(tx, request);

      return tx.updatePayment(payment.id, {
        status: 'SUCCESS'
      });
    });

  } catch (error) {
    if (isUniqueConstraintViolation(error)) {
      return getExistingPayment(
        request.userId,
        request.idempotencyKey,
        hashRequest(request)
      );
    }

    throw error;
  }
}
```

In a real implementation, the duplicate lookup must verify that the request hash matches. It must also distinguish an existing payment that is still processing from one that has completed.

I would not rely on a Redis distributed lock as the primary guarantee. A lock can expire, be lost during failover, or be acquired by another instance. The database unique constraint and transaction provide the durable correctness boundary.

## **6. What if the server crashes during payment processing?**

This depends on where the crash occurs.

| Crash point                           | Expected behaviour                        |
| ------------------------------------- | ----------------------------------------- |
| Before database transaction           | No payment processed                      |
| During transaction, before commit     | Transaction rolls back                    |
| After commit, before HTTP response    | Retry returns existing payment            |
| During external payment-provider call | Reconcile provider status before retrying |

The last case is particularly important.

If the payment service calls an external banking network or payment provider, a database transaction cannot atomically commit both the local database and the external provider's transaction.

I would use a **transactional outbox pattern**:

1. Create the payment record and an outbox event in one database transaction.
2. A background worker reads the outbox event.
3. It sends the payment instruction to the external provider using a stable provider idempotency key.
4. It records the provider's response and updates payment status.
5. If the worker crashes, it retries using the same provider idempotency key or reconciles the transaction status.

This avoids the dangerous situation where the provider processes a payment but the local application does not know whether it succeeded.

## **7. React frontend: prevent duplicate clicks and show correct status**

The frontend should maintain payment state:

* `IDLE`
* `PROCESSING`
* `SUCCESS`
* `FAILED`
* `UNKNOWN` (when the network response is lost and the outcome is not yet known)

Example:

```javascript
function PayButton({ payment }) {
  const [status, setStatus] = useState('IDLE');
  const [paymentKey, setPaymentKey] = useState(null);

  async function handlePayment() {
    if (status === 'PROCESSING') return;

    const key = paymentKey || crypto.randomUUID();

    setPaymentKey(key);
    setStatus('PROCESSING');

    try {
      const response = await axios.post(
        '/api/payments',
        payment,
        {
          headers: {
            'Idempotency-Key': key
          }
        }
      );

      setStatus(response.data.status);

    } catch (error) {
      if (error.response?.status === 409) {
        setStatus('FAILED');
      } else {
        // The payment outcome may be unknown.
        setStatus('UNKNOWN');
      }
    }
  }

  return (
    <div>
      <button
        disabled={status === 'PROCESSING'}
        onClick={handlePayment}
      >
        {status === 'PROCESSING'
          ? 'Processing...'
          : 'Pay'}
      </button>

      {status === 'SUCCESS' && <p>Payment successful</p>}
      {status === 'FAILED' && <p>Payment failed</p>}
      {status === 'UNKNOWN' && (
        <p>Checking payment status...</p>
      )}
    </div>
  );
}
```

This is illustrative. The payment key should belong to a persisted payment intent, not just component state. For example, store the intent securely on the server and retrieve its status after a refresh.

### **Handling network timeout**

Suppose the backend successfully processes the payment, but the browser times out before receiving the response.

The frontend must not generate a new payment key.

Instead:

1. Keep the original idempotency key.
2. Query the payment status using that key or payment ID.
3. If still processing, continue polling with reasonable backoff.
4. If successful, display success.
5. If definitively failed, display failure.
6. If still unknown, show a pending message and allow status checking.

**Never assume a network timeout means the payment failed.**

## **8. Final production architecture**

**Payment lifecycle**

1. **React**

   Generate one payment intent and idempotency key.
2. **API Gateway**

   Authenticate and forward the request.
3. **Payment service**

   Validate the key, request hash and payment details.
4. **Database**

   Enforce uniqueness and atomically update the ledger.
5. **Outbox worker**

   Reliably deliver external payment instructions.
6. **Status API**

   Return the authoritative payment status to React.

## **9. Ideal senior-level interview answer**

> I would implement idempotency at the backend rather than relying only on disabling the Pay button in React.
>
> When the user initiates a payment, the frontend generates a unique idempotency key and sends it with the payment request. Every retry of the same payment uses the same key.
>
> At the backend, I would enforce a unique constraint on the user ID and idempotency key. I would process the debit, credit and payment record inside a database transaction. This ensures that concurrent requests reaching different gateway instances cannot create duplicate payments.
>
> If the server crashes after the transaction commits but before returning the response, the retry retrieves the existing payment result.
>
> For external payment providers, I would use a transactional outbox and provider-level idempotency to handle failures across system boundaries.
>
> Finally, React would display processing, success, failure or unknown status. If a network timeout occurs, it would check the existing payment status rather than creating a new payment.

## **Next interview question – Advanced payment consistency**

**Scenario: Payment succeeds, but response is lost**

The payment provider successfully processes ₹5,000. However, your payment service crashes before updating your database from `PROCESSING` to `SUCCESS`.

The customer retries the payment.

Your database still shows `PROCESSING`, but the external provider has already completed the payment.

**How would you prevent a second debit and reconcile the correct payment status?**

This tests provider idempotency, transactional outbox, reconciliation jobs, and distributed transaction handling.

I would solve this using **provider-level idempotency + payment status reconciliation + transactional outbox**.

The most important principle is:

**If the payment provider has already processed a payment, retrying the request must not create another debit.**

A database status of `PROCESSING` does not necessarily mean the payment failed. It means our application does not yet know the final outcome.

## **1. Understand the failure scenario**

Suppose the customer initiates a ₹5,000 payment.

1. **React sends payment request**

   Payment ID: `PAY101`

   Idempotency key: `payment-key-123`
2. **Payment service stores payment**

   Database status: `PROCESSING`
3. **Provider processes ₹5,000**

   Provider status: `SUCCESS`
4. **Payment service crashes**

   Database still says `PROCESSING`.
5. **Customer retries**

   The application must not send a new payment instruction blindly.

The database and provider are temporarily inconsistent.

## **2. Use the same provider idempotency key**

I would generate a stable payment identifier when the original payment is created.

For example:

```javascript
const payment = {
  paymentId: 'PAY101',
  amount: 5000,
  currency: 'INR',
  status: 'PROCESSING',
  providerIdempotencyKey: 'PAY101'
};
```

Every attempt to submit that payment to the provider must use the same provider idempotency key.

```javascript
await paymentProvider.createPayment({
  amount: 5000,
  currency: 'INR',
  idempotencyKey: 'PAY101'
});
```

If the provider supports idempotency correctly, repeating this request returns the existing payment result instead of creating another debit.

**Important:** The provider must explicitly guarantee idempotency for the relevant operation and retention period. I would not assume every payment provider supports it.

## **3. Handle customer retries**

When the customer retries, the backend should first check its payment record.

```javascript
async function retryPayment(paymentId) {
  const payment = await db.payments.findById(paymentId);

  if (payment.status === 'SUCCESS') {
    return payment;
  }

  if (payment.status === 'PROCESSING') {
    return reconcilePayment(payment);
  }

  if (payment.status === 'FAILED') {
    return payment;
  }
}
```

The important point is that a `PROCESSING` payment should trigger reconciliation, not a fresh payment with a new identifier.

## **4. Reconcile with the payment provider**

I would query the provider using the original provider transaction ID or idempotency key.

```javascript
async function reconcilePayment(payment) {
  const providerStatus =
    await paymentProvider.getPaymentStatus({
      paymentId: payment.providerPaymentId,
      idempotencyKey: payment.providerIdempotencyKey
    });

  if (providerStatus.status === 'SUCCESS') {
    return updatePaymentStatus(
      payment.id,
      'SUCCESS',
      providerStatus.transactionId
    );
  }

  if (providerStatus.status === 'FAILED') {
    return updatePaymentStatus(
      payment.id,
      'FAILED'
    );
  }

  return {
    status: 'PROCESSING',
    message: 'Payment confirmation is pending'
  };
}
```

The actual provider lookup API varies. If the provider does not support lookup by idempotency key, I would use its transaction reference, merchant reference or reconciliation report.

### **Possible provider responses**

| Provider status   | Application action                     |
| ----------------- | -------------------------------------- |
| SUCCESS           | Update database to SUCCESS             |
| FAILED            | Update database to FAILED              |
| PROCESSING        | Keep payment pending                   |
| NOT FOUND         | Verify before any resubmission         |
| UNKNOWN / timeout | Retry status lookup, not a new payment |

A `NOT FOUND` response must be interpreted carefully. It may reflect delayed provider visibility rather than proof that no debit occurred.

## **5. Transactional outbox pattern**

I would use a transactional outbox to make payment submission reliable.

When the payment is created, save the payment record and outbox event in the same database transaction.

```sql
BEGIN;

INSERT INTO payments (
    payment_id,
    amount,
    status
)
VALUES (
    'PAY101',
    5000,
    'PROCESSING'
);

INSERT INTO payment_outbox (
    payment_id,
    event_type,
    status
)
VALUES (
    'PAY101',
    'SUBMIT_PAYMENT',
    'PENDING'
);

COMMIT;
```

A background worker processes the outbox:

```javascript
async function processPaymentOutbox(event) {
  try {
    const result = await paymentProvider.createPayment({
      amount: event.amount,
      idempotencyKey: event.paymentId
    });

    await saveProviderResult(event.paymentId, result);

  } catch (error) {
    // Do not assume a timeout means payment failure.
    // Keep it eligible for reconciliation.
    await markForReconciliation(event.paymentId);
  }
}
```

If the worker crashes after provider success but before saving the result, it can safely retry using the same provider idempotency key or query the provider's status.

The outbox provides reliable event delivery, but it does not by itself guarantee exactly-once execution at the external provider.

## **6. Build a reconciliation job**

I would run a scheduled background job to identify payments stuck in `PROCESSING`.

For example:

```javascript
async function reconcilePendingPayments() {
  const payments = await db.payments.findMany({
    where: {
      status: 'PROCESSING',
      updatedAt: {
        olderThan: '2 minutes'
      }
    }
  });

  for (const payment of payments) {
    await reconcilePayment(payment);
  }
}
```

For production, I would use:

* Bounded batches and concurrency.
* Exponential backoff.
* Provider rate-limit handling.
* Retry limits and dead-letter handling.
* Monitoring for payments pending beyond the expected SLA.
* Alerts and manual investigation for unresolved transactions.

The two-minute threshold is illustrative, not a universal payment-provider requirement.

## **7. Handle status updates atomically**

When reconciliation confirms success, I would update the payment only if it is still in an appropriate state.

```sql
UPDATE payments
SET
    status = 'SUCCESS',
    provider_transaction_id = 'TXN123'
WHERE
    payment_id = 'PAY101'
    AND status = 'PROCESSING';
```

This conditional update prevents an unrelated or stale worker from blindly overwriting a newer status.

I would also make provider webhook handling idempotent, using a unique provider event ID or transaction reference.

A late webhook and a reconciliation worker might both report success. They should converge on the same payment record without creating duplicate ledger entries.

## **8. Payment status state machine**

I would define explicit payment transitions:

**INITIATED**

**PROCESSING**

SUCCESS

FAILED

UNKNOWN

UNKNOWN remains unresolved until provider confirmation or reconciliation.

I would avoid transitioning directly from `PROCESSING` to `FAILED` just because an HTTP request timed out.

A timeout is a communication failure, not proof of payment failure.

## **9. What should React display?**

The frontend should query the payment status using the original payment ID.

```javascript
const response = await axios.get(
  `/api/payments/${paymentId}/status`
);

setPaymentStatus(response.data.status);
```

For example:

| Backend status | React UI             |
| -------------- | -------------------- |
| PROCESSING     | Payment processing   |
| SUCCESS        | Payment successful   |
| FAILED         | Payment failed       |
| UNKNOWN        | Confirmation pending |

I would also avoid allowing the customer to initiate another payment while the original payment outcome remains unresolved, unless the business explicitly supports a safe alternative workflow.

## **10. Ideal senior-level interview answer**

> I would never assume that a payment failed just because the payment service crashed before updating the database.
>
> I would generate a stable payment ID and use it as the provider idempotency key. Every retry of the same payment would use that same key, preventing the provider from processing a second debit.
>
> When a customer retries, the backend would check the existing payment record. If it is still PROCESSING, I would query the provider for the original transaction status instead of submitting a new payment.
>
> I would use a transactional outbox to ensure payment instructions are reliably delivered, and a reconciliation job to identify payments stuck in PROCESSING.
>
> Provider webhooks and reconciliation workers would update payment status idempotently. React would display the authoritative backend status and never treat a network timeout as a payment failure.
>
> This gives us reliable payment processing across database failures, network failures and distributed service crashes.

**The key distinction to remember for interviews:**

* Idempotency prevents duplicate payment execution.
* Transactional outbox prevents lost payment instructions.
* Reconciliation resolves uncertain payment outcomes.
* Database transactions protect internal ledger consistency.
* Webhooks communicate asynchronous provider updates.

## **Next interview question – Payment ledger consistency**

**Scenario: Two simultaneous withdrawals**

A customer has ₹10,000 in their account.

Two withdrawal requests arrive simultaneously:

* Request A: ₹7,000
* Request B: ₹6,000

Both requests reach different backend instances.

**How would you ensure:**

1. The account never goes into a negative balance.
2. Both requests cannot independently read the original ₹10,000 balance and succeed.
3. Database transactions prevent race conditions.
4. The ledger remains balanced.
5. The frontend receives the correct result for each withdrawal?

This tests database isolation, row-level locking, atomic conditional updates, and financial ledger design.

I would handle this at the database level using atomic balance updates, transactions, and double-entry ledger accounting.

The most important principle is:

Never rely on reading the account balance in application code and then deciding whether to withdraw. The balance check and debit must be atomic.

1. Understand the race condition
Initial account balance: ₹10,000.

Two backend instances receive requests simultaneously.
Backend A
₹7,000
Withdrawal request A

Backend B
₹6,000
Withdrawal request B

Both read the same initial balance
₹10,000

Unsafe implementation
Both requests independently check the balance and conclude that sufficient funds are available.

If both transactions debit without proper concurrency control, the account could become negative or the ledger could become inconsistent.
2. Use an atomic conditional UPDATE
My preferred solution for a simple account debit is an atomic SQL update.
UPDATE accounts
SET balance = balance - 7000
WHERE account_id = 101
  AND balance >= 7000;

Then check the affected row count.

* 1 row updated: Withdrawal accepted.
* 0 rows updated: Insufficient balance or account not found.
For Request B:
UPDATE accounts
SET balance = balance - 6000
WHERE account_id = 101
  AND balance >= 6000;

The database serializes conflicting updates to the same account row.

Assuming Request A gets the lock first:
Request Available balance Result
A withdraws ₹7,000 ₹10,000 SUCCESS
B withdraws ₹6,000 ₹3,000 REJECTED
If B executes first, B succeeds and A fails instead.

Either way, only one withdrawal succeeds.
3. Use database transactions
The account debit and ledger entries must be committed together.

Example using SQL:
BEGIN;

UPDATE accounts
SET balance = balance - 7000
WHERE account_id = 101
  AND balance >= 7000;

-- Application checks affected rows.
-- If zero rows, ROLLBACK.

INSERT INTO transactions (
    transaction_id,
    account_id,
    amount,
    transaction_type,
    status
)
VALUES (
    'TXN101',
    101,
    7000,
    'WITHDRAWAL',
    'SUCCESS'
);

COMMIT;

If the balance update fails, roll back the transaction.

If ledger insertion fails, also roll back the balance update.

This prevents a situation where the account balance decreases but the corresponding transaction record is missing.
4. Alternative: SELECT FOR UPDATE
Another approach is pessimistic locking.
BEGIN;

SELECT balance
FROM accounts
WHERE account_id = 101
FOR UPDATE;

-- Check balance inside the transaction.

UPDATE accounts
SET balance = balance - 7000
WHERE account_id = 101;

INSERT INTO transactions (...);

COMMIT;

FOR UPDATE locks the account row until the transaction commits or rolls back.

The second request must wait until the first transaction releases the lock. It then reads the updated balance.

Comparison:
Approach Best use
Atomic conditional UPDATE Simple balance checks and debits
SELECT FOR UPDATE Complex business validation involving the locked row
SERIALIZABLE isolation More complex transactions requiring stronger serializable guarantees
For this scenario, I would prefer atomic conditional UPDATE because it is simpler and avoids an unnecessary separate read.
5. Maintain a double-entry ledger
In banking applications, I would not rely only on a mutable account balance.

I would maintain a double-entry ledger.

For a ₹7,000 withdrawal:
Account Debit Credit
Customer account ₹7,000 —
Cash/withdrawal clearing account — ₹7,000
Total ₹7,000 ₹7,000
Every transaction must satisfy:
\[
\text{Total Debits} = \text{Total Credits}
\]

The ledger entries should be immutable. Corrections should use reversal entries rather than modifying historical entries.

The account balance can be maintained as a transactional projection of ledger activity, with reconciliation to detect discrepancies.
6. Add idempotency for duplicate requests
Suppose the customer double-clicks the withdrawal button or the browser retries after a timeout.

I would generate an idempotency key for each withdrawal operation.
const response = await axios.post(
  '/api/withdrawals',
  {
    accountId: 101,
    amount: 7000
  },
  {
    headers: {
      'Idempotency-Key': 'withdrawal-abc123'
    }
  }
);

Backend database:
CREATE UNIQUE INDEX unique_withdrawal_request
ON transactions(user_id, idempotency_key);

The backend should:

1. Check whether the idempotency key already exists.
2. Return the existing transaction result if it does.
3. Otherwise, process the withdrawal.
4. Store the transaction and idempotency key atomically.
Also validate that the same key is not reused with a different amount or account.
5. What should React display?
The frontend should display the authoritative backend transaction status.
try {
  const response = await withdrawMoney({
    accountId: 101,
    amount: 7000,
    idempotencyKey
  });

  setStatus(response.data.status);

} catch (error) {
  if (error.response?.status === 409) {
    setStatus('INSUFFICIENT_BALANCE');
  } else {
    setStatus('UNKNOWN');
  }
}

I would use these UI states:
State UI message
PROCESSING Withdrawal processing
SUCCESS Withdrawal successful
INSUFFICIENT_BALANCE Insufficient balance
FAILED Withdrawal failed
UNKNOWN Checking transaction status
If the request times out, React should query the original transaction using its idempotency key rather than generating a new withdrawal request.
8. Production architecture
React application

Withdrawal request + idempotency key

API Gateway / Load Balancer

Backend A

Backend B

Relational database

Atomic conditional debit + transaction + ledger entries
Single consistent transaction

Additional production safeguards:

* Use integer paise (₹7,000 = 700000 paise) or an appropriate exact decimal type, never floating-point arithmetic for money.
* Keep database transactions short.
* Use consistent account-lock ordering for transfers to avoid deadlocks.
* Add transaction limits and account-status validation.
* Maintain audit trails and periodic ledger reconciliation.
* Use unique constraints and appropriate transaction isolation.

1. Ideal senior-level interview answer
I would solve this using database-level concurrency control rather than relying on application-level balance validation.

My preferred approach is an atomic conditional UPDATE where the balance is debited only if sufficient funds are available. The database serializes concurrent updates to the same account row, so two backend instances cannot successfully debit against the same stale balance.

I would wrap the balance update, transaction record creation and double-entry ledger entries inside a single database transaction. If any operation fails, the entire transaction rolls back.

I would also implement idempotency keys with a unique database constraint to protect against duplicate client requests and network retries.

Finally, React would display the backend transaction status. For an ambiguous timeout, it would query the existing transaction instead of submitting a new withdrawal.

This ensures balance integrity, prevents duplicate withdrawals and maintains a balanced financial ledger.

Next scenario – Deadlock during money transfer
Scenario: Concurrent fund transfers

Two customers transfer money simultaneously:

* Transaction A: Account 101 → Account 202, ₹5,000.
* Transaction B: Account 202 → Account 101, ₹3,000.
Both transactions lock their source account first and then try to lock their destination account.

Transaction A locks Account 101.

Transaction B locks Account 202.

Now both transactions are waiting for the other account's lock.

How would you prevent this deadlock in a production banking application?

This tests lock ordering, deadlock detection, transaction retries, isolation levels and distributed transaction design.

I would prevent this deadlock using **consistent database lock ordering, short transactions, deadlock detection, and controlled retries**.

The most important principle is:

**Whenever multiple accounts must be locked in a transaction, always acquire their locks in the same predefined order, regardless of the transfer direction.**

## **1. Understand the deadlock**

Consider these two transfers:

* Transaction A: Account 101 → Account 202, ₹5,000.
* Transaction B: Account 202 → Account 101, ₹3,000.

The following situation creates a deadlock:

**Transaction A**

Holds lock

Account 101

Waiting

Account 202

**Transaction B**

Holds lock

Account 202

Waiting

Account 101

Deadlock

Both transactions wait for each other indefinitely unless the database detects and resolves the cycle.

## **2. Solution: Consistent lock ordering**

Instead of locking accounts based on source and destination, I would always lock them in ascending account ID order.

For both transactions:

1. Lock Account 101.
2. Lock Account 202.
3. Validate balances.
4. Perform debit and credit.
5. Commit.

Now Transaction B cannot lock Account 202 first. It must wait for Account 101.

### **SQL implementation**

```sql
BEGIN;

-- Always lock accounts in ascending order.
SELECT account_id, balance
FROM accounts
WHERE account_id IN (101, 202)
ORDER BY account_id
FOR UPDATE;

-- Validate source account balance.
-- Transaction A: Account 101 >= ₹5,000
-- Transaction B: Account 202 >= ₹3,000

-- Perform debit and credit.
UPDATE accounts
SET balance = balance - 500000
WHERE account_id = 101;

UPDATE accounts
SET balance = balance + 500000
WHERE account_id = 202;

-- Insert corresponding ledger entries.

COMMIT;
```

The example above shows Transaction A. Transaction B uses the same locking order but reverses the debit and credit accounts.

For production, I would use integer paise and validate the debit using the locked balance or a conditional update.

**Important:** The application must ensure the database actually acquires locks in the intended order. I would verify the execution plan and locking behavior for the chosen database rather than assume `ORDER BY` alone guarantees every locking detail.

## **3. How does this prevent deadlocks?**

**New locking sequence**

**Transaction A**

1. Lock 101
2. Lock 202
3. Execute transfer

**Transaction B**

1. Wait for 101
2. Lock 101
3. Lock 202
4. Execute transfer

Consistent lock ordering

Both transactions acquire locks in the same order, eliminating this circular-wait pattern.

This works because a deadlock requires a circular wait. A globally consistent lock order prevents that cycle for these account locks.

## **4. Add deadlock detection and automatic retry**

Even with consistent account locking, other database operations can create deadlocks.

For example:

* Account updates.
* Ledger updates.
* Fee calculations.
* Different tables locked in inconsistent order.

Therefore, I would implement deadlock detection and retry handling.

In PostgreSQL, a deadlock typically returns SQLSTATE `40P01`.

Illustrative Node.js logic:

```javascript
async function executeTransferWithRetry(transfer) {
  const maxRetries = 3;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await executeTransferTransaction(transfer);
    } catch (error) {
      const isDeadlock = error.code === '40P01';

      if (!isDeadlock || attempt === maxRetries) {
        throw error;
      }

      const delay =
        100 * Math.pow(2, attempt - 1) +
        Math.random() * 100;

      await new Promise(resolve =>
        setTimeout(resolve, delay)
      );
    }
  }
}
```

Important considerations:

* Retry the entire transaction, not just the failed SQL statement.
* Roll back the previous transaction before retrying.
* Use bounded retries with exponential backoff and jitter.
* Retry serialization failures separately where appropriate.
* Do not retry every database error.
* Preserve the same transfer ID and idempotency key across retries.

## **5. Maintain ledger consistency**

For Transaction A, transferring ₹5,000:

| Ledger account | Debit      | Credit     |
| -------------- | ---------- | ---------- |
| Customer 101   | ₹5,000     | —          |
| Customer 202   | —          | ₹5,000     |
| **Total**      | **₹5,000** | **₹5,000** |

Both ledger entries must be committed in the same database transaction as the account balance changes.

If the credit operation fails after the debit, the transaction must roll back completely.

For a banking system, I would also maintain immutable ledger entries and use reversal entries for corrections.

## **6. What if the database isolation level is SERIALIZABLE?**

This is another possible interview question.

| Isolation level | Behavior                                                                                           |
| --------------- | -------------------------------------------------------------------------------------------------- |
| READ COMMITTED  | Prevents dirty reads; explicit locking still needed                                                |
| REPEATABLE READ | Provides stronger snapshot consistency; database-specific locking behavior applies                 |
| SERIALIZABLE    | Provides serializable transaction outcomes, potentially aborting transactions that must be retried |

I would not assume SERIALIZABLE automatically eliminates every deadlock.

It can prevent certain concurrency anomalies, but transactions may still deadlock and require retries.

For this transfer scenario, consistent lock ordering with explicit row locks is a practical solution.

## **7. Additional production safeguards**

I would also implement:

1. **Idempotency:** Prevent duplicate transfers when clients retry.
2. **Atomic transactions:** Debit, credit, and ledger entries commit together.
3. **Consistent locking:** Lock accounts in ascending account ID order.
4. **Timeouts:** Avoid transactions waiting indefinitely.
5. **Monitoring:** Track deadlock frequency, lock wait time and transaction duration.
6. **Validation:** Check account ownership, account status, currency and available balance.
7. **Reconciliation:** Periodically verify account balances against ledger entries.

For transfers involving different databases or external payment providers, a single local database transaction cannot provide atomicity across systems. I would use a saga or an appropriate distributed transaction design with idempotent operations and compensating actions.

## **8. Ideal senior-level interview answer**

> I would solve this by implementing a consistent lock-ordering strategy.
>
> Whenever a fund transfer involves two accounts, I would acquire row-level locks in ascending account ID order, irrespective of which account is the source or destination.
>
> This prevents circular waiting because all transactions acquire locks in the same order.
>
> I would perform balance validation, debit, credit and double-entry ledger insertion inside a single database transaction.
>
> I would additionally configure deadlock detection and implement bounded retries with exponential backoff and jitter. Every retry would execute the entire transaction using the same transfer ID and idempotency key.
>
> I would monitor deadlocks, lock wait times and transaction duration in production.
>
> This ensures transfer consistency, prevents duplicate processing and significantly reduces deadlock risk.

## **Next scenario – Partial failure in fund transfer**

**Scenario: Debit succeeds, credit fails**

A customer transfers ₹5,000 from Account 101 to Account 202.

Your application performs these operations:

1. Account 101 is debited ₹5,000.
2. The application crashes before Account 202 is credited.
3. The customer sees a failed transaction.
4. Account 101 has already lost ₹5,000.

**How would you design the system to recover the money without creating duplicate credits or debits?**

This tests atomic database transactions, double-entry ledger, transaction state machines, idempotency, and saga patterns.

I would solve this using **atomic database transactions, double-entry bookkeeping, idempotency, and transaction reconciliation**.

The most important principle is:

**A fund transfer must either debit the sender and credit the receiver together, or do neither.**

If both accounts are maintained in the same database, I would use a single ACID transaction rather than a Saga.

## **1. Understand the failure scenario**

Initial balances:

* Account 101: ₹10,000
* Account 202: ₹2,000
* Transfer amount: ₹5,000

The application performs:

1. **Debit Account 101**

   Completed

   Balance becomes ₹5,000.
2. **Credit Account 202**

   Failed

   Application crashes before crediting.
3. **Customer sees failure**

   Sender has lost ₹5,000, but receiver has not received it.

Inconsistent transfer

The problem is that the debit and credit were not treated as one atomic business operation.

## **2. Primary solution: Database transaction**

If both accounts belong to the same database, I would execute the complete transfer inside one database transaction.

```sql
BEGIN;

-- Lock both accounts in a consistent order.
SELECT account_id, balance
FROM accounts
WHERE account_id IN (101, 202)
ORDER BY account_id
FOR UPDATE;

-- Validate sender balance.
-- If insufficient, ROLLBACK.

-- Debit sender.
UPDATE accounts
SET balance = balance - 500000
WHERE account_id = 101
  AND balance >= 500000;

-- Credit receiver.
UPDATE accounts
SET balance = balance + 500000
WHERE account_id = 202;

-- Insert debit and credit ledger entries.
INSERT INTO ledger_entries (...);
INSERT INTO ledger_entries (...);

-- Mark transfer successful.
UPDATE transfers
SET status = 'SUCCESS'
WHERE transfer_id = 'TRX101';

COMMIT;
```

If the application crashes before `COMMIT`, the database rolls back the uncommitted transaction.

If it crashes after `COMMIT` but before responding to the customer, the transfer is already complete. A retry must retrieve the existing result rather than execute another transfer.

**Atomic transaction outcome**

COMMIT

Sender debited ₹5,000

Receiver credited ₹5,000

ROLLBACK

Sender not debited

Receiver not credited

## **3. Use double-entry bookkeeping**

I would maintain an immutable ledger rather than depending only on account balance columns.

For a ₹5,000 transfer:

| Ledger account | Debit      | Credit     |
| -------------- | ---------- | ---------- |
| Account 101    | ₹5,000     | —          |
| Account 202    | —          | ₹5,000     |
| **Total**      | **₹5,000** | **₹5,000** |

The fundamental rule is:

\\[ \text{Total Debit} = \text{Total Credit} \\]

Both ledger entries must be inserted in the same transaction.

If either entry fails, the whole transaction rolls back.

## **4. Introduce a transaction state machine**

I would maintain an explicit transfer lifecycle.

**INITIATED**

**PROCESSING**

SUCCESS

FAILED

For distributed processing, additional states such as PENDING_CREDIT and COMPENSATION_PENDING may be necessary.

I would never mark a transfer as `SUCCESS` until both sides of the transfer are committed.

## **5. What if debit and credit happen in different services?**

This is where the architecture becomes more interesting.

Suppose:

* Account 101 is managed by Banking Service A.
* Account 202 is managed by Banking Service B.
* They use separate databases.

A single local SQL transaction cannot atomically update both databases.

In that case, I would consider a Saga pattern.

### **Saga workflow**

**1. Create transfer**

Transfer ID: TRX101

**2. Debit Account 101**

SUCCESS

**3. Credit Account 202**

FAILED

**4. Execute compensation**

Refund ₹5,000 to Account 101

**5. Mark transfer reversed**

COMPENSATED

The compensation operation must also be idempotent.

For example:

```javascript
async function compensateTransfer(transferId) {
  const transfer = await getTransfer(transferId);

  if (transfer.status === 'COMPENSATED') {
    return transfer;
  }

  await creditAccount({
    accountId: transfer.sourceAccountId,
    amount: transfer.amount,
    idempotencyKey: `${transferId}-REFUND`
  });

  return updateTransferStatus(
    transferId,
    'COMPENSATED'
  );
}
```

This is illustrative pseudocode. In production, the refund credit and compensation status must be committed atomically within the source service's database, with a durable operation record to prevent duplicate compensation.

## **6. Use the transactional outbox pattern**

In a distributed architecture, I would use an outbox to avoid losing events when services crash.

For example, the debit service performs these operations in one local database transaction:

```sql
BEGIN;

UPDATE accounts
SET balance = balance - 500000
WHERE account_id = 101
  AND balance >= 500000;

INSERT INTO transfers (
    transfer_id,
    status
)
VALUES (
    'TRX101',
    'PENDING_CREDIT'
);

INSERT INTO outbox_events (
    event_type,
    aggregate_id,
    payload
)
VALUES (
    'TRANSFER_DEBIT_COMPLETED',
    'TRX101',
    '{"amount":500000,"destinationAccountId":202}'
);

COMMIT;
```

An outbox worker publishes the event.

The credit service processes it idempotently:

* If the transfer was already credited, return the existing result.
* Otherwise, credit Account 202.
* Store the processed event ID in the same local transaction as the credit.

If crediting fails permanently, the Saga coordinator initiates compensation.

**Important:** Outbox delivery is generally at least once, not exactly once. Idempotent consumers are essential.

## **7. Handle every failure scenario**

| Failure                                  | Expected handling                        |
| ---------------------------------------- | ---------------------------------------- |
| Crash before database commit             | Entire local transaction rolls back      |
| Crash after commit, before HTTP response | Return existing transfer on retry        |
| Duplicate credit event                   | Idempotency prevents second credit       |
| Credit service temporarily unavailable   | Retry with backoff                       |
| Credit permanently fails                 | Initiate compensation                    |
| Compensation temporarily fails           | Keep `COMPENSATION_PENDING`, retry       |
| Service crashes during compensation      | Resume using durable compensation record |

## **8. React frontend handling**

The frontend should use a stable transfer ID and idempotency key.

```javascript
async function transferMoney(payload) {
  try {
    const response = await axios.post(
      '/api/transfers',
      payload
    );

    setTransferStatus(response.data.status);

  } catch (error) {
    // Network error does not prove transfer failure.
    setTransferStatus('UNKNOWN');
  }
}
```

The frontend should query:

```http
GET /api/transfers/TRX101/status
```

Possible UI messages:

| Backend status       | React message       |
| -------------------- | ------------------- |
| PROCESSING           | Transfer processing |
| SUCCESS              | Transfer successful |
| COMPENSATION_PENDING | Reversal processing |
| COMPENSATED          | Amount refunded     |
| FAILED               | Transfer failed     |

Never tell the customer that the transfer failed merely because the HTTP request timed out.

## **9. Ideal senior-level interview answer**

> If both accounts are maintained in the same database, I would use a single ACID transaction to debit the sender, credit the receiver, insert both double-entry ledger records and update the transfer status.
>
> This guarantees that either all operations commit or all operations roll back.
>
> If the accounts belong to separate services with separate databases, I would use a Saga pattern with durable transaction states, transactional outbox and idempotent event consumers.
>
> If the debit succeeds but credit permanently fails, I would initiate a compensating transaction to refund the sender. Compensation itself would be idempotent and recoverable.
>
> I would also implement stable transfer IDs, unique idempotency keys, reconciliation jobs and transaction monitoring.
>
> This ensures that even when services crash or messages are delivered multiple times, we do not create duplicate debits or credits.

**Senior-level distinction:** Use ACID transactions when both accounts share one database. Use Saga with compensation when the transfer crosses independent transactional boundaries. A Saga is not a substitute for a local atomic transaction.

## **Next scenario – Duplicate event processing in Kafka**

**Scenario: Kafka consumer crashes after processing a payment**

Your payment service publishes a `PAYMENT_SUCCESS` event to Kafka.

A notification service consumes the event and sends an SMS to the customer.

However:

1. The consumer successfully sends the SMS.
2. The consumer crashes before committing the Kafka offset.
3. Kafka redelivers the same event.
4. The customer receives the same SMS twice.

**How would you prevent duplicate processing while ensuring no payment notification is lost?**

This tests Kafka delivery semantics, consumer idempotency, inbox pattern, database transactions and external API limitations.

I would solve this using **at-least-once Kafka delivery, consumer idempotency, the inbox pattern, and provider-level deduplication**.

The important principle is:

**Kafka can redeliver an event. Therefore, the consumer must be designed to process the same event multiple times without producing duplicate business effects.**

There is an important distinction: preventing duplicate database processing is straightforward with an inbox table. Preventing duplicate SMS delivery also requires support from the external SMS provider or a reliable delivery-status mechanism.

## **1. Understand the failure scenario**

Suppose Kafka publishes:

```json
{
  "eventId": "EVT101",
  "eventType": "PAYMENT_SUCCESS",
  "paymentId": "PAY101",
  "customerId": "CUST101",
  "amount": 5000
}
```

The notification service processes it.

1. **Kafka delivers EVT101**

   Received
2. **Notification service sends SMS**

   SMS sent
3. **Consumer crashes before offset commit**

   Offset not committed
4. **Kafka redelivers EVT101**

   Consumer processes the same event again.
5. **Customer receives duplicate SMS**

   Duplicate notification

The problem is that the external SMS operation succeeded, but Kafka does not know that.

## **2. Use an inbox table for consumer idempotency**

I would create an inbox table to track processed event IDs.

```sql
CREATE TABLE processed_events (
    event_id VARCHAR(100) PRIMARY KEY,
    event_type VARCHAR(100),
    processed_at TIMESTAMP
);
```

When Kafka delivers an event, the consumer checks whether that event ID has already been processed.

```javascript
async function processPaymentEvent(event) {
  const existing = await db.processedEvents.findOne({
    eventId: event.eventId
  });

  if (existing) {
    return;
  }

  await sendNotification(event);

  await db.processedEvents.insert({
    eventId: event.eventId,
    eventType: event.eventType
  });
}
```

However, this implementation still has a problem.

If SMS succeeds and the application crashes before inserting the event ID, Kafka redelivers the event and the SMS is sent again.

So I would not rely on this simple implementation.

## **3. Use a transactional inbox and notification outbox**

My preferred design is to separate event consumption from external SMS delivery.

When the consumer receives the Kafka event, it performs two database operations in one transaction:

1. Insert the event ID into the inbox table.
2. Insert a notification job into the notification outbox.

```sql
BEGIN;

INSERT INTO processed_events (
    event_id,
    event_type
)
VALUES (
    'EVT101',
    'PAYMENT_SUCCESS'
)
ON CONFLICT (event_id) DO NOTHING;

-- Only create a notification job if the event
-- was inserted for the first time.

INSERT INTO notification_outbox (
    event_id,
    notification_type,
    status
)
VALUES (
    'EVT101',
    'SMS',
    'PENDING'
)
ON CONFLICT (event_id, notification_type) DO NOTHING;

COMMIT;
```

In production, I would ensure the notification job is created only when the inbox insertion succeeds, using a conditional insert or application logic within the same transaction.

The consumer can now commit the Kafka offset after the database transaction succeeds.

If it crashes after the database commit but before committing the Kafka offset, Kafka redelivers the event. The unique event ID prevents another notification job from being created.

## **4. Send SMS through a background worker**

A separate worker reads pending notification jobs.

```javascript
async function processNotification(job) {
  try {
    await smsProvider.send({
      phone: job.phone,
      message: job.message,
      idempotencyKey: job.eventId
    });

    await markNotificationSent(job.id);

  } catch (error) {
    await scheduleRetry(job.id);
  }
}
```

The worker uses the same idempotency key for every retry.

If the SMS provider supports idempotency, it can recognize repeated requests and avoid sending the same SMS twice.

**Important:** Not every SMS provider supports idempotent message submission. I would verify its API contract and deduplication guarantees before relying on this.

## **5. What if the SMS provider does not support idempotency?**

This is the most important senior-level part of the scenario.

Consider:

1. Worker sends SMS.
2. Provider successfully accepts the message.
3. Worker crashes before saving `SENT` in our database.
4. Worker restarts.

Our database still says `PENDING`, but the provider may already have accepted the SMS.

We have an ambiguous outcome.

There is no general way to guarantee both zero duplicate SMS messages and zero lost SMS messages across an external provider that offers neither idempotency nor reliable status lookup.

I would use the following approach:

* Store a unique notification ID.
* Store provider message IDs when returned.
* Query provider delivery status when supported.
* Retry with the same provider idempotency key when supported.
* If the outcome remains unknown, move the job to `UNKNOWN` for reconciliation rather than blindly resending.
* Alert or manually investigate unresolved notifications.

This distinction is important: provider acceptance and actual handset delivery are not the same thing.

## **6. Understand Kafka delivery semantics**

| Delivery model | Behavior                                                                               |
| -------------- | -------------------------------------------------------------------------------------- |
| At-most-once   | Events may be lost, but are not redelivered after processing                           |
| At-least-once  | Events are redelivered when acknowledgement is missing                                 |
| Exactly-once   | Kafka can provide transactional processing guarantees within supported Kafka workflows |

For this notification service, I would choose **at-least-once delivery with idempotent consumers**.

Kafka transactions and exactly-once semantics do not automatically make an external SMS API exactly-once.

## **7. Correct Kafka offset management**

I would disable automatic offset commits and commit only after the inbox and notification-outbox transaction succeeds.

```javascript
const consumer = kafka.consumer({
  groupId: 'notification-service'
});

await consumer.run({
  autoCommit: false,

  eachMessage: async ({ topic, partition, message }) => {
    const event = JSON.parse(message.value.toString());

    await saveInboxAndNotificationJob(event);

    await consumer.commitOffsets([{
      topic,
      partition,
      offset: (
        BigInt(message.offset) + 1n
      ).toString()
    }]);
  }
});
```

This is illustrative KafkaJS-style code. In production, I would also handle offset ordering, concurrent message processing, partition rebalances and retry behavior carefully.

The critical sequence is:

1. Receive event.
2. Commit inbox and notification job to the database.
3. Commit Kafka offset.
4. Process SMS asynchronously.

If the consumer crashes between steps 2 and 3, redelivery is safe because the database has already recorded the event.

## **8. Complete production architecture**

**Payment Service**

Publishes PAYMENT_SUCCESS

**Kafka Topic**

At-least-once delivery

**Notification Consumer**

Deduplicate using event ID

**Database Transaction**

Inbox + notification outbox

**Notification Worker**

Retry and reconciliation

**SMS Provider**

Provider idempotency + delivery status

## **9. Failure-handling strategy**

| Failure point                                          | Recovery                                      |
| ------------------------------------------------------ | --------------------------------------------- |
| Consumer crashes before DB commit                      | Kafka redelivers event                        |
| Consumer crashes after DB commit, before offset commit | Inbox deduplicates event                      |
| Worker crashes before SMS request                      | Job remains pending                           |
| Provider accepts SMS, worker crashes                   | Retry using provider idempotency or reconcile |
| SMS provider unavailable                               | Retry with exponential backoff                |
| Permanent failure                                      | Dead-letter queue and alert                   |
| Unknown provider outcome                               | Reconciliation before resending               |

## **10. Ideal senior-level interview answer**

> I would implement at-least-once Kafka consumption with an idempotent consumer using the inbox pattern.
>
> Every event would have a globally unique event ID. The consumer would insert this ID into an inbox table and create a notification job in an outbox table within one database transaction.
>
> Only after that transaction succeeds would I commit the Kafka offset.
>
> A separate notification worker would process pending jobs and call the SMS provider using a stable notification ID as the idempotency key, if supported.
>
> If the worker crashes after the provider accepts the SMS but before updating the database, I would use provider-level idempotency or query its delivery status before retrying.
>
> I would also implement bounded retries, dead-letter handling, monitoring and reconciliation for unknown outcomes.
>
> This provides reliable event processing and prevents duplicate notification jobs. Actual duplicate-free SMS delivery additionally depends on the external provider's guarantees.

**Remember these four concepts:**

* Kafka offset management controls message acknowledgement.
* Inbox pattern prevents duplicate event processing.
* Outbox pattern prevents lost notification jobs.
* Provider idempotency prevents duplicate external side effects.

## **Next scenario – Kafka ordering problem in banking**

**Scenario: Account balance events arrive out of order**

A customer performs three transactions:

1. Deposit ₹5,000.
2. Withdraw ₹2,000.
3. Deposit ₹3,000.

The expected balance changes are:

| Event      | Balance |
| ---------- | ------- |
| Initial    | ₹10,000 |
| Deposit    | ₹15,000 |
| Withdrawal | ₹13,000 |
| Deposit    | ₹16,000 |

However, because multiple Kafka partitions and consumers are involved, the events arrive in this order:

1. Deposit ₹5,000.
2. Deposit ₹3,000.
3. Withdraw ₹2,000.

**How would you guarantee correct account balance updates and prevent out-of-order event processing in a distributed banking application?**

This tests Kafka partition keys, ordering guarantees, event sequence numbers, optimistic concurrency, and event replay.

I would solve this using **Kafka partitioning by account ID, event sequence numbers, idempotent consumers, and optimistic concurrency control**.

The most important principle is:

**All events belonging to the same bank account must be processed in the correct sequence, even when multiple consumers are running.**

There are two separate problems to solve:

1. Prevent events from arriving or being processed out of order.
2. Prevent incorrect balance updates if events are duplicated, delayed or replayed.

## **1. Understand the problem**

Initial balance: ₹10,000.

Expected processing:

| Sequence | Event           | Balance |
| -------- | --------------- | ------- |
| 1        | Deposit ₹5,000  | ₹15,000 |
| 2        | Withdraw ₹2,000 | ₹13,000 |
| 3        | Deposit ₹3,000  | ₹16,000 |

But events arrive out of order:

**Incorrect event order**

1. Deposit ₹5,000

   Correct
2. Deposit ₹3,000

   Out of order
3. Withdraw ₹2,000

   Out of order

# **₹16,000**

The final arithmetic balance happens to be correct, but intermediate account states and transaction ordering may be wrong. For other operations, such as fees, limits or overdraft checks, this can cause financial errors.

## **2. Solution: Partition Kafka messages by account ID**

Kafka guarantees ordering within a partition, not across multiple partitions.

I would publish every event for the same account using the account ID as the Kafka message key.

Example:

```javascript
await producer.send({
  topic: 'account-transactions',

  messages: [
    {
      key: 'ACCOUNT_101',

      value: JSON.stringify({
        eventId: 'EVT101',
        accountId: 101,
        sequenceNumber: 1,
        type: 'DEPOSIT',
        amount: 500000
      })
    }
  ]
});
```

All transactions for Account 101 will go to the same partition, assuming the same partitioning strategy and partition topology.

**Kafka partitioning**

**Account 101 events**

Key = ACCOUNT_101

**Kafka Partition 1**

1. Deposit ₹5,000
2. Withdraw ₹2,000
3. Deposit ₹3,000

Ordered within partition

Different accounts can still be processed in parallel.

For example, Account 101 can use Partition 1 while Account 202 uses Partition 2.

**Important:** Partitioning by account ID is not sufficient if the producer itself publishes events out of order. The producer must preserve the correct order too.

## **3. Introduce sequence numbers**

I would assign a monotonically increasing sequence number to every account event.

Example:

```json
{
  "eventId": "EVT101",
  "accountId": 101,
  "sequenceNumber": 1,
  "type": "DEPOSIT",
  "amount": 500000
}
```

Next event:

```json
{
  "eventId": "EVT102",
  "accountId": 101,
  "sequenceNumber": 2,
  "type": "WITHDRAWAL",
  "amount": 200000
}
```

Third event:

```json
{
  "eventId": "EVT103",
  "accountId": 101,
  "sequenceNumber": 3,
  "type": "DEPOSIT",
  "amount": 300000
}
```

The consumer maintains the last successfully applied sequence number.

For example:

```sql
CREATE TABLE account_balances (
    account_id BIGINT PRIMARY KEY,
    balance BIGINT NOT NULL,
    last_sequence_number BIGINT NOT NULL
);
```

The consumer applies an event only when:

\\[ IncomingSequence = LastSequence + 1 \\]

This prevents a later event from being applied before an earlier one.

## **4. Implement sequence validation**

Suppose the consumer has processed sequence number 1.

It receives sequence number 3.

Instead of applying it immediately, it detects a missing event.

```javascript
async function processAccountEvent(event) {
  const account = await getAccount(event.accountId);

  if (event.sequenceNumber <= account.lastSequenceNumber) {
    return; // Duplicate or already processed.
  }

  if (
    event.sequenceNumber !==
    account.lastSequenceNumber + 1
  ) {
    await storePendingEvent(event);

    return; // Wait for the missing event.
  }

  await applyAccountEvent(event);
}
```

When sequence number 2 arrives, the consumer can process:

1. Sequence 2.
2. Previously stored sequence 3.

This is useful when events can be delayed or delivered out of order.

## **5. Use optimistic concurrency control**

I would also protect account balance updates at the database level.

For example:

```sql
UPDATE account_balances
SET
    balance = balance + 500000,
    last_sequence_number = 2
WHERE account_id = 101
  AND last_sequence_number = 1;
```

Check affected rows:

* One row updated: event successfully applied.
* Zero rows updated: sequence mismatch or concurrent modification.

This prevents two consumers from applying updates against the same old account version.

For a withdrawal, I would additionally check sufficient funds.

```sql
UPDATE account_balances
SET
    balance = balance - 200000,
    last_sequence_number = 2
WHERE account_id = 101
  AND balance >= 200000
  AND last_sequence_number = 1;
```

The balance update, event deduplication record and ledger entries should be committed in one database transaction.

## **6. Handle duplicate Kafka events**

Kafka can redeliver events.

I would maintain an event processing table:

```sql
CREATE TABLE processed_events (
    event_id VARCHAR(100) PRIMARY KEY,
    account_id BIGINT,
    sequence_number BIGINT
);
```

Before applying an event, I would check its event ID.

The event ID should be inserted in the same database transaction as the balance update and ledger entries.

This ensures that replaying an already processed event does not change the balance again.

## **7. Handle multiple consumers**

Suppose Kafka has three partitions and three consumers.

| Consumer   | Partition   | Account     |
| ---------- | ----------- | ----------- |
| Consumer A | Partition 1 | Account 101 |
| Consumer B | Partition 2 | Account 202 |
| Consumer C | Partition 3 | Account 303 |

This allows different accounts to process concurrently.

However, I would ensure that:

* Events for one account always use the same key.
* Events within a partition are processed sequentially.
* One consumer does not process multiple events for the same account concurrently.
* Partition rebalancing does not cause unsafe concurrent processing.
* Database sequence checks remain the final correctness safeguard.

A Kafka consumer group assigns each partition to one consumer at a time, but application-level asynchronous processing can still introduce out-of-order completion if messages are handled concurrently.

## **8. Complete production architecture**

**Banking Transaction Service**

Assign account sequence number

**Kafka Producer**

Message key = Account ID

Partition 1

Partition 2

Partition 3

**Kafka Consumers**

Sequential processing per partition

**Database Transaction**

Sequence validation + deduplication + balance + ledger

## **9. Important senior-level considerations**

There are a few additional things I would mention in an interview:

| Problem                                  | Solution                                                                  |
| ---------------------------------------- | ------------------------------------------------------------------------- |
| Producer sends events out of order       | Assign sequence numbers at the authoritative account transaction boundary |
| Kafka events arrive out of order         | Partition by account ID                                                   |
| Consumer processes messages concurrently | Sequential processing per partition/account                               |
| Duplicate event delivery                 | Event ID + unique constraint                                              |
| Missing sequence number                  | Buffer and reconcile missing event                                        |
| Consumer crashes                         | Replay safely using database idempotency                                  |
| Partition reassignment                   | Database sequence validation and transactional processing                 |

**One particularly important point:** I would not generate account sequence numbers using an ordinary application-side counter. Sequence allocation must be atomic at the authoritative account transaction boundary, for example by incrementing an account version inside the same database transaction that records the financial operation.

Also, if the original account transactions already happen in a single relational database, I would update the balance and ledger synchronously in that transaction. Kafka should distribute committed events to downstream services, not become the authority for whether a financial transaction has occurred.

## **10. Ideal senior-level interview answer**

> I would partition Kafka messages using the account ID as the message key, ensuring that all events for a particular account are routed to the same partition.
>
> Kafka preserves ordering within a partition, so this allows sequential event consumption per account while different accounts can be processed in parallel.
>
> I would also introduce monotonically increasing sequence numbers for account events. The consumer would compare the incoming sequence number with the last successfully applied sequence number and reject, buffer or reconcile events that arrive out of order.
>
> At the database level, I would use optimistic concurrency control and unique event IDs to prevent concurrent updates and duplicate processing.
>
> The balance update, sequence advancement, event deduplication and ledger entries would be committed atomically.
>
> Finally, I would implement replay and reconciliation mechanisms to recover missing events without applying transactions twice.
>
> This provides ordered, idempotent and consistent account balance processing.

## **Next scenario – Kafka consumer rebalancing**

**Scenario: Consumer crashes while processing a financial event**

You have three Kafka consumers processing account transactions.

Consumer A is processing a withdrawal event for Account 101.

Before it finishes updating the database:

1. Consumer A crashes.
2. Kafka triggers a partition rebalance.
3. Consumer B receives the same partition.
4. Consumer B processes the withdrawal event.
5. Consumer A's database operation may still complete because its database request was already in progress.

**How would you prevent both consumers from applying the same withdrawal during a rebalance?**

This tests Kafka rebalancing, offset commits, idempotent consumers, database transactions, partition ownership and duplicate processing.

I would solve this using **database-level idempotency, atomic transactions, safe Kafka offset management, and partition ownership controls**.

The most important principle is:

**Kafka partition ownership does not guarantee that an old consumer's database operation has stopped. The database must independently prevent duplicate financial processing.**

Even if Consumer A and Consumer B process the same event, the withdrawal must be applied only once.

## **1. Understand the race condition**

Suppose Kafka delivers this event:

```json
{
  "eventId": "EVT101",
  "accountId": 101,
  "type": "WITHDRAWAL",
  "amount": 700000
}
```

The failure sequence:

1. **Consumer A receives EVT101**

   Processing
2. **Consumer A starts database transaction**

   Withdrawal operation is in progress.
3. **Consumer A crashes**

   Kafka triggers a rebalance.
4. **Consumer B receives EVT101**

   Kafka redelivers the uncommitted event.
5. **Consumer A's database request completes late**

   Both consumers may attempt to apply the withdrawal.

Duplicate withdrawal risk

The solution must work even if both consumers reach the database.

## **2. Use an idempotency table with a unique event ID**

I would create a table to track processed financial events.

```sql
CREATE TABLE processed_events (
    event_id VARCHAR(100) PRIMARY KEY,
    account_id BIGINT NOT NULL,
    processed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Every Kafka event must have a unique, stable event ID.

Before processing a withdrawal, the consumer attempts to insert the event ID.

```sql
INSERT INTO processed_events (
    event_id,
    account_id
)
VALUES (
    'EVT101',
    101
)
ON CONFLICT (event_id) DO NOTHING;
```

Then check the affected row count:

* One row inserted: This consumer owns the processing attempt.
* Zero rows inserted: Another consumer already processed or is processing this event.

The unique constraint is enforced by the database, so it works across multiple backend instances and consumers.

## **3. Perform everything in one database transaction**

This is the most important implementation detail.

The event insertion, balance update and ledger entries must happen in the same transaction.

```sql
BEGIN;

-- Claim event.
INSERT INTO processed_events (
    event_id,
    account_id
)
VALUES (
    'EVT101',
    101
)
ON CONFLICT (event_id) DO NOTHING
RETURNING event_id;

-- If no row returned, event was already processed.
-- Do not debit again.

UPDATE accounts
SET balance = balance - 700000
WHERE account_id = 101
  AND balance >= 700000;

-- Verify exactly one account row was updated.
-- Otherwise ROLLBACK.

INSERT INTO ledger_entries (
    event_id,
    account_id,
    entry_type,
    amount
)
VALUES (
    'EVT101',
    101,
    'DEBIT',
    700000
);

COMMIT;
```

In production, I would also record the corresponding credit or clearing entry, validate the event payload, and store the processing result.

### **What happens if both consumers process the same event?**

| Operation     | Consumer A | Consumer B                 |
| ------------- | ---------- | -------------------------- |
| Insert EVT101 | Succeeds   | Waits on unique constraint |
| Balance debit | Executes   | Cannot claim event         |
| Commit        | Succeeds   | Sees duplicate             |
| Second debit  | No         | No                         |

If Consumer A crashes before committing, its database transaction rolls back. Consumer B can then successfully insert EVT101 and process the withdrawal.

If Consumer A commits but crashes before Kafka offset commit, Consumer B receives the event again but the unique constraint prevents duplicate processing.

## **4. Commit Kafka offsets only after database commit**

I would disable automatic offset commits.

The correct processing sequence is:

**1. Receive Kafka event**

**2. Begin database transaction**

**3. Insert event ID + update balance + ledger**

**4. Commit database transaction**

**5. Commit Kafka offset**

Why this order?

* If the database transaction fails, Kafka must redeliver the event.
* If the database commits but the offset commit fails, Kafka may redeliver the event.
* The database idempotency check makes that redelivery safe.

Never commit the Kafka offset before the financial database transaction succeeds.

## **5. What if Consumer A is still executing after losing partition ownership?**

This is an important senior-level consideration.

Kafka rebalancing changes partition ownership, but it does not automatically cancel an already-running SQL query.

I would use several protections:

**A. Stop processing revoked partitions**

On partition revocation, stop accepting new messages for those partitions and wait for in-flight work to finish within a bounded period.

**B. Cancel outstanding operations where possible**

Use cancellation signals and database query timeouts when ownership is lost.

**C. Use database idempotency as the final safeguard**

Even if Consumer A cannot be stopped, Consumer B cannot apply the same event twice.

**D. Use partition-aware processing**

Ensure each partition is processed sequentially and that asynchronous handlers do not complete out of order.

Partition ownership is useful for coordination, but it is not a substitute for database correctness.

## **6. Use Kafka consumer generation and offset safeguards**

Kafka consumer groups track partition ownership through group generations and assignment protocols.

I would use the consumer library's rebalance callbacks to:

* Stop processing revoked partitions.
* Finish or safely abandon in-flight work.
* Commit only offsets corresponding to successfully completed messages.
* Resume processing after partition assignment.
* Avoid committing offsets using stale ownership information.

For Java Kafka clients, group generation and membership help protect offset commits from stale consumers. For KafkaJS, I would use its rebalance and offset-management APIs appropriately.

An additional concern: if processing multiple messages concurrently, committing offset 15 while offset 14 is still being processed can cause message loss after a crash. Offset commits must respect the highest contiguous completed offset per partition.

## **7. Add event status and result tracking**

I would maintain processing status:

| Event status  | Meaning                       |
| ------------- | ----------------------------- |
| RECEIVED      | Event received                |
| PROCESSING    | Processing attempt underway   |
| SUCCESS       | Financial operation committed |
| FAILED        | Business operation rejected   |
| RETRY_PENDING | Transient processing failure  |

For simple local database processing, the inbox insert and final status can be committed atomically. A separately committed `PROCESSING` claim needs additional lease/recovery logic, so I would avoid introducing that complexity unless long-running processing requires it.

## **8. Production architecture**

**Kafka Topic**

Account transaction events

**Consumer A**

**Consumer B**

**Consumer C**

**Shared relational database**

Unique event ID constraint

Atomic balance update

Immutable ledger entries

Database guarantees one financial effect

## **9. Failure-handling scenarios**

| Scenario                                               | Expected result                                         |
| ------------------------------------------------------ | ------------------------------------------------------- |
| Consumer A crashes before DB commit                    | Transaction rolls back; B processes event               |
| Consumer A commits DB but crashes before offset commit | B receives event; duplicate rejected                    |
| A and B process simultaneously                         | Unique constraint serializes event claim                |
| A loses partition ownership but SQL completes          | B cannot apply the event twice                          |
| Database temporarily unavailable                       | Do not commit offset; retry later                       |
| Duplicate event arrives days later                     | Event ID constraint prevents duplicate financial effect |

## **10. Ideal senior-level interview answer**

> I would not depend exclusively on Kafka partition ownership to prevent duplicate financial processing.
>
> I would implement an idempotent consumer using a database inbox table with a unique event ID constraint.
>
> The consumer would insert the event ID, update the account balance and create ledger entries inside a single database transaction.
>
> Only after the database transaction commits would I commit the Kafka offset.
>
> If Consumer A crashes after the database commit but before offset commit, Consumer B may receive the same event. However, the unique event ID constraint ensures that the second consumer cannot apply the withdrawal again.
>
> I would also implement rebalance listeners, graceful partition revocation, bounded in-flight processing and safe offset management.
>
> This ensures that even if two consumers temporarily process the same event, the financial operation is applied only once.

**Remember:** Kafka provides delivery and partition coordination. The database provides durable financial consistency. Idempotency connects the two.

## **Next scenario – Kafka poison message**

**Scenario: One invalid event blocks an entire partition**

Your banking Kafka topic receives account transaction events.

One event contains an invalid amount:

```json
{
  "eventId": "EVT105",
  "accountId": 101,
  "type": "WITHDRAWAL",
  "amount": -500000
}
```

Your consumer fails repeatedly while processing this event.

Because Kafka preserves partition order, all subsequent valid events in the same partition are blocked.

For example:

1. EVT104 – Valid deposit ₹2,000.
2. EVT105 – Invalid withdrawal.
3. EVT106 – Valid deposit ₹5,000.
4. EVT107 – Valid withdrawal ₹1,000.

**How would you handle poison messages without losing financial events or incorrectly skipping valid transactions?**

This tests retry policies, dead-letter topics, schema validation, offset management, partition ordering and financial event recovery.

## **Senior-level answer: Kafka poison message handling**

I would handle this using **validation, bounded retries, a Dead Letter Topic (DLT), controlled offset management, and financial reconciliation**.

The most important principle is:

**Never allow one invalid event to cause an infinite retry loop, but never silently discard or skip a financial event.**

### **1. Validate the event before processing**

Validate the event at multiple levels:

* Schema validation: required fields, data types, event version.
* Business validation: amount must be positive for a withdrawal, account must exist, currency must be supported.
* Domain validation: withdrawal must satisfy account balance and transaction rules.

For example:

```javascript
function validateTransaction(event) {
  if (!event.eventId || !event.accountId || !event.type) {
    throw new PermanentValidationError("Missing required fields");
  }

  if (!Number.isInteger(event.amount) || event.amount <= 0) {
    throw new PermanentValidationError("Invalid transaction amount");
  }
}
```

Here, `EVT105` is a permanent validation failure. Retrying it will not fix the invalid amount.

### **2. Differentiate transient and permanent failures**

Not all failures should follow the same retry strategy.

| Failure                          | Handling                   |
| -------------------------------- | -------------------------- |
| Database temporarily unavailable | Retry                      |
| Network timeout                  | Retry                      |
| HTTP 503 from dependency         | Retry                      |
| Invalid amount                   | Send to DLT                |
| Missing mandatory field          | Send to DLT                |
| Unsupported event version        | Quarantine and investigate |

For transient errors, use bounded exponential backoff with jitter.

For permanent errors, avoid repeated retries.

### **3. Send poison messages to a Dead Letter Topic**

After validation identifies a permanent failure, publish the original event to a DLT with diagnostic metadata.

Example:

```json
{
  "originalEvent": {
    "eventId": "EVT105",
    "accountId": 101,
    "type": "WITHDRAWAL",
    "amount": -500000
  },
  "errorCode": "INVALID_AMOUNT",
  "errorMessage": "Withdrawal amount must be positive",
  "sourceTopic": "account-transactions",
  "sourcePartition": 2,
  "sourceOffset": 105,
  "failureTimestamp": "2026-12-27T10:00:00Z"
}
```

The DLT preserves the original event for investigation and controlled recovery.

**Important:** Publishing to the DLT and advancing the source offset must be coordinated safely.

If the DLT publish succeeds but the source offset is not committed, the event may be published again. Therefore, the DLT consumer or publisher workflow should use the original event ID as an idempotency key.

### **4. Handle offsets carefully**

Suppose the partition contains:

## **Partition processing sequence**

**EVT104**

Valid deposit ₹2,000

Processed

**EVT105**

Invalid withdrawal

Sent to DLT

**EVT106**

Valid deposit ₹5,000

Processed

**EVT107**

Valid withdrawal ₹1,000

Processed

The consumer can continue past `EVT105` only after it has durably recorded the failure and safely published the event to the DLT.

A safe processing sequence is:

1. Read `EVT105`.
2. Validate and identify a permanent error.
3. Publish it to the DLT.
4. Wait for broker acknowledgement.
5. Commit the source offset.
6. Continue processing `EVT106` and `EVT107`.

Disable automatic offset commits. Commit only after successful processing or durable quarantine.

**Offset rule:** Kafka commits the next offset to consume, not the last processed offset. With concurrent processing, commit only the highest contiguous completed offset; never commit past an unfinished earlier event.

### **5. Protect financial transaction correctness**

Moving an event to the DLT does not mean the financial transaction has been successfully processed.

I would maintain a durable event-processing record:

```plaintext
event_id | account_id | status
--------------------------------
EVT104   | 101        | SUCCESS
EVT105   | 101        | QUARANTINED
EVT106   | 101        | SUCCESS
EVT107   | 101        | SUCCESS
```

Use a unique constraint on `event_id` to prevent duplicate processing.

For account-level ordering, also maintain a sequence number:

```plaintext
account_id | last_processed_sequence
101        | 104
```

If `EVT105` is required for the authoritative account sequence, later events must not update the account balance until the missing event is resolved.

This is an important distinction:

* **Independent notification or analytics events:** later events may continue after quarantine.
* **Ordered financial ledger events:** later events may need to remain pending until the earlier event is corrected or explicitly resolved.

Kafka partition order alone does not guarantee that business processing is safe after skipping an event.

### **6. Implement a controlled recovery process**

The operations team should investigate the DLT event.

For example:

1. Identify why `EVT105` has a negative amount.
2. Check the original transaction request and authoritative ledger.
3. Determine whether the producer generated incorrect data or whether the event was corrupted.
4. Correct the source data through an approved business process.
5. Generate a corrected event with traceability to the original event.
6. Replay it through an idempotent processing workflow.
7. Reconcile account balances and ledger entries.

Never manually edit a financial event and replay it without an audit trail.

## **Architecture**

**Kafka transaction topic**

EVT104 → EVT105 → EVT106 → EVT107

**Kafka consumer**

Schema + business validation

**Valid event**

Idempotent processing

DB transaction + offset commit

**Permanent failure**

Dead Letter Topic

Durable record + offset commit

**Monitoring and recovery**

Investigation → correction → controlled replay → reconciliation

## **Important senior-level considerations**

* Configure DLT replication, retention, monitoring and access controls appropriately.
* Alert on DLT volume, oldest unprocessed event, retry count and partition lag.
* Preserve original event payload, headers, key, partition and offset.
* Use idempotent database writes and transactional outbox patterns where appropriate.
* Kafka transactions can coordinate Kafka output and consumed offsets in Kafka-to-Kafka workflows, but they do not automatically make database writes or external API calls atomic.
* If strict account ordering is required, use account sequence numbers and block dependent financial events until gaps are resolved.

## **Interview conclusion**

"I would use bounded retries for transient failures and route permanent validation failures to a DLT. I would commit the source offset only after successful processing or durable quarantine. I would use idempotency keys to prevent duplicate processing and account-level sequence numbers to preserve financial ordering. Finally, I would implement an audited replay and reconciliation process. For financial ledger events, I would never assume that moving a poison message to the DLT makes it safe to process subsequent events."

## **Next scenario – Kafka retry topic and ordering**

Your consumer sends a failed event to a retry topic with a 5-minute delay.

Meanwhile, later events for the same account are successfully processed from the main topic.

When the failed event is eventually retried, it arrives after those later transactions.

**How would you design retry handling so that you get both delayed retries and strict per-account transaction ordering without blocking unrelated accounts?**

This tests retry-topic architecture, partitioning, sequencing, and per-key processing guarantees.

## **Senior-level answer: Kafka retry topic with strict ordering**

I would use **account-level sequencing, per-account processing state, delayed retries, and partition-aware scheduling**.

The key principle is:

**A failed event must not allow later events for the same account to overtake it, but it should not block transactions belonging to other accounts.**

### **1. Partition Kafka messages by account ID**

The producer should use `accountId` as the Kafka message key.

```javascript
producer.send({
  topic: "account-transactions",
  messages: [{
    key: "101",
    value: JSON.stringify(event)
  }]
});
```

This ensures events for account `101` are routed to the same partition under a stable partitioning strategy.

However, Kafka ordering alone is insufficient once events are moved to retry topics.

### **2. Assign a sequence number to every account event**

Each account should have a monotonically increasing sequence number assigned by the authoritative transaction system.

Example:

| Event  | Account | Sequence | Status  |
| ------ | ------- | -------- | ------- |
| EVT104 | 101     | 104      | SUCCESS |
| EVT105 | 101     | 105      | FAILED  |
| EVT106 | 101     | 106      | PENDING |
| EVT107 | 101     | 107      | PENDING |
| EVT108 | 202     | 201      | SUCCESS |

The consumer maintains the last successfully processed sequence number.

For account `101`, if the last processed sequence is `104`, it must not process sequence `106` or `107` until sequence `105` is resolved.

### **3. Use retry topics with delayed processing**

I would use separate retry topics based on retry duration:

* `account-transactions-retry-1m`
* `account-transactions-retry-5m`
* `account-transactions-retry-15m`
* `account-transactions-dlt`

Each retry message should retain:

```json
{
  "eventId": "EVT105",
  "accountId": 101,
  "sequenceNumber": 105,
  "retryCount": 2,
  "nextRetryAt": "2026-12-27T10:05:00Z"
}
```

The retry consumer should preserve the original account ID as the Kafka key.

But simply retaining the key does not guarantee that the retried message will be processed before later events already consumed from the main topic.

### **4. Maintain account-level processing state**

I would maintain a database table such as:

```sql
CREATE TABLE account_processing_state (
    account_id BIGINT PRIMARY KEY,
    last_processed_sequence BIGINT,
    blocked_sequence BIGINT,
    status VARCHAR(20)
);
```

Example:

| Account | Last processed | Blocked sequence | Status  |
| ------- | -------------- | ---------------- | ------- |
| 101     | 104            | 105              | BLOCKED |
| 202     | 201            | NULL             | ACTIVE  |

When `EVT105` fails:

1. Persist its failure and retry schedule.
2. Mark account `101` as blocked at sequence `105`.
3. Hold later events for account `101`.
4. Continue processing eligible events for account `202` and other accounts.

This prevents one account's failure from blocking the entire application.

### **5. Process events only when their sequence is eligible**

Before applying a financial event, verify:

```javascript
async function processEvent(event, state) {
  if (event.sequenceNumber !== state.lastProcessedSequence + 1) {
    return {
      status: "PENDING",
      reason: "SEQUENCE_GAP"
    };
  }

  await applyTransactionAtomically(event);

  return { status: "SUCCESS" };
}
```

In production, the sequence check and transaction update must happen inside the same database transaction, using row locking or optimistic concurrency.

A sequence mismatch should not be treated as a permanent failure. The event should remain pending until its predecessor is resolved.

### **6. Retry and resume the account's event stream**

Suppose:

**Account 101**

1. **EVT104 – Sequence 104**

   SUCCESS
2. **EVT105 – Sequence 105**

   RETRYING

   Account processing is blocked here.
3. **EVT106 – Sequence 106**

   PENDING
4. **EVT107 – Sequence 107**

   PENDING

**Account 202**

CONTINUES PROCESSING

Its events are independent of account 101.

When `EVT105` succeeds:

1. Atomically apply its financial transaction.
2. Advance account `101`'s sequence to `105`.
3. Release `EVT106`.
4. Process `EVT107` after `EVT106` succeeds.

If `EVT105` permanently fails, keep dependent events blocked until an authorized correction, cancellation, or business resolution is recorded.

Never silently skip a financial sequence number.

### **7. Handle concurrency and duplicate delivery**

For multiple consumer instances, I would use:

* Unique constraint on `eventId`.
* Account-level database locking or optimistic concurrency.
* Atomic sequence advancement with the ledger update.
* Idempotent retry processing.
* A lease or claim mechanism if multiple workers can schedule the same account.
* Transactional outbox for durable retry scheduling and state changes.

For example, the database transaction should logically perform:

```plaintext
BEGIN TRANSACTION

1. Lock account_processing_state for account 101.
2. Check event ID has not already been processed.
3. Verify incoming sequence = last_processed_sequence + 1.
4. Apply account balance and ledger entries.
5. Mark event SUCCESS.
6. Advance last_processed_sequence.

COMMIT
```

If the worker crashes before commit, the transaction rolls back. If it crashes after commit but before Kafka offset commit, redelivery is safe because the event ID is already recorded.

## **Architecture**

**Main Kafka topic**

Partitioned by account ID

**Consumer + account scheduler**

Checks account sequence and processing state

**Eligible events**

Apply transaction and advance sequence

**Failed events**

Schedule delayed retry

**Retry scheduler / retry topics**

Retry due events using original account ID and sequence

**Account-level ordered processor**

Resume only when the next expected sequence is available

## **Important architectural trade-off**

There are two different ordering requirements:

| Requirement                                       | Approach                                    |
| ------------------------------------------------- | ------------------------------------------- |
| Preserve Kafka delivery order                     | Same account ID as partition key            |
| Preserve business processing order across retries | Account sequence numbers + per-account gate |
| Allow unrelated accounts to progress              | Independent account-level scheduling        |
| Avoid duplicate financial transactions            | Idempotency + database transaction          |
| Avoid losing retry messages                       | Durable retry state + transactional outbox  |

A retry topic by itself does not guarantee ordering. Also, a retry consumer must not independently apply a delayed event just because its retry timer has expired.

For a high-volume banking system, I would consider a **durable per-account pending-event store and scheduler** rather than relying exclusively on retry topics. Retry topics can provide delayed delivery, while the database controls which account event is eligible to execute.

## **Interview conclusion**

"I would partition messages by account ID, assign monotonically increasing account sequence numbers, and maintain account-level processing state. When an event fails, I would schedule a delayed retry and block only subsequent events for that account. Other accounts continue processing independently. Once the failed event succeeds, the scheduler releases subsequent events in sequence. Database transactions, idempotency and sequence checks protect financial correctness. Retry topics provide delayed delivery, but the account-level sequence gate provides the actual business ordering guarantee."

## **Next scenario – Kafka consumer parallelism**

Your Kafka topic has 12 partitions and 3 consumer instances.

Each consumer can process multiple messages concurrently.

However, two events for the same account arrive in the same partition:

* EVT201 – Deposit ₹10,000
* EVT202 – Withdrawal ₹7,000

EVT202 finishes processing first because its database operation is faster.

**How would you maximize consumer throughput while guaranteeing that events for the same account are committed and applied in the correct order?**

This tests per-partition concurrency, per-key sequencing, offset commits, backpressure and database transaction safety.
