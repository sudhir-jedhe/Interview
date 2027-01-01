# How do you parse and harden JSON request bodies in Node.js?

### 46. How do you parse and harden JSON request bodies in Node.js?

**Deep Dive:**
Incoming HTTP request bodies arrive as chunked TCP packets on `req` (`http.IncomingMessage`). A production body parser must enforce three invariants:

1. **Strict `Content-Type` Verification:** Reject unexpected MIME types with `415 Unsupported Media Type` before allocating buffers.
2. **Byte-Cap Enforcement (`limit`):** Track accumulated byte length across `data` chunks and immediately call `req.destroy()` with `413 Payload Too Large` to mitigate memory-exhaustion DoS attacks.
3. **Raw Buffer Retention (Optional):** Webhook endpoints (Stripe, GitHub) require the exact unparsed raw `Buffer` to verify HMAC signatures before `JSON.parse()` runs.

```javascript
// hardened-json-parser.mjs
import http from "node:http";

export async function readJsonBody(req, { maxBytes = 256 * 1024 } = {}) {
  const contentType = req.headers["content-type"] ?? "";
  if (!contentType.includes("application/json")) {
    const err = new Error("Expected application/json");
    err.statusCode = 415;
    throw err;
  }

  const chunks = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    totalBytes += chunk.length;
    if (totalBytes > maxBytes) {
      req.destroy();
      const err = new Error(`Payload exceeds ${maxBytes} bytes`);
      err.statusCode = 413;
      throw err;
    }
    chunks.push(chunk);
  }

  const rawBuffer = Buffer.concat(chunks);
  try {
    return { parsed: JSON.parse(rawBuffer.toString("utf8")), rawBuffer };
  } catch {
    const err = new Error("Malformed JSON payload");
    err.statusCode = 400;
    throw err;
  }
}

```

---

