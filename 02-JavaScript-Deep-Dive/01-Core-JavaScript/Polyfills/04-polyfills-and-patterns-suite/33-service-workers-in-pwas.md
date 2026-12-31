# Service Workers in PWAs

### 7. **Service Workers in PWAs**

Service Workers are scripts that run in the background of a web app and can intercept network requests, cache resources, and enable offline functionality.

#### Example of a Simple Service Worker

```javascript
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('my-cache').then((cache) => {
      return cache.addAll([
        '/index.html',
        '/style.css',
        '/app.js',
      ]);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});
```

In this example, the service worker installs and caches assets, then serves them from the cache during fetch events, enabling offline support.

---

Sure! Let's break these concepts down with examples:

---

