# **7. How would you implement caching in a Node.js API for performance?**

### **Scenario**

Suppose an application has an API:

`GET /api/products`

Every request queries the database, even though the product catalogue changes only a few times per day.

This creates unnecessary database load.

We can introduce caching.

### **Cache architecture**

**Client request**

**Node.js API**

**Redis cache lookup**

Cache hit or cache miss?

**Cache hit**

Return cached data

**Cache miss**

Fetch from database

**Store result in Redis and return response**

### **Example: Cache-aside pattern**

```javascript
async function getProducts() {
  const cacheKey = "products:all";

  const cachedData = await redis.get(cacheKey);

  if (cachedData) {
    return JSON.parse(cachedData);
  }

  const products = await productRepository.findAll();

  await redis.set(
    cacheKey,
    JSON.stringify(products),
    "EX",
    300
  );

  return products;
}
```

The cache-aside pattern works as follows:

1. Check Redis.
2. If data exists, return it.
3. Otherwise, fetch from the database.
4. Store the result in Redis with a TTL.
5. Return the result.

### **Cache invalidation**

Suppose an administrator updates a product price.

If the old value remains in Redis, the API may return stale data.

```javascript
async function updateProduct(productId, data) {
  const updatedProduct =
    await productRepository.update(productId, data);

  await redis.del("products:all");
  await redis.del(`product:${productId}`);

  return updatedProduct;
}
```

### **Common caching strategies**

| Strategy       | Explanation                                                   |
| -------------- | ------------------------------------------------------------- |
| Cache-aside    | Application checks cache and loads from DB on miss.           |
| Write-through  | Update cache as part of the write path.                       |
| Write-behind   | Write to cache first and persist asynchronously.              |
| TTL            | Automatically expires cache entries.                          |
| Versioned keys | Uses a version or generation to invalidate groups of entries. |

### **Senior-level problems to consider**

- Cache stampede: many requests simultaneously miss the same key.
- Cache penetration: repeated requests for nonexistent data.
- Cache avalanche: many entries expire together.
- Stale data: cache does not reflect recent database changes.
- Sensitive information: cached user data must be isolated by identity and authorization context.

Solutions include request coalescing, jittered TTLs, negative caching where safe, versioned keys and appropriate invalidation.

**Important banking consideration:** Do not casually cache account balances or financial transactions as if they were ordinary product catalogue data. Define strict freshness and consistency requirements. The authoritative ledger remains the source of truth.

**Interview answer:**

I would use Redis with a cache-aside strategy for frequently accessed data. The API first checks Redis, returns cached data on a hit, and queries the database on a miss. The database result is then cached with an appropriate TTL.

For updates, I would invalidate or update related cache keys. I would also consider cache stampedes, stale data, cache isolation and monitoring cache hit ratio. For sensitive financial information, I would avoid caching unless the consistency and authorization requirements are clearly defined.

