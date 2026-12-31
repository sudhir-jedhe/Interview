# Implement an LRU Cache

### 26. **Implement an LRU Cache**

An **LRU (Least Recently Used) Cache** stores a limited number of items, removing the least recently accessed item when the cache exceeds the limit.

#### Example

```javascript
class LRUCache {
  constructor(limit) {
    this.cache = new Map();
    this.limit = limit;
  }

  get(key) {
    if (!this.cache.has(key)) return -1;
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  set(key, value) {
    if (this.cache.size >= this.limit) {
      this.cache.delete(this.cache.keys().next().value);
    }
    this.cache.set(key, value);
  }
}

const lru = new LRUCache(3);
lru.set(1, 'a');
lru.set(2, 'b');
lru.set(3, 'c');
console.log(lru.get(1)); // 'a'
lru.set(4, 'd');
console.log(lru.get(2)); // -1 (evicted)
```

---
Great! Here’s a more detailed dive into some of the specific topics you wanted further elaboration on.

---

