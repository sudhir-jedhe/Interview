This is an important frontend performance and senior React interview topic.

The key distinction is:

**Chrome Network Timing measures the browser-observed request duration, not necessarily the time spent executing code on the backend.**

Let's understand how to measure and investigate API response times.

# **1. Measure API response time using Chrome DevTools**

[juejin.cn](https://juejin.cn/post/7112544960934576136?utm_source=chatgpt.com)

Steps:

1. Open Chrome DevTools (`F12` or Inspect).
2. Select the **Network** tab.
3. Select **Fetch/XHR**.
4. Trigger the API request.
5. Click the request.
6. Open the **Timing** tab.
7. Inspect the request breakdown.

Example:

| API          | Duration |
| ------------ | -------- |
| Login        | 145 ms   |
| User profile | 320 ms   |
| Product list | 980 ms   |

# **2. Understand the Timing breakdown**

This is where senior developers go beyond simply looking at the Duration column.

[Measure And Optimize Time To First Byte (TTFB) | DebugBear](https://images.openai.com/static-rsc-4/L-TCyRHPzZ4qfL3QSkokDHPy4NIYrHUfrfVf59dLyZfnZj0As4XwCJ8glCF-I095lfcQBdvAjwJbrp-FdW3G19hb-PblkdM9XcZVbWx6UscVaojUp7yvPL9MvvSu9rdSts-btijo152mE_JII4rb1NJhGLRfmCPZitIQcdiPzGM?purpose=inline)

[debugbear.com](https://www.debugbear.com/docs/metrics/time-to-first-byte?utm_source=chatgpt.com)

| Timing             | Meaning                                      |
| ------------------ | -------------------------------------------- |
| Queueing           | Browser waiting to schedule the request      |
| Stalled            | Request delayed before connection or sending |
| DNS Lookup         | Resolving domain name                        |
| Initial connection | Establishing TCP connection                  |
| SSL                | TLS handshake                                |
| Request sent       | Sending request to server                    |
| Waiting (TTFB)     | Waiting for the first response byte          |
| Content Download   | Downloading response data                    |

For example:

```plaintext
Total duration: 850 ms

Queueing:          20 ms
DNS Lookup:        10 ms
Connection:        40 ms
SSL:               30 ms
Request sent:       5 ms
Waiting (TTFB):   600 ms
Content Download: 145 ms
------------------------
Total:            850 ms
```

Here, TTFB is relatively high, so investigate server processing, database queries, upstream services, and network latency.

Note: These timing values are illustrative. Browser timing phases can overlap or be omitted when connections are reused or cached.

# **3. Measure API duration programmatically in React**

You can measure how long a fetch request takes using `performance.now()`.

```javascript
import { useEffect } from "react";

function Users() {
  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      const start = performance.now();

      try {
        const response = await fetch("/api/users", {
          signal: controller.signal,
        });

        const users = await response.json();

        const end = performance.now();

        console.log(`API duration: ${(end - start).toFixed(2)} ms`);

        console.log(users);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, []);

  return <div>Users</div>;
}
```

This measures the time from starting `fetch()` until the response body has been read and parsed.

It includes network time, server processing, and response transfer—not just backend execution time.

# **4. How do we measure backend processing time?**

This is a separate measurement.

In Node.js, use `performance.now()` or `process.hrtime.bigint()`.

Example Express middleware:

```javascript
const { performance } = require("node:perf_hooks");

function responseTime(req, res, next) {
  const start = performance.now();

  res.on("finish", () => {
    const duration = performance.now() - start;

    console.log({
      method: req.method,
      path: req.path,
      statusCode: res.statusCode,
      durationMs: duration.toFixed(2),
    });
  });

  next();
}

app.use(responseTime);
```

This measures the time from middleware execution until the response finishes being handed off by the server. It is not a pure measurement of business logic execution.

# **5. How would a senior developer investigate an 850ms API?**

Imagine the Product List API takes 850ms.

I would investigate in this order:

| Investigation          | Possible issue                       |
| ---------------------- | ------------------------------------ |
| Browser Network Timing | High TTFB or download duration       |
| Backend logs           | Slow endpoint processing             |
| Database profiling     | Missing indexes or expensive queries |
| External APIs          | Slow third-party dependency          |
| Payload size           | Too much response data               |
| Network                | High latency or connection overhead  |
| Frontend processing    | Expensive JSON parsing or rendering  |

Example:

```plaintext
Browser duration:          850 ms

Backend processing:        500 ms
Database query:            350 ms
External API:              100 ms
Other backend work:         50 ms

Remaining time:
Network, transfer and browser overhead
```

These are illustrative measurements. The database and external API timings may be included inside the backend processing time, so don't add overlapping measurements together.

# **6. Common interview question: What is TTFB?**

**TTFB = Time To First Byte.**

It measures how long it takes from the start of a navigation or resource request until the first byte of the response arrives.

It can include:

- Network latency.
- Connection setup.
- Server processing.
- Intermediate proxy or CDN processing.

High TTFB doesn't automatically mean the database is slow.

# **7. Senior-level interview questions**

1. What is the difference between API response time and backend execution time?
2. What is TTFB?
3. Why can an API show 120ms locally but 850ms in production?
4. How do you identify whether the database or network is slow?
5. How do you measure API response time in React?
6. What is the difference between `Date.now()` and `performance.now()`?
7. How do you identify slow third-party API dependencies?
8. What is the difference between latency and throughput?
9. How would you investigate an API with a 2-second p99 latency?
10. How do you correlate a browser request with backend logs?

## **8. Quick revision**

| Term       | Meaning                                   |
| ---------- | ----------------------------------------- |
| Latency    | Time taken for an operation/request       |
| TTFB       | Time until first response byte            |
| Throughput | Number of requests handled per unit time  |
| p50        | Median response time                      |
| p95        | 95% of requests complete within this time |
| p99        | 99% of requests complete within this time |
| Waterfall  | Visual breakdown of request timing        |

**Senior developer takeaway:** Use Chrome DevTools to identify where the delay appears, backend instrumentation to measure server processing, database monitoring to identify query bottlenecks, and distributed tracing to follow a request across services. Don't assume that the browser's 850ms duration means the Node.js API itself took 850ms.
