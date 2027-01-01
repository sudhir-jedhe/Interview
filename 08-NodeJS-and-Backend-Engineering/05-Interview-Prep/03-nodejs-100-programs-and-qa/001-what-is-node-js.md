# What is Node.js?

### 1. What is Node.js?

**Deep Dive:**
Node.js is an open-source, cross-platform JavaScript runtime environment built on Chrome's **V8 engine** and **libuv**, governed by the OpenJS Foundation. It is neither a programming language nor a web framework; rather, it provides a C++ binding layer that exposes operating system capabilities (POSIX sockets, file descriptors, child processes, OpenSSL cryptography) to JavaScript.

* **Architecture Layers:**

1. **User Application & `node_modules`:** Your ESM/CJS JavaScript or TypeScript code.
2. **Node.js Standard Library (`node:*`):** Core modules (`fs`, `http`, `stream`, `crypto`) written in JS that validate arguments and invoke C++ bindings.
3. **Node C++ Bindings (`node::*`):** Translates JS types (V8 `Local<Value>`) into C/C++ structs and bridges V8 with libuv.
4. **V8 Engine:** Parses JS into an AST, generates bytecode via **Ignition**, and optimizes hot execution paths into native machine code via **TurboFan** / **Maglev**.
5. **libuv:** Manages the event loop, non-blocking network I/O (`epoll` on Linux, `kqueue` on macOS, `IOCP` on Windows), and a fixed-size worker thread pool for blocking OS syscalls.

```javascript
// server.mjs — Production-grade minimal HTTP server with Node 22+ built-ins
import http from "node:http";

const server = http.createServer((req, res) => {
  if (req.url === "/health" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", uptime: process.uptime() }));
    return;
  }
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not Found" }));
});

// Bind to 0.0.0.0 for container networking (Docker/Kubernetes)
server.listen(4000, "0.0.0.0", () => {
  console.log(`Server listening on port 4000 (PID: ${process.pid})`);
});

```

---

