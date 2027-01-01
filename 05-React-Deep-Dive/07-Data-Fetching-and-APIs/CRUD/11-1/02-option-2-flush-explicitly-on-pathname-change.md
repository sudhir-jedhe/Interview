# Option 2: Flush Explicitly on pathname Change (When the Toast Provider Stays Mounted)

### Option 2: Flush Explicitly on `pathname` Change (When the Toast Provider Stays Mounted)

If you lift `useUndoDelete` into a persistent layout or context provider (so toasts remain visible even while switching routes), the component won't unmount on navigation—so unmount cleanup won't run.

Instead, watch `useLocation().pathname` inside the component or provider if you _want_ route changes to commit pending deletes:

```js
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// Inside the component that uses useUndoDelete
const { pathname } = useLocation();
const prevPathnameRef = useRef(pathname);

useEffect(() => {
  if (prevPathnameRef.current !== pathname) {
    prevPathnameRef.current = pathname;
    flushAll();
  }
}, [pathname, flushAll]);
```

- Because `flushAll` is called _only_ when `pathname` changes, query-param updates like `?page=2` or `?q=react` inside `UrlSyncedCrudApp` won't accidentally flush pending deletions—the user can still click **Undo** while paginating or searching on the same route.

---
