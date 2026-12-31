This is a classic **frontend deployment and cache consistency problem**.

Your deployment can succeed, your origin server can serve the latest build, and users can still receive an older application because different caching layers maintain different versions.

For a senior React developer, the important thing is understanding how HTML, JavaScript bundles, CDN caches and service workers interact during deployment.

# **1. Understand the complete caching architecture**

**React Application Deployment**

New HTML, JS, CSS and assets

**CDN / Edge Cache**

CloudFront · Cloudflare · Akamai

**Browser HTTP Cache**

HTML · JavaScript · CSS · Images

**Service Worker**

Fetch interception · Cache Storage · Offline support

**React Application Runtime**

HTML + JavaScript + CSS + API responses

Conceptual request path. Browser HTTP caching and service-worker caching are separate mechanisms, and their actual interaction depends on the request and service-worker implementation.

# **2. Browser cache**

Browsers cache resources according to HTTP response headers.

For example:

```http
Cache-Control: public, max-age=31536000, immutable
```

This tells the browser that the resource can be reused for one year without revalidation.

This is suitable for content-hashed assets, but generally not for your main HTML document.

### **Recommended configuration**

For HTML:

```http
Cache-Control: no-cache
```

For hashed JavaScript and CSS:

```http
Cache-Control: public, max-age=31536000, immutable
```

For frequently changing API responses, choose a policy based on the data's freshness and sensitivity.

**Important distinction:**

| Directive      | Meaning                                                      |
| -------------- | ------------------------------------------------------------ |
| `no-cache`     | May store, but must revalidate before reuse                  |
| `no-store`     | Must not store the response                                  |
| `max-age=3600` | Fresh for one hour                                           |
| `immutable`    | Indicates content won't change during its freshness lifetime |

A common interview trap: `no-cache` does not mean "do not cache."

# **3. CDN cache**

Imagine:

- Origin server contains build v2.
- CDN edge still has build v1.
- User requests the website.
- CDN returns the old HTML.

Your origin is correct, but the user sees stale content.

### **Debugging**

Inspect response headers:

```http
Age: 1800
Cache-Control: public, max-age=3600
X-Cache: Hit from cloudfront
```

These headers can indicate that the CDN served a cached response.

Useful checks:

```bash
curl -I https://example.com/
```

Compare the CDN response with the origin response, where you can safely access the origin directly.

### **Possible solutions**

- Invalidate the HTML document.
- Set correct CDN cache policies.
- Use versioned asset filenames.
- Configure cache keys correctly.
- Check whether an origin shield or another proxy is serving stale content.

**Senior-level point:** CDN invalidation alone is not a complete deployment strategy. Cache policy and immutable assets should make most invalidation unnecessary.

# **4. Service worker cache**

This is one of the most confusing causes of stale React applications.

A service worker can intercept requests and return previously cached responses.

Example:

```javascript
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);
    }),
  );
});
```

Problem: this simple cache-first strategy may keep returning old files.

### **Version your cache**

```javascript
const CACHE_NAME = "app-cache-v2";

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      await Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key)),
      );
    }),
  );

  self.clients.claim();
});
```

This illustrates cache cleanup, but production service-worker updates require more care.

You should also consider:

- `skipWaiting()` and its activation implications.
- Existing browser tabs still running the old application.
- Coordinating clients with the new service worker.
- Pre-caching the new asset manifest.
- Avoiding deletion of caches belonging to other applications on the same origin.

Tools such as Workbox can simplify service-worker lifecycle management.

# **5. HTML and JavaScript asset mismatch**

This is a particularly important deployment race condition.

Imagine the following:

**Old build v1**

HTML v1

```html
<script src="/assets/app-a123.js"></script>
```

**New build v2**

HTML v2

```html
<script src="/assets/app-b456.js"></script>
```

**Deployment race**

Browser receives HTML v1, but deployment removes `app-a123.js`.

Result: JavaScript loading failure.

### **Correct deployment strategy**

1. Build new assets.
2. Upload new hashed assets.
3. Verify those assets are available.
4. Publish the new HTML or deployment manifest.
5. Keep old hashed assets available during the transition.
6. Remove old assets only when safe.

This is especially important for applications deployed across multiple servers or CDN locations.

# **6. Production-ready caching strategy for React + Vite**

A typical Vite production build produces:

```plaintext
dist/
├── index.html
└── assets/
    ├── index-a123.js
    ├── index-b456.css
    └── logo-c789.svg
```

The hashes change when the content changes.

Recommended policies:

| Resource                | Cache-Control                         |
| ----------------------- | ------------------------------------- |
| `index.html`            | `no-cache`                            |
| Hashed JS               | `public, max-age=31536000, immutable` |
| Hashed CSS              | `public, max-age=31536000, immutable` |
| Hashed images           | `public, max-age=31536000, immutable` |
| Service worker script   | `no-cache`                            |
| Sensitive API responses | Usually `private, no-store`           |

The last two API and service-worker policies need to be adjusted to the application's actual requirements.

Example Nginx configuration:

```nginx
location = /index.html {
    add_header Cache-Control "no-cache";
}

location = /service-worker.js {
    add_header Cache-Control "no-cache";
}

location /assets/ {
    add_header Cache-Control "public, max-age=31536000, immutable";
}
```

Ensure the configuration applies to the actual Vite asset paths and doesn't accidentally override other security headers.

# **7. How to debug stale deployments in Chrome DevTools**

[Frontend development | Home Assistant Developer Docs](https://images.openai.com/static-rsc-4/JEYP-e96ThutpDDLTWPJvsHE9nFmAWw9ASXLJ3gos1PjEqsn0tVPmWCEFrSaUutDU6Q0oB6GzURDY-3UJK4D_--XJ_Oe_WCvitdkYlLkszQrwYUWRKuWDnCyTRF-vCnAhKJMVqCaMItjnby42ul399k9EgYkARZoRssT3WsGk54?purpose=inline)

[developers.home-assistant.io](https://developers.home-assistant.io/docs/frontend/development/?utm_source=chatgpt.com)

Follow this sequence:

| Step | What to inspect                                                           |
| ---- | ------------------------------------------------------------------------- |
| 1    | Network tab: Is the HTML coming from disk cache, memory cache or network? |
| 2    | Response headers: Check `Cache-Control`, `Age`, `ETag`, `Last-Modified`.  |
| 3    | CDN: Inspect cache hit/miss headers.                                      |
| 4    | Application → Service Workers: Check active and waiting workers.          |
| 5    | Application → Cache Storage: Inspect stored resources.                    |
| 6    | Sources: Identify which JS bundle actually loaded.                        |
| 7    | Origin comparison: Compare deployed HTML and assets.                      |

Useful command:

```bash
curl -I https://example.com/
```

To inspect a particular JavaScript bundle:

```bash
curl -I https://example.com/assets/index-a123.js
```

Don't immediately ask users to clear their cache. First identify which layer is serving the stale resource.

# **8. Advanced senior-level deployment scenarios**

These are particularly useful for production troubleshooting interviews.

| Scenario                                   | What should you investigate?                                   |
| ------------------------------------------ | -------------------------------------------------------------- |
| Only some users see old UI                 | Browser cache, service-worker version and CDN edge differences |
| HTML is new but JS is old                  | Asset references, cache keys and deployment consistency        |
| JS returns 404 after deployment            | Old HTML references deleted assets                             |
| Hard refresh fixes the issue               | Browser cache and service-worker behavior                      |
| CDN invalidation doesn't help              | Browser cache, service worker or incorrect CDN cache key       |
| Only one region sees old content           | CDN propagation, origin routing and regional configuration     |
| Old UI appears after opening a new tab     | Service-worker lifecycle and cached navigation responses       |
| New UI breaks after rollback               | Asset compatibility and retained deployment artifacts          |
| Users see mixed UI components              | Multiple build versions, lazy-loaded chunks or deployment race |
| API response is stale despite new frontend | API/CDN caching, query caching or application-level cache      |

# **9. A production deployment checklist**

**Deployment readiness**

# **0/16**

**Build and assets**

Use content-hashed JS and CSS filenames

Upload assets before publishing HTML

Keep previous assets during deployment transitions

Verify lazy-loaded chunks are available

**HTTP and CDN**

Set HTML to revalidate

Give immutable assets long-lived caching

Configure CDN cache keys and TTL correctly

Invalidate relevant cached HTML when required

**Service workers**

Version cache names

Handle waiting and active workers

Test existing tabs during updates

Clean up obsolete caches safely

**Monitoring**

Track build/version identifiers

Monitor JS chunk loading failures

Inspect CDN hit/miss behavior

Test deployment and rollback scenarios

Reset checklist

# **10. One more important concept: Deployment version observability**

A useful production technique is to embed a build identifier into your React application.

```typescript
export const APP_VERSION = {
  version: import.meta.env.VITE_APP_VERSION,
  buildId: import.meta.env.VITE_BUILD_ID,
};
```

Display it in a diagnostic screen or attach it to error-monitoring events.

For example:

```plaintext
Application Version: 2.4.1
Build ID: 20270101-001
API Version: v2
```

Now when a user reports an issue, you can identify which frontend build they are actually running.

This is particularly valuable when debugging stale assets, service-worker updates and rolling deployments.

**Final takeaway:** A deployment is not just uploading a new React build. It is a coordinated transition between HTML, assets, CDN caches, browser caches and service-worker versions.

The strongest deployment architecture makes new versions available without breaking users who are still running an older version.
