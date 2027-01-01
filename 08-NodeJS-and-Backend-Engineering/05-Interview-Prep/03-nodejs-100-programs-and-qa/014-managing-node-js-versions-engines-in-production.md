# Managing Node.js Versions & Engines in Production

### 14. Managing Node.js Versions & Engines in Production

**Deep Dive:**
Production deployments always target **Active or Maintenance LTS (Long-Term Support)** releases (even-numbered major versions: v20, v22, v24).

* **Local Switching:** `fnm` (Fast Node Manager) or `nvm` reads `.nvmrc` or `.node-version` automatically on `cd`.
* **Corepack:** Built-in Node manager for `pnpm` and `yarn` (`corepack enable`).
* **Strict Enforcement:** Configure `"engines"` in `package.json` alongside `engine-strict=true` in `.npmrc` to fail fast if a developer or CI runner uses an unsupported version.

```json
// package.json
{
  "name": "production-service",
  "engines": {
    "node": ">=22.11.0 <23.0.0",
    "npm": ">=10.9.0"
  }
}

```

---

