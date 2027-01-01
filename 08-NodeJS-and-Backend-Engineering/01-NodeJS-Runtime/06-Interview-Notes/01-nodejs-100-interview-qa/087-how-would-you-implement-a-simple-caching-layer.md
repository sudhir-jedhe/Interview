# How would you implement a simple caching layer in a Node.js application?

### 87. How would you implement a simple caching layer in a Node.js application?

Implement a **Cache-Aside** strategy using an in-memory Redis client.

```javascript
const Redis = require('ioredis');
const redis = new Redis();

async function getProduct(id) {
  const cacheKey = `product:${id}`;
  
  // 1. Check cache
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);

  // 2. Fetch from database on cache miss
  const product = await db.query('SELECT * FROM products WHERE id = $1', [id]);
  
  // 3. Store in cache with 60s TTL
  await redis.set(cacheKey, JSON.stringify(product), 'EX', 60);
  return product;
}

```

---

