# IncomingMessage (req) and ServerResponse (res) Internals

### 28. `IncomingMessage` (`req`) and `ServerResponse` (`res`) Internals

**Deep Dive:**

* **`req` (`http.IncomingMessage`):** Extends `stream.Readable`. Headers are normalized to lowercase keys (`req.headers['content-type']`). If you don't consume or resume `req`, Node automatically drains and discards the body once the response finishes to keep the underlying Keep-Alive TCP socket clean for the next request.
* **`res` (`http.ServerResponse`):** Extends `stream.Writable` (technically an internal `OutgoingMessage`). Writing chunks before calling `writeHead()` triggers implicit header flushing (`res.headersSent === true`), after which `res.statusCode` or `res.setHeader()` throws `ERR_HTTP_HEADERS_SENT`.

```javascript
// streaming-response-chunks.mjs
import http from "node:http";

http.createServer(async (req, res) => {
  // Transfer-Encoding: chunked is automatically used when Content-Length is omitted
  res.writeHead(200, {
    "Content-Type": "application/x-ndjson",
    "Cache-Control": "no-cache",
  });

  for (let i = 1; i <= 3; i++) {
    const canContinue = res.write(JSON.stringify({ step: i, ts: Date.now() }) + "\n");
    if (!canContinue) {
      await new Promise((resolve) => res.once("drain", resolve));
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }

  res.end();
}).listen(4000);

```

---

