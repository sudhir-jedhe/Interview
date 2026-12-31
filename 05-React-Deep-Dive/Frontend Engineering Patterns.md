# **Frontend Engineering Patterns — Senior React Developer Guide**

These 11 patterns are important in production React applications because they solve problems involving performance, reliability, user experience, concurrency and maintainability.

I'll explain each pattern with:

- How it works internally.
- Production-ready React + TypeScript implementation.
- Common mistakes in the cheatsheet.
- Edge cases and senior-level interview considerations.

# **Part 1 — Data Loading and User Experience**

## **1. Infinite Scroll**

**Problem:** A page contains thousands of records. Loading everything initially creates unnecessary network and rendering work.

**Solution:** Fetch data incrementally as the user approaches the bottom of the list.

[RSK World - Infinite Scroll Demo | Lazy Loading, Themes, Search & Analytics | RSK World - Free Programming Resources & Source Code](https://images.openai.com/static-rsc-4/nY5NCxnaOP9tLmxwXmpNMqTbK3RFJmyTvuGpw1ZKtTIRHvIicixH4IFdkCPBJ0QPMWh17H8qTMuw0sxZ7BLVfycNgHXgkREns96sQHrFMpAByCwj4qfevO1n-BdUizLeDAsiKO9EzyytyLNduAyoiL9M4M7w0DxgW-9h5a7eBfY?purpose=inline)

[rskworld.in](https://rskworld.in/project/ui-ux-projects/infinite-scroll/?utm_source=chatgpt.com)

### **Production implementation**

Use `IntersectionObserver` instead of continuously listening to scroll events.

```typescript
import { useEffect, useRef } from "react";

function useInfiniteScroll(
  loadMore: () => void,
  hasMore: boolean,
  isLoading: boolean,
) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;

    if (!node || !hasMore || isLoading) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [loadMore, hasMore, isLoading]);

  return ref;
}
```

A paginated component:

```typescript
function ProductList() {
  const [items, setItems] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);

    try {
      const response = await fetch(`/api/products?page=${page}`);

      if (!response.ok) {
        throw new Error("Failed to load products");
      }

      const result = await response.json();

      setItems(prev => [...prev, ...result.items]);
      setPage(prev => prev + 1);
      setHasMore(result.hasMore);
    } finally {
      setLoading(false);
    }
  }, [page, loading, hasMore]);

  const sentinelRef = useInfiniteScroll(
    loadMore,
    hasMore,
    loading
  );

  return (
    <>
      {items.map(item => (
        <ProductCard key={item.id} item={item} />
      ))}

      <div ref={sentinelRef} />

      {loading && <p>Loading more...</p>}
    </>
  );
}
```

### **Important production improvements**

The example illustrates the pattern, but has a subtle concurrency issue: React state updates are asynchronous. Two observer callbacks can enter `loadMore` before `loading` changes.

Use a synchronous request lock:

```typescript
const requestLock = useRef(false);

const loadMore = async () => {
  if (requestLock.current || !hasMore) return;

  requestLock.current = true;
  setLoading(true);

  try {
    // Fetch and append next page
  } finally {
    requestLock.current = false;
    setLoading(false);
  }
};
```

Also consider:

- Cursor-based pagination for frequently changing datasets.
- AbortController when the component unmounts or filters change.
- Deduplication by record ID.
- Virtualization for very large lists.
- Retry and explicit Load More controls.
- Accessible alternatives to automatic loading.

**Senior interview question:** What if the user changes the search filter while page 3 is loading?

Answer: Abort the previous request, reset pagination, clear or replace the old results, and ensure that only responses belonging to the latest filter can update the UI.

## **2. Optimistic UI**

**Problem:** Users should not have to wait for a server response before seeing simple actions reflected in the interface.

**Example:** Clicking Like immediately updates the count.

[Social media app, press the button like images](https://images.openai.com/static-rsc-4/EvcVpj2YFtndEIYxUeqXrQQxFDwyN9CSlSqTNMHho_AnAmnIlB4aT8V3pCYI9NNX49aMwazKZiEbk7MQGrq0rX4petGy1wB_pkUNfa0ZKq1d10E77tXEvP4rL1m0xKWvsZ-9HQflgbBNyogCTey1Qfq-Budz8M167eW1dCTj0JRnY5X_STiONhS7hxAU2qCM?purpose=inline)

### **Basic implementation**

```typescript
async function likePost(id: string) {
  const previous = likes[id] ?? 0;

  setLikes((prev) => ({
    ...prev,
    [id]: previous + 1,
  }));

  try {
    await api.post(`/posts/${id}/like`);
  } catch {
    setLikes((prev) => ({
      ...prev,
      [id]: previous,
    }));

    toast.error("Unable to like post");
  }
}
```

### **Problem with the basic approach**

Consider two rapid clicks:

```plaintext
Initial likes = 10

Click 1 → 11
Click 2 → 12

Request 1 fails
Request 2 succeeds
```

Naively restoring an old snapshot can overwrite a successful update.

### **Better production approach**

Model the desired state rather than blindly incrementing a counter.

```typescript
const [liked, setLiked] = useState(false);

async function toggleLike() {
  const previous = liked;
  const next = !previous;

  setLiked(next);

  try {
    await api.put(`/posts/123/like`, {
      liked: next,
    });
  } catch {
    setLiked(previous);
    toast.error("Update failed");
  }
}
```

The backend should support an idempotent desired-state operation rather than treating every retry as a new increment.

For complex concurrent mutations, use a mutation library such as TanStack Query and reconcile against authoritative server data.

**Senior takeaway:** Optimistic updates require a concurrency strategy, rollback strategy and server reconciliation strategy.

## **3. Skeleton Loading**

**Problem:** A blank screen gives users no indication of what is loading.

**Solution:** Render placeholders that resemble the final content.

[Loading…當使用者只能等待，如何優化等待的體驗. 因為工程師分享感覺很精華，不記下來實在可惜，稍作整理分享出來給大家參考。系統跑太… | by Shih-Min Chen | Jubo-ux | Medium](https://images.openai.com/static-rsc-4/y_hVGqaZZufPeu1Y_-tOy_teqTUh0Gd1yQ-Y9yzG2Y03aagL62vziUCzIiKd-waqPSUQZ4AI9Ebi_VO_lmenLNy0K6wtE88fhqOu6KbYIT2yDA2htzS9dqIlg9yc1jJRYAW09_WHZ0punwYYWcWL4g5a1yLOjaW7FIRZgCJwFUY?purpose=inline)

[medium.com](https://medium.com/juboux/loading-%E7%95%B6%E4%BD%BF%E7%94%A8%E8%80%85%E5%8F%AA%E8%83%BD%E7%AD%89%E5%BE%85-%E5%A6%82%E4%BD%95%E5%84%AA%E5%8C%96%E7%AD%89%E5%BE%85%E7%9A%84%E9%AB%94%E9%A9%97-2113dbc3d576?utm_source=chatgpt.com)

### **React implementation**

```typescript
function DashboardSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading dashboard">
      <div className="skeleton title" />

      {[1, 2, 3].map(item => (
        <div className="skeleton card" key={item} />
      ))}
    </div>
  );
}
```

```typescript
function Dashboard() {
  const { data, isPending } = useDashboard();

  if (isPending) {
    return <DashboardSkeleton />;
  }

  return <DashboardContent data={data} />;
}
```

### **Production considerations**

- Match placeholder dimensions to actual content.
- Reserve image dimensions to avoid layout shift.
- Avoid excessive shimmer animations.
- Respect `prefers-reduced-motion`.
- Distinguish initial loading from background refetching.
- Provide a proper error and empty state.

### **Loading states are not all the same**

| State              | UI                                 |
| ------------------ | ---------------------------------- |
| Initial loading    | Skeleton                           |
| Background refresh | Existing data + subtle indicator   |
| No results         | Empty state                        |
| API failure        | Error + retry                      |
| Partial failure    | Failed widget + successful widgets |

**Senior interview question:** Why should you not replace existing data with skeletons on every refetch?

Because it creates unnecessary visual disruption and can increase perceived latency.

## **4. Offline First**

**Problem:** The application must remain useful when connectivity is interrupted.

**Solution:** Cache appropriate resources locally and synchronize permitted changes when connectivity returns.

[How to Build an Offline-First Web App That Automatically Syncs When Online | by Rajat Singh | Medium](https://images.openai.com/static-rsc-4/UoXc2145AGSonN_0QuR3LxfSfBrXXNHqx3mXsPq0YOetH8F6G7eAfQe8VPaBatQKJrtAJGsKjh0gNk__g4APuR67LWhEYEwPja5ZzBk4tWtz00QJkIT3E5RpgnwiTAGLc_fvosfAMuE8NgyPEO4pxUvZF-ctb0-VEWqT9YRgZAA?purpose=inline)

[iamrajatsingh.medium.com](https://iamrajatsingh.medium.com/how-to-build-an-offline-first-web-app-that-automatically-syncs-when-online-eced357c395a?utm_source=chatgpt.com)

### **Architecture**

```plaintext
React Application
       |
       v
Service Worker
       |
       +---- Cache Storage
       |
       +---- IndexedDB
       |
       v
Network API
       |
       v
Backend
```

### **Important distinction**

- Cache Storage: Static assets and cacheable responses.
- IndexedDB: Structured client-side data and offline operation records.
- Service Worker: Intercepts eligible network requests and applies caching strategies.

### **Example: Cache static assets**

```javascript
const CACHE_NAME = "app-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        cache.addAll(["/", "/index.html", "/assets/app.js", "/assets/app.css"]),
      ),
  );
});
```

### **Example: Network-first API strategy**

```javascript
self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.pathname.startsWith("/api/")) {
    event.respondWith(
      fetch(request).catch(async () => {
        const cached = await caches.match(request);

        return (
          cached ??
          new Response(
            JSON.stringify({
              message: "Offline",
            }),
            {
              status: 503,
              headers: {
                "Content-Type": "application/json",
              },
            },
          )
        );
      }),
    );
  }
});
```

This example assumes you have intentionally cached suitable API responses elsewhere. Do not indiscriminately cache private API responses.

### **Critical production scenarios**

1. User creates a record offline.
2. Application stores a pending operation in IndexedDB.
3. Connectivity returns.
4. Synchronization sends the operation to the backend.
5. Backend validates and processes it.
6. Client reconciles the result.

For operations that matter, use:

- Unique operation IDs.
- Idempotency keys.
- Conflict detection.
- Retry with backoff.
- Server-authoritative validation.
- Visible synchronization status.

Never blindly cache authentication responses or sensitive account information.

**Senior interview question:** Two devices edit the same record offline. What happens?

Use version numbers, ETags or another concurrency-control mechanism. Detect conflicts and define a merge or user-resolution strategy. Last-write-wins should be a deliberate product decision, not an accidental default.

## **5. Autosave**

**Problem:** Users may lose their work if they forget to click Save.

**Solution:** Save changes automatically after an inactivity period.

[Auto-Saving Form Template](https://images.openai.com/static-rsc-4/5PpXpqUPi-5DRjLJZ1P_jcunlAo-Yo1J-aAr2SSQgMdJ6jcDsAPxaJfBa24Cj6M8HnKcMY1jdgshR6pmLsiiXPNLfNbKkTJnDJHSpJveKxe9VcMOy2y1i1CMyfjrEgg1I-k-e8ra1qd0a9IwKsGoF_JVrC-5UxOmEqzEq9PaaKU?purpose=inline)

[quackit.com](https://www.quackit.com/html/templates/forms/Auto_Saving_Form.cfm?utm_source=chatgpt.com)

### **Basic debounce implementation**

```typescript
useEffect(() => {
  const timer = setTimeout(() => {
    saveToServer(value);
  }, 1000);

  return () => clearTimeout(timer);
}, [value]);
```

This is a demonstration, not production-safe autosave.

### **Production implementation with stale-response protection**

```typescript
function useAutosave(value: string) {
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
    "idle",
  );

  const version = useRef(0);

  useEffect(() => {
    const currentVersion = ++version.current;

    const timer = setTimeout(async () => {
      setStatus("saving");

      try {
        await api.put("/documents/123", {
          content: value,
        });

        if (currentVersion === version.current) {
          setStatus("saved");
        }
      } catch {
        if (currentVersion === version.current) {
          setStatus("error");
        }
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [value]);

  return status;
}
```

This prevents an old response from changing the current status, but it does not guarantee that requests reach the server in order.

### **Important production issue**

```plaintext
Request A: "Hello"
Request B: "Hello World"

B completes first
A completes second
```

The backend might end up storing the older value.

Solutions:

- Serialize saves per document.
- Use document versions or optimistic concurrency.
- Use an ETag with `If-Match`.
- Cancel obsolete requests where appropriate, while remembering that cancellation does not undo server processing.
- Track a monotonically increasing document revision.

Example of version-based server protection:

```http
PUT /documents/123
If-Match: "version-10"
```

The server rejects a stale update rather than silently overwriting newer content.

**Senior takeaway:** Debouncing reduces request frequency. It does not solve concurrency, persistence or data-loss problems.

# **Part 2 — State Management and Reliability**

## **6. Undo / Redo**

**Problem:** Users need to reverse previous actions.

**Solution:** Maintain past, present and future states.

[How do I undo or redo a change in my design? - Snappa Knowledge Base](https://images.openai.com/static-rsc-4/cd8Bvob6csrFix8lKCTEFhkS8c_2hn1gWNzjRNOlihwMIRvNaNcNzpoIxqpYhDVJjcnCg9jIqKqE7ENB--Q6SRK__NANZ9iH6L3Oc9X5VQheQZ25fxuyqGhkUjZ9agrvI6BDRbbG7r4ITZrMY9RbSSJx6R8dhmewkvmuZ4zWmgI?purpose=inline)

[kb.snappa.com](https://kb.snappa.com/article/35-how-do-i-undo-or-redo-a-change-in-my-design?utm_source=chatgpt.com)

### **Correct state structure**

```typescript
type History<T> = {
  past: T[];
  present: T;
  future: T[];
};
```

### **Reusable reducer**

```typescript
type Action<T> =
  | { type: "UPDATE"; value: T }
  | { type: "UNDO" }
  | { type: "REDO" };

function historyReducer<T>(state: History<T>, action: Action<T>): History<T> {
  switch (action.type) {
    case "UPDATE":
      return {
        past: [...state.past, state.present].slice(-50),
        present: action.value,
        future: [],
      };

    case "UNDO": {
      if (!state.past.length) return state;

      const previous = state.past[state.past.length - 1];

      return {
        past: state.past.slice(0, -1),
        present: previous,
        future: [state.present, ...state.future],
      };
    }

    case "REDO": {
      if (!state.future.length) return state;

      const next = state.future[0];

      return {
        past: [...state.past, state.present].slice(-50),
        present: next,
        future: state.future.slice(1),
      };
    }
  }
}
```

Usage:

```typescript
const [history, dispatch] = useReducer(historyReducer, {
  past: [],
  present: initialState,
  future: [],
});
```

### **Common mistakes**

- Mutating existing state.
- Forgetting to clear the redo stack after a new action.
- Storing unlimited history.
- Treating every keystroke as a separate undo step.
- Keeping huge snapshots in memory.

For large documents or image editors, consider command-based history, immutable patches or periodic snapshots.

**Senior interview question:** How do you group multiple keystrokes into one undo operation?

Use time-based grouping, explicit transactions or editing-session boundaries.

## **7. Retry Pattern**

**Problem:** Temporary network failures can make otherwise successful operations fail.

**Solution:** Retry operations that are safe to retry.

### **Basic retry**

```typescript
async function retry<T>(fn: () => Promise<T>, retries = 3): Promise<T> {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === retries - 1) {
        throw error;
      }
    }
  }

  throw new Error("Retries exhausted");
}
```

### **Which errors should be retried?**

| Error                | Retry?                                          |
| -------------------- | ----------------------------------------------- |
| Network interruption | Often                                           |
| HTTP 408             | Often                                           |
| HTTP 429             | Respect Retry-After                             |
| HTTP 500             | Sometimes                                       |
| HTTP 503             | Often                                           |
| HTTP 400             | Usually no                                      |
| HTTP 401             | Only through controlled authentication recovery |
| HTTP 403             | Usually no                                      |
| HTTP 404             | Usually no                                      |

### **Important distinction: GET versus POST**

A GET request is normally safe to retry.

A payment POST is different.

Consider:

```plaintext
Browser sends payment request
          |
          v
Backend processes payment
          |
          v
Response gets lost
          |
          v
Browser sees timeout
```

The browser does not know whether payment succeeded.

Do not retry the payment using a new operation identity.

Use an idempotency key and query the operation status or retry using the same key.

**Senior takeaway:** Retry policy must consider operation semantics, not just HTTP status.

## **8. Exponential Backoff**

**Problem:** Immediate retries can overwhelm an already struggling backend.

**Solution:** Increase the delay between attempts.

\\[ delay = \min(maxDelay,\ baseDelay \times 2^{attempt}) \\]

Add jitter to prevent many clients from retrying simultaneously.

### **Production retry utility**

```typescript
type RetryOptions = {
  retries?: number;
  baseDelay?: number;
  maxDelay?: number;
  signal?: AbortSignal;
};

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }

    const timer = setTimeout(resolve, ms);

    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true },
    );
  });
}

async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {},
): Promise<T> {
  const { retries = 3, baseDelay = 500, maxDelay = 5000, signal } = options;

  for (let attempt = 0; ; attempt++) {
    signal?.throwIfAborted();

    try {
      return await fn();
    } catch (error) {
      if (signal?.aborted || attempt >= retries) {
        throw error;
      }

      const exponential = Math.min(maxDelay, baseDelay * 2 ** attempt);

      const jitter = Math.random() * exponential;

      await sleep(jitter, signal);
    }
  }
}
```

In a production implementation, also classify retryable errors, enforce a total deadline, clean up abort listeners, and honor server-provided `Retry-After` values.

### **Difference between retry and backoff**

| Retry                     | Exponential backoff      |
| ------------------------- | ------------------------ |
| Repeats failed operation  | Controls retry timing    |
| Defines retry conditions  | Reduces retry pressure   |
| Can retry immediately     | Increases waiting period |
| Often paired with backoff | Often paired with jitter |

**Senior interview question:** Why use jitter?

Without jitter, thousands of clients can retry at exactly the same time, creating a synchronized traffic spike called a thundering herd.

## **9. Permission-Based UI**

**Problem:** Different users have different capabilities.

**Solution:** Render UI based on permissions.

[AdminOS: Redesigning Role Management for the Modern Enterprise | by Manvendra Pratap | Dec, 2025 | Medium](https://images.openai.com/static-rsc-4/A1NR_0obGn7lfqexlMhHejpjFtbssgBFK6r-8MAD_ukVadKEMQGi1Rv2Ke8MOvWRa4TMgnvaF2jnZC-YvFjPqOoAHYknex7HiascGf3MK7kmGa6_NIUmp060cNnmbkLOep0lkvMr2wwFSSqGWSnT53cpgndJDi9P5wGQfJVt0Jk?purpose=inline)

[medium.com](https://medium.com/%40manvendra-pratap/adminos-redesigning-role-management-for-the-modern-enterprise-628f4a8633d7?utm_source=chatgpt.com)

### **Example permission model**

```typescript
type Permission =
  | "user:read"
  | "user:edit"
  | "payment:create"
  | "payment:approve";
```

### **React implementation**

```typescript
function Can({
  permission,
  children,
}: {
  permission: Permission;
  children: React.ReactNode;
}) {
  const { permissions, loading } = useAuth();

  if (loading) return null;

  if (!permissions.includes(permission)) {
    return null;
  }

  return children;
}
```

Usage:

```typescript
<Can permission="payment:approve">
  <ApprovePaymentButton />
</Can>
```

### **Important distinction**

Hiding a button does not secure an API.

A user can still manually call the endpoint.

The backend must verify permissions:

```typescript
app.post(
  "/payments/:id/approve",
  authenticate,
  authorize("payment:approve"),
  approvePayment,
);
```

### **Production considerations**

- Backend authorization is authoritative.
- Check permissions at resource level.
- Handle permission changes during a session.
- Don't trust role names sent by the browser.
- Avoid displaying protected data before authorization is established.
- Enforce tenant boundaries.

**Senior takeaway:** Frontend permissions improve UX. Backend permissions enforce security.

## **10. Feature Flags**

**Problem:** You want to release code without making the feature available to every user.

**Solution:** Separate deployment from release.

[Feature Management Platform / Feature Flags for Large Enterprise](https://images.openai.com/static-rsc-4/QoSq0Fjckw8tks1KQeVsM6psoojbCxliLHASgj9GI-76hF9wjI63YB3891LMDk2qiYFpsY5Yr-CxBPutQ1QBdhNROUSKh3wXL14Pl1iYev3b9bpiPOn31mR-eDTN3FFvkEwSxJnuVL8xsO4g7QJ4Qdx1NX3ONkIYuRDQS7ZNMDM?purpose=inline)

[getunleash.io](https://www.getunleash.io/?utm_source=chatgpt.com)

### **React implementation**

```typescript
function Checkout() {
  const { flags } = useFeatureFlags();

  return flags.newCheckout
    ? <NewCheckout />
    : <OldCheckout />;
}
```

### **Common flag types**

| Type             | Purpose                            |
| ---------------- | ---------------------------------- |
| Release flag     | Control feature availability       |
| Experiment flag  | Compare product variants           |
| Operational flag | Disable problematic functionality  |
| Permission flag  | Control user-specific presentation |

Permission flags should not replace backend authorization.

### **Production considerations**

1. Separate Dev, QA and Prod configuration.
2. Use deterministic percentage rollout.
3. Add an owner and expiry date.
4. Monitor feature performance and errors.
5. Provide safe fallback behavior.
6. Test both enabled and disabled states.
7. Remove temporary flags after rollout.
8. Make critical backend decisions independently.

Example deterministic assignment:

```typescript
function isInRollout(userId: string, flagKey: string, percentage: number) {
  const input = `${flagKey}:${userId}`;

  let hash = 0;

  for (const char of input) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }

  return hash % 100 < percentage;
}
```

For production, use a well-designed hashing strategy and stable identifiers, with a salt or flag key to separate rollout buckets.

**Senior interview question:** A feature is turned OFF while a checkout is in progress. What happens?

Snapshot the relevant workflow configuration at the start of checkout, while retaining a separate emergency backend kill switch for genuinely unsafe operations.

## **11. Real-Time Updates**

**Problem:** Users need fresh data without repeatedly refreshing the page.

**Solution:** Use WebSockets or Server-Sent Events.

[I Built a Real-Time Indian Stock Market Price Tracker App With Alerts, Charts, Notifications - DEV Community](https://images.openai.com/static-rsc-4/TU1fhJtfrmAnnbYR4MY5MHtXrZxMM4wSw6CVvhgBKlDTRpalIqM5UEhnUPK7DA5qli-YpT9zSGA5Bm394IFJZhKkajDuAu55XX39BiHd_PYSivT7LHNT5yuMvQWMMZE-GQzPCchPTdO7f0DV-_35U3RrG-D2F59STRyrTo6Af2M?purpose=inline)

[dev.to](https://dev.to/myogeshchavan97/i-built-a-real-time-indian-stock-market-price-tracker-app-with-alerts-charts-notifications-1iff?utm_source=chatgpt.com)

### **WebSocket versus SSE**

| Feature       | WebSocket                   | SSE                                   |
| ------------- | --------------------------- | ------------------------------------- |
| Communication | Two-way                     | Server to client                      |
| Transport     | WebSocket protocol          | HTTP                                  |
| Reconnection  | Implement or use a library  | Built-in browser reconnection support |
| Best for      | Chat, collaborative editing | Notifications, live feeds             |
| Complexity    | Higher                      | Usually simpler                       |

### **Basic WebSocket hook**

```typescript
function useWebSocket(url: string) {
  const [data, setData] = useState<unknown>(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const ws = new WebSocket(url);

    ws.onopen = () => {
      setConnected(true);
    };

    ws.onmessage = (event) => {
      try {
        setData(JSON.parse(event.data));
      } catch {
        console.error("Invalid WebSocket message");
      }
    };

    ws.onclose = () => {
      setConnected(false);
    };

    ws.onerror = () => {
      setConnected(false);
    };

    return () => {
      ws.close();
    };
  }, [url]);

  return { data, connected };
}
```

### **Production improvements**

A production implementation needs:

- Reconnection with exponential backoff and jitter.
- Heartbeats and stale-connection detection.
- Authentication and authorization.
- Message validation.
- Sequence numbers or versions.
- Duplicate event handling.
- Backpressure and batching.
- Cleanup on unmount.
- Resynchronization after reconnect.

### **Critical scenario: Out-of-order events**

Suppose the server sends:

```plaintext
Event 101 → Balance = 500
Event 102 → Balance = 700
Event 101 arrives again
```

Without version checking, the UI may display stale data.

Solution:

```typescript
function applyUpdate(current, event) {
  if (event.version <= current.version) {
    return current;
  }

  return {
    ...event.data,
    version: event.version,
  };
}
```

**Senior takeaway:** Real-time transport does not guarantee correct state. You still need ordering, deduplication and reconciliation.

# **12. How these patterns work together**

Consider a production financial dashboard.

[Fintech SaaS Dashboard Design by Ripon Ahmed on Dribbble](https://images.openai.com/static-rsc-4/lW3MdlD-vEfx1hP3HE4c1Hg3s1OxrnCtHofRoC6P5uj5AwFES-KqnWlyfi0-YPtDRIGlw8XR58YzTH8_niJ2pqEjw1m9kLrvASQS1639xwqj-UruDH2ZonfeJPvKAK3UdRosPci753E5bURs6thKVQpb691t6Cy3w7FsLvAD-9M?purpose=inline)

[dribbble.com](https://dribbble.com/shots/26976845-Fintech-SaaS-Dashboard-Design?utm_source=chatgpt.com)

| Requirement                             | Pattern                          |
| --------------------------------------- | -------------------------------- |
| Load 50,000 transactions                | Infinite scroll + virtualization |
| Show account data immediately           | Skeleton loading                 |
| Update a preference instantly           | Optimistic UI                    |
| Work during temporary network loss      | Offline first                    |
| Save report filters automatically       | Autosave                         |
| Reverse dashboard configuration         | Undo/Redo                        |
| Recover from temporary network failures | Retry                            |
| Avoid retry storms                      | Exponential backoff              |
| Hide restricted controls                | Permission-based UI              |
| Release a new dashboard                 | Feature flags                    |
| Update account activity live            | WebSockets / SSE                 |

## **13. Important architectural decisions**

These patterns solve different problems. Combining them without clear ownership can introduce bugs.

| Problem                | Recommended design                     |
| ---------------------- | -------------------------------------- |
| Server data caching    | TanStack Query                         |
| Local UI state         | `useState` / `useReducer`              |
| Shared client state    | Context / Redux / Zustand              |
| Pagination             | Cursor-based API                       |
| Large data rendering   | Virtualization                         |
| Request cancellation   | AbortController                        |
| Retry policy           | Centralized API/query layer            |
| Real-time updates      | WebSocket / SSE + cache reconciliation |
| Offline persistence    | IndexedDB + Service Worker             |
| Permission enforcement | Backend authorization                  |
| Remote configuration   | Feature flag service                   |

## **14. Fifteen additional senior-level interview scenarios**

These are useful for testing whether you understand the implementation beyond the basic pattern.

### **Data loading and performance**

1. An infinite-scroll API returns duplicate records across pages. How do you prevent duplicate rendering?
2. The user changes a filter while the previous page request is running. How do you prevent stale results?
3. An infinite-scroll list has 50,000 records. How would you reduce DOM memory and rendering cost?
4. A skeleton disappears, but the API returns an empty array. What should the UI display?
5. A user scrolls rapidly and triggers several pagination requests. How do you enforce one request per cursor?

### **State and synchronization**

1. An optimistic update succeeds locally but fails on the server. How do you restore the correct state?
2. Two autosave requests finish out of order. How do you prevent old data from overwriting new data?
3. Two browser tabs edit the same document. How would you handle conflicting updates?
4. An offline operation is submitted twice after reconnection. How do you guarantee idempotency?
5. A user performs 100 edits in an image editor. How do you implement efficient undo/redo?

### **Reliability and architecture**

1.  A retry mechanism causes thousands of simultaneous API requests. How do you prevent a thundering herd?
2.  A user loses permission while the application is open. How do you update the interface and protect the backend?
3.  A feature flag changes during a payment workflow. How do you preserve consistency?
4.  A WebSocket disconnects and reconnects, but several events are missing. How do you resynchronize?
5.  A real-time dashboard receives 100 updates per second. How do you prevent excessive React renders?

## **15. Suggested learning order**

For senior React interviews, I recommend learning these patterns in dependency order:

1. **Data fetching and pagination**

   Infinite scroll, cursor pagination, cancellation, stale response protection.

2. **State consistency**

   Optimistic updates, autosave, undo/redo, server reconciliation.

3. **Resilience**

   Retry, exponential backoff, offline support, error recovery.

4. **Application architecture**

   Permissions, feature flags, server-state management.

5. **Real-time and performance**

   WebSockets, event ordering, batching, virtualization and profiling.

**The main senior-level lesson:** A frontend pattern is not production-ready just because its happy path works. It must also handle concurrency, stale data, network failures, retries, security, accessibility and recovery.
