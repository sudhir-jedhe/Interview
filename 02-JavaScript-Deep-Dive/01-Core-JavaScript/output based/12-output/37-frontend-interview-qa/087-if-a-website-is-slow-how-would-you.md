# If a website is slow, how would you make it faster?

### 8. If a website is slow, how would you make it faster?

Follow an evidence-based pipeline: **Measure $\rightarrow$ Locate Bottlenecks $\rightarrow$ Remediate $\rightarrow$ Monitor**.

* **Audit & Profile:** Use Chrome DevTools Performance Profiler, Lighthouse, and Web Vitals metrics (LCP, INP, CLS).
* **Fix Network & Delivery (LCP & TTFB):**
* Deploy assets behind a CDN with HTTP/2 or HTTP/3 multiplexing.
* Enable Brotli/Gzip compression on all text payloads.
* Set long-term immutable caching (`max-age=31536000, immutable`) for hashed bundles.
* Convert visual assets to AVIF/WebP and configure responsive `srcset`.

* **Optimize Critical Rendering Path:**
* Inline above-the-fold critical CSS; load non-critical CSS asynchronously.
* Load scripts using `defer` or `<script type="module">`.

* **Fix JavaScript Execution & Main-Thread Blocking (INP):**
* Route-based and component-based dynamic code-splitting (`import()`).
* Remove unused dependencies via tree-shaking.
* Offload heavy processing to Web Workers.
* Debounce input handlers and replace layout-thrashing DOM mutations with CSS transitions using `transform` and `opacity`.

---

