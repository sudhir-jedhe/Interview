# Question 47: How does Promise chaining propagate returned values, returned Promises, and t

### Question 47: How does Promise chaining propagate returned values, returned Promises, and thrown errors?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** Every `.then()` or `.catch()` returns a **new Promise**: returning a plain value fulfills it, returning a Promise adopts its settlement, and throwing an error rejects it and jumps to the next rejection handler.
- **Detailed Explanation:**
- If a handler is omitted (e.g., `.then(null, errHandler)` or a `.then()` without a rejection handler), the value or rejection passes through untouched to downstream handlers.
- Failing to `return` an inner Promise detaches it from the chain, causing outer `.then()` blocks to resolve early and outer `.catch()` blocks to miss errors.

- **Example:**

```javascript
Promise.resolve(2)
  .then((n) => n * 3) // Returns plain value 6
  .then((n) => Promise.resolve(n + 4)) // Adopts inner Promise -> 10
  .then(() => {
    throw new Error("Boom");
  }) // Rejects next Promise
  .then(() => console.log("Skipped"))
  .catch((err) => console.log("Caught:", err.message)); // "Caught: Boom"
```

- **Interview Rule:** Always `return` Promises started inside `.then()` callbacks so the chain waits for completion and propagates rejections.

---

