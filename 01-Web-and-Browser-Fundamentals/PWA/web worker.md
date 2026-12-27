This is an important Senior React Developer interview question. Both **Web Workers and Service Workers** run JavaScript separately from the main browser thread, but they solve different problems.

## **1. What are Web Workers?**

A Web Worker allows us to execute JavaScript in a background thread without blocking the browser's main UI thread.

**Real-world React scenario:**

Imagine a banking dashboard that needs to process 100,000 transaction records.

If we perform heavy filtering, sorting or calculations directly on the main thread:

- The UI may freeze.
- Buttons may become unresponsive.
- Scrolling may become slow.
- INP (Interaction to Next Paint) may increase.

We can move the heavy computation to a Web Worker.

[Using Web Workers In Vue Applications | Devjavu](https://images.openai.com/static-rsc-4/vIubzcRe4ANLiV8J_tS6EiR0tpzn3ppdOsIwXhxPDXFx0XY1PffKLtYvpOhgmxTsS9teuXd6eEkJnAmEXcAnz4mN6tiPaAE4GqeuQhVVuBwEg4mZQVB8-jC4jEQH4fqEGGY9Ap238RphsV1U2yaO7Prw258YlLIjeRiLf3zoPYQ?purpose=inline)

[devjavu.space](https://devjavu.space/post/using-web-workers-vue-applications/?utm_source=chatgpt.com)

### **Example: Web Worker in React**

**Step 1: Create a worker file**

`transaction.worker.js`

```javascript
self.onmessage = (event) => {
  const transactions = event.data;

  // Heavy processing
  const filteredTransactions = transactions.filter(
    (transaction) => transaction.amount > 10000
  );

  self.postMessage(filteredTransactions);
};
```

**Step 2: Use the worker in React**

```javascript
import { useEffect, useRef, useState } from "react";

function TransactionDashboard({ transactions }) {
  const [result, setResult] = useState([]);
  const workerRef = useRef(null);

  useEffect(() => {
    const worker = new Worker(
      new URL("./transaction.worker.js", import.meta.url)
    );

    workerRef.current = worker;

    worker.onmessage = (event) => {
      setResult(event.data);
    };

    return () => {
      worker.terminate();
    };
  }, []);

  const processTransactions = () => {
    workerRef.current?.postMessage(transactions);
  };

  return (
    <div>
      <button onClick={processTransactions}>
        Process Transactions
      </button>

      <p>Filtered records: {result.length}</p>
    </div>
  );
}

export default TransactionDashboard;
```

**Execution flow:**

1. React creates a Web Worker.
2. Main thread sends transaction data using `postMessage()`.
3. Worker processes the records in the background.
4. Worker sends the result back using `postMessage()`.
5. React updates the UI using `setState`.
6. Worker is terminated when the component unmounts.

### **Where do we use Web Workers?**

- Large dataset filtering and sorting.
- Complex mathematical calculations.
- Data transformation.
- Parsing large JSON files.
- Image processing.
- Encryption and hashing operations.

Important: Workers cannot directly access the DOM or React state. Communication happens through messages. Structured cloning is used to transfer data, although transferable objects can avoid copying certain data.

## **2. What are Service Workers?**

A Service Worker is a background JavaScript script that acts as a programmable network proxy between the application and the network.

It helps us implement:

- Offline functionality.
- Caching API responses and static assets.
- Push notifications.
- Background synchronization (where supported).
- Progressive Web Applications (PWA).

**Real-world React scenario:**

Imagine a banking application where the user opens the dashboard but temporarily loses internet connectivity.

With a Service Worker:

- Previously cached application assets can still load.
- Previously cached, safe-to-display data may be available.
- The application can show an offline message.
- When connectivity returns, the application can attempt to refresh data.

[Understanding API Mocking - Part 3: Mock Service Worker | egghead.io](https://images.openai.com/static-rsc-4/7snfj6mU4BHGQ1K2pk6K08FLlGHXeyLsb7QpbuI0wEUQkPMbyNM2Igi5zqANhDSi9G2N17YKoi_QXSihPKQPnuiJlPYD-lpzTGM5kvSsLshw5tFKHG-1nF_ufiCvctK9WDSuMuUt5UBclEEo52LpmfHpJKXkhLAsWR5gh-c7KuE?purpose=inline)

[egghead.io](https://egghead.io/blog/understanding-api-mocking-mock-service-worker?utm_source=chatgpt.com)

### **Example: Service Worker**

**Step 1: Create&#x20;**`service-worker.js`

```javascript
const CACHE_NAME = "banking-app-v1";

const STATIC_ASSETS = [
  "/",
  "/index.html"
];

// Install event
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
});

// Activate event
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
});

// Fetch event
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});
```

**Step 2: Register the Service Worker in React**

For example, in `main.jsx`:

```javascript
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/service-worker.js")
      .then(() => console.log("Service Worker registered"))
      .catch((error) => console.error(error));
  });
}

ReactDOM.createRoot(
  document.getElementById("root")
).render(<App />);
```

**Execution flow:**

1. Browser registers the Service Worker.
2. Browser installs it.
3. Install event can cache static assets.
4. Activate event handles old cache cleanup.
5. Fetch event intercepts eligible network requests.
6. Service Worker decides whether to serve cached content or fetch from the network.

Note: The example uses a simple cache-first strategy. A production application needs careful cache versioning, navigation fallback handling, cache limits and appropriate update strategies.

## **3. Difference between Web Workers and Service Workers**

This is the most important comparison for interviews.

| Feature              | Web Worker                        | Service Worker                           |
| -------------------- | --------------------------------- | ---------------------------------------- |
| Main purpose         | Background computation            | Network handling and offline support     |
| Execution            | Separate background thread        | Separate worker context                  |
| DOM access           | No                                | No                                       |
| React state access   | No direct access                  | No direct access                         |
| Communication        | `postMessage()`                   | `postMessage()` and lifecycle events     |
| Lifetime             | Usually tied to its owning page   | Managed by browser, can stop and restart |
| Network interception | No                                | Yes, through Fetch events                |
| Offline support      | No built-in support               | Yes, through caching                     |
| Caching              | No built-in Cache API integration | Cache API available                      |
| Push notifications   | No                                | Yes                                      |
| Background sync      | No                                | Supported where available                |
| Typical use          | Heavy calculations                | PWA and offline functionality            |

## **4. Can we use both in the same React application?**

Absolutely!

Consider a banking dashboard:

**React Banking Application**

Main browser thread · UI rendering

**Web Worker**

Filter 100,000 transactions, calculate summaries and process large datasets.

**Service Worker**

Cache application assets, support offline access and handle network requests.

For example:

- Web Worker processes transaction records.
- Service Worker caches static application resources.
- React displays the processed results.

They solve different problems and can complement each other.

## **5. Important senior-level interview follow-up questions**

**Q1. Can Web Workers access the DOM?**

No. Web Workers run outside the main UI thread and cannot directly access `window` or DOM elements.

**Q2. Can Service Workers access the DOM?**

No. They also run in a worker context and communicate with pages through messaging.

**Q3. Does a Service Worker run continuously in the background?**

No. The browser can terminate it when it is idle and start it again when an event needs handling. Don't depend on it as a continuously running process.

**Q4. Can a Service Worker intercept API calls?**

Yes. It can intercept eligible requests through the `fetch` event and implement caching or network strategies.

**Q5. Can Web Workers improve React performance?**

Yes. They can move CPU-intensive operations away from the main thread, reducing UI blocking. They do not automatically improve performance if the work is small or message-transfer overhead is high.

**Q6. Are Service Workers supported on HTTP?**

Generally, Service Workers require a secure context (HTTPS). `localhost` is treated as secure for development.

**Q7. Can we store sensitive banking information in the Service Worker cache?**

We should avoid caching sensitive financial information, authentication responses or private customer data without a carefully reviewed security design. Cache storage is not a secure substitute for protected server-side storage.

## **6. Interview-ready answer**

Web Workers and Service Workers are both browser technologies that execute JavaScript outside the main UI thread, but their purposes are different.

Web Workers are mainly used for CPU-intensive tasks such as large dataset processing, filtering, sorting and complex calculations. They help prevent the main thread from becoming blocked and keep the React UI responsive.

Service Workers act as a network proxy between the application and the network. They are mainly used for caching, offline support, push notifications and building Progressive Web Applications.

For example, in a banking dashboard, I would use a Web Worker to process a large number of transaction records without blocking the UI, while a Service Worker could cache static application assets and provide controlled offline functionality.

Both communicate with the main application through messaging, and neither has direct DOM access.

## **7. Test your understanding**

**Senior React interview quiz**

**1. You need to filter 100,000 transaction records without freezing the React UI. What would you use?**

Service Worker

Web Worker

Context API

**2. Your React application must load cached assets when the user is offline. What would you use?**

Web Worker

Service Worker

useMemo

**3. Which worker can intercept network requests using a fetch event?**

Web Worker

Service Worker

Both

Check answers

**My recommendation:** For a senior interview, understand the Web Worker lifecycle, Service Worker lifecycle (`install`, `activate`, `fetch`), caching strategies (cache-first, network-first, stale-while-revalidate), and how to handle worker cleanup in React.

Let's understand these topics using a **Senior React Developer interview scenario: Banking Dashboard**.

We will cover four areas:

1. Web Worker lifecycle and communication.
2. Service Worker lifecycle: `install`, `activate`, `fetch`.
3. Caching strategies: Cache First, Network First, Stale While Revalidate.
4. Worker cleanup and memory management in React.

# **1. Web Worker lifecycle**

A Web Worker executes JavaScript in a separate thread, allowing CPU-intensive work to happen without blocking the main browser thread.

### **Web Worker lifecycle**

1. **Create Worker**

   Main thread creates a worker using `new Worker()`.
2. **Initialize Worker**

   Browser loads and executes the worker script.
3. **Send Message**

   Main thread sends data using `postMessage()`.
4. **Process Data**

   Worker performs background calculations.
5. **Return Result**

   Worker sends results using `self.postMessage()`.
6. **Terminate Worker**

   Main thread calls `worker.terminate()` when it is no longer needed.

### **Practical example: Process 100,000 transactions**

**Step 1: Create&#x20;**`transaction.worker.js`

```javascript
self.onmessage = (event) => {
  const transactions = event.data;

  const filtered = transactions.filter(
    (item) => item.amount > 10000
  );

  self.postMessage(filtered);
};
```

**Step 2: React component**

```typescript
import { useEffect, useRef, useState } from "react";

function TransactionDashboard({ transactions }) {
  const workerRef = useRef<Worker | null>(null);
  const [result, setResult] = useState([]);

  useEffect(() => {
    const worker = new Worker(
      new URL("./transaction.worker.js", import.meta.url),
      { type: "module" }
    );

    workerRef.current = worker;

    worker.onmessage = (event) => {
      setResult(event.data);
    };

    worker.onerror = (error) => {
      console.error("Worker error:", error);
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  const handleProcess = () => {
    workerRef.current?.postMessage(transactions);
  };

  return (
    <>
      <button onClick={handleProcess}>
        Process Transactions
      </button>

      <p>Filtered: {result.length}</p>
    </>
  );
}
```

### **Important interview points**

- `postMessage()` sends data between the main thread and worker.
- `onmessage` receives messages.
- `onerror` handles uncaught worker errors.
- `terminate()` immediately stops the worker.
- Workers cannot directly manipulate the DOM or React state.
- Worker communication typically uses structured cloning; transferable objects can reduce copying overhead.

### **Senior-level issue: What if the user clicks Process multiple times?**

Suppose the first transaction calculation is still running when the user submits another request.

You should identify each request so an old result cannot overwrite a newer result.

```javascript
// transaction.worker.js
self.onmessage = (event) => {
  const { requestId, transactions } = event.data;

  const filtered = transactions.filter(
    (item) => item.amount > 10000
  );

  self.postMessage({
    requestId,
    result: filtered
  });
};
```

In React:

```typescript
const requestIdRef = useRef(0);

worker.onmessage = (event) => {
  if (event.data.requestId === requestIdRef.current) {
    setResult(event.data.result);
  }
};

const handleProcess = () => {
  const requestId = ++requestIdRef.current;

  worker.postMessage({
    requestId,
    transactions
  });
};
```

This prevents stale responses from updating the UI. It doesn't cancel the old calculation; for actual cancellation, design a cancellation message or terminate and recreate the worker.

# **2. Service Worker lifecycle**

A Service Worker is different from a Web Worker. It acts as a programmable network proxy and can serve cached resources when the network is unavailable.

The main lifecycle has three important stages:

1. **Install**

   Browser downloads the Service Worker script and fires the `install` event. We typically cache essential application assets here.
2. **Activate**

   Fires when the worker becomes active. We typically clean up outdated caches here.
3. **Fetch**

   Fires when controlled pages make eligible network requests. We can intercept requests and apply caching strategies.

## **A. Install event**

**Purpose:** Prepare resources needed by the application.

```javascript
const CACHE_NAME = "banking-app-v1";

const STATIC_ASSETS = [
  "/",
  "/offline.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
});
```

Explanation:

- `caches.open()` creates or opens a cache.
- `cache.addAll()` downloads and stores the listed resources.
- `event.waitUntil()` tells the browser that installation depends on this asynchronous work.
- If a required resource fails to cache, installation can fail.

## **B. Activate event**

**Purpose:** Clean up old caches and prepare the new worker.

```javascript
const CACHE_NAME = "banking-app-v2";

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name.startsWith("banking-app-") &&
                            name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
});
```

Explanation:

Imagine the previous application used `banking-app-v1`, but a new release uses `banking-app-v2`.

During activation, we remove the old application cache while preserving unrelated caches.

**Important:** The new Service Worker may wait until existing pages controlled by the old worker are closed. This avoids abruptly changing the worker for open pages.

You may see these methods:

```javascript
self.skipWaiting();
```

This asks the waiting worker to activate without waiting for old clients to close.

```javascript
self.clients.claim();
```

This allows the active worker to take control of eligible existing pages.

Use these carefully because an old page and a new Service Worker may otherwise have incompatible assumptions about cached assets.

## **C. Fetch event**

**Purpose:** Intercept eligible requests and decide whether to use the cache or network.

```javascript
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});
```

Here, the worker first checks the cache. If the resource is not cached, it makes a network request.

This is a simple cache-first strategy.

# **3. Three important caching strategies**

This is a very common senior-level interview topic.

## **A. Cache First**

Best for static assets

**Flow:**

**Application requests resource**

**Check Cache**

**Cache HIT**

Return cached response

**Cache MISS**

Fetch from network

Example:

```javascript
async function cacheFirst(request) {
  const cached = await caches.match(request);

  if (cached) {
    return cached;
  }

  return fetch(request);
}
```

**Real-world use cases:**

- Logo images.
- Fonts.
- CSS files.
- JavaScript bundles.
- Static icons.

Advantages:

- Very fast when the cache has the resource.
- Can work offline for previously cached resources.

Disadvantage:

\- Cached content may become outdated unless you implement an update strategy.

## **B. Network First**

Best for frequently updated content

**Flow:**

**Application requests resource**

**Try Network First**

**Network Success**

Return response and update cache

**Network Failure**

Try cached response

Example:

```javascript
async function networkFirst(request) {
  try {
    const response = await fetch(request);

    if (response.ok) {
      const cache = await caches.open("banking-api-v1");
      await cache.put(request, response.clone());
    }

    return response;
  } catch (error) {
    const cached = await caches.match(request);

    if (cached) {
      return cached;
    }

    throw error;
  }
}
```

**Real-world use cases:**

- News feeds.
- Frequently updated content.
- Non-sensitive dashboard data where stale fallback is explicitly acceptable.

Advantages:

- Tries to return fresh data.
- Provides a fallback when the network is unavailable.

Disadvantage:

\- Slower when the network is slow or unavailable.

Important: This example falls back only on network errors, not HTTP 500 responses. A production strategy should define which HTTP responses are cacheable and whether particular server errors should trigger a fallback.

## **C. Stale While Revalidate**

Best for content that can tolerate slight staleness

This strategy immediately returns cached content if available while updating the cache in the background.

**Flow:**

**Application requests resource**

**Check Cache**

**Return cached**

Immediately display old content

**Fetch network**

Update cache in background

Next request can use the refreshed cache.

Example:

```javascript
async function staleWhileRevalidate(request) {
  const cache = await caches.open("banking-content-v1");

  const cachedResponse = await cache.match(request);

  const networkPromise = fetch(request).then(async (response) => {
    if (response.ok) {
      await cache.put(request, response.clone());
    }

    return response;
  });

  if (cachedResponse) {
    // Update cache without delaying cached response.
    networkPromise.catch(() => {});
    return cachedResponse;
  }

  return networkPromise;
}
```

**Real-world use cases:**

- Product images.
- News thumbnails.
- Public informational content.
- Non-sensitive content where displaying a slightly outdated version is acceptable.

Advantages:

- Fast response from cache.
- Refreshes cached content for future requests.

Disadvantage:

\- The current page may display stale content until the next request or explicit UI refresh.

## **D. Comparison of caching strategies**

| Strategy               | First checks      | Best suited for                              |
| ---------------------- | ----------------- | -------------------------------------------- |
| Cache First            | Cache             | Static assets                                |
| Network First          | Network           | Frequently updated data                      |
| Stale While Revalidate | Cache and network | Content where slight staleness is acceptable |

### **Which would I use in a banking application?**

| Resource                            | Strategy                                       |
| ----------------------------------- | ---------------------------------------------- |
| Logo, fonts, icons                  | Cache First                                    |
| CSS and versioned JS bundles        | Cache First                                    |
| Public announcements                | Stale While Revalidate                         |
| Non-sensitive dashboard information | Network First, if stale fallback is acceptable |
| Account balance                     | Network only                                   |
| Payment status                      | Network only, verified with backend            |

**Important security consideration:** Never blindly cache account balances, payment responses, authentication tokens or sensitive customer information. A cached financial response can be outdated or exposed to another user on a shared device. Financial data should have explicit freshness, authorization and privacy policies.

# **4. How to handle worker cleanup in React**

This is another important interview question.

Suppose a user opens the transaction dashboard, starts processing data and then navigates to another page.

If we don't clean up the Web Worker:

- Background processing may continue unnecessarily.
- Memory and CPU resources may be wasted.
- Old workers may send messages after the component is unmounted.
- Repeated component mounting can create multiple workers.

### **Correct approach: useEffect cleanup**

```typescript
import { useEffect, useRef, useState } from "react";

function TransactionDashboard() {
  const workerRef = useRef<Worker | null>(null);
  const [result, setResult] = useState([]);

  useEffect(() => {
    const worker = new Worker(
      new URL("./transaction.worker.js", import.meta.url),
      { type: "module" }
    );

    workerRef.current = worker;

    const handleMessage = (event: MessageEvent) => {
      setResult(event.data);
    };

    const handleError = (error: ErrorEvent) => {
      console.error("Worker failed:", error.message);
    };

    worker.addEventListener("message", handleMessage);
    worker.addEventListener("error", handleError);

    return () => {
      worker.removeEventListener("message", handleMessage);
      worker.removeEventListener("error", handleError);

      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  const processData = () => {
    workerRef.current?.postMessage({
      type: "PROCESS"
    });
  };

  return (
    <div>
      <button onClick={processData}>
        Process Transactions
      </button>

      <p>Results: {result.length}</p>
    </div>
  );
}
```

### **What is happening?**

1. `useEffect` creates the worker after the component mounts.
2. `useRef` stores the worker instance without triggering re-renders.
3. Event listeners receive worker messages and errors.
4. When the component unmounts, React executes the cleanup function.
5. We remove event listeners and call `terminate()`.

### **Important: React Strict Mode**

In React development mode, Strict Mode can run an additional setup and cleanup cycle to detect unsafe effects.

So you may see:

```plaintext
Create Worker
Terminate Worker
Create Worker
```

This is expected in development. Your cleanup must be correct and safe to run more than once.

### **What about Service Worker cleanup?**

This is where many candidates make a mistake.

**You generally should not unregister a Service Worker when a React component unmounts.**

Why?

A Service Worker belongs to the origin/application scope, not an individual React component.

Register it once at the application entry point:

```javascript
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/service-worker.js")
      .catch(console.error);
  });
}
```

The browser manages its lifecycle.

If you call:

```javascript
navigator.serviceWorker.getRegistrations()
  .then((registrations) => {
    registrations.forEach((registration) => {
      registration.unregister();
    });
  });
```

You unregister Service Workers for the matching registrations, which can break offline functionality and other pages using them.

Use `unregister()` only when deliberately removing the PWA or during a controlled migration, not during ordinary React component cleanup.

# **5. Common senior-level mistakes**

| Mistake                                            | Correct approach                                             |
| -------------------------------------------------- | ------------------------------------------------------------ |
| Creating a new worker on every button click        | Create it in an effect or manage it through a worker service |
| Not terminating Web Workers                        | Call `terminate()` during cleanup                            |
| Updating state from stale worker responses         | Use request IDs                                              |
| Registering Service Workers repeatedly             | Centralize registration                                      |
| Unregistering Service Workers on component unmount | Let the browser manage their lifecycle                       |
| Caching all API responses                          | Cache only explicitly approved resources                     |
| Using cache-first for live account balances        | Fetch fresh, authorized data from the server                 |
| Assuming Service Workers run continuously          | Design for termination and restart                           |

# **6. Production-level Service Worker example**

A useful improvement to stale-while-revalidate is to use `event.waitUntil()` so the browser knows about the background cache update.

```javascript
self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (
    request.method !== "GET" ||
    new URL(request.url).origin !== self.location.origin
  ) {
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open("public-content-v1");
    const cached = await cache.match(request);

    const refresh = fetch(request).then(async (response) => {
      if (response.ok && response.type === "basic") {
        await cache.put(request, response.clone());
      }
      return response;
    });

    if (cached) {
      event.waitUntil(refresh.catch(() => {}));
      return cached;
    }

    return refresh;
  })());
});
```

This example is intentionally restricted to same-origin GET requests. In production, also define cache expiration, storage limits, content-specific rules and update handling.

# **7. Interview-ready answer**

I understand the lifecycle and practical usage of both Web Workers and Service Workers.

For Web Workers, I create a worker using the Worker API, communicate with it through postMessage, receive results through message events and terminate it when it is no longer required.

In React, I generally manage the worker instance using useRef and initialize it inside useEffect. I use the cleanup function to remove event listeners and terminate the worker when the component unmounts.

For Service Workers, I understand three important lifecycle events: install, activate and fetch.

During installation, I cache essential application resources. During activation, I clean up outdated caches. During fetch, I intercept eligible requests and decide whether to serve cached content or retrieve fresh data from the network.

I understand three common caching strategies: cache-first for static assets, network-first for frequently updated information, and stale-while-revalidate when fast responses are important and slightly outdated content is acceptable.

In a banking application, I would use Web Workers for heavy transaction processing and Service Workers for static asset caching and controlled offline functionality. I would avoid caching sensitive financial information without explicit security and freshness requirements.

## **8. Test yourself – Senior React interview**

**Interview practice**

0/5 answered

**1. A user navigates away while a Web Worker is processing 100,000 transactions. What should you do?**

Ignore it

Terminate the worker during cleanup

Unregister the Service Worker

**2. Which Service Worker lifecycle event is used to delete old caches?**

install

activate

fetch

**3. Which caching strategy returns cached content immediately and refreshes it in the background?**

Cache First

Network First

Stale While Revalidate

**4. Should you unregister a Service Worker when a React component unmounts?**

Yes, always

No, browser manages its lifecycle

Only in production

**5. Which approach is safest for displaying a live account balance?**

Cache First

Stale While Revalidate

Fetch fresh authorized data from the server

Submit answers

**Next senior-level topic worth preparing:** How to build a PWA in React using Workbox, including precaching, runtime caching, cache expiration, offline fallback and Service Worker update management.

# **How to build a PWA in React using Workbox**

Let's build a practical **React + TypeScript Banking Dashboard PWA** using Vite and Workbox.

A Progressive Web App (PWA) allows a web application to provide app-like capabilities, such as:

- Installing the application on a device.
- Loading previously cached resources.
- Supporting selected offline functionality.
- Updating application assets in the background.
- Providing a faster repeat-visit experience.

**Workbox** is a collection of libraries from Google that simplifies Service Worker development, caching and offline functionality.

## **1. Understand the architecture**

**React Banking Dashboard**

UI · Routes · API calls

**Service Worker + Workbox**

Request interception · Caching strategies

**Cache Storage**

Precached and runtime resources

**Network**

API and server responses

We will implement six important features:

1. PWA setup.
2. Precaching.
3. Runtime caching.
4. Cache expiration.
5. Offline fallback.
6. Service Worker update management.

## **2. Create a React application**

Create a Vite React TypeScript project:

```bash
npm create vite@latest banking-pwa -- --template react-ts

cd banking-pwa

npm install
```

Install the Vite PWA plugin:

```bash
npm install -D vite-plugin-pwa
```

The plugin integrates Workbox with Vite and can generate a production Service Worker.

## **3. Configure PWA and Workbox**

There are two ways to configure Workbox:

| Mode             | Purpose                                                                      |
| ---------------- | ---------------------------------------------------------------------------- |
| `generateSW`     | Workbox generates the Service Worker automatically.                          |
| `injectManifest` | You write your own Service Worker and Workbox injects the precache manifest. |

For this exercise, I recommend `injectManifest`, because we want to understand and control the caching strategies, offline fallback and update behavior.

Install the Workbox dependencies:

```bash
npm install -D \
  workbox-precaching \
  workbox-routing \
  workbox-strategies \
  workbox-expiration \
  workbox-cacheable-response \
  workbox-window
```

### **Configure&#x20;**`vite.config.ts`

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      strategies: "injectManifest",
      srcDir: "src",
      filename: "sw.ts",
      registerType: "prompt",

      includeAssets: [
        "offline.html",
        "icons/icon-192.png",
        "icons/icon-512.png"
      ],

      manifest: {
        name: "Banking Dashboard",
        short_name: "Banking",
        description: "Banking dashboard PWA",
        theme_color: "#1e40af",
        background_color: "#ffffff",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "/icons/icon-192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "/icons/icon-512.png",
            sizes: "512x512",
            type: "image/png"
          }
        ]
      },

      injectManifest: {
        globPatterns: [
          "**/*.{js,css,html,ico,png,svg,webp,woff2}"
        ]
      }
    })
  ]
});
```

Create these public assets:

```plaintext
public/
  offline.html
  icons/
    icon-192.png
    icon-512.png
```

The icon files should be actual image files of the specified dimensions.

## **4. Precaching using Workbox**

**What is precaching?**

Precaching means downloading important application assets during Service Worker installation so they are available during future visits, including offline visits.

For example:

- React JavaScript bundles.
- CSS files.
- Application entry HTML.
- Application icons.
- Offline fallback page.

Create `src/sw.ts`:

```typescript
/// <reference lib="webworker" />

import {
  precacheAndRoute,
  cleanupOutdatedCaches,
  matchPrecache
} from "workbox-precaching";

import type { PrecacheEntry } from "workbox-precaching";

declare let self: ServiceWorkerGlobalScope & {
  __WB_MANIFEST: Array<string | PrecacheEntry>;
};

// Precache build assets
precacheAndRoute(self.__WB_MANIFEST);

// Clean old Workbox precache entries
cleanupOutdatedCaches();
```

**How does it work?**

1. Vite builds the React application.
2. Workbox creates a manifest containing generated asset URLs and revision information.
3. The manifest is injected into the Service Worker.
4. `precacheAndRoute()` downloads and caches those assets.
5. When the application requests a precached asset, Workbox can serve it from the cache.

For example:

```plaintext
index.html
assets/index-a82fd.js
assets/index-b71cd.css
icons/icon-192.png
offline.html
```

The hashed filenames and revisions help Workbox identify updated assets.

Reference: [Workbox injectManifest guide](https://github.com/vite-pwa/vite-plugin-pwa/blob/main/docs/guide/inject-manifest.md?utm_source=chatgpt.com).

## **5. Runtime caching using Workbox**

**What is runtime caching?**

Unlike precaching, runtime caching stores resources when the application requests them.

For example, when a user opens a dashboard, the browser may request:

- Product images.
- Public announcements.
- Fonts.
- Other approved API resources.

We can define different strategies for different resource types.

Add these imports to `src/sw.ts`:

```typescript
import { registerRoute, setCatchHandler } from "workbox-routing";

import {
  CacheFirst,
  NetworkFirst,
  StaleWhileRevalidate
} from "workbox-strategies";

import { ExpirationPlugin } from "workbox-expiration";

import { CacheableResponsePlugin } from "workbox-cacheable-response";
```

### **A. Cache First – Images**

```typescript
registerRoute(
  ({ request }) => request.destination === "image",

  new CacheFirst({
    cacheName: "banking-images",

    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200]
      }),

      new ExpirationPlugin({
        maxEntries: 100,
        maxAgeSeconds: 30 * 24 * 60 * 60,
        purgeOnQuotaError: true
      })
    ]
  })
);
```

Explanation:

- Checks cache first.
- Fetches from the network if not found.
- Stores successful responses.
- Keeps a maximum of 100 entries.
- Expires entries after 30 days.

### **B. Network First – Public API**

```typescript
registerRoute(
  ({ url, request }) =>
    url.origin === self.location.origin &&
    url.pathname === "/api/public/announcements" &&
    request.method === "GET",

  new NetworkFirst({
    cacheName: "public-announcements",

    networkTimeoutSeconds: 3,

    plugins: [
      new CacheableResponsePlugin({
        statuses: [200]
      }),

      new ExpirationPlugin({
        maxEntries: 20,
        maxAgeSeconds: 60 * 60
      })
    ]
  })
);
```

Explanation:

- Tries the network first.
- If the network takes too long or fails, it can use a cached response.
- Keeps at most 20 entries.
- Limits the cache age to one hour.

We deliberately use a public announcements endpoint rather than a customer-specific account API.

### **C. Stale While Revalidate – Fonts**

```typescript
registerRoute(
  ({ request }) =>
    request.destination === "font",

  new StaleWhileRevalidate({
    cacheName: "banking-fonts",

    plugins: [
      new ExpirationPlugin({
        maxEntries: 20,
        maxAgeSeconds: 30 * 24 * 60 * 60
      })
    ]
  })
);
```

Explanation:

- Returns cached font resources immediately when available.
- Fetches the latest resource in the background.
- Updates the cache for subsequent requests.

## **6. Cache expiration – how do we prevent unlimited cache growth?**

This is an important production concern.

Imagine users browse hundreds of product images and announcements. Without cache management, storage can grow unnecessarily.

Workbox provides `ExpirationPlugin`.

```typescript
new ExpirationPlugin({
  maxEntries: 50,
  maxAgeSeconds: 24 * 60 * 60,
  purgeOnQuotaError: true
});
```

| Configuration       | Meaning                                            |
| ------------------- | -------------------------------------------------- |
| `maxEntries: 50`    | Keep at most 50 cache entries                      |
| `maxAgeSeconds`     | Expire entries after 24 hours                      |
| `purgeOnQuotaError` | Allow cache cleanup when storage quota is exceeded |

You can configure different expiration policies for each cache.

**Senior-level point:** Cache expiration is not a replacement for security or data freshness rules. The browser may also evict stored data under storage pressure. Never treat Cache Storage as permanent storage.

## **7. Offline fallback**

Suppose the user opens the banking application and internet connectivity is lost.

We want to display a meaningful offline page rather than a browser network error.

Add this to `src/sw.ts`, after the precaching setup and route registrations:

```typescript
// Handle page navigation requests
registerRoute(
  ({ request }) => request.mode === "navigate",

  new NetworkFirst({
    cacheName: "banking-pages",
    networkTimeoutSeconds: 3,

    plugins: [
      new ExpirationPlugin({
        maxEntries: 10,
        maxAgeSeconds: 24 * 60 * 60
      })
    ]
  })
);

// Fallback when a routed request fails
setCatchHandler(async ({ request }) => {
  if (request.mode === "navigate") {
    const offlinePage = await matchPrecache("/offline.html");

    if (offlinePage) {
      return offlinePage;
    }
  }

  return Response.error();
});
```

Create `public/offline.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>You're Offline</title>
</head>
<body>
  <h1>You're currently offline</h1>
  <p>Please check your internet connection.</p>
  <p>Your banking information may not be up to date.</p>
  <button onclick="location.reload()">Try Again</button>
</body>
</html>
```

**Execution flow:**

1. User opens the application.
2. Service Worker attempts the network request.
3. If the network fails, Workbox checks its cached response.
4. If there is no cached page, the catch handler returns `offline.html`.
5. User sees a meaningful offline message.

Important: This is a navigation fallback, not a general fallback for every API request. Your React application should separately handle API errors and display appropriate offline states.

# **8. Service Worker update management**

This is one of the most important PWA interview topics.

Imagine:

- Version 1 of the banking application is installed.
- You deploy Version 2.
- A user still has Version 1 open in their browser.

How do we update the application without unexpectedly disrupting the user?

There are two common strategies.

**Strategy 1: Prompt for update**

Recommended for banking applications

1. Browser detects a new Service Worker.
2. New worker installs and waits.
3. React displays an update notification.
4. User completes important work and clicks Update.
5. New worker activates and page reloads.

**Strategy 2: Automatic update**

Suitable for less disruptive applications

1. New Service Worker is installed.
2. It skips the waiting stage.
3. It claims eligible clients.
4. Application reloads automatically.

For banking applications, I would generally prefer a user-controlled update because automatically reloading during a payment or transaction could disrupt the user's workflow.

### **Implement prompt-based updates in React**

Install the Workbox window integration:

```bash
npm install -D workbox-window
```

Create `src/ReloadPrompt.tsx`:

```typescript
import { useRegisterSW } from "virtual:pwa-register/react";

export default function ReloadPrompt() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker
  } = useRegisterSW({
    immediate: true
  });

  const close = () => {
    setOfflineReady(false);
    setNeedRefresh(false);
  };

  if (!offlineReady && !needRefresh) {
    return null;
  }

  return (
    <div className="pwa-notification">
      {offlineReady && (
        <p>Application is ready to work offline.</p>
      )}

      {needRefresh && (
        <>
          <p>A new version is available.</p>

          <button onClick={() => updateServiceWorker(true)}>
            Update now
          </button>

          <button onClick={close}>
            Later
          </button>
        </>
      )}

      {offlineReady && (
        <button onClick={close}>Close</button>
      )}
    </div>
  );
}
```

Add it to your application:

```typescript
import ReloadPrompt from "./ReloadPrompt";

function App() {
  return (
    <>
      <ReloadPrompt />
      {/* Your application routes */}
    </>
  );
}

export default App;
```

**What does&#x20;**`updateServiceWorker(true)`**&#x20;do?**

It tells the waiting Service Worker to activate and reloads the page so the application can use the new version.

The `Later` button dismisses the notification; the new worker remains waiting.

Reference: [Vite PWA React integration](https://github.com/vite-pwa/vite-plugin-pwa/blob/main/docs/frameworks/react.md?utm_source=chatgpt.com).

## **9. Complete project structure**

Your final project can look like this:

```plaintext
banking-pwa/
│
├── public/
│   ├── offline.html
│   └── icons/
│       ├── icon-192.png
│       └── icon-512.png
│
├── src/
│   ├── components/
│   │   └── ReloadPrompt.tsx
│   │
│   ├── features/
│   │   ├── accounts/
│   │   ├── transactions/
│   │   └── payments/
│   │
│   ├── sw.ts
│   ├── App.tsx
│   └── main.tsx
│
├── vite.config.ts
└── package.json
```

### **Final&#x20;**`src/sw.ts`**&#x20;execution order**

Your complete Service Worker should follow this order:

```typescript
// 1. Import Workbox modules
import {
  precacheAndRoute,
  cleanupOutdatedCaches,
  matchPrecache
} from "workbox-precaching";

import { registerRoute, setCatchHandler } from "workbox-routing";

import {
  CacheFirst,
  NetworkFirst,
  StaleWhileRevalidate
} from "workbox-strategies";

import { ExpirationPlugin } from "workbox-expiration";

import { CacheableResponsePlugin } from "workbox-cacheable-response";

import type { PrecacheEntry } from "workbox-precaching";

declare let self: ServiceWorkerGlobalScope & {
  __WB_MANIFEST: Array<string | PrecacheEntry>;
};

// 2. Precache build assets
precacheAndRoute(self.__WB_MANIFEST);

cleanupOutdatedCaches();

// 3. Cache images
registerRoute(
  ({ request }) => request.destination === "image",
  new CacheFirst({
    cacheName: "banking-images",
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 100,
        maxAgeSeconds: 30 * 24 * 60 * 60
      })
    ]
  })
);

// 4. Cache public announcements
registerRoute(
  ({ url, request }) =>
    url.origin === self.location.origin &&
    url.pathname === "/api/public/announcements" &&
    request.method === "GET",
  new NetworkFirst({
    cacheName: "public-announcements",
    networkTimeoutSeconds: 3,
    plugins: [
      new CacheableResponsePlugin({ statuses: [200] }),
      new ExpirationPlugin({
        maxEntries: 20,
        maxAgeSeconds: 60 * 60
      })
    ]
  })
);

// 5. Cache fonts
registerRoute(
  ({ request }) => request.destination === "font",
  new StaleWhileRevalidate({
    cacheName: "banking-fonts",
    plugins: [
      new ExpirationPlugin({
        maxEntries: 20,
        maxAgeSeconds: 30 * 24 * 60 * 60
      })
    ]
  })
);

// 6. Navigation fallback
registerRoute(
  ({ request }) => request.mode === "navigate",
  new NetworkFirst({
    cacheName: "banking-pages",
    networkTimeoutSeconds: 3,
    plugins: [
      new ExpirationPlugin({
        maxEntries: 10,
        maxAgeSeconds: 24 * 60 * 60
      })
    ]
  })
);

// 7. Offline fallback
setCatchHandler(async ({ request }) => {
  if (request.mode === "navigate") {
    return (await matchPrecache("/offline.html")) ??
      Response.error();
  }

  return Response.error();
});
```

This is an illustrative baseline. Before production, test route matching, API response freshness, cache limits, authentication behavior and deployment paths.

## **10. How to test your PWA**

Build the application:

```bash
npm run build
npm run preview
```

Open Chrome DevTools.

[Desvendando os service workers: ciclo de vida e atualização | Alura](https://images.openai.com/static-rsc-4/ZjxO7SxNiTveWfdsckc0HhzkZIFgn0SDuO2SHsgssnMgh6vC5Dkw8j7n070fgsy5FqngUYA56zEOpihcVWfLRQJyl2FerqjNdj5d8RYn6yT0TAx1-oLp_JnJupe6RwOUA7JK-kM4fnq_KqCjytE2N8ej6N4MzTIcIETLQGjMKpA?purpose=inline)

[How To Create A PWA With JavaScript - DEV Community](https://images.openai.com/static-rsc-4/QiU-jYaYk3IfoyoT_2ibb23pQsmQ9T-9mwzC9Fxmdn1CDmX3txwKDbVbSZDdAgE7szR6rQfF0Ffu8dDXaSQQnsDbQ_Z1D_t6yCUN06n6cXTgKTD3tzzxUPpMN1D3ql1lz80gci8PiWDAYBbZ38Hp2YvH4LDDRnLEbAicXh8PMZ0?purpose=inline)

[Chapter 24 {shinyMobile} and PWA | Outstanding User Interfaces with Shiny](https://images.openai.com/static-rsc-4/v1IZgcEnFtr98heUz96MXwDDKWn2j0EAMWYoGYGtYNyw8j28YuihwBGddsRthspgq88emfUE2JSwCz62H14ZKF7waBEnxEi6pvOQOXynGKl1UKuEQM6-wMRJA0sOvWEPljwyUbyoRf3CTqp627dEuMG0Unf6dk2bVCzxicDQtBo?purpose=inline)

7

| Test             | What to verify                                     |
| ---------------- | -------------------------------------------------- |
| Service Worker   | Registered and activated                           |
| Precache         | JS, CSS, HTML and icons cached                     |
| Runtime cache    | Images and fonts stored after requests             |
| Cache expiration | Old entries are removed                            |
| Offline mode     | Offline page appears when navigation fails         |
| Update           | New version triggers update notification           |
| Performance      | Repeat visits load efficiently                     |
| Security         | Private financial data isn't exposed through cache |

Use Chrome DevTools:

1. Open **Application → Service Workers**.
2. Check the registered worker.
3. Open **Application → Cache Storage**.
4. Inspect precached and runtime caches.
5. Open **Network → Offline** to simulate network loss.
6. Deploy a new build and verify update behavior.

Note: Test the production build because Service Worker behavior in Vite development mode is different unless explicitly enabled.

## **11. Senior React interview questions**

These are the follow-up questions I would prepare:

1. What is the difference between precaching and runtime caching?
2. What happens if precaching fails during Service Worker installation?
3. How does Workbox identify changed files?
4. How do you prevent unlimited cache growth?
5. What happens if a user has an old application version open?
6. How do you handle a Service Worker update without interrupting an ongoing payment?
7. What is the difference between `skipWaiting()` and `clientsClaim()`?
8. How do you handle offline API requests?
9. How do you prevent sensitive API responses from being cached?
10. How would you debug a PWA that keeps displaying old JavaScript after deployment?

## **12. Interview-ready answer**

In a React application, I can implement PWA functionality using Workbox with the vite-plugin-pwa package.

I use precaching for essential application assets such as JavaScript bundles, CSS, HTML and icons, so the application can load during subsequent visits even when offline.

For runtime caching, I choose strategies depending on the resource. For example, Cache First for static images, Network First for approved frequently updated public data, and Stale While Revalidate for content where slightly outdated data is acceptable.

I use Workbox's ExpirationPlugin to control cache size and expiration. I also configure an offline fallback page to provide a meaningful experience when navigation requests fail.

For Service Worker updates, I prefer a prompt-based approach in financial applications. The user can finish important operations before refreshing to the latest application version.

I also ensure that sensitive financial information and authentication data are not blindly cached.

**Important production distinction:** A PWA does not make a banking application fully usable offline. Payments, account balances and other sensitive operations still require server-side authorization and fresh backend verification.

### **Official documentation**

- [Vite PWA – React integration](https://github.com/vite-pwa/vite-plugin-pwa/blob/main/docs/frameworks/react.md?utm_source=chatgpt.com)
- [Vite PWA – injectManifest](https://github.com/vite-pwa/vite-plugin-pwa/blob/main/docs/guide/inject-manifest.md?utm_source=chatgpt.com)
- [Workbox – generateSW and caching](https://github.com/vite-pwa/vite-plugin-pwa/blob/main/docs/workbox/generate-sw.md?utm_source=chatgpt.com)
- [Google – Workbox offline fallback tutorial](https://web.dev/codelabs/pwa-training/pwa2-working_with_workbox?utm_source=chatgpt.com)

**Suggested next exercise:** Build this PWA yourself and demonstrate three scenarios: first visit with internet, repeat visit without internet, and deployment of a new version while the previous version is open.

# **Senior React interview: PWA and Workbox**

These questions test whether you understand not only Workbox configuration, but also Service Worker lifecycle, cache consistency, deployment risks and financial-application security.

## **1. What is the difference between precaching and runtime caching?**

| Precaching                                                | Runtime caching                                                                       |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Assets are cached during Service Worker installation.     | Resources are cached when the application requests them.                              |
| Usually used for essential application assets.            | Used for resources fetched dynamically.                                               |
| Workbox uses a generated precache manifest.               | Workbox uses registered routes and caching strategies.                                |
| Supports reliable app loading offline after installation. | Supports offline access to previously requested resources, depending on the strategy. |

**Example:**

- Precaching: HTML, JavaScript bundles, CSS, icons and offline page.
- Runtime caching: images, fonts and approved public announcements.

```typescript
import { precacheAndRoute } from "workbox-precaching";

precacheAndRoute(self.__WB_MANIFEST);
```

Runtime caching example:

```typescript
import { registerRoute } from "workbox-routing";
import { CacheFirst } from "workbox-strategies";

registerRoute(
  ({ request }) => request.destination === "image",
  new CacheFirst({
    cacheName: "images"
  })
);
```

**Interview answer:** Precaching makes essential assets available before they are requested, while runtime caching stores resources as users access them. I use precaching for application-shell assets and runtime caching for dynamic resources based on their freshness and security requirements.

## **2. What happens if precaching fails during Service Worker installation?**

If a required precache operation fails, the installation generally fails.

Consequences:

1. The new Service Worker does not become active.
2. The previous active Service Worker continues controlling existing pages.
3. The browser does not activate the incomplete new worker.
4. The application may continue using its previous cached version.

Workbox precaching treats the installation as a unit: a failed required precache entry prevents successful installation.

**Example:** If the deployment references a JavaScript bundle that returns 404, the new worker may fail to install.

**How I handle it:**

- Verify that all precache URLs exist.
- Check deployment and CDN configuration.
- Ensure deployment does not delete assets still referenced by older application versions.
- Inspect Service Worker installation errors in browser DevTools.

## **3. How does Workbox identify changed files?**

Workbox uses a precache manifest containing asset URLs and revision information.

Example:

```javascript
[
  {
    url: "/assets/index.js",
    revision: "abc123"
  },
  {
    url: "/assets/index.css",
    revision: "xyz789"
  }
]
```

During a new installation, Workbox compares the incoming manifest with the existing precache entries.

- Same URL and revision: existing cached response can be reused.
- Changed revision: Workbox fetches and caches the updated resource.
- New URL: Workbox fetches and caches the new resource.
- Removed entry: obsolete precache entries can be cleaned up.

With Vite and `vite-plugin-pwa`, the build process generates the manifest and injects it into the custom Service Worker when using `injectManifest`.

**Senior-level point:** Hashed filenames such as `index.a1b2c3.js` also help with cache busting because changed content normally produces a new URL.

## **4. How do you prevent unlimited cache growth?**

I use Workbox's `ExpirationPlugin` to limit cache entries and their age.

```typescript
import { CacheFirst } from "workbox-strategies";
import { ExpirationPlugin } from "workbox-expiration";

const imageStrategy = new CacheFirst({
  cacheName: "images",
  plugins: [
    new ExpirationPlugin({
      maxEntries: 100,
      maxAgeSeconds: 30 * 24 * 60 * 60,
      purgeOnQuotaError: true
    })
  ]
});
```

This configuration:

- Limits the cache to 100 entries.
- Expires entries after 30 days.
- Allows Workbox to purge the cache if storage quota pressure occurs.

I also:

- Use separate cache names for different resource types.
- Remove obsolete precache entries.
- Avoid caching unnecessary API responses.
- Monitor browser storage usage.

**Important:** Browser storage can be evicted by the browser. Cache Storage should never be treated as permanent storage.

## **5. What happens if a user has an old application version open?**

Suppose a user opened version 1 of a banking application. Meanwhile, version 2 is deployed.

The old page may continue running version 1 because its JavaScript is already loaded in memory. Installing a new Service Worker does not automatically replace the JavaScript currently executing in that page.

Potential problems:

- Old frontend code may call outdated APIs.
- New backend responses may have a different structure.
- Old and new application versions may temporarily coexist.
- Users may see inconsistent behavior if old assets are deleted too early.

**How I handle it:**

1. Keep backward compatibility between frontend and backend during deployment.
2. Retain old hashed assets while older clients may still need them.
3. Detect a waiting Service Worker.
4. Notify users that an update is available.
5. Reload at a safe point after the user accepts.

## **6. How do you handle a Service Worker update without interrupting an ongoing payment?**

In a banking application, I prefer a prompt-based update strategy instead of automatically refreshing the page.

**Implementation approach:**

1. Detect that a new Service Worker is waiting.
2. Display an update notification.
3. Check whether a payment or other critical transaction is in progress.
4. If a transaction is active, postpone the update.
5. Once the transaction finishes and its status is confirmed, allow the user to refresh.
6. Activate the new Service Worker and reload the application.

Example:

```typescript
function handleUpdate(
  isPaymentInProgress: boolean,
  updateServiceWorker: (reloadPage?: boolean) => void
) {
  if (isPaymentInProgress) {
    alert("Please complete your payment before updating.");
    return;
  }

  updateServiceWorker(true);
}
```

In a real application, I would connect this to actual payment state rather than relying on an alert.

**Important senior-level consideration:**

Do not assume that a payment succeeded just because the frontend request timed out or the user navigated away. Verify the transaction status with the backend before allowing the application to move forward.

Also, do not use automatic page reloads during critical workflows.

## **7. What is the difference between&#x20;**`skipWaiting()`**&#x20;and&#x20;**`clientsClaim()`**?**

These methods solve two different parts of the Service Worker lifecycle.

| `skipWaiting()`                                                              | `clientsClaim()`                                                  |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Activates a waiting Service Worker without waiting for old clients to close. | Allows the newly activated worker to control eligible open pages. |
| Affects the waiting-to-active transition.                                    | Affects control of existing clients.                              |
| Used during installation/update lifecycle.                                   | Used after activation.                                            |

Example:

```typescript
self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
```

**Simple explanation:**

- `skipWaiting()` means: Don't wait for the old worker to stop controlling clients before activating me.
- `clientsClaim()` means: Let this active worker take control of eligible open pages.

**Interview follow-up:** Should we always call both?

No. In a banking application, immediate activation and control can introduce version mismatches between an old page and a new Service Worker. I would normally prefer a controlled update flow that lets the user finish critical operations first.

## **8. How do you handle offline API requests?**

I handle offline requests according to the type of API.

| API type             | Offline strategy                                                                                       |
| -------------------- | ------------------------------------------------------------------------------------------------------ |
| Public announcements | Network First with cached fallback                                                                     |
| Product information  | Cache First or Stale While Revalidate, depending on freshness requirements                             |
| Account balance      | Show an offline message; don't present stale data as current                                           |
| Payment submission   | Do not queue or replay blindly                                                                         |
| Transaction history  | Show previously cached data only with a clear last-updated timestamp and appropriate security controls |

Example using Workbox:

```typescript
registerRoute(
  ({ url, request }) =>
    url.pathname === "/api/public/announcements" &&
    request.method === "GET",
  new NetworkFirst({
    cacheName: "public-announcements",
    networkTimeoutSeconds: 3
  })
);
```

For an offline payment request, I would show:

```plaintext
You are currently offline.
Your payment could not be submitted.
Please reconnect and verify the transaction status
before attempting another payment.
```

**Important:** If a payment request times out, do not blindly retry it. Use backend-supported idempotency keys and transaction-status verification.

## **9. How do you prevent sensitive API responses from being cached?**

This is especially important in banking applications.

I use an explicit allowlist of APIs that are permitted to use runtime caching rather than caching every API response.

For example:

```typescript
registerRoute(
  ({ url, request }) =>
    url.pathname === "/api/public/announcements" &&
    request.method === "GET",
  new NetworkFirst({
    cacheName: "public-announcements"
  })
);
```

I would avoid registering broad rules such as:

```typescript
// Avoid this for sensitive applications.
registerRoute(
  ({ url }) => url.pathname.startsWith("/api/"),
  new NetworkFirst({
    cacheName: "all-api-responses"
  })
);
```

Additional security measures:

1. Do not cache account balances, payment details or private customer information.
2. Do not cache authentication tokens.
3. Configure sensitive API responses with appropriate server-side `Cache-Control` headers, such as `no-store`.
4. Restrict Service Worker routes to approved endpoints and HTTP methods.
5. Review cache contents using browser DevTools.
6. Remember that `Cache-Control: no-store` alone does not replace careful Service Worker route design.

**Senior-level point:** Service Worker Cache Storage is separate from the browser's ordinary HTTP cache. I would explicitly prevent sensitive responses from entering either cache.

## **10. How would you debug a PWA that keeps displaying old JavaScript after deployment?**

I would investigate the issue systematically instead of immediately asking users to clear their browser cache.

**Debugging workflow**

1. **Check the deployed build**

   Verify that the latest JavaScript bundle exists on the server and CDN.
2. **Inspect the active Service Worker**

   Open Chrome DevTools → Application → Service Workers. Check which worker is activated and whether an update is waiting.
3. **Inspect Cache Storage**

   Open Application → Cache Storage. Check whether old JavaScript bundles are still being served.
4. **Check the precache manifest**

   Verify that the new build contains updated revisions or hashed filenames.
5. **Check CDN and HTTP caching**

   Verify that `service-worker.js` is revalidated and that HTML is not being served with an unexpectedly long cache lifetime.
6. **Test the update lifecycle**

   Check whether the new worker installed successfully, is waiting, or failed during installation.
7. **Test with a clean browser profile**

   Confirm whether the issue is caused by an existing Service Worker or a deployment/CDN problem.

**Common causes and fixes:**

| Problem                           | Possible solution                                |
| --------------------------------- | ------------------------------------------------ |
| Old Service Worker remains active | Investigate waiting worker and update flow       |
| New worker failed installation    | Check missing precache assets and network errors |
| Old HTML references old bundles   | Fix HTML cache headers and deployment            |
| CDN serves stale files            | Configure CDN invalidation/revalidation          |
| Old assets deleted too early      | Retain previous hashed bundles                   |
| Incorrect cache cleanup           | Review Workbox precache manifest and cache names |

Useful browser commands for investigation:

```javascript
// Check registered Service Workers
navigator.serviceWorker.getRegistrations()
  .then(console.log);

// Inspect Cache Storage names
caches.keys().then(console.log);
```

For testing only, you can unregister workers and clear caches through DevTools. Avoid making that the normal production fix.

## **Senior-level interview summary**

A strong answer connecting all ten topics:

In our React PWA, I use Workbox precaching for essential application assets and runtime caching for resources requested dynamically.

I manage cache size using ExpirationPlugin and use revision-based precache updates to identify changed assets.

For Service Worker updates, I prefer a prompt-based approach in banking applications. If a user is performing a critical payment operation, I postpone the refresh until the transaction is completed and its status is verified.

I understand the difference between skipWaiting and clientsClaim: one activates the waiting worker, while the other allows the activated worker to control eligible clients.

For offline functionality, I choose caching strategies based on business requirements. Public content can have an offline fallback, but sensitive financial data and payment responses must not be blindly cached or replayed.

Finally, when debugging stale JavaScript, I inspect the Service Worker lifecycle, precache manifest, Cache Storage, browser cache, CDN and deployment configuration.

## **Test your understanding**

**PWA interview quiz**

0/4 answered

**1. A new Service Worker is waiting, but the user is completing a payment. What should you do?**

Call skipWaiting immediately

Postpone the update until the payment workflow is safe

Clear all browser caches

Unregister the active worker

**2. Which Workbox feature limits runtime cache entries and age?**

precacheAndRoute

clientsClaim

ExpirationPlugin

skipWaiting

**3. What happens when skipWaiting() is called?**

It deletes all old caches

It activates a waiting Service Worker without waiting for old clients to close

It reloads every browser tab

It caches all API responses

**4. Should a banking PWA cache account balances using Cache First?**

Yes, always

Yes, if the cache lasts 30 days

No, not as current balance data

Only when the user is logged in

Submit answers
