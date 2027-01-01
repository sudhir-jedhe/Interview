# Method 2: Webpack 5 Promise-Based External Remotes (Legacy / Native Webpack)

## Method 2: Webpack 5 Promise-Based External Remotes (Legacy / Native Webpack)

If you are using classic Webpack 5 without extra plugins, you can use **Promise-based dynamic remotes** directly in your `webpack.config.js`.

### Step 1: Configure the Shell Webpack Config

Pass a stringified JS `Promise` to the `remotes` field. Webpack executes this inline promise at runtime before requesting the module.

```javascript
// shell/webpack.config.js
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: "shellApp",
      remotes: {
        cartApp: `promise new Promise((resolve, reject) => {
          // 1. Fetch remote entry URL from your central API/manifest
          fetch('https://api.company.com/v1/mfe-manifest')
            .then(res => res.json())
            .then(manifest => {
              const remoteUrl = manifest.cartApp; // e.g. "https://cdn.com/cart/remoteEntry.js"
              
              // 2. Inject script tag into DOM dynamically
              const script = document.createElement('script');
              script.src = remoteUrl;
              script.onload = () => {
                // 3. Resolve the window container object created by remoteEntry.js
                const proxy = {
                  get: (request) => window.cartApp.get(request),
                  init: (arg) => {
                    try {
                      return window.cartApp.init(arg);
                    } catch(e) {
                      console.error('Remote init error:', e);
                    }
                  }
                };
                resolve(proxy);
              };
              script.onerror = reject;
              document.head.appendChild(script);
            })
            .catch(reject);
        })`,
      },
      shared: { react: { singleton: true }, "react-dom": { singleton: true } },
    }),
  ],
};
```

---

## The CI/CD Zero-Downtime Deployment Lifecycle

To deploy a micro-frontend with zero shell rebuilds, set up your release pipeline as follows:

```text
┌────────────────────────────────────────────────────────────────────────┐
│  Step 1: Team Cart builds & uploads JS assets to S3/CDN               │
│  `https://cdn.company.com/cart/v2.1.0/remoteEntry.js`                 │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│  Step 2: CI/CD updates the central Manifest Registry / DB              │
│  API update: PATCH /v1/mfe-manifest -> { "cartApp": "v2.1.0/..." }    │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│  Step 3: Users refresh the Shell page                                  │
│  Shell fetches updated manifest and loads the new v2.1.0 code instantly│
└────────────────────────────────────────────────────────────────────────┘

```

---

## Best Practices for Manifest-Driven Deployments

1. **Manifest Caching:** Serve `manifest.json` with a short HTTP TTL (e.g., `Cache-Control: max-age=60, s-maxage=60`) or invalidate it through your API Gateway when publishing releases.
2. **Feature Flags & Canary Rollouts:** Use your manifest endpoint to return different URLs per user session (e.g., serving `v2.0.0-canary` to 10% of users while 90% receive `v1.9.0`).
3. **Graceful Fallbacks:** If the manifest fetch fails or a remote CDN is down, handle network rejection inside `React.lazy()` / `ErrorBoundary` so the shell continues rendering remaining widgets.
