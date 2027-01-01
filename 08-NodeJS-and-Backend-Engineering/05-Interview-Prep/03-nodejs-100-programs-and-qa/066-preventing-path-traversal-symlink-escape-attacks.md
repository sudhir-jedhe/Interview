# Preventing Path Traversal & Symlink Escape Attacks

### 66. Preventing Path Traversal & Symlink Escape Attacks

**Deep Dive:**
A standard `path.resolve(root, userPath)` prefix check alone can still be bypassed if an attacker uploads or tricks the app into following a **symbolic link** inside `root` that points outside `root` (e.g., `/uploads/symlink -> /etc/passwd`).

* **Defense-in-Depth:**

1. Resolve the logical target path and verify `target.startsWith(canonicalRoot + path.sep)`.
2. Call `fs.realpath()` on both `root` and `target` (when reading existing files) to resolve all symlinks on disk before re-verifying the prefix boundary.

```javascript
// symlink-safe-path.mjs
import fs from "node:fs/promises";
import path from "node:path";

export async function resolveSafeExistingFile(baseDir, userRelativePath) {
  const canonicalBase = await fs.realpath(baseDir);
  const candidate = path.resolve(canonicalBase, userRelativePath);

  if (!candidate.startsWith(canonicalBase + path.sep)) {
    throw new Error("Path traversal blocked (logical check)");
  }

  const realTarget = await fs.realpath(candidate);
  if (!realTarget.startsWith(canonicalBase + path.sep)) {
    throw new Error("Symlink escape blocked (physical check)");
  }

  return realTarget;
}

```

---

