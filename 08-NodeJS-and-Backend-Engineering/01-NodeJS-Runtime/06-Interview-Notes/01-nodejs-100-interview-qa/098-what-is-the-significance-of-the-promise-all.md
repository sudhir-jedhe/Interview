# What is the significance of the Promise.all() and Promise.race() methods?

### 98. What is the significance of the `Promise.all()` and `Promise.race()` methods?

* **`Promise.all()`:** Runs tasks concurrently and waits for every Promise to resolve. If any Promise rejects, the entire call rejects immediately, making it ideal for dependent parallel operations.
* **`Promise.race()`:** Settles as soon as the first Promise in the array resolves or rejects. Commonly used to implement request timeouts.

```javascript
// Request with a 3-second timeout
const timeout = new Promise((_, reject) => 
  setTimeout(() => reject(new Error('Operation timed out')), 3000)
);

const result = await Promise.race([fetchData(), timeout]);

```

---

