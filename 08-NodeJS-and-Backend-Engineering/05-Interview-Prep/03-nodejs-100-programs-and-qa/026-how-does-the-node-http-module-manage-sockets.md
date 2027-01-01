# How does the node:http module manage sockets, Keep-Alive, and parsing?

### 26. How does the `node:http` module manage sockets, Keep-Alive, and parsing?

**Deep Dive:**
`node:http` layers `llhttp` (a C state-machine HTTP parser) on top of `node:net` TCP sockets:

* **HTTP Keep-Alive (Default in Node 19+):** Node's global HTTP agent and server enable `keepAlive: true` by default (`keepAliveTimeout = 5000ms`), allowing clients to reuse TCP connections across multiple requests without repeating the TCP 3-way and TLS handshakes.
* **Reverse Proxy Alignment:** When running behind a load balancer or reverse proxy (Nginx, Caddy, ALB), `server.keepAliveTimeout` **must** exceed the proxy's idle timeout (e.g., set Node to `65_000ms` when proxy is `60_000ms`) to prevent intermittent `502 Bad Gateway` race conditions when the proxy reuses a socket just as Node closes it.

```javascript
// http-timeouts.mjs
import http from "node:http";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ok: true }));
});

// Prevent 502 race conditions behind reverse proxies (Caddy/Nginx/ALB)
server.keepAliveTimeout = 65_000;
server.headersTimeout = 66_000; // Must always be > keepAliveTimeout
server.requestTimeout = 30_000; // Protect against Slowloris attacks

server.listen(4000);

```

---

