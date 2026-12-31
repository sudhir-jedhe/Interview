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

## **6. What if the interviewer insists on **`createAsyncThunk`**?**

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

**Use **`createAsyncThunk`** for custom async workflows. Use RTK Query for shared server data and API caching.**

## **9. Follow-up interview challenge**

**Scenario:** Your banking application uses RTK Query. A customer updates their profile successfully.

However:

- Customer Profile displays the updated information.
- Account Summary still displays old customer information.
- Transaction Dashboard also displays stale data.
- All three components use different API endpoints.

**How would you use RTK Query's **`providesTags`** and **`invalidatesTags`** to automatically synchronize the data across all three components?**

