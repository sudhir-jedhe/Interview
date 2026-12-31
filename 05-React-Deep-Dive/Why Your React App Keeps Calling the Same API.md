# **Why Your React App Keeps Calling the Same API**

The infographic explains an important frontend architecture problem: **multiple components independently fetching the same server data**.

Imagine four components need the current user:

```plaintext
Dashboard       ── GET /api/users/me
Profile         ── GET /api/users/me
Notifications   ── GET /api/users/me
Activity Feed   ── GET /api/users/me
```

Without shared caching, each component may trigger its own request.

The better approach is to give the application a **shared server-state cache**.

## **1. Why duplicate API calls happen**

Consider this implementation:

```typescript
function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("/api/users/me")
      .then(res => res.json())
      .then(setUser);
  }, []);

  return <h2>{user?.name}</h2>;
}

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("/api/users/me")
      .then(res => res.json())
      .then(setUser);
  }, []);

  return <p>{user?.email}</p>;
}
```

Both components independently fetch the same resource.

**Problems:**

- Duplicate network requests.
- Duplicate loading and error states.
- Different components can display inconsistent data.
- More complicated refetching and synchronization.
- More backend work than necessary.

One important detail: React itself doesn't automatically deduplicate separate `fetch()` calls made by different components.

## **2. Solution: TanStack Query**

Recommended approach

TanStack Query provides a shared cache for server data.

**Shared query**

`useQuery({ queryKey: ["user"] })`

Query key identifies the same resource

**TanStack Query Cache**

Shared cache entry

One cached user resource

**Dashboard**

Cache consumer

**Profile**

Cache consumer

**Notifications**

Cache consumer

**Activity Feed**

Cache consumer

When components use the same `QueryClient`, query key and compatible query configuration, TanStack Query can share cached data and deduplicate overlapping requests.

## **3. Step-by-step implementation**

**Step 1: Install TanStack Query**

```bash
npm install @tanstack/react-query
```

**Step 2: Configure QueryClient**

```typescript
// main.tsx

import { QueryClient, QueryClientProvider } from
  "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 5 * 60_000,
      retry: 1
    }
  }
});

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
);
```

What do these settings mean?

| Option      | Meaning                                       |
| ----------- | --------------------------------------------- |
| `staleTime` | Data is considered fresh for 60 seconds       |
| `gcTime`    | Inactive cached data can remain for 5 minutes |
| `retry`     | Retry a failed query once                     |

**Step 3: Create a central API service**

```typescript
// services/userService.ts

export async function getUser() {
  const response = await fetch("/api/users/me");

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  return response.json();
}
```

**Step 4: Create a reusable custom hook**

```typescript
// features/user/hooks/useUser.ts

import { useQuery } from "@tanstack/react-query";
import { getUser } from "../services/userService";

export function useUser() {
  return useQuery({
    queryKey: ["user"],
    queryFn: getUser,
    staleTime: 60_000,
  });
}
```

**Step 5: Consume the same hook in multiple components**

```typescript
function Dashboard() {
  const { data: user, isPending } = useUser();

  if (isPending) return <p>Loading...</p>;

  return <h2>Welcome {user.name}</h2>;
}

function Profile() {
  const { data: user, isPending } = useUser();

  if (isPending) return <p>Loading...</p>;

  return <p>Email: {user.email}</p>;
}

function Notifications() {
  const { data: user } = useUser();

  return <p>Notifications for {user?.name}</p>;
}
```

All three components subscribe to the same query cache entry.

**Result:** If they mount together and the query is not already cached, they can share one in-flight request rather than issuing three independent requests.

## **4. How TanStack Query prevents duplicate requests**

There are two important mechanisms.

### **A. Request deduplication**

Suppose three components mount at almost the same time:

```plaintext
Dashboard  ──┐
Profile    ──┼── useUser()
Activity   ──┘
                 |
                 v
          QueryClient checks cache
                 |
                 v
          Is request already running?
                 |
            Yes / No
                 |
                 v
          Share in-flight request
                 |
                 v
           One API response
                 |
                 v
          Update shared cache
```

If the same query is already running, matching consumers can share the in-flight promise.

### **B. Cache reuse**

Suppose Dashboard fetches user data and Profile mounts later.

```plaintext
Dashboard mounts
       |
       v
API request
       |
       v
Cache updated
       |
       v
Profile mounts
       |
       v
Reads cached data
```

If the data is still fresh according to `staleTime`, Profile doesn't need to initiate another request.

**Important:** Cached data and request deduplication are different mechanisms.

- Deduplication shares an existing in-flight request.
- Caching reuses data that has already been fetched.

## **5. Does TanStack Query always make only one API call?**

No. This is a common senior-level interview trap.

Even with TanStack Query, multiple requests can happen intentionally.

| Situation                                 | Can another request happen? |
| ----------------------------------------- | --------------------------- |
| Multiple components mount simultaneously  | Usually deduplicated        |
| Component mounts while data is fresh      | Usually no                  |
| Component mounts after data becomes stale | May refetch                 |
| User focuses browser window               | May refetch stale queries   |
| User reconnects to network                | May refetch stale queries   |
| Manual `refetch()`                        | Yes                         |
| Query invalidation                        | May refetch active queries  |
| Different query keys                      | Separate queries            |

For example:

```typescript
useQuery({
  queryKey: ["user"],
  queryFn: getUser,
  staleTime: 60_000,
  refetchOnWindowFocus: false,
});
```

This disables automatic refetching on window focus, but it does not disable every possible refetch.

## **6. Important production scenarios**

These are particularly useful for senior React interviews.

**Scenario 1: Same API, different query keys**

```typescript
useQuery({
  queryKey: ["user", userId],
  queryFn: () => getUserById(userId),
});
```

Different user IDs represent different resources:

```plaintext
["user", 101] → Request A
["user", 102] → Request B
```

They should not share the same cache entry.

**Scenario 2: Same key, different API functions**

```typescript
useQuery({
  queryKey: ["user"],
  queryFn: getUser,
});

useQuery({
  queryKey: ["user"],
  queryFn: getAdminUser,
});
```

This is dangerous architecture. The same query key should represent the same resource and compatible fetching semantics. Otherwise, components can unexpectedly share data or overwrite the cache with incompatible results.

**Scenario 3: User updates their profile**

After a successful mutation, invalidate the relevant query:

```typescript
const queryClient = useQueryClient();

const mutation = useMutation({
  mutationFn: updateUser,

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["user"],
    });
  },
});
```

The active user query can refetch and consumers receive updated data.

**Scenario 4: User logs out**

Clear user-specific cached information when the authentication context changes:

```typescript
await queryClient.cancelQueries();

queryClient.clear();
```

This is especially important on shared devices or when users switch accounts. Also ensure protected server endpoints enforce authorization independently of the frontend cache.

**Scenario 5: Multiple browser tabs**

TanStack Query's ordinary in-memory cache is not automatically shared across browser tabs.

Each tab normally has its own QueryClient and cache. If cross-tab synchronization is required, consider `BroadcastChannel` or a supported query-cache persistence/broadcast integration, with careful account isolation.

## **7. React Query vs Context vs Redux**

| Capability                | Context     | Redux                   | TanStack Query          |
| ------------------------- | ----------- | ----------------------- | ----------------------- |
| Share client state        | Yes         | Yes                     | Not its primary purpose |
| Server data caching       | Manual      | Manual or extra tooling | Built in                |
| Request deduplication     | No built-in | No built-in             | Yes                     |
| Stale data management     | Manual      | Manual                  | Built in                |
| Refetching                | Manual      | Manual                  | Built in                |
| Server mutation lifecycle | Manual      | Manual or middleware    | Built in                |

A useful architecture is:

```plaintext
React components
      |
      v
Custom hooks
      |
      v
TanStack Query
      |
      v
API service
      |
      v
Backend
```

Use Context or Redux for shared client-owned state where appropriate. Use TanStack Query for server-owned data.

## **8. Five senior-level interview questions**

**Knowledge check**

0/5 answered

**1. Two components call useUser() simultaneously. How many requests happen?**

Two requests

Usually one shared in-flight request

Always zero requests

**2. The user query was fetched 30 seconds ago with staleTime: 60 seconds. A new component mounts. What happens?**

A new request is always sent

Fresh cached data is reused

The cache is cleared

**3. Two components use the same query key but different query functions. What is the problem?**

They always get separate caches

They can conflict over one cache entry

React automatically fixes the functions

**4. Does TanStack Query automatically synchronize its cache across browser tabs?**

Yes, always

No, not by default

Only when using useState

**5. After updating a user profile, what should happen?**

Keep displaying old data forever

Invalidate or update the relevant cache entry

Clear every browser cache

Check answers

## **9. Interview-ready answer**

"If multiple React components need the same server data, I avoid making each component independently fetch it. I use a shared server-state solution such as TanStack Query. Components subscribe to the same query key through a custom hook. TanStack Query provides request deduplication, caching, stale-time management, background refetching and cache invalidation. This reduces unnecessary network traffic while keeping data consistent across consumers. I also define consistent query keys, handle authentication boundaries and invalidate or update cached data after mutations."

**Remember:** One API service doesn't automatically mean one API request. A shared cache with consistent resource identity and request lifecycle management is what prevents unnecessary duplicate fetching.
