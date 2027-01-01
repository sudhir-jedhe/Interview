# How does CORS work at the HTTP protocol level in Node.js?

### 47. How does CORS work at the HTTP protocol level in Node.js?

**Deep Dive:**
Cross-Origin Resource Sharing (CORS) is enforced by browsers via the Same-Origin Policy (`scheme + host + port`).

* **Simple Requests:** `GET`, `HEAD`, or `POST` with safelisted headers (`Accept`, `Content-Language`, `Content-Type` limited to `text/plain`, `multipart/form-data`, or `application/x-www-form-urlencoded`) execute immediately, and the browser inspects `Access-Control-Allow-Origin` on the response.
* **Preflighted Requests (`OPTIONS`):** Requests with `Content-Type: application/json`, custom headers (`Authorization`, `X-Request-Id`), or methods like `PUT`/`DELETE` trigger an automatic browser `OPTIONS` preflight.
* **Credentialed Requests (`credentials: 'include'`):** Browsers reject `Access-Control-Allow-Origin: *` when cookies or HTTP auth are included—the server must reflect the exact validated `Origin` header, send `Access-Control-Allow-Credentials: true`, and include `Vary: Origin` so intermediate CDNs do not cache one origin's CORS header for another.

```javascript
// cors-protocol-handler.mjs
const ALLOWED_ORIGINS = new Set([
  "http://localhost:3000",
  "https://acedevhub.com",
]);

export function applyCors(req, res) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Vary", "Origin");
  }

  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Request-Id");
    res.setHeader("Access-Control-Max-Age", "86400"); // Cache preflight for 24h
    res.writeHead(204);
    res.end();
    return true;
  }
  return false;
}

```

---

