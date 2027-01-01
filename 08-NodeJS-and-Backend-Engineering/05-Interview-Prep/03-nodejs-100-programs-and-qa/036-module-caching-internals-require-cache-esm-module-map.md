# Module Caching Internals (require.cache & ESM Module Map)

### 36. Module Caching Internals (`require.cache` & ESM Module Map)

**Deep Dive:**

* **CommonJS Cache:** Keyed by the fully resolved filesystem path (`require.resolve(id)`) inside `require.cache` (an object with `null` prototype). You can inspect `module.children` and `module.parent` to trace dependency graphs, or delete cache entries in dev hot-reloaders.
* **ESM Module Map:** Stored internally in C++ per V8 Realm/Isolate, keyed by canonical resolved URL string (including query strings!). Appending a cache-busting query (`await import('./plugin.mjs?v=' + Date.now())`) forces Node to load a fresh module instance, though the old instance remains in memory until the Realm is destroyed.

```javascript
// dynamic-cache-bust.mjs
import fs from "node:fs/promises";
import path from "node:path";

const pluginPath = path.join(import.meta.dirname, "temp-plugin.mjs");
await fs.writeFile(pluginPath, "export const version = 1;\n");

const mod1 = await import(`${pluginPath}?t=1`);
await fs.writeFile(pluginPath, "export const version = 2;\n");
const mod2 = await import(`${pluginPath}?t=2`);

console.log(mod1.version, mod2.version); // 1, 2
await fs.unlink(pluginPath);

```

---

