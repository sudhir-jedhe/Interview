# "type": "module", Package Scopes, and Import Attributes

### 37. `"type": "module"`, Package Scopes, and Import Attributes

**Deep Dive:**
Node resolves `"type": "module"` by walking up the directory tree from the `.js` file to the nearest `package.json`. Putting a minimal `{"type": "commonjs"}` `package.json` inside a legacy subfolder isolates CJS scripts inside an otherwise ESM repository.
Additionally, modern Node requires **Import Attributes** (`with { type: "json" }`) when statically importing JSON modules in ESM so the runtime validates the MIME/file type before execution.

```javascript
// import-attributes.mjs
import pkg from "./package.json" with { type: "json" };

console.log(`Loaded ${pkg.name}@${pkg.version} natively in ESM`);

```

---

