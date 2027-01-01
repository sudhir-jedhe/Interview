# Option 1: Configuring Custom PostCSS Plugins

### Option 1: Configuring Custom PostCSS Plugins

Vite automatically discovers standalone configuration files (`postcss.config.js` or `postcss.config.cjs`). Alternatively, you can define plugins inline inside `vite.config.js`.

#### Approach A: Dedicated `postcss.config.js` (Recommended)

This is the standard approach when working with frameworks or tools like Tailwind CSS and Autoprefixer.

```bash
npm install -D autoprefixer postcss-preset-env

```

```javascript
// postcss.config.js
export default {
  plugins: {
    // 1. Adds vendor prefixes based on browserslist
    autoprefixer: {},

    // 2. Polyfills future CSS syntax (nesting, custom media, etc.)
    'postcss-preset-env': {
      stage: 3,
      features: {
        'nesting-rules': true
      }
    }
  }
};

```

#### Approach B: Inline Configuration via `vite.config.js`

Useful if you want to keep all build configurations unified in one place or pass dynamic Vite environment variables to plugins:

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import autoprefixer from 'autoprefixer';
import postcssCustomMedia from 'postcss-custom-media';

export default defineConfig({
  css: {
    postcss: {
      plugins: [
        autoprefixer(),
        postcssCustomMedia()
      ]
    }
  }
});

```

---

