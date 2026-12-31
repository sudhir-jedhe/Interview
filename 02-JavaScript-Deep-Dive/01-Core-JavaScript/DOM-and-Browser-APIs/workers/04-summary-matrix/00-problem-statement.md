# Summary Matrix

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
| **Cache Only**             | ⚡ Fastest | ❌ Never updates                                | ✅ Excellent     | Pre-cached core app shell assets (e.g. offline.html).     |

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

## 3. High-Level Management with Workbox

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

When updating a Service Worker, managing **cache versioning** and understanding the **Service Worker lifecycle** is critical.

Without proper versioning and activation management, users can get stuck on old cached JavaScript/CSS assets indefinitely, or the application might crash due to mismatched cache assets between old and new versions.

---

## 1. The Service Worker Lifecycle

A Service Worker goes through three distinct phases:

```text
 ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
 │  Installing  │ ──► │   Waiting    │ ──► │  Activated   │
 │ (Pre-caches) │     │ (Skip-Waiting│     │(Cleans old   │
 └──────────────┘     │   required)  │     │  caches)     │
                      └──────────────┘     └──────────────┘

```

1. **Install (`install` event):** The browser detects byte changes in `sw.js`. It downloads the new file and triggers the `install` event to pre-cache static assets for the **new version**.
2. **Waiting / Installed:** The new Service Worker is ready, but it enters a **waiting state** so it does not interrupt open browser tabs running the old version.
3. **Activate (`activate` event):** Once all open tabs running the old version are closed (or skipped via `skipWaiting()`), the new Service Worker activates and cleans up **outdated cache versions**.

---

## 2. Complete Production Implementation (`sw.js`)

Here is a full Service Worker implementation demonstrating cache versioning, immediate activation (`skipWaiting`), and automatic cleanup of legacy caches (`caches.delete`).

```javascript
// Change version string whenever updating assets/code
const CACHE_VERSION = "v2";
const STATIC_CACHE = `static-assets-${CACHE_VERSION}`;
const DYNAMIC_CACHE = `dynamic-data-${CACHE_VERSION}`;

// Pre-cached assets for the App Shell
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
// 2. ACTIVATE EVENT: Delete obsolete caches
// ====================================================
self.addEventListener("activate", (event) => {
  console.log(`[Service Worker ${CACHE_VERSION}] Activating...`);

  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          // Delete any cache that belongs to an older version
          if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
            console.log(`[Service Worker ${CACHE_VERSION}] Deleting old cache: ${cacheName}`);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      // Take control of all unlocked open clients/tabs immediately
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

To notify users in real-time when an update is available (and allow them to refresh to load the latest app version), listen to lifecycle events on the main thread:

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
  // Show a UI toast notification to the user
  const userConfirmed = confirm("A new version of the app is available! Reload now?");
  if (userConfirmed) {
    // Send message to Service Worker to trigger skipWaiting()
    worker.postMessage({ action: "skipWaiting" });
  }
}

```

---

## 4. Key Activation Directives Explained

### `self.skipWaiting()`

* **Default behavior:** When a new `sw.js` installs, it sits in the `waiting` state until **all** open tabs running the old Service Worker are closed by the user.
* **With `skipWaiting()`:** The installing worker skips the waiting state and moves directly to the `activate` phase.

### `self.clients.claim()`

* **Default behavior:** An activated Service Worker does not control existing open tabs until those tabs are reloaded.
* **With `clients.claim()`:** The newly activated Service Worker takes immediate control of all open pages/tabs in the scope without requiring a page reload.

---

## Summary Lifecycle Flow

| Phase        | Event              | Action Taken                                           | Key Method                 |
| ------------ | ------------------ | ------------------------------------------------------ | -------------------------- |
| **Install**  | `install`          | Pre-caches static assets under `v2` cache names.       | `self.skipWaiting()`       |
| **Activate** | `activate`         | Compares cache names and deletes outdated `v1` caches. | `self.clients.claim()`     |
| **Update**   | `controllerchange` | Main thread detects controller swap and reloads UI.    | `window.location.reload()` |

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

If `event.waitUntil()` receives a rejected Promise (for example, if the server returns a $503$ error or the connection drops mid-sync):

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

Explain Periodic Background Sync API in Service Workers with code examples

While standard **Background Sync** triggers a task once when the user recovers network connection, the **Periodic Background Sync API** allows web applications to schedule background updates at periodic intervals (e.g., daily, hourly, or every few hours).

This enables Progressive Web Apps (PWAs) to fetch fresh content—like news articles, weather updates, or social feeds—in the background so that the latest content is instantly available the next time the user opens the app, even if they are offline.

---

## 1. How Periodic Sync Works & Key Requirements

Because periodic execution drains battery and uses background data, browsers enforce strict permissions and requirements:

1. **PWA Requirement:** The site must be installed as a Progressive Web App (PWA).
2. **Site Engagement Score:** The browser allocates sync frequency based on how often the user visits the site. High engagement = more frequent background updates.
3. **Permission Check:** Requires the `'periodic-background-sync'` permission (granted automatically on installed PWAs in Chromium browsers).

```text
┌─────────────────┐       1. Register Periodic Sync    ┌──────────────────┐
│ Main Thread Page│ ─────────────────────────────────► │ Browser Scheduler│
└─────────────────┘                                    └────────┬─────────┘
                                                                │
                                                                │ 2. Interval Elapsed &
                                                                │    Conditions Met
                                                                ▼
┌─────────────────┐       3. Fetch & Update Cache      ┌──────────────────┐
│ Server / API    │ ◄───────────────────────────────── │ Service Worker   │
└─────────────────┘                                    └──────────────────┘

```

---

## 2. Step 1: Requesting Permission and Registering (`app.js`)

Registration happens on the main thread. You verify browser support, check or request the permission state, and register a tag with a `minInterval`.

```javascript
// app.js (Main Thread)
async function registerPeriodicSync() {
  if (!('serviceWorker' in navigator)) return;

  const registration = await navigator.serviceWorker.ready;

  // 1. Check if Periodic Background Sync is supported by the browser
  if ('periodicSync' in registration) {
    try {
      // 2. Check permission status
      const status = await navigator.permissions.query({
        name: 'periodic-background-sync',
      });

      if (status.state === 'granted') {
        // 3. Register the periodic sync tag
        // minInterval is a hint in milliseconds (e.g., 24 hours)
        await registration.periodicSync.register('update-latest-news', {
          minInterval: 24 * 60 * 60 * 1000, // Request update once per day
        });

        console.log('Periodic Background Sync registered successfully!');
      } else {
        console.warn('Periodic Background Sync permission denied.');
      }
    } catch (error) {
      console.error('Periodic Sync registration failed:', error);
    }
  } else {
    console.log('Periodic Background Sync is not supported by this browser.');
  }
}

registerPeriodicSync();

```

---

## 3. Step 2: Handling the Event in the Service Worker (`sw.js`)

In the Service Worker, listen for the **`periodicsync`** event, match the registered tag, and fetch fresh data to update the Cache Storage.

```javascript
// sw.js (Service Worker)
const NEWS_CACHE_NAME = 'latest-news-v1';

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'update-latest-news') {
    console.log('[Service Worker] Running periodic sync: update-latest-news');

    // Keep the Service Worker alive until the background fetch/cache completes
    event.waitUntil(fetchAndCacheLatestNews());
  }
});

async function fetchAndCacheLatestNews() {
  try {
    const response = await fetch('/api/news/latest');
    
    if (response.ok) {
      const cache = await caches.open(NEWS_CACHE_NAME);
      // Cache the response so it is immediately ready when the user opens the app
      await cache.put('/api/news/latest', response);
      console.log('[Service Worker] Background content refresh complete!');
    }
  } catch (error) {
    console.error('[Service Worker] Periodic fetch failed:', error);
  }
}

```

---

## 4. Managing & Unregistering Periodic Sync Tags

You can query currently registered periodic sync tags or remove them if the user disables background updates in your app settings.

```javascript
// Check existing tags
async function listPeriodicSyncTags() {
  const registration = await navigator.serviceWorker.ready;
  if ('periodicSync' in registration) {
    const tags = await registration.periodicSync.getTags();
    console.log('Active Periodic Sync Tags:', tags); // e.g., ['update-latest-news']
  }
}

// Unregister a specific tag
async function unregisterPeriodicSync(tag) {
  const registration = await navigator.serviceWorker.ready;
  if ('periodicSync' in registration) {
    await registration.periodicSync.unregister(tag);
    console.log(`Unregistered tag: ${tag}`);
  }
}

```

---

## 5. Browser Compatibility & Testing

| Feature / Browser                     | Support Level                           |
| ------------------------------------- | --------------------------------------- |
| **Chrome / Edge (Android & Desktop)** | ✅ Supported (requires PWA installation) |
| **Safari (iOS / macOS)**              | ❌ Not supported                         |
| **Firefox**                           | ❌ Not supported                         |

### How to Test in Chrome DevTools

Because waiting 24 hours to test a background task is impractical:

1. Open **Chrome DevTools** (`F12`).
2. Navigate to **Application** $\rightarrow$ **Service Workers**.
3. Under **Periodic Sync**, type your tag name (e.g., `update-latest-news`) into the input box and click **Periodic Sync** to trigger the event manually.

Explain Background Fetch API in Service Workers with code examples

The **Background Fetch API** allows web applications to handle large downloads or uploads (such as movies, podcasts, audio tracks, or large game assets) reliably in the background.

Unlike standard `fetch()` calls or standard Background Sync—which time out if the user closes the tab or if a download takes too long—Background Fetch delegates the network transfer to the browser's native download manager.

This means the transfer **continues running even if the user closes all browser tabs**, provides a native OS progress notification bar, and allows users to pause or cancel the download.

---

## How Background Fetch Works

```text
┌─────────────────┐      1. Request Large Download     ┌────────────────────┐
│ Main Thread Page│ ─────────────────────────────────► │ Background Fetch   │
└─────────────────┘                                    │     Manager        │
                                                       └─────────┬──────────┘
                                                                 │
                                                                 │ 2. Transfers Data in Background
                                                                 │    (User can close tab)
                                                                 ▼
┌─────────────────┐      3. Store Downloaded Assets    ┌────────────────────┐
│ Cache Storage   │ ◄───────────────────────────────── │  Service Worker    │
└─────────────────┘                                    └────────────────────┘

```

---

## 1. Step 1: Initiating a Background Fetch (`app.js`)

You trigger a background fetch using `registration.backgroundFetch.fetch()`, providing a unique ID, an array of URLs to download, and UI metadata (title, icons, download size hints).

```javascript
// app.js (Main Thread)
async function downloadMovieAssets(movieId, videoUrls) {
  if (!('serviceWorker' in navigator)) return;

  const registration = await navigator.serviceWorker.ready;

  // 1. Check if Background Fetch is supported
  if ('backgroundFetch' in registration) {
    try {
      // 2. Start the background fetch job
      const bgFetch = await registration.backgroundFetch.fetch(
        `download-movie-${movieId}`, // Unique ID for this fetch task
        videoUrls,                   // Array of URLs to download
        {
          title: 'Downloading Sci-Fi Movie (1080p)',
          icons: [{
            sizes: '192x192',
            src: '/images/movie-icon.png',
            type: 'image/png',
          }],
          downloadTotal: 450 * 1024 * 1024 // Estimated total size in bytes (450MB)
        }
      );

      console.log('Background fetch started successfully!');

      // 3. Listen for progress events on the main thread (if tab is open)
      bgFetch.addEventListener('progress', () => {
        const percent = Math.round((bgFetch.downloaded / bgFetch.downloadTotal) * 100);
        console.log(`Download progress: ${percent}% (${bgFetch.downloaded} bytes downloaded)`);
      });

    } catch (error) {
      console.error('Background Fetch failed to start:', error);
    }
  } else {
    console.warn('Background Fetch API is not supported in this browser.');
  }
}

// Example: Trigger download for multiple video chunks
downloadMovieAssets('101', [
  '/media/movie-part1.mp4',
  '/media/movie-part2.mp4',
  '/media/movie-cover.jpg'
]);

```

---

## 2. Step 2: Handling Completion in the Service Worker (`sw.js`)

When the browser finishes transferring the files in the background, it fires the **`backgroundfetchsuccess`** event inside the Service Worker. You must iterate through the response records and save them into **Cache Storage**.

```javascript
// sw.js (Service Worker)

// A. Handle Successful Download Completion
self.addEventListener('backgroundfetchsuccess', (event) => {
  const bgFetch = event.registration;

  console.log(`[Service Worker] Background Fetch succeeded for ID: ${bgFetch.id}`);

  event.waitUntil((async () => {
    // Open a cache dedicated to this download task
    const cache = await caches.open(`movie-downloads-${bgFetch.id}`);
    
    // Retrieve all fetched request/response pairs
    const records = await bgFetch.matchAll();

    // Save every downloaded file into Cache Storage
    const cachePromises = records.map(async (record) => {
      const response = await record.responseReady;
      await cache.put(record.request, response);
    });

    await Promise.all(cachePromises);

    // Update notification UI to inform user
    await bgFetch.updateUI({ title: 'Movie download complete!' });
  })());
});

// B. Handle Failure / Abort Events
self.addEventListener('backgroundfetchfail', (event) => {
  console.error(`[Service Worker] Background Fetch failed for ID: ${event.registration.id}`);
});

self.addEventListener('backgroundfetchabort', (event) => {
  console.warn(`[Service Worker] User cancelled download: ${event.registration.id}`);
});

```

---

## 3. Step 3: Serving the Downloaded Content Offline

Once stored in Cache Storage by the `backgroundfetchsuccess` event, your standard `fetch` event handler serves the cached video files when the user watches offline.

```javascript
// sw.js
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // Serve from offline Cache Storage if available
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request);
    })
  );
});

```

---

## 4. Querying Active Background Fetches

If the user re-opens the app, you can query active or pending background fetches to resume showing progress indicators in the UI:

```javascript
// app.js
async function checkActiveDownloads() {
  const registration = await navigator.serviceWorker.ready;
  if ('backgroundFetch' in registration) {
    // Get array of active task IDs
    const ids = await registration.backgroundFetch.getIds();
    console.log('Active Background Fetch IDs:', ids);

    for (const id of ids) {
      const bgFetch = await registration.backgroundFetch.get(id);
      console.log(`Task ${id} status: ${bgFetch.result}, downloaded: ${bgFetch.downloaded} bytes`);
    }
  }
}

```

---

## 5. Comparison: Background Sync vs. Background Fetch

| Feature              | Background Sync API                                           | Background Fetch API                                            |
| -------------------- | ------------------------------------------------------------- | --------------------------------------------------------------- |
| **Primary Use Case** | Small payloads (POSTing forms, chat messages, offline edits). | Large assets (podcasts, videos, game asset packs).              |
| **Download Limits**  | Short execution window ($\sim30$ seconds).                    | Handles multi-gigabyte transfers over extended periods.         |
| **User Visibility**  | Invisible (runs silently in background).                      | Native OS notification bar showing progress, pause, and cancel. |
| **Tab Dependency**   | Tab can be closed after queuing.                              | Tab can be closed after triggering.                             |

Explain Web Push API and Notification API in Service Workers with code examples

The **Web Push API** and **Notification API** work together to allow web applications to deliver real-time messages to users—even when the website or web browser tab is completely closed.

Although often discussed together, they handle two distinct responsibilities:

1. **Push API:** Receives push messages sent from your application server via a browser vendor's **Push Service** (e.g., FCM/APNs) to the Service Worker in the background.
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

Explain BroadcastChannel API in JavaScript with code examples

The **`BroadcastChannel` API** provides a simple, high-performance way for different browser contexts—such as multiple open **tabs, windows, frames/iframes, or Web Workers** from the *same origin*—to communicate directly with one another.

Unlike `postMessage` (which requires maintaining explicit references to specific `window` objects or `Worker` instances), `BroadcastChannel` uses a **publish-subscribe model**. Any context that joins a channel by name automatically receives all messages published to that channel.

---

## 1. How It Works

```text
┌─────────────────┐       Publish Message ('auth-channel')      ┌──────────────────┐
│ Tab 1 (Login)   │ ───────────────────────────────────────────► │ BroadcastChannel │
└─────────────────┘                                             └────────┬─────────┘
                                                                         │
                                Broadcasts to All Subscribers            │
                                ─────────────────────────────────────────┴─────────┐
                                │                                                  │
                                ▼                                                  ▼
                     ┌────────────────────┐                             ┌───────────────────┐
                     │ Tab 2 (Dashboard)  │                             │ Web Worker        │
                     └────────────────────┘                             └───────────────────┘

```

---

## 2. Basic Code Example

To send and receive messages, create an instance of `BroadcastChannel` with a matching channel name string in each browsing context.

### Context A: Sending Messages (`tab1.js`)

```javascript
// 1. Join or create a channel named 'app_sync'
const channel = new BroadcastChannel('app_sync');

function notifyOtherTabs(data) {
  // 2. Publish data to all other tabs listening on 'app_sync'
  channel.postMessage({
    type: 'USER_LOGOUT',
    timestamp: Date.now(),
    payload: data
  });
  console.log('Logout event broadcasted to other tabs.');
}

// Trigger broadcast on user action
document.querySelector('#logoutBtn').addEventListener('click', () => {
  notifyOtherTabs({ userId: 42 });
});

```

### Context B: Receiving Messages (`tab2.js` or `worker.js`)

```javascript
// 1. Join the exact same channel name
const channel = new BroadcastChannel('app_sync');

// 2. Listen for incoming messages
channel.onmessage = (event) => {
  console.log('Received broadcast event:', event.data);

  if (event.data.type === 'USER_LOGOUT') {
    // Perform actions like redirecting or clearing local state
    alert('You logged out in another tab. Redirecting...');
    window.location.href = '/login';
  }
};

// Alternative syntax using addEventListener
channel.addEventListener('messageerror', (event) => {
  console.error('Failed to deserialize message:', event);
});

```

---

## 3. Real-World Use Cases

### A. Cross-Tab Theme/Preference Syncing

When a user toggles Dark Mode in Tab 1, immediately update the theme in Tab 2 without requiring a page reload.

```javascript
// theme-sync.js (Runs in all tabs)
const themeChannel = new BroadcastChannel('theme_channel');

// Update theme and notify others
function toggleTheme(newTheme) {
  document.body.className = newTheme;
  localStorage.setItem('theme', newTheme);
  
  // Notify other open tabs
  themeChannel.postMessage({ theme: newTheme });
}

// Update UI when receiving broadcast from another tab
themeChannel.onmessage = (event) => {
  if (event.data.theme) {
    document.body.className = event.data.theme;
  }
};

```

---

### B. Single Primary Tab / Leader Election

Ensure heavy background processes (like a WebSocket connection or polling API) run in only **one tab** at a time to prevent duplicate server requests.

```javascript
const leaderChannel = new BroadcastChannel('tab_leader');

// Broadcast tab creation to announce presence
leaderChannel.postMessage({ type: 'NEW_TAB_OPENED', tabId: Math.random() });

leaderChannel.onmessage = (event) => {
  if (event.data.type === 'NEW_TAB_OPENED') {
    console.log('Another tab opened! Coordinate resources accordingly.');
  }
};

```

---

## 4. Closing Channels & Memory Management

When a page, component, or worker is torn down, call **`channel.close()`**. This disconnects the channel object from underlying subscription lists and allows garbage collection.

```javascript
const channel = new BroadcastChannel('my_channel');

// Clean up connection when leaving or unmounting
window.addEventListener('unload', () => {
  channel.close();
});

```

---

## 5. BroadcastChannel vs. Alternatives

| Feature                | `BroadcastChannel`                                  | `localStorage` Events                    | `postMessage`                           |
| ---------------------- | --------------------------------------------------- | ---------------------------------------- | --------------------------------------- |
| **Messaging Style**    | Publish-Subscribe                                   | Key-value change events                  | Direct 1-to-1 target messaging          |
| **Supported Contexts** | Tabs, Windows, Frames, Web Workers, Service Workers | Tabs, Windows (No Workers)               | Explicit `Window` or `Worker` instances |
| **Data Types**         | Structured Clone (Objects, ArrayBuffers, Blobs)     | Strings only (JSON serializing required) | Structured Clone                        |
| **Origin Isolation**   | Strict Same-Origin                                  | Strict Same-Origin                       | Configurable (`targetOrigin`)           |
| **Self-Messaging?**    | ❌ No (Sender does not receive its own message)      | ❌ No                                     | ✅ Yes (Target specified)                |

The **Web Locks API** (`navigator.locks`) allows web applications running across multiple browser contexts (**tabs, windows, Workers, or Service Workers**) from the same origin to coordinate access to shared resources using asynchronous locks.

When multiple open tabs attempt to access, mutate, or process the same underlying resource simultaneously—such as writing to an **IndexedDB** database, sending requests over a **Single-Connection WebSocket**, or processing an **offline sync queue**—concurrent access can cause race conditions or data corruption. The Web Locks API prevents these issues by ensuring that **only one tab at a time** can acquire a lock and execute a designated task.

---

## 1. Core Mechanics: `navigator.locks.request()`

To request a lock, call `navigator.locks.request(name, callback)`.

* The browser holds the lock for the duration of your async `callback` function.
* Once the returned Promise resolves (or rejects), the lock is **automatically released** for the next waiting tab.
* If a tab or worker crashes or is closed, the browser **automatically cleans up and releases** all held locks.

```text
┌─────────────────┐       Request Lock ('my_resource')       ┌──────────────────┐
│ Tab A           │ ───────────────────────────────────────► │ Web Locks Manager│
└─────────────────┘                                          └────────┬─────────┘
                                                                      │
                                   Grants Lock to Tab A               │
                                ◄─────────────────────────────────────┘
                                                                      │
┌─────────────────┐       Request Lock ('my_resource')                │ (Enqueues Tab B)
│ Tab B           │ ──────────────────────────────────────────────────┤
└─────────────────┘                                                   │
                                                                      ▼
                                   Waits until Tab A finishes/releases

```

---

## 2. Basic Code Example: Exclusive Lock

By default, locks are **exclusive** (`mode: 'exclusive'`). Only one callback across all tabs can execute at any given moment.

```javascript
// Function to safely update a shared IndexedDB or LocalStorage database
async function safeDatabaseWrite(updateData) {
  if (!('locks' in navigator)) {
    console.warn('Web Locks API not supported in this environment.');
    return;
  }

  // Request an exclusive lock named 'db_write_lock'
  await navigator.locks.request('db_write_lock', async (lock) => {
    console.log(`[${lock.name}] Lock acquired! Reading and updating database...`);

    // Perform critical section tasks without interference from other tabs
    const currentData = await readDataFromDB();
    const updatedData = { ...currentData, ...updateData };
    await writeDataToDB(updatedData);

    console.log(`[${lock.name}] Database updated successfully.`);
    // The lock is automatically released when this async function returns
  });

  console.log('Lock released. Proceeding with UI updates...');
}

```

---

## 3. Shared Locks (`mode: 'shared'`)

The Web Locks API supports a **Read/Write Lock Pattern**:

* **Shared Mode (`shared`):** Multiple tabs can acquire a shared lock simultaneously (ideal for multiple concurrent *read* operations).
* **Exclusive Mode (`exclusive`):** Blocks all other readers and writers (ideal for single *write* or mutation operations).

```javascript
// Tab A, B, C: Can all run concurrent reads simultaneously
async function performConcurrentRead() {
  await navigator.locks.request('my_resource', { mode: 'shared' }, async (lock) => {
    console.log('Shared read lock acquired. Multiple tabs can execute this concurrently.');
    await readData();
  });
}

// Tab D: Will wait until ALL shared reads complete before executing
async function performExclusiveWrite() {
  await navigator.locks.request('my_resource', { mode: 'exclusive' }, async (lock) => {
    console.log('Exclusive write lock acquired. Blocks all readers and writers.');
    await writeData();
  });
}

```

---

## 4. Advanced Options

### A. Non-Blocking Mode (`ifAvailable: true`)

If a lock is currently held by another tab, instead of waiting in line, `ifAvailable: true` immediately executes the callback with `null` as the lock argument.

```javascript
await navigator.locks.request('singleton_task', { ifAvailable: true }, async (lock) => {
  if (lock === null) {
    console.log('Another tab is already performing this task. Skipping...');
    return;
  }

  console.log('Lock acquired! Executing task as the sole active tab.');
  await executeHeavyTask();
});

```

---

### B. Aborting Lock Requests (`signal`)

You can pass an `AbortSignal` (e.g. from `AbortController` or `AbortSignal.timeout()`) to cancel a pending lock request if it waits too long in the queue.

```javascript
const controller = new AbortController();

// Cancel request if lock isn't acquired within 3 seconds
setTimeout(() => controller.abort(), 3000);

try {
  await navigator.locks.request('busy_resource', { signal: controller.signal }, async (lock) => {
    console.log('Acquired lock before timeout!');
    await processResource();
  });
} catch (error) {
  if (error.name === 'AbortError') {
    console.warn('Timed out waiting to acquire the lock.');
  }
}

```

---

### C. Inspecting Lock State (`navigator.locks.query()`)

You can query active locks and pending queued lock requests across all tabs for debugging or diagnostic tools.

```javascript
async function inspectLocks() {
  const state = await navigator.locks.query();

  console.log('Currently Held Locks:');
  state.held.forEach((lock) => {
    console.log(`- Name: ${lock.name}, Mode: ${lock.mode}, Client ID: ${lock.clientId}`);
  });

  console.log('Queued Lock Requests:');
  state.pending.forEach((lock) => {
    console.log(`- Name: ${lock.name}, Mode: ${lock.mode}, Client ID: ${lock.clientId}`);
  });
}

```

---

## 5. Web Locks API vs. Alternatives

| Feature          | Web Locks API                                         | `BroadcastChannel`                            | `localStorage` Mutex Hacks                                |
| ---------------- | ----------------------------------------------------- | --------------------------------------------- | --------------------------------------------------------- |
| **Purpose**      | Resource coordination & concurrency mutual exclusion. | Messaging / Event publishing.                 | Primitive state flag setting.                             |
| **Crash Safety** | ✅ **Auto-releases** lock if tab or worker crashes.    | N/A (Messaging only).                         | ❌ Risk of deadlock if tab crashes while lock flag is set. |
| **Lock Queuing** | ✅ Built-in FIFO queuing mechanism.                    | ❌ Manual logic required.                      | ❌ Polling loop required.                                  |
| **Modes**        | Exclusive & Shared (Read/Write) modes.                | N/A                                           | Manual implementation.                                    |
| **Contexts**     | Window, Worker, Service Worker, SharedWorker.         | Window, Worker, Service Worker, SharedWorker. | Windows / Tabs only (No Workers).                         |

Explain leader election algorithms in browser multi-tab JavaScript with code examples

In multi-tab web applications, **Leader Election** ensures that only **one single tab** acts as the "Leader" responsible for executing shared tasks (such as maintaining a WebSocket connection, running periodic polling API calls, or performing background data syncs), while all other open tabs act as "Followers".

If the leader tab is closed or crashes, one of the follower tabs immediately takes over leadership.

---

## Why Use Leader Election?

* **Resource Optimization:** Prevents opening 10 separate WebSocket or SSE connections if a user opens 10 tabs of your web app.
* **Avoid Network Rate Limits:** Prevents duplicated API polling requests that trigger HTTP `429 Too Many Requests`.
* **Database State Integrity:** Eliminates race conditions when multiple tabs write to IndexedDB simultaneously.

---

