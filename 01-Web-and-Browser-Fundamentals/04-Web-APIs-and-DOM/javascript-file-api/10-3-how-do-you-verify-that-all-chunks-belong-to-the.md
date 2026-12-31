# **3. How do you verify that all chunks belong to the same original file?**

This is a file-integrity problem.

Imagine a 100 MB file split into ten chunks.

A malicious or buggy client could send:

```plaintext
Chunk 0 → File A
Chunk 1 → File A
Chunk 2 → File B
Chunk 3 → File A
...
```

All chunks might have valid sizes, but the reconstructed file would be corrupted.

### **Solution: checksum validation**

Use cryptographic hashes such as SHA-256.

Maintain a session-level fingerprint and per-chunk checksums.

```typescript
interface ChunkMetadata {
  index: number;
  size: number;
  checksum: string;
}

interface UploadSession {
  id: string;
  expectedFileSize: number;
  expectedFileChecksum: string;
  chunks: ChunkMetadata[];
}
```

When receiving a chunk:

```typescript
import { createHash } from "node:crypto";

function calculateChecksum(buffer: Buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}
```

Verify the received chunk:

```typescript
const actualChecksum = calculateChecksum(chunkBuffer);

if (actualChecksum !== expectedChecksum) {
  throw new Error("Chunk checksum mismatch");
}
```

At finalization:

1. Verify all expected chunk indices exist.
2. Verify every chunk's size.
3. Verify every chunk's checksum.
4. Assemble the chunks in the correct order.
5. Calculate the final file checksum.
6. Compare it against the expected checksum.

```typescript
if (finalChecksum !== session.expectedFileChecksum) {
  throw new Error("Final file integrity check failed");
}
```

### **Important distinction**

A checksum calculated by the client is not proof that the file is safe.

The server must independently calculate hashes from received bytes.

Also, do not assume:

```plaintext
SHA256(chunk1) + SHA256(chunk2)
```

is equal to:

```plaintext
SHA256(originalFile)
```

The final checksum must be calculated from the reconstructed file's actual bytes.

For very large files, use streaming hashing:

```typescript
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";

async function calculateFileChecksum(path: string) {
  const hash = createHash("sha256");

  for await (const chunk of createReadStream(path)) {
    hash.update(chunk);
  }

  return hash.digest("hex");
}
```

This avoids loading the entire file into memory.

**Senior-level point:** A checksum verifies integrity, not authenticity or safety. Use authorization, file-type inspection, and malware scanning separately.

