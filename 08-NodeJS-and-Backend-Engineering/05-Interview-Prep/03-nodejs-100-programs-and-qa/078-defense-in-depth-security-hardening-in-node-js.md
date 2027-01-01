# Defense-in-Depth Security Hardening in Node.js

### 78. Defense-in-Depth Security Hardening in Node.js

**Deep Dive:**
Beyond standard OWASP mitigations (parameterized SQL queries, HTML escaping, path canonicalization), Node.js has runtime-specific security controls:

* **Node Permission Model (`--permission` in Node 20+/22+):** Restricts filesystem reads/writes, child process spawning, and worker creation at the V8/C++ layer (`node --permission --allow-fs-read=/app/data server.mjs`).
* **Prototype Pollution Prevention:** Freeze `Object.prototype` in high-security environments or use `Object.create(null)` for dynamic lookup maps (`headers`, `query`, `cookies`).
* **Environment Sanitization:** Never serialize `process.env` in error payloads or diagnostic dumps.

```javascript
// null-prototype-lookup.mjs
// Safe dictionary immune to prototype pollution ("toString", "__proto__", "constructor")
export function createSafeMap(entries = []) {
  const map = Object.create(null);
  for (const [k, v] of entries) {
    if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
    map[k] = v;
  }
  return map;
}

const safeHeaders = createSafeMap([["x-role", "user"]]);
console.log("toString" in safeHeaders); // false

```

---

