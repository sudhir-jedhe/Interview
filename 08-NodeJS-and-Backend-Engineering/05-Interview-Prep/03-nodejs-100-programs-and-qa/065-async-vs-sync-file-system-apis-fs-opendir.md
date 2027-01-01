# Async vs Sync File System APIs & fs.opendir() Streaming

### 65. Async vs Sync File System APIs & `fs.opendir()` Streaming

**Deep Dive:**
Calling `fs.readdir()` on a directory containing 500,000 files allocates an array of 500,000 strings in V8 heap memory at once. Use `fs.opendir()` (which returns an async iterable `fs.Dir`) to stream directory entries in small batches with bounded memory.

```javascript
// streaming-directory-walk.mjs
import fs from "node:fs/promises";
import path from "node:path";

export async function* walkJsonFiles(dirPath) {
  const dir = await fs.opendir(dirPath);
  for await (const dirent of dir) {
    const fullPath = path.join(dirPath, dirent.name);
    if (dirent.isDirectory()) {
      yield* walkJsonFiles(fullPath);
    } else if (dirent.isFile() && dirent.name.endsWith(".json")) {
      yield fullPath;
    }
  }
}

```

---

