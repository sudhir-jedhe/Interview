# **Service Worker API – Complete Guide for Senior React Interviews**

A **Service Worker** is a JavaScript file that runs in the background, separately from a web page, and acts as a programmable network proxy between the application and the browser.

It enables features such as:

- Offline applications.
- Caching API responses and static assets.
- Faster repeat visits.
- Push notifications.
- Background synchronization where supported.
- Progressive Web Apps (PWAs).

**Real-world example:** Imagine a restaurant application. A user opens the application, browses restaurants, and then loses internet connectivity. A Service Worker can serve previously cached pages and assets so parts of the application remain usable.

[Using Service Workers - Web APIs | MDN](https://images.openai.com/static-rsc-4/qjZKT5TwwXCr6U9rUFRy7ph6_tG60VgQ0iWRgJYq2NvMhZgA_UO45YAKlDP-ZqCsXWAYYoWuysUJ040g1FHK0yRZIzTslhtRHJN20NcKT3X8iNm_myU8pvvr1w8Q5nUo4KtDyjQDyJHkSK-YGpnswEz-YHt9LP6NzrWqiKatpjc?purpose=inline)

[learn.microsoft.com](https://learn.microsoft.com/en-us/microsoft-edge/progressive-web-apps-chromium/how-to/service-workers?utm_source=chatgpt.com)

## **Part 1: Service Worker fundamentals**

### **1. What is a Service Worker?**

A Service Worker is a browser-managed background script that can intercept network requests and respond using cached data or the network.

It has its own lifecycle and execution context.

Important characteristics:

- Runs separately from the main JavaScript thread.
- Cannot directly access the DOM.
- Communicates with pages through messages.
- Can intercept eligible requests within its scope.
- Can use Cache Storage.
- Can be stopped by the browser when idle and restarted when needed.
- Requires a secure context, generally HTTPS or localhost.

Example registration:

```javascript
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("/sw.js")
    .then((registration) => {
      console.log("Service Worker registered", registration);
    })
    .catch((error) => {
      console.error("Registration failed", error);
    });
}
```

### **2. Why do we need Service Workers?**

Without a Service Worker:

```plaintext
React Application
      |
      v
    Network
      |
      v
    Server
      |
      v
   Response
```

With a Service Worker:

```plaintext
React Application
      |
      v
 Service Worker
      |
      v
   Cache or Network
      |
      v
    Response
```

The Service Worker decides whether a request should be served from Cache Storage, fetched from the network, or handled using another strategy.

### **3. What are the different Service Worker lifecycle stages?**

The lifecycle has several important stages.

1. **Registration**

   The browser registers the Service Worker script.

   ```javascript
   navigator.serviceWorker.register("/sw.js");
   ```

2. **Installation**

   The browser downloads and evaluates the script. The `install` event is fired.

   ```javascript
   self.addEventListener("install", (event) => {
     console.log("Installing");
   });
   ```

3. **Waiting**

   A new worker can wait while an older active worker still controls open pages.

4. **Activation**

   The worker becomes active. The `activate` event is commonly used to clean old caches.

5. **Control**

   The worker can control eligible pages within its scope and intercept their requests.

### **4. What are&#x20;**`install`**&#x20;and&#x20;**`activate`**&#x20;events?**

**Install event:** Commonly used to pre-cache application shell assets.

```javascript
const CACHE_NAME = "app-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(["/", "/index.html", "/offline.html"]);
    }),
  );
});
```

**Activate event:** Commonly used to remove old cache versions.

```javascript
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      ),
  );
});
```

In production, use an application-specific cache prefix so you don't accidentally delete caches belonging to another feature or application.

### **5. What is&#x20;**`event.waitUntil()`**?**

`event.waitUntil()` tells the browser that asynchronous work associated with a Service Worker lifecycle event must finish before that event is considered complete.

Example:

```javascript
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("app-v1").then((cache) => {
      return cache.addAll(["/", "/offline.html"]);
    }),
  );
});
```

Without `waitUntil()`, the browser is not required to wait for that asynchronous operation to finish.

### **6. What is the fetch event?**

The `fetch` event fires when a controlled page makes an eligible request.

```javascript
self.addEventListener("fetch", (event) => {
  console.log("Request:", event.request.url);
});
```

You can intercept it and provide a custom response:

```javascript
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    }),
  );
});
```

This is a basic cache-first approach. A production strategy should also consider failed requests, cache updates, request methods, response status, and which resources should be cached.

### **7. What is the difference between Service Worker and Web Worker?**

| Web Worker                     | Service Worker                          |
| ------------------------------ | --------------------------------------- |
| Background computation         | Network and application lifecycle       |
| Usually owned by a page        | Browser-managed                         |
| Can run expensive calculations | Can intercept eligible network requests |
| Can be terminated by its owner | Can be stopped and restarted by browser |
| No direct DOM access           | No direct DOM access                    |
| Useful for CPU-intensive tasks | Useful for offline and caching          |

Example:

- Web Worker: Process one million transaction records.
- Service Worker: Serve cached application assets when offline.

### **8. What is the difference between Service Worker and Cache API?**

| Service Worker                     | Cache API                             |
| ---------------------------------- | ------------------------------------- |
| Background script                  | Browser storage API                   |
| Handles lifecycle and fetch events | Stores Request/Response pairs         |
| Intercepts network requests        | Matches and stores cached responses   |
| Implements caching strategies      | Provides cache storage operations     |
| Can work with offline behavior     | Does not intercept requests by itself |

The Cache API can be used without a Service Worker, but Service Workers commonly use it to implement offline functionality.

### **9. What is Service Worker scope?**

Scope determines which URLs a Service Worker can control.

For example:

```javascript
navigator.serviceWorker.register("/sw.js", {
  scope: "/",
});
```

A Service Worker at `/app/sw.js` normally has `/app/` as its maximum default scope.

To serve a broader scope, the server may need to provide the `Service-Worker-Allowed` response header.

A Service Worker cannot control pages outside its allowed scope.

### **10. Can a Service Worker access the DOM?**

No.

It cannot directly access:

- `document`
- DOM elements
- The page's `window`
- React components
- React state

It communicates with controlled pages using `postMessage()` and other messaging mechanisms.

## **Part 2: Service Worker caching strategies**

Caching strategies determine how a Service Worker responds to requests.

### **11. What is Cache First?**

Check Cache Storage first. If a cached response exists, return it. Otherwise, fetch from the network and cache the result.

[Building AJIO lite. Progress | by Sanjoy Sardar | Medium](https://images.openai.com/static-rsc-4/a-OF8OKs_YlrQrwJbFWop0t5sD9UNmy7G5rKfhVHYp5LrxrLs1YxK1KQ3KzDvegvfS7pMmGx-pSSO0SQNLFAJrAN3sbUfG8srQHzzp17gUbuFgbmVI_5Re5LLSyl3_gubzrx3FUn0AqLv4qMx4zkAKln33v8sOSSFoiH-1VnV_w?purpose=inline)

[sksdr.medium.com](https://sksdr.medium.com/building-ajio-lite-70a366e983b?utm_source=chatgpt.com)

```javascript
async function cacheFirst(request) {
  const cache = await caches.open("static-v1");

  const cached = await cache.match(request);

  if (cached) {
    return cached;
  }

  const response = await fetch(request);

  if (response.ok && response.type === "basic") {
    await cache.put(request, response.clone());
  }

  return response;
}
```

**Best for:** Versioned static assets such as fonts, icons, and images.

### **12. What is Network First?**

Try the network first. If it fails, use the cached response.

[5 service worker caching strategies for your next PWA app](https://images.openai.com/static-rsc-4/nd5vy2DyytYM0I1b0wiuiY6YieQtKCLvxsXyOYbwC5b0MuEwyO-7STTC4GrpF27BtEiqekvx1spBlwFrthQAp51DgwGqG15xTNs93elWWYtHKAvcBGUPi3aq0PusTslRJwyFVq5sh1jGTrPlPHQUjt-93VS3a4GPVLwOcsdTOUM?purpose=inline)

[educative.io](https://www.educative.io/answers/5-service-worker-caching-strategies-for-your-next-pwa-app?utm_source=chatgpt.com)

```javascript
async function networkFirst(request) {
  const cache = await caches.open("api-v1");

  try {
    const response = await fetch(request);

    if (response.ok && response.type === "basic") {
      await cache.put(request, response.clone());
    }

    return response;
  } catch {
    const cached = await cache.match(request);

    if (cached) {
      return cached;
    }

    throw new Error("Network unavailable and no cached response");
  }
}
```

**Best for:** Data where freshness is important, but a previous response is useful offline.

### **13. What is Stale While Revalidate?**

Return a cached response immediately while fetching a fresh response in the background.

[#react #swr #webdevelopment #javascript #frontenddevelopment #newtech | Saad Mustafa](https://images.openai.com/static-rsc-4/PNiOPNo0xRa2qGkHZXyGNPnzB05eNb-6mmz3GYZrT7pC0hjgn7rmgpYvX_nEoGS8mrVlGJykLjnO3WIEoyS57QcRzyapkvICdR82MQRCiY6LcXy4OTMsP6WOZgzoDjrw6Q9hGyud9oILABKX0x8GsG4okvlv-z5vR-PQrvRMYws?purpose=inline)

[linkedin.com](https://www.linkedin.com/posts/saad-mustafa-31604822b_react-swr-webdevelopment-activity-7272216464181383168-R2oq?utm_source=chatgpt.com)

```javascript
async function staleWhileRevalidate(request, event) {
  const cache = await caches.open("content-v1");

  const cached = await cache.match(request);

  const networkUpdate = fetch(request).then(async (response) => {
    if (response.ok && response.type === "basic") {
      await cache.put(request, response.clone());
    }

    return response;
  });

  event.waitUntil(networkUpdate.catch(() => {}));

  return cached || networkUpdate;
}
```

**Best for:** Content where a slightly stale response is acceptable, such as public catalog data.

### **14. What is Cache Only?**

Return only cached data. Do not access the network.

```javascript
async function cacheOnly(request) {
  const cache = await caches.open("static-v1");

  const response = await cache.match(request);

  if (!response) {
    return new Response("Not available offline", {
      status: 404,
    });
  }

  return response;
}
```

**Best for:** Resources that must already exist in the cache.

### **15. What is Network Only?**

Always use the network.

```javascript
async function networkOnly(request) {
  return fetch(request);
}
```

**Best for:** Sensitive or highly dynamic requests where serving an old cached response would be inappropriate.

### **16. Which caching strategy should you use?**

| Resource                          | Suggested strategy     |
| --------------------------------- | ---------------------- |
| Versioned JavaScript bundles      | Cache First            |
| Versioned CSS                     | Cache First            |
| Fonts and icons                   | Cache First            |
| Public product catalog            | Stale While Revalidate |
| Frequently updated dashboard data | Network First          |
| Payment submission                | Network Only           |
| Authenticated sensitive data      | Usually Network Only   |
| Offline application shell         | Cache First            |

These are starting points, not universal rules. Consider authentication, data freshness, HTTP caching, user privacy, and invalidation requirements.

## **Part 3: Complete Service Worker implementation**

Let's build a simple offline-capable React application.

### **17. Project structure**

```plaintext
src/
 ├── App.tsx
 ├── main.tsx
 └── registerSW.ts

public/
 ├── sw.js
 └── offline.html
```

### **18. Create&#x20;**`public/sw.js`

This example:

- Caches application shell resources.
- Uses cache-first for static assets.
- Uses network-first for navigation.
- Provides an offline fallback.
- Cleans old application caches.

```javascript
const CACHE_PREFIX = "restaurant-app-";
const CACHE_VERSION = "v1";

const STATIC_CACHE = `${CACHE_PREFIX}static-${CACHE_VERSION}`;
const PAGE_CACHE = `${CACHE_PREFIX}pages-${CACHE_VERSION}`;

const APP_SHELL = ["/", "/offline.html"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      return cache.addAll(APP_SHELL);
    }),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      const oldCaches = keys.filter(
        (key) =>
          key.startsWith(CACHE_PREFIX) &&
          key !== STATIC_CACHE &&
          key !== PAGE_CACHE,
      );

      await Promise.all(oldCaches.map((key) => caches.delete(key)));

      await self.clients.claim();
    }),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Only handle same-origin GET requests.
  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  // Navigation requests: network first.
  if (request.mode === "navigate") {
    event.respondWith(networkFirstNavigation(request));
    return;
  }

  // Static assets: cache first.
  if (
    url.pathname.startsWith("/assets/") ||
    url.pathname.endsWith(".png") ||
    url.pathname.endsWith(".svg") ||
    url.pathname.endsWith(".woff2")
  ) {
    event.respondWith(cacheFirst(request));
  }
});

async function cacheFirst(request) {
  const cache = await caches.open(STATIC_CACHE);

  const cached = await cache.match(request);

  if (cached) {
    return cached;
  }

  const response = await fetch(request);

  if (response.ok && response.type === "basic") {
    await cache.put(request, response.clone());
  }

  return response;
}

async function networkFirstNavigation(request) {
  const cache = await caches.open(PAGE_CACHE);

  try {
    const response = await fetch(request);

    if (response.ok && response.type === "basic") {
      await cache.put(request, response.clone());
    }

    return response;
  } catch {
    const cached = await cache.match(request);

    if (cached) {
      return cached;
    }

    return (
      (await caches.match("/offline.html")) ||
      new Response("You are offline", {
        status: 503,
        headers: {
          "Content-Type": "text/plain",
        },
      })
    );
  }
}
```

**Production notes:**

- The example caches successful same-origin responses, but a real application should explicitly decide which paths and response types are cacheable.
- Don't cache authenticated API responses indiscriminately.
- Don't assume a successful HTTP response is necessarily safe to cache.
- Avoid caching responses with inappropriate `Cache-Control` directives.
- Vite's hashed asset filenames are useful for cache versioning.
- The example does not automatically cache every JavaScript bundle during installation. Precache the actual production asset manifest or use a PWA build tool for that.

### **19. Create the offline page**

`public/offline.html`

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Offline</title>
  </head>
  <body>
    <h1>You are offline</h1>
    <p>Please check your internet connection.</p>
  </body>
</html>
```

### **20. Register the Service Worker in React**

`src/registerSW.ts`

```typescript
export async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    console.warn("Service Worker is not supported.");
    return;
  }

  try {
    const registration = await navigator.serviceWorker.register("/sw.js", {
      scope: "/",
    });

    console.log("Service Worker registered:", registration.scope);

    registration.addEventListener("updatefound", () => {
      const installingWorker = registration.installing;

      if (!installingWorker) return;

      installingWorker.addEventListener("statechange", () => {
        console.log("Worker state:", installingWorker.state);
      });
    });
  } catch (error) {
    console.error("Service Worker registration failed:", error);
  }
}
```

`src/main.tsx`

```typescript
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { registerServiceWorker } from "./registerSW";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

registerServiceWorker();
```

Registering after the initial React render avoids delaying the initial UI with registration work.

### **21. How do you test offline functionality?**

1. Run the application over localhost.
2. Open Chrome DevTools.
3. Go to Application → Service Workers.
4. Verify the worker is registered and active.
5. Open Application → Cache Storage.
6. Inspect the cached resources.
7. Enable Network → Offline.
8. Refresh the page.
9. Confirm the offline fallback is displayed.

[workbox - Service-Worker stays in waiting state in Chrome - Stack Overflow](https://images.openai.com/static-rsc-4/dQCTUnJT5WCWUhwQ--OPhUlC2rkvme5Bu-d56SHXA9nJg-1SYOTXw0WDf1nZQVMJtPej7kJM66Ha1B8n22HbYsVCflz1lJRWkULcHkygQUJY3L5TyjbfLqwttO8B0yVX7czNblRjeA60s14jWpn4cgyXkAlPcgKJYZhdJa_iHfQ?purpose=inline)

[캐시 데이터 보기  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/-sWI_uiK00hXjdqV_PWegmztwqE_451gtSq6PhHkb0EeEcYEw6ItcRpLYMJkzsAZGYkXUjGMwsfXG8nyyVV8ebNMU-ib5tWxBQrXSdW2DAE9RHsba4pChKXG9ofkvp4jAKSxuJInYlP77diLZx-LvRMdBDVEf_IoT1FXasotmao?purpose=inline)

[ASP.NET Core Blazor Progressive Web Application (PWA) | Microsoft Learn](https://images.openai.com/static-rsc-4/lOG6JHJaZNEn2M0WASW9fdMYFCs9yGAwzXY0eFCHeV56kqbxPjwl_6kLuJWfvtj9KETP5MUVrbNwgM31IBmoLywNmvPESV2m4AvYOUSv0q7lZkesoKoBghhu_dThMXJIOu_w8KRa8ZdIxwWPCWDMmrhBhEWaoAJJTJRGrJQfFBM?purpose=inline)

7

## **Part 4: Advanced Service Worker concepts**

### **22. What is&#x20;**`skipWaiting()`**?**

Normally, a newly installed Service Worker may wait until the previous active worker no longer controls open pages.

Calling:

```javascript
self.skipWaiting();
```

asks the browser to activate the newly installed worker without waiting for all existing clients to close.

Common use:

```javascript
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("app-v2").then((cache) => cache.addAll(["/", "/offline.html"])),
  );

  self.skipWaiting();
});
```

**Important:** Activating a new worker immediately can cause problems if existing pages still contain old application code.

For example:

- Old React code expects an old API format.
- New Service Worker returns a new cached response format.
- The old page cannot handle the new response.

For production, a user-controlled update prompt is often safer.

### **23. What is&#x20;**`clients.claim()`**?**

`clients.claim()` allows an activated Service Worker to take control of eligible uncontrolled pages within its scope.

```javascript
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
```

Difference:

| `skipWaiting()`               | `clients.claim()`                  |
| ----------------------------- | ---------------------------------- |
| Requests immediate activation | Takes control of eligible pages    |
| Used during installation      | Used during activation             |
| Replaces waiting behavior     | Controls existing eligible clients |

They are related but solve different lifecycle problems.

### **24. How does Service Worker update work?**

When the browser checks for updates, it downloads and evaluates the Service Worker script.

If the new script differs from the installed version, the browser installs it.

Typical lifecycle:

```plaintext
Current worker active
        |
        v
Browser detects updated script
        |
        v
New worker installs
        |
        v
New worker waits
        |
        v
Old clients release control
        |
        v
New worker activates
```

An update can also be initiated programmatically:

```javascript
const registration = await navigator.serviceWorker.ready;

await registration.update();
```

Do not continuously force update checks. Use sensible update timing.

### **25. How do you implement a user-controlled update prompt?**

Page code:

```typescript
export async function watchForUpdates(onUpdateAvailable: () => void) {
  const registration = await navigator.serviceWorker.ready;

  registration.addEventListener("updatefound", () => {
    const worker = registration.installing;

    if (!worker) return;

    worker.addEventListener("statechange", () => {
      if (worker.state === "installed" && navigator.serviceWorker.controller) {
        onUpdateAvailable();
      }
    });
  });
}
```

When the user accepts the update, send a message to the waiting worker:

```typescript
registration.waiting?.postMessage({
  type: "SKIP_WAITING",
});
```

Service Worker:

```javascript
self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
```

Then reload when the new worker takes control:

```typescript
navigator.serviceWorker.addEventListener("controllerchange", () => {
  window.location.reload();
});
```

For a production implementation, guard against repeated reloads and multiple controller changes. Also coordinate the update with application state and any in-progress user work.

### **26. How do you communicate between React and a Service Worker?**

Use `postMessage()`.

React page:

```typescript
navigator.serviceWorker.controller?.postMessage({
  type: "HELLO",
  payload: {
    user: "React",
  },
});
```

Service Worker:

```javascript
self.addEventListener("message", (event) => {
  const { type, payload } = event.data;

  if (type === "HELLO") {
    console.log(payload);
  }
});
```

Service Worker to page:

```javascript
self.addEventListener("message", async (event) => {
  const clients = await self.clients.matchAll({
    type: "window",
    includeUncontrolled: true,
  });

  clients.forEach((client) => {
    client.postMessage({
      type: "WORKER_STATUS",
      payload: "Ready",
    });
  });
});
```

React listener:

```typescript
useEffect(() => {
  const handleMessage = (event: MessageEvent) => {
    if (event.data?.type === "WORKER_STATUS") {
      console.log(event.data.payload);
    }
  };

  navigator.serviceWorker.addEventListener("message", handleMessage);

  return () => {
    navigator.serviceWorker.removeEventListener("message", handleMessage);
  };
}, []);
```

Validate message types and payloads. Never trust messages merely because they came from a worker.

### **27. What is Background Sync?**

Background Sync allows a Service Worker to retry certain operations when connectivity returns, where supported.

Example registration:

```javascript
const registration = await navigator.serviceWorker.ready;

if ("sync" in registration) {
  await registration.sync.register("sync-orders");
}
```

Service Worker:

```javascript
self.addEventListener("sync", (event) => {
  if (event.tag === "sync-orders") {
    event.waitUntil(syncPendingOrders());
  }
});

async function syncPendingOrders() {
  // Read pending operations from IndexedDB.
  // Send them to the server.
  // Mark successfully processed operations.
}
```

Important:

- Browser support is not universal.
- The browser decides when to run background work.
- It is not a guaranteed immediate retry mechanism.
- Use IndexedDB for durable pending operations.
- Use idempotency keys on the backend to prevent duplicate submissions.

For payment and order workflows, never assume a request was processed exactly once.

### **28. What is Push API?**

The Push API allows a Service Worker to receive push messages when the application is not currently open, subject to browser support and permission.

Typical architecture:

```plaintext
React Application
       |
       v
Request Notification Permission
       |
       v
Subscribe to Push Service
       |
       v
Send Subscription to Backend
       |
       v
Backend Sends Push Message
       |
       v
Browser Push Service
       |
       v
Service Worker
       |
       v
Display Notification
```

Subscribe:

```javascript
const registration = await navigator.serviceWorker.ready;

const subscription = await registration.pushManager.subscribe({
  userVisibleOnly: true,
  applicationServerKey: VAPID_PUBLIC_KEY,
});

console.log(subscription);
```

Service Worker:

```javascript
self.addEventListener("push", (event) => {
  const data = event.data?.json() ?? {};

  event.waitUntil(
    self.registration.showNotification(data.title || "New notification", {
      body: data.body || "You have an update.",
      icon: "/icon.png",
    }),
  );
});
```

Push notifications require appropriate user permission and backend integration. Do not send sensitive information in notification payloads.

### **29. What happens when the browser closes?**

Service Workers are not permanently running background processes.

The browser may stop an idle Service Worker to save resources.

It can start the worker again when an eligible event occurs.

Therefore:

- Do not rely on global variables for persistent state.
- Store durable information in IndexedDB or another suitable persistent store.
- Do not assume timers continue running while the worker is stopped.
- Do not rely on an in-memory queue surviving termination.

### **30. Can Service Workers intercept POST requests?**

Yes, the `fetch` event can observe eligible POST requests and can respond to them.

However, Cache Storage's `Cache.put()` only accepts GET requests.

For offline POST submissions, a common architecture is:

1. Store the pending operation in IndexedDB.
2. Give it a unique idempotency key.
3. Retry it when connectivity is available.
4. Have the backend deduplicate requests.
5. Remove the pending record after confirmed success.

Do not store pending payment submissions in Cache Storage as if they were ordinary GET responses.

## **Part 5: Service Worker security and production considerations**

### **31. Why does Service Worker require HTTPS?**

A Service Worker can intercept network requests and influence application responses.

If an attacker could modify its script over an insecure connection, they could potentially manipulate future application behavior.

Therefore, browsers generally require secure contexts.

- HTTPS: supported.
- localhost: treated as secure for development.
- Ordinary HTTP: generally not supported.

### **32. What security risks should you consider?**

| Risk                              | Mitigation                                    |
| --------------------------------- | --------------------------------------------- |
| Caching sensitive responses       | Avoid caching private responses unnecessarily |
| Serving stale authorization data  | Revalidate authentication with the server     |
| Compromised Service Worker script | Secure deployment and HTTPS                   |
| Untrusted messages                | Validate message types and payloads           |
| Cross-origin resource problems    | Apply appropriate CORS and origin policies    |
| Cache poisoning                   | Cache only explicitly approved responses      |
| Old application versions          | Use controlled cache versioning               |

**Important:** A Service Worker is not an authorization mechanism. The backend must validate authentication and permissions for every protected operation.

### **33. What are common Service Worker mistakes?**

1. Caching every API response.
2. Caching POST requests using Cache Storage.
3. Forgetting to version cache names.
4. Deleting caches belonging to other applications.
5. Calling `skipWaiting()` without considering open tabs.
6. Assuming a Service Worker is always running.
7. Storing important state in global variables.
8. Forgetting to handle network failures.
9. Assuming `navigator.onLine` proves the server is reachable.
10. Treating background synchronization as guaranteed execution.

## **Part 6: React + TypeScript practical exercises**

These exercises build on the concepts above.

### **Exercise 1: Build an offline React application**

Requirements:

- Register a Service Worker.
- Cache the application shell.
- Show an offline fallback.
- Test with Chrome DevTools Offline mode.

### **Exercise 2: Implement a Network First API strategy**

Requirements:

- Fetch product data from the server.
- Cache successful responses.
- Return cached data if the network fails.
- Display whether data came from cache or network.

### **Exercise 3: Implement Stale While Revalidate**

Requirements:

- Display cached product data immediately.
- Fetch updated data in the background.
- Refresh the UI when fresh data arrives.
- Handle failed background requests.

### **Exercise 4: Implement cache versioning**

Requirements:

- Create `app-v1` and `app-v2`.
- Install the new cache.
- Delete only old caches owned by your application.
- Verify that unrelated caches remain untouched.

### **Exercise 5: Build a user-controlled update prompt**

Requirements:

- Detect a waiting worker.
- Show an Update Available message.
- Activate the waiting worker after user approval.
- Reload once the new worker controls the page.

### **Exercise 6: Implement React–Service Worker communication**

Requirements:

- Send messages from React to the worker.
- Receive messages from the worker.
- Display connection and worker status.
- Remove event listeners during cleanup.

### **Exercise 7: Build an offline order queue**

Requirements:

- Save pending orders in IndexedDB.
- Retry when connectivity becomes available.
- Use unique idempotency keys.
- Handle duplicate responses.
- Remove successful operations from the queue.

### **Exercise 8: Implement Push Notifications**

Requirements:

- Request notification permission.
- Subscribe to a push service.
- Send the subscription to a backend.
- Receive push events.
- Display notifications.

### **Exercise 9: Build a cache management dashboard**

Requirements:

- List application-owned caches.
- Display cached resource URLs.
- Delete a selected cache.
- Display cache storage usage where supported.

### **Exercise 10: Build a complete PWA**

Requirements:

- React + TypeScript.
- Service Worker.
- Offline application shell.
- Cache strategies.
- Update notification.
- IndexedDB.
- Background synchronization where supported.
- Push notifications.

## **Part 7: Senior-level interview questions**

| #   | Question                                  | Key concept                                      |
| --- | ----------------------------------------- | ------------------------------------------------ |
| 1   | Explain Service Worker lifecycle.         | Install, waiting, activate, control              |
| 2   | Why use `event.waitUntil()`?              | Lifecycle event lifetime                         |
| 3   | What is `skipWaiting()`?                  | Activate a waiting worker                        |
| 4   | What is `clients.claim()`?                | Take control of eligible pages                   |
| 5   | Service Worker vs Web Worker?             | Network lifecycle vs computation                 |
| 6   | Service Worker vs Cache API?              | Background proxy vs storage                      |
| 7   | Cache First vs Network First?             | Freshness and availability                       |
| 8   | What is Stale While Revalidate?           | Immediate cache response plus update             |
| 9   | How does browser update a worker?         | Script update and lifecycle                      |
| 10  | Can a worker access the DOM?              | No                                               |
| 11  | Can Service Workers intercept POST?       | Yes, but Cache Storage only stores GET           |
| 12  | How do you support offline forms?         | IndexedDB and retry queue                        |
| 13  | How do you prevent duplicate submissions? | Idempotency keys                                 |
| 14  | What happens when a worker is terminated? | It can restart; in-memory state is lost          |
| 15  | How do you implement push notifications?  | Push API and backend                             |
| 16  | How do you manage multiple app versions?  | Cache versioning and update coordination         |
| 17  | How do you secure cached data?            | Explicit caching policy and server authorization |
| 18  | How do you debug Service Workers?         | Chrome DevTools Application tab                  |

## **Part 8: Practice tracker**

**Service Worker practice**

# **0/12**

Register a Service Worker in React

Cache the application shell

Implement Cache First

Implement Network First

Implement Stale While Revalidate

Build an offline fallback page

Implement cache versioning

Build a user-controlled update prompt

Implement React–Service Worker messaging

Build an IndexedDB offline queue

Implement push notifications

Create a cache management dashboard

Reset progress

## **Part 9: Important browser APIs to study next**

| API                 | What it solves                        |
| ------------------- | ------------------------------------- |
| Cache API           | Request/response caching              |
| IndexedDB           | Structured persistent browser storage |
| BroadcastChannel    | Communication between tabs            |
| Push API            | Push messages                         |
| Background Sync API | Retry deferred operations             |
| Workbox             | Production Service Worker tooling     |

**Senior interview takeaway:** A Service Worker is not simply a caching mechanism. It is a browser-managed application lifecycle component. A strong design combines Service Worker lifecycle management, Cache Storage, IndexedDB, network strategies, update coordination, and backend idempotency.

The most valuable next project is a complete **offline-first React restaurant application** with cached restaurant listings, an IndexedDB cart, an offline order queue, and safe synchronization when connectivity returns.

Let's implement **all 12 Service Worker exercises** in one complete React + TypeScript + Vite project rather than 12 disconnected examples.

We'll build an offline-first restaurant application with production-oriented patterns.

## **1. Project architecture**

**React + TypeScript application**

&#x20;IndexedDB – offline order queue

&#x20;Service Worker – network interception

&#x20;Cache Storage – application resources

&#x20;Push API – notifications

&#x20;Update manager – new worker versions

**Backend**

- Restaurant and menu APIs
- Order API with idempotency
- Push subscription storage
- Web Push service

## **2. Folder structure**

```plaintext
service-worker-demo/
│
├── public/
│   ├── sw.js
│   ├── offline.html
│   └── icons/
│       └── notification.png
│
├── src/
│   ├── components/
│   │   ├── UpdatePrompt.tsx
│   │   ├── CacheDashboard.tsx
│   │   ├── OfflineIndicator.tsx
│   │   ├── OrderQueue.tsx
│   │   └── NotificationManager.tsx
│   │
│   ├── services/
│   │   ├── serviceWorker.ts
│   │   ├── cacheService.ts
│   │   ├── indexedDB.ts
│   │   ├── offlineQueue.ts
│   │   └── pushService.ts
│   │
│   ├── hooks/
│   │   ├── useServiceWorker.ts
│   │   ├── useOnlineStatus.ts
│   │   └── useWorkerMessages.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── package.json
└── vite.config.ts
```

## **3. Install and configure**

```bash
npm create vite@latest service-worker-demo -- --template react-ts

cd service-worker-demo

npm install

npm run dev
```

We'll use native browser APIs for Service Workers, Cache Storage, and IndexedDB. No additional library is required for the first implementation.

# **Exercise 1: Register a Service Worker in React**

**File:&#x20;**`src/services/serviceWorker.ts`

```typescript
export async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    console.warn("Service Workers are not supported");
    return null;
  }

  try {
    const registration = await navigator.serviceWorker.register("/sw.js", {
      scope: "/",
    });

    console.log("Service Worker registered");

    return registration;
  } catch (error) {
    console.error("Registration failed:", error);
    return null;
  }
}
```

**File:&#x20;**`src/main.tsx`

```typescript
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import { registerServiceWorker } from "./services/serviceWorker";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

registerServiceWorker();
```

Why register outside React components?

- Avoid tying registration to component rendering.
- Avoid duplicate registration logic in multiple components.
- Keep lifecycle management in one service.

Registration itself is idempotent for the same script URL and scope, but centralized registration is easier to maintain.

# **Exercise 2–8: Service Worker implementation**

These exercises share one Service Worker file.

**File:&#x20;**`public/sw.js`

```javascript
const APP_PREFIX = "restaurant-app-";

const CACHE_VERSION = "v1";

const STATIC_CACHE = `${APP_PREFIX}static-${CACHE_VERSION}`;
const API_CACHE = `${APP_PREFIX}api-${CACHE_VERSION}`;
const PAGE_CACHE = `${APP_PREFIX}pages-${CACHE_VERSION}`;

const APP_SHELL = ["/", "/offline.html"];

// ----------------------------------
// Exercise 2: Cache application shell
// ----------------------------------

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      return cache.addAll(APP_SHELL);
    }),
  );
});

// ----------------------------------
// Exercise 7: Cache versioning
// ----------------------------------

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      const oldCaches = keys.filter(
        (key) =>
          key.startsWith(APP_PREFIX) &&
          ![STATIC_CACHE, API_CACHE, PAGE_CACHE].includes(key),
      );

      await Promise.all(oldCaches.map((key) => caches.delete(key)));

      await self.clients.claim();
    }),
  );
});

// ----------------------------------
// Exercise 8: Update prompt messaging
// ----------------------------------

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

// ----------------------------------
// Exercise 3–6: Fetch strategies
// ----------------------------------

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  // Navigation: Network First
  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request));
    return;
  }

  // Public restaurant API: Stale While Revalidate
  if (url.pathname === "/api/restaurants") {
    event.respondWith(staleWhileRevalidate(request, event));
    return;
  }

  // Static resources: Cache First
  if (
    url.pathname.startsWith("/assets/") ||
    /\.(png|jpg|jpeg|svg|webp|woff2)$/.test(url.pathname)
  ) {
    event.respondWith(cacheFirst(request));
  }
});

// ----------------------------------
// Cache First
// ----------------------------------

async function cacheFirst(request) {
  const cache = await caches.open(STATIC_CACHE);

  const cached = await cache.match(request);

  if (cached) {
    return cached;
  }

  const response = await fetch(request);

  if (response.ok && response.type === "basic") {
    await cache.put(request, response.clone());
  }

  return response;
}

// ----------------------------------
// Network First
// ----------------------------------

async function networkFirst(request) {
  const cache = await caches.open(PAGE_CACHE);

  try {
    const response = await fetch(request);

    if (response.ok && response.type === "basic") {
      await cache.put(request, response.clone());
    }

    return response;
  } catch {
    const cached = await cache.match(request);

    if (cached) {
      return cached;
    }

    return (
      (await caches.match("/offline.html")) ||
      new Response("You are offline", { status: 503 })
    );
  }
}

// ----------------------------------
// Stale While Revalidate
// ----------------------------------

async function staleWhileRevalidate(request, event) {
  const cache = await caches.open(API_CACHE);

  const cached = await cache.match(request);

  const networkPromise = fetch(request).then(async (response) => {
    if (response.ok && response.type === "basic") {
      await cache.put(request, response.clone());
    }

    return response;
  });

  event.waitUntil(networkPromise.catch(() => {}));

  return cached || networkPromise;
}
```

### **Important implementation notes**

This is a learning implementation, not a complete production caching policy.

- The API response cache should be restricted to public, non-personalized data.
- Use appropriate cache keys and expiration rules.
- Navigation requests in a client-side routed application may return the SPA shell from the server. Configure your server fallback correctly.
- For a real deployment, precache Vite's generated hashed assets using a generated manifest or Workbox.
- A failed `cache.addAll()` can cause installation to fail, which is usually preferable to activating an incomplete app shell.

## **Exercise 6: Offline fallback page**

**File:&#x20;**`public/offline.html`

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Restaurant App - Offline</title>
  </head>
  <body>
    <h1>You are offline</h1>

    <p>
      Your internet connection is unavailable. Previously loaded restaurant
      information may still be available.
    </p>

    <button onclick="location.reload()">Try again</button>
  </body>
</html>
```

# **Exercise 8: User-controlled update prompt**

A new Service Worker should not silently replace an application while users are working.

**File:&#x20;**`src/components/UpdatePrompt.tsx`

```typescript
import { useEffect, useState } from "react";

export default function UpdatePrompt() {
  const [waitingWorker, setWaitingWorker] =
    useState<ServiceWorker | null>(null);

  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    let registration: ServiceWorkerRegistration | undefined;

    let handled = false;

    async function initialize() {
      registration = await navigator.serviceWorker.ready;

      if (registration.waiting && navigator.serviceWorker.controller) {
        setWaitingWorker(registration.waiting);
      }

      registration.addEventListener("updatefound", () => {
        const worker = registration?.installing;

        worker?.addEventListener("statechange", () => {
          if (
            worker.state === "installed" &&
            navigator.serviceWorker.controller
          ) {
            setWaitingWorker(worker);
          }
        });
      });
    }

    void initialize();

    const onControllerChange = () => {
      if (!handled && updating) {
        handled = true;
        window.location.reload();
      }
    };

    navigator.serviceWorker.addEventListener(
      "controllerchange",
      onControllerChange
    );

    return () => {
      navigator.serviceWorker.removeEventListener(
        "controllerchange",
        onControllerChange
      );
    };
  }, [updating]);

  function applyUpdate() {
    if (!waitingWorker) return;

    setUpdating(true);

    waitingWorker.postMessage({
      type: "SKIP_WAITING",
    });
  }

  if (!waitingWorker) return null;

  return (
    <div className="update-prompt">
      <p>A new version is available.</p>

      <button onClick={applyUpdate} disabled={updating}>
        {updating ? "Updating..." : "Update now"}
      </button>
    </div>
  );
}
```

This demonstrates the update flow. In a larger application, keep the registration and controller-change handling in one shared update manager so multiple components don't independently attach listeners.

# **Exercise 9: React–Service Worker messaging**

**File:&#x20;**`src/hooks/useWorkerMessages.ts`

```typescript
import { useEffect, useState } from "react";

export function useWorkerMessages() {
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.data?.type === "WORKER_MESSAGE") {
        setMessage(event.data.payload);
      }
    }

    navigator.serviceWorker.addEventListener("message", handleMessage);

    return () => {
      navigator.serviceWorker.removeEventListener("message", handleMessage);
    };
  }, []);

  function sendMessage() {
    navigator.serviceWorker.controller?.postMessage({
      type: "PING",
    });
  }

  return { message, sendMessage };
}
```

Add this to `public/sw.js`:

```javascript
self.addEventListener("message", async (event) => {
  if (event.data?.type !== "PING") return;

  const clients = await self.clients.matchAll({
    type: "window",
  });

  clients.forEach((client) => {
    client.postMessage({
      type: "WORKER_MESSAGE",
      payload: "Hello from Service Worker!",
    });
  });
});
```

Test component:

```typescript
import { useWorkerMessages } from "./hooks/useWorkerMessages";

export function WorkerDemo() {
  const { message, sendMessage } = useWorkerMessages();

  return (
    <section>
      <button onClick={sendMessage}>
        Send message
      </button>

      <p>{message}</p>
    </section>
  );
}
```

# **Exercise 10: IndexedDB offline order queue**

This is one of the most important exercises because it combines browser storage, offline behavior, and backend reliability.

We'll use IndexedDB directly.

**File:&#x20;**`src/services/indexedDB.ts`

```typescript
export interface PendingOrder {
  id: string;
  idempotencyKey: string;
  payload: {
    restaurantId: string;
    items: Array<{
      productId: string;
      quantity: number;
    }>;
  };
  createdAt: number;
  status: "pending" | "failed";
}

const DB_NAME = "restaurant-offline-db";
const STORE_NAME = "orders";

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {
          keyPath: "id",
        });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveOrder(order: PendingOrder) {
  const db = await openDatabase();

  return new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");

    transaction.objectStore(STORE_NAME).put(order);

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };

    transaction.onabort = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

export async function getOrders(): Promise<PendingOrder[]> {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");

    const request = transaction.objectStore(STORE_NAME).getAll();

    request.onsuccess = () => resolve(request.result);

    request.onerror = () => reject(request.error);

    transaction.oncomplete = () => db.close();
  });
}

export async function deleteOrder(id: string) {
  const db = await openDatabase();

  return new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");

    transaction.objectStore(STORE_NAME).delete(id);

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}
```

**File:&#x20;**`src/services/offlineQueue.ts`

```typescript
import { getOrders, deleteOrder } from "./indexedDB";

export async function syncOrders() {
  if (!navigator.onLine) return;

  const orders = await getOrders();

  for (const order of orders) {
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": order.idempotencyKey,
        },
        body: JSON.stringify(order.payload),
      });

      if (!response.ok) {
        // Keep the record for retry.
        continue;
      }

      await deleteOrder(order.id);
    } catch {
      // Keep the record for a future retry.
      break;
    }
  }
}
```

Create an order:

```typescript
import { saveOrder } from "./indexedDB";
import { syncOrders } from "./offlineQueue";

export async function createOrder(payload: PendingOrder["payload"]) {
  const order: PendingOrder = {
    id: crypto.randomUUID(),
    idempotencyKey: crypto.randomUUID(),
    payload,
    createdAt: Date.now(),
    status: "pending",
  };

  await saveOrder(order);

  if (navigator.onLine) {
    await syncOrders();
  }

  return order.id;
}
```

### **Senior-level reliability requirements**

This is the basic queue. Before using it in a real ordering system, add:

1. A server-side idempotency-key table with a unique constraint.
2. A transactional claim mechanism so two tabs don't send the same queued order simultaneously.
3. A lease or processing status with expiration.
4. Retry limits and exponential backoff.
5. Permanent failure handling, such as invalid products or rejected orders.
6. User-visible confirmation only after the backend confirms the order.

A browser reporting that it is online does not prove that the API is reachable. The actual request response is authoritative.

# **Exercise 11: Push notifications**

Push notifications require a backend. A Service Worker alone cannot send push messages.

### **Step 1: Request notification permission**

**File:&#x20;**`src/services/pushService.ts`

```typescript
export async function requestNotificationPermission() {
  if (!("Notification" in window)) {
    throw new Error("Notifications are not supported");
  }

  return Notification.requestPermission();
}
```

### **Step 2: Subscribe to push notifications**

```typescript
export async function subscribeToPush(publicKey: string) {
  const registration = await navigator.serviceWorker.ready;

  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(publicKey),
  });

  const response = await fetch("/api/push/subscribe", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(subscription),
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Subscription registration failed");
  }

  return subscription;
}

function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);

  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");

  const rawData = atob(base64);

  return Uint8Array.from(rawData, (char) => char.charCodeAt(0));
}
```

### **Step 3: Handle incoming push messages**

Add to `public/sw.js`:

```javascript
self.addEventListener("push", (event) => {
  const data = event.data?.json() ?? {};

  event.waitUntil(
    self.registration.showNotification(data.title || "Restaurant Update", {
      body: data.body || "Your order has an update.",
      icon: "/icons/notification.png",
      data: {
        url: data.url || "/",
      },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const url = event.notification.data?.url || "/";

  event.waitUntil(self.clients.openWindow(url));
});
```

### **Step 4: Backend**

For Node.js, one option is the `web-push` package.

```bash
npm install web-push
```

Example:

```typescript
import webpush from "web-push";

webpush.setVapidDetails(
  "mailto:admin@example.com",
  process.env.VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!,
);

export async function sendPush(subscription: webpush.PushSubscription) {
  await webpush.sendNotification(
    subscription,
    JSON.stringify({
      title: "Order Update",
      body: "Your order status has changed.",
      url: "/orders",
    }),
  );
}
```

Store subscriptions securely, associate them with authenticated users, remove expired subscriptions, and keep the private VAPID key on the backend only.

# **Exercise 12: Cache management dashboard**

**File:&#x20;**`src/services/cacheService.ts`

```typescript
export async function getCacheNames() {
  return caches.keys();
}

export async function getCacheEntries(cacheName: string) {
  const cache = await caches.open(cacheName);

  const requests = await cache.keys();

  return requests.map((request) => request.url);
}

export async function deleteCache(cacheName: string) {
  // Only allow deletion of caches owned by this application.
  if (!cacheName.startsWith("restaurant-app-")) {
    throw new Error("Cannot delete an unrelated cache");
  }

  return caches.delete(cacheName);
}

export async function getStorageEstimate() {
  if (!navigator.storage?.estimate) {
    return null;
  }

  return navigator.storage.estimate();
}
```

**File:&#x20;**`src/components/CacheDashboard.tsx`

```typescript
import { useEffect, useState } from "react";

import {
  getCacheNames,
  getCacheEntries,
  deleteCache,
  getStorageEstimate,
} from "../services/cacheService";

export default function CacheDashboard() {
  const [names, setNames] = useState<string[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [entries, setEntries] = useState<string[]>([]);
  const [usage, setUsage] = useState<number | null>(null);

  async function refresh() {
    const allCaches = await getCacheNames();

    setNames(
      allCaches.filter((name) =>
        name.startsWith("restaurant-app-")
      )
    );

    const estimate = await getStorageEstimate();

    setUsage(estimate?.usage ?? null);
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function inspectCache(name: string) {
    setSelected(name);

    const urls = await getCacheEntries(name);

    setEntries(urls);
  }

  async function removeCache(name: string) {
    await deleteCache(name);

    if (selected === name) {
      setSelected("");
      setEntries([]);
    }

    await refresh();
  }

  return (
    <section>
      <h2>Cache Dashboard</h2>

      <p>
        Storage used:{" "}
        {usage === null
          ? "Unavailable"
          : `${(usage / 1024 / 1024).toFixed(2)} MB`}
      </p>

      <button onClick={() => void refresh()}>
        Refresh
      </button>

      <h3>Application caches</h3>

      {names.map((name) => (
        <div key={name}>
          <button onClick={() => void inspectCache(name)}>
            {name}
          </button>

          <button onClick={() => void removeCache(name)}>
            Delete
          </button>
        </div>
      ))}

      <h3>Cached resources: {entries.length}</h3>

      <ul>
        {entries.map((url) => (
          <li key={url}>{url}</li>
        ))}
      </ul>
    </section>
  );
}
```

Note that storage estimates are approximate and may not be available in every browser.

# **4. Connect everything in App.tsx**

```typescript
import { useEffect, useState } from "react";

import UpdatePrompt from "./components/UpdatePrompt";
import CacheDashboard from "./components/CacheDashboard";
import { WorkerDemo } from "./components/WorkerDemo";
import { syncOrders } from "./services/offlineQueue";

export default function App() {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const onlineHandler = () => {
      setOnline(true);
      void syncOrders();
    };

    const offlineHandler = () => {
      setOnline(false);
    };

    window.addEventListener("online", onlineHandler);
    window.addEventListener("offline", offlineHandler);

    return () => {
      window.removeEventListener("online", onlineHandler);
      window.removeEventListener("offline", offlineHandler);
    };
  }, []);

  return (
    <main>
      <h1>Restaurant Offline Application</h1>

      <p>
        Network status: {online ? "Online" : "Offline"}
      </p>

      <UpdatePrompt />

      <WorkerDemo />

      <CacheDashboard />
    </main>
  );
}
```

# **5. How the 12 exercises fit together**

## **Complete application workflow**

**React application**

Register · Messaging · Update prompt

**Service Worker**

Install · Activate · Fetch · Push

**Cache Storage**

App shell · Static assets · API cache

**IndexedDB**

Offline orders · Retry queue

**Backend**

Authentication · Idempotency · Orders · Push

## **6. Senior-level test scenarios**

| Scenario                           | Expected behavior                               |
| ---------------------------------- | ----------------------------------------------- |
| First visit without internet       | Show offline fallback                           |
| Second visit without internet      | Load cached application shell                   |
| API unavailable                    | Use eligible cached public data                 |
| New Service Worker available       | Show update prompt                              |
| User accepts update                | Activate new worker and reload once             |
| Browser terminates worker          | Restart when a relevant event occurs            |
| User submits order offline         | Save pending order in IndexedDB                 |
| User reconnects                    | Retry queued orders                             |
| Backend receives duplicate request | Return the original result using idempotency    |
| Push subscription expires          | Remove or renew the subscription                |
| Storage quota is exceeded          | Handle write failure and preserve user feedback |
| Cache dashboard deletes a cache    | Delete only application-owned caches            |

## **7. Implementation quality checklist**

The code above gives you the core implementation of all 12 exercises. Before calling it production-ready, address these additional concerns:

- Use a generated Vite asset manifest or Workbox for complete asset precaching.
- Add API cache expiration and size limits.
- Ensure cache keys distinguish relevant query parameters and request contexts.
- Implement IndexedDB transaction-safe queue claiming across tabs.
- Add retry backoff, leases, and permanent failure states.
- Validate order ownership and idempotency on the backend.
- Add a robust Service Worker update manager.
- Add push subscription authentication and expiration handling.
- Test browser termination, storage failure, and offline recovery.
- Add automated tests for caching and queue behavior.

**Important:** Background Sync and Push API support varies by browser. Test the actual target browsers rather than assuming every feature is available.

## **8. Suggested implementation order**

**Project completion**

# **0/12**

Registration and lifecycle

Application shell and offline fallback

Three caching strategies

Cache versioning and cleanup

User-controlled updates

React–Service Worker messaging

IndexedDB persistence

Reliable offline order synchronization

Push notifications

Cache dashboard

Automated tests and failure scenarios

Production deployment

Reset project progress

**Interview focus:** Be prepared to explain why Cache Storage is not a replacement for IndexedDB, why offline orders need server-side idempotency, and why Service Worker updates must be coordinated with open application tabs.
