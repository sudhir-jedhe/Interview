# **TanStack Query (React Query) – Senior-Level Deep Dive**

Your infographic explains the fundamentals correctly. For senior React developers, the important part is understanding **how TanStack Query manages server state internally, handles race conditions, synchronizes cached data, and coordinates mutations.**

Let's go from fundamentals to real-world implementation.

## **1. What problem does TanStack Query solve?**

Consider a financial dashboard with multiple components:

```plaintext
Dashboard
├── UserProfile
├── AccountBalance
├── TransactionList
├── TransactionSummary
└── RecentActivity
```

All these components need data from APIs.

### **Without TanStack Query**

Each component manages its own fetching logic.

```typescript
const [data, setData] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

useEffect(() => {
  setLoading(true);

  fetch("/api/transactions")
    .then((res) => res.json())
    .then(setData)
    .catch(setError)
    .finally(() => setLoading(false));
}, []);
```

Problems:

- Duplicate API requests.
- Manual caching.
- Manual loading and error handling.
- Race conditions.
- Difficult background synchronization.
- Complex pagination.
- Manual optimistic updates.

### **With TanStack Query**

```typescript
const { data, isPending, isFetching, error } = useQuery({
  queryKey: ["transactions"],
  queryFn: fetchTransactions,
});
```

TanStack Query manages the server-state lifecycle.

## **2. Internal architecture**

Understand these five important concepts.

**React Component**

useQuery()

**QueryObserver**

Observes query state for this component

**Query Cache**

Finds query using its query hash

**Query**

Stores data, error, timestamps and fetch state

**Query Function**

Fetches data from API

### **Important internal objects**

| Object           | Responsibility                              |
| ---------------- | ------------------------------------------- |
| QueryClient      | Central query and mutation management       |
| QueryCache       | Stores query instances                      |
| Query            | Holds query state and fetch lifecycle       |
| QueryObserver    | Connects component subscriptions to queries |
| MutationCache    | Tracks mutation lifecycle                   |
| MutationObserver | Connects components to mutation state       |

A key senior-level distinction: multiple components using the same query key generally subscribe to the same cached Query through their own observers.

## **3. Query Key – How caching works**

Query keys uniquely identify server data.

```typescript
useQuery({
  queryKey: ["users"],
  queryFn: fetchUsers,
});
```

Now consider:

```typescript
useQuery({
  queryKey: ["users", 10],
  queryFn: () => fetchUser(10),
});
```

```typescript
useQuery({
  queryKey: ["users", 20],
  queryFn: () => fetchUser(20),
});
```

These are three different cache entries.

### **Real-world query key design**

For a financial application:

```typescript
const transactionKeys = {
  all: ["transactions"] as const,

  lists: () => [...transactionKeys.all, "list"] as const,

  list: (filters: { status?: string; page: number; search?: string }) =>
    [...transactionKeys.lists(), filters] as const,

  details: () => [...transactionKeys.all, "detail"] as const,

  detail: (id: string) => [...transactionKeys.details(), id] as const,
};
```

Usage:

```typescript
useQuery({
  queryKey: transactionKeys.list({
    status: "success",
    page: 1,
  }),

  queryFn: () =>
    fetchTransactions({
      status: "success",
      page: 1,
    }),
});
```

**Important:** Query keys must include every variable that changes the returned data.

Otherwise, you risk displaying incorrect cached data.

For example:

```typescript
// Incorrect if the response depends on userId
queryKey: ["transactions"];
```

Better:

```typescript
queryKey: ["transactions", userId];
```

Also, do not put sensitive authentication tokens in query keys. Use a safe identity or scope identifier where needed, and clear or isolate private cache data when authentication changes.

## **4. Query Function and API error handling**

A common mistake is assuming `fetch()` automatically throws for HTTP errors.

It doesn't.

### **Incorrect**

```typescript
const fetchUsers = async () => {
  const response = await fetch("/api/users");

  return response.json();
};
```

A 500 response can still result in a resolved promise.

### **Correct**

```typescript
const fetchUsers = async () => {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
};
```

TanStack Query considers a query failed when its query function throws or returns a rejected promise.

### **Production-oriented query**

```typescript
import { useQuery } from "@tanstack/react-query";

type User = {
  id: string;
  name: string;
};

async function fetchUsers({
  signal,
}: {
  signal: AbortSignal;
}): Promise<User[]> {
  const response = await fetch("/api/users", {
    signal,
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
}

export function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: ({ signal }) => fetchUsers({ signal }),
    staleTime: 60_000,
    retry: 2,
  });
}
```

Passing the signal enables cancellation when the query is cancelled, including relevant cases such as an unused query being abandoned.

## **5. Stale Time vs Garbage Collection Time**

This is one of the most frequently asked interview questions.

### **staleTime**

Determines how long cached data is considered fresh.

```typescript
useQuery({
  queryKey: ["users"],
  queryFn: fetchUsers,
  staleTime: 5 * 60 * 1000,
});
```

For five minutes, the cached data is considered fresh.

### **gcTime**

Determines how long an inactive query remains in memory before garbage collection.

```typescript
useQuery({
  queryKey: ["users"],
  queryFn: fetchUsers,
  staleTime: 5 * 60 * 1000,
  gcTime: 10 * 60 * 1000,
});
```

**Example lifecycle**

**Query becomes inactive**

0 min

Data remains fresh

**5 min**

Data is stale but cached

**10 min**

Garbage collection

10 min

Remember:

- `staleTime` controls freshness.
- `gcTime` controls inactive cache retention.
- Stale does not mean deleted.
- Fresh does not mean permanently cached.

## **6. Loading states – isLoading vs isFetching**

For TanStack Query v5:

| Property       | Meaning                            |
| -------------- | ---------------------------------- |
| `isPending`    | Query status is pending            |
| `isLoading`    | First fetch is actively running    |
| `isFetching`   | Any fetch is currently running     |
| `isRefetching` | Fetching again after initial fetch |
| `isSuccess`    | Query succeeded                    |
| `isError`      | Query failed                       |
| `isStale`      | Data is considered stale           |

### **Example**

```typescript
const {
  data,
  isPending,
  isFetching,
  isError,
} = useQuery({
  queryKey: ["users"],
  queryFn: fetchUsers,
});

if (isPending) {
  return <p>Loading users...</p>;
}

if (isError) {
  return <p>Unable to load users.</p>;
}

return (
  <div>
    {isFetching && <small>Refreshing...</small>}

    {data.map(user => (
      <p key={user.id}>{user.name}</p>
    ))}
  </div>
);
```

Why is this useful?

When cached data exists but a background refetch is happening, you can keep the existing data visible instead of replacing the entire UI with a loading screen.

## **7. Request deduplication**

Consider three components:

```typescript
function Header() {
  const query = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  return <div>{query.data?.length}</div>;
}
```

```typescript
function Sidebar() {
  const query = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  return <div>{query.data?.length}</div>;
}
```

```typescript
function UserList() {
  const query = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  return <div>{query.data?.length}</div>;
}
```

All three use the same query key.

When they observe the same in-flight query, TanStack Query can share the request instead of issuing three identical requests.

**Header**

**Sidebar**

**UserList**

**Shared Query Cache**

queryKey: ["users"]

**One shared in-flight request**

Important: Request deduplication is not the same as caching. Deduplication shares an in-flight request; caching reuses previously fetched data.

## **8. Mutations and optimistic updates**

Suppose a user updates a transaction status.

Without optimistic updates:

```plaintext
User clicks Update
       |
       v
API request
       |
       v
Wait for server
       |
       v
Update UI
```

With optimistic updates:

```plaintext
User clicks Update
       |
       v
Update UI immediately
       |
       v
Send API request
       |
       +---- Success → Keep update
       |
       +---- Failure → Roll back
```

### **Implementation**

```typescript
import { useMutation, useQueryClient } from "@tanstack/react-query";

type Transaction = {
  id: string;
  status: string;
};

export function useUpdateTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await fetch(`/api/transactions/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error("Update failed");
      }

      return response.json();
    },

    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({
        queryKey: ["transactions"],
      });

      const previous = queryClient.getQueryData<Transaction[]>([
        "transactions",
      ]);

      queryClient.setQueryData<Transaction[]>(["transactions"], (old) =>
        old?.map((transaction) =>
          transaction.id === id ? { ...transaction, status } : transaction,
        ),
      );

      return { previous };
    },

    onError: (_error, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["transactions"], context.previous);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["transactions"],
      });
    },
  });
}
```

This example assumes a simple, single-list cache. For paginated lists, concurrent mutations, and real-time updates, use more careful cache reconciliation.

**Senior-level edge case:** What if two mutations happen simultaneously and the first mutation fails after the second succeeds?

Blindly restoring an old snapshot can overwrite the second mutation's successful update.

Solutions include:

- Per-entity mutation tracking.
- Version-based reconciliation.
- Targeted rollback.
- Server-authoritative reconciliation.
- Serializing conflicting operations where necessary.

## **9. Pagination and Infinite Queries**

### **Standard pagination**

```typescript
const query = useQuery({
  queryKey: ["transactions", page],
  queryFn: () => fetchTransactions(page),
});
```

When the page changes, the query key changes, so a different cache entry is used.

You can use `placeholderData: keepPreviousData` to preserve the previous page while loading the next one.

### **Infinite queries**

```typescript
import { useInfiniteQuery } from "@tanstack/react-query";

const query = useInfiniteQuery({
  queryKey: ["transactions"],

  queryFn: ({ pageParam }) => fetchTransactions(pageParam),

  initialPageParam: null as string | null,

  getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
});
```

For a large transaction history, cursor-based infinite queries are a useful approach.

## **10. React Query with Next.js App Router**

This is especially important when using Next.js Server Components.

Use Server Components for server-side rendering and data access, and TanStack Query for interactive client-side server state.

### **Provider**

```typescript
// app/providers.tsx

"use client";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

import { useState } from "react";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(
    () => new QueryClient()
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
```

### **Server Component**

```typescript
// app/dashboard/page.tsx

import TransactionList from "./TransactionList";

export default function DashboardPage() {
  return (
    <div>
      <h1>Dashboard</h1>
      <TransactionList />
    </div>
  );
}
```

### **Client Component**

```typescript
// app/dashboard/TransactionList.tsx

"use client";

import { useQuery } from "@tanstack/react-query";

async function fetchTransactions() {
  const response = await fetch("/api/transactions");

  if (!response.ok) {
    throw new Error("Unable to fetch transactions");
  }

  return response.json();
}

export default function TransactionList() {
  const { data, isPending, isError } = useQuery({
    queryKey: ["transactions"],
    queryFn: fetchTransactions,
    staleTime: 60_000,
  });

  if (isPending) return <p>Loading...</p>;

  if (isError) return <p>Something went wrong</p>;

  return (
    <ul>
      {data.map((item: any) => (
        <li key={item.id}>{item.description}</li>
      ))}
    </ul>
  );
}
```

For production Next.js applications, also consider server-side prefetching and hydration with `dehydrate`, `HydrationBoundary`, and a request-scoped QueryClient.

# **11. Senior-level interview scenarios**

These are the questions that distinguish basic React Query knowledge from production-level understanding.

| Scenario                                  | What the interviewer expects                |
| ----------------------------------------- | ------------------------------------------- |
| Search API returns responses out of order | AbortSignal, query keys, cancellation       |
| Two components request the same data      | Shared query and in-flight deduplication    |
| User switches accounts                    | Cache isolation and removal of private data |
| Mutation fails                            | Rollback and error handling                 |
| Two mutations overlap                     | Avoid stale snapshot rollback               |
| User returns to a previous page           | Cache reuse and stale-time policy           |
| WebSocket sends 100 events/sec            | Batching and targeted cache updates         |
| API returns 429                           | Retry policy and Retry-After                |
| Query fails repeatedly                    | Bounded retry and error UI                  |
| Dashboard has 50,000 records              | Pagination and virtualization               |

## **12. Quick interview knowledge check**

**Test your understanding**

0/5 answered

**1. What happens when two components use the same query key while a request is already running?**

Two independent requests always run

They can share the same in-flight query

The second component waits for a browser reload

**2. What does staleTime control?**

How long inactive queries remain in memory

How long data is considered fresh

How long an API request can run

**3. What happens when a query becomes stale?**

It is immediately deleted

It automatically refetches every second

It becomes eligible for refetch under configured triggers

**4. What should you do when an optimistic mutation fails?**

Restore or reconcile the previous state

Clear the entire browser cache

Reload the application

**5. Where should local modal state live?**

Always in Query Cache

useState or another UI-state solution

In every query key

Submit answersReset

## **Final architecture recommendation**

For a senior React / Next.js application, separate responsibilities:

| Technology        | Responsibility                                       |
| ----------------- | ---------------------------------------------------- |
| Server Components | Initial rendering and server-side data access        |
| TanStack Query    | Client-side server-state caching and synchronization |
| Redux Toolkit     | Complex shared client/UI state                       |
| React Hook Form   | Form state and validation                            |
| URL Search Params | Shareable filters, sorting and pagination            |
| WebSocket         | Real-time server events                              |

**The most important distinction to remember:**

- Redux manages client application state.
- TanStack Query manages asynchronous server state.
- React manages component state.
- Next.js manages routing and server rendering.

Avoid storing the same API data independently in Redux and TanStack Query without a deliberate synchronization strategy.

For further study, the official reference is [TanStack Query documentation](https://tanstack.com/query/latest/docs/framework/react/overview?utm_source=chatgpt.com).

![alt text](../../Assets/images/how%20React%20Query%20works.md.jpeg)
