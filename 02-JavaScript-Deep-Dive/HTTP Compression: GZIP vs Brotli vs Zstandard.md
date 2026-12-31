# **HTTP Compression: GZIP vs Brotli vs Zstandard (Zstd)**

This is an important **senior frontend + full-stack performance interview topic** because compression directly reduces the amount of HTML, CSS, JavaScript, and JSON transferred between the server and browser.

The key idea:

> Compress text-based HTTP responses on the server, transfer fewer bytes over the network, and let the browser decompress them automatically.

Let's understand it from browser request to Node.js server, then implement and measure it.

## **1. What is HTTP compression?**

Imagine your React application has these files:

| Resource   | Original size |
| ---------- | ------------- |
| index.html | 100 KB        |
| app.js     | 500 KB        |
| styles.css | 100 KB        |
| users.json | 200 KB        |
| **Total**  | **900 KB**    |

Without compression, the browser transfers approximately 900 KB.

With compression, the transfer size could be significantly smaller.

**Example: compressed transfer sizes**

**HTML**

100 KB → 25 KB

**JavaScript**

500 KB → 140 KB

**CSS**

100 KB → 20 KB

**JSON**

200 KB → 45 KB

**Total original**\
**900 KB**

**Total compressed**

# **230 KB**

**Illustrative example: approximately 74.4% fewer transferred bytes.**

The browser decompresses the response automatically. JavaScript code does not normally need to manually decompress HTTP responses.

## **2. How HTTP compression works**

There are two important HTTP headers.

**Request header:&#x20;**`Accept-Encoding`

The browser tells the server which compression formats it supports.

```http
GET /assets/app.js HTTP/1.1
Host: example.com
Accept-Encoding: gzip, br, zstd
```

**Response headers:&#x20;**`Content-Encoding`

The server tells the browser which compression format was used.

```http
HTTP/1.1 200 OK
Content-Type: application/javascript
Content-Encoding: br
Vary: Accept-Encoding
Content-Length: 143360
```

The browser:

1. Receives compressed JavaScript.
2. Detects `Content-Encoding: br`.
3. Decompresses the response.
4. Processes the original JavaScript.

**HTTP compression lifecycle**

**Browser**

Accept-Encoding: gzip, br, zstd

HTTP request

**CDN / NGINX / Node.js**

Negotiates a supported encoding

Compressed response: Content-Encoding: br

**Browser decompresses**

Original HTML / CSS / JS / JSON

**Rendering and JavaScript execution**

One important distinction: `Content-Encoding` describes the representation encoding. `Content-Type` describes the media type. They serve different purposes.

## **3. GZIP vs Brotli vs Zstandard**

These are lossless compression algorithms: the browser recovers the original response without losing information.

[Gzip - Free files and folders icons](https://images.openai.com/static-rsc-4/FyzrD-_GvO-Xc-jPv8LFONJtWrid-9qzCGrkFv_VpUWptIzTygwoK6nUTSosWd570j7yIg0dRHY-mgsaGs_pukvPS6a1dtqCLvWK2YL3WxheISycTG_puqEm58dqI4MlmpZ45_qLU6kMMZrjMLb2KLYuE9N99E0mHWQfpgAnOk4?purpose=inline)

**GZIP (**`gzip`**)**

- Older, mature, widely supported.
- Good general-purpose compression.
- Useful as a compatibility fallback.

[Research at Google](https://images.openai.com/static-rsc-4/HDDrL8IeepaCh6b33nGue4ONmpGZGvytD2jSQgxhA8gjRZbpcisXYcg529gE9_muBywhWD4o4Vno0y99gMhyD1-qv1FJ5PeCvanai1V7bt7bsl85IYCxvkdThlTDm-fF2Nhc3geKnTLqMDMbKoYZACac3f40_r-1TJShaQZv2hI?purpose=inline)

**Brotli (**`br`**)**

- Designed with web content in mind.
- Often produces smaller text responses than GZIP.
- A strong default for pre-compressed static assets.

[Vyšlo zstd 1.4.5 s rychlejší dekompresí - Root.cz](https://images.openai.com/static-rsc-4/PY6nqTnQwA3QsgwHlOMpmFpDMgiyqJJAoxR7aRuNJUDgsMvaOA1zomRBTbV7J7DNlSPLSq95rHCj1DDd6Buh5IJLz1CXOmpD61V8CDvxZJXIfX4gPlX7fytfbpnsAwNjtyDLAl62R9RhupBKjXhGUpPa9PNJO0Bod6pc94Zyco8?purpose=inline)

**Zstandard (**`zstd`**)**

- Designed for fast compression and decompression.
- Can offer a good balance between speed and compression ratio.
- Adoption and support depend on the browser, server, CDN and deployment setup.

| Comparison        | GZIP       | Brotli                   | Zstd                            |
| ----------------- | ---------- | ------------------------ | ------------------------------- |
| HTTP encoding     | `gzip`     | `br`                     | `zstd`                          |
| Compatibility     | Very broad | Broad in modern browsers | Growing                         |
| Compression ratio | Good       | Often better             | Often competitive               |
| Speed             | Good       | Depends on settings      | Designed for speed              |
| Typical use       | Fallback   | Web assets               | Supported modern infrastructure |

There is no universally fastest algorithm. The result depends on the content, compression level, hardware and implementation. MDN documents the negotiation process and supported encoding names.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org&sz=32)

MDN+2

**Practical recommendation:** Support GZIP as a fallback, use Brotli where your infrastructure supports it, and consider Zstd when your browser/CDN/server stack supports it reliably.

## **4. Implement HTTP compression in Node.js + Express**

Let's build a working API that supports GZIP and Brotli negotiation.

### **Step 1: Install dependencies**

```bash
npm install express compression
npm install -D typescript tsx @types/node @types/express @types/compression
```

### **Step 2: Configure Express middleware**

`server.ts`

```typescript
import express from "express";
import compression from "compression";

const app = express();

app.use(express.json());

// Register compression before routes.
app.use(
  compression({
    threshold: 1024,
    level: 6,
  }),
);

app.get("/api/users", (_req, res) => {
  const users = Array.from({ length: 1000 }, (_, index) => ({
    id: index + 1,
    name: `User ${index + 1}`,
    email: `user${index + 1}@example.com`,
    role: "developer",
  }));

  res.json(users);
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "OK" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
```

### **Step 3: Start the server**

```bash
npx tsx server.ts
```

The Express `compression` middleware:

- Checks the request's accepted encodings.
- Selects an available encoding.
- Compresses eligible response bodies.
- Applies the appropriate response headers.
- Skips responses that shouldn't be compressed according to its filters and configuration.

Its documented default threshold is 1 KB. It supports GZIP and Brotli, but not Zstd through this middleware.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://expressjs.com&sz=32)

Express.js+1

### **Step 4: Test compression**

Request GZIP:

```bash
curl -sD - -o /dev/null \
  -H "Accept-Encoding: gzip" \
  http://localhost:3000/api/users
```

Request Brotli:

```bash
curl -sD - -o /dev/null \
  -H "Accept-Encoding: br" \
  http://localhost:3000/api/users
```

Look for a response header such as:

```http
Content-Encoding: br
Vary: Accept-Encoding
```

The actual encoding depends on the server configuration and what the client accepts.

To compare actual transfer sizes, save the encoded responses separately:

```bash
curl -s \
  -H "Accept-Encoding: gzip" \
  -o users.gz \
  http://localhost:3000/api/users

curl -s \
  -H "Accept-Encoding: br" \
  -o users.br \
  http://localhost:3000/api/users
```

Then inspect their sizes:

```bash
ls -lh users.gz users.br
```

These files contain compressed response bodies, not ordinary JSON text.

**Important:** Do not manually set `Content-Encoding` when using compression middleware. The middleware must own the encoding and response transformation.

## **5. Configure compression in NGINX**

For a production application, compression is often handled by NGINX or a CDN rather than by every Node.js instance.

Example GZIP configuration:

```nginx
gzip on;

gzip_vary on;

gzip_min_length 1024;

gzip_comp_level 6;

gzip_types
    text/plain
    text/css
    text/xml
    application/javascript
    application/json
    application/xml
    image/svg+xml;
```

What these settings mean:

| Setting           | Purpose                      |
| ----------------- | ---------------------------- |
| `gzip on`         | Enables GZIP                 |
| `gzip_vary on`    | Adds `Vary: Accept-Encoding` |
| `gzip_min_length` | Minimum response size        |
| `gzip_comp_level` | Compression level            |
| `gzip_types`      | Eligible MIME types          |

Brotli generally requires the appropriate NGINX Brotli module and configuration; it isn't enabled just by setting `gzip on`.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org&sz=32)

MDN+1

## **6. Should every response be compressed?**

No. Compressing already-compressed resources often gives little benefit and can sometimes increase their size.

| Resource   | HTTP compression? | Reason                         |
| ---------- | ----------------- | ------------------------------ |
| HTML       | Yes               | Text                           |
| CSS        | Yes               | Text                           |
| JavaScript | Yes               | Text                           |
| JSON       | Yes               | Text                           |
| SVG        | Usually           | XML-based text                 |
| JPEG       | Usually no        | Already compressed             |
| PNG        | Usually no        | Already compressed             |
| WebP       | Usually no        | Already compressed             |
| MP4        | Usually no        | Already compressed             |
| ZIP        | No                | Already compressed             |
| WOFF2      | Usually no        | Already compressed font format |

The browser doesn't need HTTP compression for every asset. Choose based on the actual representation and measured results.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org&sz=32)

MDN+1

## **7. What are compression levels?**

Compression levels control the trade-off between CPU time and compressed file size.

For GZIP, levels range from 0 to 9.

| Level | Behavior                   |
| ----- | -------------------------- |
| 0     | No compression             |
| 1     | Fast compression           |
| 3     | Lower CPU cost             |
| 6     | Default balance            |
| 9     | Maximum compression effort |

For example:

```typescript
import { gzipSync } from "node:zlib";

const input = Buffer.from("Hello ".repeat(10000));

for (const level of [1, 6, 9]) {
  const compressed = gzipSync(input, { level });

  console.log({
    level,
    originalSize: input.length,
    compressedSize: compressed.length,
  });
}
```

The highest compression level isn't automatically the best choice. If your server spends too much CPU compressing responses, overall application performance may suffer.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://nodejs.org&sz=32)

Node.js v26.13.1 Documentation+1

## **8. How does compression affect React applications?**

Important: React itself does not perform HTTP compression.

Your production build creates JavaScript, CSS and HTML assets. Your hosting infrastructure compresses those files before transferring them.

Typical deployment:

**React + TypeScript**

Components, routes, dependencies

**Vite production build**

HTML, CSS, JS chunks, hashed filenames

**CDN / NGINX**

Pre-compressed or dynamically compressed responses

**Browser**

Downloads, decompresses, parses and executes JavaScript

For example, suppose your React application uses lazy-loaded routes:

```typescript
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));
const Analytics = lazy(() => import("./Analytics"));

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Dashboard />
      <Analytics />
    </Suspense>
  );
}
```

The bundler creates separate JavaScript chunks. Your hosting server can compress each chunk when requested.

**Remember the difference:**

| Optimization     | What it does                                            |
| ---------------- | ------------------------------------------------------- |
| Tree shaking     | Removes unused code                                     |
| Code splitting   | Creates separate chunks                                 |
| Lazy loading     | Delays loading until needed                             |
| Minification     | Removes unnecessary source formatting and shortens code |
| HTTP compression | Reduces bytes transferred over the network              |
| Browser caching  | Avoids downloading unchanged resources again            |

These optimizations complement one another.

## **9. HTTP compression and caching**

This is a common senior-level interview topic.

Imagine the same JavaScript file is requested by two browsers:

- Browser A supports Brotli.
- Browser B only supports GZIP.

The server might produce two representations of the same resource.

```http
Content-Encoding: br
Vary: Accept-Encoding
```

and:

```http
Content-Encoding: gzip
Vary: Accept-Encoding
```

Why is `Vary: Accept-Encoding` important?

It tells shared caches that the selected response representation depends on the request's `Accept-Encoding` header.

Without correct cache variation, a cache could serve a representation that the requesting client cannot decode.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org&sz=32)

MDN+1

For static React assets with content-hashed filenames, a common strategy is:

```http
Cache-Control: public, max-age=31536000, immutable
```

For the HTML entry document, use a shorter cache lifetime or revalidation so users can discover new deployment versions.

Compression and caching solve different problems:

- Compression reduces the size of a transfer.
- Caching reduces the number of transfers.

## **10. How to verify compression in Chrome DevTools**

[Brotli vs. GZIP: Improve Page Speed With HTTP Compression | DebugBear](https://images.openai.com/static-rsc-4/rVr2nu3CJVDI72EO3sMCVlSx1j81zgCjzqO0yP-YSmdlxiZfuTgeusQH1vSv409qpeCmGbWfECtif0hPkaMf3xD64qa8T6_YR1HtVpx6fl_JWGfeMXRMLe2nFBB87psEaOmcLMXpAK3_yLtOGMj-MONJfbBAwGhZy9sEXEQIZ-A?purpose=inline)

[debugbear.com](https://www.debugbear.com/blog/http-compression-gzip-brotli?utm_source=chatgpt.com)

Steps:

1. Open Chrome DevTools.
2. Select the Network tab.
3. Reload your React application.
4. Select an HTML, JavaScript or CSS request.
5. Open Response Headers.
6. Look for `Content-Encoding`.
7. Check the Size column for transferred and resource sizes.

You can also run Lighthouse and inspect its text-compression audit.

For more detailed performance monitoring, see [DebugBear's HTTP compression guide](https://www.debugbear.com/blog/http-compression-gzip-brotli?utm_source=chatgpt.com).

## **11. Performance considerations and security**

A senior developer should understand these additional trade-offs.

**A. Compression consumes CPU**

If thousands of API responses are compressed simultaneously, compression can increase server CPU usage.

Possible solutions:

- Compress static files at build time.
- Use CDN compression.
- Set a minimum response-size threshold.
- Select reasonable compression levels.
- Monitor server CPU and latency.

**B. Streaming responses**

For Server-Sent Events (SSE), compression and buffering can interfere with timely delivery of events. Configure the proxy and compression layer carefully, and flush output when appropriate.

**C. Security: BREACH-style attacks**

Compression can create a side-channel risk when a dynamic HTTPS response contains both secret information and attacker-influenced content. Changes in compressed response size may leak information.

Mitigations depend on the application and include avoiding the combination of secrets and attacker-controlled reflected input in compressible responses.

**D. Avoid double compression**

If your CDN already compresses a response, avoid unnecessarily compressing it again in Node.js or NGINX.

**E. Keep metadata correct**

`Content-Length`, when present with `Content-Encoding`, describes the encoded representation size, not the original uncompressed size.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org&sz=32)

MDN+1

## **12. Interview questions and answers**

**Q1. What is the difference between GZIP and Brotli?**

GZIP is a mature general-purpose compression format. Brotli is designed for web content and often achieves a better compression ratio. Both are widely used for HTTP responses.

**Q2. What is&#x20;**`Accept-Encoding`**?**

A request header advertising the content encodings the client supports.

**Q3. What is&#x20;**`Content-Encoding`**?**

A response header identifying the encoding applied to the response body.

**Q4. What is&#x20;**`Vary: Accept-Encoding`**?**

It instructs caches to distinguish representations based on the accepted encoding.

**Q5. Does React perform compression?**

No. Compression is normally handled by the CDN, web server or backend infrastructure.

**Q6. Should we compress images?**

Usually not at the HTTP layer because formats such as JPEG, PNG and WebP already use compression.

**Q7. Does Brotli always outperform GZIP?**

No. Results depend on content, settings, CPU and infrastructure.

**Q8. Why not always use compression level 9?**

Higher compression effort can consume more CPU for relatively small additional savings.

**Q9. What is Zstd?**

Zstandard is a compression format designed to provide a useful balance between compression ratio and speed. HTTP uses the encoding token `zstd`.

**Q10. Does compression improve LCP?**

It can help by reducing the transfer time of critical HTML, CSS and JavaScript. But LCP also depends on server response time, resource prioritization, rendering and image loading.

## **13. Practical implementation checklist**

**HTTP compression lab**

# **0/12**

Configure Express compression middleware

Test GZIP using curl

Test Brotli using curl

Compare original and compressed response sizes

Configure NGINX GZIP

Verify Content-Encoding response header

Verify Vary: Accept-Encoding

Exclude already-compressed media

Check React production JavaScript chunks

Measure Lighthouse performance before and after

Evaluate CPU usage at different compression levels

Verify CDN caching of encoded representations

## **Useful references**

- [MDN – Compression in HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression?utm_source=chatgpt.com)
- [MDN – Accept-Encoding](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Encoding?utm_source=chatgpt.com)
- [MDN – Content-Encoding](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Encoding?utm_source=chatgpt.com)
- [Express – Compression middleware](https://expressjs.com/en/resources/middleware/compression/?utm_source=chatgpt.com)
- [Node.js – Zlib documentation](https://nodejs.org/api/zlib.html?utm_source=chatgpt.com)

**Senior interview takeaway:** HTTP compression is a network optimization, not a React optimization. Understand content negotiation, caching, CPU trade-offs, CDN configuration and how to measure actual transferred bytes.
