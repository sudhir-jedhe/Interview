***using thunk.md***

Here is the complete implementation using **Classic / Old Redux (pre-Toolkit)** with traditional Action Creators, action types, and `redux-thunk` middleware.

### 1. Old Redux Store & Thunk (`store.js`)

```javascript
import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import axios from 'axios';

// Axios Instance
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
});

// Action Types
const TYPES = {
  FETCH_USERS_REQUEST: 'FETCH_USERS_REQUEST',
  FETCH_USERS_SUCCESS: 'FETCH_USERS_SUCCESS',
  FETCH_USERS_FAILURE: 'FETCH_USERS_FAILURE',
};

// Async Action Creator using Thunk
export const fetchUsers = () => {
  return async (dispatch) => {
    dispatch({ type: TYPES.FETCH_USERS_REQUEST });
    try {
      const response = await api.get('/users');
      dispatch({ type: TYPES.FETCH_USERS_SUCCESS, payload: response.data });
    } catch (err) {
      dispatch({ type: TYPES.FETCH_USERS_FAILURE, payload: err.message });
    }
  };
};

// Initial State
const initialState = {
  list: [],
  loading: false,
  error: null,
};

// Classic Reducer (Switch Case)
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

// Create Store with Thunk Middleware
export const store = createStore(userReducer, applyMiddleware(thunk));

```

---

### 2. React Component (`UserListOldThunk.jsx`)

```javascript
import React, { useEffect } from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { store, fetchUsers } from './store';

function Users() {
  const dispatch = useDispatch();
  const { list: users, loading, error } = useSelector((state) => state);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) return <p className="text-center py-4">Loading via Old Redux Thunk...</p>;
  if (error) return <p className="text-center py-4 text-red-500">Error: {error}</p>;

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100 font-sans">
      <h1 className="text-xl font-bold text-gray-800 mb-4 text-center">Users (Old Redux Thunk)</h1>
      <ul className="space-y-2 max-h-60 overflow-y-auto">
        {users.map((user) => (
          <li key={user.id} className="p-3 bg-gray-50 rounded-lg text-sm">
            <p className="font-semibold">{user.name}</p>
            <p className="text-xs text-gray-500">{user.email}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function UserListOldThunk() {
  return (
    <Provider store={store}>
      <Users />
    </Provider>
  );
}

```

Here is a curated set of interview questions based specifically on this stripped-down **`using thunk.md`** implementation (`store.js` and `UserListOldThunk.jsx`), highlighting what changes when you remove Axios interceptors, timeouts, and rich UI states—from **fundamentals** to **advanced scenarios** and **security**.

---

## 1. Basic / Fundamentals

### Q1. How does this `store.js` differ from your earlier `using redux pretoolkit.md` implementation?

* **Answer:** The core Redux + Thunk architecture is identical (`legacy_createStore`, named `{ thunk }` import, `TYPES`, switch reducer). The key difference is that `api` is now a **bare** `axios.create({ baseURL })` instance defined inline in `store.js`:
* **No `timeout`** configured.
* **No Request Interceptor** (no automatic `Authorization` header injection).
* **No Response Interceptor** (no global `401` handling/logout).
* Error handling falls back directly to `err.message` instead of `error.response?.data?.message || error.message`.

### Q2. Why is `api` tightly coupled inside `store.js`, and why is that a problem in larger apps?

* **Answer:** Defining `const api = axios.create(...)` privately inside `store.js` means no other module (other reducers, thunks, or components) can reuse the same Axios instance or its configuration. Extracting `api` into a dedicated `api.js` module allows centralized configuration, interceptors, and easier mocking in unit tests.

### Q3. Why does `fetchUsers()` return `async (dispatch) => { ... }` instead of calling `api.get('/users')` directly inside `UserListOldThunk.jsx`?

* **Answer:** Moving async logic into a thunk keeps the React component (`Users`) purely declarative—it only dispatches `fetchUsers()` and renders state (`list`, `loading`, `error`). It also allows multiple components to reuse the same `fetchUsers` action creator without duplicating `try/catch` and `loading` state logic.

---

## 2. Intermediate / Code-Specific Gotchas

### Q4. In `catch (err)`, you wrote `payload: err.message`. What happens if the server returns `{ message: "Rate limit exceeded" }` with HTTP `429`?

* **Answer:** `err.message` will be Axios's generic string (`"Request failed with status code 429"`), **not** the server's helpful message (`"Rate limit exceeded"`). Reading `err.response?.data?.message || err.message` surfaces the backend's actual message while still keeping a fallback for network errors.

### Q5. Because `api` has no `timeout` configured, what happens if `/users` hangs indefinitely?

* **Answer:** `loading` stays `true` forever, and the user is stuck looking at `"Loading via Old Redux Thunk..."` until the browser or server closes the connection. Setting a `timeout` (e.g., `timeout: 10000`) in `axios.create` ensures the request fails cleanly and triggers `FETCH_USERS_FAILURE`.

### Q6. In `Users`, you wrote `useSelector((state) => state)`. Why is this fine for this tiny example, but risky in production?

* **Answer:** When the store only holds `{ list, loading, error }`, selecting the whole state works. Once the app grows and uses `combineReducers({ users, auth, notifications })`, any update to `auth` or `notifications` will force `Users` to re-render unnecessarily. Always select only the slice or fields needed (`useSelector((state) => state.users.list)`).

---

## 3. Advanced / Real-World Scenarios

### Q7. Scenario: You need to cancel `fetchUsers()` when the component unmounts (or prevent React 18 Strict Mode double-fetching). How do you update `store.js` and `UserListOldThunk.jsx`?

* **Answer:** Pass an `AbortSignal` into the thunk and abort it in `useEffect`'s cleanup:

```javascript
export const fetchUsers = (signal) => async (dispatch) => {
  dispatch({ type: TYPES.FETCH_USERS_REQUEST });
  try {
    const response = await api.get('/users', { signal });
    dispatch({ type: TYPES.FETCH_USERS_SUCCESS, payload: response.data });
  } catch (err) {
    if (axios.isCancel(err)) return; // Ignore intentional abort
    dispatch({ type: TYPES.FETCH_USERS_FAILURE, payload: err.message });
  }
};

```

```javascript
useEffect(() => {
  const controller = new AbortController();
  dispatch(fetchUsers(controller.signal));
  return () => controller.abort();
}, [dispatch]);

```

### Q8. Scenario: You want to avoid a second network call if `users` is already loaded. How can you do that inside `fetchUsers`?

* **Answer:** Use `getState`, which `redux-thunk` injects as the second argument:

```javascript
export const fetchUsers = () => async (dispatch, getState) => {
  const { list, loading } = getState();
  if (loading || list.length > 0) return;
  // proceed with api.get('/users')
};

```

### Q9. How would you unit test `fetchUsers` in Jest given that `api` is *not* exported from `store.js`?

* **Answer:** Because `api` is created privately inside `store.js`, you can't easily stub `api.get` directly. You would either have to mock the entire `axios` module (`jest.mock('axios')` and return a mocked `create()`) or refactor `api` into a separate file (or use `thunk.withExtraArgument(api)` to inject it cleanly).

---

## 4. Security-Related Questions

### Q10. Because this version removes the Axios auth interceptor, what happens when you later migrate it to a private API requiring authentication?

* **Answer:** Developers often fall back to manually passing headers inside every single thunk (`api.get('/users', { headers: { Authorization: ... } })`), which easily leads to inconsistent security checks, forgotten headers, or duplicated token-handling logic. Centralizing auth via `HttpOnly` cookies (`withCredentials: true`) or a shared Axios instance with origin-checked interceptors is safer and easier to audit.

### Q11. In `Users`, you render `Error: {error}`. Is there an XSS risk?

* **Answer:** React escapes strings inside `{error}` by default, so raw `<script>` tags won't execute. However, if you later swap `err.message` for raw backend error text (`err.response?.data`), be careful not to leak stack traces, internal URLs, or database errors to end users.

---

*********************************

Your using thunk.md implementation is a good example of Classic Redux + Redux Thunk + Axios. The 11 questions cover the fundamentals, but for a Senior React Developer interview, I would add deeper scenarios involving concurrency, shared API requests, race conditions, retries, authentication and state consistency.

Before that, there are a few important corrections to your existing answers.

1. Important corrections to your implementation
Area Observation Recommended improvement
Axios instance Defined privately in store.js Extract to api.js
Error handling Uses err.message Read backend error safely
API timeout Not configured Configure a suitable timeout
Redux selector Selects entire state Select only required fields
Cancellation Uses AbortSignal Also prevent stale requests updating state
Duplicate requests Only checks loading and list length Use request IDs or in-flight deduplication
Empty response No explicit handling Validate response shape
Strict Mode Can initiate repeated development requests Handle cancellation and request deduplication
Testing Axios instance is private Inject API using thunk extra arguments
One important correction to Q7
This code:
if (axios.isCancel(err)) return;

is not sufficient for every cancellation case.

Axios supports AbortController, and cancellation can be checked using:
if (axios.isCancel(err) || err.code === "ERR_CANCELED") {
  return;
}

Also, if an older request is aborted after a newer request has started, reducers should ensure the older request cannot overwrite the newer request's state.
2. Additional Senior React interview questions using this exact implementation
Level 1 – Redux Thunk fundamentals
Q12. What is the difference between a normal Redux action creator and a thunk action creator?

Answer:

A normal action creator returns a plain JavaScript action object.
const fetchUsersRequest = () => ({
  type: "FETCH_USERS_REQUEST"
});

A thunk action creator returns a function.
const fetchUsers = () => {
  return async (dispatch, getState) => {
    dispatch(fetchUsersRequest());

    // API operation
  };
};

Redux Thunk middleware intercepts the function and executes it with dispatch and getState.

Q13. Why does Redux normally accept only plain objects, but Redux Thunk allows functions?

Answer:

Redux's standard dispatch expects plain action objects.

Thunk middleware intercepts function actions before they reach the reducer and executes them.

This allows asynchronous logic to run outside reducers while keeping reducers synchronous and predictable.

Q14. Can we dispatch another action inside a thunk?

Answer: Yes.
export const fetchUsers = () => async (dispatch) => {
  dispatch({ type: "FETCH_USERS_REQUEST" });

  try {
    const response = await api.get("/users");

    dispatch({
      type: "FETCH_USERS_SUCCESS",
      payload: response.data
    });

    dispatch({
      type: "LOG_ACTIVITY",
      payload: "Users loaded"
    });
  } catch (error) {
    dispatch({
      type: "FETCH_USERS_FAILURE",
      payload: error.message
    });
  }
};

A thunk can dispatch multiple actions during its execution.
Level 2 – Real-world API scenarios
Q15. Scenario: Two components dispatch fetchUsers() simultaneously. How would you prevent duplicate API requests?

Answer:

I would use getState() to inspect the existing request status.
export const fetchUsers = () => async (dispatch, getState) => {
  const { loading, list } = getState();

  if (loading || list.length > 0) {
    return;
  }

  dispatch({ type: TYPES.FETCH_USERS_REQUEST });

  try {
    const response = await api.get("/users");

    dispatch({
      type: TYPES.FETCH_USERS_SUCCESS,
      payload: response.data
    });
  } catch (error) {
    dispatch({
      type: TYPES.FETCH_USERS_FAILURE,
      payload: error.message
    });
  }
};

However, this simple implementation has limitations around request freshness, empty results and concurrent calls.

For production, I would use a request ID or an in-flight Promise cache to ensure proper deduplication.

Q16. Scenario: The first API request takes 5 seconds. During that time, another component dispatches the same thunk. What happens?

Answer:

If the first request has already dispatched FETCH_USERS_REQUEST, the second thunk sees loading === true and returns without making another API call.

However, this prevents duplicate requests; it does not give the second caller the original Promise result.

If callers need to await the same request, I would implement Promise sharing.

Q17. Scenario: API returns an empty array. How should the component handle it?

Answer:

I would distinguish three UI states:
* Loading.
* Error.
* Empty result.
if (loading) return <p>Loading...</p>;

if (error) return <p>{error}</p>;

if (users.length === 0) {
  return <p>No users found.</p>;
}

return (
  <ul>
    {users.map(user => (
      <li key={user.id}>{user.name}</li>
    ))}
  </ul>
);

Q18. Scenario: API returns HTTP 500. What happens in this implementation?

Answer:

Axios rejects the Promise for an unsuccessful HTTP response by default.

Execution moves to the catch block, which dispatches FETCH_USERS_FAILURE.

However, err.message may only contain a generic HTTP error. I would extract a safe backend message:
const message =
  error.response?.data?.message ||
  error.message ||
  "Something went wrong";

Level 3 – Advanced concurrency scenarios
Q19. Scenario: User clicks Refresh five times quickly. How would you prevent five API requests?

Answer:

I would implement in-flight request deduplication using a shared Promise.
let usersRequest = null;

export const fetchUsers = () => async (dispatch) => {
  if (usersRequest) {
    return usersRequest;
  }

  usersRequest = (async () => {
    dispatch({
      type: TYPES.FETCH_USERS_REQUEST
    });

    try {
      const response = await api.get("/users");

      dispatch({
        type: TYPES.FETCH_USERS_SUCCESS,
        payload: response.data
      });

      return response.data;
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_USERS_FAILURE,
        payload: error.message
      });

      throw error;
    } finally {
      usersRequest = null;
    }
  })();

  return usersRequest;
};

All five callers share the same in-flight request.

This example assumes one shared users request for the entire application. In a larger application, I would key the Promise cache by endpoint and parameters.

Q20. Scenario: The user searches for React, then Redux. The React API response arrives last. How would you prevent stale results?

Answer:

I would use AbortController and request IDs.

Each search gets a unique request ID. The reducer only accepts a result if it belongs to the latest active request.
case "SEARCH_SUCCESS":
  if (action.meta.requestId !== state.requestId) {
    return state;
  }

  return {
    ...state,
    loading: false,
    results: action.payload
  };

This prevents an older response from replacing newer search results.

Q21. Scenario: The component unmounts while the API request is running. How would you cancel it?

Answer:

Pass an AbortSignal to Axios and abort it in the useEffect cleanup.
useEffect(() => {
  const controller = new AbortController();

  dispatch(fetchUsers(controller.signal));

  return () => {
    controller.abort();
  };
}, [dispatch]);

The thunk receives the signal:
export const fetchUsers = (signal) => async (dispatch) => {
  try {
    dispatch({ type: TYPES.FETCH_USERS_REQUEST });

    const response = await api.get("/users", { signal });

    dispatch({
      type: TYPES.FETCH_USERS_SUCCESS,
      payload: response.data
    });
  } catch (error) {
    if (error.code === "ERR_CANCELED") return;

    dispatch({
      type: TYPES.FETCH_USERS_FAILURE,
      payload: error.message
    });
  }
};

For shared requests, I would not abort the underlying request just because one component unmounts. I would use reference counting or a shared-request lifecycle manager.
Level 4 – Production architecture and security
Q22. How would you implement centralized Axios interceptors in Classic Redux?

Answer:

I would create a separate Axios instance.
// api.js

import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 10000,
  withCredentials: true
});

export default api;

I would add interceptors for centralized error handling and request configuration where appropriate.

For a cookie-based BFF architecture, withCredentials and CSRF protection are important. I would not expose refresh tokens to JavaScript.

Q23. Scenario: Access token expires while five API requests are running. How would you prevent five simultaneous refresh requests?

Answer:

I would implement a single-flight refresh mechanism.
* First failed request initiates refresh.
* Other failed requests wait for the same Promise.
* After refresh succeeds, queued requests retry once.
* If refresh fails definitively, clear authentication state and redirect to login.
I would also coordinate refresh across browser tabs if the session architecture requires it.

Q24. Scenario: API request fails because of a temporary network issue. Would you retry automatically?

Answer:

I would apply bounded retries with exponential backoff and jitter for appropriate requests.

Example:
const delay = (ms) =>
  new Promise(resolve => setTimeout(resolve, ms));

async function fetchWithRetry(maxRetries = 3) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await api.get("/users");
    } catch (error) {
      if (attempt === maxRetries - 1) {
        throw error;
      }

      const wait =
        500 * Math.pow(2, attempt) +
        Math.random() * 200;

      await delay(wait);
    }
  }
}

I would not automatically retry every failed POST request. Financial mutations need idempotency keys and clear retry rules.

Q25. Scenario: The backend returns HTTP 401. How would you handle logout in Classic Redux?

Answer:

I would centralize unauthorized-session handling rather than implementing it in every thunk.

A centralized authentication action can clear user state, and the application shell can redirect to login.

I would distinguish:
* 401: Authentication missing or invalid.
* 403: Authenticated but not authorized.
I would not automatically log out on every 403 response.

3. Most important advanced scenario: Redux Thunk vs Redux Saga
Q26. Scenario: Three components request the same customer API. One component unmounts, but the other two still need the response. How would you manage cancellation?

This is a particularly important senior-level question.

I would implement a shared request manager:
Component A ─┐
Component B ─┼── Shared Customer Request
Component C ─┘
                   |
               API request

The request manager maintains a subscriber count.
* A subscribes: count = 1.
* B subscribes: count = 2.
* C subscribes: count = 3.
* A unmounts: count = 2.
* B unmounts: count = 1.
* C unmounts: count = 0.
Only when the count reaches zero should the underlying request be aborted.

For a production application, I would also handle races between new subscribers and pending cancellation, and avoid treating a cancelled shared request as a successful result.

This is where Redux Saga, a shared request manager, or React Query can offer better lifecycle management than a simple thunk.
4. Suggested preparation priority
Priority Topics
High Duplicate requests and Promise caching
High AbortController and stale response prevention
High Token refresh and 401 handling
Medium Retry and timeout strategies
Medium Error handling and empty responses
Advanced Shared request cancellation
Advanced Redux Thunk vs Redux Saga
My suggestion: Practise Q15, Q19, Q20, Q23 and Q26 in depth. These are the questions that move the discussion beyond basic Redux Thunk syntax into senior-level API architecture.
