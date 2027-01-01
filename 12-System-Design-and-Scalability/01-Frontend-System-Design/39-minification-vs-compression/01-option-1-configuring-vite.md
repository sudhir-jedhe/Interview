# Option 1: Configuring Vite

## Option 1: Configuring Vite

Vite uses **Esbuild** by default for lightning-fast JS/TS minification during production builds (or **Terser** if configured), and CSS is minified using Esbuild or LightningCSS.

To enable pre-compression, use the plugin `vite-plugin-compression2`.

### Step 1: Install the Plugin

```bash
npm install vite-plugin-compression2 --save-dev

```

### Step 2: Update `vite.config.js` or `vite.config.ts`

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'; // Or your framework plugin
import { compression } from 'vite-plugin-compression2';

export default defineConfig({
  plugins: [
    react(),

    // 1. Generate Brotli compressed assets (.br)
    compression({
      algorithm: 'brotliCompress',
      exclude: [/\.(br)$/i, /\.(gz)$/i], // Don't re-compress compressed files
      threshold: 1024, // Only compress assets > 1KB
      deleteOriginalAssets: false, // Keep uncompressed assets for fallbacks
    }),

    // 2. Generate Gzip compressed assets (.gz) for older browser fallbacks
    compression({
      algorithm: 'gzip',
      exclude: [/\.(br)$/i, /\.(gz)$/i],
      threshold: 1024,
      deleteOriginalAssets: false,
    }),
  ],
  build: {
    // Vite minifies JS with Esbuild by default ('esbuild' | 'terser' | false)
    minify: 'esbuild', 
    cssMinify: true, // Minifies CSS automatically
    target: 'es2020',
    sourcemap: false, // Set to true if you need source maps
  },
});

```

When you run `npm run build` or `npx vite build`, Vite will generate `dist/assets/app-[hash].js`, `dist/assets/app-[hash].js.br`, and `dist/assets/app-[hash].js.gz`.

---

