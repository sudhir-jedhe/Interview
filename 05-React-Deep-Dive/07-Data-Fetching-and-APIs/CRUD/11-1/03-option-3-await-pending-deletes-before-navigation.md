# Option 3: Await Pending Deletes Before Navigation (useBlocker in Data Routers)

### Option 3: Await Pending Deletes Before Navigation (`useBlocker` in Data Routers)

If you're using `createBrowserRouter` and want to guarantee the HTTP `DELETE` finishes (or let the user confirm) **before** the new route fetches fresh data, use `useBlocker` instead of fire-and-forget `fetch(..., { keepalive: true })`:

```js
import { useEffect } from "react";
import { useBlocker } from "react-router-dom";

// Inside UrlSyncedCrudApp (requires createBrowserRouter)
const hasPendingDeletes = undoToasts.length > 0;

const blocker = useBlocker(
  ({ currentLocation, nextLocation }) =>
    hasPendingDeletes && currentLocation.pathname !== nextLocation.pathname,
);

useEffect(() => {
  if (blocker.state === "blocked") {
    // Flush pending deletes, then allow navigation to proceed
    flushAll();
    blocker.proceed();
  }
}, [blocker, flushAll]);
```

This keeps the next route from rendering stale server state if the user navigates straight to a dashboard or count summary right after deleting an item.
