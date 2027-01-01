# Approach 3: Time-based expiration

### **Approach 3: Time-based expiration**

Store a timestamp with the response and check its age before serving it.

**Senior-level answer:** Cache invalidation is not simply deleting a cache. It is maintaining consistency between cached content and the latest application data. Versioning, TTL, explicit invalidation, and revalidation are common techniques.

## **9. Explain Cache First vs Network First.**

These are two popular caching strategies.

### **Cache First**

Check cache first, then network if there is no cached response.

```javascript
async function cacheFirst(request) {
  const cache = await caches.open("static-v1");

  const cached = await cache.match(request);

  if (cached) {
    return cached;
  }

  const response = await fetch(request);

  if (response.ok) {
    await cache.put(request, response.clone());
  }

  return response;
}
```

Best for relatively immutable resources

Examples:

- Logos.
- Images.
- Versioned JavaScript.
- CSS files.

Advantages:

- Fast response.
- Reduced network requests.
- Better offline support.

Disadvantages:

- Can serve stale content.
- Requires cache invalidation.

### **Network First**

Try the network first and fall back to cache if the network fails.

```javascript
async function networkFirst(request) {
  const cache = await caches.open("api-v1");

  try {
    const response = await fetch(request);

    if (response.ok) {
      await cache.put(request, response.clone());
    }

    return response;
  } catch (error) {
    const cached = await cache.match(request);

    if (cached) {
      return cached;
    }

    throw error;
  }
}
```

Best for frequently updated resources

Examples:

- Product listings.
- News feeds.
- Weather information.
- Frequently changing API responses.

Advantages:

- Fresh data when network works.
- Offline fallback.

Disadvantages:

- Slower than cache-first when network is slow.
- Requires a fallback when no cached response exists.

| Comparison     | Cache First      | Network First      |
| -------------- | ---------------- | ------------------ |
| First priority | Cache            | Network            |
| Speed          | Usually faster   | Depends on network |
| Freshness      | May be stale     | Usually fresher    |
| Offline        | Yes, if cached   | Yes, if cached     |
| Best use       | Static resources | Dynamic resources  |

## **10. How does Stale While Revalidate work?**

This strategy returns cached content immediately while fetching an updated response in the background.

### **Flow**

**Request arrives**

**Check Cache**

Cache hit

Return cached response immediately

Background

Fetch latest response and update cache

**Next request receives updated cached response**

### **Implementation**

```javascript
async function staleWhileRevalidate(request) {
  const cache = await caches.open("products-v1");

  const cached = await cache.match(request);

  const networkPromise = fetch(request).then(async (response) => {
    if (response.ok) {
      await cache.put(request, response.clone());
    }

    return response;
  });

  if (cached) {
    // Refresh happens in the background.
    networkPromise.catch(console.error);

    return cached;
  }

  return networkPromise;
}
```

### **Real-world example**

Suppose a user opens a product listing page.

- First visit: network response is fetched and cached.
- Second visit: cached product list appears immediately.
- Background request fetches the latest product list.
- Cache is updated.
- Next visit gets the refreshed content.

**Important:** In a Service Worker, use `event.waitUntil(networkPromise)` to keep the background update alive after returning the cached response.

```javascript
self.addEventListener("fetch", (event) => {
  if (
    event.request.method !== "GET" ||
    new URL(event.request.url).origin !== location.origin
  ) {
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open("products-v1");
      const cached = await cache.match(event.request);

      const update = fetch(event.request).then(async (response) => {
        if (response.ok) {
          await cache.put(event.request, response.clone());
        }

        return response;
      });

      if (cached) {
        event.waitUntil(update.catch(() => {}));
        return cached;
      }

      return update;
    })(),
  );
});
```

## **11. Does Cache API automatically expire responses?**

**No.** Cache API does not automatically expire entries based on `Cache-Control`, `Expires`, or `max-age`.

For example:

```http
Cache-Control: max-age=3600
```

This controls HTTP caching behavior. It does not automatically delete a response manually stored using `cache.put()` after one hour.

### **Implement TTL**

```javascript
async function getCachedWithTTL(url, ttl) {
  const cache = await caches.open("api-v1");

  const cached = await cache.match(url);

  if (!cached) return null;

  const cachedAt = Number(cached.headers.get("X-Cached-At"));

  if (!cachedAt || Date.now() - cachedAt > ttl) {
    await cache.delete(url);
    return null;
  }

  return cached;
}
```

When saving:

```javascript
async function saveWithTTL(url, response) {
  const cache = await caches.open("api-v1");

  const headers = new Headers(response.headers);

  headers.set("X-Cached-At", String(Date.now()));

  const copy = new Response(await response.clone().arrayBuffer(), {
    status: response.status,
    statusText: response.statusText,
    headers,
  });

  await cache.put(url, copy);
}
```

For large resources, avoid buffering the entire body as above; use a more suitable metadata strategy, such as a separate IndexedDB record for timestamps.

**Interview point:** Cache API expiration is application-managed, whereas the browser's HTTP cache has its own freshness and revalidation rules.

## **12. How do you manage cache versions during deployment?**

Imagine this deployment sequence:

| Deployment | Cache name |
| ---------- | ---------- |
| Release 1  | `app-v1`   |
| Release 2  | `app-v2`   |
| Release 3  | `app-v3`   |

When release 3 activates, delete obsolete application caches.

### **Service Worker implementation**

```javascript
const CURRENT_CACHE = "app-v3";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CURRENT_CACHE).then((cache) => {
      return cache.addAll(["/", "/index.html"]);
    }),
  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter((key) => key.startsWith("app-") && key !== CURRENT_CACHE)
          .map((key) => caches.delete(key)),
      );

      await self.clients.claim();
    })(),
  );
});
```

### **Senior-level deployment considerations**

1. Use content-hashed asset filenames, such as `main.a81f3.js`.
2. Cache immutable hashed assets for a long time.
3. Serve HTML with suitable revalidation policies.
4. Update Service Worker versions during deployment.
5. Clean up only caches owned by your application.
6. Consider existing open tabs when activating a new Service Worker.
7. Avoid mixing old HTML with incompatible new JavaScript bundles.

**Important:** `skipWaiting()` and `clients.claim()` can make a new Service Worker control existing pages quickly. However, this can create version mismatches in open tabs. Use a controlled update flow when necessary.

## **13. What happens when the cache storage quota is exceeded?**

Browsers limit storage according to their storage-management policies.

When the application exceeds available storage, a cache operation can reject with `QuotaExceededError`.

```javascript
async function safelyCache(url, response) {
  try {
    const cache = await caches.open("app-v1");

    await cache.put(url, response.clone());

    return true;
  } catch (error) {
    if (error.name === "QuotaExceededError") {
      console.error("Storage quota exceeded");
    } else {
      console.error("Caching failed", error);
    }

    return false;
  }
}
```

### **Check storage usage**

```javascript
const estimate = await navigator.storage.estimate();

console.log({
  usage: estimate.usage,
  quota: estimate.quota,
});
```

### **Senior-level handling**

- Remove old cache versions.
- Avoid caching unnecessarily large resources.
- Apply expiration policies.
- Cache only frequently used resources.
- Handle storage errors without breaking the application.
- Consider IndexedDB for structured offline data.
- Never assume a cached resource will remain available forever; browsers can evict storage.

You can also request persistent storage:

```javascript
const granted = await navigator.storage.persist();

console.log("Persistent storage granted:", granted);
```

This is a request, not a guarantee. Browser support and policies vary.

## **14. Can Cache API store POST requests?**

The answer requires a distinction.

`Cache.put()`** accepts GET requests only.** It rejects requests with other methods, including POST.

`Cache.add()` and `Cache.addAll()` also operate on GET resources.

### **What if we need offline POST submission?**

Suppose a user submits an order while offline.

Do not try to store the POST request directly in Cache API.

Instead, use IndexedDB to store the pending operation.

```javascript
const pendingOrder = {
  id: crypto.randomUUID(),
  payload: {
    productId: 101,
    quantity: 2,
  },
  status: "pending",
  createdAt: Date.now(),
};
```

Store this record in IndexedDB, then synchronize it with the server when connectivity returns.

### **Architecture**

**React application**

User submits order

**IndexedDB**

Store pending order and idempotency key

**Connectivity restored**

Retry synchronization

**Backend API**

Validate and process idempotently

Example:

```javascript
async function syncOrder(order) {
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": order.id,
    },
    body: JSON.stringify(order.payload),
  });

  if (!response.ok) {
    throw new Error("Order synchronization failed");
  }

  return response.json();
}
```

The backend must persist and enforce the idempotency key. Retrying the same order should not create duplicate orders.

## **15. How would you implement offline support in a React application?**

This is the most important architecture question.

Imagine building an e-commerce application that supports:

- Offline product browsing.
- Cached images.
- Cached product details.
- Offline order drafts.
- Automatic synchronization after reconnection.
- Graceful error handling.

### **Recommended architecture**

**React + TypeScript**

Components, hooks, state management

**Service Worker**

Request interception

**IndexedDB**

Offline business data and pending operations

**Cache API**

HTML, JS, CSS, images, selected GET responses

**Backend API**

Authentication, validation, synchronization

### **Step 1: Cache static resources**

Use a Service Worker to cache the application shell and versioned assets.

### **Step 2: Cache product GET requests**

Use a Network First or Stale While Revalidate strategy depending on freshness requirements.

### **Step 3: Store offline operations**

Use IndexedDB for orders, drafts, and other pending operations.

### **Step 4: Detect connectivity changes**

React hook:

```typescript
import { useEffect, useState } from "react";

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
}
```

Usage:

```typescript
function NetworkStatus() {
  const isOnline = useOnlineStatus();

  return (
    <div>
      {isOnline ? "Online" : "Offline"}
    </div>
  );
}
```

Note: `navigator.onLine` is only a connectivity hint. It does not guarantee that your backend is reachable. Actual requests still need error handling.

### **Step 5: Synchronize pending operations**

When connectivity returns:

1. Read pending operations from IndexedDB.
2. Send them to the backend.
3. Use idempotency keys.
4. Mark successful operations as synced.
5. Keep failed operations for retry.
6. Handle authentication expiry and conflicts.

Do not assume the browser's `online` event guarantees successful synchronization. Also, Background Sync is not universally supported, so provide a foreground retry mechanism.

### **Step 6: Show offline UI**

```typescript
function App() {
  const isOnline = useOnlineStatus();

  return (
    <>
      {!isOnline && (
        <div role="status">
          You are offline. Showing available saved content.
        </div>
      )}

      <ProductList />
    </>
  );
}
```

## **Final senior-level revision table**

| Question                        | Key interview concept                      |
| ------------------------------- | ------------------------------------------ |
| 4. Cache API vs HTTP cache      | Application-managed vs browser-managed     |
| 5. Why Service Worker?          | Fetch interception and offline capability  |
| 6. `add()` vs `put()`           | Automatic fetch vs supplied response       |
| 7. `response.clone()`           | Response body streams are consumable once  |
| 8. Cache invalidation           | Remove or replace stale data               |
| 9. Cache First vs Network First | Speed vs freshness                         |
| 10. Stale While Revalidate      | Immediate cache + background update        |
| 11. Automatic expiration?       | No, implement TTL                          |
| 12. Deployment versions         | Versioned caches and controlled activation |
| 13. Quota exceeded              | Eviction, cleanup, graceful fallback       |
| 14. POST requests               | IndexedDB for offline operations           |
| 15. Offline React app           | Service Worker + Cache API + IndexedDB     |

**My recommendation for interview preparation:** Be able to implement Cache First, Network First, and Stale While Revalidate without looking at notes. Then explain how you would combine Cache API and IndexedDB in an offline-first React application. That demonstrates much stronger understanding than memorizing API definitions.
