# **Middleware in React – Interview Explanation**

First, an important distinction:

**React itself does not have a built-in middleware system like Express.js or Redux.**

In React applications, we commonly use middleware through libraries such as Redux, Redux Toolkit, React Router integrations, and API clients like Axios.

Middleware is code that runs between an action/request being initiated and its final processing.

## **1. Where have we used middleware in React applications?**

I would explain these five common use cases in a senior React interview:

| Middleware                  | Purpose                                  | Example                         |
| --------------------------- | ---------------------------------------- | ------------------------------- |
| Redux middleware            | Intercept Redux actions                  | Redux Thunk, Redux Saga, Logger |
| API middleware/interceptors | Process HTTP requests and responses      | Axios interceptors              |
| Authentication middleware   | Check authentication before route access | React Router loaders/wrappers   |
| Error middleware            | Handle API errors centrally              | Axios response interceptor      |
| Logging middleware          | Track application activity               | Redux Logger                    |

Let's understand each with code.

## **2. Redux middleware**

Redux middleware intercepts dispatched actions before they reach the reducer.

[Redux Middleware - A Guide for Beginners](https://images.openai.com/static-rsc-4/0zuLzbwDWhoMw8D8S70h6qOxVFJ_QpCTc4lGq-rG6xO2ZSpB8yz2jyb22ZOnSZbMa0DwWOMMBbsgbZScH80lmSYzg6odS3auNQ98ELesC9h5fP7axe5zD5rSeXIMnq1ZJDVeqWVyDPDL7xW2p82C6UIl6LmMkT6i0GnKA749FBM?purpose=inline)

[infinijith.com](https://infinijith.com/blog/redux/redux-middleware?utm_source=chatgpt.com)

Normal Redux flow:

```plaintext
Component
    |
    v
Dispatch Action
    |
    v
Reducer
    |
    v
Store Updated
    |
    v
Component Re-render
```

With middleware:

```plaintext
Component
    |
    v
Dispatch Action
    |
    v
Middleware
    |
    v
Next Middleware
    |
    v
Reducer
    |
    v
Store Updated
```

### **Example: Custom Redux middleware**

```javascript
const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Previous State:", store.getState());

  console.log("Action:", action);

  const result = next(action);

  console.log("Next State:", store.getState());

  return result;
};
```

Configure it:

```javascript
const store = createStore(rootReducer, applyMiddleware(loggerMiddleware));
```

**What happens?**

1. Component dispatches an action.
2. Middleware receives the action.
3. Middleware logs the current state and action.
4. `next(action)` forwards it.
5. Reducer processes the action.
6. Middleware logs the updated state.

Important: `next(action)` passes the action to the next middleware. `dispatch(action)` starts a new dispatch through the middleware chain.

## **3. Redux Thunk middleware – API calls**

Suppose we need to fetch customer data from an API.

Without middleware, asynchronous business logic can become difficult to organize.

Redux Thunk allows us to dispatch functions instead of only plain action objects.

```javascript
// Action creator

const fetchUsers = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: "USERS_LOADING" });

      const response = await fetch("/api/users");

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const users = await response.json();

      dispatch({
        type: "USERS_SUCCESS",
        payload: users,
      });
    } catch (error) {
      dispatch({
        type: "USERS_ERROR",
        payload: error.message,
      });
    }
  };
};
```

Component:

```javascript
function Users() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return <div>Users Dashboard</div>;
}
```

**Why use Redux Thunk?**

- Handle asynchronous API requests.
- Dispatch multiple actions.
- Access Redux state using `getState()`.
- Keep asynchronous logic outside components.

Note: Redux Toolkit includes thunk middleware by default.

## **4. Axios interceptors – API middleware**

This is one of the most commonly used patterns in real-world React applications.

Suppose every API request needs an authentication token.

Instead of manually adding the token to every API request, use an Axios request interceptor.

### **Request interceptor**

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});

api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("accessToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);
```

Now:

```javascript
api.get("/users");
api.get("/portfolio");
api.post("/transfers", transferData);
```

The request interceptor processes each request.

### **Response interceptor**

```javascript
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle authentication failure
      console.log("Session expired");
    }

    return Promise.reject(error);
  },
);
```

**Benefits:**

- Centralized token handling.
- Common error handling.
- Request/response logging.
- Consistent API response processing.
- Easier maintenance.

For a production financial application, I'd prefer an appropriately secured token strategy, such as short-lived access tokens held in memory with refresh tokens in HttpOnly, Secure cookies. Avoid treating sessionStorage as a secure token vault.

## **5. Authentication middleware – Protected routes**

React Router doesn't provide Express-style middleware, but we can implement route guards.

Example:

```javascript
function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
```

Configure routes:

```javascript
const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/portfolio",
        element: <Portfolio />,
      },
    ],
  },
]);
```

This prevents unauthenticated users from accessing protected UI routes.

Remember: actual authorization must also happen on the backend. Hiding a React page does not protect an API.

## **6. Logging middleware**

In a large React application, we may want to track Redux actions and state changes.

```javascript
const loggingMiddleware = (store) => (next) => (action) => {
  const start = performance.now();

  const result = next(action);

  const end = performance.now();

  console.log({
    action: action.type,
    duration: end - start,
  });

  return result;
};
```

Useful for:

- Debugging.
- Performance investigation.
- Tracking state changes.
- Development diagnostics.

Avoid logging sensitive information such as access tokens, customer financial data, or personal details.

## **7. Middleware vs Interceptors vs Custom Hooks**

This is a common senior-level interview follow-up.

| Feature                      | Middleware                   | Axios Interceptor                 | Custom Hook                |
| ---------------------------- | ---------------------------- | --------------------------------- | -------------------------- |
| Purpose                      | Intercept actions/operations | Intercept HTTP requests/responses | Reuse React logic          |
| Runs                         | In a middleware pipeline     | During HTTP request/response      | During component rendering |
| React-specific?              | Depends on library           | No                                | Yes                        |
| Example                      | Redux Thunk                  | Token injection                   | `useAuth()`                |
| Can intercept Redux actions? | Yes                          | No                                | No                         |

## **8. What middleware have I used? – Interview-ready answer**

You can use this as your interview response:

In my React applications, I have primarily used middleware through Redux and API communication layers.

1. **Redux Thunk:** To handle asynchronous API calls, dispatch loading/success/error actions, and separate business logic from components.
2. **Axios Request Interceptors:** To centrally configure API requests, attach authentication headers, and add common request metadata.
3. **Axios Response Interceptors:** To handle common HTTP errors such as 401, 403, and 500, and centralize response processing.
4. **Authentication Route Guards:** To prevent unauthenticated users from accessing protected application routes using React Router.
5. **Logging Middleware:** To track Redux actions and state changes during development.

I prefer centralizing cross-cutting concerns such as authentication handling, logging, and error processing instead of repeating the same logic in every component.

For security, I always enforce authentication, authorization, and tenant-level access checks on the backend as well.

## **9. Senior-level follow-up questions**

1. What happens if we forget to call `next(action)` in Redux middleware?
2. What is the difference between `next(action)` and `dispatch(action)`?
3. How does Redux Thunk differ from Redux Saga?
4. Can we write asynchronous Redux middleware?
5. How do you handle multiple simultaneous 401 responses?
6. How do you prevent multiple refresh-token API calls?
7. What happens if an Axios interceptor returns `Promise.reject(error)`?
8. How do you eject Axios interceptors?
9. How would you implement retry middleware with exponential backoff?
10. Can middleware modify Redux actions before they reach reducers?

**My recommendation for senior React interviews:** Focus especially on Redux middleware, Axios interceptors, refresh-token concurrency, and centralized error handling. These are frequently useful in real-world frontend architecture.

# **Redux Middleware & Axios Interceptors – 10 Senior React Interview Questions**

These questions are particularly important when designing a React application with Redux, Node.js APIs, JWT authentication, and centralized error handling.

## **1. What happens if we forget to call&#x20;**`next(action)`**&#x20;in Redux middleware?**

The action will not continue to the next middleware or reducer.

Example:

```javascript
const middleware = (store) => (next) => (action) => {
  console.log("Action:", action.type);

  // Forgot next(action)
};
```

Suppose a component dispatches:

```javascript
dispatch({ type: "INCREMENT" });
```

The middleware receives the action, but the reducer never receives it.

**Result:** Redux state is not updated by that action.

There are intentional cases where we don't call `next(action)`:

```javascript
const middleware = (store) => (next) => (action) => {
  if (action.type === "IGNORE_ACTION") {
    return;
  }

  return next(action);
};
```

This middleware deliberately blocks a particular action.

**Interview takeaway:** Call `next(action)` when the action should continue through the middleware chain.

## **2. Difference between&#x20;**`next(action)`**&#x20;and&#x20;**`dispatch(action)`**?**

This is a very important Redux interview question.

| `next(action)`                         | `dispatch(action)`                     |
| -------------------------------------- | -------------------------------------- |
| Forwards action to the next middleware | Starts a new Redux dispatch            |
| Continues the current middleware chain | Starts from the beginning of the chain |
| Doesn't restart previous middleware    | Runs through middleware again          |
| Used for forwarding actions            | Used to dispatch additional actions    |

Example:

```javascript
const middleware = (store) => (next) => (action) => {
  console.log("Middleware:", action.type);

  if (action.type === "LOGIN_SUCCESS") {
    store.dispatch({
      type: "FETCH_USER_PROFILE",
    });
  }

  return next(action);
};
```

Execution:

```plaintext
dispatch(LOGIN_SUCCESS)
        |
        v
Middleware receives LOGIN_SUCCESS
        |
        v
store.dispatch(FETCH_USER_PROFILE)
        |
        v
Middleware receives FETCH_USER_PROFILE
        |
        v
next(FETCH_USER_PROFILE)
        |
        v
Reducer
        |
        v
next(LOGIN_SUCCESS)
        |
        v
Reducer
```

Important: If you dispatch the same action type from middleware without a termination condition, you can create an infinite dispatch loop.

## **3. How does Redux Thunk differ from Redux Saga?**

Both handle asynchronous business logic in Redux, but their programming models differ.

**Redux Thunk**

Simple async logic

```javascript
const fetchUsers = () => async (dispatch) => {
  dispatch({ type: "LOADING" });

  try {
    const response = await fetch("/api/users");
    if (!response.ok) throw new Error("Request failed");

    const users = await response.json();

    dispatch({
      type: "SUCCESS",
      payload: users,
    });
  } catch (error) {
    dispatch({
      type: "ERROR",
      payload: error.message,
    });
  }
};
```

**Redux Saga**

Complex async workflows

```javascript
import { call, put, takeLatest } from "redux-saga/effects";

function* fetchUsers() {
  try {
    const users = yield call(fetchUsersApi);

    yield put({
      type: "SUCCESS",
      payload: users,
    });
  } catch (error) {
    yield put({
      type: "ERROR",
      payload: error.message,
    });
  }
}

function* watchUsers() {
  yield takeLatest("FETCH_USERS", fetchUsers);
}
```

| Feature           | Redux Thunk                       | Redux Saga                 |
| ----------------- | --------------------------------- | -------------------------- |
| Approach          | Functions                         | Generator functions        |
| Async handling    | async/await, promises             | Generator effects          |
| Learning curve    | Easy                              | Higher                     |
| Cancellation      | Usually manual / AbortController  | Built-in task cancellation |
| Complex workflows | Requires more manual coordination | Powerful orchestration     |
| Testing           | Test functions and promises       | Can test yielded effects   |
| Best suited for   | Ordinary API requests             | Complex workflows          |

**My preference:** Use Redux Toolkit with its default thunk middleware for most applications. Consider Saga when the application genuinely needs complex orchestration, cancellation, or long-running workflows.

## **4. Can we write asynchronous Redux middleware?**

Yes.

Redux middleware can return promises and perform asynchronous operations.

Example:

```javascript
const asyncMiddleware = (store) => (next) => async (action) => {
  if (action.type === "FETCH_USERS") {
    try {
      store.dispatch({ type: "LOADING" });

      const response = await fetch("/api/users");

      if (!response.ok) {
        throw new Error("API failed");
      }

      const users = await response.json();

      store.dispatch({
        type: "SUCCESS",
        payload: users,
      });
    } catch (error) {
      store.dispatch({
        type: "ERROR",
        payload: error.message,
      });
    }

    return;
  }

  return next(action);
};
```

Here:

- The middleware intercepts `FETCH_USERS`.
- Performs an asynchronous API call.
- Dispatches success or error actions.
- Doesn't forward the original action to the reducer.

**Important:** Redux middleware doesn't have to be asynchronous, but it can be. Redux Thunk is a well-known middleware that handles function actions.

## **5. How do you handle multiple simultaneous 401 responses?**

Consider this scenario:

A dashboard loads five APIs simultaneously:

```plaintext
GET /portfolio       → 401
GET /transactions    → 401
GET /accounts        → 401
GET /profile         → 401
GET /documents       → 401
```

The access token has expired.

A naive implementation may call the refresh API five times.

This creates problems:

- Multiple refresh requests.
- Refresh-token rotation conflicts.
- Some requests may fail because another request already rotated the token.
- Unnecessary backend traffic.

**Solution: Single refresh request + shared promise.**

All failed requests wait for the same refresh operation.

### **Axios implementation**

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

// Separate instance prevents refresh requests from
// entering the normal response interceptor.
const authApi = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

let accessToken = null;
let refreshPromise = null;

api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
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
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = authApi
          .post("/auth/refresh")
          .then((response) => {
            accessToken = response.data.accessToken;
            return accessToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken = await refreshPromise;

      originalRequest.headers = originalRequest.headers || {};

      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      accessToken = null;

      // Application-level logout/session-expiry handling
      return Promise.reject(refreshError);
    }
  },
);
```

### **Execution flow**

**Five API requests fail with 401**

**Shared refreshPromise**

Only one refresh API request is started.

**New access token received**

Retry

All five original requests are retried with the new token.

Important production considerations:

- Retry each original request at most once.
- Don't refresh for every possible 401 from the refresh endpoint itself.
- Don't automatically refresh on 403; it normally indicates insufficient permission.
- If refresh fails, clear authentication state and redirect or show the session-expired flow.
- The server must rotate refresh tokens safely and handle concurrent refresh attempts.
- For non-idempotent requests such as fund transfers, use backend idempotency keys to prevent duplicate operations.

## **6. How do you prevent multiple refresh-token API calls?**

The key technique is called **single-flight request handling**.

Instead of using a boolean alone, maintain one shared promise.

```javascript
let refreshPromise = null;

function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = authApi
      .post("/auth/refresh")
      .then((response) => response.data.accessToken)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}
```

Usage:

```javascript
const token = await refreshAccessToken();
```

If ten requests call this function simultaneously:

- First request creates the promise.
- Remaining nine requests reuse it.
- All ten receive the same result.
- The shared promise is reset after completion.

**Why not just use a boolean?**

A boolean tells us whether refresh is running, but doesn't provide the result to waiting requests. A shared promise provides both coordination and the result.

Senior-level consideration: This example coordinates requests within one JavaScript runtime/tab. Multiple browser tabs need additional coordination, such as `BroadcastChannel` or another cross-tab mechanism. The backend must still safely enforce refresh-token rotation.

## **7. What happens if an Axios interceptor returns&#x20;**`Promise.reject(error)`**?**

It rejects the current promise chain.

Example:

```javascript
api.interceptors.response.use(
  (response) => response.data,

  (error) => {
    return Promise.reject(error);
  },
);
```

When the API request fails:

1. Axios invokes the rejection handler.
2. `Promise.reject(error)` creates a rejected promise.
3. The rejection propagates to the caller or the next rejection handler in the interceptor chain.
4. The caller can handle it with `.catch()` or `try/catch`.

Example:

```javascript
try {
  const users = await api.get("/users");
  console.log(users);
} catch (error) {
  console.log("API error:", error.message);
}
```

**Important difference:**

```javascript
return Promise.reject(error);
```

Propagates the failure.

```javascript
return Promise.resolve(null);
```

Converts the failure into a successful result containing `null`.

```javascript
return undefined;
```

Also resolves the interceptor chain with `undefined`, potentially hiding the original error.

Interview takeaway: Don't swallow errors accidentally in response interceptors.

## **8. How do you eject Axios interceptors?**

Axios provides `eject()` to remove a previously registered interceptor.

```javascript
const interceptorId = api.interceptors.request.use((config) => {
  console.log("Request started");
  return config;
});

// Remove interceptor
api.interceptors.request.eject(interceptorId);
```

### **Important React example**

Suppose we register an interceptor inside a component.

```javascript
function App() {
  useEffect(() => {
    const interceptorId = api.interceptors.response.use(
      (response) => response,
      (error) => Promise.reject(error),
    );

    return () => {
      api.interceptors.response.eject(interceptorId);
    };
  }, []);

  return <Dashboard />;
}
```

Why cleanup?

Without cleanup:

- Every remount can register another interceptor.
- Requests can be processed multiple times.
- Duplicate logs and refresh calls may occur.
- Memory and lifecycle management become harder.

**Senior interview point:** Prefer registering global interceptors once in a dedicated API client module when possible. If registration is component-scoped, always eject them during cleanup.

## **9. How would you implement retry middleware with exponential backoff?**

**Exponential backoff** means increasing the waiting time after every failed request.

For example:

| Attempt      | Waiting time |
| ------------ | ------------ |
| First retry  | 1 second     |
| Second retry | 2 seconds    |
| Third retry  | 4 seconds    |
| Fourth retry | 8 seconds    |

Formula:

\\[ delay = baseDelay \times 2^{retryCount} \\]

We can add random jitter to avoid many clients retrying simultaneously.

### **Axios retry interceptor**

```javascript
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const config = error.config;

    if (!config) {
      return Promise.reject(error);
    }

    const maxRetries = 3;
    const retryCount = config._retryCount || 0;

    const method = (config.method || "get").toLowerCase();

    // Retry safe methods automatically.
    // Other methods require an idempotency key.
    const safeMethod = ["get", "head", "options"].includes(method);

    const hasIdempotencyKey = Boolean(config.headers?.["Idempotency-Key"]);

    const retryableMethod = safeMethod || hasIdempotencyKey;

    const status = error.response?.status;

    const retryableError =
      !error.response || [408, 429, 500, 502, 503, 504].includes(status);

    if (!retryableMethod || !retryableError || retryCount >= maxRetries) {
      return Promise.reject(error);
    }

    config._retryCount = retryCount + 1;

    const baseDelay = 1000;
    const exponentialDelay = baseDelay * 2 ** retryCount;

    const jitter = Math.random() * 500;

    await sleep(exponentialDelay + jitter);

    return api(config);
  },
);
```

Example retry sequence:

```plaintext
GET /api/portfolio
       |
       v
    503 Error
       |
       v
   Wait ~1 sec
       |
       v
    Retry 1
       |
       v
    503 Error
       |
       v
   Wait ~2 sec
       |
       v
    Retry 2
       |
       v
    Success
```

**Senior-level considerations:**

- Don't retry every error. A 400 usually needs a corrected request.
- Respect the server's `Retry-After` header, especially for 429 responses.
- Use idempotency keys for operations that create financial transactions.
- Limit retry attempts.
- Consider request cancellation and application deadlines.
- Avoid retrying both in Redux middleware and Axios interceptors without a clear retry policy.

## **10. Can middleware modify Redux actions before they reach reducers?**

**Yes.** Redux middleware can inspect, modify, or even block an action before forwarding it.

Example:

```javascript
const timestampMiddleware = (store) => (next) => (action) => {
  const modifiedAction = {
    ...action,
    meta: {
      ...action.meta,
      timestamp: Date.now(),
    },
  };

  return next(modifiedAction);
};
```

Dispatch:

```javascript
store.dispatch({
  type: "USER_LOGIN",
  payload: {
    userId: 101,
  },
});
```

Reducer receives:

```javascript
{
  type: "USER_LOGIN",
  payload: {
    userId: 101
  },
  meta: {
    timestamp: 1798700000000
  }
}
```

The timestamp is added before the reducer receives the action.

### **Can middleware block actions?**

Yes.

```javascript
const permissionMiddleware = (store) => (next) => (action) => {
  if (action.type === "DELETE_USER") {
    const state = store.getState();

    if (!state.auth.isAdmin) {
      console.log("Action blocked");
      return;
    }
  }

  return next(action);
};
```

Here, the middleware prevents the action from reaching the reducer.

However, this is only client-side state protection. Backend authorization must still enforce the actual permission.

**Important:** Prefer creating a new action object rather than mutating the original action. Also preserve Redux Toolkit's serializability expectations.

# **Final senior interview revision**

| Question                      | Key concept                                          |
| ----------------------------- | ---------------------------------------------------- |
| 1. Forget `next()`?           | Action doesn't reach subsequent middleware/reducer.  |
| 2. `next` vs `dispatch`?      | Forward current action vs start a new dispatch.      |
| 3. Thunk vs Saga?             | Functions vs generator-based orchestration.          |
| 4. Async middleware?          | Yes, middleware can perform asynchronous operations. |
| 5. Multiple 401s?             | Shared refresh promise and retry queue.              |
| 6. Prevent duplicate refresh? | Single-flight pattern.                               |
| 7. `Promise.reject()`?        | Propagates rejected promise.                         |
| 8. Eject interceptor?         | Remove using interceptor ID.                         |
| 9. Exponential retry?         | Increasing delays plus jitter and retry limits.      |
| 10. Modify actions?           | Yes, transform before calling `next()`.              |

## **What I would implement in a production React application**

**Frontend architecture**

**React Components**

UI and user interactions

**Redux Toolkit**

Application state and async workflows

**Axios API Client**

Authentication, refresh coordination, retries, error handling

**Node.js Backend**

Authentication, authorization, tenant isolation, business logic

**Database + Redis**

Persistent data, sessions, refresh-token state, rate limiting

For senior interviews, pay special attention to **refresh-token concurrency, retry safety, middleware execution order, and error propagation**. These demonstrate practical understanding beyond simply knowing Redux middleware syntax.
