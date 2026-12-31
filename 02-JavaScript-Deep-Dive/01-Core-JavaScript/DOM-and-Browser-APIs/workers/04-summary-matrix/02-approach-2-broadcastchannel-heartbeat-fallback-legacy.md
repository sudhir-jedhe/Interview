# Approach 2: BroadcastChannel + Heartbeat (Fallback / Legacy)

## Approach 2: BroadcastChannel + Heartbeat (Fallback / Legacy)

If you need compatibility with environments where the Web Locks API is unavailable, you can build a **Heartbeat-based Election** using `BroadcastChannel` and `localStorage`.

### Algorithm Flow

1. **Heartbeat:** The current leader broadcasts a `HEARTBEAT` message every 1,000ms.
2. **Timeout:** Followers listen for heartbeats. If no heartbeat arrives for 2,500ms, followers assume the leader died and start an election.
3. **Claim:** The first tab to claim leadership writes its ID to `localStorage` and broadcasts `CLAIM_LEADER`.

```javascript
// leader-election-broadcast.js
class HeartbeatLeaderElector {
  constructor(channelName = 'leader_election') {
    this.id = `tab_${Math.random().toString(36).substring(2, 9)}`;
    this.channel = new BroadcastChannel(channelName);
    this.isLeader = false;
    this.heartbeatTimer = null;
    this.checkTimer = null;
    this.lastHeartbeat = Date.now();
    this.onBecomeLeader = null;
  }

  start(onBecomeLeader) {
    this.onBecomeLeader = onBecomeLeader;

    // Listen for messages from other tabs
    this.channel.onmessage = (event) => this.handleMessage(event.data);

    // Periodically monitor if the leader is alive
    this.checkTimer = setInterval(() => this.checkLeaderHealth(), 1000);

    // Announce presence and check if a leader exists
    this.claimLeadership();
  }

  handleMessage(data) {
    if (data.type === 'HEARTBEAT') {
      if (data.leaderId !== this.id) {
        this.lastHeartbeat = Date.now();
        if (this.isLeader) {
          // Conflict resolution: Step down if another tab claims leadership
          this.stepDown();
        }
      }
    } else if (data.type === 'CLAIM_LEADER') {
      this.lastHeartbeat = Date.now();
    }
  }

  checkLeaderHealth() {
    if (this.isLeader) return;

    // If no heartbeat received in 2.5 seconds, trigger election
    if (Date.now() - this.lastHeartbeat > 2500) {
      console.log('Leader timed out! Attempting to claim leadership...');
      this.claimLeadership();
    }
  }

  claimLeadership() {
    this.isLeader = true;
    this.lastHeartbeat = Date.now();

    // Broadcast claim
    this.channel.postMessage({ type: 'CLAIM_LEADER', leaderId: this.id });

    // Start sending heartbeats every 1 second
    if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
    this.heartbeatTimer = setInterval(() => {
      this.channel.postMessage({ type: 'HEARTBEAT', leaderId: this.id });
    }, 1000);

    console.log(`👑 Tab ${this.id} claimed leadership!`);

    if (this.onBecomeLeader) {
      this.onBecomeLeader();
    }
  }

  stepDown() {
    this.isLeader = false;
    if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
    console.log('Stepped down from leadership.');
  }
}

// Usage Example
const elector = new HeartbeatLeaderElector();
elector.start(() => {
  console.log('I am now the active leader tab!');
});

```

---

## Comparison Matrix

| Strategy                         | Reliability      | Edge Case Handling (Crash/Unload)                                                       | Overhead                                                |
| -------------------------------- | ---------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| **Web Locks API**                | 🟢 Extremely High | **Native:** Browser automatically releases lock instantly if tab crashes or closes.     | ⚡ Zero polling or heartbeat overhead.                   |
| **BroadcastChannel + Heartbeat** | 🟡 Medium         | **Timer Delay:** Takes $2\text{--}3$ seconds to detect a crashed leader via timeout.    | 🟡 Small network/timer overhead for heartbeats.          |
| **SharedWorker**                 | 🟢 High           | **Single Process:** State lives inside the SharedWorker rather than any individual tab. | ⚡ Extremely efficient for single WebSocket connections. |

Explain how Service Workers intercept network requests for offline caching with code examples

Service Workers act as a **programmable network proxy** sitting between your web application, the browser's cache, and the network. By intercepting outgoing `fetch` events, a Service Worker can inspect HTTP requests and decide whether to serve content directly from **Cache Storage**, fetch it from the network, or combine both strategies.

---

## 1. How Network Interception Works

When a page under a registered Service Worker's scope makes any HTTP request (e.g., HTML page loads, CSS, JS, images, or API `fetch()` calls):

1. The browser fires a **`fetch` event** inside the Service Worker thread.
2. The Service Worker intercepts the request via `event.respondWith()`.
3. Inside `event.respondWith()`, you pass a `Promise` that resolves to a `Response` object—whether sourced from the cache, network, or dynamically generated.

```text
┌──────────────┐         1. Request          ┌─────────────────┐
│ Web Page /   │ ──────────────────────────► │ Service Worker  │
│ Main Thread  │                             │ (sw.js)         │
└──────▲───────┘                             └────────┬────────┘
       │                                              │
       │ 4. Response                                  │ 2. Check Cache
       │    (from Cache or Network)                   ▼
       │                                     ┌─────────────────┐
       └──────────────────────────────────── │ Cache Storage / │
                                             │ Remote Network  │
                                             └─────────────────┘

```

---

## 2. Step 1: Pre-caching Core Offline Assets (`install` event)

Before intercepting requests, pre-cache your essential offline assets (HTML, CSS, JS) during the Service Worker's `install` lifecycle event.

```javascript
// sw.js (Service Worker)
const CACHE_NAME = 'offline-v1';
const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/styles.css',
  '/app.js',
  '/offline.html',
  '/logo.png'
];

// 1. Pre-cache essential shell assets on Service Worker installation
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Service Worker] Pre-caching offline app shell...');
      return cache.addAll(PRECACHE_ASSETS);
    })
  );
  // Activate immediately without waiting for existing tabs to close
  self.skipWaiting();
});

```

---

## 3. Step 2: Intercepting Requests (`fetch` event)

Listen for the `fetch` event and customize how different types of requests are served.

### Strategy A: Cache First (Falling back to Network)

Ideal for static, immutable assets like images, fonts, and stylesheets.

```javascript
// sw.js
self.addEventListener('fetch', (event) => {
  const request = event.request;

  // Intercept image and style requests using Cache-First
  if (request.destination === 'image' || request.destination === 'style') {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        // Return cached version if found
        if (cachedResponse) {
          return cachedResponse;
        }

        // Otherwise fetch from network, add to cache, and return response
        return fetch(request).then((networkResponse) => {
          // Response streams can only be consumed once, so clone it
          const responseToCache = networkResponse.clone();

          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseToCache);
          });

          return networkResponse;
        });
      })
    );
  }
});

```

---

### Strategy B: Network First (Falling back to Offline Page)

Ideal for HTML page navigation and dynamic API requests that need fresh data when online, but require an offline fallback when disconnected.

```javascript
// sw.js
self.addEventListener('fetch', (event) => {
  const request = event.request;

  // Intercept main page navigation requests
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          // Update cached version of the page when online
          return caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, networkResponse.clone());
            return networkResponse;
          });
        })
        .catch(() => {
          // If network fails (offline), serve cached page or offline fallback page
          return caches.match(request).then((cachedResponse) => {
            return cachedResponse || caches.match('/offline.html');
          });
        })
    );
  }
});

```

---

## 4. Complete Unified Example

Here is a full production-ready `sw.js` script combining pre-caching, dynamic asset caching, and offline page fallback:

```javascript
// sw.js
const CACHE_NAME = 'app-cache-v1';
const OFFLINE_URL = '/offline.html';

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/styles.css',
  '/app.js',
  OFFLINE_URL
];

// Install: Pre-cache core shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

// Activate: Clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      )
    )
  );
  self.clients.claim();
});

// Intercept Network Requests
self.addEventListener('fetch', (event) => {
  // Ignore non-GET requests (e.g. POST, PUT, DELETE)
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // 1. Serve from cache if available
      if (cachedResponse) {
        return cachedResponse;
      }

      // 2. Otherwise fetch from network
      return fetch(event.request)
        .then((networkResponse) => {
          // Don't cache invalid responses or third-party opaque scripts
          if (!networkResponse || networkResponse.status !== 200) {
            return networkResponse;
          }

          // Cache fresh copy dynamically
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });

          return networkResponse;
        })
        .catch(() => {
          // 3. Network failed & no cache match: handle navigation offline fallback
          if (event.request.mode === 'navigate') {
            return caches.match(OFFLINE_URL);
          }
        });
    })
  );
});

```

---

## 5. Registering the Service Worker (`app.js`)

To activate the Service Worker, register it inside your main JavaScript file:

```javascript
// app.js
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js');
      console.log('Service Worker registered successfully with scope:', registration.scope);
    } catch (error) {
      console.error('Service Worker registration failed:', error);
    }
  });
}

```

---

## Important Rules for Intercepting Fetch Events

1. **HTTPS Required:** Service Workers require a secure origin (HTTPS or `localhost`) due to the sensitive nature of network request manipulation.
2. **Cloning Responses:** A `Response` body can only be read once. Always call `.clone()` before saving a network response to Cache Storage while returning the original to the browser.
3. **HTTP Scope:** A Service Worker located at `/sw.js` can only intercept requests within its directory scope and subdirectories (e.g., `/` or `/app/`).

Explain Service Worker caching strategies with code examples

Service Worker caching strategies dictate how an application serves resources when a user visits a page. Depending on the resource type—such as static assets, dynamic API data, or user avatars—choosing the right strategy determines whether your app prioritizes **speed**, **freshness**, or **offline availability**.

---

## 1. Summary Matrix

| Strategy                   | Speed     | Freshness                                      | Offline Support | Best Used For                                             |
| -------------------------- | --------- | ---------------------------------------------- | --------------- | --------------------------------------------------------- |
| **Cache First**            | ⚡ Fastest | 🐢 Slow (stale until cache update)              | ✅ Excellent     | Static assets (CSS, JS, fonts, images).                   |
| **Network First**          | 🐢 Slower  | ⚡ Always fresh (if online)                     | ✅ Fallback      | Frequently updating content (user feeds, dashboards).     |
| **Stale-While-Revalidate** | ⚡ Fastest | ⚡ Medium (serves stale, updates in background) | ✅ Excellent     | Avatar images, news feeds, non-critical APIs.             |
| **Network Only**           | 🐢 Slower  | ⚡ Always fresh                                 | ❌ None          | Non-cacheable transactions (checkout API, POST requests). |
| **Cache Only**             | ⚡ Fastest | ❌ Never updates                                | ✅ Excellent     | Pre-cached core app shell assets (e.g. `offline.html`).   |

---

## 2. The 5 Core Strategies with Code Examples

All examples below belong inside a Service Worker file (`sw.js`) listening to the `fetch` event.

### 1. Cache First (Falling Back to Network)

Looks for a match in the cache first. If found, returns it immediately. If not found, fetches it from the network, caches it for future requests, and returns it.

```javascript
// sw.js
const CACHE_NAME = "static-assets-v1";

self.addEventListener("fetch", (event) => {
  // Apply Cache-First to images, fonts, and static bundles
  if (event.request.destination === "style" || event.request.destination === "image") {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse; // Return cached asset immediately
        }

        // Fetch from network if missing in cache
        return fetch(event.request).then((networkResponse) => {
          // Open cache and save the new asset
          return caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, networkResponse.clone());
            return networkResponse;
          });
        });
      })
    );
  }
});

```

---

### 2. Network First (Falling Back to Cache)

Attempts to fetch the freshest version over the network. If the request fails (e.g., user is offline or connection is poor), it falls back to serving the cached version.

```javascript
// sw.js
const DYNAMIC_CACHE = "dynamic-data-v1";

self.addEventListener("fetch", (event) => {
  // Apply Network-First to API data or main page documents
  if (event.request.mode === "navigate" || event.request.url.includes("/api/")) {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          // Update cache with the latest response from network
          return caches.open(DYNAMIC_CACHE).then((cache) => {
            cache.put(event.request, networkResponse.clone());
            return networkResponse;
          });
        })
        .catch(() => {
          // Offline fallback: serve cached version if network fails
          return caches.match(event.request);
        })
    );
  }
});

```

---

### 3. Stale-While-Revalidate (Fastest + Auto-Updating)

Instantly serves the cached version to keep the UI feeling instant, while asynchronously sending a network request in the background to update the cache for the *next* page load.

```javascript
// sw.js
const SWR_CACHE = "swr-cache-v1";

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.open(SWR_CACHE).then((cache) => {
      return cache.match(event.request).then((cachedResponse) => {
        // Trigger background revalidation request
        const fetchPromise = fetch(event.request).then((networkResponse) => {
          // Update cache in the background
          cache.put(event.request, networkResponse.clone());
          return networkResponse;
        });

        // Return cached version immediately if available, else wait for network
        return cachedResponse || fetchPromise;
      });
    })
  );
});

```

---

### 4. Network Only

Bypasses the Service Worker cache completely and sends the request directly to the network. If offline, the request fails.

```javascript
// sw.js
self.addEventListener("fetch", (event) => {
  // Never cache POST requests or payments
  if (event.request.method === "POST" || event.request.url.includes("/api/checkout")) {
    event.respondWith(fetch(event.request));
  }
});

```

---

### 5. Cache Only

Serves requests strictly from the cache. If the asset does not exist in the cache, the request fails. Useful for static offline fallbacks pre-cached during Service Worker installation.

```javascript
// sw.js
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("offline-v1").then((cache) => {
      // Pre-cache offline page during installation
      return cache.add("/offline.html");
    })
  );
});

self.addEventListener("fetch", (event) => {
  // Serve offline page if user is completely disconnected
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).catch(() => caches.match("/offline.html"))
    );
  }
});

```

---

## 3. Declarative Routing with Workbox

Writing manual `caches.match()` and `fetch()` handlers for every route can become tedious. Google's **Workbox** library simplifies routing strategies using a declarative syntax:

```javascript
import { registerRoute } from 'workbox-routing';
import { CacheFirst, NetworkFirst, StaleWhileRevalidate } from 'workbox-strategies';
import { ExpirationPlugin } from 'workbox-expiration';

// 1. Cache-First for Images with expiration rule
registerRoute(
  ({ request }) => request.destination === 'image',
  new CacheFirst({
    cacheName: 'images-cache',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 60,
        maxAgeSeconds: 30 * 24 * 60 * 60, // 30 Days
      }),
    ],
  })
);

// 2. Network-First for API calls
registerRoute(
  ({ url }) => url.pathname.startsWith('/api/'),
  new NetworkFirst({
    cacheName: 'api-cache',
  })
);

// 3. Stale-While-Revalidate for CSS/JS assets
registerRoute(
  ({ request }) => request.destination === 'script' || request.destination === 'style',
  new StaleWhileRevalidate({
    cacheName: 'static-resources',
  })
);

```

Explain Service Worker cache versioning and update activation lifecycle with code examples

When deploying updates to a Progressive Web App (PWA), managing **cache versioning** and the **Service Worker lifecycle** is critical.

Without proper version management, users can stay trapped on stale, cached JavaScript/CSS assets indefinitely, or experience runtime crashes caused by mismatched dependencies between old and new releases.

---

## 1. The Service Worker Lifecycle Phases

Every Service Worker transitions through three distinct states:

```text
 ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
 │  Installing  │ ──► │   Waiting    │ ──► │  Activated   │
 │ (Pre-caches) │     │ (Skip-Waiting│     │(Cleans old   │
 └──────────────┘     │   required)  │     │  caches)     │
                      └──────────────┘     └──────────────┘

```

1. **Install (`install` event):** The browser detects a byte-for-byte change in `sw.js`. It downloads the new file and triggers the `install` event to pre-cache new static assets under a **new versioned cache name**.
2. **Waiting / Installed:** The newly installed Service Worker enters a **waiting state**. By default, it will not activate as long as there are active browser tabs using the previous version.
3. **Activate (`activate` event):** Once all old tabs are closed (or skipped programmatically via `skipWaiting()`), the new Service Worker activates and cleans up **legacy cache versions**.

---

## 2. Complete Production Implementation (`sw.js`)

This implementation demonstrates cache versioning, immediate activation (`skipWaiting`), and automatic cleanup of obsolete caches (`caches.delete`).

```javascript
// Change version string whenever deploying asset changes
const CACHE_VERSION = "v2";
const STATIC_CACHE = `static-assets-${CACHE_VERSION}`;
const DYNAMIC_CACHE = `dynamic-data-${CACHE_VERSION}`;

// Core App Shell Assets
const PRECACHE_ASSETS = [
  "/",
  "/index.html",
  "/styles.css",
  "/app.js",
  "/offline.html"
];

// ====================================================
// 1. INSTALL EVENT: Pre-cache new version assets
// ====================================================
self.addEventListener("install", (event) => {
  console.log(`[Service Worker ${CACHE_VERSION}] Installing...`);

  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      console.log(`[Service Worker ${CACHE_VERSION}] Pre-caching app shell...`);
      return cache.addAll(PRECACHE_ASSETS);
    })
  );

  // Force the waiting Service Worker to become the active Service Worker immediately
  self.skipWaiting();
});

// ====================================================
// 2. ACTIVATE EVENT: Delete legacy caches
// ====================================================
self.addEventListener("activate", (event) => {
  console.log(`[Service Worker ${CACHE_VERSION}] Activating...`);

  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          // Delete any cache bucket that doesn't match current version keys
          if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
            console.log(`[Service Worker ${CACHE_VERSION}] Deleting obsolete cache: ${cacheName}`);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      // Take control of all active clients/tabs immediately
      return self.clients.claim();
    })
  );
});

// ====================================================
// 3. FETCH EVENT: Serve active version assets
// ====================================================
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then((networkResponse) => {
        return caches.open(DYNAMIC_CACHE).then((cache) => {
          cache.put(event.request, networkResponse.clone());
          return networkResponse;
        });
      });
    }).catch(() => caches.match("/offline.html"))
  );
});

```

---

## 3. Client-Side Lifecycle Management (`app.js`)

To notify users when a new update is ready—and allow them to refresh to load the latest release—listen to lifecycle state transitions on the main thread:

```javascript
// app.js (Main Thread)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("/sw.js");

      // 1. Check if an update is already waiting
      if (registration.waiting) {
        promptUserForUpdate(registration.waiting);
      }

      // 2. Listen for new updates detected in the background
      registration.addEventListener("updatefound", () => {
        const newWorker = registration.installing;

        newWorker.addEventListener("statechange", () => {
          if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
            // New version installed, waiting for user activation
            promptUserForUpdate(newWorker);
          }
        });
      });

    } catch (error) {
      console.error("Service Worker registration failed:", error);
    }
  });

  // Reload page automatically when the new Service Worker takes control
  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });
}

function promptUserForUpdate(worker) {
  // Show UI notification banner to the user
  const userConfirmed = confirm("A new version of the app is available! Reload now?");
  if (userConfirmed) {
    // Post message to Service Worker triggering skipWaiting()
    worker.postMessage({ action: "skipWaiting" });
  }
}

```

---

## 4. Key Directives Explained

### `self.skipWaiting()`

* **Default behavior:** When a new `sw.js` finishes installing, it stays in the `waiting` state until **every open tab** using the older worker is closed by the user.
* **With `skipWaiting()`:** The newly installed Service Worker bypasses the waiting state and moves directly into the `activate` phase.

### `self.clients.claim()`

* **Default behavior:** An activated Service Worker does not control existing open tabs until those tabs are reloaded.
* **With `clients.claim()`:** The newly activated Service Worker takes immediate control over all open tabs without requiring a manual page refresh.

---

## Summary Matrix

| Phase        | Event              | Purpose                                                  | Primary Method             |
| ------------ | ------------------ | -------------------------------------------------------- | -------------------------- |
| **Install**  | `install`          | Pre-caches static assets under `v2` cache names.         | `self.skipWaiting()`       |
| **Activate** | `activate`         | Compares cache keys and deletes obsolete `v1` caches.    | `self.clients.claim()`     |
| **Update**   | `controllerchange` | Main thread detects controller swap and reloads page UI. | `window.location.reload()` |

Explain Background Sync API in Service Workers with code examples

The **Background Sync API** is a Web API that allows web applications to defer server requests to a background Service Worker until a user has a stable internet connection.

If a user performs an action while offline (e.g., sending a message, posting a comment, or submitting a form), standard `fetch()` calls fail immediately. Background Sync queues these requests in persistent storage (like `IndexedDB`) and registers a **sync event**. The browser then executes the request automatically in the background as soon as connectivity is restored—even if the user has closed the tab or navigated away.

---

## How Background Sync Works

```text
┌─────────────────┐       1. Offline Form Submit       ┌──────────────────┐
│ Main Thread Page│ ─────────────────────────────────► │ IndexedDB Queue  │
└────────┬────────┘                                    └────────┬─────────┘
         │                                                      │
         │ 2. Register Sync ('sync-messages')                   │
         ▼                                                      │
┌─────────────────┐       3. Connection Restored        ┌───────┴──────────┐
│ Service Worker  │ ◄────────────────────────────────── │  Sync Event      │
└────────┬────────┘                                     └───────┬──────────┘
         │                                                      │
         │ 4. Read Queue & Send Fetch                           │
         ▼                                                      │
┌─────────────────┐ ◄───────────────────────────────────────────┘
│ Server / API    │
└─────────────────┘

```

---

## 1. Step 1: Registering a Sync Task on the Main Thread (`app.js`)

When a user submits a form or performs an offline action:

1. Save the payload to **IndexedDB** so it survives browser restarts.
2. Register a sync task tag (e.g., `'sync-pending-messages'`) using `navigator.serviceWorker.ready`.

```javascript
// app.js (Main Thread)
import { saveToIndexedDB } from './db-utils.js'; // Helper function to save to IndexedDB

async function handleSendMessage(messageData) {
  try {
    // Attempt standard network request first
    const response = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(messageData)
    });

    if (response.ok) {
      console.log('Message sent successfully online!');
      return;
    }
  } catch (error) {
    console.warn('Network offline or failed. Registering Background Sync...');
  }

  // Fallback: If offline or request failed
  if ('serviceWorker' in navigator && 'SyncManager' in window) {
    // 1. Save data to IndexedDB
    await saveToIndexedDB('pending_messages', messageData);

    // 2. Register sync tag with the Service Worker
    const registration = await navigator.serviceWorker.ready;
    await registration.sync.register('sync-pending-messages');

    console.log('Background Sync registered! Will send when online.');
  } else {
    console.error('Background Sync not supported in this browser.');
  }
}

```

---

## 2. Step 2: Listening for the Sync Event in the Service Worker (`sw.js`)

In the Service Worker, listen for the `'sync'` event. Check the event tag, retrieve queued items from IndexedDB, and send them to the server.

```javascript
// sw.js (Service Worker)
import { getFromIndexedDB, deleteFromIndexedDB } from './db-utils.js';

self.addEventListener('sync', (event) => {
  // Check for the specific sync tag
  if (event.tag === 'sync-pending-messages') {
    console.log('[Service Worker] Sync event triggered for: sync-pending-messages');

    // waitUntil keeps the Service Worker alive until the promise resolves
    event.waitUntil(processPendingMessages());
  }
});

async function processPendingMessages() {
  // 1. Read all pending items from IndexedDB
  const pendingMessages = await getFromIndexedDB('pending_messages');

  for (const message of pendingMessages) {
    try {
      // 2. Attempt to POST data to the server
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message)
      });

      if (response.ok) {
        console.log(`[Service Worker] Successfully synced message #${message.id}`);
        // 3. Remove successfully sent item from IndexedDB
        await deleteFromIndexedDB('pending_messages', message.id);
      } else {
        throw new Error(`Server status HTTP ${response.status}`);
      }
    } catch (error) {
      console.error(`[Service Worker] Sync failed for message #${message.id}:`, error.message);
      
      // Re-throwing the error causes the browser to retry the sync event later with exponential backoff
      throw error;
    }
  }
}

```

---

## 3. Retries and Exponential Backoff

If `event.waitUntil()` receives a rejected Promise (for example, if the server returns a 503 error or the connection drops mid-sync):

* The browser automatically re-schedules the `sync` event.
* Retries occur using a browser-managed **exponential backoff** strategy.
* The Service Worker will retry periodically until the operation succeeds or max retries are reached.

---

## 4. Browser Compatibility & Limits

| Feature                   | Support             | Notes                                                                                         |
| ------------------------- | ------------------- | --------------------------------------------------------------------------------------------- |
| **Chrome / Edge / Opera** | ✅ Full Support      | Supported in all Chromium desktop and Android browsers.                                       |
| **Firefox**               | ⚠️ Partial / Flagged | In active development; requires experimental flags in some builds.                            |
| **Safari (iOS / macOS)**  | ❌ Not Supported     | Safari does not support the One-Shot Background Sync API (uses Background Fetch API instead). |

### Graceful Fallback Strategy

Because Safari lacks support for Background Sync, always implement a fallback checking `navigator.onLine` or listening to the `'online'` window event:

```javascript
// Fallback for browsers lacking SyncManager support
if (!('SyncManager' in window)) {
  window.addEventListener('online', () => {
    console.log('Online event detected. Triggering manual queue processing...');
    processPendingMessagesManually();
  });
}

```

Explain Workbox precaching and routing in Service Workers with code examples

**Workbox** is a set of libraries developed by Google that simplifies Service Worker development. Instead of writing verbose `caches.match()`, `caches.open()`, and `fetch` event handlers manually, Workbox provides a declarative, high-level API to handle **precaching** (pre-loading static app shell assets during installation) and **runtime routing** (applying caching strategies to network requests dynamically).

---

## 1. Setting Up Workbox

You can use Workbox by importing it via CDN inside your `sw.js` or bundling it using build tools like Webpack, Vite, or Rollup.

### Option A: Importing via CDN (Simplest setup)

```javascript
// sw.js
importScripts('https://storage.googleapis.com/workbox-cdn/releases/7.0.0/workbox-sw.js');

if (workbox) {
  console.log(`Workbox is loaded successfully!`);
} else {
  console.log(`Workbox failed to load.`);
}

```

---

## 2. Workbox Precaching (`workbox-precaching`)

**Precaching** downloads and caches a predefined set of files when the Service Worker installs.

Workbox tracks file changes using **hashes**. If a file's hash changes in a new build, Workbox downloads *only* the updated asset, updates the cache, and cleans up obsolete versions automatically during activation.

### A. Precache Manifest Injection

Instead of manually typing file paths, build tools (like `workbox-cli`, `workbox-webpack-plugin`, or `vite-plugin-pwa`) generate a **precache manifest array** at build time and inject it into your Service Worker script:

```javascript
// sw.js
import { precacheAndRoute } from 'workbox-precaching';

// self.__WB_MANIFEST is replaced at build time with an array of objects:
// [{ url: '/index.html', revision: 'a1b2c3' }, { url: '/styles.css', revision: 'd4e5f6' }]
precacheAndRoute(self.__WB_MANIFEST || []);

```

### B. Manual Precaching Example (Without Build Tools)

If you are not using a build tool, pass an explicit manifest array containing version/revision strings:

```javascript
// sw.js
import { precacheAndRoute } from 'workbox-precaching';

precacheAndRoute([
  { url: '/index.html', revision: 'v1.0.0' },
  { url: '/styles.css', revision: 'v1.0.0' },
  { url: '/app.js', revision: 'v1.0.1' },
  { url: '/offline.html', revision: 'v1.0.0' },
]);

```

---

## 3. Workbox Runtime Routing (`workbox-routing` & `workbox-strategies`)

**Runtime Routing** intercepts outgoing network requests based on matching rules (URL patterns, request destinations) and applies a specific **caching strategy**.

Workbox provides 5 built-in strategies:

1. `CacheFirst`
2. `NetworkFirst`
3. `StaleWhileRevalidate`
4. `NetworkOnly`
5. `CacheOnly`

---

## 4. Complete Complete Example (`sw.js`)

Below is a complete `sw.js` script demonstrating precaching alongside all major runtime routing strategies, plugins (for cache expiration and status code validation), and offline fallbacks.

```javascript
// sw.js
import { precacheAndRoute } from 'workbox-precaching';
import { registerRoute, setDefaultHandler } from 'workbox-routing';
import { 
  CacheFirst, 
  NetworkFirst, 
  StaleWhileRevalidate, 
  NetworkOnly 
} from 'workbox-strategies';
import { ExpirationPlugin } from 'workbox-expiration';
import { CacheableResponsePlugin } from 'workbox-cacheable-response';

// ====================================================
// 1. PRECACHING (App Shell)
// ====================================================
// Precaches static assets generated at build time
precacheAndRoute(self.__WB_MANIFEST || []);


// ====================================================
// 2. RUNTIME ROUTING STRATEGIES
// ====================================================

// A. Cache First: Images (Max 50 items, expires in 30 days)
registerRoute(
  ({ request }) => request.destination === 'image',
  new CacheFirst({
    cacheName: 'images-cache',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200], // Cache valid responses and CORS opaque responses
      }),
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 30 * 24 * 60 * 60, // 30 Days
        purgeOnQuotaError: true, // Automatically purge if storage limit reached
      }),
    ],
  })
);

// B. Stale-While-Revalidate: CSS & JS files
registerRoute(
  ({ request }) => request.destination === 'script' || request.destination === 'style',
  new StaleWhileRevalidate({
    cacheName: 'static-resources',
  })
);

// C. Network First: Dynamic API JSON requests (Timeout after 3s)
registerRoute(
  ({ url }) => url.pathname.startsWith('/api/v1/'),
  new NetworkFirst({
    cacheName: 'api-cache',
    networkTimeoutSeconds: 3, // Fall back to cache if network takes > 3s
    plugins: [
      new CacheableResponsePlugin({
        statuses: [200],
      }),
    ],
  })
);

// D. Network Only: Payment / Checkout endpoints
registerRoute(
  ({ url }) => url.pathname.startsWith('/api/checkout/'),
  new NetworkOnly()
);


// ====================================================
// 3. OFFLINE FALLBACK FOR NAVIGATION
// ====================================================
// If an HTML page request fails (offline), serve precached /offline.html
const navigationHandler = new NetworkFirst({
  cacheName: 'pages-cache',
});

registerRoute(
  ({ request }) => request.mode === 'navigate',
  async (options) => {
    try {
      return await navigationHandler.handle(options);
    } catch (error) {
      // Return precached offline fallback page if network and cache fail
      return caches.match('/offline.html');
    }
  }
);

```

---

## 5. Workbox Plugins Explained

Plugins extend Workbox strategies to automate cache management:

* **`ExpirationPlugin`**: Automatically bounds cache size by limiting maximum entries (`maxEntries`) or deleting items older than a set duration (`maxAgeSeconds`).
* **`CacheableResponsePlugin`**: Restricts caching to responses matching specific HTTP status codes (e.g., `200 OK`) to prevent caching server errors (`500`) or redirect loops.
* **`BackgroundSyncPlugin`**: Integrated into strategies (like `NetworkOnly`) to automatically queue failed network requests in `IndexedDB` and replay them when connectivity returns.

---

## Summary Matrix

| Workbox Strategy           | Underlying Mechanism                                                | Typical Target                                          |
| -------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------- |
| **`precacheAndRoute()`**   | Hash-validated cache installation and cleanup.                      | App shell, `index.html`, core build bundles.            |
| **`CacheFirst`**           | Serves cached asset immediately; fetches network on miss.           | Images, static fonts, media files.                      |
| **`NetworkFirst`**         | Fetches network first; falls back to cache on failure or timeout.   | HTML documents, user dashboards, API endpoints.         |
| **`StaleWhileRevalidate`** | Serves cached asset immediately while updating cache in background. | Non-critical styles, JavaScript bundles, user profiles. |

Explain Workbox BackgroundSync module with code examples

The **Workbox BackgroundSync module** (`workbox-background-sync`) automates the process of queuing failed network requests (such as POST, PUT, or DELETE API calls made while offline) in `IndexedDB` and replaying them automatically when network connectivity is restored.

Instead of writing manual `IndexedDB` read/write transactions or native `sync` event listeners, Workbox handles queue persistence, retries, exponential backoff, and sync registration declaratively.

---

## 1. How It Works

```text
┌─────────────────┐       1. POST/PUT Request (Offline)    ┌──────────────────┐
│ Web Application │ ─────────────────────────────────────► │ Service Worker / │
└─────────────────┘                                        │ Workbox Strategy │
                                                           └────────┬─────────┘
                                                                    │
                                   2. Rejects / Network Fails       │
                                ◄───────────────────────────────────┘
                                │
                                ▼ 3. Saves Request Payload
┌─────────────────┐       ┌────────────────────────┐
│ Browser Sync    │ ◄──── │ IndexedDB Queue        │
│ Manager         │       │ ('workbox-background-  │
└────────┬────────┘       │   sync')               │
         │                └────────────────────────┘
         │ 4. Connection Restored / Replays Requests
         ▼
┌─────────────────┐
│ Remote Backend  │
│ API             │
└─────────────────┘

```

---

## 2. Approach 1: Using `BackgroundSyncPlugin` with Workbox Strategies

The easiest way to use the module is as a **plugin** inside a Workbox strategy (like `NetworkOnly` or `NetworkFirst`).

Whenever a request matching the route fails due to a network error, `BackgroundSyncPlugin` intercepts the failed request, saves it to an `IndexedDB` queue, and registers a Background Sync tag with the browser.

```javascript
// sw.js (Service Worker)
import { registerRoute } from 'workbox-routing';
import { NetworkOnly } from 'workbox-strategies';
import { BackgroundSyncPlugin } from 'workbox-background-sync';

// 1. Create the BackgroundSyncPlugin instance
const bgSyncPlugin = new BackgroundSyncPlugin('api-mutation-queue', {
  maxRetentionTime: 24 * 60, // Retention period in minutes (24 hours max)
  
  // Optional lifecycle callback triggered when queued requests finish replaying
  onSync: async ({ queue }) => {
    try {
      await queue.replayRequests();
      console.log('[Workbox Sync] All queued requests replayed successfully!');
    } catch (error) {
      console.error('[Workbox Sync] Replay failed, will retry later:', error);
    }
  }
});

// 2. Register a route for offline mutations (e.g. submitting comments or posts)
registerRoute(
  ({ url }) => url.pathname.startsWith('/api/comments'),
  new NetworkOnly({
    plugins: [bgSyncPlugin], // Attach plugin to handle network failures
  }),
  'POST' // Match POST requests
);

```

---

## 3. Approach 2: Standalone Custom Queue Management

If you don't want to bind background sync directly to a routing strategy—or if you need to manually push requests into a queue from custom code—use the **`Queue`** class directly.

```javascript
// sw.js (Service Worker)
import { Queue } from 'workbox-background-sync';

// 1. Instantiate a standalone Queue
const offlineQueue = new Queue('manual-submission-queue', {
  maxRetentionTime: 12 * 60, // Retain failed requests for 12 hours
});

// 2. Intercept custom fetch events manually
self.addEventListener('fetch', (event) => {
  // Intercept POST requests sent to /api/orders
  if (event.request.method === 'POST' && event.request.url.includes('/api/orders')) {
    
    // Clone request before executing fetch
    const requestClone = event.request.clone();

    event.respondWith(
      fetch(event.request).catch(async (error) => {
        console.warn('[Workbox Queue] Network failed. Pushing request to queue...');

        // Save cloned request into IndexedDB queue
        await offlineQueue.pushRequest({ request: requestClone });

        // Return a custom synthetic response to the page so UI can inform the user
        return new Response(
          JSON.stringify({
            status: 'queued',
            message: 'You are offline. Your order was queued and will send automatically when online.'
          }),
          {
            status: 202, // 202 Accepted
            headers: { 'Content-Type': 'application/json' }
          }
        );
      })
    );
  }
});

```

---

## 4. Main Thread Client Integration (`app.js`)

On the client side, standard `fetch()` requests will return as usual when online. When offline, your Service Worker or strategy handles queuing transparently.

```javascript
// app.js (Main Thread)
async function submitComment(commentData) {
  try {
    const response = await fetch('/api/comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(commentData),
    });

    if (response.status === 202) {
      const result = await response.json();
      alert(result.message); // Show queued feedback
    } else if (response.ok) {
      console.log('Comment posted immediately online!');
    }
  } catch (error) {
    // If browser doesn't support BackgroundSync, listen to online event as fallback
    if (!('SyncManager' in window)) {
      console.warn('SyncManager not supported. Listening for online event...');
      window.addEventListener('online', () => {
        console.log('Online restored. Resending pending actions...');
      }, { once: true });
    }
  }
}

```

---

## 5. Key Configuration Options

| Option                  | Type       | Default              | Description                                                                                      |
| ----------------------- | ---------- | -------------------- | ------------------------------------------------------------------------------------------------ |
| **`maxRetentionTime`**  | `number`   | `2880` (48 hours)    | Maximum time (in minutes) a request remains in the `IndexedDB` queue before being purged.        |
| **`onSync`**            | `function` | Default replay logic | Overrides default replay behavior. Invoked when the `sync` event fires or connectivity recovers. |
| **`forceSyncFallback`** | `boolean`  | `false`              | Forces the queue to replay using the `online` window event instead of native `SyncManager`.      |

Explain how to configure Vite PWA plugin with Workbox and custom Service Worker with code examples

Using `vite-plugin-pwa` with **Vite** allows you to manage Progressive Web App features, precaching, and runtime strategies cleanly.

To use a **custom Service Worker** alongside **Workbox**, the plugin provides the **`injectManifest`** strategy. This mode lets you write custom event listeners (like `push`, `notificationclick`, or custom messages) in your own Service Worker file while `vite-plugin-pwa` automatically injects the compiled Workbox precache manifest at build time.

---

## 1. Project Setup & Configuration

### A. Install Dependencies

```bash
npm install -D vite-plugin-pwa workbox-precaching workbox-routing workbox-strategies workbox-expiration

```

---

### B. Configure `vite.config.js`

Set `strategies: 'injectManifest'` and specify your custom Service Worker file (`src/sw.js`).

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    VitePWA({
      // 1. Use injectManifest strategy for custom Service Worker code
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.js',

      // 2. Control Service Worker behavior
      registerType: 'prompt', // 'prompt' asks user before updating; 'autoUpdate' reloads automatically
      injectRegister: 'script', // Automatically injects registration script into index.html

      // 3. Configure Workbox options for injectManifest
      injectManifest: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'], // Files to precache
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024, // Increase limit to 3MB if needed
      },

      // 4. Web App Manifest
      manifest: {
        name: 'My Custom Vite PWA',
        short_name: 'VitePWA',
        description: 'Vite PWA with Workbox and Custom Service Worker',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },

      devOptions: {
        enabled: true, // Enable PWA features during 'vite dev' development
        type: 'module',
      },
    }),
  ],
});

```

---

## 2. Step 2: Creating the Custom Service Worker (`src/sw.js`)

In `src/sw.js`, import Workbox modules and include **`self.__WB_MANIFEST`**. At build time, `vite-plugin-pwa` replaces `self.__WB_MANIFEST` with the array of precached assets generated from your build output.

```javascript
// src/sw.js
import { precacheAndRoute, cleanupOutdatedCaches } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { CacheFirst, NetworkFirst, StaleWhileRevalidate } from 'workbox-strategies';
import { ExpirationPlugin } from 'workbox-expiration';

// 1. Clean up old Workbox cache entries from previous builds
cleanupOutdatedCaches();

// 2. Precache assets generated by Vite build (CRITICAL)
// vite-plugin-pwa injects the manifest array into self.__WB_MANIFEST
precacheAndRoute(self.__WB_MANIFEST || []);

// ====================================================
// 3. WORKBOX RUNTIME ROUTING
// ====================================================

// Cache images with CacheFirst (Max 60 entries, 30 days)
registerRoute(
  ({ request }) => request.destination === 'image',
  new CacheFirst({
    cacheName: 'images-cache',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 60,
        maxAgeSeconds: 30 * 24 * 60 * 60,
      }),
    ],
  })
);

// NetworkFirst for API calls
registerRoute(
  ({ url }) => url.pathname.startsWith('/api/'),
  new NetworkFirst({
    cacheName: 'api-cache',
    networkTimeoutSeconds: 3,
  })
);

// ====================================================
// 4. CUSTOM SERVICE WORKER EVENT LISTENERS
// ====================================================

// A. Handle 'skipWaiting' message sent from main thread UI update prompt
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// B. Custom Push Notification Listener
self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : { title: 'Notification', body: 'New update available!' };
  
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: '/pwa-192x192.png',
    })
  );
});

// C. Custom Notification Click Handler
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow('/')
  );
});

```

---

## 3. Step 3: Registering & Handling Updates in UI (`src/main.js`)

Use the virtual module **`virtual:pwa-register`** provided by `vite-plugin-pwa` to prompt the user when a new Service Worker build is ready.

```javascript
// src/main.js
import { registerSW } from 'virtual:pwa-register';

// Register Service Worker with an update prompt
const updateSW = registerSW({
  onNeedRefresh() {
    // Triggered when a new Service Worker is waiting to activate
    showUpdateToast();
  },
  onOfflineReady() {
    console.log('App is ready to work offline!');
  },
});

function showUpdateToast() {
  const toast = document.createElement('div');
  toast.id = 'pwa-toast';
  toast.innerHTML = `
    <div style="position: fixed; bottom: 20px; right: 20px; background: #333; color: #fff; padding: 16px; border-radius: 8px; z-index: 10000;">
      <p style="margin: 0 0 8px 0;">A new version of the app is available!</p>
      <button id="pwa-refresh-btn" style="background: #007bff; color: #fff; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer;">
        Reload & Update
      </button>
    </div>
  `;

  document.body.appendChild(toast);

  document.getElementById('pwa-refresh-btn').addEventListener('click', () => {
    // Triggers self.skipWaiting() inside src/sw.js and reloads the browser tab
    updateSW(true);
  });
}

```

---

## 4. Key Takeaways & Common Pitfalls

1. **`self.__WB_MANIFEST` is mandatory:** When using `strategies: 'injectManifest'`, you **must** include `precacheAndRoute(self.__WB_MANIFEST)` in `src/sw.js`. If omitted, the build will throw an error or fail to precache Vite assets.
2. **Virtual Import Types:** If using TypeScript, add `"vite-plugin-pwa/client"` to the `compilerOptions.types` array inside `tsconfig.json` to enable type support for `virtual:pwa-register`.
3. **Build Testing:** Test Service Worker updates by building the app using `npm run build` and serving the output with `npx serve dist`.

Explain Web Push API and Notification API in Service Workers with code examples

The **Web Push API** and **Notification API** work together to allow web applications to deliver real-time messages to users—even when the website or web browser tab is completely closed.

Although often discussed together, they handle two distinct responsibilities:

1. **Push API:** Receives push messages sent from your application server via a browser vendor's **Push Service** (such as Firebase Cloud Messaging or Apple Push Notification service) to the Service Worker in the background.
2. **Notification API:** Displays native desktop or mobile operating system notifications to the user.

---

## Architecture Flow

```text
┌──────────────────┐    1. Send Push Payload     ┌──────────────────┐
│ Application      │ ──────────────────────────► │ Browser Push     │
│ Server (Node/Go) │                             │ Service (FCM)    │
└──────────────────┘                             └────────┬─────────┘
                                                          │
                                                          │ 2. Route Push Message
                                                          ▼
┌──────────────────┐    3. Display OS Alert      ┌──────────────────┐
│ User Operating   │ ◄────────────────────────── │ Service Worker   │
│ System (Desktop) │                             │ (sw.js)          │
└──────────────────┘                             └──────────────────┘

```

---

## 1. Step 1: Requesting Permission & Subscribing (`app.js`)

Before receiving push notifications, you must request permission from the user and generate a **PushSubscription** object containing a unique endpoint URL and encryption keys.

```javascript
// app.js (Main Thread)
const VAPID_PUBLIC_KEY = 'YOUR_VAPID_PUBLIC_KEY_HERE'; // Generated on your server

async function subscribeToWebPush() {
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
    console.warn('Push Messaging is not supported in this browser.');
    return;
  }

  try {
    // 1. Request Notification Permission
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      throw new Error('Notification permission was denied by the user.');
    }

    // 2. Wait for Service Worker registration
    const registration = await navigator.serviceWorker.ready;

    // 3. Subscribe to the Push Service using VAPID key
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true, // Guarantees every push shows a visible notification
      applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
    });

    console.log('User Push Subscription:', JSON.stringify(subscription));

    // 4. Send subscription keys to your backend server to save in DB
    await fetch('/api/save-subscription', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(subscription)
    });

    console.log('Push Subscription saved to server successfully!');

  } catch (error) {
    console.error('Failed to subscribe user to push notifications:', error);
  }
}

// Utility function: Convert VAPID base64 string to Uint8Array
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

```

---

## 2. Step 2: Handling Push & Clicks in Service Worker (`sw.js`)

In the Service Worker, listen for the **`push`** event to extract payload data and invoke `registration.showNotification()`. Listen for the **`notificationclick`** event to open or focus tabs when the user clicks the notification banner.

```javascript
// sw.js (Service Worker)

// A. Listen for incoming Push Events from Push Service
self.addEventListener('push', (event) => {
  let data = { title: 'New Notification', body: 'You have a new update!', url: '/' };

  if (event.data) {
    try {
      data = event.data.json(); // Parse JSON payload sent from server
    } catch (e) {
      data.body = event.data.text();
    }
  }

  const options = {
    body: data.body,
    icon: '/images/notification-icon.png',
    badge: '/images/badge-icon.png',
    vibrate: [100, 50, 100],
    data: {
      url: data.url || '/' // Attach target URL to notification metadata
    },
    actions: [
      { action: 'open', title: 'View Details' },
      { action: 'dismiss', title: 'Dismiss' }
    ]
  };

  // Keep Service Worker active until notification is shown
  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// B. Listen for User Clicks on the Notification
self.addEventListener('notificationclick', (event) => {
  event.notification.close(); // Close the notification banner

  const targetUrl = event.notification.data.url;

  if (event.action === 'dismiss') {
    return; // User clicked "Dismiss" action button
  }

  // Focus an existing tab if open, otherwise open a new browser tab
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url === targetUrl && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});

```

---

## 3. Step 3: Sending Push Messages from Backend (Node.js Example)

On your backend server, use the **`web-push`** library to encrypt the payload and dispatch it to the browser's push endpoint using VAPID authentication keys.

```javascript
// server.js (Node.js Backend)
const webpush = require('web-push');

// Generate once and store securely in environment variables
const vapidKeys = {
  publicKey: 'YOUR_VAPID_PUBLIC_KEY_HERE',
  privateKey: 'YOUR_VAPID_PRIVATE_KEY_HERE'
};

webpush.setVapidDetails(
  'mailto:admin@example.com',
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

// Trigger Push Notification to a saved user subscription
async function sendPushNotification(userSubscription) {
  const payload = JSON.stringify({
    title: 'Order Shipped! 📦',
    body: 'Your package #1042 has been dispatched and is on its way.',
    url: 'https://example.com/orders/1042'
  });

  try {
    await webpush.sendNotification(userSubscription, payload);
    console.log('Push notification sent successfully!');
  } catch (error) {
    if (error.statusCode === 410 || error.statusCode === 404) {
      console.warn('Subscription expired or unsubscribed. Delete from DB.');
    } else {
      console.error('Error sending push notification:', error);
    }
  }
}

```

---

## 4. Key Rules & Constraints

1. **HTTPS Required:** Web Push requires an HTTPS origin (or `localhost` during development).
2. **`userVisibleOnly: true` Required:** Browsers require every push event to display a visible OS notification via `showNotification()`. Silent background pushes without user notifications are restricted to prevent tracking abuses.
3. **VAPID Keys:** Voluntary Application Server Identification (VAPID) authenticates your backend server with the browser vendor's Push Service without requiring proprietary API accounts.

Explain IndexedDB API with code examples and promises wrappers

**IndexedDB** is a low-level, transactional database API built directly into modern web browsers. Unlike `localStorage` (which is synchronous, limited to ~5MB, and stores only plain strings), IndexedDB is **asynchronous**, supports **large storage capacities** (hundreds of megabytes or gigabytes), and lets you store complex structured JavaScript objects, Files, and Blobs indexed with high-performance keys.

---

## 1. Core Concepts

* **Database (`IDBDatabase`):** The top-level container holding your application data. A single origin can have multiple databases.
* **Object Store (`IDBObjectStore`):** The equivalent of a table in relational databases or a collection in MongoDB. It holds records structured as key-value pairs.
* **Key Path & Auto Increment:** A key path defines which property on your objects serves as the primary key (e.g., `keyPath: "id"`).
* **Index (`IDBIndex`):** A secondary lookup mechanism allowing you to search object stores by properties other than the primary key (e.g., finding a user by their `email`).
* **Transaction (`IDBTransaction`):** All database operations (reads and writes) must happen inside a transaction. If any step fails, the entire transaction rolls back automatically.

---

## 2. Raw Native IndexedDB API Example

The raw IndexedDB API uses a legacy, request-based event model (`onsuccess`, `onerror`, `onupgradeneeded`).

```javascript
// Open or create a database named 'ShopDB' at version 1
const request = indexedDB.open('ShopDB', 1);

// Triggered ONLY when opening a database for the first time or bumping the version number
request.onupgradeneeded = (event) => {
  const db = event.target.result;

  // Create an Object Store named 'products' with 'id' as the primary key
  if (!db.objectStoreNames.contains('products')) {
    const store = db.createObjectStore('products', { keyPath: 'id', autoIncrement: true });
    
    // Create a secondary index to search products by category
    store.createIndex('by_category', 'category', { unique: false });
  }
};

request.onsuccess = (event) => {
  const db = event.target.result;
  console.log('Database opened successfully!');

  // Perform a Read/Write Transaction
  const transaction = db.transaction(['products'], 'readwrite');
  const store = transaction.objectStore('products');

  // Add a new product
  const addRequest = store.add({
    name: 'Wireless Mouse',
    category: 'Electronics',
    price: 29.99
  });

  addRequest.onsuccess = () => {
    console.log('Product added with generated ID:', addRequest.result);
  };

  transaction.oncomplete = () => {
    console.log('Transaction committed successfully.');
  };

  transaction.onerror = (event) => {
    console.error('Transaction failed:', event.target.error);
  };
};

request.onerror = (event) => {
  console.error('Failed to open database:', event.target.error);
};

```

---

## 3. Creating a Custom Promise Wrapper

Because native IndexedDB relies on nested request callbacks, wrapping operations in native Promises allows you to use clean `async/await` syntax.

```javascript
// db-wrapper.js

class SimpleDB {
  constructor(dbName, version) {
    this.dbName = dbName;
    this.version = version;
    this.db = null;
  }

  // Open database connection
  open(upgradeCallback) {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onupgradeneeded = (e) => upgradeCallback(e.target.result);
      request.onsuccess = (e) => {
        this.db = e.target.result;
        resolve(this.db);
      };
      request.onerror = (e) => reject(e.target.error);
    });
  }

  // Generic write (add or update)
  put(storeName, item) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.put(item);

      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  // Generic get by key
  get(storeName, key) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.get(key);

      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  // Get all items in an object store
  getAll(storeName) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.getAll();

      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  // Query by secondary index
  getAllFromIndex(storeName, indexName, query) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const index = store.index(indexName);
      const req = index.getAll(query);

      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
}

// ====================================================
// Usage with async/await
// ====================================================
async function runDemo() {
  const myDB = new SimpleDB('AsyncShopDB', 1);

  // Initialize DB
  await myDB.open((db) => {
    if (!db.objectStoreNames.contains('items')) {
      const store = db.createObjectStore('items', { keyPath: 'sku' });
      store.createIndex('by_type', 'type');
    }
  });

  // Write record
  await myDB.put('items', { sku: 'SKU-100', name: 'Mechanical Keyboard', type: 'Hardware', price: 89.99 });
  await myDB.put('items', { sku: 'SKU-200', name: 'USB-C Cable', type: 'Hardware', price: 12.99 });

  // Read record
  const item = await myDB.get('items', 'SKU-100');
  console.log('Fetched single item:', item);

  // Query index
  const hardwareItems = await myDB.getAllFromIndex('items', 'by_type', 'Hardware');
  console.log('All hardware items:', hardwareItems);
}

runDemo();

```

---

## 4. Industry Standard: The `idb` Promise Library

In production projects, writing custom wrappers is rarely necessary. The official **`idb` library** (by Jake Archibald / Google) mirrors the native API while converting all transactions and requests into Promise-returning interfaces.

```bash
npm install idb

```

```javascript
import { openDB } from 'idb';

async function initProductionDB() {
  const db = await openDB('ProductionStore', 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('orders')) {
        const orderStore = db.createObjectStore('orders', { keyPath: 'orderId' });
        orderStore.createIndex('by_status', 'status');
      }
    },
  });

  // Simple CRUD operations
  await db.put('orders', { orderId: 'ORD-501', status: 'SHIPPED', total: 145.50 });
  
  const order = await db.get('orders', 'ORD-501');
  console.log('Order status:', order.status);

  // Explicit multi-step transaction
  const tx = db.transaction('orders', 'readwrite');
  const store = tx.objectStore('orders');
  
  await store.put({ orderId: 'ORD-502', status: 'PENDING', total: 49.99 });
  await store.delete('ORD-501');
  
  // Wait for the full transaction to commit safely to disk
  await tx.done;
}

initProductionDB();

```

---

## Summary Comparison

| Feature              | `localStorage`          | Raw IndexedDB                            | `idb` Promise Wrapper                    |
| -------------------- | ----------------------- | ---------------------------------------- | ---------------------------------------- |
| **API Style**        | Synchronous Key-Value   | Asynchronous Event Callbacks             | Asynchronous `async/await` Promises      |
| **Storage Capacity** | ~5 MB                   | Hundreds of MBs / GBs                    | Hundreds of MBs / GBs                    |
| **Data Types**       | Strings only            | Structured objects, Arrays, Blobs, Files | Structured objects, Arrays, Blobs, Files |
| **Querying**         | Manual parsing required | Primary keys & Secondary Indexes         | Primary keys & Secondary Indexes         |
| **Transactions**     | None                    | Native support                           | Native support (`await tx.done`)         |

Explain how to manage IndexedDB inside a SharedWorker with code examples

Managing IndexedDB inside a **SharedWorker** centralizes all client-side database reads, writes, and schema migrations into a single multi-tab thread.

Instead of having multiple browser tabs opening separate IndexedDB connections—which leads to `versionchange` locks, schema upgrade blocks, and race conditions—all open tabs delegate database interactions to the SharedWorker through a unified `MessagePort` architecture.

---

## 1. Architectural Overview

```text
┌─────────────────┐       MessagePort.postMessage({ type: 'ADD_USER' })
│ Tab 1 (Client)  │ ──────────────────────────────────────────┐
└─────────────────┘                                           │
                                                              ▼
┌─────────────────┐       MessagePort.postMessage(...)    ┌────────────────────────┐
│ Tab 2 (Client)  │ ─────────────────────────────────► │ SharedWorker           │
└─────────────────┘                                   │  - Single IDB Connection│
                                                      │  - Handles Locks/State │
┌─────────────────┐       MessagePort.postMessage(...)    └───────────┬────────────┘
│ Tab 3 (Client)  │ ──────────────────────────────────────────┘           │
└─────────────────┘                                                       │
                                                                          ▼
                                                              ┌────────────────────────┐
                                                              │ IndexedDB Engine       │
                                                              └────────────────────────┘

```

---

## 2. Step 1: The SharedWorker Script (`db-worker.js`)

The SharedWorker opens a **single** persistent connection to IndexedDB, listens for incoming messages from connected tabs, executes database operations safely, and broadcasts mutations back to all open tabs.

```javascript
// db-worker.js

// Track all active tab ports for broadcasting
const connectedPorts = new Set();
let db = null;

// Initialize IndexedDB connection inside the SharedWorker
function initDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("AppSharedDB", 1);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains("users")) {
        db.createObjectStore("users", { keyPath: "id" });
      }
    };

    request.onsuccess = (event) => {
      db = event.target.result;
      console.log("[SharedWorker] IndexedDB connected successfully.");
      resolve(db);
    };

    request.onerror = (event) => {
      console.error("[SharedWorker] IndexedDB error:", event.target.error);
      reject(event.target.error);
    };
  });
}

// Start database connection
const dbPromise = initDB();

// Handle tab connections
self.onconnect = (event) => {
  const port = event.ports[0];
  connectedPorts.add(port);
  port.start();

  port.onmessage = async (event) => {
    const { id, action, payload } = event.data;

    // Ensure DB is initialized before processing requests
    await dbPromise;

    try {
      let result;

      switch (action) {
        case "GET_ALL_USERS":
          result = await getAllUsers();
          port.postMessage({ id, success: true, result });
          break;

        case "ADD_USER":
          result = await addUser(payload);
          port.postMessage({ id, success: true, result });

          // Broadcast change to ALL other open tabs
          broadcastEvent("USER_ADDED", result, port);
          break;

        default:
          port.postMessage({ id, success: false, error: "Unknown action" });
      }
    } catch (error) {
      port.postMessage({ id, success: false, error: error.message });
    }
  };

  // Clean up disconnected ports
  port.onmessageerror = () => connectedPorts.delete(port);
};

// ====================================================
// IndexedDB Helper Operations
// ====================================================

function getAllUsers() {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("users", "readonly");
    const store = tx.objectStore("users");
    const request = store.getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function addUser(user) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("users", "readwrite");
    const store = tx.objectStore("users");
    const request = store.put(user);

    request.onsuccess = () => resolve(user);
    request.onerror = () => reject(request.error);
  });
}

// Broadcast updates to all connected tabs except sender (optional)
function broadcastEvent(type, payload, senderPort) {
  const message = { type, payload, isBroadcast: true };
  connectedPorts.forEach((p) => {
    if (p !== senderPort) {
      p.postMessage(message);
    }
  });
}

```

---

## 3. Step 2: The Main Thread Client (`db-client.js`)

Tabs interact with the SharedWorker using a Promise-based RPC (Remote Procedure Call) wrapper. Each request attaches a unique request ID so responses can be matched cleanly.

```javascript
// db-client.js
class SharedDBClient {
  constructor() {
    this.worker = new SharedWorker("db-worker.js");
    this.port = this.worker.port;
    this.pendingRequests = new Map();
    this.requestId = 0;

    this.init();
  }

  init() {
    this.port.start();

    // Listen for responses and broadcast events from SharedWorker
    this.port.onmessage = (event) => {
      const { id, success, result, error, isBroadcast, type, payload } = event.data;

      // Handle real-time broadcast updates from other tabs
      if (isBroadcast) {
        console.log(`[Tab UI Sync] Received broadcast event "${type}":`, payload);
        this.onBroadcastReceived(type, payload);
        return;
      }

      // Resolve pending RPC request Promise
      if (this.pendingRequests.has(id)) {
        const { resolve, reject } = this.pendingRequests.get(id);
        this.pendingRequests.delete(id);

        if (success) {
          resolve(result);
        } else {
          reject(new Error(error));
        }
      }
    };
  }

  // Generic request dispatcher returning a Promise
  sendRequest(action, payload = null) {
    return new Promise((resolve, reject) => {
      const id = ++this.requestId;
      this.pendingRequests.set(id, { resolve, reject });

      this.port.postMessage({ id, action, payload });
    });
  }

  // API Methods
  getAllUsers() {
    return this.sendRequest("GET_ALL_USERS");
  }

  addUser(user) {
    return this.sendRequest("ADD_USER", user);
  }

  // Hook for UI updates when another tab modifies the DB
  onBroadcastReceived(type, payload) {
    if (type === "USER_ADDED") {
      const userList = document.querySelector("#user-list");
      if (userList) {
        const li = document.createElement("li");
        li.textContent = `${payload.name} (ID: ${payload.id})`;
        userList.appendChild(li);
      }
    }
  }
}

// ====================================================
// Usage inside Web Page
// ====================================================
const dbClient = new SharedDBClient();

// Add user on button click
document.querySelector("#addBtn").addEventListener("click", async () => {
  const newUser = { id: Date.now(), name: "Alice" };
  await dbClient.addUser(newUser);
  console.log("User saved via SharedWorker!");
});

// Fetch all users on load
window.addEventListener("DOMContentLoaded", async () => {
  const users = await dbClient.getAllUsers();
  console.log("Loaded users:", users);
});

```

---

## 4. Key Advantages of This Pattern

1. **Eliminates `versionchange` Lock Conflicts:** Because only one thread holds a database connection, opening 50 tabs won't trigger database lock contention or `onblocked` errors during schema migrations.
2. **Built-in Cross-Tab Broadcasting:** When Tab 1 writes data, the SharedWorker automatically pushes the change notification to Tabs 2, 3, and 4 over open `MessagePort` channels.
3. **Connection Pooling:** Cuts down memory and CPU overhead by maintaining a single database instance instead of spawning multiple connections across tabs.

---

## Summary Comparison

| Metric               | Tab-Direct IndexedDB                      | SharedWorker IndexedDB                           |
| -------------------- | ----------------------------------------- | ------------------------------------------------ |
| **Connection Count** | $1$ connection per open tab               | Exactly $1$ connection total                     |
| **Locking Overhead** | Multi-tab transaction & schema locks      | Serialized inside a single thread                |
| **Cross-Tab Sync**   | Requires manual `BroadcastChannel` wiring | Handled naturally via SharedWorker message ports |
| **Browser Support**  | All modern browsers                       | Chromium, Firefox, Safari (v16+)                 |

Explain how to manage a single WebSocket connection and IndexedDB inside a SharedWorker with code examples

Combining a **SharedWorker**, a **single WebSocket connection**, and **IndexedDB** establishes a centralized background hub for multi-tab web applications.

Instead of every open tab establishing its own WebSocket connection and running separate database reads/writes, the SharedWorker centralizes these responsibilities:

1. **Single WebSocket Management:** Maintains one persistent real-time socket connection regardless of how many tabs the user opens.
2. **Centralized Data Storage:** Persists incoming real-time socket payloads directly into **IndexedDB** without multi-tab locking conflicts or race conditions.
3. **Cross-Tab State Broadcasting:** Distributes live socket events and database updates to all connected tabs over `MessagePort` instances.

---

## Architectural Overview

```text
┌──────────────┐      MessagePort.postMessage({ type: 'SEND_SOCKET' })
│ Tab A        │ ─────────────────────────────────────────────┐
└──────────────┘                                              │
                                                              ▼
┌──────────────┐      MessagePort.postMessage(...)     ┌─────────────────────────────┐
│ Tab B        │ ────────────────────────────────────► │ SharedWorker                │
└──────────────┘                                       │  - Single WebSocket         │
                                                       │  - Single IDB Connection    │
┌──────────────┐      MessagePort.postMessage(...)     └──────┬──────────────┬───────┘
│ Tab C        │ ─────────────────────────────────────────────┘      │       │
└──────────────┘                                                     │       │
                                                      Incoming WS    │       │ Writes DB
                                                      Messages       │       │ Requests
                                                                     ▼       ▼
                                                          ┌──────────────┐ ┌───────────┐
                                                          │ WebSocket    │ │ IndexedDB │
                                                          │ Server       │ │ Engine    │
                                                          └──────────────┘ └───────────┘

```

---

## 1. Step 1: The SharedWorker Script (`shared-hub.js`)

The SharedWorker opens a single connection to IndexedDB, initializes a WebSocket instance, handles reconnects automatically, and routes incoming/outgoing messages across active tab ports.

```javascript
// shared-hub.js (SharedWorker)

const connectedPorts = new Set();
let db = null;
let socket = null;
let reconnectTimer = null;

// ====================================================
// 1. INDEXEDDB INITIALIZATION & HELPERS
// ====================================================
function initDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("AppHubDB", 1);

    request.onupgradeneeded = (e) => {
      const database = e.target.result;
      if (!database.objectStoreNames.contains("messages")) {
        database.createObjectStore("messages", { keyPath: "id" });
      }
    };

    request.onsuccess = (e) => {
      db = e.target.result;
      console.log("[SharedWorker] IndexedDB initialized.");
      resolve(db);
    };

    request.onerror = (e) => reject(e.target.error);
  });
}

function saveMessageToDB(message) {
  return new Promise((resolve, reject) => {
    if (!db) return reject(new Error("Database not ready"));
    const tx = db.transaction("messages", "readwrite");
    const store = tx.objectStore("messages");
    const req = store.put(message);

    req.onsuccess = () => resolve(message);
    req.onerror = () => reject(req.error);
  });
}

function getAllMessagesFromDB() {
  return new Promise((resolve, reject) => {
    if (!db) return reject(new Error("Database not ready"));
    const tx = db.transaction("messages", "readonly");
    const store = tx.objectStore("messages");
    const req = store.getAll();

    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// ====================================================
// 2. WEBSOCKET MANAGEMENT
// ====================================================
function initWebSocket() {
  if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) {
    return;
  }

  console.log("[SharedWorker] Connecting to WebSocket...");
  socket = new WebSocket("wss://echo.websocket.events"); // Public echo socket for testing

  socket.onopen = () => {
    console.log("[SharedWorker] WebSocket connection established.");
    broadcastToAllTabs({ type: "SOCKET_STATUS", status: "CONNECTED" });
  };

  socket.onmessage = async (event) => {
    console.log("[SharedWorker] Received WebSocket message:", event.data);

    const messageData = {
      id: Date.now() + Math.random().toString(36).substr(2, 4),
      text: event.data,
      timestamp: Date.now(),
    };

    try {
      // Step A: Persist payload directly into IndexedDB
      await saveMessageToDB(messageData);

      // Step B: Broadcast payload and update notification to all tabs
      broadcastToAllTabs({
        type: "NEW_MESSAGE",
        payload: messageData,
      });
    } catch (err) {
      console.error("[SharedWorker] Failed to persist socket message:", err);
    }
  };

  socket.onclose = () => {
    console.warn("[SharedWorker] WebSocket disconnected. Retrying in 3 seconds...");
    broadcastToAllTabs({ type: "SOCKET_STATUS", status: "DISCONNECTED" });

    // Auto-reconnect after delay
    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(initWebSocket, 3000);
  };

  socket.onerror = (err) => {
    console.error("[SharedWorker] WebSocket error:", err);
  };
}

function broadcastToAllTabs(message) {
  connectedPorts.forEach((port) => port.postMessage(message));
}

// ====================================================
// 3. TAB PORT COMMUNICATION & RPC HANDLER
// ====================================================
const dbPromise = initDB();

self.onconnect = (event) => {
  const port = event.ports[0];
  connectedPorts.add(port);
  port.start();

  // Initialize socket when at least one tab opens
  initWebSocket();

  port.onmessage = async (event) => {
    const { id, action, payload } = event.data;
    await dbPromise;

    try {
      switch (action) {
        case "GET_HISTORY": {
          const messages = await getAllMessagesFromDB();
          port.postMessage({ id, success: true, result: messages });
          break;
        }

        case "SEND_WEBSOCKET_MESSAGE": {
          if (socket && socket.readyState === WebSocket.OPEN) {
            socket.send(payload.text);
            port.postMessage({ id, success: true });
          } else {
            port.postMessage({ id, success: false, error: "WebSocket is not connected" });
          }
          break;
        }

        default:
          port.postMessage({ id, success: false, error: "Unknown action" });
      }
    } catch (error) {
      port.postMessage({ id, success: false, error: error.message });
    }
  };

  // Clean up port reference when tab closes
  port.onmessageerror = () => connectedPorts.delete(port);
};

```

---

## 2. Step 2: Main Thread Tab Client (`hub-client.js`)

Each open tab connects to `shared-hub.js`. It exposes a Promise-based request-response pattern for querying IndexedDB or sending socket messages, and registers a listener for live broadcast updates pushed from the SharedWorker.

```javascript
// hub-client.js
class SharedHubClient {
  constructor() {
    this.worker = new SharedWorker("shared-hub.js");
    this.port = this.worker.port;
    this.pendingRequests = new Map();
    this.requestId = 0;
    this.listeners = new Map();

    this.init();
  }

  init() {
    this.port.start();

    this.port.onmessage = (event) => {
      const data = event.data;

      // Check if message is a broadcast from the worker
      if (data.type) {
        this.emit(data.type, data.payload || data.status);
        return;
      }

      // Handle RPC Request/Response promises
      const { id, success, result, error } = data;
      if (this.pendingRequests.has(id)) {
        const { resolve, reject } = this.pendingRequests.get(id);
        this.pendingRequests.delete(id);

        if (success) {
          resolve(result);
        } else {
          reject(new Error(error));
        }
      }
    };
  }

  // Event Emitter for broadcasts
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  emit(event, payload) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach((cb) => cb(payload));
    }
  }

  // Dispatch message to SharedWorker
  sendRequest(action, payload = null) {
    return new Promise((resolve, reject) => {
      const id = ++this.requestId;
      this.pendingRequests.set(id, { resolve, reject });
      this.port.postMessage({ id, action, payload });
    });
  }

  // API Methods
  getHistory() {
    return this.sendRequest("GET_HISTORY");
  }

  sendMessageOverSocket(text) {
    return this.sendRequest("SEND_WEBSOCKET_MESSAGE", { text });
  }
}

```

---

## 3. Step 3: Integrating into Web Application UI

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>SharedWorker Hub Demo</title>
</head>
<body>
  <h1>Multi-Tab WebSocket & IndexedDB Hub</h1>
  <p>Status: <strong id="status">Connecting...</strong></p>

  <input type="text" id="msgInput" placeholder="Type a message..." />
  <button id="sendBtn">Send Message</button>

  <h3>Message History (Persisted in IndexedDB):</h3>
  <ul id="messageList"></ul>

  <script src="hub-client.js"></script>
  <script>
    const hub = new SharedHubClient();

    const statusEl = document.getElementById("status");
    const listEl = document.getElementById("messageList");
    const inputEl = document.getElementById("msgInput");
    const sendBtn = document.getElementById("sendBtn");

    // 1. Listen for real-time WebSocket connection status updates
    hub.on("SOCKET_STATUS", (status) => {
      statusEl.textContent = status;
      statusEl.style.color = status === "CONNECTED" ? "green" : "red";
    });

    // 2. Listen for real-time incoming messages pushed to all open tabs
    hub.on("NEW_MESSAGE", (msg) => {
      appendMessageToUI(msg);
    });

    // 3. Load persisted history from IndexedDB on page load
    window.addEventListener("DOMContentLoaded", async () => {
      try {
        const history = await hub.getHistory();
        history.forEach(appendMessageToUI);
      } catch (err) {
        console.error("Failed to load history:", err);
      }
    });

    // 4. Send message over WebSocket via SharedWorker
    sendBtn.addEventListener("click", async () => {
      const text = inputEl.value.trim();
      if (!text) return;

      try {
        await hub.sendMessageOverSocket(text);
        inputEl.value = "";
      } catch (err) {
        alert("Failed to send: " + err.message);
      }
    });

    function appendMessageToUI(msg) {
      const li = document.createElement("li");
      li.textContent = `[${new Date(msg.timestamp).toLocaleTimeString()}] ${msg.text}`;
      listEl.appendChild(li);
    }
  </script>
</body>
</html>

```

---

## Summary Advantages

| Feature                  | Standard Tab Approach                                                                   | SharedWorker Architecture                                                         |
| ------------------------ | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| **WebSocket Overhead**   | Opening $N$ tabs creates $N$ separate socket connections.                               | Maintains **exactly 1** socket connection across all tabs.                        |
| **Database Concurrency** | Tabs contend for IndexedDB transaction locks and trigger `onblocked` schema locks.      | All database reads/writes are serialized inside a **single thread**.              |
| **Real-time Sync**       | Requires manual `BroadcastChannel` or `localStorage` event wiring to update other tabs. | Worker pushes socket events and database payloads directly to all open tab ports. |

Explain how to build an offline-first sync engine using idb and Service Workers with code examples

An **offline-first sync engine** allows users to read, update, create, and delete data without an active network connection. All data mutations commit instantly to local storage using the **`idb` library** (IndexedDB wrapper) so the UI updates without delay. When network connectivity is restored, a **Service Worker** syncs pending local changes to the remote server in the background.

---

## 1. Architecture Overview

```text
               ┌─────────────────────────────────────────────────┐
               │                Main Thread UI                   │
               └──────────────┬───────────────────▲──────────────┘
                              │                   │
                     1. Write │                   │ 5. Sync Complete /
                        Local │                   │    UI Re-render
                              ▼                   │
               ┌──────────────────────────────────┴──────────────┐
               │  Local Storage (IndexedDB via `idb`)             │
               │  - Entity Stores (e.g., 'posts')                │
               │  - Outbox Mutation Store ('sync-outbox')        │
               └──────────────┬──────────────────────────────────┘
                              │
                              │ 2. Register Background Sync Tag
                              ▼
               ┌─────────────────────────────────────────────────┐
               │           Service Worker Background             │
               │  - Listens for 'sync' event                     │
               │  - Reads 'sync-outbox' from `idb`               │
               │  - Sends HTTP POST/PUT/DELETE to API            │
               └──────────────┬──────────────────────────────────┘
                              │
                              │ 3. Send HTTP Batch Request
                              ▼
               ┌─────────────────────────────────────────────────┐
               │                Remote REST API                  │
               └─────────────────────────────────────────────────┘

```

---

## 2. Step 1: Database Setup (`db.js`)

Define two primary object stores:

1. **Entity Store (`posts`):** Stores local application records (cached from server or created offline).
2. **Outbox Store (`sync-outbox`):** Tracks pending mutations (POST, PUT, DELETE) queued while offline.

```javascript
// db.js
import { openDB } from 'idb';

const DB_NAME = 'OfflineSyncApp';
const DB_VERSION = 1;

export async function initDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // 1. Primary Data Store
      if (!db.objectStoreNames.contains('posts')) {
        db.createObjectStore('posts', { keyPath: 'id' });
      }

      // 2. Outbox Store for offline mutations
      if (!db.objectStoreNames.contains('sync-outbox')) {
        const outbox = db.createObjectStore('sync-outbox', {
          keyPath: 'id',
          autoIncrement: true,
        });
        outbox.createIndex('by-timestamp', 'timestamp');
      }
    },
  });
}

```

---

## 3. Step 2: Optimistic Local Writes & Queueing (`sync-manager.js`)

When a user creates or updates a record:

1. Generate a temporary client-side ID (e.g., `temp-1723000000000`).
2. Write the record directly to the `posts` store so the UI updates **instantly**.
3. Queue a mutation record into `sync-outbox`.
4. Register a Service Worker **Background Sync** event (`'sync-posts'`).

```javascript
// sync-manager.js
import { initDB } from './db.js';

export async function savePostOptimistically(postData) {
  const db = await initDB();

  // Create temporary record for immediate local rendering
  const tempId = postData.id || `temp-${Date.now()}`;
  const postRecord = { ...postData, id: tempId, syncStatus: 'pending' };

  // Use a single transaction to update both stores atomically
  const tx = db.transaction(['posts', 'sync-outbox'], 'readwrite');
  
  // 1. Save to local data store
  await tx.objectStore('posts').put(postRecord);

  // 2. Save mutation payload to outbox queue
  await tx.objectStore('sync-outbox').put({
    tempId,
    endpoint: '/api/posts',
    method: postData.id && !postData.id.startsWith('temp') ? 'PUT' : 'POST',
    body: postData,
    timestamp: Date.now(),
  });

  await tx.done;

  // 3. Register Background Sync with Service Worker
  if ('serviceWorker' in navigator && 'SyncManager' in window) {
    const registration = await navigator.serviceWorker.ready;
    await registration.sync.register('sync-posts');
  } else {
    // Fallback: If Background Sync isn't supported, trigger manual sync online
    window.dispatchEvent(new CustomEvent('manual-sync-trigger'));
  }

  return postRecord;
}

```

---

## 4. Step 3: Background Sync Processing (`sw.js`)

In the Service Worker:

1. Listen for the **`sync`** event matching the tag `'sync-posts'`.
2. Retrieve pending mutations from `sync-outbox` ordered by timestamp.
3. Post mutations to the server API.
4. Replace temporary client IDs with official server IDs and clear processed outbox items.

```javascript
// sw.js (Service Worker)
import { openDB } from 'idb';

const DB_NAME = 'OfflineSyncApp';
const DB_VERSION = 1;

self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-posts') {
    event.waitUntil(processOutboxQueue());
  }
});

async function processOutboxQueue() {
  const db = await openDB(DB_NAME, DB_VERSION);
  const tx = db.transaction('sync-outbox', 'readonly');
  const mutations = await tx.objectStore('sync-outbox').getAll();

  for (const mutation of mutations) {
    try {
      console.log(`[SW Sync] Processing mutation ID ${mutation.id}...`);

      const response = await fetch(mutation.endpoint, {
        method: mutation.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mutation.body),
      });

      if (response.ok) {
        const serverData = await response.json();

        // Atomic update: swap temp ID for real server ID & remove outbox entry
        const updateTx = db.transaction(['posts', 'sync-outbox'], 'readwrite');
        
        // Remove temporary record if server generated a new ID
        if (mutation.tempId !== serverData.id) {
          await updateTx.objectStore('posts').delete(mutation.tempId);
        }

        // Save server-confirmed record
        await updateTx.objectStore('posts').put({ ...serverData, syncStatus: 'synced' });

        // Delete processed outbox item
        await updateTx.objectStore('sync-outbox').delete(mutation.id);

        await updateTx.done;
        
        // Notify open tabs about sync completion
        notifyTabs({ type: 'SYNC_COMPLETE', id: serverData.id });
      } else if (response.status >= 400 && response.status < 500) {
        // Unrecoverable client error (e.g. 400 Bad Request): discard outbox item
        await db.delete('sync-outbox', mutation.id);
      }
    } catch (error) {
      console.error(`[SW Sync] Network error during sync. Will retry later:`, error);
      // Re-throw error so the browser reschedules retry with exponential backoff
      throw error;
    }
  }
}

function notifyTabs(message) {
  self.clients.matchAll({ type: 'window' }).then((clients) => {
    clients.forEach((client) => client.postMessage(message));
  });
}

```

---

## 5. Step 4: Connecting the Main UI (`app.js`)

Render content directly from IndexedDB on page load. Listen for Service Worker messages and window connection events to refresh the UI automatically.

```javascript
// app.js
import { initDB } from './db.js';
import { savePostOptimistically } from './sync-manager.js';

// 1. Initial Page Load: Render directly from local IndexedDB
async function renderPosts() {
  const db = await initDB();
  const posts = await db.getAll('posts');

  const listEl = document.getElementById('posts-list');
  listEl.innerHTML = posts
    .map(
      (p) => `
    <li>
      <strong>${p.title}</strong> 
      ${p.syncStatus === 'pending' ? '<span class="badge">⏳ Pending Sync</span>' : ''}
    </li>`
    )
    .join('');
}

// 2. Handle Form Submission
document.getElementById('post-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const titleInput = document.getElementById('post-title');

  // Perform instant optimistic save
  await savePostOptimistically({ title: titleInput.value });
  titleInput.value = '';

  // Re-render immediately from local store
  await renderPosts();
});

// 3. Listen for sync completion messages from Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('message', (event) => {
    if (event.data.type === 'SYNC_COMPLETE') {
      console.log('Sync confirmed by server! Re-rendering UI...');
      renderPosts();
    }
  });
}

// Initial render
renderPosts();

```

---

## Key Design Considerations

| Challenge               | Strategy                          | Solution                                                                                                          |
| ----------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Instant UI Updates**  | **Optimistic UI**                 | Write immediately to IndexedDB with a temporary client key before network requests resolve.                       |
| **Unreliable Networks** | **Outbox Queue Pattern**          | Decouple UI saves from API calls by storing mutation payloads in a `sync-outbox` queue.                           |
| **Conflict Resolution** | **Server Wins / Last Write Wins** | Overwrite local temporary records with server-validated payloads once the network sync completes.                 |
| **Browser Support**     | **Sync Fallback**                 | Listen for `window.addEventListener('online')` on browsers that lack native `SyncManager` support (e.g., Safari). |
