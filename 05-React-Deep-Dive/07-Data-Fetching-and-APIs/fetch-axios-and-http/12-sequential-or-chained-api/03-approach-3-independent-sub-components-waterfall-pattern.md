# Approach 3: Independent Sub-components (Waterfall Pattern)

## Approach 3: Independent Sub-components (Waterfall Pattern)

If each step in the chain renders its own sub-view, you can split the queries across individual child components. Each child component only mounts (or fetches) when its parent passes down the required ID.

```js
function ParentUser({ userId }: { userId: string }) {
  const { data: user } = useFetchUser(userId);

  if (!user) return <Spinner />;

  // User loaded -> Mount Org Component
  return <ChildOrg organizationId={user.organizationId} />;
}

function ChildOrg({ organizationId }: { organizationId: string }) {
  const { data: org } = useFetchOrg(organizationId);

  if (!org) return <Spinner />;

  // Org loaded -> Mount Analytics Component
  return <ChildAnalytics projectId={org.defaultProjectId} />;
}
```

---

## Anti-Patterns to Avoid 🚫

1. **Cascading `useEffect` Hooks:** Avoid triggering API 1 in `useEffect #1`, setting `user` state, then listening to `user` in `useEffect #2` to trigger API 2. This causes **multiple unnecessary re-renders** and renders intermediate flash/empty states.
2. **Missing Abort Cleanups:** Always attach `AbortController` signal to native `fetch()` calls inside `useEffect`. If a user navigates away mid-chain, unhandled promises can attempt to update state on unmounted components or trigger race conditions.
3. **Sequential Processing of Independent Requests:** If API 2 and API 3 _don't_ depend on each other (only on API 1), execute them concurrently using `Promise.all()` rather than sequential `await`s:

```javascript
// Fetch User first
const user = await fetchUser(userId);

// Fetch Org AND Settings concurrently since they don't depend on each other!
const [org, settings] = await Promise.all([
  fetchOrg(user.orgId),
  fetchUserSettings(user.id),
]);
```
