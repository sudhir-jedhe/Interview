# Option 2: Private / Internal Source Maps

#### Option 2: Private / Internal Source Maps

If your team needs to debug live production environments using browser DevTools, restrict access to `.map` files at the server/CDN level so only internal company IP addresses or authenticated sessions can download them.

---

## Summary Matrix

| Domain                      | Best Practice Strategy                                                                            |
| --------------------------- | ------------------------------------------------------------------------------------------------- |
| **White-Label Assets**      | Use tenant sub-folders in `public/clients/` + dynamic CSS variables for theme fonts/colors.       |
| **Environment Configs**     | Mode-specific `.env` files (`.env.production.clientA`) validated through Zod config abstractions. |
| **Production Caching**      | Long-term `Cache-Control: immutable` on hashed JS/CSS assets; `no-cache` on `index.html`.         |
| **Debugging / Source Maps** | Use `sourcemap: 'hidden'`, upload maps to Sentry, and purge them from public deployments.         |

Implementing a white-label architecture in **Vite** is significantly simpler, faster, and requires less boilerplate code than Webpack due to Vite's native ES module support, built-in `.env` mode resolution, and fast Rollup-based bundler.

Here is how to implement each equivalent concept—**Configuration Modules**, **Module Resolution**, **Module Federation**, **Build Manifests**, and **HMR**—using Vite.

---

### 1. Configuration Modules & Environment Modes

Vite uses **Modes** to load specific `.env` files automatically. You can use `defineConfig` as a function that receives `{ mode, command }` to dynamically load client-specific configurations.

#### Folder Structure

```text
config/
└── clients/
    ├── clientA.ts
    └── clientB.ts
.env.development.clientA
.env.production.clientA
vite.config.ts

```

#### `.env.production.clientA`

```ini
VITE_CLIENT=clientA
VITE_API_URL=https://api.clienta.com

```

#### `vite.config.ts`

```typescript
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ mode }) => {
  // Load environment variables based on the active mode (e.g. production.clientA)
  const env = loadEnv(mode, process.cwd(), '');
  const client = env.VITE_CLIENT || 'default';

  return {
    plugins: [react()],
    
    // Pass dynamic variables to client code
    define: {
      __APP_CLIENT__: JSON.stringify(client),
    },

    server: {
      port: 3000,
      open: true,
    },
  };
});

```

---

### 2. Module Resolution & Aliases (`resolve.alias`)

To dynamically fall back to a default theme or core component if a client-specific asset/component does not exist, configure path aliases in `vite.config.ts`.

```typescript
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const client = env.VITE_CLIENT || 'default';

  // Check if a client-specific directory exists
  const clientDir = path.resolve(__dirname, `./src/clients/${client}`);
  const hasClientOverride = fs.existsSync(clientDir);

  return {
    plugins: [react()],
    resolve: {
      alias: [
        // 1. Direct path alias for client assets
        {
          find: '@brand-assets',
          replacement: hasClientOverride
            ? path.resolve(__dirname, `./src/clients/${client}/assets`)
            : path.resolve(__dirname, './src/core/assets'),
        },
        // 2. Direct component override alias
        {
          find: '@components',
          replacement: path.resolve(__dirname, './src/components'),
        },
      ],
    },
  };
});

```

#### Usage in Code

```typescript
// Resolves to src/clients/clientA/assets/logo.svg if present, otherwise src/core/assets/logo.svg
import logo from '@brand-assets/logo.svg';

```

---

### 3. Module Federation in Vite

In Vite, you can use `@module-federation/vite` (or `@originjs/vite-plugin-federation`) to expose or consume remote micro-frontends at runtime.

#### Install Plugin

```bash
npm install -D @module-federation/vite

```

#### A. Host Container (`vite.config.ts`)

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'core_shell',
      remotes: {
        client_theme: {
          type: 'module',
          name: 'client_theme',
          entry: 'http://localhost:3001/remoteEntry.js',
        },
      },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
      },
    }),
  ],
  build: {
    target: 'chrome89', // Target modern ES modules for top-level await support
  },
});

```

#### B. Client Remote (`vite.config.ts`)

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'client_theme',
      filename: 'remoteEntry.js',
      exposes: {
        './Header': './src/components/Header',
        './Theme': './src/theme',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
});

```

---

### 4. Manifest Generation (`build.manifest`)

Vite has **native support** for generating a manifest file without requiring third-party plugins. Turning on `build.manifest` outputs a `.vite/manifest.json` file in your output directory, mapping original source paths to their hashed production filenames.

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    // Generates .vite/manifest.json in outDir
    manifest: true,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/js/[name]-[hash].js',
        chunkFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
  },
});

```

#### Sample Output (`dist/.vite/manifest.json`)

```json
{
  "src/main.tsx": {
    "file": "assets/js/main-B7PI925R.js",
    "src": "src/main.tsx",
    "isEntry": true,
    "css": ["assets/css/main-ChJ_j-JJ.css"]
  }
}

```

---

### 5. Hot Module Replacement (HMR) & Fast Refresh

Unlike Webpack, Vite **does not require complex HMR plugin configuration**.

* HMR works out-of-the-box using Vite's native ES Module server and `@vitejs/plugin-react` (which uses React Fast Refresh internally).
* Edits to React components or CSS variables update near-instantly without destroying application state.

---

### Summary Build Scripts (`package.json`)

To run or build your white-label Vite application for different clients, pass the mode parameter in your npm scripts:

```json
"scripts": {
  "dev:clientA": "vite --mode development.clientA",
  "dev:clientB": "vite --mode development.clientB",
  "build:clientA": "vite build --mode production.clientA",
  "build:clientB": "vite build --mode production.clientB"
}

```
