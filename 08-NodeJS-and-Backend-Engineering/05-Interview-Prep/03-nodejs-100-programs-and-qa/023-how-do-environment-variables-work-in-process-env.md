# How do environment variables work in process.env?

### 23. How do environment variables work in `process.env`?

**Deep Dive:**
`process.env` is a C++-backed proxy object in Node that reads and writes environment variables via OS `getenv`/`setenv` calls.

* **Type Coercion:** Every property assigned to `process.env` is implicitly converted to a string (`process.env.PORT = 4000` becomes `"4000"`, and `process.env.DEBUG = undefined` becomes `"undefined"`!). Always `delete process.env.KEY` rather than assigning `undefined`.
* **Performance Trap:** Accessing `process.env` inside hot request loops incurs C++ binding overhead. Read and freeze a validated configuration object once at startup.

```javascript
// env-singleton.mjs
function loadConfig() {
  if ("DEBUG_FLAG" in process.env && process.env.DEBUG_FLAG === "undefined") {
    delete process.env.DEBUG_FLAG;
  }

  return Object.freeze({
    port: Number.parseInt(process.env.PORT ?? "4000", 10),
    isProd: process.env.NODE_ENV === "production",
    dbUrl: process.env.DATABASE_URL ?? "postgres://localhost:5432/app",
  });
}

export const config = loadConfig();

```

---

