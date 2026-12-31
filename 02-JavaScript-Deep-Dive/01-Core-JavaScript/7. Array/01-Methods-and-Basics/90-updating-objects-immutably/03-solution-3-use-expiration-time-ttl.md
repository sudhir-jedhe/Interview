### **Solution 3: Use expiration time (TTL)**

```javascript
function memoizeWithTTL(fn, ttl = 5000) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    const cached = cache.get(key);

    if (cached && Date.now() < cached.expiry) {
      return cached.value;
    }

    const result = fn.apply(this, args);

    cache.set(key, {
      value: result,
      expiry: Date.now() + ttl
    });

    return result;
  };
}
```

### **Comparison**

| Technique          | Purpose                                           |
| ------------------ | ------------------------------------------------- |
| Maximum cache size | Limits memory usage                               |
| LRU                | Removes least recently used entries               |
| WeakMap            | Allows object-key entries to be garbage-collected |
| TTL                | Expires old entries                               |
| Manual clear       | Allows explicit cache cleanup                     |

# **Senior developer interview revision**

These are the key concepts to remember:

| Concept         | One-line answer                                      |
| --------------- | ---------------------------------------------------- |
| Shallow copy    | Copies only the first level                          |
| Deep copy       | Copies nested structures                             |
| Immutability    | Never directly modify existing state                 |
| Object spread   | Creates a shallow copy                               |
| structuredClone | Deep-clones supported data types                     |
| Immer           | Uses Proxy-based drafts to produce immutable updates |
| React.memo      | Memoizes component rendering                         |
| useMemo         | Memoizes calculated values                           |
| Memoization     | Caches function results based on inputs              |
| LRU             | Evicts least recently used entries                   |

## **Practice: Test your understanding**

**JavaScript & React quiz**

5/5 answered

**1. What happens when you update a nested property after using object spread?**

Original nested object is independent

Original nested object may also change

React automatically deep-clones it

**Correct**

Object spread copies nested object references, not nested objects.

**2. Which method creates a deep copy of supported JavaScript data types?**

Object.assign()

structuredClone()

Array.slice()

**Incorrect – structuredClone()**

structuredClone supports many built-in data types and circular references.

**3. What does React.memo primarily optimize?**

API requests

Component rendering

CSS calculations

**Correct**

React.memo can skip rendering when props have not changed.

**4. What is the time complexity of memoized Fibonacci?**

O(2^n)

O(n)

O(n²)

**Incorrect – O(n)**

Each Fibonacci input is calculated once and stored.

**5. Which cache strategy removes the least recently used entry?**

FIFO

LRU

TTL

**Correct**

LRU evicts the entry that has not been accessed for the longest time.

# **3 / 5 correct**

Try again
