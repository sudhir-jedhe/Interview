***using redux tool kit.md***

Here is a complete, production-ready implementation of asynchronous API integration using **Redux Toolkit (`createAsyncThunk`)**, paired with a custom **Axios instance and interceptors** for request/response handling.

### 1. Axios Instance with Interceptors (`api.js`)

This sets up your base URL, automatically injects authorization headers on requests, and handles global errors (like token expiration or unauthorized access).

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

### 2. Redux Slice with `createAsyncThunk` (`userSlice.js`)

This manages the async API lifecycle (`pending`, `fulfilled`, `rejected`) seamlessly using Redux Toolkit.

```javascript
import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from './api';

// Define the async thunk for fetching users
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/users');
      return response.data; // Passed as action.payload on success
    } catch (err) {
      return rejectWithValue(err); // Passed as action.payload on error
    }
  }
);

const userSlice = createSlice({
  name: 'users',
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
        state.error = action.payload || 'Failed to fetch users';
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

```javascript
import React, { useEffect } from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { store, fetchUsers } from './userSlice';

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
        <span className="ml-3 text-sm text-gray-500 font-medium">Loading via Redux Toolkit & Axios...</span>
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
      <h1 className="text-xl font-bold text-gray-800 mb-4 text-center">User Directory (RTK)</h1>
      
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
export default function UserDirectoryRTK() {
  return (
    <Provider store={store}>
      <UserList />
    </Provider>
  );
}

```

*******************

Your Redux Toolkit implementation follows the correct `createAsyncThunk`**&#x20;+&#x20;**`createSlice`**&#x20;+ Axios interceptors** pattern. It is cleaner than the classic Redux Thunk implementation because Redux Toolkit automatically generates the `pending`, `fulfilled`, and `rejected` actions.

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
  }
);
```

Then normalize the error inside `createAsyncThunk`:

```javascript
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue, signal }) => {
    try {
      const response = await api.get('/users', { signal });
      return response.data;
    } catch (error) {
      if (error.code === 'ERR_CANCELED') {
        throw error;
      }

      return rejectWithValue({
        message:
          error.response?.data?.message ||
          error.message ||
          'Something went wrong',
        status: error.response?.status || null,
      });
    }
  }
);
```

This preserves structured, serializable error information in Redux.

## **3. Improved Redux slice for production scenarios**

Use a status field instead of multiple loosely related booleans.

```javascript
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from './api';

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue, signal }) => {
    try {
      const response = await api.get('/users', { signal });
      return response.data;
    } catch (error) {
      if (error.code === 'ERR_CANCELED') {
        throw error;
      }

      return rejectWithValue({
        message:
          error.response?.data?.message ||
          error.message ||
          'Failed to fetch users',
        status: error.response?.status || null,
      });
    }
  },
  {
    // Prevent duplicate requests while one is running.
    condition: (_, { getState }) => {
      return getState().users.status !== 'loading';
    },
  }
);

const userSlice = createSlice({
  name: 'users',

  initialState: {
    list: [],
    status: 'idle',
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })

      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })

      .addCase(fetchUsers.rejected, (state, action) => {
        if (action.meta.aborted) {
          state.status = 'idle';
          return;
        }

        state.status = 'failed';
        state.error =
          action.payload?.message ||
          action.error.message ||
          'Failed to fetch users';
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

# **Senior-level solution: Shared API requests with Redux Toolkit**

For this banking scenario, I would prefer **RTK Query** over implementing all the request lifecycle management manually with `createAsyncThunk`.

RTK Query already provides:

- Request deduplication for identical endpoint arguments.
- Shared cached data across components.
- Subscription-based request lifecycle management.
- Cache expiration.
- Loading and error states.
- Refetching and cache invalidation.

However, if the interviewer specifically requires `createAsyncThunk`, we can build a shared request manager with reference counting and request IDs.

## **1. Understand the six problems**

| Problem                               | Solution                                                |
| ------------------------------------- | ------------------------------------------------------- |
| Three components request customer 101 | Deduplicate by customer ID                              |
| One request succeeds, another fails   | One shared request means one result for all subscribers |
| Profile unmounts                      | Keep request alive while other subscribers exist        |
| Customer 102 requested                | Maintain separate request state for each customer       |
| Customer 101 responds late            | Track request IDs and active customer ID                |
| Repeated requests                     | Cache successful data with expiration                   |

**Important distinction:** If three identical requests have already reached the backend, client-side deduplication cannot undo them. It prevents duplicates when implemented before dispatching the network request.

## **2. Recommended architecture**

**Customer Profile · Account Summary · Transaction Dashboard**

**Shared customer data layer**

Cache · subscriptions · request deduplication

**Axios + AbortController**

**Customer API**

The key is to manage the request by customer ID, not by component.

## **3. Best solution: RTK Query**

### **Step 1: Configure the API**

```javascript
// customerApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const customerApi = createApi({
  reducerPath: 'customerApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.example.com',
    credentials: 'include',
  }),

  // Keep unused customer data cached for 60 seconds.
  keepUnusedDataFor: 60,

  endpoints: (builder) => ({
    getCustomer: builder.query({
      query: (customerId) => `/customers/${customerId}`,
    }),
  }),
});

export const { useGetCustomerQuery } = customerApi;
```

### **Step 2: Configure the Redux store**

```javascript
// store.js
import { configureStore } from '@reduxjs/toolkit';
import { customerApi } from './customerApi';

export const store = configureStore({
  reducer: {
    [customerApi.reducerPath]: customerApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(customerApi.middleware),
});
```

### **Step 3: Use the same query in all three components**

```javascript
import { useGetCustomerQuery } from './customerApi';

function CustomerProfile({ customerId }) {
  const {
    data: customer,
    isLoading,
    isError,
    error,
  } = useGetCustomerQuery(customerId);

  if (isLoading) return <p>Loading profile...</p>;
  if (isError) return <p>{error?.data?.message || 'Failed to load profile'}</p>;

  return <h2>{customer.name}</h2>;
}
```

Account Summary and Transaction Dashboard can call the same hook with the same `customerId`.

**What happens internally?**

- Profile subscribes to `getCustomer(101)` and starts the request.
- Account Summary subscribes to the same endpoint and argument.
- Transaction Dashboard subscribes to the same endpoint and argument.
- RTK Query recognizes the same cache key and shares the existing request.
- All three components receive the same cached result.

There is one request, not three independent requests.

## **4. How RTK Query handles the six problems**

| Scenario                            | RTK Query behavior                                                                  |
| ----------------------------------- | ----------------------------------------------------------------------------------- |
| Three components request 101        | Deduplicates identical endpoint + argument requests                                 |
| One request succeeds, another fails | With deduplication, there is one shared request outcome; all subscribers observe it |
| Profile unmounts                    | Its subscription is removed; the other two remain subscribed                        |
| Customer 102 requested              | A separate cache entry is created for customer 102                                  |
| Customer 101 responds late          | Its result updates the cache entry for 101, not 102                                 |
| Customer 101 requested again        | Cached result is reused while retained; refetch policy can refresh it               |

### **Important cancellation distinction**

RTK Query manages subscriptions and cache lifetimes, but you should not assume that unmounting the final component immediately aborts every in-flight request.

For this banking dashboard, I would generally allow the shared request to finish and cache its result. That avoids aborting useful work during brief navigation changes.

If the business requires strict cancellation when the final subscriber leaves, implement an explicit request-lifecycle policy. Do not abort merely because one component unmounts.

## **5. Handling customer 101 versus customer 102**

A common mistake is storing both customers in one shared variable:

```javascript
state.customer = response;
```

An older response could then overwrite the currently displayed customer.

With RTK Query, the cache is keyed by endpoint and argument:

```plaintext
getCustomer(101) → cache entry 101
getCustomer(102) → cache entry 102
```

The component subscribes to the cache entry matching its current ID.

```javascript
function CustomerPage({ customerId }) {
  const {
    currentData,
    isLoading,
    isFetching,
    error,
  } = useGetCustomerQuery(customerId);

  if (isLoading) return <p>Loading customer...</p>;
  if (error) return <p>Unable to load customer.</p>;

  return (
    <div>
      {isFetching && <p>Refreshing...</p>}
      <h2>{currentData?.name}</h2>
    </div>
  );
}
```

Use `currentData` when you only want to display data for the current argument. `data` can retain the most recent successful result from a previous argument while the new argument is loading.

## **6. What if the interviewer insists on&#x20;**`createAsyncThunk`**?**

Then I would explain that `createAsyncThunk` provides lifecycle actions and cancellation, but it does not automatically provide a shared cache or subscription management.

I would implement these pieces:

**A. Deduplication**

Maintain an in-flight request registry keyed by customer ID:

```javascript
const requests = new Map();

// Conceptual structure:
requests.set(customerId, {
  promise,
  controller,
  subscribers: 3,
});
```

When another component requests customer 101, it joins the existing request instead of starting another API call.

**B. Reference counting**

```plaintext
Customer 101

Profile             → subscribes (count = 1)
Account Summary     → subscribes (count = 2)
Transaction Dashboard → subscribes (count = 3)

Profile unmounts    → count = 2
Account unmounts    → count = 1
Dashboard unmounts  → count = 0
```

Only when the subscriber count reaches zero should the request manager consider aborting the request.

The implementation must also handle a new subscriber arriving while an abort is pending.

**C. Request ID protection**

Keep a request ID for each customer:

```javascript
.addCase(fetchCustomer.pending, (state, action) => {
  const id = action.meta.arg;
  state.requests[id] = {
    status: 'loading',
    requestId: action.meta.requestId,
  };
})

.addCase(fetchCustomer.fulfilled, (state, action) => {
  const id = action.meta.arg;

  if (state.requests[id]?.requestId !== action.meta.requestId) {
    return;
  }

  state.customers[id] = action.payload;
  state.requests[id].status = 'succeeded';
})

.addCase(fetchCustomer.rejected, (state, action) => {
  const id = action.meta.arg;

  if (state.requests[id]?.requestId !== action.meta.requestId) {
    return;
  }

  state.requests[id].status = action.meta.aborted
    ? 'idle'
    : 'failed';
})
```

This prevents an older request from overwriting a newer request for the same customer.

**D. Cache expiration**

Store a timestamp with successful data:

```javascript
{
  data: customer,
  status: 'succeeded',
  lastFetched: Date.now()
}
```

Before requesting again:

```javascript
const CACHE_DURATION = 60_000;

const isCacheValid =
  Date.now() - customer.lastFetched < CACHE_DURATION;
```

This is a simplified cache policy; production code also needs eviction, logout cleanup, and user/account-specific cache isolation.

## **7. RTK Query vs createAsyncThunk**

| Feature               | createAsyncThunk              | RTK Query               |
| --------------------- | ----------------------------- | ----------------------- |
| API lifecycle         | Built-in actions              | Built-in                |
| Request deduplication | Custom implementation         | Built-in                |
| Shared cache          | Custom implementation         | Built-in                |
| Subscription tracking | Custom implementation         | Built-in                |
| Cache expiration      | Custom implementation         | Built-in                |
| Request cancellation  | Abort support                 | Managed query lifecycle |
| Cache invalidation    | Custom implementation         | Tags                    |
| Best suited for       | Custom asynchronous workflows | Server-state management |

## **8. Interview-ready conclusion**

A strong senior-level answer would be:

> I would choose RTK Query for this use case because customer information is server state shared across multiple components. RTK Query provides request deduplication, cache management, subscription tracking, and cache invalidation.
>
> Each customer ID has a separate cache entry, so a late response for customer 101 cannot overwrite customer 102's data.
>
> If I had to use createAsyncThunk, I would implement an in-flight Promise registry, reference counting, AbortController, request ID validation, and cache expiration. However, this would introduce additional complexity that RTK Query already solves.

Senior interview takeaway

**Use&#x20;**`createAsyncThunk`**&#x20;for custom async workflows. Use RTK Query for shared server data and API caching.**

## **9. Follow-up interview challenge**

**Scenario:** Your banking application uses RTK Query. A customer updates their profile successfully.

However:

- Customer Profile displays the updated information.
- Account Summary still displays old customer information.
- Transaction Dashboard also displays stale data.
- All three components use different API endpoints.

**How would you use RTK Query's&#x20;**`providesTags`**&#x20;and&#x20;**`invalidatesTags`**&#x20;to automatically synchronize the data across all three components?**

# **Solution: Synchronize multiple RTK Query endpoints using tags**

The best solution is to use a **shared customer tag** across all three query endpoints.

When the customer profile is updated successfully, the mutation invalidates that customer tag. RTK Query then automatically refetches every active query that provides the same tag.

## **1. Understand the scenario**

We have three different API endpoints:

| Component             | API endpoint                     | Data                  |
| --------------------- | -------------------------------- | --------------------- |
| Customer Profile      | `/customers/101`                 | Name, email, phone    |
| Account Summary       | `/customers/101/account-summary` | Account information   |
| Transaction Dashboard | `/customers/101/transactions`    | Customer transactions |

Although the endpoints are different, all three depend on the same customer.

Therefore, we can use a common tag:

```javascript
{ type: 'Customer', id: 101 }
```

**Update Customer Mutation**

PUT /customers/101

**Invalidates Customer:101**

**Profile**

Refetch

**Account**

Refetch

**Transactions**

Refetch

## **2. Complete RTK Query implementation**

### **Step 1: Define the API endpoints**

```javascript
// customerApi.js

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const customerApi = createApi({
  reducerPath: 'customerApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.example.com',
    credentials: 'include',
  }),

  tagTypes: ['Customer'],

  endpoints: (builder) => ({

    // Customer Profile
    getCustomer: builder.query({
      query: (customerId) => `/customers/${customerId}`,

      providesTags: (result, error, customerId) => [
        { type: 'Customer', id: customerId },
      ],
    }),

    // Account Summary
    getAccountSummary: builder.query({
      query: (customerId) =>
        `/customers/${customerId}/account-summary`,

      providesTags: (result, error, customerId) => [
        { type: 'Customer', id: customerId },
      ],
    }),

    // Transaction Dashboard
    getTransactions: builder.query({
      query: (customerId) =>
        `/customers/${customerId}/transactions`,

      providesTags: (result, error, customerId) => [
        { type: 'Customer', id: customerId },
      ],
    }),

    // Update Customer Profile
    updateCustomer: builder.mutation({
      query: ({ customerId, ...body }) => ({
        url: `/customers/${customerId}`,
        method: 'PUT',
        body,
      }),

      invalidatesTags: (result, error, { customerId }) =>
        result
          ? [{ type: 'Customer', id: customerId }]
          : [],
    }),
  }),
});

export const {
  useGetCustomerQuery,
  useGetAccountSummaryQuery,
  useGetTransactionsQuery,
  useUpdateCustomerMutation,
} = customerApi;
```

### **Step 2: Use the queries in separate components**

**Customer Profile**

```javascript
function CustomerProfile({ customerId }) {
  const { data, isLoading } = useGetCustomerQuery(customerId);

  if (isLoading) return <p>Loading profile...</p>;

  return <h2>{data?.name}</h2>;
}
```

**Account Summary**

```javascript
function AccountSummary({ customerId }) {
  const { data, isLoading } =
    useGetAccountSummaryQuery(customerId);

  if (isLoading) return <p>Loading account...</p>;

  return <h2>Balance: {data?.balance}</h2>;
}
```

**Transaction Dashboard**

```javascript
function TransactionDashboard({ customerId }) {
  const { data, isLoading } =
    useGetTransactionsQuery(customerId);

  if (isLoading) return <p>Loading transactions...</p>;

  return (
    <ul>
      {data?.map((transaction) => (
        <li key={transaction.id}>
          {transaction.description}
        </li>
      ))}
    </ul>
  );
}
```

### **Step 3: Update the customer**

```javascript
function EditCustomer({ customerId }) {
  const [updateCustomer, { isLoading }] =
    useUpdateCustomerMutation();

  const handleUpdate = async () => {
    try {
      await updateCustomer({
        customerId,
        name: 'Sudhir',
        email: 'sudhir@example.com',
      }).unwrap();

      console.log('Customer updated successfully');
    } catch (error) {
      console.error('Customer update failed', error);
    }
  };

  return (
    <button disabled={isLoading} onClick={handleUpdate}>
      Update Customer
    </button>
  );
}
```

## **3. What happens internally?**

Suppose all three components subscribe to customer ID `101`.

| Step | Action                                  | Result                       |
| ---- | --------------------------------------- | ---------------------------- |
| 1    | Profile query executes                  | Provides `Customer:101`      |
| 2    | Account query executes                  | Provides `Customer:101`      |
| 3    | Transaction query executes              | Provides `Customer:101`      |
| 4    | Update mutation succeeds                | Invalidates `Customer:101`   |
| 5    | RTK Query checks affected cache entries | Finds all three queries      |
| 6    | Active queries refetch                  | All three receive fresh data |

Key concept

`providesTags` connects query results to tags. `invalidatesTags` tells RTK Query which cached query results are no longer trustworthy.

One important detail: **active subscriptions are automatically refetched.** Inactive cache entries are invalidated and can be fetched again when subscribed to.

## **4. Senior-level optimization: Avoid unnecessary API calls**

There is one architectural consideration.

If updating the customer's name only affects the Profile and Account Summary, refetching Transactions may be unnecessary.

You can use more granular tags:

```javascript
tagTypes: ['Customer', 'Account', 'Transaction'],
```

For example:

```javascript
getCustomer: builder.query({
  query: (id) => `/customers/${id}`,
  providesTags: (result, error, id) => [
    { type: 'Customer', id },
  ],
}),

getAccountSummary: builder.query({
  query: (id) => `/customers/${id}/account-summary`,
  providesTags: (result, error, id) => [
    { type: 'Account', id },
    { type: 'Customer', id },
  ],
}),

getTransactions: builder.query({
  query: (id) => `/customers/${id}/transactions`,
  providesTags: (result, error, id) => [
    { type: 'Transaction', id },
  ],
}),
```

Now the profile update can invalidate only:

```javascript
invalidatesTags: (result, error, { customerId }) =>
  result
    ? [
        { type: 'Customer', id: customerId },
        { type: 'Account', id: customerId },
      ]
    : [],
```

This avoids refetching the transaction history when it has not changed.

## **5. Interview questions to prepare**

1. What happens if a mutation fails? Will RTK Query invalidate the cache?
2. What is the difference between `providesTags` and `invalidatesTags`?
3. What is the difference between general tags and ID-specific tags?
4. How do you update cached data without making another API request?
5. What is `updateQueryData` and when would you use it?
6. How do you implement optimistic updates with `onQueryStarted`?
7. What happens when a query is inactive during tag invalidation?
8. How would you synchronize data across multiple browser tabs?

**Next challenge:** A customer updates their account nickname. The UI must update instantly without waiting for the API response. If the API fails, the UI must restore the previous nickname.

How would you implement this using RTK Query's `onQueryStarted`, `updateQueryData`, and `undo()`?

# **RTK Query – 8 senior interview questions with answers**

## **1. What happens if a mutation fails? Will RTK Query invalidate the cache?**

**It depends on how&#x20;**`invalidatesTags`**&#x20;is configured.**

If you invalidate tags unconditionally:

```javascript
invalidatesTags: ['Customer']
```

RTK Query invalidates the tag when the mutation settles, including when it fails.

If you want invalidation only after success:

```javascript
invalidatesTags: (result, error, arg) =>
  result ? [{ type: 'Customer', id: arg.customerId }] : []
```

In this case:

- Mutation succeeds → cache is invalidated.
- Mutation fails → cache is not invalidated.

**Senior-level point:** Use conditional invalidation when a failed mutation has not changed server data. If the server may have partially committed a change despite returning an error, you may need reconciliation or a refetch.

## **2. Difference between&#x20;**`providesTags`**&#x20;and&#x20;**`invalidatesTags`

| `providesTags`                                | `invalidatesTags`                            |
| --------------------------------------------- | -------------------------------------------- |
| Used mainly by queries                        | Used mainly by mutations                     |
| Associates cached query data with tags        | Marks matching cached data as stale          |
| Helps RTK Query identify affected queries     | Triggers refetch for affected active queries |
| Example: customer query provides Customer:101 | Update mutation invalidates Customer:101     |

Example:

```javascript
getCustomer: builder.query({
  query: (id) => `/customers/${id}`,
  providesTags: (result, error, id) => [
    { type: 'Customer', id },
  ],
}),

updateCustomer: builder.mutation({
  query: ({ id, ...body }) => ({
    url: `/customers/${id}`,
    method: 'PUT',
    body,
  }),
  invalidatesTags: (result, error, { id }) =>
    result ? [{ type: 'Customer', id }] : [],
}),
```

## **3. Difference between general tags and ID-specific tags**

**General tag:**

```javascript
providesTags: ['Customer']
```

This associates the query with the general Customer tag.

Invalidating it:

```javascript
invalidatesTags: ['Customer']
```

can invalidate all queries providing that tag, including queries with specific Customer IDs.

**ID-specific tag:**

```javascript
providesTags: (result, error, id) => [
  { type: 'Customer', id },
]
```

Invalidating:

```javascript
invalidatesTags: [{ type: 'Customer', id: 101 }]
```

targets queries providing `Customer:101`, rather than unrelated customer IDs.

| Customer ID | General tag | ID-specific tag |
| ----------- | ----------- | --------------- |
| 101         | Customer    | Customer:101    |
| 102         | Customer    | Customer:102    |
| 103         | Customer    | Customer:103    |

For banking applications, ID-specific tags usually provide better cache precision.

## **4. How do you update cached data without making another API request?**

Use `updateQueryData`.

```javascript
dispatch(
  customerApi.util.updateQueryData(
    'getCustomer',
    101,
    (draft) => {
      draft.nickname = 'Primary Account';
    }
  )
);
```

This directly modifies the existing cached result using an Immer draft.

It does not make an HTTP request.

Use this when:

- You already know the updated data.
- You want an immediate UI update.
- You want to avoid unnecessary refetching.

## **5. What is&#x20;**`updateQueryData`**&#x20;and when would you use it?**

`updateQueryData` is an RTK Query utility that updates an existing endpoint's cached data.

Its arguments are:

```javascript
updateQueryData(endpointName, queryArg, updateRecipe)
```

Example:

```javascript
dispatch(
  customerApi.util.updateQueryData(
    'getCustomer',
    101,
    (draft) => {
      draft.name = 'Updated Customer';
    }
  )
);
```

Important distinction:

- `updateQueryData`: updates an existing cache entry.
- `upsertQueryData`: creates or replaces a cache entry.
- `invalidateTags`: marks matching cache entries stale and causes active queries to refetch.

If the cache entry does not exist, `updateQueryData` does not create it.

## **6. How do you implement optimistic updates with&#x20;**`onQueryStarted`**?**

An optimistic update means updating the UI **before the backend confirms the change**.

The flow is:

1. User changes the nickname.
2. Update the Redux cache immediately.
3. Send the API request.
4. If successful, keep the updated value.
5. If failed, roll back the cache using `undo()`.

Example:

```javascript
updateNickname: builder.mutation({
  query: ({ accountId, nickname }) => ({
    url: `/accounts/${accountId}/nickname`,
    method: 'PATCH',
    body: { nickname },
  }),

  async onQueryStarted(
    { accountId, nickname },
    { dispatch, queryFulfilled }
  ) {
    // Update UI immediately
    const patchResult = dispatch(
      customerApi.util.updateQueryData(
        'getAccount',
        accountId,
        (draft) => {
          draft.nickname = nickname;
        }
      )
    );

    try {
      // Wait for backend response
      await queryFulfilled;
    } catch (error) {
      // Roll back if API fails
      patchResult.undo();
    }
  },
}),
```

This is the core optimistic update pattern.

## **7. What happens when a query is inactive during tag invalidation?**

Suppose Customer Profile, Account Summary and Transaction Dashboard all previously fetched customer data.

Now:

- Customer Profile is unmounted.
- Account Summary remains mounted.
- A mutation invalidates the Customer tag.

RTK Query behaves differently depending on subscription status:

| Query status                  | Behavior                               |
| ----------------------------- | -------------------------------------- |
| Active query                  | Automatically refetched                |
| Inactive query still in cache | Cache entry is invalidated and removed |
| No cached entry               | Nothing to invalidate                  |

When the inactive component mounts again, it fetches fresh data.

This is important: RTK Query does not need to make unnecessary network calls for components that are not currently subscribed.

## **8. How would you synchronize data across multiple browser tabs?**

Each browser tab normally has its own Redux store and RTK Query cache.

Therefore, updating data in Tab A does not automatically update Tab B.

I would use the browser's `BroadcastChannel` API to notify other tabs that data has changed.

**Tab A – After successful mutation**

```javascript
const channel = new BroadcastChannel('banking-cache');

channel.postMessage({
  type: 'CUSTOMER_UPDATED',
  customerId: 101,
});
```

**Tab B – Listen for the update**

```javascript
const channel = new BroadcastChannel('banking-cache');

channel.onmessage = (event) => {
  if (event.data.type === 'CUSTOMER_UPDATED') {
    store.dispatch(
      customerApi.util.invalidateTags([
        {
          type: 'Customer',
          id: event.data.customerId,
        },
      ])
    );
  }
};
```

In production:

- Create and close the channel in a managed lifecycle.
- Validate message types and IDs.
- Broadcast only invalidation metadata, not account balances, tokens or sensitive customer data.
- Use a fallback such as the `storage` event where BroadcastChannel is unavailable.
- The backend remains the source of truth.

**Interview point:** BroadcastChannel communicates cache-change notifications. It does not share the Redux store itself.

# **Next challenge: Optimistic nickname update with rollback**

Recommended implementation

Imagine the account currently displays:

```plaintext
Account nickname: Savings Account
```

The customer changes it to:

```plaintext
Account nickname: Emergency Savings
```

We want the UI to show the new nickname immediately.

### **Step 1: Define the query and mutation**

```javascript
// customerApi.js

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const customerApi = createApi({
  reducerPath: 'customerApi',

  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    credentials: 'include',
  }),

  tagTypes: ['Account'],

  endpoints: (builder) => ({
    getAccount: builder.query({
      query: (accountId) => `/accounts/${accountId}`,

      providesTags: (result, error, accountId) => [
        { type: 'Account', id: accountId },
      ],
    }),

    updateNickname: builder.mutation({
      query: ({ accountId, nickname }) => ({
        url: `/accounts/${accountId}/nickname`,
        method: 'PATCH',
        body: { nickname },
      }),

      async onQueryStarted(
        { accountId, nickname },
        { dispatch, queryFulfilled }
      ) {
        // 1. Optimistically update the existing cache
        const patchResult = dispatch(
          customerApi.util.updateQueryData(
            'getAccount',
            accountId,
            (draft) => {
              draft.nickname = nickname;
            }
          )
        );

        try {
          // 2. Wait for the server response
          const { data } = await queryFulfilled;

          // 3. Apply the server-confirmed value if it differs
          if (data?.nickname !== undefined) {
            dispatch(
              customerApi.util.updateQueryData(
                'getAccount',
                accountId,
                (draft) => {
                  draft.nickname = data.nickname;
                }
              )
            );
          }
        } catch (error) {
          // 4. Restore the previous value
          patchResult.undo();

          console.error('Nickname update failed', error);
        }
      },
    }),
  }),
});

export const {
  useGetAccountQuery,
  useUpdateNicknameMutation,
} = customerApi;
```

### **Step 2: React component**

```javascript
function AccountNickname({ accountId }) {
  const { data: account } = useGetAccountQuery(accountId);

  const [updateNickname, { isLoading }] =
    useUpdateNicknameMutation();

  const handleUpdate = async () => {
    try {
      await updateNickname({
        accountId,
        nickname: 'Emergency Savings',
      }).unwrap();

    } catch (error) {
      alert('Unable to update nickname. Previous value restored.');
    }
  };

  return (
    <div>
      <h3>Account: {account?.nickname}</h3>

      <button
        onClick={handleUpdate}
        disabled={isLoading}
      >
        Update Nickname
      </button>
    </div>
  );
}
```

### **Step 3: Understand the execution flow**

1. **User clicks Update**

   Customer enters Emergency Savings.
2. **Optimistic cache update**

   UI immediately displays Emergency Savings.
3. **API request**

   PATCH request goes to the backend.
4. **API succeeds**

   Keep the new nickname and accept the server-confirmed value.

   Success
5. **API fails**

   Execute `patchResult.undo()` and restore Savings Account.

   Rollback

### **Step 4: Important senior-level consideration — concurrent updates**

Suppose two nickname updates happen almost simultaneously:

```plaintext
Request A → Emergency Savings
Request B → Retirement Savings
```

If Request A fails after Request B has already updated the cache, blindly calling `undo()` can potentially revert changes made by Request B.

For concurrent mutations affecting the same entity, consider:

- Serialize updates per account.
- Use server-side version numbers or optimistic concurrency control.
- On rollback conflicts, invalidate the account tag and refetch authoritative data.
- Use an entity version or ETag to prevent lost updates.

For banking applications, the backend must validate authorization and concurrency. Optimistic UI updates must never be treated as confirmation that a financial operation succeeded.

## **5. Interview-ready answer**

> I would implement optimistic updates using RTK Query's `onQueryStarted` lifecycle.
>
> First, I would use `updateQueryData` to immediately update the existing account cache. Then I would await `queryFulfilled` to check the API result.
>
> If the request succeeds, I retain the updated value and reconcile it with the server response. If it fails, I use the patch result's `undo()` method to restore the previous cache state.
>
> For concurrent updates, I would additionally consider request ordering, server-side versioning and cache reconciliation to avoid rolling back newer changes.

**Remember these three APIs:**

| API               | Purpose                              |
| ----------------- | ------------------------------------ |
| `onQueryStarted`  | Runs when a query or mutation starts |
| `updateQueryData` | Updates an existing cached response  |
| `undo()`          | Reverts an optimistic cache patch    |

## **Next senior-level interview question**

**Scenario: Optimistic update succeeds in the UI, but the backend times out.**

The customer changes their account nickname. Your frontend sends the PATCH request. The backend successfully updates the database, but the response is lost due to a network timeout.

Your frontend interprets this as a failure and calls `undo()`.

Now:

- Backend has the new nickname.
- Frontend displays the old nickname.
- Customer refreshes the page and sees the new nickname.

**How would you handle this ambiguous API outcome without incorrectly assuming that every timeout means the backend operation failed?**

# **Senior-level solution: Handling ambiguous API outcomes**

The key concept is **a timeout does not mean the backend operation failed**.

In this scenario, the backend successfully updated the customer's nickname, but the response was lost.

The frontend cannot distinguish between:

1. The backend never processed the request.
2. The backend processed the request, but the response was lost.
3. The backend is still processing the request.

This is called an **ambiguous outcome** in distributed systems.

For a banking application, I would not immediately assume failure and permanently roll back the optimistic update.

## **1. Recommended solution architecture**

I would use four mechanisms:

1. **Idempotency key** – prevent duplicate updates during retries.
2. **Reconciliation API** – check the actual server state.
3. **Request status tracking** – distinguish confirmed success from unknown outcome.
4. **Controlled retry** – retry safely using the same idempotency key.

**Customer updates nickname**

**Optimistically update UI + send PATCH**

**Request times out**

Outcome unknown — do not assume failure

**Reconcile with backend**

**New nickname found**

Confirmed

**Old nickname found**

Retry safely

## **2. Step-by-step implementation**

### **Step 1: Generate an idempotency key**

Generate a unique key for the user's logical update operation.

```javascript
const idempotencyKey = crypto.randomUUID();
```

Send it with the PATCH request:

```javascript
await api.patch(
  `/accounts/${accountId}/nickname`,
  { nickname },
  {
    headers: {
      'Idempotency-Key': idempotencyKey,
    },
  }
);
```

The backend must store the idempotency key and its result.

If the same request is retried with the same key, the backend should return the original result rather than applying the operation again.

**Important:** Idempotency must be implemented and enforced by the backend. Sending the header alone does not guarantee it.

### **Step 2: Introduce an outcome status**

Instead of treating every rejected request as a confirmed failure, maintain these states:

| Status        | Meaning                                       |
| ------------- | --------------------------------------------- |
| `idle`        | No update running                             |
| `pending`     | Request is being processed                    |
| `succeeded`   | Backend confirmed success                     |
| `failed`      | Backend definitively rejected the operation   |
| `unknown`     | Timeout or connection loss; outcome not known |
| `reconciling` | Checking the authoritative backend state      |

For a timeout, show:

> Your nickname update is being verified. Please wait.

Do not immediately show "Update failed."

### **Step 3: Reconcile with the backend**

After a timeout, call an authoritative endpoint:

```http
GET /accounts/101
```

Suppose the backend returns:

```json
{
  "accountId": 101,
  "nickname": "Emergency Savings",
  "version": 8
}
```

Compare the server response with the requested nickname.

- New nickname found → confirm success.
- Old nickname found → retry using the same idempotency key, if the backend confirms the original operation was not applied.
- Operation still processing or status uncertain → continue checking or show an unresolved status.

A simple GET comparison alone is not always sufficient. Another user or process could have changed the nickname in the meantime. An operation-status endpoint is stronger:

```http
GET /operations/{idempotencyKey}
```

Possible responses:

```plaintext
PROCESSING
SUCCEEDED
FAILED
NOT_FOUND
```

The backend should retain operation records long enough to support reliable reconciliation.

## **3. RTK Query implementation**

Here is a simplified implementation demonstrating the approach.

```javascript
updateNickname: builder.mutation({
  query: ({ accountId, nickname, idempotencyKey }) => ({
    url: `/accounts/${accountId}/nickname`,
    method: 'PATCH',
    body: { nickname },
    headers: {
      'Idempotency-Key': idempotencyKey,
    },
  }),

  async onQueryStarted(
    { accountId, nickname, idempotencyKey },
    { dispatch, queryFulfilled }
  ) {
    const patchResult = dispatch(
      customerApi.util.updateQueryData(
        'getAccount',
        accountId,
        (draft) => {
          draft.nickname = nickname;
        }
      )
    );

    try {
      await queryFulfilled;

      // Backend confirmed success.
      // Keep the optimistic value.
    } catch (error) {
      const isAmbiguous =
        !error.error?.status ||
        error.error?.status === 'TIMEOUT_ERROR' ||
        error.error?.status === 'FETCH_ERROR';

      if (isAmbiguous) {
        // Do not immediately undo.
        // Reconcile with the backend.
        dispatch(
          customerApi.endpoints.getAccount.initiate(
            accountId,
            { subscribe: false, forceRefetch: true }
          )
        );
      } else {
        // Only roll back when failure is definitive.
        patchResult.undo();
      }
    }
  },
}),
```

This is a starting point, not a complete reconciliation implementation. The dispatched query must be awaited and its result checked before deciding whether to keep or roll back the optimistic value. Also, RTK Query's error shape varies by base query, so classify timeout and network failures according to the actual `baseQuery` being used.

## **4. Better reconciliation logic**

I would separate the reconciliation process into its own function.

```javascript
async function reconcileNickname({
  accountId,
  nickname,
  idempotencyKey,
  dispatch,
}) {
  try {
    // Check the status of the original operation.
    const operation = await dispatch(
      customerApi.endpoints.getOperationStatus.initiate(
        idempotencyKey,
        { subscribe: false, forceRefetch: true }
      )
    ).unwrap();

    if (operation.status === 'SUCCEEDED') {
      dispatch(
        customerApi.util.invalidateTags([
          { type: 'Account', id: accountId },
        ])
      );

      return 'succeeded';
    }

    if (operation.status === 'FAILED') {
      dispatch(
        customerApi.util.invalidateTags([
          { type: 'Account', id: accountId },
        ])
      );

      return 'failed';
    }

    return 'unknown';
  } catch {
    // Even reconciliation failed.
    // Do not assume the original operation failed.
    return 'unknown';
  }
}
```

The `getOperationStatus` endpoint would be defined in the API slice:

```javascript
getOperationStatus: builder.query({
  query: (idempotencyKey) =>
    `/operations/${idempotencyKey}`,
}),
```

The application can poll while the operation remains `PROCESSING`, with a bounded retry policy and backoff.

If the backend definitively confirms that the operation failed, restore the previous UI state. If it confirms success, refresh the account cache.

## **5. Important production considerations**

| Concern                              | Solution                                             |
| ------------------------------------ | ---------------------------------------------------- |
| Duplicate PATCH requests             | Backend idempotency key                              |
| Lost HTTP response                   | Operation-status reconciliation                      |
| Backend still processing             | Poll with bounded backoff                            |
| Another update happens concurrently  | Version number / ETag                                |
| Reconciliation API unavailable       | Preserve unknown state and retry later               |
| Browser refreshes                    | Persist operation ID and pending status if necessary |
| Multiple components display nickname | Update or invalidate shared account cache            |

### **One more senior-level concept: Optimistic concurrency**

The backend can use version numbers to prevent lost updates.

For example:

```http
PATCH /accounts/101/nickname
If-Match: "version-7"
Idempotency-Key: abc-123
```

The backend updates only if the current version is still 7. Otherwise, it returns `412 Precondition Failed`.

This prevents one update from silently overwriting another.

## **6. Final interview answer**

> I would not treat a network timeout as a definitive failure because the backend might have successfully committed the update while the response was lost.
>
> I would generate an idempotency key for each logical update and send it with the PATCH request. If the request times out, I would move the operation into an UNKNOWN state rather than immediately rolling back the optimistic UI.
>
> I would then call an operation-status endpoint to determine whether the backend processed the request. If successful, I would confirm the optimistic update and synchronize the RTK Query cache. If definitively failed, I would roll back. If the outcome remains unknown, I would continue reconciliation or allow a safe retry using the same idempotency key.
>
> I would also use version numbers or ETags to protect against concurrent updates.

Key senior-level concept

**A timeout is a communication failure, not proof of a transaction failure.**

## **Next banking interview scenario**

**Scenario: Two users update the same customer profile simultaneously.**

- User A changes the nickname to `Savings`.
- User B changes it to `Emergency Fund`.
- Both read the original version of the profile.
- Both submit updates almost simultaneously.
- User A receives success, followed by User B.
- The frontend displays User A's value, but the backend contains User B's value.

**How would you solve this using optimistic concurrency control, ETags, version numbers, and RTK Query cache synchronization?**

# **Senior-level solution: Concurrent profile updates using optimistic concurrency control**

This is a classic **lost update problem** in distributed systems.

Both users read the same profile version, modify it independently, and submit updates. Without concurrency control, the last database write wins, potentially overwriting another user's changes.

For a banking application, I would solve this using:

1. Optimistic concurrency control on the backend.
2. ETags or version numbers.
3. Conditional HTTP updates using `If-Match`.
4. RTK Query cache synchronization.
5. Conflict handling when the profile has changed.

## **1. Understand the problem**

Initially, the backend stores:

```json
{
  "customerId": 101,
  "nickname": "My Account",
  "version": 1
}
```

Both users read version 1.

**User A**

Reads version 1.

Changes nickname to `Savings`.

**User B**

Reads version 1.

Changes nickname to `Emergency Fund`.

**Both submit updates**

**Backend concurrency validation**

- User A: version 1 matches → accepted.
- Database version becomes 2.
- User B: expected version 1, actual version 2 → rejected.

  409 Conflict / 412 Precondition Failed

The important rule:

**An update must only succeed if the record has not changed since the user read it.**

## **2. Backend solution: Version-based optimistic concurrency**

The backend should maintain a version number for every customer profile.

Example database record:

```json
{
  "customerId": 101,
  "nickname": "My Account",
  "version": 1
}
```

When User A submits:

```http
PATCH /customers/101
Content-Type: application/json
```

```json
{
  "nickname": "Savings",
  "version": 1
}
```

The backend executes an atomic conditional update:

```sql
UPDATE customer
SET nickname = 'Savings',
    version = version + 1
WHERE customer_id = 101
  AND version = 1;
```

If one row is updated, the operation succeeds.

If zero rows are updated, another user has already modified the record.

The backend returns:

```http
200 OK
```

```json
{
  "customerId": 101,
  "nickname": "Savings",
  "version": 2
}
```

User B submits their update with version 1:

```sql
UPDATE customer
SET nickname = 'Emergency Fund',
    version = version + 1
WHERE customer_id = 101
  AND version = 1;
```

No rows are updated because the current version is 2.

The backend returns a conflict response.

```http
409 Conflict
```

```json
{
  "message": "Customer profile was modified by another user.",
  "currentData": {
    "customerId": 101,
    "nickname": "Savings",
    "version": 2
  }
}
```

This database condition must be atomic. A separate read followed by an unconditional write would still have a race condition.

## **3. Alternative: ETags and If-Match**

HTTP provides another standard mechanism for optimistic concurrency.

Instead of sending a version number in the request body, the server returns an ETag when the profile is fetched.

**GET request**

```http
GET /customers/101
```

**Response**

```http
200 OK
ETag: "customer-101-v1"
```

```json
{
  "customerId": 101,
  "nickname": "My Account"
}
```

The frontend stores the ETag.

When updating:

```http
PATCH /customers/101
If-Match: "customer-101-v1"
Content-Type: application/json
```

```json
{
  "nickname": "Savings"
}
```

If the ETag still matches, the server updates the profile and returns a new ETag:

```http
200 OK
ETag: "customer-101-v2"
```

If another user has already changed the profile, the server returns:

```http
412 Precondition Failed
```

Important

- Version numbers: application-level concurrency control.
- ETags + `If-Match`: HTTP conditional request mechanism.
- Both can solve the same lost-update problem.
- The backend must validate the condition atomically.

For this implementation, I would choose ETags with `If-Match` because they provide a standard HTTP mechanism.

## **4. RTK Query implementation**

Now let's connect backend concurrency control with the frontend cache.

### **Step 1: Configure the API**

```javascript
// customerApi.js

import {
  createApi,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';

export const customerApi = createApi({
  reducerPath: 'customerApi',

  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    credentials: 'include',
  }),

  tagTypes: ['Customer'],

  endpoints: (builder) => ({

    getCustomer: builder.query({
      query: (customerId) => ({
        url: `/customers/${customerId}`,
      }),

      transformResponse: (response, meta) => ({
        ...response,
        etag: meta?.response?.headers.get('ETag'),
      }),

      providesTags: (result, error, customerId) => [
        { type: 'Customer', id: customerId },
      ],
    }),

    updateNickname: builder.mutation({
      query: ({ customerId, nickname, etag }) => ({
        url: `/customers/${customerId}`,
        method: 'PATCH',

        headers: {
          'If-Match': etag,
        },

        body: {
          nickname,
        },
      }),

      invalidatesTags: (result, error, { customerId }) =>
        result || error?.status === 412
          ? [{ type: 'Customer', id: customerId }]
          : [],
    }),
  }),
});

export const {
  useGetCustomerQuery,
  useUpdateNicknameMutation,
} = customerApi;
```

The important part is:

```javascript
headers: {
  'If-Match': etag,
}
```

Every update carries the version the user originally read.

Also, if the backend returns an ETag header on a cross-origin request, configure CORS to expose it:

```http
Access-Control-Expose-Headers: ETag
```

### **Step 2: React component**

```javascript
import {
  useGetCustomerQuery,
  useUpdateNicknameMutation,
} from './customerApi';

function CustomerProfile({ customerId }) {
  const {
    data: customer,
    isLoading,
    isFetching,
  } = useGetCustomerQuery(customerId);

  const [updateNickname, { isLoading: isUpdating }] =
    useUpdateNicknameMutation();

  const handleUpdate = async (nickname) => {
    try {
      await updateNickname({
        customerId,
        nickname,
        etag: customer.etag,
      }).unwrap();

      console.log('Nickname updated successfully');
    } catch (error) {
      if (error.status === 412) {
        alert(
          'This profile was updated by another user. Latest data is being loaded.'
        );
      } else {
        alert('Unable to update nickname.');
      }
    }
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h3>{customer?.nickname}</h3>

      <button
        disabled={isUpdating || isFetching}
        onClick={() => handleUpdate('Savings')}
      >
        Update nickname
      </button>
    </div>
  );
}
```

### **Step 3: Handle a conflict**

When the server returns 412:

1. Do not blindly retry the same update with the old ETag.
2. Fetch the latest customer profile.
3. Show the latest value to the user.
4. Explain that another user modified the profile.
5. Let the user decide whether to apply their change again.

RTK Query's `invalidatesTags` can automatically refetch active queries after a 412 response.

The new query response updates the cache with the authoritative server value and latest ETag.

## **5. What happens in our two-user scenario?**

Let's walk through the complete execution.

| Step | User A             | User B                                     |
| ---- | ------------------ | ------------------------------------------ |
| 1    | Reads version 1    | Reads version 1                            |
| 2    | Changes to Savings | Changes to Emergency Fund                  |
| 3    | Sends If-Match v1  | Sends If-Match v1                          |
| 4    | Backend accepts    | Backend rejects                            |
| 5    | Backend returns v2 | Backend returns 412                        |
| 6    | RTK cache updated  | Latest profile refetched                   |
| 7    | Displays Savings   | Displays Savings and conflict notification |

**Final authoritative backend state**

# **Savings**

Nickname · Version 2

**User A:** Update successful.

**User B:** Update rejected because the profile changed.

No silent overwrite occurs.

## **6. Important senior-level considerations**

### **A. Should we use optimistic updates here?**

For concurrent multi-user profile updates, I would be cautious.

Optimistic updates are useful for responsiveness, but they can temporarily display a value that the backend rejects.

If using `updateQueryData`, retain the original ETag and handle rollback carefully.

### **B. What if two mutations happen from the same browser?**

Two updates from the same browser can also race.

For example:

```plaintext
Request A → Savings
Request B → Emergency Fund
```

Both might carry the same ETag.

The backend should accept at most one update. The other should receive 412.

The frontend should not assume request completion order determines the final database state.

### **C. What if the customer changes multiple fields?**

Use field-level conflict resolution only when the business requirements permit it.

For example:

- User A changes nickname.
- User B changes phone number.

These changes might be safely merged if the backend tracks field-level versions or validates changed fields independently.

But if both change the same field, the application needs a defined conflict policy.

### **D. What about retries?**

Never automatically retry a stale conditional update with a new ETag without checking the latest data.

That could silently overwrite another user's changes.

For ambiguous network failures, reconcile by fetching the latest server state and, where necessary, using an idempotency key or operation identifier.

## **7. Interview-ready answer**

> I would implement optimistic concurrency control at the backend using ETags and the HTTP If-Match header.
>
> Whenever the frontend fetches a customer profile, the backend returns an ETag representing the current version.
>
> Every update includes that ETag in its If-Match header. The backend performs an atomic conditional update. If the version matches, it updates the record and generates a new ETag. Otherwise, it returns HTTP 412 Precondition Failed.
>
> On the frontend, I would use RTK Query to manage the cache. On successful updates, I synchronize the cache with the server response. On a conflict, I invalidate the customer cache, refetch the latest profile and ask the user to resolve the conflict rather than silently overwriting another user's changes.
>
> This prevents lost updates and ensures the backend remains the source of truth.

## **8. Test yourself: Next advanced scenario**

**Scenario: Two users update different fields of the same customer profile.**

- User A changes the nickname to `Savings`.
- User B changes the email address.
- Both read version 1.
- User A updates successfully, creating version 2.
- User B receives HTTP 412 because their version 1 is stale.

However, User B's email change does not conflict with User A's nickname change.

**Question:** How would you design field-level conflict resolution so that both updates can succeed without losing either user's changes, while still preventing conflicting updates to the same field?

This tests field-level versioning, PATCH semantics, merge strategies and database concurrency control.

# **Senior-level solution: Field-level conflict resolution**

I would solve this using **field-level optimistic concurrency control**, combined with PATCH semantics and atomic database updates.

The key idea is:

**Do not reject an entire customer profile update just because one field changed. Reject only when the specific field being modified has changed since the user read it.**

However, this must be designed carefully to avoid lost updates and inconsistent data.

## **1. Understand the scenario**

Initially, the database contains:

```json
{
  "customerId": 101,
  "nickname": "My Account",
  "email": "old@example.com",
  "nicknameVersion": 1,
  "emailVersion": 1
}
```

Both users read the same profile.

**User A**

Changes nickname to `Savings`.

Expected nickname version: 1

**User B**

Changes email to `new@example.com`.

Expected email version: 1

Both submit updates

**Backend field-level validation**

- User A: nickname version 1 matches → success.
- User B: email version 1 still matches → success.

Both updates accepted

Final database:

```json
{
  "customerId": 101,
  "nickname": "Savings",
  "email": "new@example.com",
  "nicknameVersion": 2,
  "emailVersion": 2
}
```

Both updates succeed without overwriting each other.

## **2. Backend design: Field-level version numbers**

Instead of maintaining one version for the entire profile, maintain separate versions for independently editable fields.

Example:

| Field    | Value            | Version |
| -------- | ---------------- | ------- |
| nickname | My Account       | 1       |
| email    | old\@example.com | 1       |
| phone    | 9876543210       | 1       |

When User A changes the nickname, only the nickname version increments.

When User B changes the email, only the email version increments.

### **Database update for User A**

```sql
UPDATE customer
SET nickname = 'Savings',
    nickname_version = nickname_version + 1
WHERE customer_id = 101
  AND nickname_version = 1;
```

### **Database update for User B**

```sql
UPDATE customer
SET email = 'new@example.com',
    email_version = email_version + 1
WHERE customer_id = 101
  AND email_version = 1;
```

Both SQL statements can succeed because they validate different fields.

**Important:** Each conditional update must execute atomically. For multi-field updates, use a database transaction and validate all requested fields together.

## **3. What if both users update the same field?**

Suppose both users change the nickname.

```plaintext
User A → Savings
User B → Emergency Fund
```

Both submit nickname version 1.

The backend executes:

```sql
UPDATE customer
SET nickname = 'Savings',
    nickname_version = nickname_version + 1
WHERE customer_id = 101
  AND nickname_version = 1;
```

User A succeeds. The version becomes 2.

User B executes:

```sql
UPDATE customer
SET nickname = 'Emergency Fund',
    nickname_version = nickname_version + 1
WHERE customer_id = 101
  AND nickname_version = 1;
```

Zero rows are updated.

Conflict detected

The backend returns:

```http
409 Conflict
```

```json
{
  "message": "Nickname was modified by another user.",
  "conflictingFields": ["nickname"],
  "currentData": {
    "nickname": "Savings",
    "nicknameVersion": 2
  }
}
```

The frontend can now show the latest nickname and ask the user whether they want to keep the existing value or submit their change again.

## **4. API design using PATCH**

I would use PATCH to update only the fields that the user actually changed.

User A:

```http
PATCH /customers/101
```

```json
{
  "nickname": "Savings",
  "expectedVersions": {
    "nickname": 1
  }
}
```

User B:

```http
PATCH /customers/101
```

```json
{
  "email": "new@example.com",
  "expectedVersions": {
    "email": 1
  }
}
```

The backend validates only the modified fields.

A more scalable alternative is to send a field-version map with the response:

```json
{
  "customerId": 101,
  "nickname": "My Account",
  "email": "old@example.com",
  "fieldVersions": {
    "nickname": 1,
    "email": 1,
    "phone": 1
  }
}
```

This keeps concurrency metadata separate from the actual field values.

## **5. RTK Query implementation**

Now let's implement the frontend integration.

### **Step 1: Customer API**

```javascript
import {
  createApi,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';

export const customerApi = createApi({
  reducerPath: 'customerApi',

  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    credentials: 'include',
  }),

  tagTypes: ['Customer'],

  endpoints: (builder) => ({

    getCustomer: builder.query({
      query: (customerId) => `/customers/${customerId}`,

      providesTags: (result, error, id) => [
        { type: 'Customer', id },
      ],
    }),

    updateCustomerField: builder.mutation({
      query: ({
        customerId,
        field,
        value,
        expectedVersion,
      }) => ({
        url: `/customers/${customerId}`,
        method: 'PATCH',

        body: {
          [field]: value,
          expectedVersions: {
            [field]: expectedVersion,
          },
        },
      }),

      // Refresh authoritative profile data after success or conflict.
      invalidatesTags: (result, error, { customerId }) =>
        result || error?.status === 409
          ? [{ type: 'Customer', id: customerId }]
          : [],
    }),
  }),
});

export const {
  useGetCustomerQuery,
  useUpdateCustomerFieldMutation,
} = customerApi;
```

### **Step 2: Update a specific field**

```javascript
function CustomerProfile({ customerId }) {
  const { data: customer } = useGetCustomerQuery(customerId);

  const [updateField, { isLoading }] =
    useUpdateCustomerFieldMutation();

  const handleNicknameUpdate = async () => {
    try {
      await updateField({
        customerId,
        field: 'nickname',
        value: 'Savings',
        expectedVersion: customer.fieldVersions.nickname,
      }).unwrap();

    } catch (error) {
      if (error.status === 409) {
        alert('Nickname was changed by another user.');
      } else {
        alert('Unable to update customer profile.');
      }
    }
  };

  return (
    <div>
      <h3>{customer?.nickname}</h3>

      <button
        disabled={isLoading}
        onClick={handleNicknameUpdate}
      >
        Update Nickname
      </button>
    </div>
  );
}
```

The email component would use the same mutation but pass `field: 'email'` and its own expected version.

**Note:** This example assumes the backend returns `fieldVersions` in its GET response and that the field names are validated against an allowlist on the server. The backend must also validate field-specific permissions.

## **6. Important architectural consideration: Multi-field updates**

What happens when one user updates both nickname and email in the same request?

```json
{
  "nickname": "Savings",
  "email": "new@example.com",
  "expectedVersions": {
    "nickname": 1,
    "email": 1
  }
}
```

Suppose nickname is already version 2, but email is still version 1.

There are two possible strategies.

| Strategy              | Behavior                                                    |
| --------------------- | ----------------------------------------------------------- |
| Atomic all-or-nothing | Reject the entire update if any field conflicts             |
| Partial success       | Accept non-conflicting fields and reject conflicting fields |

For a banking application, I would generally choose **atomic all-or-nothing for a multi-field operation**, unless the business explicitly requires partial updates.

This avoids confusing partially saved forms.

The backend should validate all requested field versions and update them in one database transaction.

## **7. Important senior-level considerations**

### **A. Field-level versioning is not always appropriate**

Some fields are logically dependent.

For example:

- Country and tax residency.
- Account currency and account configuration.
- Address and postal code.

These fields may need to be updated as one logical group.

Use group-level concurrency control rather than independent field versions.

### **B. Email updates need additional business validation**

Even when the email version matches, the backend must still validate:

- Email format.
- Uniqueness.
- Verification requirements.
- User authorization.

Concurrency control does not replace business validation.

### **C. Audit history**

For banking applications, record:

```json
{
  "customerId": 101,
  "field": "nickname",
  "oldValue": "My Account",
  "newValue": "Savings",
  "updatedBy": "user-123",
  "timestamp": "2026-12-27T10:00:00Z"
}
```

In a real system, audit records should be written reliably alongside the update, usually through a transaction or transactional outbox. Protect sensitive fields such as email and phone from unnecessary exposure in logs.

### **D. ETags versus field versions**

| ETag / record version                | Field-level versions                                |
| ------------------------------------ | --------------------------------------------------- |
| Protects the entire representation   | Protects individual fields                          |
| Simpler to implement                 | More complex                                        |
| May reject independent field changes | Allows independent field changes                    |
| Good default for most APIs           | Useful when independent concurrent edits are common |

## **8. Interview-ready answer**

> I would implement field-level optimistic concurrency control using separate version numbers for independently editable fields.
>
> When a user fetches a customer profile, the backend returns the field values along with their versions.
>
> When the user updates a field, the frontend sends only the changed field and its expected version through a PATCH request.
>
> The backend performs an atomic conditional update. If the field version matches, it updates that field and increments its version. If another user has already modified the same field, the backend returns a conflict response.
>
> This allows two users to update different fields concurrently without losing either change, while preventing silent overwrites when they update the same field.
>
> On the frontend, I would use RTK Query for cache invalidation and refetching so that all active components receive the latest authoritative profile.

## **9. Next advanced interview scenario**

**Scenario: Customer profile update across multiple microservices**

A customer changes their email address.

The backend needs to update:

- Customer Profile Service.
- Notification Service.
- CRM Service.
- Audit Service.

The Profile Service successfully updates the email, but the Notification Service is unavailable. The CRM Service also fails temporarily.

**Question:** How would you design reliable synchronization across these services without using a distributed database transaction?

This tests the Saga pattern, transactional outbox, Kafka, retries, idempotency, eventual consistency and compensation.

# **Senior-level solution: Reliable microservice synchronization using Saga + Transactional Outbox + Kafka**

I would solve this using an **event-driven Saga architecture with the Transactional Outbox pattern**.

The key principle is:

**The customer email update should not be lost just because Notification or CRM is temporarily unavailable.**

The Profile Service owns the email address and is the source of truth. Other services consume events and eventually synchronize their data.

We should avoid a distributed database transaction because these services have independent databases and availability requirements.

## **1. Understand the architecture**

Suppose the customer changes their email:

`old@example.com` → `new@example.com`

The following services need to synchronize:

| Service              | Responsibility                  |
| -------------------- | ------------------------------- |
| Profile Service      | Store the new email             |
| Notification Service | Send email-change notifications |
| CRM Service          | Update customer contact details |
| Audit Service        | Record the change               |

**Customer updates email**

React / API Gateway

**Profile Service**

Database transaction: update email + insert outbox event

**Transactional Outbox → Kafka**

Reliable event publication

**Notification**

Consumer

**CRM**

Consumer

**Audit**

Consumer

Each service processes the event independently.

A CRM failure must not prevent the Notification or Audit Service from processing the event.

## **2. Step 1: Profile Service – Transactional Outbox**

The most important part is ensuring that the profile update and event creation happen in the same database transaction.

Imagine this incorrect implementation:

```javascript
await customerRepository.updateEmail(customerId, newEmail);

await kafka.publish({
  type: 'CUSTOMER_EMAIL_UPDATED',
  customerId,
  newEmail,
});
```

What if the database update succeeds but Kafka is unavailable?

The customer profile changes, but no event is published. The other services never learn about the update.

This is the **dual-write problem**.

### **Correct approach**

Use one local database transaction:

```sql
BEGIN;

UPDATE customers
SET email = 'new@example.com'
WHERE customer_id = 101;

INSERT INTO outbox_events (
    event_id,
    aggregate_id,
    event_type,
    payload,
    status
)
VALUES (
    'evt-1001',
    '101',
    'CUSTOMER_EMAIL_UPDATED',
    '{"customerId":101,"newEmail":"new@example.com"}',
    'PENDING'
);

COMMIT;
```

Now either both operations succeed or neither succeeds.

The outbox event is persisted even if Kafka is unavailable.

### **Outbox publisher**

A separate background worker reads pending events and publishes them to Kafka.

```javascript
async function publishOutboxEvents() {
  const events = await outboxRepository.getPendingEvents();

  for (const event of events) {
    try {
      await kafka.publish({
        topic: 'customer-events',
        key: event.aggregateId,
        value: event.payload,
      });

      await outboxRepository.markPublished(event.eventId);

    } catch (error) {
      console.error('Event publishing failed', event.eventId);
      // Keep event pending for retry.
    }
  }
}
```

This is conceptual code. In production, multiple publisher instances should claim events safely using row locking or leases, and publication must tolerate duplicates.

## **3. Step 2: Publish the event to Kafka**

Once the outbox event is committed, the publisher sends it to Kafka.

Example event:

```json
{
  "eventId": "evt-1001",
  "eventType": "CUSTOMER_EMAIL_UPDATED",
  "customerId": 101,
  "newEmail": "new@example.com",
  "version": 2,
  "occurredAt": "2026-12-27T10:00:00Z"
}
```

I would partition Kafka messages using `customerId` as the key:

```javascript
await kafka.publish({
  topic: 'customer-events',
  key: String(event.customerId),
  value: JSON.stringify(event),
});
```

This helps maintain event ordering for a particular customer within a Kafka partition.

It does not guarantee ordering across different topics or independently processed services.

## **4. Step 3: Each service consumes the event independently**

The Notification, CRM and Audit services have separate consumer groups.

**Kafka: customer-events**

**Notification**

Consumer group A

**CRM**

Consumer group B

**Audit**

Consumer group C

Temporarily unavailable

Retries later

Temporary failure

Retries later

Processed

Audit saved

The important point is that each consumer progresses independently.

For example:

- Audit successfully records the email change.
- Notification temporarily fails.
- CRM temporarily fails.
- Notification and CRM retry without requiring the Profile Service to repeat its database update.

## **5. Step 4: Implement idempotent consumers**

Kafka generally provides at-least-once delivery in this architecture.

This means a consumer might receive the same event more than once.

For example:

1. CRM processes event `evt-1001`.
2. CRM updates its database successfully.
3. CRM crashes before acknowledging the Kafka message.
4. Kafka delivers `evt-1001` again.

Without protection, CRM could process the same event twice.

Use an inbox or processed-events table.

Example:

```sql
CREATE TABLE processed_events (
    event_id VARCHAR(100) PRIMARY KEY,
    processed_at TIMESTAMP
);
```

Consumer logic:

```javascript
async function handleCustomerEmailUpdated(event) {
  await database.transaction(async (tx) => {
    const alreadyProcessed = await tx.processedEvents.find(
      event.eventId
    );

    if (alreadyProcessed) {
      return;
    }

    await tx.crmCustomers.updateEmail(
      event.customerId,
      event.newEmail
    );

    await tx.processedEvents.insert({
      eventId: event.eventId,
      processedAt: new Date(),
    });
  });
}
```

The CRM update and processed-event insertion must be in the same local database transaction.

Only acknowledge the Kafka message after that transaction commits.

**Senior-level point:** Idempotency is essential because retries and duplicate delivery are normal distributed-system behavior, not exceptional cases.

## **6. Step 5: Retry failed services**

Suppose Notification and CRM are temporarily unavailable.

I would implement bounded retries with exponential backoff and jitter.

Example retry schedule:

| Attempt | Approximate delay |
| ------- | ----------------- |
| 1       | 1 second          |
| 2       | 2 seconds         |
| 3       | 4 seconds         |
| 4       | 8 seconds         |
| 5       | 16 seconds        |

These are illustrative delays; actual values depend on service limits and recovery objectives.

Conceptual implementation:

```javascript
async function processWithRetry(event) {
  const maxRetries = 5;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await handleCustomerEmailUpdated(event);
      return;
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }

      const baseDelay = 1000 * 2 ** (attempt - 1);
      const jitter = Math.random() * 500;

      await new Promise((resolve) =>
        setTimeout(resolve, baseDelay + jitter)
      );
    }
  }
}
```

After the retry limit, route the event to a Dead Letter Queue (DLQ) or a durable retry workflow.

The event should not be silently discarded.

### **Important Kafka consideration**

Do not block an entire partition indefinitely because one event repeatedly fails.

Possible approaches include:

- Retry topics with delayed delivery.
- A durable retry scheduler.
- DLQ handling with controlled replay.
- Per-customer ordering controls when later events depend on earlier events.

For example, if customer version 3 cannot be processed, blindly applying version 4 first could leave a consumer with inconsistent state.

## **7. Step 6: Do we need Saga compensation?**

This is an important senior-level distinction.

A Saga coordinates a business process across independent services using local transactions and, where appropriate, compensating actions.

In this scenario, I would use **choreography-based Saga** because each service independently reacts to the `CUSTOMER_EMAIL_UPDATED` event.

However, I would not automatically roll back the Profile Service just because Notification or CRM is unavailable.

Why?

- The email update is already committed.
- Notification failure does not mean the email update was invalid.
- CRM failure does not mean the profile update should be reversed.
- Both services can recover through retries.

### **When would compensation be necessary?**

Suppose the business requires email verification before the new email becomes the customer's active contact address.

Then I would design a more explicit workflow:

```plaintext
EMAIL_CHANGE_REQUESTED
          |
          v
Profile: mark change as PENDING
          |
          v
Notification: send verification email
          |
          v
Customer verifies email
          |
          v
Profile: activate new email
          |
          v
CRM: synchronize active email
          |
          v
Audit: record completion
```

If verification expires or is rejected, the Profile Service can cancel the pending change.

This is a business compensation or cancellation, not a rollback merely because another service is temporarily unavailable.

## **8. Choreography vs orchestration**

An interviewer may ask why you chose choreography.

| Choreography                         | Orchestration                           |
| ------------------------------------ | --------------------------------------- |
| Services react to events             | Central coordinator controls workflow   |
| Loosely coupled                      | More centralized control                |
| Suitable for independent consumers   | Suitable for complex business workflows |
| Harder to visualize overall progress | Easier to track workflow state          |
| No central orchestrator              | Saga orchestrator manages transitions   |

For this scenario:

- **Choreography:** Good when Notification, CRM and Audit independently consume the email-change event.
- **Orchestration:** Better when the business requires explicit sequencing, approvals, verification, deadlines or compensation.

## **9. Complete failure and recovery walkthrough**

Let's simulate the actual scenario.

## **Email change execution**

1. **Profile Service succeeds**

   Email updated and outbox event committed.

   Database committed
2. **Kafka publication succeeds**

   `CUSTOMER_EMAIL_UPDATED` is published.
3. **Audit Service succeeds**

   Audit event saved and acknowledged.

   Completed
4. **Notification Service fails**

   Event remains eligible for retry.

   Retry pending
5. **CRM Service fails**

   Its consumer independently retries.

   Retry pending
6. **Services recover**

   Notification sends the required notification; CRM updates its customer record.

   Eventually synchronized

The final state is:

| Service      | Final state            |
| ------------ | ---------------------- |
| Profile      | New email saved        |
| Notification | Notification delivered |
| CRM          | New email synchronized |
| Audit        | Change recorded        |

This is called **eventual consistency**.

The services do not need to become consistent at exactly the same moment. They must reliably converge to the correct state.

## **10. Additional production considerations**

For a senior banking architecture discussion, I would mention these:

**1. Event ordering**

Include an aggregate version in every event:

```json
{
  "eventId": "evt-1001",
  "customerId": 101,
  "version": 2,
  "eventType": "CUSTOMER_EMAIL_UPDATED"
}
```

Consumers can reject duplicates and detect stale or out-of-order updates.

**2. Transactional inbox**

Use a processed-event table and update the consumer's database in the same transaction. This provides idempotent processing.

**3. Transactional outbox**

Never rely on a database write followed by an independent Kafka publish without durable recovery.

**4. Observability**

Monitor:

- Outbox backlog.
- Kafka consumer lag.
- Retry counts.
- DLQ event counts.
- Time taken for all services to synchronize.
- Events that remain pending beyond the business SLA.

**5. Security**

Avoid putting unnecessary personal information in Kafka events. Use appropriate access controls, encryption, retention policies and audit protections.

**6. Frontend behavior**

The React application should distinguish between:

- Email update accepted by Profile Service.
- Downstream synchronization pending.
- All downstream services synchronized.

A successful profile update does not necessarily mean every downstream service has completed its work.

## **11. Interview-ready answer**

Here is how I would explain the design in a senior interview:

> I would use an event-driven architecture with the Saga pattern, Kafka and the Transactional Outbox pattern.
>
> First, the Profile Service updates the customer's email and inserts an outbox event in the same local database transaction. This prevents the dual-write problem.
>
> A background publisher reads the outbox and publishes the event to Kafka.
>
> Notification, CRM and Audit services consume the event independently using separate consumer groups.
>
> Each consumer implements idempotency using an inbox or processed-events table, ensuring duplicate Kafka deliveries do not cause duplicate processing.
>
> If Notification or CRM is unavailable, I use bounded retries with exponential backoff and jitter. Events that exceed the retry limit go to a DLQ for investigation and controlled replay.
>
> Since the profile update is already committed, I would not compensate by reverting the email merely because a downstream service is temporarily unavailable.
>
> I would track event versions, monitor consumer lag and retry backlogs, and expose synchronization status where required.
>
> This architecture provides reliable asynchronous processing and eventual consistency without requiring a distributed database transaction.

Key senior-level takeaway

**Transactional Outbox prevents lost events. Kafka distributes events. Idempotent consumers prevent duplicate effects. Retries handle temporary failures. Saga coordinates business consistency.**

## **12. Next senior-level scenario**

**Scenario: Kafka processes customer events out of order.**

A customer changes their email three times:

```plaintext
Version 1 → old@example.com
Version 2 → savings@example.com
Version 3 → primary@example.com
```

Due to retries and multiple consumers, the CRM Service receives:

```plaintext
Version 3
Version 2
Version 1
```

The CRM database ends up storing the oldest email address.

**Question:** How would you guarantee that the CRM Service always maintains the latest customer information despite duplicate events, out-of-order delivery, retries and multiple Kafka consumers?

This tests Kafka partitioning, event versioning, idempotency, conditional database updates, event ordering and reconciliation.

# **Senior React / Backend Architecture: Handling out-of-order Kafka events**

I would solve this using **Kafka partitioning + event versioning + idempotent consumers + conditional database updates**.

The most important rule is:

**The CRM Service must never overwrite newer data with an older event.**

Kafka ordering alone is not sufficient. The consumer and database must also protect against stale events.

## **1. Understand the problem**

The customer changes their email three times.

**Events generated**

Version 1 → old\@example.com

Version 2 → savings\@example.com

Version 3 → primary\@example.com

**Events received by CRM**

Version 3

Latest

primary\@example.com

Version 2

Stale event

Version 1

Stale event

Without protection, CRM could overwrite version 3 with version 1.

## **2. Solution 1: Kafka partitioning using customerId**

When publishing events, use `customerId` as the Kafka message key.

```javascript
await producer.send({
  topic: 'customer-events',
  messages: [
    {
      key: String(event.customerId),
      value: JSON.stringify(event),
    },
  ],
});
```

Example:

```json
{
  "eventId": "evt-1003",
  "customerId": 101,
  "version": 3,
  "eventType": "CUSTOMER_EMAIL_UPDATED",
  "email": "primary@example.com"
}
```

Why use `customerId` as the key?

- All events for customer 101 go to the same partition.
- Kafka preserves record order within a partition.
- Different customers can be processed in parallel across partitions.

**Important limitation:** Kafka guarantees ordering within a partition, not across partitions. Also, multiple consumers in the same consumer group do not concurrently own the same partition.

Partitioning helps prevent reordering during normal processing, but it cannot alone solve every ordering issue, especially when events are republished, retried through separate topics, or produced out of order.

## **3. Solution 2: Maintain event version in the CRM database**

This is the most important protection.

CRM should maintain the latest processed customer version.

Example database record:

| customer_id | email                | version |
| ----------- | -------------------- | ------- |
| 101         | primary\@example.com | 3       |

When an event arrives, compare its version with the version already stored.

The rule is:

```plaintext
Incoming version > Stored version
    → Apply update

Incoming version <= Stored version
    → Ignore event
```

### **SQL implementation**

Use a conditional update:

```sql
UPDATE crm_customer
SET
    email = 'primary@example.com',
    version = 3
WHERE
    customer_id = 101
    AND version < 3;
```

Now suppose CRM receives version 2.

```sql
UPDATE crm_customer
SET
    email = 'savings@example.com',
    version = 2
WHERE
    customer_id = 101
    AND version < 2;
```

0 rows updated

Because the database already stores version 3, version 2 cannot overwrite it.

The same applies to version 1.

This is called **optimistic concurrency control using version numbers**.

## **4. Solution 3: Implement idempotent consumers**

Kafka may redeliver the same event.

For example:

```plaintext
Version 3 → received
Version 3 → received again
Version 3 → received again
```

We should ensure that processing the same event repeatedly does not cause duplicate side effects.

Create a processed-events table:

```sql
CREATE TABLE processed_events (
    event_id VARCHAR(100) PRIMARY KEY,
    processed_at TIMESTAMP
);
```

Consumer implementation:

```javascript
async function processCustomerEvent(event) {
  await database.transaction(async (tx) => {

    // 1. Check duplicate event
    const existing = await tx.processedEvents.find(
      event.eventId
    );

    if (existing) {
      return;
    }

    // 2. Apply only newer versions
    await tx.execute(`
      UPDATE crm_customer
      SET email = ?, version = ?
      WHERE customer_id = ?
      AND version < ?
    `, [
      event.email,
      event.version,
      event.customerId,
      event.version
    ]);

    // 3. Record event as processed
    await tx.processedEvents.insert({
      eventId: event.eventId,
      processedAt: new Date()
    });

  });

  // 4. Acknowledge Kafka only after DB commit
}
```

The CRM update and processed-event insertion must happen in the same database transaction.

This ensures:

- Duplicate event IDs are ignored.
- Older versions cannot overwrite newer data.
- A database failure rolls back both operations.
- Kafka can safely redeliver unacknowledged events.

One subtle point: an old event with a new event ID is not necessarily a duplicate. That is why event-ID deduplication and version checks are both necessary.

## **5. Solution 4: Handle multiple Kafka consumers**

Suppose CRM has three consumer instances:

**CRM consumer group**

**Consumer 1**

Partition 0

**Consumer 2**

Partition 1

**Consumer 3**

Partition 2

Each partition is assigned to only one consumer in this consumer group at a time.

Kafka ensures that one partition is not actively assigned to multiple consumers in the same group at the same time.

However, a consumer can process records asynchronously and complete database writes in a different order.

For example:

```plaintext
Consumer receives Version 2
Consumer receives Version 3

Version 3 database update completes first
Version 2 database update completes later
```

Therefore:

- Preserve sequential processing within a partition when ordering matters.
- Avoid uncontrolled asynchronous processing of records from the same partition.
- Use database version checks even when processing is sequential.
- Ensure safe handling of rebalances and in-flight work.

The database version check remains the final protection.

## **6. Solution 5: Retry and Dead Letter Queue**

Suppose version 3 fails because the CRM database is temporarily unavailable.

I would use:

1. Retry transient failures with exponential backoff and jitter.
2. Keep failed events durable.
3. Move repeatedly failing events to a DLQ or retry workflow.
4. Alert the operations team.
5. Replay events after resolving the problem.

Be careful with retries through separate Kafka topics: a delayed version 2 could arrive after version 3. The database version check protects against this.

## **7. Solution 6: Reconciliation job**

Even with Kafka, retries and version checks, I would implement periodic reconciliation.

Why?

Events might remain in a DLQ, a consumer might have a configuration issue, or a bug might prevent synchronization.

A reconciliation job compares the source Profile Service version with the CRM version.

Example:

| Customer | Profile version | CRM version | Action       |
| -------- | --------------- | ----------- | ------------ |
| 101      | 3               | 3           | Synchronized |
| 102      | 5               | 3           | Reconcile    |
| 103      | 4               | 2           | Reconcile    |

If Profile has version 5 and CRM has version 3, fetch the latest authoritative profile and synchronize CRM.

For large systems, use incremental reconciliation, checkpoints and rate limits rather than repeatedly scanning every customer.

## **8. Complete architecture**

**Profile Service**

Authoritative customer data + version

Transactional Outbox

**Kafka**

Partition key = customerId

**CRM Consumer**

1. Check event ID for duplicates.
2. Compare incoming and stored versions.
3. Apply update only if incoming version is newer.
4. Save processed event in the same transaction.
5. Acknowledge Kafka after commit.

**CRM Database**

Latest version only

**Retry / DLQ**

Failed events

Periodic reconciliation compares CRM against the Profile Service source of truth.

## **9. Interview-ready answer**

You can explain it like this:

> I would use Kafka partitioning with customer ID as the message key to maintain ordering for events belonging to the same customer.
>
> However, I would not depend only on Kafka ordering. I would include a monotonically increasing version number in every customer event.
>
> The CRM database would maintain the latest processed version. When an event arrives, I would perform an atomic conditional update where the incoming version must be greater than the stored version.
>
> I would also implement idempotency using an event ID and a processed-events table. The CRM update and event record would be committed in the same local transaction, and Kafka would be acknowledged only after the database transaction succeeds.
>
> Transient failures would be retried with exponential backoff. Repeated failures would go to a DLQ for investigation and replay.
>
> Finally, I would implement periodic reconciliation against the Profile Service, which is the source of truth.
>
> This ensures that duplicate or out-of-order events cannot overwrite newer customer data, even with multiple consumers and retries.

**Remember these five concepts:**

| Problem                | Solution            |
| ---------------------- | ------------------- |
| Events out of order    | Version number      |
| Duplicate events       | Idempotency / Inbox |
| Parallel processing    | Kafka partitioning  |
| Temporary failures     | Retry + DLQ         |
| Missed synchronization | Reconciliation      |

## **10. Next senior-level challenge**

**Scenario: Two different events update different fields of the same customer.**

The Profile Service publishes:

```json
{
  "customerId": 101,
  "version": 5,
  "nickname": "Savings"
}
```

Then it publishes:

```json
{
  "customerId": 101,
  "version": 6,
  "email": "primary@example.com"
}
```

The CRM receives version 6 first and updates the email. Then version 5 arrives.

If CRM rejects every event with a version lower than its current version, it will ignore the nickname update—even though it changes a different field.

**Question:** How would you design versioning and conflict resolution so that CRM does not lose valid updates to different fields, while still preventing stale updates to the same field?

This is a deeper test of aggregate versioning versus field-level versioning, event payload design, partial updates and data consistency.
