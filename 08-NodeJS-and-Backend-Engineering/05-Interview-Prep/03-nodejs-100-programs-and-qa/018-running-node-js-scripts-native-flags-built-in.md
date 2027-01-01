# Running Node.js Scripts: Native Flags & Built-in CLI Tools

### 18. Running Node.js Scripts: Native Flags & Built-in CLI Tools

**Deep Dive:**
Modern Node (v20–v22+) eliminates several third-party dev dependencies with native CLI flags:

* **`node --watch src/index.js`:** Built-in file watcher that restarts on dependency graph changes.
* **`node --env-file=.env src/index.js`:** Native `.env` parser (replaces `dotenv` for standard setups).
* **`node --test`:** Built-in zero-dependency test runner (`node:test` + `node:assert/strict`).
* **`util.parseArgs()`:** Built-in POSIX/GNU CLI flag parser (replaces `yargs`/`minimist` for simple CLIs).

```javascript
// cli-tool.mjs
import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
  options: {
    port: { type: "string", short: "p", default: "4000" },
    verbose: { type: "boolean", short: "v", default: false },
  },
  allowPositionals: true,
});

console.log({ port: Number(values.port), verbose: values.verbose, files: positionals });
// Run: node --env-file=.env cli-tool.mjs -p 8080 -v input.json

```

---

