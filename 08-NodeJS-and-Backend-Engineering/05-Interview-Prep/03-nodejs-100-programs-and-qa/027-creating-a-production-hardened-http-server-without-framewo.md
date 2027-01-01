# Creating a Production-Hardened HTTP Server without Frameworks

### 27. Creating a Production-Hardened HTTP Server without Frameworks

**Deep Dive:**
A production raw HTTP server must handle socket errors (`clientError`), enforce body size limits, set proper `Allow` headers on `405` responses, and guarantee `res.end()` executes on every code path so connections do not hang until timeout.

```javascript
// hardened-raw-server.mjs
import http from "node:http";

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);

  if (url.pathname === "/health") {
    if (req.method !== "GET") {
      res.writeHead(405, { Allow: "GET", "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Method Not Allowed" }));
      return;
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "healthy" }));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Route not found" }));
});

// Handle malformed HTTP requests at the TCP socket level
server.on("clientError", (err, socket) => {
  if (err.code === "ECONNRESET" || !socket.writable) return;
  socket.end("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
});

server.listen(4000);

```

---

