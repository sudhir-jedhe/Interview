# Request Handlers, Async Error Propagation & Double-Send Guards

### 45. Request Handlers, Async Error Propagation & Double-Send Guards

**Deep Dive:**
In **Express 4**, throwing an error or rejecting a promise inside an `async (req, res, next)` handler causes an `UnhandledPromiseRejection` (crashing Node 15+ processes) unless explicitly wrapped in `try { ... } catch (err) { next(err); }`. **Express 5** and **Fastify** automatically catch rejected promises returned by route handlers and forward them to the error handler.

```javascript
// async-handler-wrapper.mjs
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch((err) => {
    if (res.headersSent) {
      // Cannot send a new HTTP status if headers already flushed; delegate to Express finalhandler
      next(err);
      return;
    }
    next(err);
  });
};

// Usage:
// app.get("/items/:id", asyncHandler(async (req, res) => {
//   const item = await db.findById(req.params.id);
//   if (!item) return res.status(404).json({ error: "Not found" });
//   res.json({ data: item });
// }));

```

---

## Part 3: Request Bodies, CORS, Streams, Backpressure, Crypto, Async & Child Processes (Questions 46–70)

