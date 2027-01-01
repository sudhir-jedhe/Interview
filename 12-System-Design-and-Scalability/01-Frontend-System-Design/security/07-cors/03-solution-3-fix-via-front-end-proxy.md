# Solution 3: Fix via Front-End Proxy / BFF Architecture

### Solution 3: Fix via Front-End Proxy / BFF Architecture

If you do not have control over the third-party backend API to add CORS headers, route client requests through a **Same-Origin Reverse Proxy** or **Backend-For-Frontend (BFF)** layer in your front-end repository.

Because server-to-server HTTP requests are **not** restricted by browser CORS policies, the proxy fetches the data on the server and returns it to your front-end app under the same origin.

#### Next.js Rewrites (`next.config.js`)

```javascript
// next.config.js in your Front-End Repository
module.exports = {
  async rewrites() {
    return [
      {
        // Client makes request to same-origin path: /api/proxy/users
        source: '/api/proxy/:path*',
        // Next.js server proxies request to external origin seamlessly
        destination: 'https://api.partnerdomain.com/:path*',
      },
    ];
  },
};

```

---

## Critical Security Anti-Patterns in CORS

| Anti-Pattern                                                                          | Security Risk                                                                                                                                       | Correct Practice                                                                                                                      |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **`Access-Control-Allow-Origin: *` with `Credentials: true**`                         | Browsers strictly forbid this combination. It causes request failure.                                                                               | Explicitly reflect the validated incoming origin instead of `*`.                                                                      |
| **Reflecting ANY Origin blindly** (`Access-Control-Allow-Origin: req.headers.origin`) | Nullifies CORS security. Allows any malicious site to read user data.                                                                               | Validate the incoming `Origin` against a strict allowlist array.                                                                      |
| **Using `no-cors` mode in `fetch()**`                                                 | `fetch(url, { mode: 'no-cors' })` strips custom headers, turns response status to `0` (opaque), and **prevents JS from reading the response body**. | `no-cors` is meant for fire-and-forget asset loading (e.g., images), not API data retrieval. Configure proper server headers instead. |
