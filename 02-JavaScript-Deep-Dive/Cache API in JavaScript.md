# **Cache API in JavaScript – Complete Interview Guide**

The **Cache API** is a browser API that allows web applications to store and retrieve HTTP request and response pairs.

It is commonly used in **Progressive Web Apps (PWAs), Service Workers, offline applications, and network performance optimization**.

Unlike `localStorage`, which stores key-value strings, Cache API stores actual `Request` and `Response` objects.

## **1. What is Cache API?**

Imagine a user visits your application and downloads:

- HTML pages
- JavaScript bundles
- CSS files
- Images
- API responses

Instead of downloading the same resources repeatedly, you can store selected responses in the browser's cache and reuse them later.

**How Cache API works**

**Browser / React application**

Fetch request

**Cache Storage**

Cached response?

**Network**

Fetch from server

Response returned to application

**Cache response for future requests**

Important: Cache API does not automatically intercept requests. Your application or a Service Worker must explicitly use it.

## **2. Basic Cache API methods**

The browser exposes Cache Storage through:

```javascript
const cacheStorage = window.caches;
```

The main methods are:

| Method            | Purpose                            |
| ----------------- | ---------------------------------- |
| `caches.open()`   | Open or create a cache             |
| `cache.add()`     | Fetch and store a resource         |
| `cache.addAll()`  | Fetch and store multiple resources |
| `cache.put()`     | Store a request-response pair      |
| `cache.match()`   | Find a matching cached response    |
| `cache.delete()`  | Remove a cached request            |
| `caches.keys()`   | List cache names                   |
| `caches.delete()` | Delete an entire cache             |

## **3. Store data using Cache API**

```javascript
async function storeResource() {
  const cache = await caches.open("my-app-v1");

  await cache.add("/images/logo.png");

  console.log("Resource cached");
}
```

What happens?

1. Browser opens or creates `my-app-v1`.
2. Browser fetches `/images/logo.png`.
3. Successful response is stored in Cache Storage.

### **Store multiple resources**

```javascript
async function cacheAssets() {
  const cache = await caches.open("static-v1");

  await cache.addAll([
    "/",
    "/index.html",
    "/styles.css",
    "/app.js",
    "/logo.png",
  ]);
}
```

Note: `addAll()` rejects if a fetch fails or a response is not suitable for caching. Avoid blindly caching assets that may not exist in every deployment.

## **4. Retrieve cached data**

```javascript
async function getCachedResource() {
  const cache = await caches.open("my-app-v1");

  const response = await cache.match("/images/logo.png");

  if (response) {
    return response;
  }

  return fetch("/images/logo.png");
}
```

`cache.match()` returns a Promise resolving to a matching `Response` or `undefined`.

## **5. Store API responses**

Suppose your React application requests:

```http
GET /api/products
```

You can cache the response manually.

```javascript
async function fetchProducts() {
  const cache = await caches.open("api-cache-v1");

  const url = "/api/products";

  const cachedResponse = await cache.match(url);

  if (cachedResponse) {
    return cachedResponse.json();
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  await cache.put(url, response.clone());

  return response.json();
}
```

**Why&#x20;**`response.clone()`**?**

A Fetch `Response` body is a stream. Once you consume it with `.json()`, `.text()`, or another body-reading method, you cannot consume the same body again.

Cloning allows one copy to be cached and the other to be consumed by the application.

## **6. Cache API with Service Worker**

This is one of the most important interview topics.

A Service Worker runs separately from the page and can intercept network requests.

Typical architecture:

**React application**

Fetch request

**Service Worker**

Intercepts fetch event

**Cache API**

Cached response

**Network**

Fresh response

The Service Worker chooses which response to return.

### **Step 1: Register Service Worker**

In your React application:

```javascript
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("/sw.js");

      console.log("Service Worker registered");
    } catch (error) {
      console.error("Registration failed", error);
    }
  });
}
```

Service Workers require HTTPS in production, with localhost generally treated as a secure development context.

### **Step 2: Create sw\.js**

```javascript
const CACHE_NAME = "my-app-v1";

const STATIC_ASSETS = ["/", "/index.html"];

// Install event
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    }),
  );

  self.skipWaiting();
});

// Activate event
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name)),
      );
    }),
  );

  self.clients.claim();
});

// Fetch event
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    }),
  );
});
```

This demonstrates a basic cache-first strategy.

Important: This simple activation cleanup deletes every cache except `my-app-v1` within the origin. In a real application, delete only cache names owned by your application.

## **7. Cache strategies**

Different applications need different caching strategies.

**A. Cache First**

Good for versioned static assets

[Getting Started With Service Workers - Speaker Deck](https://images.openai.com/static-rsc-4/WkW2_PFeKQLPRicyxQ4jOclYH6gckGiZdQ918K_v-3uj0W4OgegLbP2sflygJJhBX1FzaAf3yfD_wrQiolQHuEs5x8IY3kUI308Dk4rs0N44TCYhOBrJmfwCn6NelIM5gnxknrs3USgTz8_fuDRDsoXBbE5bbxcp6g2_9kDCr2A?purpose=inline)

[speakerdeck.com](https://speakerdeck.com/ratracegrad/getting-started-with-service-workers?utm_source=chatgpt.com)

1. Check cache.
2. If found, return cached response.
3. Otherwise fetch from network.
4. Store the response.

```javascript
async function cacheFirst(request) {
  const cache = await caches.open("static-v1");

  const cached = await cache.match(request);

  if (cached) return cached;

  const response = await fetch(request);

  if (response.ok) {
    await cache.put(request, response.clone());
  }

  return response;
}
```

**B. Network First**

Good for frequently updated content

[5 service worker caching strategies for your next PWA app](https://images.openai.com/static-rsc-4/nd5vy2DyytYM0I1b0wiuiY6YieQtKCLvxsXyOYbwC5b0MuEwyO-7STTC4GrpF27BtEiqekvx1spBlwFrthQAp51DgwGqG15xTNs93elWWYtHKAvcBGUPi3aq0PusTslRJwyFVq5sh1jGTrPlPHQUjt-93VS3a4GPVLwOcsdTOUM?purpose=inline)

[educative.io](https://www.educative.io/answers/5-service-worker-caching-strategies-for-your-next-pwa-app?utm_source=chatgpt.com)

1. Try network.
2. Store successful response.
3. If network fails, use cache.

```javascript
async function networkFirst(request) {
  const cache = await caches.open("api-v1");

  try {
    const response = await fetch(request);

    if (response.ok) {
      await cache.put(request, response.clone());
    }

    return response;
  } catch {
    const cached = await cache.match(request);

    if (cached) return cached;

    throw new Error("Offline and no cached response");
  }
}
```

**C. Stale While Revalidate**

Good for relatively stable content

[#react #swr #webdevelopment #javascript #frontenddevelopment #newtech | Saad Mustafa](https://images.openai.com/static-rsc-4/PNiOPNo0xRa2qGkHZXyGNPnzB05eNb-6mmz3GYZrT7pC0hjgn7rmgpYvX_nEoGS8mrVlGJykLjnO3WIEoyS57QcRzyapkvICdR82MQRCiY6LcXy4OTMsP6WOZgzoDjrw6Q9hGyud9oILABKX0x8GsG4okvlv-z5vR-PQrvRMYws?purpose=inline)

[linkedin.com](https://www.linkedin.com/posts/saad-mustafa-31604822b_react-swr-webdevelopment-activity-7272216464181383168-R2oq?utm_source=chatgpt.com)

1. Return cached content immediately.
2. Fetch fresh content in the background.
3. Update the cache.

```javascript
async function staleWhileRevalidate(request) {
  const cache = await caches.open("content-v1");

  const cached = await cache.match(request);

  const networkPromise = fetch(request).then((response) => {
    if (response.ok) {
      return cache.put(request, response.clone()).then(() => response);
    }

    return response;
  });

  return cached || networkPromise;
}
```

**D. Network Only**

Use network directly. Appropriate for requests that should not use cached responses, such as sensitive or transactional operations.

```javascript
async function networkOnly(request) {
  return fetch(request);
}
```

**E. Cache Only**

Use an existing cached response without making a network request.

```javascript
async function cacheOnly(request) {
  const cache = await caches.open("static-v1");
  const response = await cache.match(request);

  if (!response) {
    throw new Error("Resource not cached");
  }

  return response;
}
```

## **8. Cache API vs localStorage vs sessionStorage vs IndexedDB**

This comparison is very important for interviews.

| Feature           | Cache API                     | localStorage | sessionStorage | IndexedDB                    |
| ----------------- | ----------------------------- | ------------ | -------------- | ---------------------------- |
| Stores            | Request/Response              | Strings      | Strings        | Structured data              |
| Asynchronous      | Yes                           | No           | No             | Yes                          |
| Stores large data | Browser quota dependent       | Limited      | Limited        | Suitable for larger datasets |
| Request matching  | Yes                           | No           | No             | Custom queries               |
| Offline support   | Excellent with Service Worker | Manual       | Manual         | Excellent                    |
| Typical use       | HTTP responses                | Preferences  | Tab state      | Offline database             |

### **When to choose each?**

- Cache API: images, scripts, stylesheets, HTTP responses.
- localStorage: simple persistent preferences.
- sessionStorage: temporary tab-specific values.
- IndexedDB: offline transactions, structured records, larger client-side datasets.

## **9. Important Cache API interview edge cases**

### **A. Cache API does not automatically expire responses**

Unlike an HTTP cache controlled by freshness headers, Cache Storage does not automatically enforce `Cache-Control: max-age` for entries you manually store.

You must implement expiration or invalidation yourself.

Example:

```javascript
async function cacheWithTimestamp(request) {
  const cache = await caches.open("api-v1");
  const response = await fetch(request);

  if (response.ok) {
    const headers = new Headers(response.headers);

    headers.set("X-Cached-At", String(Date.now()));

    const cachedResponse = new Response(await response.clone().arrayBuffer(), {
      status: response.status,
      statusText: response.statusText,
      headers,
    });

    await cache.put(request, cachedResponse);
  }

  return response;
}
```

This illustrates adding a timestamp; it buffers the response body in memory, so avoid this approach for large streaming resources. A production strategy should also check the timestamp and remove or replace expired entries.

### **B. Cache API and browser storage limits**

Cache Storage uses browser-managed storage quotas.

It can fail with errors such as `QuotaExceededError`.

```javascript
try {
  const cache = await caches.open("my-cache");
  await cache.put("/data.json", response);
} catch (error) {
  console.error("Cache storage failed", error);
}
```

You can inspect storage estimates:

```javascript
const estimate = await navigator.storage.estimate();

console.log("Usage:", estimate.usage);
console.log("Quota:", estimate.quota);
```

These are estimates, not guaranteed allocations.

### **C. Cache invalidation**

Suppose you release version 2 of your application.

Your old cache contains version 1 assets.

Use versioned cache names:

```javascript
const CACHE_NAME = "app-v2";
```

During activation, remove only outdated application caches.

This prevents stale assets from being served indefinitely.

### **D. Cache security**

Do not cache sensitive API responses indiscriminately.

Examples requiring special consideration:

- Banking information.
- Personal user records.
- Authentication responses.
- Private documents.

Cache entries are not protected by `HttpOnly` or cookie security attributes. JavaScript executing within the same origin can access Cache Storage.

Also, a cached response does not prove that the user is still authenticated or authorized. Always enforce authorization on the server.

## **10. Senior React interview scenarios**

| Scenario                      | Recommended approach                                                 |
| ----------------------------- | -------------------------------------------------------------------- |
| App must work offline         | Service Worker + Cache API                                           |
| Cache application images      | Cache First                                                          |
| Cache product listing         | Network First or Stale While Revalidate                              |
| Cache static JS/CSS           | Cache First with versioned assets                                    |
| Store offline transactions    | IndexedDB + synchronization                                          |
| Avoid stale deployment assets | Cache versioning and invalidation                                    |
| Cache user-specific API       | Carefully scoped cache and explicit authorization-aware invalidation |
| Handle storage quota          | Eviction and graceful fallback                                       |

## **11. Interview questions**

1. What is the difference between Cache API and HTTP browser cache?
2. Why do we need Service Workers for offline applications?
3. What is the difference between `cache.add()` and `cache.put()`?
4. Why do we use `response.clone()`?
5. What is cache invalidation?
6. Explain Cache First vs Network First.
7. How does Stale While Revalidate work?
8. Does Cache API automatically expire responses?
9. How do you manage cache versions during deployment?
10. What happens when the cache storage quota is exceeded?
11. Can Cache API store POST requests?
12. How would you implement offline support in a React application?

## **12. Practical coding exercises**

**Your practice checklist**

0/10 completed

Cache static application assets using Service Worker.

Build a Cache First strategy for images.

Build a Network First strategy for product APIs.

Implement Stale While Revalidate.

Add cache versioning and remove old application caches.

Implement offline fallback when the network fails.

Add cache expiration using timestamps.

Handle quota errors and cache cleanup.

Build a React page that displays cached products while offline.

Implement offline form submission using IndexedDB and later synchronization.

Reset checklist

**Recommended next project:** Build a React + TypeScript offline-first e-commerce application with a Service Worker, Cache API, IndexedDB, offline product browsing, cached images, and synchronization when connectivity returns. This combines browser storage, networking, React architecture, and performance optimization.

# **Cache API – 12 Senior-Level Interview Questions and Answers**

These questions focus on browser internals, Service Workers, offline architecture, caching strategies, and real-world React applications.

## **4. What is the difference between Cache API and HTTP browser cache?**

Both store HTTP responses, but they have different responsibilities and control mechanisms.

| Feature            | Cache API                             | HTTP browser cache                         |
| ------------------ | ------------------------------------- | ------------------------------------------ |
| Managed by         | Application / Service Worker          | Browser                                    |
| Storage            | Cache Storage                         | Browser's HTTP cache                       |
| Control            | JavaScript API                        | HTTP caching headers and browser policies  |
| Access             | `caches.open()`                       | Usually transparent                        |
| Expiration         | Application-managed                   | HTTP freshness and validation rules        |
| Offline support    | Can explicitly serve cached responses | Not a complete offline strategy            |
| Cache invalidation | Application logic                     | HTTP headers, validators, browser behavior |

### **Example: HTTP browser cache**

Server sends:

```http
HTTP/1.1 200 OK
Cache-Control: public, max-age=3600
ETag: "abc123"
```

The browser can reuse the response while it is fresh.

After it becomes stale, the browser may revalidate it:

```http
If-None-Match: "abc123"
```

The server can respond:

```http
HTTP/1.1 304 Not Modified
```

The browser reuses its stored response.

### **Example: Cache API**

```javascript
const cache = await caches.open("products-v1");

const response = await fetch("/api/products");

await cache.put("/api/products", response.clone());
```

Here, your application explicitly controls when the response is stored and retrieved.

**Senior-level answer:** HTTP caching is primarily browser-managed HTTP optimization. Cache API is application-controlled storage that enables custom caching strategies and offline experiences. They are separate mechanisms and can coexist.

## **5. Why do we need Service Workers for offline applications?**

A Service Worker is a JavaScript worker that runs separately from the webpage.

It can intercept network requests and decide whether to return:

- A cached response.
- A network response.
- A custom offline response.

Without a Service Worker, Cache API is still accessible from a page, but your application must manually check the cache for every request. It cannot automatically intercept normal page network requests.

### **Architecture**

**React application**

Fetch request

**Service Worker**

Fetch event interception

**Cache API**

Previously stored response

**Network**

Remote server

### **Example**

```javascript
// sw.js

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);
    }),
  );
});
```

### **Real-world scenario**

Imagine an e-commerce application:

1. User opens the application while online.
2. Product images and static assets are cached.
3. User loses internet connectivity.
4. Service Worker intercepts requests.
5. Cached resources are returned.
6. User can continue browsing previously cached content.

**Interview point:** Service Workers require HTTPS in production and have their own lifecycle. They are event-driven and may be stopped by the browser when idle, so do not rely on them as permanently running background processes.

## **6. What is the difference between&#x20;**`cache.add()`**&#x20;and&#x20;**`cache.put()`**?**

Both store resources in Cache Storage, but their input and behavior differ.

| Feature                    | `cache.add()`           | `cache.put()`                      |
| -------------------------- | ----------------------- | ---------------------------------- |
| Input                      | Request or URL          | Request and Response               |
| Fetches automatically      | Yes                     | No                                 |
| Response supplied manually | No                      | Yes                                |
| Useful for                 | Simple resource caching | Custom fetch and response handling |
| Returns                    | Promise                 | Promise                            |

### **Using&#x20;**`cache.add()`

```javascript
async function addResource() {
  const cache = await caches.open("static-v1");

  await cache.add("/logo.png");
}
```

Internally, this is conceptually similar to:

```javascript
const response = await fetch("/logo.png");

await cache.put("/logo.png", response);
```

However, `add()` checks that the response is suitable for caching.

### **Using&#x20;**`cache.put()`

```javascript
async function putResource() {
  const cache = await caches.open("api-v1");

  const response = await fetch("/api/products");

  if (response.ok) {
    await cache.put("/api/products", response.clone());
  }
}
```

You can also store a custom response:

```javascript
const cache = await caches.open("offline-v1");

const offlineResponse = new Response(
  JSON.stringify({
    message: "You are offline",
  }),
  {
    headers: {
      "Content-Type": "application/json",
    },
  },
);

await cache.put("/api/offline", offlineResponse);
```

**Senior-level answer:** Use `add()` for straightforward fetching and caching. Use `put()` when you need custom request handling, response validation, transformations, or a response you already obtained.

Note: `Cache.put()` accepts GET requests and can store responses such as non-2xx responses, whereas `Cache.add()` and `addAll()` reject unsuccessful responses. Opaque responses also have special restrictions.

## **7. Why do we use&#x20;**`response.clone()`**?**

This is one of the most frequently asked Cache API questions.

Fetch responses have a body stream that can only be consumed once.

Consider:

```javascript
const response = await fetch("/api/products");

const data = await response.json();

await cache.put("/api/products", response);
```

This fails because `.json()` already consumed the response body.

### **Correct implementation**

```javascript
const response = await fetch("/api/products");

await cache.put("/api/products", response.clone());

const data = await response.json();

console.log(data);
```

**Response cloning**

**Original Response**

**Clone**

Cache Storage

**Original**

Application JSON

### **Important interview detail**

`clone()` does not create two independent network requests. It creates another response that can be consumed separately. Internally, stream data may be teed between consumers.

For large streaming responses, be careful: if one consumer is much slower, buffering can increase memory usage.

## **8. What is cache invalidation?**

Cache invalidation means removing or replacing outdated cached data when the underlying resource changes.

### **Example**

Your application has:

```plaintext
products-v1
```

You release a new version:

```plaintext
products-v2
```

But the browser still has the old response.

This can result in:

- Old product prices.
- Outdated JavaScript bundles.
- Old CSS.
- Incompatible API data.
- Incorrect application behavior.

### **Approach 1: Delete old cache**

```javascript
async function deleteOldCaches() {
  const currentCache = "products-v2";

  const cacheNames = await caches.keys();

  await Promise.all(
    cacheNames
      .filter((name) => name.startsWith("products-") && name !== currentCache)
      .map((name) => caches.delete(name)),
  );
}
```

### **Approach 2: Update individual resources**

```javascript
async function updateProductCache() {
  const cache = await caches.open("products-v2");

  const response = await fetch("/api/products");

  if (response.ok) {
    await cache.put("/api/products", response.clone());
  }
}
```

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

`Cache.put()`**&#x20;accepts GET requests only.** It rejects requests with other methods, including POST.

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
