# require() vs import & createRequire() Interoperability

### 35. `require()` vs `import` & `createRequire()` Interoperability

**Deep Dive:**

* **ESM importing CJS:** Supported natively. `import pkg from "./legacy.cjs"` binds `pkg` to `module.exports`. Node also uses `cjs-module-lexer` static analysis to allow named imports (`import { helper } from "./legacy.cjs"`) when statically detectable.
* **CJS importing ESM:** Synchronous `require()` historically threw `ERR_REQUIRE_ESM` on ES modules (though Node 22.12+ added experimental/stabilized `require(esm)` for synchronous ESM graphs without top-level `await`). Across all LTS versions, `await import("./modern.mjs")` works universally inside CJS async functions.
* **`createRequire(import.meta.url)`:** Allows ESM files to load JSON files without import attributes or access `require.resolve()` for locating package paths.

```javascript
// cjs-interop.mjs
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

// Resolve the physical filesystem path of an installed package from ESM
const fastifyEntryPath = require.resolve("fastify");
console.log("Resolved path:", fastifyEntryPath);

```

---

