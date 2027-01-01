# Redis Client Setup

Implementing caching using Redis in a backend application (like Node.js / Express) typically follows the **Cache-Aside (Lazy Loading)** pattern. This pattern fetches data from Redis first; if present (Cache Hit), it returns immediately. If missing (Cache Miss), it fetches the data from the primary database, populates Redis with an expiration time (TTL), and returns the data.

Here is a step-by-step guide and production-ready implementation.

---

### 1. Redis Client Setup

Install the official Redis package for Node.js:

```bash
npm install redis

```

Configure a centralized Redis connection module (`redisClient.js`):

```javascript
const { createClient } = require('redis');

const redisClient = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379',
});

redisClient.on('error', (err) => console.error('Redis Client Error:', err));
redisClient.on('connect', () => console.log('Connected to Redis server'));

// Connect asynchronously during server bootstrap
(async () => {
  await redisClient.connect();
})();

module.exports = redisClient;

```

---

### 2. Implementing the Cache-Aside Pattern

Here is an Express controller function demonstrating how to cache a database query response using Redis:

```javascript
const redisClient = require('./redisClient');
const User = require('./models/User'); // Mongoose or SQL model

async function getUserProfile(req, res) {
  const { userId } = req.params;
  const cacheKey = `user:${userId}:profile`;

  try {
    // Step 1: Check Redis cache
    const cachedData = await redisClient.get(cacheKey);

    if (cachedData) {
      console.log('Cache Hit!');
      return res.json({
        source: 'cache',
        data: JSON.parse(cachedData),
      });
    }

    // Step 2: Cache Miss - Query primary database
    console.log('Cache Miss! Fetching from DB...');
    const user = await User.findById(userId).lean();

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Step 3: Populate Redis cache with a 1-hour TTL (3600 seconds)
    await redisClient.set(cacheKey, JSON.stringify(user), {
      EX: 3600, // Expiration time in seconds
    });

    // Step 4: Return response
    return res.json({
      source: 'database',
      data: user,
    });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

```

---

### 3. Cache Invalidation Strategy (Write-Through / Mutate-on-Write)

To prevent users from reading stale data after a database update, invalidate or update the corresponding key in Redis immediately upon mutation:

```javascript
async function updateUserProfile(req, res) {
  const { userId } = req.params;
  const updateData = req.body;
  const cacheKey = `user:${userId}:profile`;

  try {
    // Step 1: Update primary database
    const updatedUser = await User.findByIdAndUpdate(userId, updateData, { new: true });

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Step 2: Invalidate the Redis cache key
    await redisClient.del(cacheKey);

    // Alternative (Write-Through): Update cache with new data
    // await redisClient.set(cacheKey, JSON.stringify(updatedUser), { EX: 3600 });

    return res.json({ message: 'Profile updated successfully', data: updatedUser });
  } catch (error) {
    console.error('Error updating user profile:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

```

---

### 4. Creating Reusable Caching Middleware

For standard GET endpoints, you can write a reusable middleware to handle caching automatically without cluttering controller functions:

```javascript
const redisClient = require('./redisClient');

/**
 * Reusable Redis caching middleware.
 * @param {number} duration - Cache TTL in seconds.
 */
const cacheMiddleware = (duration = 600) => {
  return async (req, res, next) => {
    // Generate key based on route URL
    const cacheKey = `express:${req.originalUrl || req.url}`;

    try {
      const cachedResponse = await redisClient.get(cacheKey);

      if (cachedResponse) {
        return res.json(JSON.parse(cachedResponse));
      }

      // Intercept res.json to capture data before sending response
      const originalJson = res.json.bind(res);
      res.json = (body) => {
        // Cache the response asynchronously
        redisClient.set(cacheKey, JSON.stringify(body), { EX: duration });
        return originalJson(body);
      };

      next();
    } catch (err) {
      console.error('Redis Middleware Error:', err);
      next(); // Fallback to DB query on Redis failure
    }
  };
};

// Usage in Express Route:
// app.get('/api/products', cacheMiddleware(300), getProductsController);

```

---

### Key Best Practices

1. **Always Set TTLs (`EX`):** Never store keys indefinitely without an expiration time. TTLs serve as a fail-safe against stale entries lingering forever if an invalidation event fails.
2. **Key Naming Conventions:** Use clear, namespaced key structures separated by colons (e.g., `app:user:1234:profile` or `app:products:category:electronics`).
3. **Handle Redis Failures Gracefully:** Wrap Redis operations in `try/catch` blocks so that if your Redis cluster goes down, the application falls back gracefully to querying the database rather than throwing 500 errors.
4. **Eviction Policy Configuration:** Configure `maxmemory-policy` in your `redis.conf` (e.g., `allkeys-lru` or `volatile-lru`) so Redis automatically purges the least recently used keys when memory limits are reached.
