# How does configuration loading (dotenv vs --env-file) work in Node.js?

### 48. How does configuration loading (`dotenv` vs `--env-file`) work in Node.js?

**Deep Dive:**
Twelve-factor applications separate configuration from code via environment variables:

* **Precedence Rule:** Pre-existing OS/container environment variables (`process.env`) always take precedence over `.env` files (`override: false` by default) so production orchestrator secrets cannot be accidentally shadowed by leftover local files.
* **Native Node 20.6+ / 22+ Support:** Running `node --env-file=.env --env-file-if-exists=.env.local app.mjs` parses environment files in C++ before executing any JavaScript, making `NODE_OPTIONS` and V8 flags configurable directly inside `.env`.

```javascript
// env-loader-demo.mjs
// Run with: node --env-file=.env --env-file-if-exists=.env.local env-loader-demo.mjs
const requiredKeys = ["DATABASE_URL", "JWT_SECRET"];

for (const key of requiredKeys) {
  if (!process.env[key]?.trim()) {
    throw new Error(`Startup aborted: missing required environment variable ${key}`);
  }
}

console.log("Environment verified for:", process.env.NODE_ENV ?? "development");

```

---

