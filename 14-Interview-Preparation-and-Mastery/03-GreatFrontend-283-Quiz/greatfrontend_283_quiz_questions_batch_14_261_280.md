# GreatFrontEnd 283 Quiz Questions — Batch 14 (Questions 261–280)

This file covers quiz questions **261 to 280** with detailed explanations, comparisons, and code examples.

## 261. How can you share code between JavaScript files?

**Meta:** JavaScript · Medium

### Answer & Detail

There are several ways to share code across JavaScript files, depending on the environment:

1. **ES Modules (`import` / `export`) — Modern Standard:** Works natively in browsers (`<script type="module">`) and modern Node.js. Supports named exports, default exports, and static tree shaking.
2. **CommonJS (`require` / `module.exports`) — Legacy Node.js:** Synchronous runtime module loading used in older Node.js codebases.
3. **UMD / AMD (Legacy):** Older formats designed to work across browsers and Node before ES Modules existed.
4. **Global Scope (Discouraged):** Attaching utilities to `window` via sequential `<script>` tags—risks naming collisions and tight coupling.

### Example

```javascript
// utils.js (ES Module)
export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US').format(date);
}

// app.js
import { formatDate } from './utils.js';
console.log(formatDate(new Date()));
```

## 262. How do you organize your code?

**Meta:** JavaScript · Medium

### Answer & Detail

Good frontend code organization balances **discoverability**, **modularity**, and **separation of concerns**:

* **Feature-based folder structure (recommended for medium/large apps):** Group components, hooks, types, tests, and API helpers by domain/feature (e.g., `features/auth/`, `features/cart/`) rather than dumping everything into giant `components/` or `utils/` folders.
* **Small, single-responsibility modules:** Keep functions and components focused on one clear job.
* **Consistent naming & linting:** Enforce conventions automatically with ESLint, Prettier, and TypeScript.
* **Clear boundary between UI and business logic:** Extract stateful/async logic into custom hooks or service modules so UI components remain easy to read and test.

## 263. What are some of the advantages and disadvantages of using TypeScript and compile-to-JavaScript languages

**Meta:** JavaScript · Medium

### Answer & Detail

**Advantages:**
* **Early bug detection:** Static type checking catches typos, `null`/`undefined` errors, and mismatched API contracts at compile time.
* **Superior Developer Experience (DX):** Rich IDE autocomplete, jump-to-definition, and safer refactoring across large codebases.
* **Self-documenting code:** Interfaces and types clearly communicate expected inputs/outputs.

**Disadvantages:**
* **Build step required:** Browsers cannot run TypeScript directly; needs compilation/transpilation (`tsc`, Vite, esbuild, SWC).
* **Learning curve & boilerplate:** Generics, utility types, and third-party type definitions can slow down initial prototyping.
* **False sense of security:** Types are erased at runtime—external API payloads still require runtime validation (e.g., with Zod).

## 264. What do you think of CommonJS vs ESM?

**Meta:** JavaScript · Medium

### Answer & Detail

**ES Modules (ESM)** are the official JavaScript standard and the clear choice for all modern applications and libraries because they offer:
* Native browser and Node.js support.
* Static analysis enabling **tree shaking** and better bundler optimization.
* Asynchronous loading and top-level `await`.
* Live read-only bindings rather than copied values.

**CommonJS (CJS)** remains relevant mainly for maintaining legacy Node.js codebases and older tooling. For new packages, publishing ESM (or dual ESM/CJS builds) is standard practice.

## 265. What kind of things must you be wary of when designing or developing for multilingual sites?

**Meta:** HTML, Internationalization · Hard

### Answer & Detail

1. **Text expansion & wrapping:** Translated strings (e.g., German, Finnish) can be 30–50% longer than English—avoid fixed-width buttons or overflowing containers.
2. **Right-to-Left (RTL) layouts:** Arabic and Hebrew require `dir="rtl"` and **CSS logical properties** (`margin-inline-start`, `padding-inline-end`) instead of `left`/`right`.
3. **Character encoding & fonts:** Always use `<meta charset="UTF-8">` and ensure fonts cover accented, Cyrillic, Arabic, or CJK glyphs.
4. **Locale formatting:** Dates (`DD/MM/YYYY` vs `MM/DD/YYYY`), numbers (`1,000.50` vs `1.000,50`), currencies, and pluralization rules vary by region—use the `Intl` API.
5. **Avoid concatenating translated fragments:** Word order changes across languages; always use full interpolated translation keys (`"Hello, {{name}}"`).
6. **Cultural context:** Colors, icons, and imagery can carry different meanings across cultures.

## 266. How do you serve a page with content in multiple languages?

**Meta:** HTML, Internationalization · Hard

### Answer & Detail

1. **URL strategy (best for SEO):** Use distinct URLs per locale:
   * Subdirectories: `example.com/en/`, `example.com/hi/`
   * Subdomains: `en.example.com`, `hi.example.com`
   * Country-code TLDs: `example.co.uk`, `example.in`
2. **HTML attributes:** Set `<html lang="en">` (and `dir="rtl"` when needed) so browsers and screen readers use the right pronunciation and layout rules.
3. **SEO `<link rel="alternate" hreflang="...">`:** Tell search engines which URL corresponds to each language variant.
4. **Server negotiation:** Use the HTTP `Accept-Language` header to suggest a default locale, while **always providing a manual language switcher** stored in a cookie/preference.
5. **Load localized bundles dynamically:** Fetch only the active locale JSON file rather than shipping all languages in the initial JS bundle.

## 267. What does a doctype do?

**Meta:** HTML · Hard

### Answer & Detail

`<!DOCTYPE html>` must be the very first line of an HTML document. It instructs the browser to render the page in **standards mode** (following modern HTML/CSS specifications) rather than **quirks mode** (which emulates legacy Netscape/IE bugs for backwards compatibility).

## 268. Why would you use something like the `load` event?

**Meta:** Web APIs, JavaScript · Hard

### Answer & Detail

Unlike `DOMContentLoaded` (which fires as soon as the HTML is parsed), `window`'s **`load`** event waits until **every external resource**—images, stylesheets, fonts, and iframes—has finished downloading.

**Use cases:**
* Measuring the natural/rendered dimensions of images or layouts that depend on loaded webfonts.
* Hiding a full-page loading splash screen only after all visual assets are ready.
* Deferring non-critical third-party widgets (analytics, chat bubbles) until the page has completely loaded.

## 269. Describe Block Formatting Context (BFC) and how it works.

**Meta:** CSS · Hard

### Answer & Detail

A **Block Formatting Context (BFC)** is an independent CSS rendering region where block boxes are laid out vertically and **isolated** from external elements.

**How a BFC is created:**
* The root `<html>` element
* `display: flow-root;` (cleanest modern way)
* `overflow` set to anything other than `visible` (`hidden`, `auto`, `scroll`)
* `float` other than `none`
* `position: absolute` or `fixed`
* Flex items / Grid items (`display: flex` / `grid` children)

**What a BFC solves:**
1. **Contains floated children** so the parent's height doesn't collapse.
2. **Prevents margin collapsing** between parent and child (or adjacent BFCs).
3. **Stops non-floated content from wrapping under a float.**

## 270. Describe `z-index` and how stacking context is formed.

**Meta:** CSS · Hard

### Answer & Detail

`z-index` controls the **vertical stacking order (along the z-axis)** of overlapping positioned elements (or flex/grid items). However, `z-index` is only compared **within the same stacking context**—a child with `z-index: 9999` inside a stacking context of `z-index: 1` will still appear *behind* a sibling element in a stacking context of `z-index: 2`.

**Common ways a new stacking context is formed:**
* Root `<html>` element
* `position: relative` / `absolute` with `z-index` other than `auto`
* `position: fixed` or `sticky`
* `opacity` less than `1`
* `transform`, `filter`, `perspective`, or `clip-path` other than `none`
* `isolation: isolate` (explicitly creates one with zero side effects)

## 271. Explain CSS sprites, and how you would implement them on a page or site.

**Meta:** CSS, Performance · Hard

### Answer & Detail

A **CSS sprite** combines multiple small images/icons into a **single larger image sheet** to reduce the number of HTTP requests. You display an individual icon by setting a fixed element size, applying the sprite as `background-image`, and shifting `background-position` to reveal only that icon.

*Modern note:* With HTTP/2 multiplexing and inline **SVG sprites (`<svg><use href="#icon-id" /></svg>`)**, traditional raster CSS sprites are rarely needed anymore, as inline SVGs stay crisp at any resolution and can be styled with CSS.

### Example

```css
.icon {
  display: inline-block;
  width: 24px;
  height: 24px;
  background-image: url('sprites.png');
  background-repeat: no-repeat;
}
.icon-home { background-position: 0 0; }
.icon-user { background-position: -24px 0; }
```

## 272. Explain how a browser determines what elements match a CSS selector.

**Meta:** Browser, CSS · Hard

### Answer & Detail

Browsers match CSS selectors from **right to left**, starting with the **key selector** (the rightmost part).

For `.nav ul li a`:
1. The browser first finds **every `<a>` element** on the page.
2. For each `<a>`, it checks if its parent is an `<li>`.
3. Then checks if an ancestor is a `<ul>`.
4. Finally checks if an ancestor has the class `.nav`.

Matching right-to-left lets the browser quickly discard non-matching elements without traversing down the entire DOM tree for every rule.

## 273. Have you ever worked with retina graphics?

**Meta:** CSS · Hard

### Answer & Detail

High-DPI (Retina) displays pack **2×, 3×, or more physical pixels** into each CSS pixel, which makes standard 1× raster images look blurry.

**Best practices:**
* **Prefer SVG** for icons, logos, and illustrations—they are vector-based and infinitely sharp at any DPI.
* **Use `srcset` / `<picture>`** with `2x`/`3x` raster assets for photographs.
* **Modern formats:** Serve **WebP** or **AVIF** for smaller file sizes at high resolution.

## 274. How do you serve your pages for feature-constrained browsers?

**Meta:** CSS · Hard

### Answer & Detail

* **Progressive Enhancement:** Build a solid, functional baseline using semantic HTML and widely supported CSS/JS, then layer on modern features for capable browsers.
* **CSS `@supports` feature queries:** Apply newer layout properties only when supported.
* **JS feature detection & polyfills:** Check APIs (`if ('IntersectionObserver' in window)`) and load polyfills conditionally.
* **Graceful degradation & fallbacks:** Provide sensible fallback colors/fonts/layouts (e.g., `display: flex` fallback or `background: #000` before `backdrop-filter`).

### Example

```css
.card {
  background: rgba(255, 255, 255, 0.9);
}

@supports (backdrop-filter: blur(8px)) {
  .card {
    background: rgba(255, 255, 255, 0.6);
    backdrop-filter: blur(8px);
  }
}
```

## 275. How is responsive design different from adaptive design?

**Meta:** CSS · Hard

### Answer & Detail

* **Responsive Design:** Uses **one fluid layout** with flexible grids (`%`, `fr`), relative units, and media queries that **continuously adapts** to *any* viewport width.
* **Adaptive Design:** Uses **multiple fixed layouts** tailored to specific predefined breakpoints (e.g., 320px, 768px, 1280px). The layout snaps/switches between discrete templates as the viewport crosses each breakpoint.

## 276. How would you approach fixing browser-specific styling issues?

**Meta:** CSS · Hard

### Answer & Detail

1. **Start with a CSS Reset / Normalize** to establish a consistent baseline across browsers.
2. **Use Autoprefixer** (via PostCSS) in your build pipeline to automatically add needed vendor prefixes (`-webkit-`, `-moz-`).
3. **Inspect with real browser DevTools** and check **Can I Use** for known spec differences or bugs.
4. **Use `@supports` feature queries** for progressive fallbacks rather than brittle browser-specific CSS hacks.
5. **Test across major engines** (Chromium, WebKit/Safari, Gecko/Firefox).

## 277. Is there any reason you'd want to use `translate()` instead of `absolute` positioning, or vice-versa? And why?

**Meta:** CSS, Performance · Hard

### Answer & Detail

* **Use `transform: translate()` for animations & smooth movement:**
  * Does **not** trigger Layout (reflow) or Repaint—it runs directly on the **GPU compositor thread**, delivering smooth 60fps animations.
  * Supports sub-pixel positioning.
* **Use `position: absolute` for static layout placement:**
  * Removes the element from normal flow and anchors it to a specific edge of its nearest positioned ancestor (`top: 0; right: 0;`).
  * Animating `top`/`left` on `absolute` elements triggers expensive **layout recalculations** every frame.

## 278. What's the difference between "resetting" and "normalizing" CSS?

**Meta:** CSS · Hard

### Answer & Detail

* **CSS Reset:** Aggressively **strips all default browser styles** (margins, paddings, heading sizes, list bullets set to `0`/`none`), giving you a completely blank slate to style from scratch.
* **CSS Normalize (`normalize.css`):** **Preserves useful browser defaults** (like sensible heading hierarchy and list styling) while fixing inconsistencies across different browsers so elements render uniformly.

## 279. Explain how JSONP works (and how it's not really Ajax)

**Meta:** JavaScript, Networking, Security · Hard

### Answer & Detail

**JSONP (JSON with Padding)** is a legacy technique used before **CORS** existed to bypass the **Same-Origin Policy** for cross-domain `GET` requests.

**How it works:**
1. The page dynamically injects a `<script src="https://other-domain.com/data?callback=handleData"></script>` tag (since `<script>` tags are exempt from the Same-Origin Policy).
2. The server responds with JavaScript that wraps the JSON payload in a function call: `handleData({ "name": "Ada" })`.
3. The browser executes that script immediately, invoking your callback.

**Why it's not AJAX:** It doesn't use `XMLHttpRequest` or `fetch()`, only supports `GET` requests, has poor error handling, and poses major **XSS security risks** because it executes arbitrary remote JavaScript. Modern apps use **CORS** instead.

## 280. Explain the same-origin policy with regards to JavaScript

**Meta:** JavaScript, Networking, Security · Hard

### Answer & Detail

The **Same-Origin Policy (SOP)** is a core browser security mechanism that restricts scripts loaded from one **origin** from reading data or interacting with resources from a different origin.

Two URLs share the **same origin** only if all three match exactly:
1. **Protocol** (`http` vs `https`)
2. **Domain / Host** (`example.com` vs `api.example.com`)
3. **Port** (`:80` vs `:3000`)

**How to allow controlled cross-origin requests:** Configure **CORS** (*Cross-Origin Resource Sharing*) headers on the server (e.g., `Access-Control-Allow-Origin`).
