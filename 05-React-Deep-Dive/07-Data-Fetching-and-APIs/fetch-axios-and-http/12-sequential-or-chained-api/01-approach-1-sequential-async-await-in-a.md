# Approach 1: Sequential Async/Await in a Single Effect (Native React)

## Approach 1: Sequential Async/Await in a Single Effect (Native React)

If you are using plain React state (`useState` + `useEffect`) without third-party query libraries, **do not write nested `.then()` callbacks or separate dependent `useEffect` blocks.**

Instead, write a single `async` function inside `useEffect` and await each API call sequentially.

```js
import { useState, useEffect } from "react";

export function DependentFetchComponent({ userId }: { userId: string }) {
  const [data, setData] = useState<{
    user: any;
    org: any;
    analytics: any;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Controller to handle unmount cleanups / race conditions
    const controller = new AbortController();

    async function fetchChainedData() {
      try {
        setLoading(true);
        setError(null);

        // Step 1: Fetch User
        const userRes = await fetch(`/api/users/${userId}`, {
          signal: controller.signal,
        });
        if (!userRes.ok) throw new Error("Failed to fetch user");
        const user = await userRes.json();

        // Step 2: Fetch Organization (depends on user.organizationId)
        const orgRes = await fetch(`/api/orgs/${user.organizationId}`, {
          signal: controller.signal,
        });
        if (!orgRes.ok) throw new Error("Failed to fetch organization");
        const org = await orgRes.json();

        // Step 3: Fetch Analytics (depends on org.defaultProjectId)
        const analyticsRes = await fetch(
          `/api/projects/${org.defaultProjectId}/analytics`,
          {
            signal: controller.signal,
          },
        );
        if (!analyticsRes.ok) throw new Error("Failed to fetch analytics");
        const analytics = await analyticsRes.json();

        // Batch update state once all dependencies resolve
        setData({ user, org, analytics });
      } catch (err: any) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchChainedData();

    return () => controller.abort(); // Cleanup on unmount or userId change
  }, [userId]);

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!data) return null;

  return (
    <div>
      <h1>Welcome, {data.user.name}</h1>
      <p>Organization: {data.org.name}</p>
      <p>Active Projects: {data.analytics.activeCount}</p>
    </div>
  );
}
```

### Why this pattern works well

- **Single Loading / Error State:** Avoids intermediate layout shifts or partial rendering states.
- **Race Condition Safe:** Uses `AbortController` to cancel all pending requests in the chain if `userId` changes mid-flight.

---
