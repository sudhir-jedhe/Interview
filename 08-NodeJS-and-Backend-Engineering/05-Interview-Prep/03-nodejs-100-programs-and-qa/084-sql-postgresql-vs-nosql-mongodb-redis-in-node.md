# SQL (PostgreSQL) vs NoSQL (MongoDB / Redis) in Node.js Backends

### 84. SQL (PostgreSQL) vs NoSQL (MongoDB / Redis) in Node.js Backends

**Deep Dive:**
Choosing persistence layers in Node backends hinges on **data integrity, access patterns, and transactional guarantees**:

* **PostgreSQL (`pg`):** Best for relational domains (users, orders, subscriptions, entitlements, RBAC) requiring multi-table ACID transactions, foreign keys, `JSONB` hybrid columns, and complex aggregations.
* **Redis (`ioredis`):** Sub-millisecond in-memory data structure store for ephemeral state: distributed rate-limit counters, BullMQ job queues, pub/sub WebSocket fan-out, and read-through caches.
* **MongoDB:** Best for high-throughput, schema-evolving document logs, product catalogs with deeply nested polymorphic attributes, or write-heavy event ingestion.

```javascript
// read-through-cache.mjs
export async function getTopicWithCache(slug, { redis, pgPool }) {
  const cacheKey = `topic:v1:${slug}`;
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);

  const { rows } = await pgPool.query(
    "SELECT id, slug, title, updated_at FROM interview_topics WHERE slug = $1",
    [slug]
  );
  const topic = rows[0] ?? null;

  // Cache both hits and negative lookups (short TTL) to prevent cache penetration
  await redis.set(cacheKey, JSON.stringify(topic), "EX", topic ? 300 : 30);
  return topic;
}

```

---

