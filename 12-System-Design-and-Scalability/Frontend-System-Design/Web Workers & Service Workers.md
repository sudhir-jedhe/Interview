Yes. **Web Workers and Service Workers** are important browser concepts for senior React developer interviews. Both run JavaScript outside the main UI thread, but they solve different problems.

# **1. Web Workers**

**Web Workers allow us to execute heavy JavaScript operations in a background thread without blocking the browser's main thread.**

Normally, JavaScript runs on the main thread, which also handles:

- React rendering
- User interactions
- DOM updates
- Event handling
- UI animations

If we perform a heavy calculation on the main thread, the UI can freeze.

### **Real-world scenario**

Imagine a React application that processes 1 million financial transactions.

Without Web Worker:

Main thread blocked

**Main Thread**

Heavy calculation → UI frozen → User cannot interact

With Web Worker:

UI remains responsive

**Main Thread**

React rendering, clicks, scrolling

**Web Worker**

Heavy calculations, data processing

### **Implementation in React**

**Step 1: Create worker.js**

```javascript
self.onmessage = (event) => {
  const { numbers } = event.data;

  const result = numbers.reduce(
    (total, number) => total + number,
    0
  );

  self.postMessage(result);
};
```

**Step 2: Use worker in React**

```javascript
import { useEffect, useRef, useState } from "react";

function App() {
  const workerRef = useRef(null);
  const [result, setResult] = useState(0);

  useEffect(() => {
    const worker = new Worker(
      new URL("./worker.js", import.meta.url),
      { type: "module" }
    );

    workerRef.current = worker;

    worker.onmessage = (event) => {
      setResult(event.data);
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  const calculate = () => {
    const numbers = Array.from(
      { length: 1000000 },
      (_, i) => i + 1
    );

    workerRef.current?.postMessage({ numbers });
  };

  return (
    <div>
      <button onClick={calculate}>
        Calculate
      </button>

      <h2>Result: {result}</h2>
    </div>
  );
}

export default App;
```

**Important:** Web Workers cannot directly access the DOM or React state. They communicate with the main thread using `postMessage()` and `onmessage`.

### **Web Worker use cases**

- Large JSON processing
- Excel/CSV file processing
- Financial calculations
- Image processing
- Data filtering and sorting
- Complex mathematical operations
- Encryption and compression

# **2. Service Workers**

**A Service Worker is a JavaScript script that runs independently of a webpage and acts as a programmable network proxy between the application and the network.**

It enables:

- Offline functionality
- Resource caching
- Push notifications
- Background synchronization (where supported)
- Faster repeat visits

### **Real-world scenario**

Imagine an e-commerce React application.

A user visits the application and loads product pages. Later, the user loses internet connectivity.

Without Service Worker:

- API requests fail.
- Uncached pages and resources may not load.

With Service Worker:

- Previously cached application resources can load.
- Cached product data can be displayed if the application has implemented an appropriate offline strategy.
- Network requests can fall back to cached responses.

[Técnicas comuns para criar aplicativos off-line  |  web.dev](https://images.openai.com/static-rsc-4/Ye2tnOeaEGXNdArulWrgtjkxb1GfQ24VDasm3QEQox2x3E7yEY5bYsKT9Siz4j5brnUqgcf_CN_xQpvcxJAIo0020Jai3kKcBnNYPMkksVqPlOnrkDi0a2szsqgI8qxxDiq7M_M5UXnRPAabq80SHSAljF_A3hQpit8C6zs8Ums?purpose=inline)

[web.dev](https://web.dev/articles/offline-cookbook?hl=pt-br\&utm_source=chatgpt.com)

### **Service Worker lifecycle**

1. **Registration**

   Browser registers the service worker JavaScript file.
2. **Installation**

   Service Worker installs and can cache application resources.
3. **Activation**

   New worker activates and can clean up outdated caches.
4. **Fetch**

   Intercepts eligible network requests and decides whether to serve from cache or network.

### **Implementation in React**

**Step 1: Create service-worker.js**

```javascript
const CACHE_NAME = "app-cache-v1";

const STATIC_FILES = [
  "/",
  "/index.html",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_FILES);
    })
  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  // Example: cache-first for same-origin static resources.
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return (
        cachedResponse ||
        fetch(event.request)
      );
    })
  );
});
```

**Step 2: Register in React**

```javascript
import { useEffect } from "react";

function App() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/service-worker.js")
        .then((registration) => {
          console.log("SW registered:", registration);
        })
        .catch((error) => {
          console.error("SW registration failed:", error);
        });
    }
  }, []);

  return <h1>My React Application</h1>;
}

export default App;
```

This is a basic example. A production application should use a proper asset caching strategy, handle failed network requests, and version its caches carefully.

# **3. Web Workers vs Service Workers**

This is a frequently asked senior React interview question.

| Feature              | Web Worker                       | Service Worker                                  |
| -------------------- | -------------------------------- | ----------------------------------------------- |
| Main purpose         | Background computation           | Network and offline management                  |
| Execution            | Separate worker thread           | Separate worker context                         |
| DOM access           | No                               | No                                              |
| React state access   | No direct access                 | No direct access                                |
| Communication        | `postMessage()`                  | `postMessage()` and clients                     |
| Lifecycle            | Usually tied to page/application | Browser-managed lifecycle                       |
| Network interception | No                               | Yes, through Fetch events                       |
| Offline support      | No built-in capability           | Yes, using Cache API                            |
| Push notifications   | No                               | Yes                                             |
| Background sync      | No                               | Yes, where supported                            |
| Multiple tabs        | Usually separate workers         | Can coordinate with multiple controlled clients |

# **4. Important React architecture scenario**

**Interviewer:** You are developing a financial dashboard in React. It processes millions of transactions, supports offline access, and must remain responsive. How would you design it?

**Senior developer answer:**

I would use both technologies because they solve different problems.

**React Application**

Dashboard · Charts · User interactions

**Web Worker**

Transaction calculations, filtering, aggregation

**Service Worker**

Static asset caching, offline fallback, network strategies

- Web Worker: Perform expensive calculations without freezing the UI.
- Service Worker: Cache static resources and selected application data for offline use.
- React: Display the results and manage UI interactions.
- Backend: Remain the source of truth for financial transactions and authorization.

**Security consideration:** Never treat cached financial data as fresh or authorized merely because it is available offline. Use user- and tenant-scoped cache policies, clear sensitive caches on logout or tenant switching, and avoid caching sensitive API responses by default.

# **5. Advanced interview questions**

Here are some questions worth preparing for a senior React interview:

1. Can Web Workers access `window`, `document`, or DOM elements?
2. What is the difference between `DedicatedWorker`, `SharedWorker`, and `ServiceWorker`?
3. How do Web Workers communicate with React components?
4. What is the difference between `postMessage()` and `SharedArrayBuffer`?
5. What happens if a Service Worker is updated while the application is open?
6. What is the difference between Cache API and browser HTTP cache?
7. Can Service Workers intercept API requests?
8. How would you implement offline-first architecture in React?
9. How do you prevent stale cached API data?
10. How would you handle Service Worker updates across multiple browser tabs?

## **6. Quick memory trick**

**Web Worker = Heavy processing**

Use when JavaScript calculations make the UI slow or unresponsive.

**Service Worker = Network control**

Use when you need offline support, caching, and push notifications.

**Interview one-liner:** Web Workers improve application responsiveness by moving CPU-intensive JavaScript off the main thread, whereas Service Workers enable offline capabilities and control network requests through a programmable proxy.

# **Web Workers & Service Workers – 10 Senior React Interview Answers**

These are senior-level answers with practical examples, browser behavior, and real-world React architecture considerations.

## **1. Can Web Workers access&#x20;**`window`**,&#x20;**`document`**, or DOM elements?**

**No. Web Workers cannot directly access the DOM or the browser's&#x20;**`window`**&#x20;object.**

A Web Worker executes in a separate worker context.

| API             | Main thread | Web Worker |
| --------------- | ----------- | ---------- |
| `window`        | Yes         | No         |
| `document`      | Yes         | No         |
| DOM elements    | Yes         | No         |
| `self`          | Yes         | Yes        |
| `fetch()`       | Yes         | Yes        |
| `setTimeout()`  | Yes         | Yes        |
| `localStorage`  | Yes         | No         |
| IndexedDB       | Yes         | Yes        |
| `postMessage()` | Yes         | Yes        |

Example:

```javascript
// worker.js

self.onmessage = (event) => {
  // This works
  const result = event.data * 2;

  self.postMessage(result);

  // These do not work in a Web Worker:
  // document.querySelector("h1");
  // window.alert("Hello");
};
```

**How do you update the DOM from a Web Worker?**

The worker sends the result to the main thread, and React updates the UI.

```javascript
// worker.js
self.onmessage = (event) => {
  const result = event.data * 2;
  self.postMessage(result);
};
```

```javascript
// React component
const [result, setResult] = useState(0);

worker.postMessage(100);

// Receive worker result
worker.onmessage = (event) => {
  setResult(event.data);
};
```

**Interview point:** A Web Worker handles computation; the main thread owns DOM manipulation and React rendering.

## **2. Difference between DedicatedWorker, SharedWorker, and ServiceWorker**

All three execute outside the page's main JavaScript thread, but their lifecycles and purposes differ.

**Dedicated Worker**

[Boosting React App Performance with Web Workers and Offloading Tasks | by Abhishek Pragada | Medium](https://images.openai.com/static-rsc-4/2aS-hKKZscvcFxVLFZbfysZrLtVwvSGBXPJmSqWRDV_txPdjRVuSxZVVatVXSW_F8yk_3oKQT_FH7mmfFf6wCC0E5OnB0jTyz3dD_Gq8XOwu8MC3NGwtpRqI6G23vrx0nNNosfn_mRLxE_5-lC1-gxCtuu0mbdpESVEnuSWrHSs?purpose=inline)

[medium.com](https://medium.com/%40abhi.venkata54/boosting-react-app-performance-with-web-workers-and-offloading-tasks-c45de476b707?utm_source=chatgpt.com)

Owned by one creating document or worker. Commonly used for heavy calculations.

**Shared Worker**

[javascript - What is shared worker? Different between worker vs shared worker? - Stack Overflow](https://images.openai.com/static-rsc-4/c_WAfXXw85w_iz7QpttzktR1RzjZzqFtaqdzRKXo7GGoQ9I6nhw5hMFI76cU_hUYugAQRnlP-90GD0m6HOxhK2h7_JZ880G-nxyURlI32UvskbSOo6sWiv1JWQ113pzx9pd4Bh3ynPxDp62m0oUEwZft4-Lm3JfN_6_8Lrcq42Y?purpose=inline)

[stackoverflow.com](https://stackoverflow.com/questions/42852213/what-is-shared-worker-different-between-worker-vs-shared-worker?utm_source=chatgpt.com)

Can be shared by multiple same-origin browsing contexts, subject to browser and storage partitioning rules.

**Service Worker**

[Técnicas comuns para criar aplicativos off-line  |  web.dev](https://images.openai.com/static-rsc-4/Ye2tnOeaEGXNdArulWrgtjkxb1GfQ24VDasm3QEQox2x3E7yEY5bYsKT9Siz4j5brnUqgcf_CN_xQpvcxJAIo0020Jai3kKcBnNYPMkksVqPlOnrkDi0a2szsqgI8qxxDiq7M_M5UXnRPAabq80SHSAljF_A3hQpit8C6zs8Ums?purpose=inline)

[web.dev](https://web.dev/articles/offline-cookbook?hl=pt-br\&utm_source=chatgpt.com)

Browser-managed worker that can intercept network requests and support offline experiences.

| Feature              | Dedicated           | Shared                 | Service                      |
| -------------------- | ------------------- | ---------------------- | ---------------------------- |
| Ownership            | One creator         | Multiple clients       | Browser-managed              |
| Communication        | Message channel     | Ports                  | Clients and message channels |
| DOM access           | No                  | No                     | No                           |
| Network interception | No                  | No                     | Yes                          |
| Offline support      | No built-in support | No built-in support    | Yes                          |
| Typical use          | Heavy calculations  | Cross-tab coordination | Caching and offline          |

Example creation:

```javascript
// Dedicated Worker
const worker = new Worker("./worker.js");

// Shared Worker
const shared = new SharedWorker("./shared.js");

// Service Worker
navigator.serviceWorker.register("/sw.js");
```

**Real-world selection:**

- Heavy financial calculations → Dedicated Worker.
- Sharing a coordination service across tabs → Shared Worker.
- Offline React application → Service Worker.

## **3. How do Web Workers communicate with React components?**

Web Workers communicate through asynchronous message passing.

The primary APIs are:

- `postMessage()` – sends data.
- `onmessage` / `addEventListener("message")` – receives data.
- `onerror` – handles worker errors.
- `terminate()` – immediately terminates a dedicated worker.

Architecture:

**React Component**

Sends input to worker

**Web Worker**

Processes data and returns result

**React State Update**

Displays result in UI

React example:

```javascript
import { useEffect, useRef, useState } from "react";

function Calculation() {
  const workerRef = useRef(null);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const worker = new Worker(
      new URL("./worker.js", import.meta.url),
      { type: "module" }
    );

    workerRef.current = worker;

    worker.onmessage = (event) => {
      setResult(event.data);
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  const calculate = () => {
    workerRef.current?.postMessage(1000000);
  };

  return (
    <>
      <button onClick={calculate}>Calculate</button>
      <p>Result: {result}</p>
    </>
  );
}
```

For production, add request IDs when multiple calculations can run concurrently. This prevents a late result from an earlier request from overwriting a newer result.

## **4. Difference between&#x20;**`postMessage()`**&#x20;and&#x20;**`SharedArrayBuffer`

This is an important advanced JavaScript interview question.

**postMessage:** Communicates by sending messages between threads. Data is normally structured-cloned, although transferable objects can move ownership without copying.

**SharedArrayBuffer:** Allows multiple threads to access the same underlying memory.

| Feature         | postMessage                      | SharedArrayBuffer                    |
| --------------- | -------------------------------- | ------------------------------------ |
| Communication   | Message passing                  | Shared memory                        |
| Data            | Structured-cloned or transferred | Shared buffer                        |
| Memory          | Usually separate copies          | Same memory                          |
| Synchronization | Message events                   | Atomics                              |
| Complexity      | Relatively simple                | More complex                         |
| Use case        | Normal worker communication      | High-performance parallel processing |

Example of `postMessage()`:

```javascript
// Main thread
worker.postMessage({
  amount: 1000
});

// Worker
self.onmessage = (event) => {
  self.postMessage(event.data.amount * 2);
};
```

Example of `SharedArrayBuffer`:

```javascript
// Main thread
const sharedBuffer = new SharedArrayBuffer(4);

const sharedArray = new Int32Array(sharedBuffer);

worker.postMessage(sharedBuffer);
```

```javascript
// Worker
self.onmessage = (event) => {
  const sharedArray = new Int32Array(event.data);

  Atomics.store(sharedArray, 0, 100);

  self.postMessage("Updated shared memory");
};
```

The main thread can read the same memory:

```javascript
console.log(Atomics.load(sharedArray, 0));
// 100
```

**Important:** SharedArrayBuffer generally requires a secure, cross-origin-isolated context, typically configured using:

- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Embedder-Policy: require-corp` or an appropriate `credentialless` configuration.

Use `postMessage()` for most React applications. Use SharedArrayBuffer only when shared-memory performance is genuinely required.

## **5. What happens if a Service Worker is updated while the application is open?**

A Service Worker update does not necessarily replace the currently active worker immediately.

The browser follows a lifecycle:

**Old Service Worker — Active**

Currently controlling open tabs

**New Service Worker — Installing**

Browser detects updated service-worker script

**Waiting**

Waits while the old worker still controls clients

**New Service Worker — Activated**

Takes control when the lifecycle allows it

### **Important lifecycle events**

| Event              | Purpose                                             |
| ------------------ | --------------------------------------------------- |
| `install`          | Prepare new worker and optionally precache assets   |
| `waiting`          | New worker waits for old clients to release control |
| `activate`         | New worker becomes active and can clean old caches  |
| `controllerchange` | Page's controlling Service Worker has changed       |

### **Example: Detect a new Service Worker**

```javascript
navigator.serviceWorker.register("/sw.js")
  .then((registration) => {
    registration.addEventListener("updatefound", () => {
      const newWorker = registration.installing;

      newWorker?.addEventListener("statechange", () => {
        if (newWorker.state === "installed") {
          if (navigator.serviceWorker.controller) {
            console.log("New version available");
          } else {
            console.log("App is available offline");
          }
        }
      });
    });
  });
```

### **What is&#x20;**`skipWaiting()`**?**

```javascript
self.skipWaiting();
```

It asks the newly installed worker to skip the waiting phase and activate sooner.

### **What is&#x20;**`clients.claim()`**?**

```javascript
self.clients.claim();
```

It allows an activated Service Worker to take control of eligible open clients.

**Senior architect consideration:** Do not automatically force an update without considering open tabs. The new worker may serve different JavaScript or cached assets while an old application instance is still running. This can cause version mismatches.

For business applications, I generally prefer a controlled update prompt:

> A new version is available. Refresh to update the application.

## **6. Difference between Cache API and browser HTTP cache**

Both cache resources, but they are controlled differently.

**Cache API:** A JavaScript-accessible storage API, commonly used by Service Workers to store request/response pairs.

**HTTP cache:** The browser's built-in caching mechanism that follows HTTP caching headers such as `Cache-Control`, `ETag`, and `Expires`.

| Feature            | Cache API                             | HTTP cache                                      |
| ------------------ | ------------------------------------- | ----------------------------------------------- |
| Managed by         | Application JavaScript                | Browser                                         |
| Storage            | Cache storage                         | Browser-managed cache                           |
| Control            | Explicit programmatic control         | HTTP caching rules                              |
| Cache expiration   | Application must implement policy     | HTTP headers                                    |
| Cache invalidation | Application deletes/replaces entries  | Browser follows validation and expiration rules |
| Offline support    | Can serve cached responses explicitly | Not a dependable offline application strategy   |
| Inspection         | Application and DevTools              | Browser DevTools                                |

### **Cache API example**

```javascript
const CACHE_NAME = "products-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll([
        "/",
        "/index.html",
        "/assets/app.js",
        "/assets/app.css",
      ])
    )
  );
});
```

Retrieve cached resources:

```javascript
const cache = await caches.open("products-v1");

const response = await cache.match("/index.html");
```

### **HTTP cache example**

```http
HTTP/1.1 200 OK
Cache-Control: public, max-age=3600
ETag: "product-v10"
```

The browser can reuse the response while fresh and revalidate it when necessary.

**Interview point:** Cache API gives application-level control over offline caching. HTTP cache automatically follows server-defined HTTP caching policies. They can coexist, so developers must avoid accidentally maintaining conflicting copies of the same resource.

## **7. Can Service Workers intercept API requests?**

**Yes. Service Workers can intercept eligible network requests made by controlled pages using the Fetch API.**

For example:

```javascript
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  if (
    url.pathname.startsWith("/api/products") &&
    event.request.method === "GET"
  ) {
    event.respondWith(
      fetch(event.request)
    );
  }
});
```

This example intercepts the request but simply forwards it to the network.

### **Example: Cache API response**

```javascript
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    url.pathname === "/api/products" &&
    request.method === "GET"
  ) {
    event.respondWith(
      caches.open("products-v1").then(async (cache) => {
        try {
          const response = await fetch(request);

          if (response.ok) {
            await cache.put(request, response.clone());
          }

          return response;
        } catch {
          const cached = await cache.match(request);

          if (cached) return cached;

          return new Response(
            JSON.stringify({
              message: "Offline and no cached products available",
            }),
            {
              status: 503,
              headers: {
                "Content-Type": "application/json",
              },
            }
          );
        }
      })
    );
  }
});
```

### **Important restrictions**

- The page must be within the Service Worker's scope and controlled by it for normal fetch interception.
- Service Workers require a secure context, usually HTTPS (localhost is treated as secure for development).
- Cross-origin requests are subject to CORS and browser security restrictions.
- Do not assume all requests, browser traffic, or requests from unrelated tabs are intercepted.
- Never cache sensitive API responses indiscriminately.

**Senior architect recommendation:** For authenticated financial or multi-tenant applications, I would generally use network-first or no-cache policies for sensitive API data rather than blindly caching every GET request.

## **8. How would you implement offline-first architecture in React?**

Imagine an e-commerce application where users should be able to:

- Open the application without internet.
- View previously loaded products.
- Browse saved information.
- Add items to a local cart.
- Synchronize eligible changes when the connection returns.

I would divide the architecture into four layers.

**React UI**

Loading · Offline indicator · Cached data

**Data layer**

TanStack Query / Redux Toolkit

**Service Worker**

Static assets and network strategies

**IndexedDB**

Persistent application data and pending operations

**Backend API**

Validation · Authorization · Synchronization

### **Step 1: Cache application shell**

Use a Service Worker to precache the HTML shell and versioned static assets.

### **Step 2: Cache application data**

Use IndexedDB for persistent application data.

For example:

```javascript
// Store product data in IndexedDB
await db.products.put({
  id: 101,
  name: "Laptop",
  price: 50000,
  updatedAt: Date.now(),
});
```

### **Step 3: Read locally when offline**

```javascript
async function getProducts() {
  try {
    const response = await fetch("/api/products");

    if (!response.ok) {
      throw new Error("API request failed");
    }

    const products = await response.json();

    await db.products.bulkPut(products);

    return products;
  } catch (error) {
    return db.products.toArray();
  }
}
```

### **Step 4: Synchronize pending operations**

When users perform eligible offline operations, store them in an IndexedDB outbox.

```javascript
async function saveOrderOffline(order) {
  await db.pendingOrders.add({
    ...order,
    syncStatus: "pending",
    createdAt: Date.now(),
  });
}
```

When connectivity returns, attempt synchronization:

```javascript
window.addEventListener("online", async () => {
  await syncPendingOrders();
});
```

The server should support idempotency keys to prevent duplicate order creation if a request succeeds on the server but the client never receives the response.

**Important:** The browser's `online` event is only a connectivity hint. It does not guarantee that your backend is reachable. Background Sync is also not universally supported, so keep a foreground retry mechanism.

## **9. How do you prevent stale cached data?**

This is particularly important in enterprise React applications.

Imagine:

- User opens the dashboard at 10 AM.
- Product information is cached.
- Administrator updates product information at 11 AM.
- User revisits the dashboard at 12 PM.
- Application displays old cached information.

We need a cache freshness strategy.

### **Five techniques**

**1. Cache versioning**

Use versioned cache names.

```javascript
const CACHE_NAME = "products-v3";
```

Delete older versions during Service Worker activation.

```javascript
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
});
```

**2. Network-first strategy**

Fetch fresh data from the server first. If the network fails, use cached data.

```javascript
async function networkFirst(request) {
  const cache = await caches.open("api-cache");

  try {
    const response = await fetch(request);

    if (response.ok) {
      await cache.put(request, response.clone());
    }

    return response;
  } catch {
    const cached = await cache.match(request);

    if (cached) return cached;

    throw new Error("No network or cached response");
  }
}
```

**3. Stale-while-revalidate**

Display cached data immediately while requesting fresh data in the background.

Useful for:

- Product catalogs
- News feeds
- Dashboard summaries
- Non-sensitive reference data

**4. TTL (Time To Live)**

Store the time at which data was cached.

```javascript
{
  "productId": 101,
  "name": "Laptop",
  "cachedAt": 1798260000000
}
```

Check freshness:

```javascript
function isCacheValid(cachedAt) {
  const FIVE_MINUTES = 5 * 60 * 1000;

  return Date.now() - cachedAt < FIVE_MINUTES;
}
```

**5. Server-side validation**

Use HTTP validators such as:

```http
ETag: "products-v12"
Cache-Control: no-cache
```

The browser or application can revalidate data with the server instead of blindly trusting an old response.

### **Strategy comparison**

| Strategy               | Behavior                     | Best use                         |
| ---------------------- | ---------------------------- | -------------------------------- |
| Cache-first            | Cache, then network fallback | Static assets                    |
| Network-first          | Network, then cache fallback | Frequently changing data         |
| Stale-while-revalidate | Show cache and refresh       | Non-sensitive read-only data     |
| Network-only           | Always request network       | Sensitive or highly dynamic data |
| Cache-only             | Use cache exclusively        | Offline-only resources           |

**Senior architect recommendation:** Use different caching strategies for different resource types. Never apply one global caching strategy to all API endpoints.

For multi-tenant applications, cache keys must include the authenticated user and tenant context where appropriate. Clear or isolate sensitive cached data during logout, account changes, and tenant switching.

## **10. How would you handle Service Worker updates across multiple browser tabs?**

This is a real-world enterprise application scenario.

Imagine:

- User opens the application in Tab A.
- User opens the same application in Tab B.
- A new deployment is released.
- Tab A detects the new Service Worker.
- Tab B is still using the old application version.

We need to prevent version mismatch between tabs.

### **Recommended architecture**

Use:

1. Service Worker lifecycle events.
2. `BroadcastChannel` for cross-tab communication.
3. A user-controlled update prompt.
4. `controllerchange` to detect controller replacement.
5. A coordinated reload strategy.

### **Step 1: Service Worker**

```javascript
// sw.js

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
```

### **Step 2: Detect new version in React**

```javascript
import { useEffect, useState } from "react";

function useServiceWorkerUpdate() {
  const [waitingWorker, setWaitingWorker] =
    useState(null);

  useEffect(() => {
    let registration;

    navigator.serviceWorker
      .register("/sw.js")
      .then((reg) => {
        registration = reg;

        if (reg.waiting) {
          setWaitingWorker(reg.waiting);
        }

        reg.addEventListener("updatefound", () => {
          const worker = reg.installing;

          worker?.addEventListener("statechange", () => {
            if (
              worker.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              setWaitingWorker(worker);
            }
          });
        });
      });

    return () => {
      registration?.removeEventListener(
        "updatefound",
        () => {}
      );
    };
  }, []);

  return waitingWorker;
}
```

### **Step 3: Ask user to update**

```javascript
function UpdateNotification() {
  const waitingWorker = useServiceWorkerUpdate();

  const updateApplication = () => {
    waitingWorker?.postMessage({
      type: "SKIP_WAITING",
    });
  };

  if (!waitingWorker) return null;

  return (
    <div>
      <p>A new application version is available.</p>

      <button onClick={updateApplication}>
        Update Application
      </button>
    </div>
  );
}
```

### **Step 4: Detect controller change**

```javascript
navigator.serviceWorker.addEventListener(
  "controllerchange",
  () => {
    window.location.reload();
  }
);
```

This is a simplified single-tab approach. In a multi-tab application, an unconditional reload can cause multiple reloads and inconsistent update behavior.

### **Step 5: Coordinate across tabs**

```javascript
const updateChannel = new BroadcastChannel(
  "app-update"
);

updateChannel.onmessage = (event) => {
  if (event.data?.type === "APP_UPDATE_READY") {
    console.log("New application version available");
  }

  if (event.data?.type === "APP_UPDATE_ACTIVATED") {
    window.location.reload();
  }
};
```

When the update is accepted, the coordinating tab can broadcast the decision:

```javascript
function activateUpdate(waitingWorker) {
  updateChannel.postMessage({
    type: "APP_UPDATE_ACTIVATED",
  });

  waitingWorker.postMessage({
    type: "SKIP_WAITING",
  });
}
```

For a production implementation, I would improve this by:

- Having tabs announce their application version and readiness.
- Electing one tab to coordinate the update.
- Ensuring only one reload is scheduled per tab.
- Handling tabs that are suspended or do not respond.
- Listening for `controllerchange` in each tab.
- Using a server-provided application build ID to detect incompatible versions.

**Important:** BroadcastChannel is coordination, not a guarantee that every tab received the message. Each tab must also handle Service Worker lifecycle events independently.

# **Final senior interview revision sheet**

| Question                             | Key answer                                                         |
| ------------------------------------ | ------------------------------------------------------------------ |
| 1. Can workers access DOM?           | No. Main thread handles DOM.                                       |
| 2. Dedicated vs Shared vs Service?   | Computation vs shared worker context vs network/offline lifecycle. |
| 3. Worker communication?             | `postMessage()` and message events.                                |
| 4. postMessage vs SharedArrayBuffer? | Message passing vs shared memory.                                  |
| 5. SW update?                        | Install → waiting → activate → control clients.                    |
| 6. Cache API vs HTTP cache?          | Programmatic caching vs browser HTTP caching.                      |
| 7. Can SW intercept APIs?            | Yes, eligible requests from controlled clients.                    |
| 8. Offline-first React?              | Service Worker + IndexedDB + synchronization.                      |
| 9. Prevent stale cache?              | Versioning, TTL, network validation, invalidation.                 |
| 10. Multi-tab updates?               | BroadcastChannel + lifecycle coordination + controlled reload.     |

## **Test your senior-level understanding**

**Senior React knowledge check**

5/5 answered

**1. You need to process 5 million records without freezing React. Which technology should you use?**

Service Worker

Dedicated Web Worker

Cache API

Incorrect

Answer: Dedicated Web Worker

A Dedicated Web Worker moves CPU-intensive computation off the main thread.

**2. Two tabs need to share a worker instance. Which worker is designed for this?**

Dedicated Worker

Shared Worker

Service Worker

Correct

Answer: Shared Worker

A Shared Worker can serve multiple eligible same-origin browsing contexts.

**3. A user switches tenants while a cached API response is pending. What is the safest approach?**

Display the response immediately

Validate tenant context and reject stale data

Only check the HTTP status

Incorrect

Answer: Validate tenant context and reject stale data

Tenant identity and context generation must match before data is accepted.

**4. A new Service Worker is waiting while old tabs remain open. What is the default lifecycle behavior?**

It immediately replaces the old worker

It waits until existing clients no longer block activation

It deletes all browser caches

Correct

Answer: It waits until existing clients no longer block activation

A waiting worker normally waits for the old active worker's controlled clients to be released.

**5. Which technology provides direct shared memory between workers?**

postMessage only

SharedArrayBuffer

Cache API

Correct

Answer: SharedArrayBuffer

SharedArrayBuffer allows multiple execution contexts to access shared memory, with synchronization using Atomics.

# **3 / 5 correct**

Try again

**My recommendation for senior React interviews:** Pay particular attention to Service Worker lifecycle, offline synchronization, cache invalidation, and multi-tab update coordination. These topics demonstrate architectural understanding beyond basic React hooks.
