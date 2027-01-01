# Problem Statement

To load remote micro-frontends dynamically at runtime with Vite Module Federation, you avoid hardcoded static URLs in `vite.config.ts`. Instead, you configure the host to fetch the remote entry URL on demand from runtime sources such as `window.__ENV__`, an API configuration endpoint, query parameters, or runtime service discovery.

Here are the two production-ready methods using `@originjs/vite-plugin-federation` and native ES Dynamic Imports.

---

