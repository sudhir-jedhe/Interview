# Option 2: Using Lightning CSS in Vite

### Option 2: Using Lightning CSS in Vite

**Lightning CSS** (formerly Parcel CSS) is written in Rust. It replaces PostCSS, Autoprefixer, and CSS minifiers (like `esbuild` or `cssnano`) with a single tool that runs **over 100x faster**.

Vite has native built-in support for Lightning CSS.

#### 1. Install Lightning CSS

```bash
npm install -D lightningcss

```

#### 2. Enable in `vite.config.js`

To use Lightning CSS for both **development transformations** and **production minification**, configure `css.transformer` and `build.cssMinify`:

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import { browserslistToTargets } from 'lightningcss';
import browserslist from 'browserslist';

export default defineConfig({
  css: {
    // Enable Lightning CSS for dev transformations and CSS modules
    transformer: 'lightningcss',
    lightningcss: {
      // Convert browserslist queries to Lightning CSS targets for automatic prefixing
      targets: browserslistToTargets(browserslist('>= 0.25%, not dead')),
      
      // Optional: Enable draft CSS syntax features
      drafts: {
        customMedia: true
      }
    }
  },
  build: {
    // Use Lightning CSS instead of esbuild for production CSS minification
    cssMinify: 'lightningcss'
  }
});

```

---

### Comparison: PostCSS vs. Lightning CSS

| Feature                         | PostCSS                                           | Lightning CSS                                                |
| ------------------------------- | ------------------------------------------------- | ------------------------------------------------------------ |
| **Language**                    | JavaScript (Node.js)                              | Rust (Native)                                                |
| **Speed**                       | Standard                                          | **100x+ faster**                                             |
| **Vendor Prefixing**            | Requires `autoprefixer`                           | Built-in (via `targets`)                                     |
| **Syntax Lowering / Polyfills** | Requires `postcss-preset-env`                     | Built-in (auto-downgrades modern CSS for target browsers)    |
| **CSS Modules**                 | Supported                                         | Built-in native support                                      |
| **Ecosystem & Plugins**         | Massive (thousands of niche plugins, Tailwind v3) | Self-contained (Tailwind CSS v4 uses Lightning CSS directly) |

---

### When to Choose Which?

* **Use PostCSS if:** You rely on JS-based PostCSS plugins that do not have native CSS standard equivalents, or you are maintaining older Tailwind CSS setups.
* **Use Lightning CSS if:** You want fastest possible build/HMR times, automatic vendor prefixing without extra plugins, native CSS syntax lowering, and smaller production CSS output sizes.
