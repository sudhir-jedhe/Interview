# How would you optimize the performance of a high-traffic Node.js API?

### 67. How would you optimize the performance of a high-traffic Node.js API?

* **Multi-tier Caching:** Memory caching (Redis) for hot queries, CDN caching for static and read-only endpoints.
* **Connection Pooling:** Reuse database and HTTP sockets (`keep-alive`).
* **Avoid Event Loop Lag:** Avoid synchronous JSON parsing of massive payloads; paginate queries.
* **Compression & Serialization:** Use fast serializers (e.g., `fast-json-stringify`) and compress responses via Brotli/Gzip.

---

