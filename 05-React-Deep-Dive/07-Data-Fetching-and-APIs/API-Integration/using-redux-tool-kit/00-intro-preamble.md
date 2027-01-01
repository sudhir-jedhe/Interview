# Axios Instance with Interceptors (api.js)

Here is a complete, production-ready implementation of asynchronous API integration using **Redux Toolkit (`createAsyncThunk`)**, paired with a custom **Axios instance and interceptors** for request/response handling.

### 1. Axios Instance with Interceptors (`api.js`)

This sets up your base URL, automatically injects authorization headers on requests, and handles global errors (like token expiration or unauthorized access).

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

### 2. Redux Slice with `createAsyncThunk` (`userSlice.js`)

This manages the async API lifecycle (`pending`, `fulfilled`, `rejected`) seamlessly using Redux Toolkit.

```javascript
import {
  configureStore,
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";
import { api } from "./api";

// Define the async thunk for fetching users
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/users");
      return response.data; // Passed as action.payload on success
    } catch (err) {
      return rejectWithValue(err); // Passed as action.payload on error
    }
  },
);

const userSlice = createSlice({
  name: "users",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch users";
      });
  },
});

export const store = configureStore({
  reducer: {
    users: userSlice.reducer,
  },
});
```

---

### 3. React Component (`UserDirectoryRTK.jsx`)

This component uses `useDispatch` to trigger the thunk on mount and `useSelector` to render the data, loading spinner, or error message.

```js
import React, { useEffect } from "react";
import { Provider, useSelector, useDispatch } from "react-redux";
import { store, fetchUsers } from "./userSlice";

function UserList() {
  const dispatch = useDispatch();
  const { list: users, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // Render: Loading State
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-sm text-gray-500 font-medium">
          Loading via Redux Toolkit & Axios...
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
        User Directory (RTK)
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
export default function UserDirectoryRTK() {
  return (
    <Provider store={store}>
      <UserList />
    </Provider>
  );
}
```

---

Your Redux Toolkit implementation follows the correct `createAsyncThunk`** + **`createSlice`** + Axios interceptors** pattern. It is cleaner than the classic Redux Thunk implementation because Redux Toolkit automatically generates the `pending`, `fulfilled`, and `rejected` actions.

However, I would not call this fully production-ready yet. There are several important improvements and senior-level interview topics hidden in this implementation.

## **1. Important issues to fix**

| Area               | Current implementation         | Recommended improvement                                                |
| ------------------ | ------------------------------ | ---------------------------------------------------------------------- |
| Error handling     | Rejects with a string          | Return a consistent serializable error object                          |
| Authentication     | Stores token in `localStorage` | Prefer Secure, HttpOnly cookies/BFF for sensitive banking applications |
| 401 handling       | Removes token immediately      | Handle centralized refresh-token flow if supported                     |
| Duplicate requests | No protection                  | Use `condition` or request deduplication                               |
| Cancellation       | Not implemented                | Use `thunkAPI.signal`                                                  |
| Stale responses    | No request ID validation       | Use `action.meta.requestId`                                            |
| Empty response     | No empty-state UI              | Display "No users found"                                               |
| Loading state      | Boolean only                   | Consider `idle`, `loading`, `succeeded`, `failed`                      |
| Store placement    | Store created in slice file    | Move store configuration into `store.js`                               |

## **2. Critical correction: Axios error handling**

Your interceptor currently does this:

```javascript
return Promise.reject(error.response?.data?.message || error.message);
```

This rejects with a string instead of an Axios error object. That loses useful information such as HTTP status, error code, and response metadata.

A better approach:

```javascript
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Trigger centralized authentication handling
    }

    return Promise.reject(error);
  },
);
```

Then normalize the error inside `createAsyncThunk`:

```javascript
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { rejectWithValue, signal }) => {
    try {
      const response = await api.get("/users", { signal });
      return response.data;
    } catch (error) {
      if (error.code === "ERR_CANCELED") {
        throw error;
      }

      return rejectWithValue({
        message:
          error.response?.data?.message ||
          error.message ||
          "Something went wrong",
        status: error.response?.status || null,
      });
    }
  },
);
```

This preserves structured, serializable error information in Redux.

## **3. Improved Redux slice for production scenarios**

Use a status field instead of multiple loosely related booleans.

```javascript
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "./api";

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { rejectWithValue, signal }) => {
    try {
      const response = await api.get("/users", { signal });
      return response.data;
    } catch (error) {
      if (error.code === "ERR_CANCELED") {
        throw error;
      }

      return rejectWithValue({
        message:
          error.response?.data?.message ||
          error.message ||
          "Failed to fetch users",
        status: error.response?.status || null,
      });
    }
  },
  {
    // Prevent duplicate requests while one is running.
    condition: (_, { getState }) => {
      return getState().users.status !== "loading";
    },
  },
);

const userSlice = createSlice({
  name: "users",

  initialState: {
    list: [],
    status: "idle",
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })

      .addCase(fetchUsers.rejected, (state, action) => {
        if (action.meta.aborted) {
          state.status = "idle";
          return;
        }

        state.status = "failed";
        state.error =
          action.payload?.message ||
          action.error.message ||
          "Failed to fetch users";
      });
  },
});

export default userSlice.reducer;
```

**Important:** The `condition` prevents duplicate requests while loading, but it does not implement caching or share the original Promise with multiple callers. For parameterized requests, track request status by resource key.

## **4. Cancellation from React**

`createAsyncThunk` provides built-in AbortController integration.

```javascript
useEffect(() => {
  const request = dispatch(fetchUsers());

  return () => {
    request.abort();
  };
}, [dispatch]);
```

The signal passed to Axios allows the HTTP request to be aborted.

Remember: cancellation is not always appropriate for shared data. If three components need the same request, one component unmounting should not abort it for the other two.

## **5. Handle empty API responses**

Your component currently renders an empty list without explaining why.

Add this before rendering the list:

```javascript
if (users.length === 0) {
  return <p>No users found.</p>;
}
```

Also ensure `users` is always an array before calling `.map()`.

## **6. Senior React interview questions based on this implementation**

These are the questions I would focus on for a senior developer round.

| #   | Interview question                                               | What it tests              |
| --- | ---------------------------------------------------------------- | -------------------------- |
| 1   | What happens internally when `dispatch(fetchUsers())` executes?  | Thunk lifecycle            |
| 2   | Difference between `createAsyncThunk` and classic Redux Thunk?   | Redux architecture         |
| 3   | How do you prevent duplicate API calls from multiple components? | Request deduplication      |
| 4   | How do you cancel an API request when a component unmounts?      | AbortController            |
| 5   | How do you prevent an older API response overwriting newer data? | Request IDs                |
| 6   | How do you handle multiple simultaneous 401 responses?           | Token refresh coordination |
| 7   | How would you implement API response caching?                    | Cache management           |
| 8   | How do you retry failed API requests?                            | Retry strategy             |
| 9   | How do you handle pagination and infinite scrolling?             | Data fetching architecture |
| 10  | When would you choose RTK Query instead of `createAsyncThunk`?   | Architecture decisions     |

## **7. Next senior-level scenario**

Advanced scenario

**Scenario: Multiple components dispatch the same Redux Toolkit API request**

Imagine a banking application with three components:

- Customer Profile
- Account Summary
- Transaction Dashboard

All three components dispatch:

```javascript
dispatch(fetchCustomer(101));
```

The following happens:

1. All three components request customer ID `101`.
2. The backend receives three identical API requests.
3. One request succeeds, but another fails.
4. The Profile component unmounts while the other two remain mounted.
5. A new customer ID `102` is requested before the previous response arrives.
6. The response for customer `101` arrives after customer `102`.

**How would you design a Redux Toolkit solution to handle all six problems?**

Your solution should consider:

- In-flight request deduplication.
- Promise sharing.
- Cancellation and component subscriptions.
- Request ID-based stale response prevention.
- Cache expiration.
- Error handling.

**Interview tip:** Be ready to explain why `createAsyncThunk` alone may not be the best solution for complex server-state caching. Compare it with RTK Query.
