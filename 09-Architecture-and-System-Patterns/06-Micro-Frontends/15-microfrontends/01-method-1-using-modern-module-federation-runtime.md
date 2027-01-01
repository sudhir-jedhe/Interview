# Method 1: Using Modern Module Federation Runtime Engine (Recommended)

## Method 1: Using Modern Module Federation Runtime Engine (Recommended)

Modern Module Federation (v2.0+) moves container initialization from build-time configuration into a **runtime JavaScript SDK** (`@module-federation/enhanced`).

### Step 1: Remote App Generates its `mf-manifest.json`

Enable manifest generation in your remote applications.

```javascript
// remote-mfe/webpack.config.js
const {
  ModuleFederationPlugin,
} = require("@module-federation/enhanced/webpack");

module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: "cartApp",
      filename: "remoteEntry.js",
      exposes: {
        "./CartWidget": "./src/CartWidget",
      },
      manifest: true, // Emits `mf-manifest.json` on build
      shared: { react: { singleton: true }, "react-dom": { singleton: true } },
    }),
  ],
};
```

When built, the remote automatically emits an `mf-manifest.json` file alongside its bundle containing version metadata and entry paths.

---

### Step 2: Shell App Fetches the Manifest Dynamically

In your shell app, configure `remotes` using the manifest entry points.

```javascript
// shell/webpack.config.js
const {
  ModuleFederationPlugin,
} = require("@module-federation/enhanced/webpack");

module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: "shellApp",
      // Point remote names directly to their manifest URLs
      remotes: {
        cartApp: "cartApp@http://cdn.company.com/cart/latest/mf-manifest.json",
      },
      shared: { react: { singleton: true }, "react-dom": { singleton: true } },
    }),
  ],
};
```

---

### Step 3: Runtime Registration via SDK (Zero-Rebuild Deployment)

To update endpoints dynamically without _any_ shell build step, initialize remotes in JavaScript at runtime using `init()`:

```typescript
// shell/src/initFederation.ts
import { init, loadRemote } from "@module-federation/enhanced/runtime";

export async function setupMicroFrontends() {
  // 1. Fetch live manifest configuration from a config endpoint or CDN
  const res = await fetch("https://api.company.com/v1/mfe-manifest");
  const manifest = await res.json();

  /* Example JSON returned by API:
    {
      "cartApp": "https://cdn.company.com/cart/v2.1.0/mf-manifest.json",
      "productApp": "https://cdn.company.com/product/v1.4.2/mf-manifest.json"
    }
  */

  // 2. Dynamically initialize the Module Federation runtime container
  init({
    name: "shellApp",
    remotes: Object.entries(manifest).map(([name, entry]) => ({
      name,
      entry: entry as string,
    })),
  });
}
```

#### Consume in React components

```js
// shell/src/App.tsx
import React, { useEffect, useState, Suspense } from "react";
import { loadRemote } from "@module-federation/enhanced/runtime";
import { setupMicroFrontends } from "./initFederation";

// Dynamic lazy loader helper
const RemoteCart = React.lazy(async () => {
  return loadRemote("cartApp/CartWidget");
});

export default function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setupMicroFrontends().then(() => setIsReady(true));
  }, []);

  if (!isReady) return <div>Initializing micro-frontends...</div>;

  return (
    <div>
      <h1>Shell Header</h1>
      <Suspense fallback={<div>Loading Remote Cart...</div>}>
        <RemoteCart />
      </Suspense>
    </div>
  );
}
```

---
