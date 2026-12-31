# How To Structure The Head

Here is the optimal order for a production `<head>`, structured so the browser’s preload scanner discovers and prioritizes critical resources (fonts, stylesheets, and LCP candidates) without stalling the HTML parser:

```html
<head>
  <!-- 1. Technical Meta: Must be first so parser handles encoding & layout immediately -->
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Optimized Page Title</title>

  <!-- 2. Early Connections: Warm up TCP/TLS handshakes for external CDNs -->
  <!-- Always place dns-prefetch as a fallback for older browsers -->
  <link rel="preconnect" href="https://cdn.example.com" crossorigin />
  <link rel="dns-prefetch" href="https://cdn.example.com" />
  
  <link rel="preconnect" href="https://assets.fonts.com" crossorigin />
  <link rel="dns-prefetch" href="https://assets.fonts.com" />

  <!-- 3. Preloads: Late-discovered critical assets (Fonts & LCP Hero Images) -->
  <!-- Web fonts: Browsers won't fetch them until CSS parses; preload bypasses the wait -->
  <link 
    rel="preload" 
    href="https://assets.fonts.com/inter-roman.woff2" 
    as="font" 
    type="font/woff2" 
    crossorigin 
  />

  <!-- LCP Hero Image: Preload with fetchpriority="high" and responsive attributes -->
  <link 
    rel="preload" 
    as="image" 
    href="https://cdn.example.com/hero-1200w.webp" 
    imagesrcset="https://cdn.example.com/hero-600w.webp 600w, https://cdn.example.com/hero-1200w.webp 1200w"
    imagesizes="(max-width: 768px) 100vw, 1200px"
    fetchpriority="high" 
  />

  <!-- 4. Critical & Render-Blocking Stylesheets: Highest download priority -->
  <!-- Inlined critical CSS (if any) goes here to avoid network roundtrips -->
  <link rel="stylesheet" href="/css/main.css" />

  <!-- 5. Application JavaScript: Downloaded in parallel, executed post-parse -->
  <script src="/js/app.js" defer></script>

  <!-- 6. Non-critical Third-party Scripts: Execute out-of-order without blocking -->
  <script src="https://www.googletagmanager.com/gtag/js?id=G-XXXXX" async></script>

  <!-- 7. Speculative Prefetches: Executed during browser idle time for future pages -->
  <link rel="prefetch" href="/js/dashboard-chunk.js" as="script" />
</head>

```

---

### Why this specific ordering matters

* **Meta tags first:** If `<meta charset>` is not within the first 1024 bytes, the browser may restart parsing the document upon discovering an unexpected encoding.
* **Preconnect before Preload:** The connection handshake (`preconnect`) to origins like `cdn.example.com` starts while the browser is still reading `<head>`, reducing socket setup latency before the preloaded font or image begins transferring.
* **Preloads before CSS:** While external stylesheets are render-blocking, the HTML preload scanner looks ahead. Placing `<link rel="preload" as="font">` directly above `<link rel="stylesheet">` ensures the font request joins the network queue immediately, avoiding FOIT/FOUT flashes.
* **`defer` over `async` for app code:** Deferred scripts start downloading in parallel with CSS and HTML parsing, but wait to execute until the DOM tree is constructed.
* **`prefetch` placed last:** Keeps speculation requests at the bottom so the preload scanner processes every current-page asset before queuing background idle tasks.
