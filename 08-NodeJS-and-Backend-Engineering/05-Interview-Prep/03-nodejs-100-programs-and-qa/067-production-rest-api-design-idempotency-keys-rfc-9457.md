# Production REST API Design: Idempotency Keys, RFC 9457 Errors & Pagination

### 67. Production REST API Design: Idempotency Keys, RFC 9457 Errors & Pagination

**Deep Dive:**
Production REST APIs go beyond basic CRUD verbs:

* **Idempotency Keys (`Idempotency-Key` header):** Network timeouts cause clients to retry `POST` requests. Storing the response keyed by `(userId, Idempotency-Key)` in Redis/PostgreSQL guarantees that retried `POST` requests return the original `201 Created` response without duplicating records or charges.
* **RFC 9457 Problem Details (`application/problem+json`):** Standardizes error payloads with `type`, `title`, `status`, `detail`, and `instance` fields.
* **Keyset (Cursor) Pagination:** Replaces slow `OFFSET N` SQL scans (`O(N)`) with indexed `WHERE created_at < $cursor ORDER BY created_at DESC LIMIT $limit` (`O(log N)`).

```javascript
// idempotent-post-handler.mjs
const idempotencyStore = new Map(); // Use Redis with SET NX + TTL in production

export async function handleCreateOrder(req, res) {
  const idemKey = req.headers["idempotency-key"];
  if (!idemKey) {
    return res.status(400).json({
      type: "https://api.example.com/errors/missing-idempotency-key",
      title: "Idempotency-Key header is required",
      status: 400,
    });
  }

  if (idempotencyStore.has(idemKey)) {
    const cached = idempotencyStore.get(idemKey);
    res.setHeader("X-Idempotent-Replay", "true");
    return res.status(cached.status).json(cached.body);
  }

  const created = { id: crypto.randomUUID(), amount: req.body.amount, status: "confirmed" };
  idempotencyStore.set(idemKey, { status: 201, body: created });
  return res.status(201).json(created);
}

```

---

