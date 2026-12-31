# Method 1: The Modern Map Implementation ($O(1)$)

### Method 1: The Modern `Map` Implementation ($O(1)$)

JavaScript `Map` objects iterate keys in insertion order. When an item is accessed or updated, deleting and re-inserting it moves it to the very end ("most recently used"). The item at the front (`map.keys().next().value`) is always the least recently used.

```javascript
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return -1;

    // Refresh position: read value, delete, and re-insert to end
    const val = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, val);
    return val;
  }

  put(key, value) {
    // If key exists, delete it first to reset insertion position
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      // Evict least recently used (first key in map iterator)
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }

    this.cache.set(key, value);
  }
}

```

---

