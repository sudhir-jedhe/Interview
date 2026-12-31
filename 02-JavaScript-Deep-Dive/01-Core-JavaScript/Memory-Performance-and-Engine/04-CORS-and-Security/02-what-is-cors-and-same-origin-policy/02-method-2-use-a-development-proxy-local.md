# Method 2: Use a Development Proxy (Local Workaround)

### Method 2: Use a Development Proxy (Local Workaround)

During local frontend development (e.g., React, Vite, Next.js), route requests through your local dev server to bypass CORS.

```javascript
// vite.config.js
export default {
  server: {
    proxy: {
      "/api": "http://localhost:5000", // Redirects /api requests through node dev server
    },
  },
};
```
