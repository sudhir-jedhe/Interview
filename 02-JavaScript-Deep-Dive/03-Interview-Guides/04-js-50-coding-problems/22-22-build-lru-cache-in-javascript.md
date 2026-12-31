# Build LRU cache in JavaScript

## **22. Build LRU cache in JavaScript**

**Problem:** Least Recently Used cache.

When the cache is full, remove the least recently used item.

JavaScript `Map` maintains insertion order, which makes this implementation straightforward.

```javascript
class LRUCache {
  constructor(capacity) {
    if (capacity <= 0) {
      throw new Error("Capacity must be positive");
    }

    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) {
      return -1;
    }

    const value = this.cache.get(key);

    this.cache.delete(key);
    this.cache.set(key, value);

    return value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    this.cache.set(key, value);

    if (this.cache.size > this.capacity) {
      const oldestKey = this.cache.keys().next().value;

      this.cache.delete(oldestKey);
    }
  }
}

const cache = new LRUCache(2);

cache.put(1, "A");
cache.put(2, "B");

cache.get(1);

cache.put(3, "C");

console.log(cache.get(2)); // -1
console.log(cache.get(1)); // A
```

**Complexity:** Average O(1) for `get` and `put`.

**Senior follow-ups:**

- TTL expiration.
- Cache invalidation.
- Memory limits.
- Cache stampede.
- Distributed cache consistency.
- Redis versus in-memory cache.

