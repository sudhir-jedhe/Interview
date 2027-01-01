# Method 1: Using @originjs/vite-plugin-federation Dynamic Remotes (Promise / Function URL)

### Method 1: Using `@originjs/vite-plugin-federation` Dynamic Remotes (Promise / Function URL)

`@originjs/vite-plugin-federation` allows you to declare remotes as an object with `external` returning a Promise or dynamic URL string, or using the `__federation_method_getRemote` utility.

#### 1. Host Configuration (`host/vite.config.ts`)

Configure the remote with an `external` function that resolves at runtime:

```typescript
// host/vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "host_app",
      remotes: {
        // Define dynamic remote via function/external definition
        remoteApp: {
          external: `Promise.resolve(window.__RUNTIME_CONFIG__?.REMOTE_APP_URL || 'http://localhost:5001/assets/remoteEntry.js')`,
          externalType: "promise",
        },
      },
      shared: ["react", "react-dom"],
    }),
  ],
  build: {
    target: "esnext",
  },
});
```

#### 2. Inject Runtime Configuration Before App Boot (`host/index.html`)

Inject the configuration before the JavaScript bundle runs (e.g., via server-side templating, Kubernetes config map injection, or a meta tag):

```html
<!-- host/index.html -->
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Dynamic Host App</title>

    <!-- Runtime Environment Injection (Can be changed per environment: dev/stage/prod) -->
    <script>
      window.__RUNTIME_CONFIG__ = {
        REMOTE_APP_URL:
          window.location.hostname === "localhost"
            ? "http://localhost:5001/assets/remoteEntry.js"
            : "https://cdn.production.example.com/remotes/billing/remoteEntry.js",
      };
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

#### 3. Consume in Host Component

Now import using the standard dynamic import syntax:

```js
// host/src/App.tsx
import React, { Suspense, lazy } from "react";

// Resolved dynamically using window.__RUNTIME_CONFIG__.REMOTE_APP_URL
const RemoteButton = lazy(() => import("remoteApp/Button"));

export function App() {
  return (
    <div>
      <h1>Host Application</h1>
      <Suspense fallback={<div>Loading Dynamic Remote...</div>}>
        <RemoteButton label="Dynamic Button" />
      </Suspense>
    </div>
  );
}

export default App;
```

---
