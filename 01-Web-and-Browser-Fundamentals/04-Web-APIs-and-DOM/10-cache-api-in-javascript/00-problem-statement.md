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

**Why **`response.clone()`**?**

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

## **6. What is the difference between **`cache.add()`** and **`cache.put()`**?**

Both store resources in Cache Storage, but their input and behavior differ.

| Feature                    | `cache.add()`           | `cache.put()`                      |
| -------------------------- | ----------------------- | ---------------------------------- |
| Input                      | Request or URL          | Request and Response               |
| Fetches automatically      | Yes                     | No                                 |
| Response supplied manually | No                      | Yes                                |
| Useful for                 | Simple resource caching | Custom fetch and response handling |
| Returns                    | Promise                 | Promise                            |

### **Using **`cache.add()`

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

### **Using **`cache.put()`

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

## **7. Why do we use **`response.clone()`**?**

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

