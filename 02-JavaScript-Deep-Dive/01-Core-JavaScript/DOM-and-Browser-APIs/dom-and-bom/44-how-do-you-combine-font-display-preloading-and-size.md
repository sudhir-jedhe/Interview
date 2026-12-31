# Step 1: Preload the Critical Font File

How do you combine font-display, preloading, and size-adjust to completely eliminate layout shifts from custom web fonts?

To eliminate Cumulative Layout Shift (CLS) caused by custom web fonts, you must resolve two distinct issues: **FOIT** (Flash of Invisible Text) and **FOUT** (Flash of Unstyled Text). When the fallback font and the custom web font occupy different bounding boxes, line wrapping and document height shift the moment the custom font swaps in.

The solution requires a three-part pipeline:

1. **`<link rel="preload">`** ensures the font file begins downloading before the CSS parser even discovers the `@font-face` declaration.
2. **`font-display: optional` or `swap**` controls the render/swap behavior so text renders immediately without prolonged invisible states.
3. **`@font-face` metric overrides (`size-adjust`, `ascent-override`, `descent-override`)** reshape the local system fallback font so its glyph box exactly matches the web font dimensions, making the swap visually imperceptible to document layout.

---

### Step 1: Preload the Critical Font File

By default, browsers discover fonts lazily—only after downloading the HTML, parsing CSS, and computing that a DOM node actually uses the font family. Preloading bypasses this wait.

Place this tag in the `<head>` before your stylesheets:

```html
<link
  rel="preload"
  href="/fonts/inter-latin-var.woff2"
  as="font"
  type="font/woff2"
  crossorigin="anonymous"
/>

```

> **Rule:** Always include `crossorigin="anonymous"`. Web font requests are fetched using anonymous mode CORS per the CSS specification; omitting this attribute causes the browser to fetch the font twice.

---

### Step 2: Choose the Correct `font-display` Strategy

In your primary `@font-face` definition, decide between zero-shift strategies:

```css
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 100 900;
  font-display: swap; /* or 'optional' */
  src: url('/fonts/inter-latin-var.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153; /* Subset to Latin */
}

```

* **`font-display: optional` (Best for zero-CLS):** Gives the font an extremely brief block period (~100ms) and **no swap period**. If the preloaded font is in cache or arrives almost instantly, it renders. If the connection is slow, the fallback renders permanently for that pageview with **zero shift**. The font is cached in the background for the next navigation.
* **`font-display: swap` (Guarantees custom font appears):** Renders the fallback font immediately, then swaps in the custom font whenever it arrives. To avoid layout shifts during this swap, you must override fallback font metrics (Step 3).

---

### Step 3: Normalize Fallbacks with `@font-face` Metric Overrides

When using `font-display: swap`, fallback fonts like `Arial` or `Times New Roman` will wrap lines differently than your web font. By defining an aliased fallback `@font-face` with `size-adjust`, `ascent-override`, and `descent-override`, the browser stretches or compresses the fallback glyph box to match the web font dimensions.

```css
/* 1. Define the customized fallback font matching 'Inter' metrics */
@font-face {
  font-family: 'Inter-Fallback';
  src: local('Arial');
  size-adjust: 107.4%;
  ascent-override: 90%;
  descent-override: 22.5%;
  line-gap-override: 0%;
}

/* 2. Apply font family with custom fallback first, generic family last */
body {
  font-family: 'Inter', 'Inter-Fallback', sans-serif;
  line-height: 1.5;
}

```

#### How the Overrides Function

* **`size-adjust`:** Scales the glyph shapes and advance widths relative to the font's design units.
* **`ascent-override`:** Dictates the distance from the baseline to the top of the line box.
* **`descent-override`:** Dictates the distance from the baseline to the bottom of the line box.
* **`line-gap-override`:** Overrides normal line spacing recommended by font metrics.

---

### Fallback Metric Recipes for Common Fonts

| Target Web Font      | Fallback System Font | `size-adjust` | `ascent-override` | `descent-override` | `line-gap-override` |
| -------------------- | -------------------- | ------------- | ----------------- | ------------------ | ------------------- |
| **Inter**            | `Arial`              | `107.4%`      | `90%`             | `22.5%`            | `0%`                |
| **Roboto**           | `Arial`              | `100.3%`      | `92.8%`           | `24.4%`            | `0%`                |
| **Open Sans**        | `Arial`              | `103.5%`      | `103.2%`          | `28.3%`            | `0%`                |
| **Playfair Display** | `Times New Roman`    | `105.8%`      | `102.3%`          | `26.5%`            | `0%`                |

---

### Verifying the Fix

1. Open **Chrome DevTools** $\to$ **Rendering tab**.
2. Check **Layout Shift Regions** (shifts highlight in blue rectangles).
3. Open the **Network tab** and throttle to **Fast 3G** or **Slow 3G**.
4. Reload the page: the text should render instantly with the fallback font and transition to the custom font with zero text re-wrapping or container height jumps.
