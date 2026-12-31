# **Part 5: Networking, bundling and loading (56–70)**

## **56. Why is HTTP/2 multiplexing not always faster?**

HTTP/2 allows multiple streams to share a single TCP connection.

This avoids many HTTP/1.1 connection-management limitations.

However, HTTP/2 still uses TCP.

If a TCP packet is lost, transport-level recovery can delay delivery of data across the connection.

Other reasons HTTP/2 might not be faster:

- Server processing bottlenecks.
- Large response payloads.
- Poor prioritization.
- Congestion.
- Connection setup and TLS costs.
- Backend rate limits.
- Inefficient application request patterns.

**Senior takeaway:** HTTP/2 reduces some network overhead, but it cannot fix oversized payloads, slow APIs or expensive frontend processing.

## **57. Explain how browsers prioritize resource loading.**

Browsers don't load every resource with equal urgency.

Factors can include:

- Resource type.
- Position in the document.
- Discovery time.
- Fetch priority hints.
- Preload declarations.
- CSS dependencies.
- Viewport relevance.
- Browser scheduling heuristics.

Example:

```html
<link rel="preload" href="/fonts/app.woff2" as="font" crossorigin />
```

A preload tells the browser to fetch an important resource early.

For an important image:

```html
<img src="/hero.webp" fetchpriority="high" alt="Homepage hero" />
```

Use high priority selectively. Raising priority for too many resources can compete with more important downloads.

## **58. Difference between preload, prefetch, and preconnect.**

| Feature    | Purpose                                               | Typical use               |
| ---------- | ----------------------------------------------------- | ------------------------- |
| preload    | Fetch a resource needed soon on the current page      | Critical font or image    |
| prefetch   | Fetch a resource likely needed in a future navigation | Next route                |
| preconnect | Establish connection early                            | Known API or asset origin |

Examples:

```html
<link rel="preload" href="/critical.css" as="style" />
```

```html
<link rel="prefetch" href="/reports.js" as="script" />
```

```html
<link rel="preconnect" href="https://api.example.com" crossorigin />
```

**Important:** Incorrect preload declarations can waste bandwidth and create competition with truly critical resources.

## **59. How does code splitting actually work internally?**

Code splitting divides a JavaScript application into multiple chunks.

Instead of delivering every feature in the initial bundle, the bundler creates separate output files.

Example:

```javascript
import { lazy, Suspense } from "react";

const Reports = lazy(() => import("./Reports"));

function App() {
  return (
    <Suspense fallback={<p>Loading reports...</p>}>
      <Reports />
    </Suspense>
  );
}
```

A bundler such as Vite/Rollup or webpack can emit a separate chunk for `Reports`.

At runtime:

1. User navigates to the relevant feature.
2. React requests the lazy component.
3. The browser downloads the chunk.
4. The module is evaluated.
5. React renders the component.

**Optimization:** Split by meaningful routes or large features, not every tiny component.

## **60. Why can too many chunks hurt performance?**

Every chunk can introduce overhead:

- Network request scheduling.
- Module loading and evaluation.
- Dependency coordination.
- Compression and cache overhead.
- More complex waterfalls.
- More runtime bookkeeping.

HTTP/2 and HTTP/3 reduce some request costs, but they don't make unlimited chunk splitting free.

Example of a poor strategy:

```plaintext
Button.js
Icon.js
Label.js
Card.js
Header.js
Footer.js
```

If each tiny module becomes a separate network chunk, the application can spend too much time loading and coordinating dependencies.

**Better strategy:** Split large route-level and feature-level code. Let the bundler share common dependencies where appropriate.

## **61. Explain tree shaking limitations in modern bundlers.**

Tree shaking removes code that can be proven unused through static analysis.

Example:

```javascript
// math.js
export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}
```

If an application imports only `add`, the unused `subtract` export may be removed.

Limitations:

- Dynamic imports.
- Dynamic property access.
- Side effects.
- CommonJS modules.
- Reflection.
- Incorrect package metadata.
- Code whose effects cannot safely be removed.

Example:

```javascript
import "./registerGlobalHandlers.js";
```

This import may be necessary even though it exports nothing because it has side effects.

**Important:** Tree shaking depends on static analysis and correct side-effect information, not simply whether a function appears unused in one file.

## **62. Why do CommonJS modules affect tree shaking?**

CommonJS uses dynamic `require()` calls and runtime exports.

```javascript
const utils = require("./utils");

utils.add(1, 2);
```

The dependency structure can be harder for bundlers to determine statically, particularly when module paths or export shapes are dynamic.

ES modules provide static `import` and `export` declarations:

```javascript
import { add } from "./utils.js";
```

This gives bundlers better information for dependency analysis and tree shaking.

Modern bundlers can optimize some CommonJS modules, but the results may be less complete than with well-structured ES modules.

## **63. Explain hydration waterfalls in SSR applications.**

A hydration waterfall occurs when client-side work is delayed by a sequence of dependent downloads, data requirements or hydration steps.

Example:

```plaintext
HTML arrives
   |
JavaScript bundle loads
   |
Component code evaluates
   |
API request starts
   |
Data arrives
   |
Component hydrates
   |
Interaction becomes ready
```

A user might see server-rendered content but still be unable to interact.

**Optimization:**

- Stream server-rendered HTML.
- Reduce client JavaScript.
- Fetch critical data early.
- Avoid unnecessary sequential dependencies.
- Use appropriate framework hydration strategies.
- Minimize client components.
- Avoid large bundles that delay event handling.

The exact hydration strategy differs between frameworks and rendering architectures.

## **64. What causes CLS (Cumulative Layout Shift) in production?**

CLS measures unexpected visual movement during a page's lifetime, subject to the metric's scoring rules.

Common causes:

1. Images without reserved dimensions.
2. Ads inserted without reserved space.
3. Web fonts causing text reflow.
4. Late-loading banners.
5. Dynamic content inserted above existing content.
6. Components changing size after hydration.

**Bad:**

```html
<img src="/product.webp" alt="Product" />
```

**Better:**

```html
<img src="/product.webp" width="400" height="300" alt="Product" />
```

Or reserve space using CSS `aspect-ratio`.

**Debugging:**

- Chrome Performance layout-shift events.
- Web Vitals instrumentation.
- Real-user monitoring.
- Layout shift attribution.

Not all animations count as layout shifts. User-initiated changes and certain cases are treated differently by the metric.

## **65. Explain the browser preload scanner deeply.**

The browser can use a preload scanner to discover resources in HTML before the main HTML parser reaches every part of the document.

For example:

```html
<head>
  <link rel="stylesheet" href="/app.css" />
</head>
<body>
  <img src="/hero.webp" alt="Hero" />
</body>
```

The scanner can discover the image while the main parser is still processing other resources.

However, resources referenced only through CSS, JavaScript or dynamically generated markup may be discovered later.

Example:

```javascript
const image = new Image();
image.src = "/dynamic-image.webp";
```

The browser cannot discover that resource from the initial HTML alone.

**Optimization:**

- Put critical resource references in discoverable HTML.
- Avoid hiding important images behind unnecessary JavaScript.
- Use preload selectively for critical resources.
- Avoid excessive preload hints.

## **66. How would you optimize a dashboard rendering 50 APIs simultaneously?**

First, clarify what 50 APIs represent.

Are they:

- 50 independent widgets?
- 50 requests for the same underlying dataset?
- 50 dependent requests?
- 50 requests required before the page becomes usable?

A poor architecture waits for everything:

```javascript
const results = await Promise.all(endpoints.map((endpoint) => fetch(endpoint)));
```

This makes the whole dashboard dependent on the slowest request.

**Better architecture:**

```plaintext
Dashboard
 |
 +-- Critical summary API
 |
 +-- Widget A API
 +-- Widget B API
 +-- Widget C API
 |
 +-- Lazy widget APIs
```

Strategies:

1. Prioritize critical above-the-fold data.
2. Fetch independent data in parallel.
3. Limit concurrency where needed.
4. Cache reusable data.
5. Deduplicate identical requests.
6. Use pagination for large datasets.
7. Load below-the-fold widgets lazily.
8. Render widgets independently.
9. Isolate failures.
10. Monitor p95 and p99 latency.

**Concurrency limiter:**

```javascript
async function mapWithConcurrency(items, limit, worker) {
  const results = new Array(items.length);
  let nextIndex = 0;

  async function runWorker() {
    while (true) {
      const index = nextIndex++;

      if (index >= items.length) return;

      results[index] = await worker(items[index], index);
    }
  }

  const workerCount = Math.min(limit, items.length);

  await Promise.all(Array.from({ length: workerCount }, runWorker));

  return results;
}
```

This limits concurrent worker calls, but the worker itself must implement request timeouts, cancellation and error handling according to the application's requirements.

## **67. Why can lazy loading hurt LCP sometimes?**

Lazy loading delays resource fetching until the browser determines the resource is near the viewport.

This is useful for below-the-fold images.

But consider a hero image:

```html
<img src="/hero.webp" loading="lazy" alt="Hero" />
```

The image may be the Largest Contentful Paint element.

Lazy loading can delay its discovery and download, increasing LCP.

**Better:**

```html
<img
  src="/hero.webp"
  fetchpriority="high"
  alt="Hero"
  width="1200"
  height="600"
/>
```

Use eager loading or appropriate priority for critical above-the-fold content.

**Senior takeaway:** Lazy loading is an optimization for non-critical resources, not a universal rule for every image.

## **68. Explain stale-while-revalidate caching strategy.**

Stale-while-revalidate allows an application to return cached data immediately while fetching an updated version in the background.

Example:

```plaintext
User requests dashboard
       |
       v
Cached data available?
       |
      Yes
       |
Return cached data immediately
       |
Fetch latest data
       |
Update cache
       |
Update UI
```

HTTP example:

```http
Cache-Control: max-age=60, stale-while-revalidate=300
```

Conceptually:

- Fresh for 60 seconds.
- During the next 300 seconds, stale content may be served while revalidation happens.

Use cases:

- Product catalogs.
- News feeds.
- Public dashboards.
- Non-critical reference data.

Avoid blindly applying stale data to sensitive operations such as payments or account balances without clear consistency requirements.

## **69. What happens internally during service worker caching?**

A service worker is a programmable background script associated with an origin and scope.

Typical lifecycle:

```plaintext
Register
   |
Install
   |
Activate
   |
Intercept eligible fetch events
   |
Apply caching strategy
```

Example:

```javascript
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open("app-v1")
      .then((cache) => cache.addAll(["/", "/index.html", "/styles.css"])),
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);
    }),
  );
});
```

This is a simple cache-first example.

Production considerations:

- Cache versioning.
- Cache invalidation.
- Navigation fallback.
- Runtime cache size limits.
- Offline failure handling.
- Avoid caching sensitive responses unintentionally.
- Service worker update lifecycle.
- Request method and origin checks.

## **70. Explain optimistic UI rollback handling.**

Optimistic UI updates the interface before the server confirms the operation.

Example: Adding an item to a cart.

```plaintext
User clicks Add
     |
UI immediately updates
     |
API request starts
     |
 +---+---+
 |       |
Success  Failure
 |       |
Keep     Roll back
update   previous state
```

Simplified React example:

```javascript
async function addToCart(product) {
  const previousCart = cart;

  setCart((current) => [...current, product]);

  try {
    await api.addToCart(product);
  } catch (error) {
    setCart(previousCart);
    setError("Could not add item");
  }
}
```

This example assumes only one relevant update is in flight. With concurrent operations, restoring an entire previous snapshot can accidentally erase later successful changes.

**Production solution:**

- Assign mutation IDs.
- Apply optimistic operations as separate changes.
- Reconcile server responses.
- Roll back only the failed operation.
- Use idempotency keys for retryable mutations.
- Handle out-of-order responses.

