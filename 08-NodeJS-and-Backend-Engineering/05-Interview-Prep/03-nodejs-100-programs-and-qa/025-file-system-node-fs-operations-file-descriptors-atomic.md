# File System (node:fs) Operations, File Descriptors & Atomic Writes

### 25. File System (`node:fs`) Operations, File Descriptors & Atomic Writes

**Deep Dive:**
Calling `fs.writeFile()` directly on a live config or state file is **not atomic**: if the process crashes or runs out of disk space mid-write, the target file is left truncated or corrupted.

* **Atomic Write Pattern:** Write to a temporary file in the **same directory** (ensuring the same filesystem mount/inode device), flush buffers to disk via `fileHandle.sync()` (`fsync`), and call `fs.rename()`—which is guaranteed atomic on POSIX filesystems.

```javascript
// atomic-file-write.mjs
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

export async function atomicWriteJson(targetPath, data) {
  const dir = path.dirname(targetPath);
  const tempPath = path.join(dir, `.${path.basename(targetPath)}.${crypto.randomUUID()}.tmp`);
  const payload = JSON.stringify(data, null, 2);

  let handle;
  try {
    handle = await fs.open(tempPath, "wx", 0o600);
    await handle.writeFile(payload, "utf8");
    await handle.sync(); // Flush OS page cache to physical disk
    await handle.close();
    handle = undefined;

    await fs.rename(tempPath, targetPath); // Atomic POSIX inode swap
  } catch (err) {
    if (handle) await handle.close().catch(() => {});
    await fs.unlink(tempPath).catch(() => {});
    throw err;
  }
}

```

---

