# Complete Node.js Architecture & Native Addons

### 13. Complete Node.js Architecture & Native Addons

**Deep Dive:**
Beyond V8 and libuv, Node includes:

* **llhttp:** Fast C-based HTTP/1.1 parser (replaced older `http_parser`).
* **nghttp2:** C library powering the `node:http2` module.
* **OpenSSL / BoringSSL:** Powers `node:crypto` and `node:tls`.
* **Node-API (N-API):** An ABI-stable C API allowing native C/C++/Rust addons (e.g., `sharp`, `bcrypt`, `better-sqlite3`) to run across Node versions without recompilation.

---

