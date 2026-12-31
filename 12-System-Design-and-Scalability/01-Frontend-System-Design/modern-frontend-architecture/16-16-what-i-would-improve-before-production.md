# **16. What I would improve before production**

The implementation above is an architectural reference, not a complete deployable banking repository. Before production, I would add these items:

- A complete OIDC login, callback, refresh and logout flow.
- Shared authentication and authorization contracts.
- A working login route.
- Shared package configuration and TypeScript project references.
- Remote standalone development entry points.
- Runtime remote loading with timeout and retry.
- Versioned remote manifests and rollback.
- Centralized API error handling and CSRF protection.
- Server-side authorization and payment idempotency.
- Automated integration, contract and security tests.
- Accessibility, observability and performance budgets.

For the Webpack bootstrap, use an asynchronous entry:

```typescript
// src/index.tsx
import("./bootstrap");
```

```typescript
// src/bootstrap.tsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

This helps Webpack initialize the federation sharing runtime before application code consumes shared modules.

