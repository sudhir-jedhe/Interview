# High-Throughput HTTP Clients: fetch() vs undici Connection Pooling

### 64. High-Throughput HTTP Clients: `fetch()` vs `undici` Connection Pooling

**Deep Dive:**
Node's global `fetch()` is powered internally by **Undici** (a fast HTTP/1.1 & HTTP/2 client written by the Node core team).

* **Connection Reuse & Tuning:** While global `fetch()` uses a shared `Agent` dispatcher, microservices making thousands of calls to the same downstream host benefit from configuring a custom `undici.Pool` or `Agent` (`keepAliveTimeout`, `connections` cap, `pipelining`) via the `dispatcher` option in `fetch(url, { dispatcher })`.

```javascript
// fetch-with-retry.mjs
export async function fetchJsonWithRetry(url, { retries = 2, timeoutMs = 3000 } = {}) {
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        signal: AbortSignal.timeout(timeoutMs),
        headers: { Accept: "application/json" },
      });

      if (res.status >= 500 && attempt < retries) {
        await new Promise((r) => setTimeout(r, 100 * 2 ** attempt));
        continue;
      }

      if (!res.ok) {
        throw new Error(`HTTP ${res.status} from ${url}`);
      }

      return await res.json();
    } catch (err) {
      lastError = err;
      if (attempt === retries) break;
      await new Promise((r) => setTimeout(r, 100 * 2 ** attempt));
    }
  }

  throw lastError;
}

```

---

