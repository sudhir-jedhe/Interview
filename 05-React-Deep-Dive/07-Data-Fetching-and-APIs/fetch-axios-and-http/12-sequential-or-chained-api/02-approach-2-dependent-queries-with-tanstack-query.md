# Approach 2: Dependent Queries with TanStack Query (React Query)

## Approach 2: Dependent Queries with TanStack Query (React Query)

If you use a data-fetching library like **TanStack Query** (recommended for modern React applications), you can model dependencies declaratively using the `enabled` option.

This approach automatically handles caching, retries, deduplication, and loading states without writing manual `useEffect` logic.

```js
import { useQuery } from "@tanstack/react-query";

export function DependentQueryComponent({ userId }: { userId: string }) {
  // 1. Fetch User
  const userQuery = useQuery({
    queryKey: ["user", userId],
    queryFn: () => fetch(`/api/users/${userId}`).then((res) => res.json()),
  });

  const organizationId = userQuery.data?.organizationId;

  // 2. Fetch Org (enabled ONLY when organizationId is available)
  const orgQuery = useQuery({
    queryKey: ["org", organizationId],
    queryFn: () =>
      fetch(`/api/orgs/${organizationId}`).then((res) => res.json()),
    enabled: !!organizationId, // 👈 Dependent condition
  });

  const defaultProjectId = orgQuery.data?.defaultProjectId;

  // 3. Fetch Analytics (enabled ONLY when defaultProjectId is available)
  const analyticsQuery = useQuery({
    queryKey: ["analytics", defaultProjectId],
    queryFn: () =>
      fetch(`/api/projects/${defaultProjectId}/analytics`).then((res) =>
        res.json(),
      ),
    enabled: !!defaultProjectId, // 👈 Dependent condition
  });

  // Derived loading & error states
  const isLoading =
    userQuery.isLoading || orgQuery.isLoading || analyticsQuery.isLoading;
  const error = userQuery.error || orgQuery.error || analyticsQuery.error;

  if (isLoading) return <div>Loading dependent data...</div>;
  if (error) return <div>Error loading data</div>;

  return (
    <div>
      <h1>{userQuery.data?.name}</h1>
      <p>Org: {orgQuery.data?.name}</p>
      <p>Analytics: {analyticsQuery.data?.activeCount}</p>
    </div>
  );
}
```

---
