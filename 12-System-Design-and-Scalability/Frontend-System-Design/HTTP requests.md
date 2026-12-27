# **HTTP request headers and Network Waterfall**

These are important topics for a Senior JavaScript / React Developer because they help explain how to optimize API calls, reduce network transfer, and improve page-loading performance.

## **1. HTTP caching headers**

Three important concepts are `Cache-Control`, `ETag`, and `Transfer-Encoding`.

### **A. Cache-Control**

`Cache-Control` tells the browser and intermediate caches how to cache an HTTP response.

Example response header:

```http
HTTP/1.1 200 OK
Cache-Control: public, max-age=3600
Content-Type: application/json
```

This means the response can be cached for 3,600 seconds (one hour).

Common directives:

| Directive         | Meaning                                                |
| ----------------- | ------------------------------------------------------ |
| `public`          | Shared caches may store the response                   |
| `private`         | Only private caches, such as the browser, may store it |
| `max-age=3600`    | Fresh for 1 hour                                       |
| `no-cache`        | May store, but must revalidate before reuse            |
| `no-store`        | Do not store the response                              |
| `must-revalidate` | Must revalidate once stale                             |

**Banking example:**

- Static logo, CSS and JS: long-lived caching with versioned filenames.
- Customer profile: private caching with an appropriate freshness policy.
- Account balance: use revalidation or no-store, depending on security and freshness requirements.

### **B. ETag**

ETag is a server-generated identifier representing a particular version of a resource.

Example:

First request:

```http
GET /api/users/101

HTTP/1.1 200 OK
ETag: "user-v1"
Cache-Control: no-cache
```

Browser stores the response and its ETag.

Second request:

```http
GET /api/users/101
If-None-Match: "user-v1"
```

If the resource hasn't changed:

```http
HTTP/1.1 304 Not Modified
ETag: "user-v1"
```

The browser reuses its cached response body instead of downloading it again.

If the resource changed, the server returns `200 OK` with the new representation and ETag.

**Important interview distinction:**

- `Cache-Control` controls caching and freshness.
- `ETag` validates whether a cached representation is still current.
- `304` means the cached representation can be reused; it has no response body.

### **C. Transfer-Encoding**

`Transfer-Encoding` specifies how the message body is encoded for transfer between HTTP/1.1 network peers.

A common example is:

```http
HTTP/1.1 200 OK
Transfer-Encoding: chunked
Content-Type: application/json
```

With `chunked` encoding, the server can send the response in multiple chunks without knowing the complete response size in advance.

For example:

```http
HTTP/1.1 200 OK
Transfer-Encoding: chunked

7
Hello, 
6
World!
0
```

The terminating zero-sized chunk indicates that the response is complete.

**Important distinction:**

- `Content-Length`: specifies the size of the message body.
- `Transfer-Encoding: chunked`: frames a response into chunks in HTTP/1.1.
- HTTP/2 and HTTP/3 do not use HTTP/1.1 chunked transfer encoding; they have their own framing mechanisms.

## **2. Network Waterfall**

A Network Waterfall is a visual timeline in Chrome DevTools that shows when each network request starts, how long it takes, and which phase consumes time.

[Network issues guide - Microsoft Edge Developer documentation | Microsoft Learn](https://images.openai.com/static-rsc-4/NaA-KR5yheNgUremW8D1-Te3-DzFdOELEZhAJZS_tD-SuwPHNQ9820n6WtzEIzpaK5IrwScjHspKC5UGpO-awNzbqEKsrSUGeOm6SrGu9SKfqwFYtJwoc7nQbFJZEJ-yQp4tyc90i6IuGKkX9Cg09pIKmN4iGqh35rTQnbpR0aA?purpose=inline)

[learn.microsoft.com](https://learn.microsoft.com/en-us/microsoft-edge/devtools/network/issues?utm_source=chatgpt.com)

### **How to open it**

1. Open Chrome DevTools.
2. Select the **Network** tab.
3. Reload the page.
4. Select a request.
5. Open the Timing tab to inspect its phases.

### **Important waterfall phases**

| Phase              | Meaning                                        |
| ------------------ | ---------------------------------------------- |
| Queueing           | Browser waiting to schedule the request        |
| Stalled            | Waiting before connection/request transmission |
| DNS Lookup         | Resolving domain name                          |
| Initial Connection | Establishing TCP connection                    |
| SSL                | TLS handshake                                  |
| Request Sent       | Sending HTTP request                           |
| Waiting (TTFB)     | Waiting for the first response byte            |
| Content Download   | Downloading response body                      |

TTFB means *Time to First Byte*. It includes network latency and server processing time, among other factors.

## **3. How to identify performance bottlenecks**

Imagine your React dashboard takes 8 seconds to load.

| Waterfall observation          | Possible bottleneck                     | Optimization                                   |
| ------------------------------ | --------------------------------------- | ---------------------------------------------- |
| Many requests start together   | Too many concurrent requests            | Limit concurrency, batch requests              |
| Long Queueing                  | Browser scheduling or connection limits | Reduce requests, prioritize critical resources |
| Long DNS/connection            | Connection setup overhead               | Reuse connections, CDN                         |
| Long TTFB                      | Slow backend/API                        | Optimize server, database, API                 |
| Long Content Download          | Large response                          | Compression, pagination                        |
| Same API called repeatedly     | Duplicate requests                      | Promise caching, request deduplication         |
| Large JS files                 | Too much JavaScript                     | Code splitting, tree shaking                   |
| Critical API waits for another | Sequential dependency                   | Parallelize independent requests               |

## **4. Practical senior-level debugging scenario**

**Interviewer:** Your React application takes 8 seconds to load. How would you investigate and improve it?

I would follow this process:

1. Open Chrome DevTools → Network → Reload.
2. Enable **Disable cache** temporarily to measure a cold load.
3. Sort requests by duration and inspect the waterfall.
4. Identify whether the bottleneck is DNS, connection setup, TTFB, downloading, or browser scheduling.
5. Check whether APIs are duplicated or unnecessarily sequential.
6. Check response sizes and caching headers.
7. Inspect JavaScript bundles and critical resources.
8. Apply optimizations and measure again.

### **Example: Before and after optimization**

**Before optimization**

# **8.0 sec**

Illustrative: API waiting, downloading and browser scheduling.

**After optimization**

# **3.0 sec**

Illustrative improvement through caching, deduplication, parallelization and payload reduction.

## **5. Senior interview questions**

Try these:

1. What is the difference between `no-cache` and `no-store`?
2. What happens when an ETag changes?
3. Does a `304 Not Modified` response download the response body again?
4. What is the difference between TTFB and total request duration?
5. Why might a request spend 2 seconds in Queueing?
6. How does HTTP/2 improve performance compared with HTTP/1.1?
7. How would you investigate a large JavaScript bundle in the Network Waterfall?
8. How would you optimize an application making 1,000 API calls on initial load?

**Senior-level takeaway:** Don't optimize based only on the total page-load time. Use the Network Waterfall to identify the actual bottleneck, then validate improvements using real-user metrics such as LCP and INP.

# **Senior JavaScript Interview – HTTP Caching & Network Performance**

## **1. What is the difference between&#x20;**`no-cache`**&#x20;and&#x20;**`no-store`**?**

| `no-cache`                                    | `no-store`                                   |
| --------------------------------------------- | -------------------------------------------- |
| Browser can store the response.               | Browser should not store the response.       |
| Must revalidate with the server before reuse. | Cannot reuse a stored response.              |
| Can use ETag for validation.                  | Does not rely on cached response validation. |

**Example:**

```http
Cache-Control: no-cache
ETag: "version-1"
```

Browser stores the response but checks with the server before reusing it.

```http
Cache-Control: no-store
```

Browser should not store the response.

**Banking example:**

- Public website content: cache for a longer period.
- Customer profile: private caching with revalidation.
- Highly sensitive transaction response: consider `no-store`.

**Interview answer:** `no-cache` doesn't mean don't cache. It means always validate before reuse. `no-store` means don't store the response.

## **2. What happens when an ETag changes?**

ETag identifies a particular version of a resource.

Suppose the first response is:

```http
HTTP/1.1 200 OK
ETag: "v1"
```

The browser caches the response.

Later, the browser sends:

```http
GET /api/users/101
If-None-Match: "v1"
```

Now the server checks the resource.

If the resource has changed, the server returns:

```http
HTTP/1.1 200 OK
ETag: "v2"
Content-Type: application/json

{
  "name": "Sudhir",
  "role": "Senior Developer"
}
```

What happens?

1. Server detects that the ETag has changed.
2. Server returns `200 OK`.
3. New response body is downloaded.
4. Browser replaces the old cached representation.
5. Future requests validate against `"v2"`.

**Interview point:** ETag helps avoid downloading unchanged resources.

## **3. Does a&#x20;**`304 Not Modified`**&#x20;response download the response body again?**

**No.**

A 304 response does not contain the representation body.

Example:

First request:

```http
GET /api/products
```

Response:

```http
HTTP/1.1 200 OK
ETag: "products-v1"
Cache-Control: no-cache

{
  "products": ["Laptop", "Mobile"]
}
```

Second request:

```http
GET /api/products
If-None-Match: "products-v1"
```

Response:

```http
HTTP/1.1 304 Not Modified
ETag: "products-v1"
```

The browser reuses the previously cached response body.

**Benefits:**

- Reduces network bandwidth.
- Avoids transferring the same response body repeatedly.
- Improves performance for cacheable resources.

Remember: The request and response headers still consume network bandwidth.

## **4. What is the difference between TTFB and total request duration?**

| TTFB                                                 | Total request duration                                                      |
| ---------------------------------------------------- | --------------------------------------------------------------------------- |
| Time to First Byte                                   | Time from request start until response download completes                   |
| Measures time until the first response byte arrives. | Measures the complete request lifecycle.                                    |
| Includes network and server processing delays.       | Includes request scheduling, connection, server response and body download. |

Example:

**API request timeline**

# **2,000 ms**

Setup: 200 ms

Waiting: 800 ms

Download: 1,000 ms

- TTFB: approximately 1,000 ms (setup + waiting).
- Total duration: approximately 2,000 ms.

**Interview point:** If TTFB is high, investigate network latency and backend processing. If download time is high, investigate payload size, compression and network throughput.

## **5. Why might a request spend 2 seconds in Queueing?**

Queueing means the browser has not yet started sending the request because it is waiting for scheduling or resources.

Possible reasons:

1. Too many concurrent requests.
2. Browser connection limits or resource scheduling.
3. High-priority resources taking precedence.
4. Requests waiting for an available connection.
5. Browser resource contention.

**Example:**

Your React application starts 1,000 API calls simultaneously.

The browser may queue some requests instead of sending all of them immediately.

**Solutions:**

- Limit concurrent requests, for example, 10 at a time.
- Batch API calls where appropriate.
- Deduplicate identical requests.
- Prioritize critical APIs.
- Lazy-load non-critical resources.

**Senior interview point:** Don't assume every Queueing delay is caused by the per-origin connection limit. Check the request's Timing tab and browser scheduling details.

## **6. How does HTTP/2 improve performance compared with HTTP/1.1?**

| HTTP/1.1                                                                                                     | HTTP/2                                                                                        |
| ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| Multiple requests often require multiple TCP connections to overcome connection-level head-of-line blocking. | Multiplexes multiple streams over one TCP connection.                                         |
| Text-based protocol framing.                                                                                 | Binary framing.                                                                               |
| No standardized header compression.                                                                          | HPACK header compression.                                                                     |
| No standardized stream prioritization mechanism.                                                             | Supports stream prioritization mechanisms, although browser/server support and behavior vary. |
| Can use chunked transfer encoding.                                                                           | Uses its own frame-based transport.                                                           |

### **Important HTTP/2 features**

**1. Multiplexing**

Multiple requests and responses can travel concurrently over one TCP connection.

**2. Header compression**

HTTP/2 uses HPACK to reduce repeated header overhead.

**3. Binary framing**

HTTP messages are split into binary frames and transmitted efficiently.

[From HTTP/1.1 to HTTP/2: A New Era of Web Performance | by Rajeev Kumar | Medium](https://images.openai.com/static-rsc-4/qdGo4awMWuREOqbhaeBeMm3C-ZsYstFEdIOTy87L1qcE2lcjHc06SAjA3TGIAMNNM3ojrikPemi3xFdaucZwDDDjm7fjWW0K5o0gwA1DooAiEv6WeNAKpIyVfFoxLAIR8mU7lUnMab8H4NLFzMN8ZvWsCk4HboX6WPdu5qz9xG0?purpose=inline)

[medium.com](https://medium.com/%40rajeevprasanna/from-http-1-1-to-http-2-a-new-era-of-web-performance-c49f6657f45a?utm_source=chatgpt.com)

**Senior interview point:** HTTP/2 reduces connection overhead, but it doesn't eliminate all bottlenecks. Because streams share one TCP connection, packet loss can still affect multiple streams. HTTP/3 addresses TCP-level head-of-line blocking using QUIC.

## **7. How would you investigate a large JavaScript bundle in the Network Waterfall?**

Suppose your React application downloads a 5 MB JavaScript bundle during initial loading.

I would investigate it step by step:

**Step 1: Chrome DevTools**

- Open Network.
- Filter by JS.
- Check transferred size and resource size.
- Identify the largest JavaScript files.
- Check download duration and priority.

**Step 2: Analyze bundle composition**

Use:

- Webpack Bundle Analyzer.
- Vite visualizer / Rollup visualizer.

Identify:

- Duplicate dependencies.
- Large libraries.
- Unused code.
- Unnecessary polyfills.

**Step 3: Optimize the React application**

Example:

```javascript
import { lazy, Suspense } from "react";

const Reports = lazy(() => import("./Reports"));

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Reports />
    </Suspense>
  );
}
```

Other optimizations:

1. Route-based code splitting.
2. Dynamic imports for heavy components.
3. Tree shaking.
4. Remove unused dependencies.
5. Use smaller alternatives for heavy libraries.
6. Minification and Brotli/Gzip compression.
7. Cache versioned static assets.
8. Load non-critical functionality on demand.

**How would I prove improvement?**

Compare before and after:

- Initial JavaScript transferred bytes.
- LCP and INP.
- Lighthouse performance.
- Real User Monitoring (RUM).
- Route navigation performance.

Don't just compare bundle size; ensure the user experience actually improves.

## **8. How would you optimize an application making 1,000 API calls on initial load?**

This is a particularly important senior-level question because it combines network optimization, JavaScript concurrency and caching.

I would use the following approach.

### **Step 1: Analyze API dependencies**

Identify which APIs are:

- Critical for initial rendering.
- Independent and can run in parallel.
- Dependent on other API responses.
- Not required immediately.

### **Step 2: Limit concurrency**

Use a Promise pool to allow a maximum of 10 active requests.

```javascript
function promisePool(tasks, limit) {
  return new Promise((resolve) => {
    const results = [];
    let nextIndex = 0;
    let completed = 0;

    if (tasks.length === 0) {
      resolve(results);
      return;
    }

    function runNext() {
      if (completed === tasks.length) {
        resolve(results);
        return;
      }

      if (nextIndex >= tasks.length) return;

      const index = nextIndex++;

      tasks[index]()
        .then(result => {
          results[index] = result;
        })
        .catch(error => {
          results[index] = { error };
        })
        .finally(() => {
          completed++;
          runNext();
        });
    }

    for (let i = 0; i < Math.min(limit, tasks.length); i++) {
      runNext();
    }
  });
}
```

### **Step 3: Deduplicate API calls**

Use a `Map` to cache in-flight promises so multiple components requesting the same resource share one request.

### **Step 4: Implement caching**

Use:

- `Cache-Control`
- `ETag`
- Appropriate TTL
- React Query / TanStack Query caching where suitable.

### **Step 5: Lazy loading**

Don't load all 1,000 records initially.

Use:

- Pagination.
- Infinite scrolling.
- On-demand API calls.
- Virtualization for large lists.

### **Step 6: Measure performance**

Use Chrome Network Waterfall, React Profiler, Lighthouse and real-user metrics.

**Interview-ready answer:**

If my React application makes thousands of API calls during initial loading, I would first analyze the API dependencies and identify which requests are critical for the initial render.

I would avoid triggering all requests simultaneously. I would implement a Promise-based concurrency limiter to maintain a maximum of 10 active requests. Whenever one request resolves or rejects, the next pending request would start.

I would also implement request deduplication to avoid duplicate API calls, caching with appropriate TTL and ETag validation, and pagination or lazy loading for non-critical data.

For independent APIs, I would use parallel execution, while dependent APIs would execute in the required sequence.

Finally, I would measure the improvement using Chrome Network Waterfall, API response times, LCP, INP and real-user monitoring. My goal would be to reduce initial loading time without introducing unnecessary delays in subsequent navigation.

## **Quick revision table**

| Question                 | Key concept                                       |
| ------------------------ | ------------------------------------------------- |
| `no-cache` vs `no-store` | Revalidate vs don't store                         |
| ETag changes             | New 200 response and updated body                 |
| 304 response             | Reuse cached body                                 |
| TTFB                     | Time until first byte                             |
| Queueing                 | Browser scheduling delay                          |
| HTTP/2                   | Multiplexing, HPACK, binary framing               |
| Large JS bundle          | Code splitting, tree shaking                      |
| 1,000 API calls          | Concurrency, caching, deduplication, lazy loading |

**My recommendation:** For a senior React interview, pay special attention to questions 5, 7 and 8. Interviewers often want you to connect browser-level network analysis with practical React and JavaScript optimization.
