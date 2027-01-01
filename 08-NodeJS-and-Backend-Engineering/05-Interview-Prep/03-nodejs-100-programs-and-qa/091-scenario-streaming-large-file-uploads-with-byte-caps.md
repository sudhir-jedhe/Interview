# Scenario: Streaming Large File Uploads with Byte Caps & Checksum Calculation

### 91. Scenario: Streaming Large File Uploads with Byte Caps & Checksum Calculation

**Architecture Breakdown:**
Never buffer multi-megabyte uploads in RAM (`memoryStorage`). Pipe `req` directly through a custom `PassThrough` / `Transform` pipeline that simultaneously:

1. Enforces a hard byte ceiling (`maxBytes`), aborting with `413 Payload Too Large` and deleting partial temp files on violation.
2. Computes a streaming **SHA-256 checksum** on the fly (`crypto.createHash('sha256')`) without reading the file a second time.
3. Writes directly to disk or streams multipart chunks straight to S3/R2 object storage.

```javascript
// streaming-upload-with-hash.mjs
import fs from "node:fs";
import fsPromises from "node:fs/promises";
import crypto from "node:crypto";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

export async function streamUploadWithChecksum(req, destPath, maxBytes = 50 * 1024 * 1024) {
  const hash = crypto.createHash("sha256");
  let byteCount = 0;

  const inspector = new Transform({
    transform(chunk, _enc, callback) {
      byteCount += chunk.length;
      if (byteCount > maxBytes) {
        const err = new Error("Upload exceeds maximum allowed size");
        err.statusCode = 413;
        return callback(err);
      }
      hash.update(chunk);
      callback(null, chunk);
    },
  });

  try {
    await pipeline(req, inspector, fs.createWriteStream(destPath));
    return { bytes: byteCount, sha256: hash.digest("hex") };
  } catch (err) {
    await fsPromises.unlink(destPath).catch(() => {});
    throw err;
  }
}

```

---

