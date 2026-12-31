# **Senior React Architect: React Query / RTK Query Cache Management in Multi-Tenant Applications**

When designing a multi-tenant React application, cache management is not just a performance concern. It is also a **data isolation and security concern**.

Imagine a banking application:

- User logs in to ABC Bank (Tenant A).
- React Query caches customers, accounts, and transactions.
- User switches to XYZ Bank (Tenant B).
- The application displays cached data from Tenant A.

This is a serious cross-tenant data leakage issue.

As a senior React architect, I would design cache management around five principles:

1. Tenant-aware cache keys.
2. Controlled cache invalidation.
3. Intelligent prefetching.
4. Memory cleanup on tenant switching and logout.
5. Backend authorization on every request.

## **1. Understand the cache architecture**

Both React Query (TanStack Query) and RTK Query provide caching, but their cache management approaches differ.

| Feature              | TanStack Query        | RTK Query                       |
| -------------------- | --------------------- | ------------------------------- |
| Cache identification | Query keys            | Endpoint + serialized arguments |
| Cache invalidation   | `invalidateQueries()` | Tags                            |
| Prefetching          | `prefetchQuery()`     | `prefetch()`                    |
| Remove cache         | `removeQueries()`     | `resetApiState()`               |
| Garbage collection   | `gcTime`              | `keepUnusedDataFor`             |
| Background refetch   | Built-in              | Built-in                        |
| Cache location       | QueryClient           | Redux store                     |

**My recommendation:** Choose one as the primary server-state caching solution. Avoid maintaining the same API data independently in both libraries.

## **2. TanStack Query: Tenant-aware query keys**

The most important design decision is query-key structure.

### **Incorrect implementation**

```javascript
useQuery({
  queryKey: ["customers"],
  queryFn: getCustomers
});
```

Problem:

Both tenants use the same cache key.

### **Recommended implementation**

```javascript
useQuery({
  queryKey: [
    "tenant",
    tenantId,
    "customers"
  ],
  queryFn: () => getCustomers(tenantId)
});
```

Now the cache is separated:

```plaintext
tenant
 ├── T001
 │    ├── customers
 │    ├── accounts
 │    └── transactions
 │
 └── T002
      ├── customers
      ├── accounts
      └── transactions
```

### **Senior-level query-key factory**

I would centralize query keys instead of defining them throughout the application.

```javascript
export const queryKeys = {
  tenant: (tenantId) => [
    "tenant",
    tenantId
  ],

  customers: (tenantId) => [
    "tenant",
    tenantId,
    "customers"
  ],

  customer: (tenantId, customerId) => [
    "tenant",
    tenantId,
    "customers",
    customerId
  ],

  transactions: (tenantId, filters) => [
    "tenant",
    tenantId,
    "transactions",
    filters
  ]
};
```

Usage:

```javascript
const { data } = useQuery({
  queryKey: queryKeys.customers(tenantId),
  queryFn: () => getCustomers(tenantId),
  enabled: Boolean(tenantId)
});
```

**Important:** Include every variable that changes the returned data in the query key, including tenant, filters, pagination, and relevant user context.

## **3. Cache invalidation strategies**

Cache invalidation means marking cached data as stale or removing it when the underlying server data changes.

For example:

A manager updates a customer's information. The customer list, customer details, and dashboard statistics may now contain outdated data.

### **TanStack Query invalidation**

```javascript
const queryClient = useQueryClient();

const updateCustomer = useMutation({
  mutationFn: updateCustomerAPI,

  onSuccess: (_, variables) => {
    queryClient.invalidateQueries({
      queryKey: queryKeys.customers(tenantId)
    });

    queryClient.invalidateQueries({
      queryKey: queryKeys.customer(
        tenantId,
        variables.id
      )
    });
  }
});
```

### **Invalidation versus removal**

| Method                | Purpose                                                                 |
| --------------------- | ----------------------------------------------------------------------- |
| `invalidateQueries()` | Marks matching queries stale; active queries generally refetch          |
| `removeQueries()`     | Removes matching cached queries                                         |
| `resetQueries()`      | Resets matching queries to initial state and may refetch active queries |
| `clear()`             | Clears all queries and mutations from the QueryClient                   |

**Architectural recommendation:**

- Update customer → Invalidate customer-related queries.
- Update transaction → Invalidate transaction and dashboard queries.
- Switch tenant → Remove previous tenant's queries.
- Logout → Clear the entire QueryClient.

Do not use invalidation alone for tenant switching. Invalidating stale data does not immediately remove it from memory.

## **4. Tenant switching: The most critical scenario**

Let's consider this workflow:

**Tenant A — ABC Bank**

Customers, Accounts, Transactions cached

**User switches tenant**

Stop old requests · Clear tenant-specific state · Update tenant context

**Tenant B — XYZ Bank**

Fetch fresh tenant-specific data

### **Recommended implementation**

I would implement tenant switching as a centralized operation, not distribute cleanup logic across components.

```javascript
async function switchTenant(nextTenantId) {
  const previousTenantId = auth.tenantId;

  if (previousTenantId === nextTenantId) return;

  // 1. Stop old tenant requests
  await queryClient.cancelQueries({
    queryKey: ["tenant", previousTenantId]
  });

  // 2. Remove old tenant cache
  queryClient.removeQueries({
    queryKey: ["tenant", previousTenantId]
  });

  // 3. Clear tenant-specific UI state
  dispatch(resetTenantState());

  // 4. Validate membership and switch tenant
  await authApi.switchTenant(nextTenantId);

  // 5. Update authenticated tenant context
  setAuth((previous) => ({
    ...previous,
    tenantId: nextTenantId
  }));

  // 6. Fetch fresh tenant data
  await queryClient.prefetchQuery({
    queryKey: queryKeys.customers(nextTenantId),
    queryFn: ({ signal }) =>
      getCustomers(nextTenantId, signal)
  });
}
```

This is illustrative pseudocode: `authApi.switchTenant` should validate membership server-side, and the tenant update should happen only after that operation succeeds.

For a production implementation, I would also:

- Block tenant-sensitive screens during switching.
- Handle failed tenant switches without leaving the application in a mixed state.
- Clear old tenant selections, filters, and form drafts.
- Cancel pending mutations where possible and prevent stale mutation callbacks from updating the new tenant's UI.
- Ensure persisted caches and other state stores are cleaned up too.

### **Important: Handle race conditions**

Consider this scenario:

1. Tenant A starts a customer API request.
2. User switches to Tenant B.
3. Tenant A's API request completes late.
4. The old response attempts to update the application.

To reduce this risk, use React Query's `AbortSignal`.

```javascript
useQuery({
  queryKey: queryKeys.customers(tenantId),

  queryFn: ({ signal }) =>
    fetch(
      `/api/tenants/${tenantId}/customers`,
      { signal }
    ).then(res => {
      if (!res.ok) {
        throw new Error("API request failed");
      }

      return res.json();
    })
});
```

Your backend must still validate the active tenant membership. Cancellation is a performance and consistency mechanism, not a security boundary.

## **5. Prefetching strategies**

Prefetching means fetching data before the user actually needs it.

For example, when a user opens the customer dashboard, we can preload customer details or commonly visited sections.

### **TanStack Query prefetching**

```javascript
const queryClient = useQueryClient();

function handleCustomerHover(customerId) {
  queryClient.prefetchQuery({
    queryKey: queryKeys.customer(
      tenantId,
      customerId
    ),

    queryFn: () =>
      getCustomer(tenantId, customerId),

    staleTime: 30 * 1000
  });
}
```

Usage:

```javascript
<button
  onMouseEnter={() =>
    handleCustomerHover(customer.id)
  }
  onClick={() =>
    navigate(`/customers/${customer.id}`)
  }
>
  View Customer
</button>
```

### **Enterprise prefetching opportunities**

| User action        | Data to prefetch         |
| ------------------ | ------------------------ |
| Open dashboard     | Dashboard statistics     |
| Hover customer     | Customer details         |
| Open customer page | Account summaries        |
| Open transactions  | Transaction history      |
| Switch tenant      | Initial tenant dashboard |
| Open reports       | Report configuration     |

### **Important prefetching rule**

Never prefetch data using an unverified tenant ID.

For tenant switching, first validate membership and establish the correct server-side tenant context. Then prefetch data.

Also avoid prefetching sensitive data for every tenant the user belongs to. Prefetch only the active tenant's relevant data.

## **6. Memory cleanup and garbage collection**

One common misunderstanding is that invalidating queries immediately removes cached data from memory.

It does not.

TanStack Query uses `gcTime` to control how long inactive queries remain cached.

Example:

```javascript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000,
      gcTime: 5 * 60 * 1000,
      retry: 1
    }
  }
});
```

Explanation:

| Setting     | Meaning                                                       |
| ----------- | ------------------------------------------------------------- |
| `staleTime` | How long data is considered fresh                             |
| `gcTime`    | How long inactive cached data stays before garbage collection |
| `retry`     | Number of retry attempts                                      |

For sensitive multi-tenant applications, I would not rely on garbage collection alone. Explicitly remove previous tenant data during switching.

### **Logout cleanup**

```javascript
async function logout() {
  await queryClient.cancelQueries();

  queryClient.clear();

  dispatch(resetApplicationState());

  await authApi.logout();

  navigate("/login");
}
```

In production, coordinate logout with your server-side session invalidation and ensure persisted caches, service workers, and other application stores do not retain sensitive data.

## **7. RTK Query implementation**

RTK Query manages caching through Redux Toolkit.

Its important features are:

- Endpoint-based cache keys.
- Tag-based invalidation.
- Cache lifetime configuration.
- API state reset.
- Built-in request deduplication.

### **Step 1: Create tenant-aware API endpoints**

```javascript
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const bankingApi = createApi({
  reducerPath: "bankingApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "/api",

    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;

      if (token) {
        headers.set(
          "authorization",
          `Bearer ${token}`
        );
      }

      return headers;
    }
  }),

  tagTypes: ["Customer", "Transaction"],

  keepUnusedDataFor: 60,

  endpoints: (builder) => ({
    getCustomers: builder.query({
      query: ({ tenantId }) =>
        `/tenants/${tenantId}/customers`,

      providesTags: (result, error, { tenantId }) => [
        { type: "Customer", id: tenantId }
      ]
    }),

    updateCustomer: builder.mutation({
      query: ({ tenantId, id, ...body }) => ({
        url: `/tenants/${tenantId}/customers/${id}`,
        method: "PUT",
        body
      }),

      invalidatesTags: (result, error, { tenantId }) => [
        { type: "Customer", id: tenantId }
      ]
    })
  })
});
```

### **Step 2: Consume the endpoint**

```javascript
const { data, isLoading } =
  useGetCustomersQuery({
    tenantId
  });
```

### **Step 3: Invalidate cache after mutation**

RTK Query automatically invalidates matching tags after the mutation succeeds.

```javascript
const [updateCustomer] = useUpdateCustomerMutation();

async function handleUpdate(customer) {
  await updateCustomer({
    tenantId,
    id: customer.id,
    name: customer.name
  }).unwrap();
}
```

### **Step 4: Reset API cache on tenant switching**

```javascript
import { bankingApi } from "./bankingApi";

async function switchTenant(nextTenantId) {
  // Cancel ongoing API requests and reset cached API state.
  dispatch(bankingApi.util.resetApiState());

  // Validate and establish the new tenant context.
  await authApi.switchTenant(nextTenantId);

  setActiveTenant(nextTenantId);
}
```

`resetApiState()` resets the entire API slice, not just one tenant. This is a useful security-first strategy when switching tenants, although it also removes unrelated cached API data.

For applications where preserving other data matters, use tenant-specific cache keys and a carefully designed selective cleanup strategy.

### **RTK Query prefetching**

```javascript
dispatch(
  bankingApi.util.prefetch(
    "getCustomers",
    { tenantId },
    { force: false }
  )
);
```

This can preload customer data before the customer dashboard is opened.

### **Important RTK Query architectural warning**

This is incorrect:

```javascript
getCustomers: builder.query({
  query: () => "/customers"
})
```

If Tenant A and Tenant B use the same endpoint and arguments, RTK Query may reuse the same cache entry, even if the tenant is supplied through an HTTP header.

**Always include tenant context in the query arguments so it participates in cache identity.**

Also, never customize `serializeQueryArgs` in a way that removes tenant identity from the cache key.

## **8. Persisted cache and browser storage**

This is another area where senior architects need to be careful.

Suppose you use Redux Persist or persisted TanStack Query:

```plaintext
Browser storage
    |
    ├── Tenant A customers
    ├── Tenant A transactions
    ├── Tenant B customers
    └── Tenant B transactions
```

Even after removing in-memory cache entries, persisted data may remain.

My recommendation for a sensitive banking application:

- Avoid persisting sensitive server responses by default.
- Persist only non-sensitive UI preferences where possible.
- If persistence is necessary, partition it by authenticated user and tenant.
- Purge persisted data on logout and tenant switching.
- Never treat encrypted browser storage as a replacement for backend authorization.

For TanStack Query persistence, also configure appropriate dehydration filters so sensitive queries are excluded.

## **9. Recommended production architecture**

Here is how I would organize the React application.

```plaintext
src/
│
├── app/
│   ├── store.js
│   ├── queryClient.js
│   └── providers.jsx
│
├── auth/
│   ├── AuthProvider.jsx
│   ├── authService.js
│   └── tenantService.js
│
├── authorization/
│   ├── PermissionProvider.jsx
│   └── permissionUtils.js
│
├── cache/
│   ├── queryKeys.js
│   ├── cacheManager.js
│   └── tenantCache.js
│
├── features/
│   ├── customers/
│   │   ├── customerApi.js
│   │   ├── customerHooks.js
│   │   └── CustomerList.jsx
│   │
│   ├── transactions/
│   │   ├── transactionApi.js
│   │   └── TransactionList.jsx
│   │
│   └── dashboard/
│       └── Dashboard.jsx
│
└── shared/
    └── components/
```

I would create one centralized `tenantCache.js` service responsible for:

- Cancelling previous tenant requests.
- Removing previous tenant queries.
- Resetting tenant-specific Redux state.
- Purging persisted tenant data.
- Updating the active tenant context.
- Loading fresh data for the new tenant.

This avoids duplicating cache cleanup logic across the application.

## **10. Testing strategy: What would I test as a senior architect?**

I would create integration tests for tenant isolation, cache consistency, and race conditions.

| Scenario                      | Expected result                                          |
| ----------------------------- | -------------------------------------------------------- |
| Login to Tenant A             | Only Tenant A data is displayed                          |
| Switch A → B                  | Tenant A cache is removed                                |
| Switch B → A                  | Fresh or correctly validated A data is loaded            |
| API request completes late    | Old tenant response cannot update current tenant UI      |
| Logout                        | Query cache and persisted sensitive state are cleared    |
| Update customer               | Relevant customer queries are invalidated                |
| Change user permissions       | Old authorization-dependent data is refreshed or removed |
| Two users use same browser    | No previous user's cached data is exposed                |
| Switch tenant during mutation | Old mutation cannot affect the new tenant's UI           |

### **Particularly important test case**

```plaintext
Given:
User is logged into Tenant A.

When:
User requests Tenant A customers.
Customer data gets cached.
User switches to Tenant B.

Then:
Tenant A cache must be removed.
Tenant B customers must be fetched.
Tenant A data must never appear in Tenant B UI.
```

I would also test rapid switching:

```plaintext
Tenant A → Tenant B → Tenant C
```

Only Tenant C should remain active, and late responses from A or B must not contaminate the current UI.

## **11. TanStack Query vs RTK Query: My architectural decision**

**TanStack Query**

My preference for server state

Best when the application needs flexible query caching, prefetching, mutations, and independent server-state management.

**RTK Query**

Best when Redux Toolkit is already the application's primary state-management architecture and API cache integration is desirable.

| Requirement                         | My choice      |
| ----------------------------------- | -------------- |
| Independent server-state management | TanStack Query |
| Existing Redux-heavy application    | RTK Query      |
| Tenant-aware caching                | Both           |
| Prefetching                         | Both           |
| Automatic tag invalidation          | RTK Query      |
| Flexible cache lifecycle            | TanStack Query |
| Global cache reset                  | Both           |

## **12. Final senior architect recommendation**

For an enterprise multi-tenant banking application, my preferred design would be:

1. Use TanStack Query for API/server-state management.
2. Implement centralized tenant-aware query-key factories.
3. Use query invalidation after successful mutations.
4. Cancel and remove previous tenant queries during switching.
5. Prevent stale asynchronous responses from updating the active tenant UI.
6. Prefetch only data belonging to the validated active tenant.
7. Clear all sensitive cached and persisted data on logout.
8. Keep tenant authorization on the Node.js backend.
9. Add integration tests for cross-tenant data leakage.
10. Use appropriate cache lifetimes based on data sensitivity and business requirements.

**The most important takeaway:**

Cache keys prevent accidental cache collisions. Cache cleanup reduces exposure of previous tenant data. Backend authorization and database isolation prevent unauthorized access. All three are necessary.

## **Senior-level follow-up interview challenge**

Consider this real-world scenario:

A user opens Tenant A, loads 10,000 customer records, starts an API request to fetch transaction history, and immediately switches to Tenant B.

Meanwhile:

- The Tenant A request is still running.
- Tenant B data starts loading.
- The browser has persisted Tenant A's cache.
- A mutation initiated in Tenant A completes after the switch.

**How would you design a race-condition-safe tenant switching mechanism that guarantees Tenant A data never appears in Tenant B's UI?**

This is a strong senior React architect interview question because it tests cache design, concurrency, state management, security, and application lifecycle together.

As a senior React architect, compare BFF HttpOnly cookie sessions vs. SPA bearer tokens with refresh rotation and CSRF defenses.

