***using redux pretoolkit.md***

Here is a complete, production-ready implementation of asynchronous API integration using **Classic / Old Redux (pre-Toolkit)** with `legacy_createStore`, `redux-thunk` middleware, and a custom **Axios instance with interceptors** for request/response handling.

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

### 2. Old Redux Store with Thunk Middleware (`store.js`)

```javascript
import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { api } from './api';

// 1. Action Types
const TYPES = {
  FETCH_USERS_REQUEST: 'FETCH_USERS_REQUEST',
  FETCH_USERS_SUCCESS: 'FETCH_USERS_SUCCESS',
  FETCH_USERS_FAILURE: 'FETCH_USERS_FAILURE',
};

// 2. Action Creators
export const fetchUsers = () => {
  return async (dispatch) => {
    dispatch({ type: TYPES.FETCH_USERS_REQUEST });
    try {
      const response = await api.get('/users');
      dispatch({ type: TYPES.FETCH_USERS_SUCCESS, payload: response.data });
    } catch (err) {
      dispatch({ type: TYPES.FETCH_USERS_FAILURE, payload: err });
    }
  };
};

// 3. Initial State
const initialState = {
  list: [],
  loading: false,
  error: null,
};

// 4. Reducer (Classic Switch Case)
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
};

// 5. Create Store with Thunk Middleware
export const store = createStore(userReducer, applyMiddleware(thunk));

```

---

### 3. React Component (`UserDirectoryOldRedux.jsx`)

```javascript
import React, { useEffect } from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { store, fetchUsers } from './store';

function UserList() {
  const dispatch = useDispatch();
  const { list: users, loading, error } = useSelector((state) => state);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // Render: Loading State
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-sm text-gray-500 font-medium">Loading via Old Redux & Thunk...</span>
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
      <h1 className="text-xl font-bold text-gray-800 mb-4 text-center">User Directory (Old Redux)</h1>
      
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
export default function UserDirectoryOldRedux() {
  return (
    <Provider store={store}>
      <UserList />
    </Provider>
  );
}

```

Here is a curated set of interview questions based on your **Classic / Old Redux (pre-Toolkit) + `redux-thunk` + Axios** implementation (`api.js`, `store.js`, and `UserDirectoryOldRedux.jsx`), progressing from **fundamentals** to **advanced scenarios** and **security**—matching the structure of your previous guides.

---

## 1. Basic / Fundamentals

### Q1. Why do you need `redux-thunk` middleware to dispatch `fetchUsers()`? What happens if you remove `applyMiddleware(thunk)`?

* **Answer:** Plain Redux only accepts plain JavaScript action objects with a `type` property (e.g., `{ type: 'FETCH_USERS_REQUEST' }`). In `store.js`, `fetchUsers()` returns an **async function** `(dispatch) => { ... }` instead of an object.
* **Without Thunk:** Redux throws an error: *"Actions must be plain objects. Use custom middleware for async actions."* Thunk intercepts dispatched functions, executes them, and injects `dispatch` (and `getState`) as arguments.

### Q2. Notice the import: `import { thunk } from 'redux-thunk';` (named import). Why is this notable?

* **Answer:** Older versions of `redux-thunk` (v2.x) used a default export (`import thunk from 'redux-thunk'`). In `redux-thunk` v3.x (released with Redux 5), the default export was removed in favor of the named export `{ thunk }`. Interviewers sometimes test whether you've actually run modern Redux alongside legacy patterns.

### Q3. Why must `userReducer` return a new object (`{ ...state, loading: true, error: null }`) instead of mutating `state.loading = true` directly?

* **Answer:** Redux checks for state changes using **shallow reference equality** (`oldState === newState`). If you mutate `state` in place and return the same object reference, React-Redux (`useSelector`) won't detect a change and the UI typically won't re-render. It also breaks Redux DevTools time-travel debugging.

---

## 2. Intermediate / Code-Specific Gotchas

### Q4. How does `redux-thunk` compare to `redux-saga` (your first file) in terms of unit testing and concurrency control?

* **Testing:** In `store.js`, `fetchUsers()` directly invokes `await api.get('/users')`, so unit testing requires mocking `api.get` (e.g., `jest.mock('./api')`) and creating a mock `dispatch`. With Redux Saga's `call(api.get, '/users')`, you can test the generator step-by-step by asserting plain effect objects without mocking the network module.
* **Concurrency & Cancellation:** Thunk has no built-in equivalent to `takeLatest`, `takeLeading`, or `cancelled()`. If `fetchUsers()` is dispatched twice, both requests run concurrently and whichever finishes last wins—potentially overwriting newer data with stale data.

### Q5. In `UserList`, you wrote `useSelector((state) => state)`. Why is this risky as the store grows?

* **Answer:** Returning the entire `state` object subscribes `UserList` to every update in the Redux store. Once you combine multiple reducers (`combineReducers({ users, auth, theme })`), changing `theme` will force `UserList` to re-render unnecessarily.
* **Fix:** Select only the fields you need (`useSelector((state) => state.list)`), or use memoized selectors (`reselect`).

### Q6. In your `api.js` Response Interceptor, you wrote `return Promise.reject(error.response?.data?.message || error.message);`. What subtle problem does this create in `store.js`?

* **Answer:** Rejecting with a **string** discards the HTTP status code (`401`, `403`, `404`, `500`), headers, and Axios cancellation flags (`axios.isCancel(err)`). Inside `fetchUsers()`'s `catch (err)` block, you can no longer distinguish a canceled request from a `404` or a `500` server error. Rejecting with a structured object (or handling cancellation before rejecting) is usually safer.

---

## 3. Advanced / Real-World Scenarios

### Q7. Scenario: `fetchUsers()` is dispatched, and the user navigates away before the API responds. How do you cancel the request in `redux-thunk`?

* **Answer:** `fetchUsers` can accept an `AbortSignal` (passed from `useEffect` via an `AbortController`) and forward it to Axios:

```javascript
export const fetchUsers = (signal) => async (dispatch) => {
  dispatch({ type: TYPES.FETCH_USERS_REQUEST });
  try {
    const response = await api.get('/users', { signal });
    dispatch({ type: TYPES.FETCH_USERS_SUCCESS, payload: response.data });
  } catch (err) {
    if (axios.isCancel(err)) return; // Ignore intentional abort
    dispatch({ type: TYPES.FETCH_USERS_FAILURE, payload: err });
  }
};

```

In `UserList`, return `() => controller.abort()` from `useEffect`.

### Q8. Scenario: Multiple components need `users`, and each dispatches `fetchUsers()` on mount. How do you avoid duplicate API calls in classic Redux + Thunk?

* **Answer:** Because `redux-thunk` also passes `getState` as the second argument (`async (dispatch, getState) => { ... }`), you can short-circuit if data is already loaded or a request is already in flight:

```javascript
export const fetchUsers = () => async (dispatch, getState) => {
  const { list, loading } = getState();
  if (loading || list.length > 0) return;
  // ...proceed with API call
};

```

### Q9. Scenario: What happens if you migrate this code to modern Redux Toolkit (RTK)? What boilerplate disappears?

* **Answer:** Using `createAsyncThunk` and `createSlice` replaces:
* Manual `TYPES` constants (`REQUEST` / `SUCCESS` / `FAILURE`).
* The manual `switch` statement and object-spreading (`{ ...state, ... }`)—RTK uses **Immer** under the hood so you can write safe "mutating" syntax.
* Manual `legacy_createStore` and `applyMiddleware(thunk)` setup (`configureStore` includes Thunk and Redux DevTools by default).

---

## 4. Security-Related Questions

### Q10. Your `api.js` reads `localStorage.getItem('app_auth_token')`. What is the primary security risk here?

* **Answer:** **XSS (Cross-Site Scripting)**. Any malicious script running in your origin can read `localStorage` and exfiltrate the auth token.
* **Mitigation:** Prefer **`HttpOnly`, `Secure`, `SameSite=Lax/Strict` cookies** set by the backend (sent automatically with `withCredentials: true` in Axios).

### Q11. In `api.js`, the Request Interceptor attaches `Authorization: Bearer ${token}` to every outgoing request. How can this leak tokens?

* **Answer:** If any thunk calls `api.get('[https://external-service.com/data](https://external-service.com/data)')`, Axios overrides `baseURL`, yet the Request Interceptor **still runs and sends the user's Bearer token** to the third-party domain. Always verify that the request URL is relative or matches your trusted `baseURL` origin before attaching the header.

### Q12. In `UserList`, you render `{error}` directly in JSX. Is there an XSS or security concern?

* **Answer:** React escapes strings inside `{error}` by default, so raw `<script>` tags won't execute. However, **Information Disclosure** is still a risk: if your backend returns stack traces, SQL errors, or internal paths inside `error.response.data.message`, your interceptor forwards that string straight to the UI. For `5xx` errors, map them to safe, generic user-facing messages.

---

Here is a curated set of interview questions based on your **Redux Toolkit (`createAsyncThunk` + `createSlice`) + Axios** implementation (`api.js`, `userSlice.js`, and `UserDirectoryRTK.jsx`), progressing from **fundamentals** to **advanced scenarios** and **security**—matching the structure of your previous four guides.

---

## 1. Basic / Fundamentals

### Q1. How does `createSlice` let you write `state.loading = true;` without breaking Redux's immutability rule?

* **Answer:** Redux Toolkit uses **Immer** under the hood inside `createSlice` (`reducers` and `extraReducers`). Immer wraps the current state in a `Proxy` ("draft" state), records your mutations, and safely produces a brand-new immutable state object when the reducer finishes.

### Q2. What is the difference between `reducers` and `extraReducers` in `createSlice`?

* **`reducers`:** Defines synchronous actions that *belong* to this slice and automatically generates corresponding action creators (e.g., `userSlice.actions.clearUsers`).
* **`extraReducers`:** Lets the slice respond to actions defined **outside** `reducers`—most commonly lifecycle actions generated by `createAsyncThunk` (`pending`, `fulfilled`, `rejected`) or actions from other slices.

### Q3. What three action types does `createAsyncThunk('users/fetchUsers', ...)` automatically generate?

* **Answer:**
* `users/fetchUsers/pending`
* `users/fetchUsers/fulfilled`
* `users/fetchUsers/rejected`
You no longer have to manually declare a `TYPES` constants object like in classic Redux.

---

## 2. Intermediate / Code-Specific Gotchas

### Q4. Why did you use `rejectWithValue(err)` inside `fetchUsers` instead of just letting the error throw?

* **Answer:** If you let an error throw normally, RTK serializes only basic fields (`name`, `message`, `stack`, `code`) onto `action.error` and leaves `action.payload` as `undefined`. Using `rejectWithValue(err)` puts your custom error payload directly onto **`action.payload`**, making it available cleanly in `fetchUsers.rejected`.

### Q5. In `UserList`, you wrote `useSelector((state) => state.users)`. What minor performance issue does this still have?

* **Answer:** Selecting the whole `state.users` slice object means `UserList` re-renders whenever *any* field inside `users` changes—even if you later add unrelated metadata like `lastUpdated` or `selectedUserId`. Selecting individual fields (`state.users.list`, `state.users.loading`, `state.users.error`) or using memoized selectors (`createSelector`) keeps renders tighter.

### Q6. In your `api.js` Response Interceptor, rejecting with a string (`error.response?.data?.message || error.message`) hides useful information. How does that affect RTK?

* **Answer:** You lose the HTTP `status` code (`401`, `403`, `404`, `500`) and Axios cancellation metadata (`axios.isCancel(err)`). If you reject with a structured serializable object (e.g., `{ message, status }`), your `fetchUsers.rejected` reducer can still stay serializable for Redux DevTools while letting the UI handle `404` vs `500` differently.

---

## 3. Advanced / Real-World Scenarios

### Q7. Scenario: The user navigates away before `api.get('/users')` finishes. How do you cancel a `createAsyncThunk` request cleanly?

* **Answer:** Every dispatched `createAsyncThunk` returns a promise with a built-in `.abort()` method, and RTK passes an AbortController **`signal`** as the second argument of the payload creator:

```javascript
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { signal, rejectWithValue }) => {
    try {
      const response = await api.get('/users', { signal });
      return response.data;
    } catch (err) {
      if (axios.isCancel(err)) return rejectWithValue('Request canceled');
      return rejectWithValue(err);
    }
  }
);

```

Then in `UserList`:

```javascript
useEffect(() => {
  const promise = dispatch(fetchUsers());
  return () => promise.abort();
}, [dispatch]);

```

*Bonus:* If you check `if (action.meta.aborted) return;` in `fetchUsers.rejected`, you avoid flashing an error message when the user simply switched pages.

### Q8. Scenario: In React 18 Strict Mode (or when multiple components mount), `fetchUsers()` dispatches twice. How do you prevent duplicate API calls using `createAsyncThunk`?

* **Answer:** Pass a **`condition`** option as the third argument to `createAsyncThunk`:

```javascript
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => { ... },
  {
    condition: (_, { getState }) => {
      const { loading, list } = getState().users;
      if (loading || list.length > 0) return false; // Cancels before pending fires
    },
  }
);

```

### Q9. When should you upgrade from `createAsyncThunk` to **RTK Query (`createApi`)**?

* **Answer:** `createAsyncThunk` is great for custom imperative async workflows, but you still have to manually write `loading`, `error`, `list`, and caching logic. **RTK Query** replaces `userSlice.js` almost entirely by automatically providing caching, request deduplication, cache invalidation (`providesTags`/`invalidatesTags`), polling, and refetch-on-focus.

---

## 4. Security-Related Questions

### Q10. Your `api.js` reads `localStorage.getItem('app_auth_token')`. What is the main security risk?

* **Answer:** **XSS (Cross-Site Scripting)**. Any malicious script running on your origin can read `localStorage` and exfiltrate the auth token.
* **Mitigation:** Store tokens in **`HttpOnly`, `Secure`, `SameSite=Lax/Strict` cookies** set by the backend (sent automatically with `withCredentials: true` in Axios).

### Q11. In `api.js`, your Request Interceptor attaches `Authorization: Bearer ${token}` to every outgoing request. How can this leak tokens?

* **Answer:** If any thunk calls `api.get('[https://external-api.com/data](https://external-api.com/data)')`, Axios overrides `baseURL`, yet the Request Interceptor **still runs and sends your user's Bearer token** to the third-party domain. Always verify that the URL is relative or matches your trusted `baseURL` origin before attaching the header.

### Q12. Is rendering `{error}` directly in `UserList` an XSS risk?

* **Answer:** React escapes strings inside `{error}` by default, so raw `<script>` tags won't execute. However, **Information Disclosure** is still a risk if your backend sends stack traces, SQL errors, or internal paths inside `error.response.data.message`. Map `5xx` errors to safe, generic user-facing messages before storing or displaying them.

---

Here is a side-by-side comparison of all five of your implementations, highlighting how each one handles HTTP mechanics, state, cancellation, testing, and security—note that exact runtime behavior can vary with package versions and browser environments.

| Dimension                          | 1. Fetch + `useEffect` (`ApiIntegration.jsx`)                  | 2. Axios + `useEffect` (`UserDirectory.jsx`)                               | 3. Old Redux + Thunk (`UserDirectoryOldRedux.jsx`)                              | 4. Redux Saga + Axios (`UserDirectorySaga.jsx`)                                    | 5. Redux Toolkit + Axios (`UserDirectoryRTK.jsx`)                               |
| ---------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| **HTTP Client**                    | Native browser `fetch()`                                       | Custom `axios.create()` instance                                           | Custom `axios.create()` instance                                                | Custom `axios.create()` instance                                                   | Custom `axios.create()` instance                                                |
| **State Scope**                    | Local (`useState`)                                             | Local (`useState`)                                                         | Global (`legacy_createStore`)                                                   | Global (`legacy_createStore`)                                                      | Global (`configureStore`)                                                       |
| **Boilerplate Level**              | Very low                                                       | Low                                                                        | High (manual `TYPES`, switch, spreads)                                          | High (watchers, workers, effects, switch)                                          | Low–Medium (`createSlice` + `createAsyncThunk`)                                 |
| **Interceptors / Auth Injection**  | None built-in (needs custom wrapper)                           | Built-in (`api.interceptors`)                                              | Built-in (`api.interceptors`)                                                   | Built-in (`api.interceptors`)                                                      | Built-in (`api.interceptors`)                                                   |
| **Error Handling on 4xx/5xx**      | Must check `if (!response.ok)` manually                        | Rejects automatically on non-2xx                                           | Rejects automatically; interceptor returns **string** (loses status code)       | Rejects automatically; interceptor returns **string** (loses status code)          | Rejects automatically; `rejectWithValue(err)` puts string in `action.payload`   |
| **Request Timeout**                | None built-in (needs `AbortSignal.timeout()`)                  | `timeout: 10000` configured                                                | `timeout: 10000` configured                                                     | `timeout: 10000` configured                                                        | `timeout: 10000` configured                                                     |
| **Cancellation / Race Conditions** | Manual `AbortController` needed in `useEffect`                 | Manual `AbortController` needed in `useEffect`                             | Manual `signal` passed into thunk needed                                        | Built-in via `takeLatest` + `cancelled()` + `AbortController`                      | Built-in `promise.abort()` + `signal` argument in `createAsyncThunk`            |
| **Deduplication**                  | None                                                           | None                                                                       | Manual check via `getState()`                                                   | Manual/effect-based (`takeLeading` / custom)                                       | Built-in via `condition` option in `createAsyncThunk`                           |
| **Immutability Handling**          | React `setState` replacement                                   | React `setState` replacement                                               | Manual object spreading (`{ ...state }`)                                        | Manual object spreading (`{ ...state }`)                                           | Built-in via **Immer** inside `createSlice`                                     |
| **Unit Testing**                   | Needs `fetch` mock                                             | Needs `api.get` mock                                                       | Needs `api.get` + mock `dispatch`                                               | Very clean: step through generator asserting `call`/`put` effects                  | Test thunk or slice reducer directly (usually mock `api.get`)                   |
| **Component Re-render Risk**       | Scoped to component                                            | Scoped to component                                                        | `useSelector(state => state)` re-renders on **any** store change                | `useSelector(state => state)` re-renders on **any** store change                   | `useSelector(state => state.users)` re-renders on any change in `users` slice   |
| **Primary Security Risks**         | Missing `credentials: 'include'` / CSRF if adapted for cookies | `localStorage` XSS risk; unconditional Bearer header leak on external URLs | `localStorage` XSS risk; unconditional Bearer header leak; raw error disclosure | `localStorage` XSS risk; unconditional Bearer header leak; raw error disclosure    | `localStorage` XSS risk; unconditional Bearer header leak; raw error disclosure |
| **Best Use Case**                  | Simple, isolated component fetches or tiny apps                | Local-state forms/pages needing auth interceptors & timeouts               | Maintaining legacy codebases                                                    | Complex orchestration (debouncing, polling, retries, cancelling flows, websockets) | Modern Redux apps needing standardized async state without Saga complexity      |

### Key Takeaways Across All Five

* **Quick bug-fix spotted in your Axios `api.js` files:** In your standalone `axiosInstance.js` (`UserDirectory.jsx`), you returned `Promise.reject(error)` (preserving the HTTP status code), whereas in all three Redux files (`api.js`), you returned `Promise.reject(error.response?.data?.message || error.message)` (a string). Keeping a structured serializable object like `{ message, status }` in the Redux `api.js` gives you the best of both worlds.
* **Shared next step in production:** If your app is mostly server-state fetching (caching, deduplication, background refetching), **TanStack Query (React Query)** or **RTK Query (`createApi`)** typically replaces most of the manual `loading` / `error` / `list` boilerplate in all five versions.

*************

You have shared a comprehensive guide covering **Classic Redux (pre-Toolkit), Redux Thunk, Redux Saga, Redux Toolkit, Axios interceptors, API integration, and security**.

For a Senior React Developer interview, I would use this as the foundation for practical scenario-based preparation.

One important correction before proceeding: some statements in the comparison need qualification.

## **Important technical corrections**

| Topic                            | Correction                                                                                                                                                 |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `createAsyncThunk` deduplication | `condition` can prevent a request based on current state, but it does not provide general-purpose shared in-flight request caching.                        |
| `AbortController`                | Cancellation is not automatically shared between components. One component should not abort a request still needed by another.                             |
| `rejectWithValue(err)`           | Avoid passing the entire Axios error. Extract a serializable object containing safe fields such as `message` and `status`.                                 |
| `useSelector`                    | Selecting the entire slice causes re-renders when that slice's reference changes, not necessarily on every store update.                                   |
| `redux-thunk`                    | Thunk supports cancellation and concurrency, but you must implement the coordination logic yourself.                                                       |
| `takeLatest`                     | Cancels the previous Saga task, but does not automatically abort the underlying Axios HTTP request unless cancellation is connected to an AbortController. |
| `localStorage`                   | HttpOnly cookies reduce JavaScript token exposure, but cookie-based authentication also requires appropriate CSRF protection.                              |
| `legacy_createStore`             | It is useful for maintaining legacy Redux applications, but modern Redux applications should generally use Redux Toolkit.                                  |

## **Suggested senior interview preparation**

I recommend progressing through these five levels:

1. Classic Redux + Thunk real-world scenarios.
2. Redux Saga concurrency, cancellation and race conditions.
3. Redux Toolkit + `createAsyncThunk` advanced scenarios.
4. RTK Query caching, deduplication and invalidation.
5. Architecture comparisons, security and production debugging.

## **Let's start with a senior-level scenario**

Scenario 1 · Classic Redux + Thunk

**Scenario: Multiple components dispatch the same API request**

A banking dashboard has three components:

* Customer Profile
* Account Summary
* Transaction Dashboard

All three components dispatch:

```javascript
dispatch(fetchCustomer(101));
```

The API takes five seconds to respond.

Currently, three identical HTTP requests are sent to the backend.

**Questions:**

1. How would you prevent duplicate API calls using classic Redux + Thunk?
2. How would you share the same response across all three components?
3. What happens if one component unmounts while the other two still need the response?
4. How would you implement cancellation only when all three components no longer need the request?
5. How would you handle cache expiration and refresh?

Try answering this as you would in a senior developer interview. I'll evaluate your approach out of 10 and provide a production-level implementation.

# **Senior React scenario: Shared API request using Redux + Thunk**

The key is to separate **request ownership** from **component ownership**.

You want one HTTP request for customer `101`, one shared Redux cache entry, and cancellation only when the last component stops using that customer’s data.

For classic Redux + Thunk, implement this with:

1. A request registry keyed by customer ID.
2. Redux state keyed by customer ID.
3. A subscription/reference count for mounted components.
4. `AbortController` for cancellation.
5. A TTL (time-to-live) for cache freshness.

## **1. Prevent duplicate API calls**

A simple `loading` check in Redux is a useful first step, but it doesn't fully solve shared-request lifecycle management. A module-level `Map` can hold the in-flight request for each customer.

### **Request registry**

```javascript
// customerRequestManager.js
export const customerRequests = new Map();
let nextRequestId = 0;

export const createRequestId = () => ++nextRequestId;
```

The registry stores the active request and its subscriber count:

```javascript
{
  requestId,
  controller,
  promise,
  subscribers
}
```

The key is `customerId`, so customer `101` and customer `102` can load independently.

## **2. Share one response across all components**

Store customer data centrally in Redux, indexed by customer ID.

```javascript
const initialState = {
  byId: {},
};

function customerReducer(state = initialState, action) {
  switch (action.type) {
    case "CUSTOMER_REQUEST_STARTED":
      return {
        ...state,
        byId: {
          ...state.byId,
          [action.payload.id]: {
            ...state.byId[action.payload.id],
            status: "loading",
            requestId: action.payload.requestId,
          },
        },
      };

    case "CUSTOMER_REQUEST_SUCCEEDED": {
      const current = state.byId[action.payload.id];

      // Ignore an outdated request.
      if (current?.requestId !== action.payload.requestId) {
        return state;
      }

      return {
        ...state,
        byId: {
          ...state.byId,
          [action.payload.id]: {
            data: action.payload.data,
            status: "succeeded",
            updatedAt: Date.now(),
            requestId: action.payload.requestId,
          },
        },
      };
    }

    case "CUSTOMER_REQUEST_FAILED": {
      const current = state.byId[action.payload.id];

      if (current?.requestId !== action.payload.requestId) {
        return state;
      }

      return {
        ...state,
        byId: {
          ...state.byId,
          [action.payload.id]: {
            ...current,
            status: "failed",
            error: action.payload.error,
          },
        },
      };
    }

    case "CUSTOMER_REQUEST_CANCELLED": {
      const current = state.byId[action.payload.id];

      if (current?.requestId !== action.payload.requestId) {
        return state;
      }

      return {
        ...state,
        byId: {
          ...state.byId,
          [action.payload.id]: {
            ...current,
            status: "idle",
          },
        },
      };
    }

    default:
      return state;
  }
}
```

All three components select the same Redux entry:

```javascript
const customer = useSelector(
  state => state.customers.byId[101]?.data
);
```

When the request succeeds, Redux updates once. All three components receive the same customer data through their selectors.

## **3. Implement request deduplication and reference counting**

Here is the core Thunk implementation:

```javascript
import axios from "axios";
import { customerRequests, createRequestId } from "./customerRequestManager";

const CACHE_TTL = 60 * 1000; // 1 minute

export const acquireCustomer = (customerId, forceRefresh = false) => {
  return async (dispatch, getState) => {
    // 1. Join an existing request.
    const existing = customerRequests.get(customerId);

    if (existing) {
      existing.subscribers += 1;
      return existing.promise;
    }

    // 2. Reuse fresh cached data.
    const cached = getState().customers.byId[customerId];
    const isFresh =
      cached?.data &&
      Date.now() - cached.updatedAt < CACHE_TTL;

    if (isFresh && !forceRefresh) {
      return cached.data;
    }

    // 3. Start exactly one new request.
    const controller = new AbortController();
    const requestId = createRequestId();

    dispatch({
      type: "CUSTOMER_REQUEST_STARTED",
      payload: { id: customerId, requestId },
    });

    const entry = {
      requestId,
      controller,
      subscribers: 1,
      promise: null,
    };

    customerRequests.set(customerId, entry);

    entry.promise = axios
      .get(`/api/customers/${customerId}`, {
        signal: controller.signal,
      })
      .then(response => {
        dispatch({
          type: "CUSTOMER_REQUEST_SUCCEEDED",
          payload: {
            id: customerId,
            requestId,
            data: response.data,
          },
        });

        return response.data;
      })
      .catch(error => {
        if (axios.isCancel(error) || error.code === "ERR_CANCELED") {
          dispatch({
            type: "CUSTOMER_REQUEST_CANCELLED",
            payload: { id: customerId, requestId },
          });
          return null;
        }

        dispatch({
          type: "CUSTOMER_REQUEST_FAILED",
          payload: {
            id: customerId,
            requestId,
            error: "Unable to load customer details",
          },
        });

        throw error;
      })
      .finally(() => {
        // Don't delete a newer request for the same customer.
        if (customerRequests.get(customerId) === entry) {
          customerRequests.delete(customerId);
        }
      });

    return entry.promise;
  };
};
```

The important part is checking the registry **before** creating a new request. The second and third components join the existing promise instead of making additional HTTP calls.

## **4. Cancel only when all components unmount**

Create a release Thunk:

```javascript
export const releaseCustomer = customerId => dispatch => {
  const entry = customerRequests.get(customerId);

  if (!entry) return;

  entry.subscribers -= 1;

  if (entry.subscribers <= 0) {
    // Remove it first so a new subscriber can start a fresh request.
    customerRequests.delete(customerId);

    dispatch({
      type: "CUSTOMER_REQUEST_CANCELLED",
      payload: {
        id: customerId,
        requestId: entry.requestId,
      },
    });

    entry.controller.abort();
  }
};
```

Use acquire/release in each component:

```javascript
function CustomerProfile() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(acquireCustomer(101));

    return () => {
      dispatch(releaseCustomer(101));
    };
  }, [dispatch]);

  // Render customer data from Redux.
}
```

Use the same pattern in Account Summary and Transaction Dashboard.

**Example lifecycle:**

| Event                        | Subscribers | Request                  |
| ---------------------------- | ----------- | ------------------------ |
| Profile mounts               | 1           | Starts                   |
| Account Summary mounts       | 2           | Reuses existing          |
| Transaction Dashboard mounts | 3           | Reuses existing          |
| Profile unmounts             | 2           | Continues                |
| Account Summary unmounts     | 1           | Continues                |
| Dashboard unmounts           | 0           | Aborted if still pending |

This is reference counting: the request remains active while at least one component needs it.

**Important production considerations:**

* React Strict Mode can run an effect's setup and cleanup again in development. An immediate abort at zero subscribers can cause unnecessary abort/restart cycles. A short cancellation grace period can help.
* The request registry is module-level, so in server-side rendering you must scope it appropriately rather than sharing it across users.
* The request ID check prevents an older request from overwriting data from a newer request.
* Handle aborts separately from genuine API failures; cancellation should not be shown as an error to the user.

## **5. Cache expiration and refresh**

Use `updatedAt` to decide whether cached data is still fresh.

| Cache condition             | Behaviour                 |
| --------------------------- | ------------------------- |
| Data younger than 1 minute  | Return cached data        |
| Data older than 1 minute    | Start a new API request   |
| Manual refresh              | Force a new request       |
| API request already running | Join the existing request |

For example, the component can force a refresh:

```javascript
dispatch(acquireCustomer(101, true));
```

For a banking application, I would also invalidate the cache after a successful customer update:

```javascript
dispatch({
  type: "CUSTOMER_CACHE_INVALIDATED",
  payload: { id: 101 },
});
```

The reducer can mark the entry stale:

```javascript
case "CUSTOMER_CACHE_INVALIDATED": {
  const customer = state.byId[action.payload.id];

  if (!customer) return state;

  return {
    ...state,
    byId: {
      ...state.byId,
      [action.payload.id]: {
        ...customer,
        updatedAt: 0,
      },
    },
  };
}
```

The next component acquisition will fetch fresh data. You can also implement stale-while-revalidate: display existing data immediately while fetching the updated version.

## **Interview-ready summary**

I would explain it like this:

> I would implement request deduplication using a module-level Map keyed by customer ID. Before making an API call, the Thunk checks whether a request is already running. If it exists, the component subscribes to the existing promise instead of sending another HTTP request.
>
> The response is stored centrally in Redux, so all three components consume the same data using `useSelector`.
>
> I would maintain a reference count for active consumers. When a component unmounts, it decrements the count. I abort the request using AbortController only when the count reaches zero.
>
> Finally, I would implement cache expiration using timestamps, support manual refresh, and invalidate cached data after successful mutations.

## **Important senior-level distinction**

This is a custom implementation of functionality that modern data-fetching libraries already provide.

For a production React application, I would strongly consider **RTK Query** because it provides:

* Request deduplication for identical endpoint arguments.
* Shared cached responses.
* Subscription tracking.
* Cache retention and expiration.
* Refetching and cache invalidation.
* Loading and error states.

Classic Redux + Thunk is useful to understand the underlying mechanics, but RTK Query is usually the simpler production choice for server-state management.

## **Next senior-level follow-up**

**Scenario: Race condition during shared requests**

Three components request customer `101`. The first request takes five seconds. All three components unmount, so the request is aborted. Immediately afterward, a new component mounts and starts another request.

However, the old aborted request's response handler executes late.

**How would you guarantee that the old request cannot overwrite the result of the new request?**

Think about request IDs, stale-response prevention, registry cleanup, and reducer-level validation.

# **Solution: Prevent stale API responses from overwriting newer data**

The most reliable approach is to use **request IDs + registry identity checks + reducer-level validation**.

The important principle is:

> Only the latest active request for a customer is allowed to update that customer's Redux state.

Let's walk through the race condition.

## **1. Understand the race condition**

Suppose these events happen:

| Time | Event                                   | Request ID |
| ---- | --------------------------------------- | ---------- |
| T1   | Three components start customer request | R1         |
| T2   | All three components unmount            | R1 aborted |
| T3   | A new component mounts                  | R2         |
| T4   | R2 succeeds                             | R2         |
| T5   | R1's delayed response handler executes  | R1         |

Without protection, R1 could overwrite the successful R2 response.

We need to reject R1 because it is no longer the active request.

## **2. Generate a unique request ID**

```javascript
let requestCounter = 0;

const generateRequestId = () => {
  requestCounter += 1;
  return `request-${requestCounter}`;
};
```

Every new request receives a different ID.

```javascript
const requestId = generateRequestId();
```

## **3. Maintain request identity in the registry**

```javascript
const customerRequests = new Map();
```

When starting a request:

```javascript
const entry = {
  requestId,
  controller: new AbortController(),
  subscribers: 1,
  promise: null,
};

customerRequests.set(customerId, entry);
```

When all components unmount:

```javascript
if (entry.subscribers === 0) {
  // Remove only if this is still the registered request.
  if (customerRequests.get(customerId) === entry) {
    customerRequests.delete(customerId);
  }

  entry.controller.abort();
}
```

**Why compare object identity?**

Imagine R2 has already replaced R1 in the registry. A delayed cleanup from R1 must not accidentally delete R2.

Therefore, always verify that the registry still points to the same request entry.

## **4. Validate request identity before dispatching success**

This is the most important protection.

```javascript
entry.promise = axios
  .get(`/api/customers/${customerId}`, {
    signal: entry.controller.signal,
  })
  .then(response => {
    // Ignore the result if another request replaced this one.
    if (customerRequests.get(customerId) !== entry) {
      return null;
    }

    dispatch({
      type: "CUSTOMER_REQUEST_SUCCEEDED",
      payload: {
        id: customerId,
        requestId,
        data: response.data,
      },
    });

    return response.data;
  })
  .catch(error => {
    if (error.code === "ERR_CANCELED") {
      return null;
    }

    if (customerRequests.get(customerId) !== entry) {
      return null;
    }

    dispatch({
      type: "CUSTOMER_REQUEST_FAILED",
      payload: {
        id: customerId,
        requestId,
        error: "Customer API failed",
      },
    });

    throw error;
  })
  .finally(() => {
    // Never remove a newer request.
    if (customerRequests.get(customerId) === entry) {
      customerRequests.delete(customerId);
    }
  });
```

Even if R1's handler executes late, it cannot dispatch a successful response because the registry now contains R2.

## **5. Add reducer-level validation**

Never rely only on the Thunk for race-condition protection.

The reducer should independently validate the request ID.

```javascript
const initialState = {
  byId: {},
};

function customerReducer(state = initialState, action) {
  switch (action.type) {
    case "CUSTOMER_REQUEST_STARTED": {
      const { id, requestId } = action.payload;

      return {
        ...state,
        byId: {
          ...state.byId,
          [id]: {
            ...state.byId[id],
            status: "loading",
            requestId,
          },
        },
      };
    }

    case "CUSTOMER_REQUEST_SUCCEEDED": {
      const { id, requestId, data } = action.payload;

      const current = state.byId[id];

      // Reject stale responses.
      if (!current || current.requestId !== requestId) {
        return state;
      }

      return {
        ...state,
        byId: {
          ...state.byId,
          [id]: {
            data,
            status: "succeeded",
            requestId,
            updatedAt: Date.now(),
          },
        },
      };
    }

    case "CUSTOMER_REQUEST_FAILED": {
      const { id, requestId, error } = action.payload;

      const current = state.byId[id];

      if (!current || current.requestId !== requestId) {
        return state;
      }

      return {
        ...state,
        byId: {
          ...state.byId,
          [id]: {
            ...current,
            status: "failed",
            error,
          },
        },
      };
    }

    default:
      return state;
  }
}
```

The reducer is the final authority. Even if a stale action gets dispatched accidentally, it cannot overwrite newer data.

## **6. Complete race-condition flow**

## **Request lifecycle**

1. **R1 starts**

   Registry and Redux both identify R1 as active.
2. **All components unmount**

   Subscriber count reaches zero. R1 is removed from the registry and aborted.
3. **R2 starts**

   A new registry entry is created. Redux now stores R2 as the active request ID.
4. **R2 succeeds**

   Registry identity and reducer request ID both match. Data is accepted.
5. **R1 handler executes late**

   Registry identity does not match. Its result is ignored. Even if dispatched, the reducer rejects it.

R2 remains authoritative

## **7. Senior-level points to mention**

| Protection               | Responsibility                            |
| ------------------------ | ----------------------------------------- |
| Unique request ID        | Distinguishes requests                    |
| Registry identity check  | Prevents stale cleanup and dispatch       |
| AbortController          | Attempts to stop unnecessary network work |
| Reducer validation       | Prevents stale state updates              |
| Per-customer request key | Keeps customer 101 and 102 independent    |

**Important:** Aborting a request does not guarantee that the server stops processing it, or that every already-scheduled callback disappears. That is why request identity validation is essential even when using AbortController.

## **Interview-ready answer**

> I would generate a unique request ID for every API request and maintain the active request in a Map keyed by customer ID.
>
> When all subscribers unmount, I remove the old request from the registry and abort its controller. If a new component mounts, it creates a new request with a different ID.
>
> Before dispatching a response, the Thunk verifies that its request entry is still the active registry entry. Additionally, the reducer compares the incoming request ID with the currently stored request ID.
>
> This gives us two layers of protection against stale responses. AbortController reduces unnecessary work, while request identity checks guarantee that an old response cannot overwrite newer Redux state.

## **Next challenge: Out-of-order responses for different customers**

**Scenario:** A dashboard switches rapidly between customer `101` and customer `102`.

* Request R1 starts for customer `101`.
* Request R2 starts for customer `102`.
* R2 completes first.
* R1 completes later.

**Question:** How would you ensure that the UI displays customer `102` and does not accidentally show customer `101` data, while still allowing the application to cache both customers?

This tests per-entity caching, selector design, route changes, and stale UI prevention.

# **Solution: Per-customer caching and stale UI prevention**

The key principle is:

**Store API responses separately by customer ID, and make the UI select data using the currently active customer ID.**

Do not store the API response in one global `customer` property. Otherwise, an older response can replace the data displayed for the currently selected customer.

## **1. Store customer data by ID**

Use a normalized Redux state structure:

```javascript
const initialState = {
  byId: {},
};
```

After both API requests complete, the state could look like this:

```javascript
{
  byId: {
    101: {
      data: { id: 101, name: "Customer A" },
      status: "succeeded"
    },
    102: {
      data: { id: 102, name: "Customer B" },
      status: "succeeded"
    }
  }
}
```

Each customer has an independent cache entry.

## **2. Update the reducer using the customer ID**

```javascript
function customerReducer(state = initialState, action) {
  switch (action.type) {
    case "CUSTOMER_REQUEST_STARTED": {
      const { id, requestId } = action.payload;

      return {
        ...state,
        byId: {
          ...state.byId,
          [id]: {
            ...state.byId[id],
            status: "loading",
            requestId,
          },
        },
      };
    }

    case "CUSTOMER_REQUEST_SUCCEEDED": {
      const { id, requestId, data } = action.payload;

      const current = state.byId[id];

      if (!current || current.requestId !== requestId) {
        return state;
      }

      return {
        ...state,
        byId: {
          ...state.byId,
          [id]: {
            data,
            status: "succeeded",
            requestId,
            updatedAt: Date.now(),
          },
        },
      };
    }

    default:
      return state;
  }
}
```

Notice that the reducer updates only:

```javascript
byId[id]
```

So a response for customer `101` cannot overwrite customer `102`.

## **3. Select data using the current route parameter**

This is particularly important.

Suppose React Router uses:

```javascript
<Route
  path="/customers/:customerId"
  element={<CustomerDashboard />}
/>
```

The component should read the current customer ID from the URL.

```javascript
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function CustomerDashboard() {
  const { customerId } = useParams();

  const customer = useSelector(
    state => state.customers.byId[customerId]?.data
  );

  const status = useSelector(
    state => state.customers.byId[customerId]?.status
  );

  if (status === "loading" && !customer) {
    return <p>Loading customer...</p>;
  }

  if (status === "failed") {
    return <p>Unable to load customer.</p>;
  }

  if (!customer) {
    return <p>No customer data available.</p>;
  }

  return (
    <div>
      <h2>{customer.name}</h2>
      <p>Customer ID: {customer.id}</p>
    </div>
  );
}
```

When the route changes from `/customers/101` to `/customers/102`, the selector automatically reads customer `102` from Redux.

The old response can still update customer `101`'s cache, but it cannot change what the component selects.

## **4. Dispatch API requests when the route changes**

```javascript
function CustomerDashboard() {
  const { customerId } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCustomer(customerId));
  }, [customerId, dispatch]);

  // Select and render the current customer's data.
}
```

The dependency on `customerId` is important.

When the route changes, the effect runs again and requests the newly selected customer.

## **5. Prevent stale data during route transitions**

There is one subtle issue worth mentioning in a senior interview.

Suppose customer `101` is already loaded. The user navigates to customer `102`, but the request for `102` takes five seconds.

If you use a single local state variable:

```javascript
const [customer, setCustomer] = useState(null);
```

you might accidentally continue displaying customer `101` while customer `102` is loading.

Using the route-based Redux selector avoids this because it selects only:

```javascript
state.customers.byId[customerId]
```

If customer `102` has no data yet, the UI shows its loading state rather than customer `101`'s data.

You can also show cached customer `102` data immediately while refreshing it in the background.

## **6. Understand the expected request order**

**Request timeline**

1. **R1 starts for customer 101**

   Redux creates `byId[101]`.
2. **R2 starts for customer 102**

   Redux creates `byId[102]`.
3. **R2 completes first**

   Only `byId[102]` is updated.
4. **R1 completes later**

   Only `byId[101]` is updated.

Customer 101

**Cached**

Available

Customer 102

**Displayed**

Available

Both responses are useful. We don't need to discard R1 simply because the user navigated away.

## **7. Senior-level considerations**

| Concern                           | Solution                              |
| --------------------------------- | ------------------------------------- |
| Responses arrive out of order     | Store data by customer ID             |
| Older request for same customer   | Validate request ID                   |
| User changes route                | Select using current route ID         |
| Old customer data appears briefly | Avoid a single shared customer state  |
| Cache both customers              | Maintain normalized `byId` state      |
| Avoid unnecessary requests        | Cache TTL and in-flight deduplication |

### **Important distinction: Request IDs versus customer IDs**

* **Customer ID** identifies which entity the response belongs to.
* **Request ID** identifies which request is allowed to update that entity.

You need both. Per-customer storage alone does not prevent an older request for customer `101` from overwriting a newer request for customer `101`.

## **Interview-ready answer**

> I would use normalized Redux state with a `byId` object, where every customer has an independent cache entry.
>
> Every API response updates only the entry corresponding to its customer ID. I would also use request IDs to prevent older requests for the same customer from overwriting newer responses.
>
> In the React component, I would read the current customer ID from React Router's `useParams` and select the corresponding customer from Redux.
>
> This ensures that when the user navigates from customer 101 to customer 102, the UI displays customer 102, even if the response for customer 101 arrives later. Both responses can still be cached independently.

## **Next senior-level challenge: Shared data with different permissions**

**Scenario:** Three components display the same customer data:

* Customer Profile can see name, email and phone.
* Account Summary can see name and account balance.
* Transaction Dashboard can see name and transaction history.

The backend returns the complete customer response, but the logged-in user's permissions can change while the dashboard is open.

**Question:** How would you design Redux state, selectors and API authorization so that restricted customer information is never exposed to components that should not access it?

This tests secure state management, backend authorization, selectors, and cache invalidation.

# **Solution: Secure Redux state management with role-based permissions**

For a banking application, I would use **backend authorization as the primary security boundary and frontend permission checks as an additional UI protection layer.**

The most important principle is:

> Hiding sensitive data in React is not security. The backend must authorize every request and return only the information the user is permitted to access.

Let's design this step by step.

## **1. Backend: Enforce authorization before returning data**

Avoid relying on one unrestricted API that returns every customer field to every user.

A better API design separates data according to permissions:

| API                               | Required permission     | Returned information      |
| --------------------------------- | ----------------------- | ------------------------- |
| `GET /customers/101/profile`      | `CUSTOMER_PROFILE_READ` | Name, email, phone        |
| `GET /customers/101/account`      | `ACCOUNT_SUMMARY_READ`  | Name, balance             |
| `GET /customers/101/transactions` | `TRANSACTIONS_READ`     | Name, transaction history |

The backend should validate:

* User authentication.
* Customer-level access.
* Role and permission.
* Account ownership or assigned relationship.
* Resource-level authorization.

Example:

```javascript
app.get(
  "/customers/:id/account",
  authenticateUser,
  authorize("ACCOUNT_SUMMARY_READ"),
  getAccountSummary
);
```

The authorization middleware must verify access to the requested customer, not merely check that the user has a general role.

If permission is missing, return `403 Forbidden`.

**Why separate APIs?**

A user authorized to see account balance should not automatically receive email, phone number or transaction information.

Even if the frontend accidentally exposes a response, the backend should never have returned unauthorized fields.

## **2. Redux: Store data according to its security domain**

Avoid keeping the complete customer response in one unrestricted Redux object.

Instead, maintain separate slices or separate access-controlled cache entries.

Example:

```javascript
const initialState = {
  profileById: {},
  accountById: {},
  transactionsById: {},
};
```

A possible state structure:

```javascript
{
  profileById: {
    101: {
      name: "Customer A",
      email: "customer@example.com",
      phone: "1234567890"
    }
  },

  accountById: {
    101: {
      name: "Customer A",
      balance: 50000
    }
  },

  transactionsById: {
    101: [
      { id: 1, amount: 5000 }
    ]
  }
}
```

This separates data by domain and makes permission-based cache management easier.

However, separate slices alone are not a security boundary. Any JavaScript code with access to the Redux store can potentially inspect its contents.

## **3. Frontend: Use centralized permission selectors**

Store the current user's permissions separately.

```javascript
const initialAuthState = {
  permissions: [],
};
```

Example:

```javascript
{
  permissions: [
    "CUSTOMER_PROFILE_READ",
    "ACCOUNT_SUMMARY_READ"
  ]
}
```

Create a reusable selector:

```javascript
export const selectHasPermission = (state, permission) =>
  state.auth.permissions.includes(permission);
```

Then create domain-specific selectors:

```javascript
export const selectCustomerProfile = (state, customerId) => {
  if (!selectHasPermission(state, "CUSTOMER_PROFILE_READ")) {
    return null;
  }

  return state.customers.profileById[customerId] ?? null;
};
```

```javascript
export const selectAccountSummary = (state, customerId) => {
  if (!selectHasPermission(state, "ACCOUNT_SUMMARY_READ")) {
    return null;
  }

  return state.customers.accountById[customerId] ?? null;
};
```

```javascript
export const selectTransactions = (state, customerId) => {
  if (!selectHasPermission(state, "TRANSACTIONS_READ")) {
    return null;
  }

  return state.customers.transactionsById[customerId] ?? null;
};
```

These selectors help prevent unauthorized information from being rendered through normal application flows.

But remember: selectors do not remove data from Redux. They only control what the component receives through that selector.

## **4. Components: Check permissions before rendering**

For example, Customer Profile:

```javascript
function CustomerProfile({ customerId }) {
  const profile = useSelector(state =>
    selectCustomerProfile(state, customerId)
  );

  const allowed = useSelector(state =>
    selectHasPermission(state, "CUSTOMER_PROFILE_READ")
  );

  if (!allowed) {
    return <p>You don't have permission to view this profile.</p>;
  }

  if (!profile) {
    return <p>Profile information unavailable.</p>;
  }

  return (
    <div>
      <h2>{profile.name}</h2>
      <p>{profile.email}</p>
      <p>{profile.phone}</p>
    </div>
  );
}
```

Apply the same pattern to Account Summary and Transaction Dashboard with their respective permissions.

## **5. What happens when permissions change?**

This is the most important part of the scenario.

Suppose initially the user has:

```javascript
[
  "CUSTOMER_PROFILE_READ",
  "ACCOUNT_SUMMARY_READ",
  "TRANSACTIONS_READ"
]
```

Later, the administrator removes:

```javascript
"ACCOUNT_SUMMARY_READ"
```

The frontend must not continue showing the previously cached account balance.

I would implement a centralized permission update flow.

```javascript
function permissionsUpdated(state, action) {
  state.permissions = action.payload.permissions;
}
```

Then clear unauthorized cached data.

For example, in a Redux Toolkit slice:

```javascript
permissionsUpdated(state, action) {
  const permissions = action.payload.permissions;

  state.auth.permissions = permissions;

  if (!permissions.includes("ACCOUNT_SUMMARY_READ")) {
    state.customers.accountById = {};
  }

  if (!permissions.includes("CUSTOMER_PROFILE_READ")) {
    state.customers.profileById = {};
  }

  if (!permissions.includes("TRANSACTIONS_READ")) {
    state.customers.transactionsById = {};
  }
}
```

This is illustrative: in a real application, authentication and customer data may live in separate slices. A root-level reducer or coordinated logout/permission-change action can clear the appropriate caches atomically.

Also:

* Abort in-flight requests for revoked permissions.
* Reject late responses from requests started under old permissions.
* Refetch only after the new permissions have been verified.
* Clear sensitive data on logout and user/account switching.

## **6. Prevent late API responses from restoring revoked data**

Consider this race condition:

1. User has permission to view account balance.
2. Account API request starts.
3. Administrator revokes account permission.
4. Redux clears the account cache.
5. The old API request completes.
6. Its response tries to populate Redux again.

Simply clearing the cache is insufficient.

Use a permission or authorization version.

For example:

```javascript
const requestContext = {
  requestId: "request-123",
  authVersion: 5,
};
```

When permissions change, increment the version:

```javascript
state.auth.authVersion += 1;
```

When the request succeeds, validate both identifiers:

```javascript
if (
  action.payload.authVersion !== state.auth.authVersion ||
  action.payload.requestId !== current.requestId
) {
  return state;
}
```

The response is ignored if it belongs to an earlier authorization context.

For production, also check the permission required by that specific data domain, rather than relying only on a global version.

## **7. Cache isolation: Include user and permission context**

A further issue arises when multiple users access the same application on the same browser.

Do not use only the customer ID as the cache key.

A safer conceptual cache key is:

```javascript
const cacheKey = `${userId}:${customerId}:${permissionVersion}`;
```

This prevents accidentally reusing data cached under another user's authorization context.

When the authenticated user changes, clear the previous user's sensitive cache.

Never persist sensitive banking data in localStorage or sessionStorage without a carefully reviewed security requirement. In-memory Redux state is generally preferable, but it is not protected from malicious JavaScript running in the page.

## **8. Architecture overview**

**Backend authorization**

Authentication · Customer access · Permission validation

**Profile API**

Name, email, phone

**Account API**

Name, balance

**Transactions API**

Name, transactions

**Redux state**

Separate caches · Permission-aware selectors · Request version checks

**Profile**

**Account**

**Transactions**

## **Interview-ready answer**

> I would implement authorization primarily at the backend. Every API endpoint would validate the user's permissions and customer-level access before returning sensitive information.
>
> On the frontend, I would maintain separate Redux cache entries for profile, account and transaction data, with centralized permission selectors controlling what components can access through the application.
>
> If permissions change, I would update the authorization state, immediately clear data that is no longer permitted, abort relevant in-flight requests and use an authorization version to reject late responses.
>
> I would also isolate caches by authenticated user and permission context to prevent data leakage when users or permissions change.
>
> Finally, I would never treat frontend selectors or hidden components as security controls. Backend authorization remains the source of truth.

## **Senior interview follow-up**

**Scenario: Permission revoked while the user is actively viewing sensitive data**

The user is viewing an account balance. An administrator revokes their permission, but the browser is still open and no page refresh occurs.

**How would you detect permission changes in real time and immediately protect the UI?**

Consider WebSockets or server-sent events, token/session validation, Redux cache cleanup, in-flight request cancellation and what happens if the notification itself is missed.

# **Solution: Real-time permission revocation in a React banking application**

I would implement a **server-driven permission revocation mechanism** using WebSockets or Server-Sent Events (SSE), combined with backend authorization checks and immediate frontend cache cleanup.

The key principle is:

> Permission revocation must take effect on the server immediately. The frontend notification makes the UI respond quickly, but it must never be the only security mechanism.

## **1. Detect permission changes using WebSockets**

Suppose an administrator revokes:

```javascript
ACCOUNT_SUMMARY_READ
```

The backend publishes a permission-change event to the affected user's active sessions.

Example event:

```json
{
  "event": "PERMISSION_REVOKED",
  "userId": "user-123",
  "customerId": "101",
  "permission": "ACCOUNT_SUMMARY_READ",
  "permissionVersion": 6,
  "timestamp": "2026-12-27T10:30:00Z"
}
```

The React application maintains an authenticated WebSocket connection.

When this event arrives, the frontend immediately:

1. Updates its permission state.
2. Hides the restricted account information.
3. Clears the account-related Redux cache.
4. Aborts relevant in-flight requests.
5. Prevents old responses from repopulating the cache.

For a one-way notification channel, SSE is also suitable. WebSockets are useful when the application needs bidirectional real-time communication.

## **2. Centralize permission handling in Redux**

Avoid implementing permission-revocation logic separately in every component.

Create one central action:

```javascript
const permissionRevoked = payload => ({
  type: "PERMISSION_REVOKED",
  payload,
});
```

When the WebSocket receives an event:

```javascript
socket.onmessage = event => {
  const message = JSON.parse(event.data);

  if (message.event === "PERMISSION_REVOKED") {
    store.dispatch(permissionRevoked(message));
  }
};
```

The reducer updates the permission state and removes unauthorized data.

## **3. Immediately clear sensitive Redux data**

For example, maintain separate state:

```javascript
const initialState = {
  permissions: [],
  permissionVersion: 5,
  accountById: {},
  profileById: {},
  transactionsById: {},
};
```

When account permission is revoked:

```javascript
function securityReducer(state = initialState, action) {
  switch (action.type) {
    case "PERMISSION_REVOKED": {
      const {
        permission,
        permissionVersion,
      } = action.payload;

      if (permissionVersion <= state.permissionVersion) {
        return state;
      }

      const nextState = {
        ...state,
        permissionVersion,
      };

      if (permission === "ACCOUNT_SUMMARY_READ") {
        nextState.accountById = {};
        nextState.permissions =
          state.permissions.filter(
            item => item !== permission
          );
      }

      return nextState;
    }

    default:
      return state;
  }
}
```

In a real Redux application, I would use a root reducer or coordinated reducers to clear the account cache and update the authorization state together. The example illustrates the intended state transition.

**Important:** Permission versions should be monotonic and validated against the authenticated user's current authorization context. An older notification must never restore an earlier permission state.

## **4. Cancel in-flight API requests**

Clearing Redux data is not enough.

Consider this sequence:

* Account API request starts.
* Administrator revokes permission.
* Redux account cache is cleared.
* Previous API request completes.
* Its response attempts to populate Redux again.

We must prevent that.

Maintain an authorization version with every request.

```javascript
const requestContext = {
  requestId: "request-101",
  permissionVersion: 5,
};
```

When permission is revoked, the version changes to `6`.

Before accepting a response:

```javascript
if (
  action.payload.permissionVersion !==
  state.permissionVersion
) {
  return state;
}
```

Also abort active requests belonging to the revoked permission:

```javascript
function abortAccountRequests() {
  for (const [key, request] of customerRequests) {
    if (request.permission === "ACCOUNT_SUMMARY_READ") {
      customerRequests.delete(key);
      request.controller.abort();
    }
  }
}
```

Call this from centralized permission-revocation handling.

This gives us two protections:

* `AbortController` stops unnecessary client-side work where possible.
* Authorization-version validation prevents late responses from updating Redux.

## **5. Protect the component immediately**

The account component should depend on current permission state.

```javascript
function AccountSummary({ customerId }) {
  const allowed = useSelector(state =>
    state.security.permissions.includes(
      "ACCOUNT_SUMMARY_READ"
    )
  );

  const account = useSelector(
    state => state.security.accountById[customerId]
  );

  if (!allowed) {
    return <p>Access to account information has been revoked.</p>;
  }

  if (!account) {
    return <p>Account information unavailable.</p>;
  }

  return (
    <div>
      <h2>{account.name}</h2>
      <p>Balance: {account.balance}</p>
    </div>
  );
}
```

When the permission event arrives, Redux updates and React rerenders the component.

The sensitive information is no longer rendered.

However, remember that this is a UI protection measure. The actual authorization enforcement must happen at the backend.

## **6. Backend authorization and session validation**

Every protected API request must independently verify authorization.

For example:

```javascript
app.get(
  "/customers/:id/account",
  authenticateUser,
  authorize("ACCOUNT_SUMMARY_READ"),
  getAccountSummary
);
```

The backend must check the current permission state, not blindly trust permissions embedded in an old access token.

For example, if the token contains:

```json
{
  "sub": "user-123",
  "permissionVersion": 5
}
```

But the server's current permission version is `6`, the backend must not accept the old authorization context for protected operations.

Possible strategies:

* Validate the session or permission version against a server-side session store.
* Use short-lived access tokens with revocation/session checks.
* Use token introspection where appropriate.
* Maintain a server-side revocation mechanism for active sessions.

For sensitive banking operations, checking authorization at the service/resource layer is essential, even if the API gateway has already authenticated the request.

## **7. What if the WebSocket notification is missed?**

This is a critical senior-level consideration.

WebSocket notifications are not guaranteed to reach a disconnected browser. The user might lose network connectivity or the browser might suspend the connection.

I would implement a **permission resynchronization mechanism**.

**Permission synchronization flow**

1. **WebSocket notification**

   Receive `PERMISSION_REVOKED` and immediately clear restricted data.
2. **Connection lost**

   Mark the permission state as potentially stale. Do not assume the previous permissions remain valid.
3. **Reconnect**

   Authenticate the connection and fetch the latest permissions from the backend.
4. **Compare permission versions**

   Apply the latest permission snapshot and clear any data no longer authorized.
5. **Resume protected operations**

   Allow protected data fetching only after authorization has been revalidated.

I would also use:

* Periodic permission/session validation as a fallback.
* Revalidation when the browser tab becomes active again.
* A sequence number or permission version to detect missed events.
* Server-side session invalidation when the user loses access.
* A safe default: if authorization cannot be verified, don't display sensitive cached data.

For example:

```javascript
async function refreshPermissions() {
  const response = await axios.get("/api/me/permissions");

  store.dispatch({
    type: "PERMISSIONS_SYNCHRONIZED",
    payload: response.data,
  });
}
```

If the browser reconnects and the server returns permission version `6`, but Redux still has version `5`, the application applies the new permission snapshot and removes restricted data.

## **8. WebSockets vs SSE vs polling**

| Approach   | Best use                                              |
| ---------- | ----------------------------------------------------- |
| WebSockets | Bidirectional real-time communication                 |
| SSE        | Server-to-client permission notifications             |
| Polling    | Fallback when persistent connections aren't available |

For this scenario, I would choose WebSockets or SSE. SSE is sufficient if the browser only needs to receive permission updates.

## **9. Additional banking security considerations**

For a production banking application:

1. **Don't persist sensitive cache unnecessarily:** Avoid persisting account balances and transaction data in localStorage.
2. **Clear all relevant caches:** Include Redux state, RTK Query cache, component-local state and any application-level data caches.
3. **Protect other active sessions:** Revoke access across all active browser sessions and devices, not just the current connection.
4. **Handle notification ordering:** Ignore older permission versions and resynchronize if a version gap is detected.
5. **Protect sensitive operations:** Recheck permissions on the backend at the time of every operation.
6. **Audit revocations:** Record who revoked access, which permission changed and when.

One important limitation: clearing browser state cannot erase information already viewed, copied or captured by the user. The goal is to prevent further unauthorized access.

## **Complete architecture**

**Administrator revokes permission**

Authorization service updates permission version

**Backend event publisher**

Publishes permission-revocation event

**WebSocket / SSE**

Notifies all active user sessions

**React + Redux security handler**

Update permissions · Clear cache · Abort requests

**Protected UI**

Restricted information is no longer rendered

**Backend independently validates every protected request.**

**Reconnect and resynchronize if an event is missed.**

## **Interview-ready answer**

> I would implement real-time permission revocation using WebSockets or SSE. When an administrator revokes a permission, the backend publishes an event to all active sessions belonging to that user.
>
> The frontend handles this event centrally in Redux. It immediately updates the permission state, clears the restricted cache and aborts relevant in-flight API requests.
>
> To prevent late API responses from restoring sensitive information, I would associate requests with a permission version and validate that version before updating Redux.
>
> However, I would not depend exclusively on WebSocket notifications. If a notification is missed, the application must resynchronize permissions on reconnection, tab focus and periodic session validation.
>
> Most importantly, the backend must validate current authorization on every protected API request. Frontend permission checks are only for controlling the UI, not enforcing security.

## **Next senior-level challenge: Permission revocation during a financial transaction**

**Scenario:**

A user has permission to initiate a bank transfer.

1. The user submits a ₹50,000 transfer.
2. The backend validates the user's permission.
3. The administrator revokes the user's transfer permission.
4. The transfer request is still processing.
5. The backend is about to debit the account.

**Question:** At what point should the backend enforce permission revocation? How would you prevent a transfer from proceeding if permission is revoked during processing, without creating inconsistent financial records?

This tests authorization timing, database transactions, concurrency control, idempotency and financial consistency.

# **Solution: Permission revoked after debit but before external transfer**

**My answer: The outbox worker should not blindly send the transfer. It must check the transfer's authorization and execution state against a clearly defined cancellation policy.**

However, there is an important banking distinction:

* The user's permission to initiate a new transfer can be revoked.
* An already accepted and debited transfer is a separate business operation.
* Revoking permission does not automatically reverse an existing financial commitment.

I would design this using a **transaction state machine, controlled dispatch, idempotency and compensation**.

## **1. Define the transfer state machine**

Instead of using only `SUCCESS` and `FAILED`, maintain explicit intermediate states.

**RECEIVED**

**AUTHORIZED**

**DEBITED / DISPATCH_PENDING**

**DISPATCHING**

**SUBMITTED**

SUCCESS

**CANCELLED**

REFUND PENDING

REFUNDED

The important distinction is between `DISPATCH_PENDING` and `SUBMITTED`.

Before external submission, the transfer may still be cancellable. After submission, the payment network may already have accepted responsibility for processing it.

## **2. Should the outbox worker send the transfer?**

There are two possible situations.

**Case A: Transfer permission is revoked before dispatch authorization**

If the business policy says revocation cancels pending transfers, the worker should not dispatch.

It should:

1. Acquire the transfer's execution lock.
2. Check its current status.
3. Check whether it has been cancelled.
4. Verify the applicable authorization policy.
5. Atomically transition it to `CANCELLED`.
6. Initiate a refund workflow for the existing debit.

**Case B: Transfer has already been authorized for dispatch**

If the transfer has crossed the defined dispatch commitment point, revoking permission for future transfers should not automatically cancel it.

The worker should continue the existing transfer, unless a separate fraud, sanctions, compliance or explicit cancellation policy requires it to stop.

This distinction is important: permission revocation is not automatically equivalent to cancellation of an already accepted financial instruction.

## **3. Prevent the race between cancellation and dispatch**

Consider two concurrent operations:

* Administrator cancels a pending transfer.
* Outbox worker attempts to dispatch it.

Both must coordinate using the transfer record.

Example transfer table:

```sql
CREATE TABLE transfers (
  transfer_id VARCHAR(100) PRIMARY KEY,
  user_id BIGINT NOT NULL,
  amount DECIMAL(15,2) NOT NULL,
  status VARCHAR(30) NOT NULL,
  idempotency_key VARCHAR(100) NOT NULL,
  version BIGINT NOT NULL DEFAULT 1,
  UNIQUE(user_id, idempotency_key)
);
```

The worker claims a pending transfer atomically:

```sql
UPDATE transfers
SET status = 'DISPATCHING',
    version = version + 1
WHERE transfer_id = 'TXN-10001'
  AND status = 'DISPATCH_PENDING';
```

The worker must check that exactly one row was updated before proceeding.

Cancellation uses a competing conditional update:

```sql
UPDATE transfers
SET status = 'CANCELLED',
    version = version + 1
WHERE transfer_id = 'TXN-10001'
  AND status = 'DISPATCH_PENDING';
```

Only one operation can successfully transition the record from `DISPATCH_PENDING`.

* If cancellation wins, the worker cannot claim it.
* If the worker wins, cancellation must follow the policy for an already dispatching transfer.

For stronger coordination, use row-level locking and a short database transaction.

**Important:** A database status update alone cannot atomically guarantee whether an external network received a request. That boundary requires idempotency and reconciliation.

## **4. Use idempotency at the external payment provider**

Suppose the worker sends the transfer successfully, but crashes before recording the provider response.

On restart, it may attempt the same transfer again.

Without idempotency, the customer could be debited twice externally.

Use a stable payment reference:

```javascript
const paymentRequest = {
  transferId: "TXN-10001",
  idempotencyKey: "TXN-10001",
  amount: 50000,
  currency: "INR",
  beneficiaryAccount: "XXXXXXXX"
};
```

The same key must be used for every retry of the same logical payment.

The payment provider should recognize duplicate requests and return the existing payment result rather than processing a second transfer.

If the provider doesn't support idempotency, the integration needs a reliable status enquiry and reconciliation mechanism before retrying uncertain requests.

## **5. Implement compensation when cancellation wins**

Remember that the account was already debited.

Simply changing the transfer status to `CANCELLED` would leave the customer's money missing.

We need a compensating financial operation.

For example:

Original debit:

| Account                   | Entry  | Amount  |
| ------------------------- | ------ | ------- |
| Customer account          | Debit  | ₹50,000 |
| Transfer clearing account | Credit | ₹50,000 |

Compensating refund:

| Account                   | Entry  | Amount  |
| ------------------------- | ------ | ------- |
| Transfer clearing account | Debit  | ₹50,000 |
| Customer account          | Credit | ₹50,000 |

Both operations should be recorded as separate, immutable ledger entries.

Never delete the original debit to make the history appear as if it never happened.

The refund must have its own idempotency key, such as:

```javascript
const refundKey = "REFUND-TXN-10001";
```

This prevents duplicate refunds.

## **6. Use the transactional outbox correctly**

The original transfer transaction should atomically write:

1. Transfer record.
2. Debit ledger entry.
3. Outbox event.

Example:

```sql
BEGIN;

-- Update account balance.
-- Insert debit and clearing ledger entries.
-- Create transfer in DISPATCH_PENDING state.

INSERT INTO outbox_events (
  event_id,
  aggregate_id,
  event_type,
  payload
)
VALUES (
  'EVENT-10001',
  'TXN-10001',
  'TRANSFER_DISPATCH_REQUESTED',
  '{"transferId":"TXN-10001"}'
);

COMMIT;
```

The worker reads the outbox event, claims the transfer and applies the dispatch policy.

If cancellation wins before dispatch, mark the transfer cancelled and create a refund instruction through another transaction and outbox event.

This is a good use case for a Saga-style workflow.

## **7. Handle uncertain external outcomes**

One particularly important scenario:

1. Worker sends ₹50,000 to the payment provider.
2. Provider accepts the transfer.
3. Worker crashes before updating the database.
4. Administrator revokes permission.
5. Worker restarts.

The system must not assume the payment failed.

It should:

* Query the provider using the original transfer reference.
* If successful, record `SUCCESS`.
* If still processing, record or retain `SUBMITTED`.
* If definitively rejected, initiate compensation.
* If the outcome is unknown, retain an `UNKNOWN` or reconciliation-pending state and do not submit a new payment with a different idempotency key.

The permission revocation should not cause a second payment attempt or an automatic refund when the original payment may already have succeeded.

## **8. Recommended architecture**

| Component              | Responsibility                            |
| ---------------------- | ----------------------------------------- |
| Authorization service  | Validate permission for new transfers     |
| Transfer service       | Maintain transfer state machine           |
| Database               | Atomic debit, ledger and transfer records |
| Outbox                 | Reliable dispatch events                  |
| Outbox worker          | Claim and dispatch eligible transfers     |
| Payment provider       | Process idempotent external instructions  |
| Refund service         | Compensate cancelled transfers            |
| Reconciliation service | Resolve uncertain payment outcomes        |

## **Interview-ready answer**

> I would not blindly send every outbox event. The worker must check the transfer state and apply the business cancellation policy before dispatch.
>
> I would distinguish between a transfer that is pending dispatch and one that has already been submitted to the external payment network.
>
> For a pending transfer, if revocation policy requires cancellation, I would atomically transition it to CANCELLED and initiate a compensating refund because the customer's account has already been debited.
>
> To prevent a race between the worker and administrator, I would use conditional state transitions or row-level locking. Only one operation can win the transition from DISPATCH_PENDING.
>
> I would use a stable idempotency key with the external payment provider to prevent duplicate transfers. If the worker crashes after external submission, I would reconcile the payment status before retrying.
>
> Finally, I would use a transactional outbox and immutable ledger entries so that transfer execution, cancellation and refund remain auditable and financially consistent.

## **Important senior-level distinction**

There are actually two different kinds of authorization:

1. **User authorization:** Is this user allowed to initiate a transfer?
2. **Execution authorization:** Is this already accepted transfer still allowed to proceed under the bank's current operational, fraud and compliance policies?

Revoking the first does not necessarily cancel the second.

The bank must define the exact point at which an accepted transfer becomes committed to execution.

## **Next challenge: External payment timeout and uncertain status**

**Scenario:**

1. The outbox worker submits ₹50,000 to the payment provider.
2. The provider processes the payment successfully.
3. The provider's response times out.
4. Your database still shows `DISPATCHING`.
5. The worker retries after a crash.

**Question:** How would you guarantee that the customer is not charged twice and that the database eventually reflects the correct payment status?

This tests idempotency, payment-status reconciliation, retry policies, distributed transactions and exactly-once business effects.
