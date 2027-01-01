# npm, Lockfiles, and Monorepo Workspaces

### 15. npm, Lockfiles, and Monorepo Workspaces

**Deep Dive:**
`npm` resolves semantic version ranges into a deterministic dependency graph stored in `package-lock.json`.

* **`npm install`:** Updates `package-lock.json` if `package.json` ranges allow newer versions.
* **`npm ci`:** Deletes `node_modules`, strictly installs exact versions from `package-lock.json`, and throws an error if `package.json` and `package-lock.json` are out of sync. Always use `npm ci --omit=dev` in production Docker builds.
* **Workspaces:** Natively links local packages via symlinks inside root `node_modules` without external tools.

---

