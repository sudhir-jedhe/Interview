# npm vs npx vs npm exec & Supply Chain Security

### 40. `npm` vs `npx` vs `npm exec` & Supply Chain Security

**Deep Dive:**

* **`npx <pkg>` / `npm exec`:** Searches `./node_modules/.bin` up the directory hierarchy first; if absent, downloads the package into a temporary `_npx` cache folder and runs its `"bin"` entry.
* **Supply-Chain Risk:** Running `npx` with a typo (`npx express-generater`) without `--no-install` can download and execute arbitrary third-party code with full user permissions. In CI/CD and scripts, always pass `--no-install` (or use `npm exec --no -- <bin>`) so it fails rather than fetching unverified remote packages.

```bash
# Safe execution: fails immediately if tsx is not already installed in node_modules
npx --no-install tsx src/scripts/seed.ts

```

---

