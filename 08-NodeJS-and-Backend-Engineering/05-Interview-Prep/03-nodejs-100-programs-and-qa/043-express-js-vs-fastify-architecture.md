# Express.js vs Fastify Architecture

### 43. Express.js vs Fastify Architecture

**Deep Dive:**
While Express 4/5 uses linear array traversal over registered middleware/route regex layers (`O(N)` route matching), **Fastify** optimizes Node HTTP throughput via:

1. **Radix Tree Routing (`find-my-way`):** `O(k)` path lookup (where `k` is URL length, independent of total route count).
2. **Compiled JSON Serialization (`fast-json-stringify`):** Uses JSON Schema definitions to pre-compile specialized string-concatenation serializers, running ~2–3x faster than `JSON.stringify()`.
3. **Plugin Encapsulation (`avvio`):** Encapsulates hooks, decorators, and schemas inside Directed Acyclic Graph (DAG) contexts rather than mutating a global `app` singleton.

---

