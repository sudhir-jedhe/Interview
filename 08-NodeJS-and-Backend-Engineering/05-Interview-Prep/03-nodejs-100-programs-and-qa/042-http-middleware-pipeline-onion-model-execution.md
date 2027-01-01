# HTTP Middleware Pipeline & Onion Model Execution

### 42. HTTP Middleware Pipeline & Onion Model Execution

**Deep Dive:**
Middleware pipelines implement the **Chain of Responsibility** (Express linear `next()`) or **Onion Model** (Koa `await next()`, Fastify lifecycle hooks).

* **Express Linear Chain:** Each function executes top-to-bottom until it calls `next()`. Code *after* `next()` runs synchronously right after the downstream synchronous setup, **not** after downstream `async` handlers finish.
* **Async Onion / Hook Model:** Wrapping `await next()` lets outer middleware measure total downstream async latency and handle downstream rejections cleanly.

```javascript
// onion-middleware-compose.mjs
export function composeOnion(middlewares) {
  return async function execute(ctx) {
    let index = -1;

    async function dispatch(i) {
      if (i <= index) throw new Error("next() called multiple times");
      index = i;
      const fn = middlewares[i];
      if (!fn) return;
      await fn(ctx, () => dispatch(i + 1));
    }

    await dispatch(0);
  };
}

const pipeline = composeOnion([
  async (ctx, next) => {
    const start = performance.now();
    await next(); // Waits for all inner async middlewares to complete!
    ctx.durationMs = (performance.now() - start).toFixed(2);
  },
  async (ctx) => {
    await new Promise((r) => setTimeout(r, 25));
    ctx.body = { ok: true };
  },
]);

const context = {};
await pipeline(context);
console.log(context); // { body: { ok: true }, durationMs: "25.40" }

```

---

