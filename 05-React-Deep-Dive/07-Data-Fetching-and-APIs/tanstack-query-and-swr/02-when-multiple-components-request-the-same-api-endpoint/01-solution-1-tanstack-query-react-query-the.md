# Solution 1: TanStack Query (React Query) — The Industry Standard

### Solution 1: TanStack Query (React Query) — The Industry Standard

Using **TanStack Query** (or **RTK Query**) is the most modern, production-grade way to handle server state in React.

It solves all three problems out-of-the-box:

1. **Request Deduplication:** If 5 components call `useQuery(['users'])` at the exact same millisecond on mount, React Query intercepts them and fires **only 1 network request**, broadcasting the result to all 5 listeners.
2. **Smart Caching:** Stores the API response in an in-memory cache mapped by a unique `queryKey`.
3. **Background Updates (Stale-While-Revalidate):** Instantly serves cached data while silently refetching fresh data in the background if the data is considered "stale" (`staleTime`).

#### Code Example

```js
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchUsers = async () => {
  const { data } = await axios.get("/api/users");
  return data;
};

// Component A
function ComponentA() {
  const { data } = useQuery({
    queryKey: ["users"], // Shared cache key
    queryFn: fetchUsers,
    staleTime: 5 * 60 * 1000, // Data stays fresh for 5 minutes (no extra network calls)
  });

  return <div>Users Count: {data?.length}</div>;
}

// Component B (Rendered on the same or another page)
function ComponentB() {
  // Shares the EXACT SAME queryKey! Zero extra API calls fired.
  const { data } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  return (
    <ul>
      {data?.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

---
