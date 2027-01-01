# Client-Side Device & Network Signals

Optimising Web Performance for Low-Powered Devices
Detect low-powered devices from CPU, memory and network signals, then ship them a lighter bundle.

To serve a lighter bundle to low-powered devices—a pattern known as **adaptive loading**—combine browser hardware/network APIs on the client with HTTP Client Hints on the server. Always default to the **lightest core experience** when signals are missing (such as in Safari or Firefox) so unsupported browsers fail gracefully rather than receiving a heavy bundle.

### 1. Client-Side Device & Network Signals

Evaluate three primary signals via the `navigator` object to classify device capability:

| Signal        | Web API                                            | Typical Low-End Threshold                     | Browser Support Caveats                                                                  |
| ------------- | -------------------------------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **CPU Cores** | `navigator.hardwareConcurrency`                    | `<= 4` logical cores                          | Broadly supported across modern browsers (Chromium, Firefox, Safari).                    |
| **RAM**       | `navigator.deviceMemory`                           | `<= 2` (or `<= 4`) GB                         | Chromium-only; returns coarsened power-of-2 values (`0.25`, `0.5`, `1`, `2`, `4`, `8`+). |
| **Network**   | `navigator.connection.effectiveType` & `.saveData` | `slow-2g`, `2g`, `3g`, or `saveData === true` | Chromium-based browsers only; requires `HTTPS` for some properties.                      |

#### Capability Detection Utility

Run a lightweight inline script in `<head>` before loading heavy framework chunks so you can route execution immediately:

```javascript
function isLowEndDevice() {
  const cores = navigator.hardwareConcurrency;
  const memory = navigator.deviceMemory;
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;

  // 1. Explicit user preference for reduced data
  if (conn?.saveData) return true;

  // 2. Slow effective network connection
  if (conn?.effectiveType && ['slow-2g', '2g', '3g'].includes(conn.effectiveType)) {
    return true;
  }

  // 3. Constrained hardware (undefined checks prevent false positives on Safari/Firefox)
  const lowCPU = typeof cores === 'number' && cores <= 4;
  const lowRAM = typeof memory === 'number' && memory <= 2;

  return lowCPU || lowRAM;
}

window.__IS_LOW_END__ = isLowEndDevice();

```

---

### 2. Shipping a Lighter Bundle

Once `window.__IS_LOW_END__` is evaluated, reduce JavaScript parse/compile time and memory footprint using three delivery patterns:

* **Conditional Entry Points (Bootstrap Loader):** Instead of shipping a single monolithic `app.js`, serve a tiny `<2 KB` loader script that dynamically imports either `bundle.lite.js` (minimal interactivity, server-rendered HTML, native `<details>`/`<dialog>` instead of UI libraries) or `bundle.full.js` (rich animations, client-side state hydration, heavy visualizations).
* **Component-Level Code Splitting:** In frameworks like React, Vue, or Svelte, gate non-essential interactive widgets behind the device check so the bundler never fetches those chunks on constrained hardware:

```javascript
// Dynamically load heavy interactive chart only on capable devices
const ChartWidget = window.__IS_LOW_END__
  ? () => import('./StaticSummaryTable.js')
  : () => import('./InteractiveCanvasChart.js');

```

* **Defer or Strip Third-Party Scripts:** Block non-critical analytics, chat widgets, and A/B testing scripts when `isLowEndDevice()` returns `true`. Third-party main-thread blocking disproportionately stalls low-end mobile CPUs.

---

### 3. Server-Side Delivery via HTTP Client Hints

To avoid paying the client-side bootstrap cost on repeat visits—or to serve smaller HTML/asset payloads directly from your edge/CDN—opt into HTTP Client Hints.

1. **Request the hints** from your server or edge worker on the initial response:

```http
Accept-CH: Sec-CH-Device-Memory, Save-Data, ECT, Downlink
Critical-CH: Sec-CH-Device-Memory, Save-Data

```

*(Note: `Critical-CH` instructs Chromium browsers to retry the initial navigation request immediately with those headers attached if they were missing.)*
2. **Branch at the CDN/Edge** using incoming headers (`Sec-CH-Device-Memory: 1`, `Save-Data: on`, or `ECT: 3g`) to rewrite asset URLs or serve a stripped-down HTML shell.
3. **Set the `Vary` header** on adapted responses so CDNs cache the lite and full variants separately:

```http
Vary: Sec-CH-Device-Memory, Save-Data, ECT

```

---

### 4. Verification in Chrome DevTools

Test both code paths without needing physical low-end hardware:

1. Open Chrome DevTools (`Ctrl+Shift+I` / `Cmd+Option+I`) and open the **Performance** panel.
2. Click the **Capture settings** gear icon, set **CPU** to **4x slowdown** (or **6x slowdown**), and check **Hardware concurrency** to override `navigator.hardwareConcurrency` (e.g., set to `2`).
3. Open the **Network** tab, set throttling to **Slow 3G** or **Fast 3G**, and reload with **Disable cache** checked.
4. Confirm in the Network waterfall that `bundle.lite.js` (or your static fallback chunks) loads while heavy full-tier chunks remain unrequested.

Provide a complete Vite configuration and entry-point setup that compiles separate lite and full JavaScript bundles based on device signals.

To compile separate `lite` and `full` JavaScript bundles in Vite without leaking heavy dependencies into the low-end bundle, structure your build around a lightweight HTML bootstrapper and two separate JavaScript entry points.

### 1. Project Structure

Keep the device detection logic inside a tiny entry script referenced by `index.html`, and isolate the `lite` and `full` application trees so Vite splits their dependency graphs cleanly:

```text
├── index.html               # Minimal shell + inline/tiny bootstrapper
├── vite.config.js           # Multi-entry build & preload filtering
└── src/
    ├── bootstrap.js         # < 1 KB device classifier & dynamic loader
    ├── detectDevice.js      # Shared CPU/RAM/Network evaluation utility
    ├── entries/
    │   ├── lite.js          # Lightweight entry (minimal JS, native UI)
    │   └── full.js          # Full entry (rich UI, animations, heavy charts)
    └── shared/
        └── coreApi.js       # Shared business logic (extracted to vendor chunk)

```

---

### 2. Device Detection & Bootstrap Entry Points

#### `src/detectDevice.js`

Isolate the signal checks so both the bootstrapper and runtime components can inspect device capability consistently:

```javascript
export function isLowEndDevice() {
  const cores = navigator.hardwareConcurrency;
  const memory = navigator.deviceMemory;
  const conn =
    navigator.connection ||
    navigator.mozConnection ||
    navigator.webkitConnection;

  if (conn?.saveData) return true;

  if (
    conn?.effectiveType &&
    ['slow-2g', '2g', '3g'].includes(conn.effectiveType)
  ) {
    return true;
  }

  // Default to capable if APIs are unsupported (e.g., Safari/Firefox),
  // or invert to `true` if you prefer a conservative lite-by-default fallback.
  const lowCPU = typeof cores === 'number' && cores <= 4;
  const lowRAM = typeof memory === 'number' && memory <= 2;

  return lowCPU || lowRAM;
}

```

#### `src/bootstrap.js`

This is the only script directly linked in `index.html`. Using explicit static-string dynamic `import()` paths allows Vite to statically analyze and emit separate hashed chunks for `lite.js` and `full.js`:

```javascript
import { isLowEndDevice } from './detectDevice.js';

const lowEnd = isLowEndDevice();
window.__IS_LOW_END__ = lowEnd;
document.documentElement.dataset.tier = lowEnd ? 'lite' : 'full';

if (lowEnd) {
  import('./entries/lite.js');
} else {
  import('./entries/full.js');
}

```

#### `src/entries/lite.js` & `src/entries/full.js`

Each entry mounts its respective tier onto `#app`:

```javascript
// src/entries/lite.js
import { fetchInitialData } from '../shared/coreApi.js';

async function initLite() {
  const data = await fetchInitialData();
  document.getElementById('app').innerHTML = `
    <main class="lite-shell">
      <h1>Dashboard (Lite Mode)</h1>
      <table>${data.rows.map((r) => `<tr><td>${r}</td></tr>`).join('')}</table>
    </main>
  `;
}

initLite();

```

```javascript
// src/entries/full.js
import { fetchInitialData } from '../shared/coreApi.js';
import { mountInteractiveCanvas } from '../heavy/CanvasChart.js';
import { initMotionEffects } from '../heavy/animations.js';

async function initFull() {
  const data = await fetchInitialData();
  const root = document.getElementById('app');
  mountInteractiveCanvas(root, data);
  initMotionEffects(root);
}

initFull();

```

#### `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Adaptive App</title>
  </head>
  <body>
    <div id="app">Loading…</div>
    <script type="module" src="/src/bootstrap.js"></script>
  </body>
</html>

```

---

### 3. Vite Configuration (`vite.config.js`)

By default, Vite injects `<link rel="modulepreload">` tags into `index.html` for dynamically imported chunks. If left unconfigured, low-end browsers would still preload `full.js` in the background. Use `build.modulePreload.resolveDependencies` to strip both tier bundles from the initial HTML preload hints so only the active tier downloads over the network:

```javascript
import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    target: 'baseline-widely-available',
    manifest: true, // Emits .vite/manifest.json for optional CDN/edge routing
    modulePreload: {
      // Prevent index.html from preloading both lite and full chunks upfront
      resolveDependencies(filename, deps, { hostType }) {
        if (hostType === 'html') {
          return deps.filter(
            (dep) => !dep.includes('entry-lite') && !dep.includes('entry-full')
          );
        }
        return deps;
      },
    },
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
      },
      output: {
        // Give the dynamic tier chunks predictable names for debugging and CDN rules
        chunkFileNames(chunkInfo) {
          if (chunkInfo.facadeModuleId?.endsWith('entries/lite.js')) {
            return 'assets/entry-lite-[hash].js';
          }
          if (chunkInfo.facadeModuleId?.endsWith('entries/full.js')) {
            return 'assets/entry-full-[hash].js';
          }
          return 'assets/[name]-[hash].js';
        },
        // Isolate heavy third-party libraries so they never bundle into shared vendor chunks
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('chart.js') || id.includes('framer-motion')) {
              return 'vendor-heavy';
            }
            return 'vendor-core';
          }
        },
      },
    },
  },
});

```

---

### 4. Inspecting the Build Output

Run `npm run build` and verify the bundle isolation in `dist/`:

* **`dist/index.html`** references only `bootstrap-[hash].js` and `vendor-core-[hash].js`—no `entry-full` or `vendor-heavy` preload tags appear in `<head>`.
* **Low-end devices** download `bootstrap.js` + `vendor-core.js` + `entry-lite-[hash].js`.
* **Capable devices** download `bootstrap.js` + `vendor-core.js` + `entry-full-[hash].js` + `vendor-heavy-[hash].js`.
* **`.vite/manifest.json`** maps both `src/entries/lite.js` and `src/entries/full.js` to their exact hashed filenames if you later choose to inject the `<script>` tag directly at the CDN edge via `Sec-CH-Device-Memory` or `Save-Data` headers.

How do I conditionally load lightweight CSS stylesheets and lower-resolution images in Vite for low-end devices?

To serve lightweight CSS and lower-resolution images to low-powered devices in Vite, pair Vite's explicit `?url` asset imports and `vite-imagetools` query directives with your `isLowEndDevice()` check so heavy stylesheets and high-DPI media never download on constrained hardware.

---

### 1. Conditional CSS Stylesheets

By default, importing a `.css` file inside JavaScript causes Vite to extract and inject `<link rel="stylesheet">` tags globally into `index.html`. To prevent low-end browsers from downloading heavy animation, shadow, and backdrop-filter rules, import the enhancement stylesheet with Vite's `?url` suffix and inject it dynamically only on capable devices.

#### File Setup

```text
src/
├── styles/
│   ├── base.css             # Critical layout, typography, minimal colors (~2 KB)
│   └── enhanced.css         # Gradients, complex animations, backdrop-blur, custom fonts
└── bootstrap.js

```

#### `src/bootstrap.js`

Import `base.css` normally so it renders immediately without a flash of unstyled content, then load `enhanced.css` only when `isLowEndDevice()` returns `false`:

```javascript
import './styles/base.css';
import enhancedCssUrl from './styles/enhanced.css?url';
import { isLowEndDevice } from './detectDevice.js';

const lowEnd = isLowEndDevice();
window.__IS_LOW_END__ = lowEnd;
document.documentElement.dataset.tier = lowEnd ? 'lite' : 'full';

if (!lowEnd) {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = enhancedCssUrl;
  document.head.appendChild(link);
}

if (lowEnd) {
  import('./entries/lite.js');
} else {
  import('./entries/full.js');
}

```

*(Alternative for single-file components: if you import `enhanced.css` inside `src/entries/full.js` instead of `bootstrap.js`, Vite automatically bundles it into an async CSS chunk attached only to `entry-full-[hash].js`—just ensure `entry-full` remains excluded from `modulePreload.resolveDependencies` in `vite.config.js`.)*

---

### 2. Lower-Resolution & Data-Saver Images

Use `vite-imagetools` to generate compressed, downscaled image variants at build time, then select the appropriate asset URL in JavaScript before assigning `img.src`—avoiding wasted bandwidth from pre-scanner fetches.

#### Install and Configure `vite-imagetools`

```bash
npm install -D vite-imagetools

```

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import { imagetools } from 'vite-imagetools';

export default defineConfig({
  plugins: [imagetools()],
  // ...existing build & modulePreload configuration
});

```

#### Adaptive Image Helper (`src/shared/adaptiveImage.js`)

Query directives generate a heavily compressed, small-dimension WebP/AVIF asset for low-end/Save-Data devices and a full-resolution asset for capable devices:

```javascript
// Build-time optimized variants generated by vite-imagetools
import heroLiteUrl from '../assets/hero.jpg?w=480&quality=55&format=webp';
import heroFullUrl from '../assets/hero.jpg?w=1440&quality=82&format=avif';

export function getHeroImageAttrs() {
  const lowEnd = Boolean(window.__IS_LOW_END__);

  return {
    src: lowEnd ? heroLiteUrl : heroFullUrl,
    loading: lowEnd ? 'lazy' : 'eager',
    decoding: 'async',
  };
}

```

#### Rendering Without Preload Scanner Leaks

If you place `<img src="/hero-full.jpg">` directly in `index.html`, the browser's HTML preload scanner fetches the high-resolution image before JavaScript runs. Instead, mount the `<img>` element dynamically or leave `src` unset until `getHeroImageAttrs()` runs:

```javascript
import { getHeroImageAttrs } from './shared/adaptiveImage.js';

export function renderHero(container) {
  const img = document.createElement('img');
  const attrs = getHeroImageAttrs();

  img.src = attrs.src;
  img.loading = attrs.loading;
  img.decoding = attrs.decoding;
  img.alt = 'Product overview';
  img.width = 1440;
  img.height = 810; // Prevents Cumulative Layout Shift (CLS) on both tiers

  container.appendChild(img);
}

```

---

### 3. Respecting OS-Level Motion & Data Preferences in CSS

Complement your JavaScript tier check with native CSS media queries inside `base.css` so even devices that pass hardware checks still skip expensive compositing layers when battery-saver or reduced-motion settings are active:

```css
/* src/styles/base.css */
@media (prefers-reduced-motion: reduce), (prefers-reduced-data: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    background-image: none !important;
  }
}

```

---

### 4. Asset Delivery Summary

| Asset Type         | Low-End / `Save-Data` Tier                    | Full Tier                                                        | Typical Bandwidth Reduction               |
| ------------------ | --------------------------------------------- | ---------------------------------------------------------------- | ----------------------------------------- |
| **Stylesheets**    | `base.css` only (system fonts, flat surfaces) | `base.css` + `enhanced.css` (web fonts, blur/shadows, keyframes) | ~70–85% CSS + font savings                |
| **Hero / Media**   | `w=480`, `quality=55`, WebP, `loading="lazy"` | `w=1440`, `quality=82`, AVIF/WebP, `loading="eager"`             | ~80–90% image payload savings             |
| **CLS Prevention** | Explicit `width`/`height` HTML attributes     | Explicit `width`/`height` HTML attributes                        | Identical aspect ratio, zero layout shift |

component using vite-imagetools?" query="Create a reusable React and Vue AdaptiveImage component that automatically selects lite or full vite-imagetools variants and prevents layout shift."/>

How do I conditionally load custom WOFF2 web fonts only on high-memory devices while falling back to system fonts on low-end devices?

To load custom WOFF2 web fonts only on high-memory devices in Vite while falling back immediately to zero-cost system fonts on low-end devices, import the WOFF2 assets with Vite's `?url` suffix and register them dynamically via the browser's `FontFace` API—or attach a dedicated `@font-face` stylesheet only when `isLowEndDevice()` returns `false`.

---

### 1. Define a Metric-Matched System Font Stack in `base.css`

Keep `@font-face` declarations out of `base.css`. Instead, define a CSS custom property (`--font-sans`) that defaults to a modern system font stack, and use `size-adjust`, `ascent-override`, and `descent-override` (via a fallback `@font-face` with `local()` sources) so switching from system fonts to custom WOFF2 fonts causes minimal layout shift:

```css
/* src/styles/base.css */
@font-face {
  font-family: 'Inter Fallback';
  src: local('BlinkMacSystemFont'), local('Segoe UI'), local('Roboto'), local('Helvetica Neue'), local('Arial');
  size-adjust: 107%;
  ascent-override: 90%;
  descent-override: 22%;
  line-gap-override: 0%;
}

:root {
  --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
}

/* Applied automatically once the custom WOFF2 font finishes loading */
html.fonts-enhanced {
  --font-sans: 'Inter', 'Inter Fallback', -apple-system, BlinkMacSystemFont, sans-serif;
}

body {
  font-family: var(--font-sans);
}

```

---

### 2. Import WOFF2 URLs & Load via the `FontFace` API

Importing `.woff2` files with `?url` tells Vite to emit hashed static assets in `dist/assets/` without injecting `<link rel="preload">` tags or `@font-face` CSS rules into `index.html`. On capable devices, load the font asynchronously via `document.fonts.add()` so it never blocks first paint.

```javascript
// src/shared/adaptiveFonts.js
import interRegularUrl from '../assets/fonts/inter-v18-latin-regular.woff2?url';
import interBoldUrl from '../assets/fonts/inter-v18-latin-700.woff2?url';

export async function loadEnhancedFonts() {
  // Skip on low-end hardware, Save-Data, slow connections, or browsers lacking FontFace
  if (window.__IS_LOW_END__ || typeof FontFace === 'undefined') {
    return;
  }

  try {
    const regular = new FontFace('Inter', `url(${interRegularUrl}) format('woff2')`, {
      weight: '400',
      style: 'normal',
      display: 'swap',
    });

    const bold = new FontFace('Inter', `url(${interBoldUrl}) format('woff2')`, {
      weight: '700',
      style: 'normal',
      display: 'swap',
    });

    // Fetch and decode in parallel off the critical rendering path
    const loadedFaces = await Promise.all([regular.load(), bold.load()]);
    loadedFaces.forEach((face) => document.fonts.add(face));

    // Activate the custom font family only after both weights are ready in memory
    document.documentElement.classList.add('fonts-enhanced');
  } catch {
    // Network or decode failure silently retains the system font stack
  }
}

```

---

### 3. Wire Into `src/bootstrap.js`

Call `loadEnhancedFonts()` inside your bootstrap script after setting `window.__IS_LOW_END__`. Because `FontFace.load()` is asynchronous, the page renders immediately with system fonts and upgrades cleanly once the WOFF2 files resolve:

```javascript
// src/bootstrap.js
import './styles/base.css';
import { isLowEndDevice } from './detectDevice.js';
import { loadEnhancedFonts } from './shared/adaptiveFonts.js';

const lowEnd = isLowEndDevice();
window.__IS_LOW_END__ = lowEnd;
document.documentElement.dataset.tier = lowEnd ? 'lite' : 'full';

if (lowEnd) {
  import('./entries/lite.js');
} else {
  loadEnhancedFonts();
  import('./entries/full.js');
}

```

---

### 4. Performance & Memory Impact

| Metric                           | Low-End Tier (`__IS_LOW_END__ === true`)         | Capable Tier (`__IS_LOW_END__ === false`)                 |
| -------------------------------- | ------------------------------------------------ | --------------------------------------------------------- |
| **Font Network Requests**        | `0` requests (`0 KB` downloaded)                 | `2` WOFF2 requests (~35–60 KB total, subsetted)           |
| **Font Decoder Memory**          | Zero OpenType/WOFF2 decompression overhead       | Decoded in background after initial paint                 |
| **First Contentful Paint (FCP)** | Immediate system font render (`0 ms` font delay) | Immediate system font render, swapped after `Promise.all` |
| **Layout Shift (CLS)**           | None (stays on system font)                      | Minimal (buffered by `Inter Fallback` metric overrides)   |

### Key Implementation Safeguards

* **Subset your WOFF2 files:** Even on capable devices, restrict character ranges (e.g., `latin` or `latin-ext`) using `pyftsubset` or `glyphhanger` so each WOFF2 weight stays around ~18–25 KB instead of ~150+ KB.
* **Never put `<link rel="preload" as="font">` in `index.html`:** Preload links bypass JavaScript capability checks and force low-memory devices to download and decode WOFF2 files before `bootstrap.js` executes.
* **Check `navigator.deviceMemory` threshold:** If your app uses variable fonts (which consume more RAM during glyph rasterization than static weights), tighten the memory check inside `detectDevice.js` to `memory <= 4` before loading variable WOFF2 files.

How do I configure a Vite PWA Service Worker to cache only lite assets and skip WOFF2 fonts on low-end devices?

To prevent a Vite PWA Service Worker from downloading and caching heavy `full` bundles, enhanced CSS, or `.woff2` fonts on low-powered devices, switch `vite-plugin-pwa` from its default `generateSW` mode to the **`injectManifest`** strategy. Because `self.__WB_MANIFEST` is injected as a plain JavaScript array inside your custom Service Worker, you can evaluate `self.navigator` signals at Service Worker startup and filter out heavy assets before passing the list to `precacheAndRoute()`.

1. **Install vite-plugin-pwa and Workbox Modules:** 1 min.
Install `vite-plugin-pwa` along with the Workbox runtime packages required by a custom Service Worker:

```bash
npm install -D vite-plugin-pwa workbox-precaching workbox-routing workbox-strategies workbox-core

```

*Verification:* Confirm `vite-plugin-pwa` and `workbox-precaching` appear under `devDependencies` in `package.json`.

1. **Configure injectManifest in vite.config.js:** 2 min.
Set `strategies: 'injectManifest'` and point `srcDir` and `filename` to your custom Service Worker source file. Use `injectManifest.globPatterns` to ensure `.woff2` files and tier chunks are included in the injected manifest so the Service Worker can selectively cache them for capable devices while skipping them on low-end hardware:

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    VitePWA({
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.js',
      registerType: 'autoUpdate',
      injectManifest: {
        // Collect JS, CSS, HTML, and WOFF2 assets into self.__WB_MANIFEST
        globPatterns: ['**/*.{js,css,html,woff2,svg,png,webp}'],
      },
      manifest: {
        name: 'Adaptive App',
        short_name: 'Adaptive',
        start_url: '/',
        display: 'standalone',
      },
    }),
  ],
  build: {
    modulePreload: {
      resolveDependencies(filename, deps, { hostType }) {
        if (hostType === 'html') {
          return deps.filter(
            (dep) => !dep.includes('entry-lite') && !dep.includes('entry-full')
          );
        }
        return deps;
      },
    },
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
      },
      output: {
        chunkFileNames(chunkInfo) {
          if (chunkInfo.facadeModuleId?.endsWith('entries/lite.js')) {
            return 'assets/entry-lite-[hash].js';
          }
          if (chunkInfo.facadeModuleId?.endsWith('entries/full.js')) {
            return 'assets/entry-full-[hash].js';
          }
          return 'assets/[name]-[hash].js';
        },
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('chart.js') || id.includes('framer-motion')) {
              return 'vendor-heavy';
            }
            return 'vendor-core';
          }
        },
      },
    },
  },
});

```

*Verification:* Run `npx vite build --mode production` and check that `dist/sw.js` is emitted alongside `dist/manifest.webmanifest`.

1. **Filter self.__WB_MANIFEST in src/sw.js:** 3 min.
Inside `src/sw.js`, `self.navigator` exposes `hardwareConcurrency`, `deviceMemory`, and `connection` (`saveData` and `effectiveType`) directly inside the `ServiceWorkerGlobalScope`. Filter `self.__WB_MANIFEST` before calling `precacheAndRoute()` so low-end devices never precache `entry-full`, `vendor-heavy`, `enhanced` CSS, or `.woff2` font files:

```javascript
// src/sw.js
import { clientsClaim } from 'workbox-core';
import { cleanupOutdatedCaches, precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { CacheFirst, NetworkOnly } from 'workbox-strategies';

self.skipWaiting();
clientsClaim();
cleanupOutdatedCaches();

function isLowEndWorker() {
  const nav = self.navigator;
  const cores = nav?.hardwareConcurrency;
  const memory = nav?.deviceMemory;
  const conn = nav?.connection;

  if (conn?.saveData) return true;
  if (conn?.effectiveType && ['slow-2g', '2g', '3g'].includes(conn.effectiveType)) {
    return true;
  }

  const lowCPU = typeof cores === 'number' && cores <= 4;
  const lowRAM = typeof memory === 'number' && memory <= 2;

  return lowCPU || lowRAM;
}

const lowEnd = isLowEndWorker();
const fullManifest = self.__WB_MANIFEST || [];

// Strip heavy tier chunks, enhanced stylesheets, and WOFF2 fonts on low-end devices
const filteredManifest = fullManifest.filter((entry) => {
  const url = typeof entry === 'string' ? entry : entry.url;

  if (lowEnd) {
    const isHeavyChunk =
      url.includes('entry-full') ||
      url.includes('vendor-heavy') ||
      url.includes('enhanced');
    const isWebFont = url.endsWith('.woff2');

    return !isHeavyChunk && !isWebFont;
  }

  // On capable devices, skip the redundant lite entry chunk
  return !url.includes('entry-lite');
});

precacheAndRoute(filteredManifest);

// Runtime caching: never cache WOFF2 fonts on low-end devices; cache them on capable devices
registerRoute(
  ({ request, url }) => request.destination === 'font' || url.pathname.endsWith('.woff2'),
  lowEnd
    ? new NetworkOnly()
    : new CacheFirst({
        cacheName: 'adaptive-fonts-v1',
      })
);

```

*Verification:* Build the project (`npm run build`) and inspect `dist/sw.js` to verify `self.__WB_MANIFEST` was replaced with the array of hashed asset objects.

1. **Verify Precached Entries in Chrome DevTools:** 2 min.
Test the compiled production build (`npm run preview`) in Chrome DevTools to confirm storage isolation:

1. Open **DevTools → Performance → Capture settings**, set **Hardware concurrency** to `2` (or enable **Slow 3G** in the **Network** tab).
1. Open **DevTools → Application → Service Workers**, click **Unregister** on any existing worker, and check **Update on reload**.
1. Reload the page, then expand **Application → Cache Storage → workbox-precache-v2-...**.

*Verification:* Confirm that `entry-lite-[hash].js`, `vendor-core-[hash].js`, and `index.html` appear in Cache Storage, while `entry-full`, `vendor-heavy`, `enhanced.css`, and all `.woff2` files are completely absent.

Show how to send the main thread's device tier flag to the Service Worker via postMessage so Safari and Firefox follow the exact same caching rules.

To synchronize the main thread's device tier flag (`window.__IS_LOW_END__`) with the Service Worker across Safari and Firefox, persist the resolved tier in IndexedDB inside `src/sw.js` upon receiving a `postMessage` from the main thread, and pass `tier` as a query parameter when registering the Service Worker so initial precaching uses the exact same classification immediately on first install.

Because `precacheAndRoute()` runs synchronously during Service Worker script evaluation before any `postMessage` arrives, combining registration query parameters with an IndexedDB-backed `postMessage` listener solves both the initial install race condition and subsequent runtime requests.

---

### 1. Send the Tier at Registration & via `postMessage` (`src/bootstrap.js`)

In `src/bootstrap.js`, append `?tier=lite` or `?tier=full` to the Service Worker registration URL so `self.location.search` exposes the main thread's decision immediately inside `src/sw.js` during `install`. Then post a `SET_DEVICE_TIER` message once the Service Worker is ready or active so any changes (such as the user toggling Data Saver mid-session) update the worker's cached state:

```javascript
// src/bootstrap.js
import './styles/base.css';
import { isLowEndDevice } from './detectDevice.js';

const lowEnd = isLowEndDevice();
const tier = lowEnd ? 'lite' : 'full';

window.__IS_LOW_END__ = lowEnd;
document.documentElement.dataset.tier = tier;

async function registerAdaptiveSW(deviceTier) {
  if (!('serviceWorker' in navigator)) return;

  // Pass the tier in the SW URL so install/precache knows the exact tier immediately
  const swUrl = `/sw.js?tier=${encodeURIComponent(deviceTier)}`;
  const registration = await navigator.serviceWorker.register(swUrl, {
    type: 'module',
  });

  const payload = { type: 'SET_DEVICE_TIER', tier: deviceTier };

  // Send to installing, waiting, or active worker instances
  const targetWorker =
    registration.installing ||
    registration.waiting ||
    registration.active ||
    navigator.serviceWorker.controller;

  targetWorker?.postMessage(payload);

  // Re-sync whenever a new worker takes control
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    navigator.serviceWorker.controller?.postMessage(payload);
  });
}

registerAdaptiveSW(tier);

if (lowEnd) {
  import('./entries/lite.js');
} else {
  import('./entries/full.js');
}

```

---

### 2. Receive, Persist & Enforce the Tier in `src/sw.js`

Inside `src/sw.js`, read `?tier=` from `self.location.search` for immediate synchronous precache filtering, fall back to `self.navigator` signals if the worker was registered without query parameters, and persist updates received via `self.addEventListener('message')` into IndexedDB so the preference survives Service Worker idle terminations in Safari and Firefox:

```javascript
// src/sw.js
import { clientsClaim } from 'workbox-core';
import { cleanupOutdatedCaches, precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { CacheFirst, NetworkOnly } from 'workbox-strategies';

self.skipWaiting();
clientsClaim();
cleanupOutdatedCaches();

// Minimal IndexedDB helper so the tier survives SW idle restarts in Safari/Firefox
const DB_NAME = 'adaptive-tier-store';
const STORE_NAME = 'settings';

function saveTierToIDB(tier) {
  return new Promise((resolve) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE_NAME);
    req.onsuccess = () => {
      const tx = req.result.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(tier, 'deviceTier');
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    };
    req.onerror = () => resolve();
  });
}

function readTierFromIDB() {
  return new Promise((resolve) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE_NAME);
    req.onsuccess = () => {
      const tx = req.result.transaction(STORE_NAME, 'readonly');
      const getReq = tx.objectStore(STORE_NAME).get('deviceTier');
      getReq.onsuccess = () => resolve(getReq.result || null);
      getReq.onerror = () => resolve(null);
    };
    req.onerror = () => resolve(null);
  });
}

function fallbackWorkerCheck() {
  const nav = self.navigator;
  const cores = nav?.hardwareConcurrency;
  const memory = nav?.deviceMemory;
  const conn = nav?.connection;

  if (conn?.saveData) return true;
  if (conn?.effectiveType && ['slow-2g', '2g', '3g'].includes(conn.effectiveType)) {
    return true;
  }
  const lowCPU = typeof cores === 'number' && cores <= 4;
  const lowRAM = typeof memory === 'number' && memory <= 2;

  return lowCPU || lowRAM;
}

// 1. Resolve synchronous initial tier from registration URL (?tier=lite|full)
const urlTier = new URL(self.location.href).searchParams.get('tier');
let currentTier =
  urlTier === 'lite' || urlTier === 'full'
    ? urlTier
    : fallbackWorkerCheck()
      ? 'lite'
      : 'full';

// Persist initial tier to IndexedDB
saveTierToIDB(currentTier);

// 2. Listen for postMessage updates from the main thread
self.addEventListener('message', (event) => {
  if (event.data?.type === 'SET_DEVICE_TIER') {
    const nextTier = event.data.tier === 'lite' ? 'lite' : 'full';
    currentTier = nextTier;
    event.waitUntil(saveTierToIDB(nextTier));
  }
});

// 3. Filter Workbox precache manifest using the synchronized tier
const fullManifest = self.__WB_MANIFEST || [];
const filteredManifest = fullManifest.filter((entry) => {
  const url = typeof entry === 'string' ? entry : entry.url;

  if (currentTier === 'lite') {
    const isHeavy =
      url.includes('entry-full') ||
      url.includes('vendor-heavy') ||
      url.includes('enhanced');
    return !isHeavy && !url.endsWith('.woff2');
  }

  return !url.includes('entry-lite');
});

precacheAndRoute(filteredManifest);

// 4. Runtime font & heavy asset routing checks both memory and IndexedDB state
const fontCacheStrategy = new CacheFirst({ cacheName: 'adaptive-fonts-v1' });
const networkOnlyStrategy = new NetworkOnly();

registerRoute(
  ({ request, url }) =>
    request.destination === 'font' || url.pathname.endsWith('.woff2'),
  async (context) => {
    const persistedTier = (await readTierFromIDB()) || currentTier;
    if (persistedTier === 'lite') {
      return networkOnlyStrategy.handle(context);
    }
    return fontCacheStrategy.handle(context);
  }
);

```

---

### 3. Disable Automatic Registration in `vite-plugin-pwa`

Because `src/bootstrap.js` now registers `/sw.js?tier=...` manually with the dynamic query parameter, set `injectRegister: null` in `vite.config.js` so `vite-plugin-pwa` does not inject a competing `registerSW.js` script without the `?tier=` parameter:

```javascript
// vite.config.js (excerpt)
VitePWA({
  strategies: 'injectManifest',
  srcDir: 'src',
  filename: 'sw.js',
  injectRegister: null, // Handled manually in src/bootstrap.js with ?tier=
  registerType: 'autoUpdate',
  injectManifest: {
    globPatterns: ['**/*.{js,css,html,woff2,svg,png,webp}'],
  },
})

```

---

### 4. How Safari & Firefox Stay Synchronized

| Lifecycle Stage               | Mechanism                                               | Behavior Across Chromium, Safari & Firefox                                                                       |
| ----------------------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **First Install (`install`)** | `navigator.serviceWorker.register('/sw.js?tier=...')`   | `self.location.search` delivers the main thread's tier synchronously before `precacheAndRoute()` runs.           |
| **Mid-Session Update**        | `worker.postMessage({ type: 'SET_DEVICE_TIER', tier })` | Updates `currentTier` in memory and writes to IndexedDB via `event.waitUntil()`.                                 |
| **SW Wake-Up (`fetch`)**      | `readTierFromIDB()` inside custom Workbox handler       | Restores the saved `'lite'` or `'full'` tier even after Safari/Firefox terminates an idle Service Worker thread. |
