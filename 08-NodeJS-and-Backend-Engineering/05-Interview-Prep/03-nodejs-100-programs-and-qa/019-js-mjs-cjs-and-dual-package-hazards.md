# .js, .mjs, .cjs, and Dual-Package Hazards

### 19. `.js`, `.mjs`, `.cjs`, and Dual-Package Hazards

**Deep Dive:**
Node determines module format using the nearest parent `package.json`'s `"type"` field:

* **`.mjs`:** Always parsed as ECMAScript Module (ESM), regardless of `package.json`.
* **`.cjs`:** Always parsed as CommonJS (CJS), regardless of `package.json`.
* **`.js`:** ESM if `"type": "module"`, otherwise CommonJS.
* **Dual-Package Hazard:** If an application loads the same package via both `import` (ESM) and `require` (CJS) in the same process, Node loads two separate module instances in separate caches, breaking `instanceof` checks and singleton state (like database connection pools).

---

