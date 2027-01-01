# How do __dirname, __filename, and import.meta work in ESM vs CommonJS?

### 22. How do `__dirname`, `__filename`, and `import.meta` work in ESM vs CommonJS?

**Deep Dive:**
In CommonJS, Node wraps every module inside a function wrapper `(function(exports, require, module, __filename, __dirname) { ... })`, injecting file-system paths as local variables. In ES Modules (`"type": "module"` or `.mjs`), those wrapper variables do not exist because ESM modules can be loaded over non-filesystem protocols (like `data:` or `https:` via custom loader hooks).

* **Node 20.11+ / 22+:** Node introduced native `import.meta.dirname` and `import.meta.filename`, eliminating the boilerplate `fileURLToPath(import.meta.url)` conversion for standard local files.

```javascript
// module-paths.mjs
import path from "node:path";
import { fileURLToPath } from "node:url";

// Modern Node 20.11+ / 22+ native properties
const modernDir = import.meta.dirname;
const modernFile = import.meta.filename;

// Cross-version compatible fallback (Node 18+)
const compatFile = fileURLToPath(import.meta.url);
const compatDir = path.dirname(compatFile);

// Resolving sibling assets safely regardless of process.cwd()
const schemaPath = path.join(modernDir ?? compatDir, "schemas", "topic.schema.json");
console.log({ modernFile, schemaPath });

```

---

