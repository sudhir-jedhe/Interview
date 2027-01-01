**Title:** `HttpOnly` Cookies Stop Token Theft—Not Session Hijacking

🚨 **`HttpOnly` cookies are a strong security baseline. But they aren’t a complete authentication strategy.**

Every frontend engineer eventually faces the same architecture question: _Where should we store auth tokens?_

Storing a JWT in `localStorage` is easy, until an XSS vulnerability lets malicious JavaScript run `localStorage.getItem('token')` and exfiltrate the user's credentials to an external server.

So the standard advice is to move tokens into `HttpOnly` cookies:

```http
Set-Cookie: session=abc123; HttpOnly; Secure; SameSite=Strict; Path=/

```

This blocks `document.cookie` from reading the token. **Problem solved, right?**

Not quite. There is a critical distinction many teams overlook:

> **Preventing an attacker from _stealing_ a token is not the same as preventing them from _using_ an authenticated session.**

Consider how two distinct attack vectors still behave when `HttpOnly` is enabled:

### 1. Cross-Site Scripting (XSS) — "Riding" the Session

If malicious JS executes inside your app's origin, it doesn't _need_ to read the cookie. It can simply trigger `fetch('/api/transfer-funds', { method: 'POST', credentials: 'include' })`. The browser automatically attaches the `HttpOnly` cookie, and your backend sees a valid session.

### 2. Cross-Site Request Forgery (CSRF) — Cross-Origin Abuse

If a user visits a malicious external site that submits a hidden request to your API, the browser may still attach cookies depending on your `SameSite` policy and domain setup—allowing forged actions on the user's behalf.

---

### Defense-in-Depth: How the Layers Actually Work Together

No single flag secures browser authentication. Each mechanism solves one specific piece of the threat model:

- **`HttpOnly` + `Secure`:** Prevents raw token exfiltration via JS and enforces HTTPS transit.
- **Strict Content Security Policy (CSP):** Restricts inline scripts and untrusted origins to stop XSS before it executes.
- **`SameSite=Strict` (or `Lax`) + Anti-CSRF Tokens / `Origin` checks:** Ensures state-changing requests genuinely originate from your frontend.
- **Short-Lived Tokens + Refresh Rotation:** Limits the blast radius if an active session is abused, allowing immediate backend revocation.

💡 **The Takeaway:**

Auth security isn't a binary debate between `localStorage` and cookies. It’s about mapping each defense layer to the exact threat it mitigates—because `HttpOnly` locks the vault door, while CSP and CSRF protections guard the front gate.

When architecting auth for modern SPAs and microservices, how do you balance `HttpOnly` cookie security with cross-domain API needs? 👇

# WebSecurity #ApplicationSecurity #FrontendEngineering #JavaScript #ReactJS #SoftwareEngineering

A complete, production-ready pattern combining **`HttpOnly` session/JWT cookies**, **Double-Submit CSRF tokens**, and **strict `Origin` header validation** across a Node.js/Express backend and a React frontend.

### How the Three Layers Work Together

1. **`HttpOnly` Cookie (`auth_token`):** Holds the sensitive credential. JavaScript cannot read it (`document.cookie` won't see it), mitigating XSS token theft.
2. **Readable CSRF Cookie (`csrf_token`) + Custom Header (`X-CSRF-Token`):** On login, the server also sets a non-HttpOnly random token. React reads it and echoes it back in a custom HTTP header on state-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`). A malicious cross-origin site cannot read cookies from your domain to copy that value into a header.
3. **`Origin` / `Referer` Validation Middleware:** Rejects any state-changing request whose `Origin` header doesn't match your trusted frontend URL, blocking cross-site requests before they even hit route handlers.

---

### 1. Backend: Node.js & Express (`server.js`)

Install dependencies:

```bash
npm install express cookie-parser cors jsonwebtoken

```

```javascript
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import crypto from "crypto";
import jwt from "jsonwebtoken";

const app = express();
const PORT = 4000;
const JWT_SECRET = process.env.JWT_SECRET || "replace-with-strong-secret";
const ALLOWED_ORIGIN = "http://localhost:5173"; // Your React app URL

app.use(express.json());
app.use(cookieParser());

// 1. Strict CORS configuration allowing credentials (cookies)
app.use(
  cors({
    origin: ALLOWED_ORIGIN,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "X-CSRF-Token"],
  }),
);

// 2. Origin Validation & Double-Submit CSRF Middleware
function verifyCsrfAndOrigin(req, res, next) {
  // Safe read-only methods don't mutate state
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) {
    return next();
  }

  // Layer A: Strict Origin Check
  const origin = req.get("Origin");
  if (!origin || origin !== ALLOWED_ORIGIN) {
    return res.status(403).json({ error: "Invalid or missing Origin header" });
  }

  // Layer B: Double-Submit CSRF Token Check
  const csrfCookie = req.cookies.csrf_token;
  const csrfHeader = req.get("X-CSRF-Token");

  if (!csrfCookie || !csrfHeader || csrfCookie !== csrfHeader) {
    return res.status(403).json({ error: "Invalid or missing CSRF token" });
  }

  next();
}

// 3. Auth Verification Middleware
function requireAuth(req, res, next) {
  const token = req.cookies.auth_token;
  if (!token) {
    return res.status(401).json({ error: "Unauthenticated" });
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired session" });
  }
}

// --- ROUTES ---

// Login: Issues both the HttpOnly Auth Cookie and the Readable CSRF Cookie
app.post("/api/login", (req, res) => {
  const { email } = req.body; // Assume credentials verified

  const authToken = jwt.sign({ email, role: "user" }, JWT_SECRET, {
    expiresIn: "1h",
  });
  const csrfToken = crypto.randomBytes(32).toString("hex");

  const isProd = process.env.NODE_ENV === "production";

  // Sensitive JWT: HttpOnly prevents JS access
  res.cookie("auth_token", authToken, {
    httpOnly: true,
    secure: isProd, // True in production (HTTPS)
    sameSite: "lax", // Protects top-level navigation while allowing SPA API calls
    maxAge: 60 * 60 * 1000, // 1 hour
    path: "/",
  });

  // Anti-CSRF Token: Readable by JS so React can send it in X-CSRF-Token header
  res.cookie("csrf_token", csrfToken, {
    httpOnly: false,
    secure: isProd,
    sameSite: "lax",
    maxAge: 60 * 60 * 1000,
    path: "/",
  });

  res.json({ message: "Logged in successfully", user: { email } });
});

// Protected State-Changing Endpoint
app.post("/api/transfer", verifyCsrfAndOrigin, requireAuth, (req, res) => {
  const { amount, toAccount } = req.body;
  res.json({
    status: "success",
    message: `Transferred $${amount} to ${toAccount} by ${req.user.email}`,
  });
});

// Logout: Clear both cookies
app.post("/api/logout", verifyCsrfAndOrigin, (req, res) => {
  res.clearCookie("auth_token", { path: "/" });
  res.clearCookie("csrf_token", { path: "/" });
  res.json({ message: "Logged out" });
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
```

---

### 2. Frontend: React API Client (`apiClient.js`)

Create a lightweight `fetch` wrapper that automatically attaches cookies (`credentials: 'include'`) and injects the `X-CSRF-Token` header on mutating requests.

```javascript
const API_BASE_URL = "http://localhost:4000";

// Helper to read a specific non-HttpOnly cookie by name
function getCookie(name) {
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match ? decodeURIComponent(match[2]) : null;
}

export async function apiRequest(endpoint, options = {}) {
  const method = (options.method || "GET").toUpperCase();
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // Attach CSRF header for state-changing requests
  if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
    const csrfToken = getCookie("csrf_token");
    if (csrfToken) {
      headers["X-CSRF-Token"] = csrfToken;
    }
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    method,
    headers,
    // Crucial: tells the browser to send and receive cookies cross-origin
    credentials: "include",
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}
```

---

### 3. React Component Usage (`TransferForm.jsx`)

```js
import { useState } from "react";
import { apiRequest } from "./apiClient";

export default function TransferForm() {
  const [status, setStatus] = useState("");

  async function handleLogin() {
    try {
      const res = await apiRequest("/api/login", {
        method: "POST",
        body: JSON.stringify({ email: "dev@example.com" }),
      });
      setStatus(res.message);
    } catch (err) {
      setStatus(`Error: ${err.message}`);
    }
  }

  async function handleTransfer() {
    try {
      // Automatically sends HttpOnly auth_token + X-CSRF-Token + Origin header
      const res = await apiRequest("/api/transfer", {
        method: "POST",
        body: JSON.stringify({ amount: 250, toAccount: "ACC-9876" }),
      });
      setStatus(res.message);
    } catch (err) {
      setStatus(`Blocked: ${err.message}`);
    }
  }

  return (
    <div>
      <button onClick={handleLogin}>1. Log In (Sets Cookies)</button>
      <button onClick={handleTransfer}>2. Execute Protected Transfer</button>
      {status && <p>{status}</p>}
    </div>
  );
}
```

---

### Key Security Notes for Production

- **Cross-Site Subdomains vs. Separate Domains:** If your React app (`app.example.com`) and API (`api.example.com`) share the same root domain, `SameSite=Lax` works seamlessly. If they are on completely different domains (`frontend.com` vs `backend.com`), browsers require `SameSite=None; Secure`, making the **Origin validation + CSRF token** layers strictly mandatory.
- **Constant-Time Comparison:** In high-security Node.js backends, compare `csrfCookie` and `csrfHeader` using `crypto.timingSafeEqual()` rather than `!==` to prevent timing side-channel attacks.
- **Pair with CSP:** Because XSS can still make authenticated requests via `apiRequest()`, always serve a strict `Content-Security-Policy` header from your frontend host to block unauthorized scripts.

To harden the Express and React setup from the previous example, here are both layers implemented cleanly: **Silent Refresh Token Rotation** (with reuse detection) and a **Strict Content-Security-Policy (CSP)** to prevent XSS execution.

---

### Part 1: Silent Refresh Token Rotation (Express + React)

Instead of a single 1-hour cookie, split authentication into two `HttpOnly` cookies:

1. **`access_token` (15 min):** Sent on all `/api/*` requests. Short-lived to minimize risk if abused.
2. **`refresh_token` (7 days):** Restricted via `path: '/api/auth/refresh'` so the browser **only** transmits it when requesting a new token pair. Every refresh invalidates the old refresh token and issues a brand-new pair.

#### 1. Backend: Rotation & Reuse Detection (`server.js`)

```javascript
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import crypto from "crypto";
import jwt from "jsonwebtoken";

const app = express();
const ACCESS_SECRET = process.env.ACCESS_SECRET || "access-secret-key";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "refresh-secret-key";
const ALLOWED_ORIGIN = "http://localhost:5173";

// In production, store active refresh token IDs (jti) in Redis or your DB
const activeRefreshTokens = new Map(); // userId -> Set of valid jti strings

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: ALLOWED_ORIGIN, credentials: true }));

function issueTokenPair(res, user) {
  const jti = crypto.randomUUID();

  const accessToken = jwt.sign(
    { sub: user.id, email: user.email },
    ACCESS_SECRET,
    { expiresIn: "15m" },
  );

  const refreshToken = jwt.sign(
    { sub: user.id, email: user.email, jti },
    REFRESH_SECRET,
    { expiresIn: "7d" },
  );

  // Track valid refresh token ID
  if (!activeRefreshTokens.has(user.id)) {
    activeRefreshTokens.set(user.id, new Set());
  }
  activeRefreshTokens.get(user.id).add(jti);

  const isProd = process.env.NODE_ENV === "production";

  // 1. Short-lived Access Cookie
  res.cookie("access_token", accessToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    maxAge: 15 * 60 * 1000,
    path: "/",
  });

  // 2. Scoped Refresh Cookie (only sent to /api/auth/refresh)
  res.cookie("refresh_token", refreshToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/api/auth/refresh",
  });
}

// Login Endpoint
app.post("/api/login", (req, res) => {
  const user = { id: "user_123", email: req.body.email };
  issueTokenPair(res, user);
  res.json({ message: "Authenticated", user });
});

// Silent Refresh Endpoint with Reuse Detection
app.post("/api/auth/refresh", (req, res) => {
  const origin = req.get("Origin");
  if (!origin || origin !== ALLOWED_ORIGIN) {
    return res.status(403).json({ error: "Invalid Origin" });
  }

  const token = req.cookies.refresh_token;
  if (!token) {
    return res.status(401).json({ error: "Missing refresh token" });
  }

  try {
    const payload = jwt.verify(token, REFRESH_SECRET);
    const userTokens = activeRefreshTokens.get(payload.sub);

    // REUSE DETECTION: Valid signature, but jti was already rotated/revoked!
    if (!userTokens || !userTokens.has(payload.jti)) {
      // Compromised token detected — revoke ALL active sessions for this user
      activeRefreshTokens.delete(payload.sub);
      res.clearCookie("access_token", { path: "/" });
      res.clearCookie("refresh_token", { path: "/api/auth/refresh" });
      return res.status(403).json({ error: "Refresh token reuse detected" });
    }

    // Rotate: Invalidate used jti and issue a fresh pair
    userTokens.delete(payload.jti);
    issueTokenPair(res, { id: payload.sub, email: payload.email });

    return res.json({ message: "Session rotated" });
  } catch {
    return res.status(401).json({ error: "Expired or invalid refresh token" });
  }
});
```

#### 2. Frontend: Silent Interceptor with Request Queue (`apiClient.js`)

If multiple React components fire API calls simultaneously when the 15-minute access token expires, you must deduplicate the `/api/auth/refresh` call using a shared promise (`refreshPromise`) so you don't accidentally trigger your own reuse detector.

```javascript
const API_BASE_URL = "http://localhost:4000";
let refreshPromise = null;

async function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = fetch(`${API_BASE_URL}/api/auth/refresh`, {
      method: "POST",
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Session expired");
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

export async function apiRequest(endpoint, options = {}, isRetry = false) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    credentials: "include",
  });

  // Intercept 401 Unauthorized and attempt one silent refresh
  if (response.status === 401 && !isRetry && endpoint !== "/api/auth/refresh") {
    try {
      await refreshSession();
      // Retry the original request transparently with the new access_token cookie
      return apiRequest(endpoint, options, true);
    } catch {
      // Refresh failed — redirect user to login screen
      window.location.href = "/login";
      throw new Error("Please log in again");
    }
  }

  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}
```

---

### Part 2: Strict Content-Security-Policy (CSP) for React

Because `HttpOnly` cookies cannot stop an XSS payload from calling `apiRequest()`, your frontend server must deliver a strict CSP header that blocks inline scripts (`<script>alert(1)</script>`), `eval()`, and unauthorized external domains.

#### Express / Node Static Server CSP Middleware (with Nonces)

Modern React builds (Vite / Webpack) often inject a small inline runtime script or style. Using a per-request **cryptographic nonce** lets your legitimate React scripts run while blocking injected XSS scripts.

```javascript
import crypto from "crypto";

app.use((req, res, next) => {
  // Generate a unique nonce per HTML page load
  const nonce = crypto.randomBytes(16).toString("base64");
  res.locals.cspNonce = nonce;

  const cspDirectives = [
    "default-src 'self'",
    // Allow only scripts from your origin or matching the per-request nonce
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`,
    // Avoid 'unsafe-inline' for styles if possible; nonce-based or hashed styles are safer
    `style-src 'self' 'nonce-${nonce}'`,
    // Restrict where fetch/XHR/WebSocket can send data (blocks data exfiltration)
    "connect-src 'self' https://api.yourdomain.com",
    "img-src 'self' data: https:",
    "font-src 'self'",
    // Block <object>, <embed>, and <applet> entirely
    "object-src 'none'",
    // Prevent <base> tag hijacking
    "base-uri 'self'",
    // Prevent clickjacking (modern replacement for X-Frame-Options)
    "frame-ancestors 'none'",
    // Restrict form submissions to your own origin
    "form-action 'self'",
    "upgrade-insecure-requests",
  ];

  res.setHeader("Content-Security-Policy", cspDirectives.join("; "));
  next();
});
```

#### Wiring the Nonce into Vite / React

If you serve your `index.html` dynamically from Express (or via SSR), inject `res.locals.cspNonce` into your script tags, and configure Vite's `html.cspNonce` placeholder if bundling statically:

```html
<!-- index.html served with injected nonce -->
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Hardened React App</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" nonce="{{CSP_NONCE}}" src="/src/main.jsx"></script>
  </body>
</html>
```

_(Tip: Before enforcing a strict CSP in production, deploy it using the `Content-Security-Policy-Report-Only` header with a `report-uri` or `report-to` endpoint so you can catch any third-party analytics or font domains without breaking real users.)_

Here is a complete integration test suite using **Jest** and **Supertest** to verify all three security controls (`Origin` header validation, Double-Submit CSRF protection, and Refresh Token Reuse Detection).

### 1. Export the Express App (`app.js`)

To test cleanly with Supertest without port conflicts, separate your Express `app` instance from `app.listen(...)`. Below is the consolidated `app.js` combining the CSRF/Origin middleware and refresh token rotation logic from the previous steps:

```javascript
// app.js
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import crypto from "crypto";
import jwt from "jsonwebtoken";

const app = express();
export const ACCESS_SECRET = "test-access-secret";
export const REFRESH_SECRET = "test-refresh-secret";
export const ALLOWED_ORIGIN = "http://localhost:5173";

// Exported so tests can inspect/reset token state between test runs
export const activeRefreshTokens = new Map();

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: ALLOWED_ORIGIN, credentials: true }));

function verifyCsrfAndOrigin(req, res, next) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();

  const origin = req.get("Origin");
  if (!origin || origin !== ALLOWED_ORIGIN) {
    return res.status(403).json({ error: "Invalid or missing Origin header" });
  }

  const csrfCookie = req.cookies.csrf_token;
  const csrfHeader = req.get("X-CSRF-Token");
  if (!csrfCookie || !csrfHeader || csrfCookie !== csrfHeader) {
    return res.status(403).json({ error: "Invalid or missing CSRF token" });
  }

  next();
}

function requireAuth(req, res, next) {
  const token = req.cookies.access_token;
  if (!token) return res.status(401).json({ error: "Unauthenticated" });

  try {
    req.user = jwt.verify(token, ACCESS_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: "Expired or invalid access token" });
  }
}

function issueSessionCookies(res, user) {
  const jti = crypto.randomUUID();
  const csrfToken = crypto.randomBytes(32).toString("hex");

  const accessToken = jwt.sign(
    { sub: user.id, email: user.email },
    ACCESS_SECRET,
    {
      expiresIn: "15m",
    },
  );
  const refreshToken = jwt.sign(
    { sub: user.id, email: user.email, jti },
    REFRESH_SECRET,
    {
      expiresIn: "7d",
    },
  );

  if (!activeRefreshTokens.has(user.id)) {
    activeRefreshTokens.set(user.id, new Set());
  }
  activeRefreshTokens.get(user.id).add(jti);

  res.cookie("access_token", accessToken, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  res.cookie("refresh_token", refreshToken, {
    httpOnly: true,
    sameSite: "lax",
    path: "/api/auth/refresh",
  });
  res.cookie("csrf_token", csrfToken, {
    httpOnly: false,
    sameSite: "lax",
    path: "/",
  });

  return { csrfToken };
}

app.post("/api/login", (req, res) => {
  const user = { id: "user_123", email: req.body.email || "dev@example.com" };
  issueSessionCookies(res, user);
  res.json({ message: "Logged in", user });
});

app.post("/api/transfer", verifyCsrfAndOrigin, requireAuth, (req, res) => {
  res.json({ status: "success", amount: req.body.amount });
});

app.post("/api/auth/refresh", (req, res) => {
  const origin = req.get("Origin");
  if (!origin || origin !== ALLOWED_ORIGIN) {
    return res.status(403).json({ error: "Invalid Origin" });
  }

  const token = req.cookies.refresh_token;
  if (!token) return res.status(401).json({ error: "Missing refresh token" });

  try {
    const payload = jwt.verify(token, REFRESH_SECRET);
    const userTokens = activeRefreshTokens.get(payload.sub);

    // Reuse detection check
    if (!userTokens || !userTokens.has(payload.jti)) {
      activeRefreshTokens.delete(payload.sub);
      res.clearCookie("access_token", { path: "/" });
      res.clearCookie("refresh_token", { path: "/api/auth/refresh" });
      return res.status(403).json({ error: "Refresh token reuse detected" });
    }

    userTokens.delete(payload.jti);
    issueSessionCookies(res, { id: payload.sub, email: payload.email });
    return res.json({ message: "Session rotated" });
  } catch {
    return res.status(401).json({ error: "Invalid refresh token" });
  }
});

export default app;
```

---

### 2. Integration Tests (`auth.security.test.js`)

Install Jest and Supertest:

```bash
npm install --save-dev jest supertest

```

_(Ensure `"type": "module"` is set in your `package.json`, and run Jest with `NODE_OPTIONS=--experimental-vm-modules npx jest`.)_

```javascript
// auth.security.test.js
import request from "supertest";
import app, { ALLOWED_ORIGIN, activeRefreshTokens } from "./app.js";

// Helper to extract Set-Cookie headers into a name -> value map
function parseCookies(setCookieHeaders = []) {
  const cookies = {};
  for (const header of setCookieHeaders) {
    const [pair] = header.split(";");
    const [name, value] = pair.split("=");
    cookies[name.trim()] = value.trim();
  }
  return cookies;
}

describe("Authentication & Browser Security Integration Tests", () => {
  beforeEach(() => {
    activeRefreshTokens.clear();
  });

  describe("1. Origin Header Validation", () => {
    it("rejects state-changing requests with a missing Origin header (403)", async () => {
      const res = await request(app)
        .post("/api/transfer")
        .send({ amount: 100 });

      expect(res.status).toBe(403);
      expect(res.body.error).toMatch(/Origin/i);
    });

    it("rejects state-changing requests from an untrusted Origin (403)", async () => {
      const res = await request(app)
        .post("/api/transfer")
        .set("Origin", "https://evil-attacker.com")
        .send({ amount: 100 });

      expect(res.status).toBe(403);
      expect(res.body.error).toMatch(/Origin/i);
    });
  });

  describe("2. Double-Submit CSRF Protection", () => {
    it("rejects authenticated requests when X-CSRF-Token header is missing (403)", async () => {
      // Step 1: Log in to receive cookies
      const loginRes = await request(app)
        .post("/api/login")
        .send({ email: "dev@example.com" });

      const cookies = parseCookies(loginRes.headers["set-cookie"]);

      // Step 2: Send request with valid Origin & cookies, but omit X-CSRF-Token
      const res = await request(app)
        .post("/api/transfer")
        .set("Origin", ALLOWED_ORIGIN)
        .set("Cookie", [
          `access_token=${cookies.access_token}`,
          `csrf_token=${cookies.csrf_token}`,
        ])
        .send({ amount: 250 });

      expect(res.status).toBe(403);
      expect(res.body.error).toMatch(/CSRF/i);
    });

    it("rejects authenticated requests when X-CSRF-Token does not match csrf_token cookie (403)", async () => {
      const loginRes = await request(app)
        .post("/api/login")
        .send({ email: "dev@example.com" });

      const cookies = parseCookies(loginRes.headers["set-cookie"]);

      const res = await request(app)
        .post("/api/transfer")
        .set("Origin", ALLOWED_ORIGIN)
        .set("Cookie", [
          `access_token=${cookies.access_token}`,
          `csrf_token=${cookies.csrf_token}`,
        ])
        .set("X-CSRF-Token", "forged-or-mismatched-token")
        .send({ amount: 250 });

      expect(res.status).toBe(403);
      expect(res.body.error).toMatch(/CSRF/i);
    });

    it("allows authenticated requests when Origin, HttpOnly cookie, and CSRF pair all match (200)", async () => {
      const loginRes = await request(app)
        .post("/api/login")
        .send({ email: "dev@example.com" });

      const cookies = parseCookies(loginRes.headers["set-cookie"]);

      // Verify HttpOnly flag is actually enforced on sensitive cookies
      expect(loginRes.headers["set-cookie"].join(";")).toMatch(
        /access_token=.*HttpOnly/i,
      );

      const res = await request(app)
        .post("/api/transfer")
        .set("Origin", ALLOWED_ORIGIN)
        .set("Cookie", [
          `access_token=${cookies.access_token}`,
          `csrf_token=${cookies.csrf_token}`,
        ])
        .set("X-CSRF-Token", cookies.csrf_token)
        .send({ amount: 250 });

      expect(res.status).toBe(200);
      expect(res.body).toEqual({ status: "success", amount: 250 });
    });
  });

  describe("3. Refresh Token Rotation & Reuse Detection", () => {
    it("rotates tokens cleanly on valid refresh and revokes the entire session if a used token is replayed", async () => {
      // 1. Initial Login -> get Token Pair #1
      const loginRes = await request(app)
        .post("/api/login")
        .send({ email: "dev@example.com" });

      const pair1 = parseCookies(loginRes.headers["set-cookie"]);
      expect(activeRefreshTokens.get("user_123").size).toBe(1);

      // 2. Legitimate Refresh -> exchanges Refresh Token #1 for Token Pair #2
      const refreshRes1 = await request(app)
        .post("/api/auth/refresh")
        .set("Origin", ALLOWED_ORIGIN)
        .set("Cookie", [`refresh_token=${pair1.refresh_token}`]);

      expect(refreshRes1.status).toBe(200);
      const pair2 = parseCookies(refreshRes1.headers["set-cookie"]);
      expect(pair2.refresh_token).not.toBe(pair1.refresh_token);

      // 3. Replay Attack: Attacker (or victim) tries to reuse Refresh Token #1
      const replayRes = await request(app)
        .post("/api/auth/refresh")
        .set("Origin", ALLOWED_ORIGIN)
        .set("Cookie", [`refresh_token=${pair1.refresh_token}`]);

      expect(replayRes.status).toBe(403);
      expect(replayRes.body.error).toMatch(/reuse detected/i);

      // 4. Verify Blast-Radius Containment: Even the newer Refresh Token #2 is now revoked!
      expect(activeRefreshTokens.has("user_123")).toBe(false);

      const subsequentRefreshRes = await request(app)
        .post("/api/auth/refresh")
        .set("Origin", ALLOWED_ORIGIN)
        .set("Cookie", [`refresh_token=${pair2.refresh_token}`]);

      expect(subsequentRefreshRes.status).toBe(403);
    });
  });
});
```

### What This Suite Validates

- **Cookie Attribute Assertions:** Confirms `HttpOnly` is explicitly present on the `Set-Cookie` header for `access_token`.
- **Cross-Origin Blocking:** Tests both missing `Origin` headers (e.g., non-browser scripts or stripped referrers) and malicious third-party origins.
- **CSRF Boundary:** Confirms that having a valid `access_token` cookie is **not enough** on its own—omitting or mismatching `X-CSRF-Token` triggers a `403 Forbidden`.
- **Token Family Invalidation:** Simulates a real token-theft replay attack where Token #1 is used twice, proving that the server immediately revokes Token #2 as well.

To protect `/api/login` and `/api/auth/refresh` from brute-force credential stuffing, password spraying, and token replay flooding, combine two complementary layers:

1. **IP-Based Rate Limiting (`express-rate-limit`):** Caps raw request volume from a single IP address before expensive password hashing (`bcrypt`/`argon2`) or JWT verification even runs.
2. **Account-Level Progressive Lockout:** Tracks consecutive failed login attempts per normalized email/account with exponential backoff (`30s` → `2m` → `10m` → `30m`), preventing distributed botnets from bypassing IP limits by rotating IPs.

---

### 1. Install `express-rate-limit`

```bash
npm install express-rate-limit

```

_(In production with multiple Node instances, pass a Redis store such as `rate-limit-redis` into `rateLimit({ store: ... })` so counters are shared across servers.)_

---

### 2. Implementation (`rateLimitAndLockout.js` + `app.js`)

```javascript
// rateLimitAndLockout.js
import rateLimit from "express-rate-limit";

// 1. IP Rate Limiter for /api/login
// Blocks noisy automated traffic before password verification
export const loginIpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15-minute window
  max: 10, // Max 10 login attempts per IP per 15 mins
  standardHeaders: "draft-7", // Sends RateLimit-Limit, Remaining, Reset headers
  legacyHeaders: false,
  skipSuccessfulRequests: true, // Only count failed logins (401/403)
  message: {
    error:
      "Too many login attempts from this IP. Please try again in 15 minutes.",
  },
});

// 2. IP Rate Limiter for /api/auth/refresh
// Allows normal silent refreshes while blocking token-stuffing floods
export const refreshIpLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5-minute window
  max: 20, // Max 20 refresh calls per IP per 5 mins
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    error: "Too many session refresh requests. Please try again shortly.",
  },
});

// 3. Account-Level Progressive Lockout Tracker
// In production, store this state in Redis with TTLs
const failedLoginStore = new Map(); // normalizedEmail -> { attempts, lockedUntil }

const LOCKOUT_THRESHOLD = 3; // Start locking after 3 consecutive failures
const BASE_LOCK_MS = 30 * 1000; // 30 seconds initial lockout
const MAX_LOCK_MS = 30 * 60 * 1000; // Cap lockout at 30 minutes

export function checkAccountLockout(req, res, next) {
  const email = String(req.body?.email || "")
    .trim()
    .toLowerCase();
  if (!email) return next();

  const record = failedLoginStore.get(email);
  if (record && record.lockedUntil > Date.now()) {
    const retryAfterSeconds = Math.ceil(
      (record.lockedUntil - Date.now()) / 1000,
    );
    res.set("Retry-After", String(retryAfterSeconds));
    return res.status(429).json({
      error: `Account temporarily locked due to repeated failed logins. Try again in ${retryAfterSeconds}s.`,
      retryAfterSeconds,
    });
  }

  next();
}

export function recordFailedLogin(email) {
  const key = String(email || "")
    .trim()
    .toLowerCase();
  if (!key) return;

  const current = failedLoginStore.get(key) || { attempts: 0, lockedUntil: 0 };
  const attempts = current.attempts + 1;

  let lockedUntil = 0;
  if (attempts >= LOCKOUT_THRESHOLD) {
    // Exponential backoff: 30s, 60s, 120s, 240s... capped at 30m
    const exponent = attempts - LOCKOUT_THRESHOLD;
    const duration = Math.min(BASE_LOCK_MS * 2 ** exponent, MAX_LOCK_MS);
    lockedUntil = Date.now() + duration;
  }

  failedLoginStore.set(key, { attempts, lockedUntil });
}

export function clearFailedLogins(email) {
  const key = String(email || "")
    .trim()
    .toLowerCase();
  failedLoginStore.delete(key);
}
```

---

### 3. Wiring Into Your Express Routes (`app.js`)

Order matters: run the **IP limiter** first (cheapest check), then **account lockout check**, and finally your **credential verification**.

```javascript
import express from "express";
import cookieParser from "cookie-parser";
import {
  loginIpLimiter,
  refreshIpLimiter,
  checkAccountLockout,
  recordFailedLogin,
  clearFailedLogins,
} from "./rateLimitAndLockout.js";

const app = express();

// Essential if behind Nginx, Cloudflare, AWS ALB, or Vercel so req.ip is the real client IP
app.set("trust proxy", 1);

app.use(express.json());
app.use(cookieParser());

// Mock user verification (replace with DB lookup + bcrypt/argon2 compare)
async function verifyCredentials(email, password) {
  return email === "dev@example.com" && password === "SuperSecret123!";
}

// Protected Login Route
app.post(
  "/api/login",
  loginIpLimiter,
  checkAccountLockout,
  async (req, res) => {
    const { email, password } = req.body;

    const isValid = await verifyCredentials(email, password);
    if (!isValid) {
      recordFailedLogin(email);
      // Use a generic message so attackers cannot enumerate valid vs. invalid emails
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Reset progressive lockout counter upon successful login
    clearFailedLogins(email);

    // Issue HttpOnly access_token, refresh_token, and csrf_token cookies...
    return res.json({ message: "Logged in successfully" });
  },
);

// Protected Refresh Route
app.post("/api/auth/refresh", refreshIpLimiter, (req, res) => {
  // Origin check + refresh token rotation & reuse detection logic...
  return res.json({ message: "Session rotated" });
});

export default app;
```

---

### Key Security Subtlety to Watch Out For

- **Configure `trust proxy` accurately:** If your Express app sits behind a reverse proxy or CDN without `app.set('trust proxy', 1)`, `express-rate-limit` sees every user as having the proxy's internal IP—meaning one attacker locks out your entire user base.
- **Prevent Account Lockout DoS:** Because progressive lockout keys off `email`, a malicious actor could intentionally fail logins for a known VIP's email to keep them locked out. Mitigate this in high-security apps by:
- Capping the exponential backoff (e.g., `MAX_LOCK_MS = 30m`) rather than permanent lockouts requiring manual support intervention.
- Pairing lockouts with a CAPTCHA challenge or magic-link unlock email after threshold breaches.

- **Constant-Time Password Checks:** Always run `bcrypt.compare()` or `argon2.verify()` even when the email doesn't exist in your database (using a dummy hash) so response latency doesn't leak whether an account is registered.

To make your rate limiting, progressive lockouts, and refresh token rotation work reliably across multiple Node.js instances (horizontal scaling behind a load balancer) and survive server restarts, replace the in-memory `Map` objects with **Redis**.

Below is a complete implementation using **`ioredis`** and **`rate-limit-redis`**.

---

### 1. Install Redis Packages

```bash
npm install ioredis rate-limit-redis express-rate-limit

```

---

### 2. Shared Redis Client (`redisClient.js`)

Create a single shared Redis connection instance with sensible retry handling:

```javascript
// redisClient.js
import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL || "redis://127.0.0.1:6379", {
  maxRetriesPerRequest: 3,
  enableReadyCheck: true,
});

redis.on("error", (err) => {
  console.error("[Redis Error]:", err.message);
});

export default redis;
```

---

### 3. Distributed Rate Limiting & Progressive Lockout (`redisSecurity.js`)

Using Redis **Hashes (`HSET` / `HGETALL`)** with **`EXPIRE`** gives you atomic lockout counters that automatically clean themselves up after inactivity—preventing memory leaks without manual garbage collection.

```javascript
// redisSecurity.js
import rateLimit from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";
import redis from "./redisClient.js";

// Helper to bind rate-limit-redis to ioredis
const createRedisStore = (prefix) =>
  new RedisStore({
    prefix,
    sendCommand: (...args) => redis.call(...args),
  });

// 1. Distributed IP Rate Limiter for /api/login
export const loginIpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  store: createRedisStore("rl:login:"),
  message: {
    error:
      "Too many login attempts from this IP. Please try again in 15 minutes.",
  },
});

// 2. Distributed IP Rate Limiter for /api/auth/refresh
export const refreshIpLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  store: createRedisStore("rl:refresh:"),
  message: {
    error: "Too many session refresh requests. Please try again shortly.",
  },
});

// 3. Distributed Progressive Account Lockout (Redis Hash + TTL)
const LOCKOUT_THRESHOLD = 3;
const BASE_LOCK_MS = 30 * 1000; // 30s initial lock
const MAX_LOCK_MS = 30 * 60 * 1000; // 30m max lock
const RECORD_TTL_SECONDS = 24 * 60 * 60; // Auto-expire stale records after 24h

const lockoutKey = (email) => `auth:lockout:${email.trim().toLowerCase()}`;

export async function checkAccountLockout(req, res, next) {
  try {
    const email = String(req.body?.email || "")
      .trim()
      .toLowerCase();
    if (!email) return next();

    const data = await redis.hgetall(lockoutKey(email));
    const lockedUntil = Number(data?.lockedUntil || 0);

    if (lockedUntil > Date.now()) {
      const retryAfterSeconds = Math.ceil((lockedUntil - Date.now()) / 1000);
      res.set("Retry-After", String(retryAfterSeconds));
      return res.status(429).json({
        error: `Account temporarily locked. Try again in ${retryAfterSeconds}s.`,
        retryAfterSeconds,
      });
    }

    next();
  } catch (err) {
    // Fail-open or fail-closed depending on your availability vs. security priority
    next(err);
  }
}

export async function recordFailedLogin(email) {
  if (!email) return;
  const key = lockoutKey(email);

  // Atomically increment failed attempt count
  const attempts = await redis.hincrby(key, "attempts", 1);

  let lockedUntil = 0;
  if (attempts >= LOCKOUT_THRESHOLD) {
    const exponent = attempts - LOCKOUT_THRESHOLD;
    const duration = Math.min(BASE_LOCK_MS * 2 ** exponent, MAX_LOCK_MS);
    lockedUntil = Date.now() + duration;
  }

  // Store lockedUntil and refresh the 24-hour expiration window
  const pipeline = redis.pipeline();
  pipeline.hset(key, "lockedUntil", String(lockedUntil));
  pipeline.expire(key, RECORD_TTL_SECONDS);
  await pipeline.exec();
}

export async function clearFailedLogins(email) {
  if (!email) return;
  await redis.del(lockoutKey(email));
}
```

---

### 4. Bonus: Distributed Refresh Token Rotation (`redisTokenStore.js`)

While migrating off in-memory `Map`s, you should also store active refresh token `jti` IDs in a **Redis Set (`SADD` / `SREM` / `DEL`)** so silent rotation and reuse detection work across all Node.js workers:

```javascript
// redisTokenStore.js
import redis from "./redisClient.js";

const REFRESH_TTL_SECONDS = 7 * 24 * 60 * 60; // Match 7-day refresh cookie maxAge
const userTokensKey = (userId) => `auth:refresh_jtis:${userId}`;

export async function storeRefreshTokenId(userId, jti) {
  const key = userTokensKey(userId);
  const pipeline = redis.pipeline();
  pipeline.sadd(key, jti);
  pipeline.expire(key, REFRESH_TTL_SECONDS);
  await pipeline.exec();
}

export async function consumeRefreshTokenId(userId, jti) {
  const key = userTokensKey(userId);
  // SREM returns 1 if the member existed and was removed, 0 if missing (reuse/invalid)
  const removedCount = await redis.srem(key, jti);
  return removedCount === 1;
}

export async function revokeAllUserSessions(userId) {
  await redis.del(userTokensKey(userId));
}
```

---

### 5. Putting It All Together in `app.js`

```javascript
// app.js
import express from "express";
import cookieParser from "cookie-parser";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import {
  loginIpLimiter,
  refreshIpLimiter,
  checkAccountLockout,
  recordFailedLogin,
  clearFailedLogins,
} from "./redisSecurity.js";
import {
  storeRefreshTokenId,
  consumeRefreshTokenId,
  revokeAllUserSessions,
} from "./redisTokenStore.js";

const app = express();
const ACCESS_SECRET = process.env.ACCESS_SECRET || "access-secret";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "refresh-secret";

app.set("trust proxy", 1);
app.use(express.json());
app.use(cookieParser());

async function issueTokens(res, user) {
  const jti = crypto.randomUUID();
  const accessToken = jwt.sign(
    { sub: user.id, email: user.email },
    ACCESS_SECRET,
    {
      expiresIn: "15m",
    },
  );
  const refreshToken = jwt.sign(
    { sub: user.id, email: user.email, jti },
    REFRESH_SECRET,
    {
      expiresIn: "7d",
    },
  );

  await storeRefreshTokenId(user.id, jti);

  res.cookie("access_token", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 15 * 60 * 1000,
    path: "/",
  });
  res.cookie("refresh_token", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/api/auth/refresh",
  });
}

// Login Route
app.post(
  "/api/login",
  loginIpLimiter,
  checkAccountLockout,
  async (req, res) => {
    const { email, password } = req.body;
    const isValid =
      email === "dev@example.com" && password === "SuperSecret123!";

    if (!isValid) {
      await recordFailedLogin(email);
      return res.status(401).json({ error: "Invalid email or password" });
    }

    await clearFailedLogins(email);
    await issueTokens(res, { id: "user_123", email });
    return res.json({ message: "Logged in successfully" });
  },
);

// Refresh Route with Atomic Reuse Detection
app.post("/api/auth/refresh", refreshIpLimiter, async (req, res) => {
  const token = req.cookies.refresh_token;
  if (!token) return res.status(401).json({ error: "Missing refresh token" });

  try {
    const payload = jwt.verify(token, REFRESH_SECRET);

    // Atomic check-and-delete via SREM prevents race conditions across concurrent requests
    const wasValid = await consumeRefreshTokenId(payload.sub, payload.jti);

    if (!wasValid) {
      await revokeAllUserSessions(payload.sub);
      res.clearCookie("access_token", { path: "/" });
      res.clearCookie("refresh_token", { path: "/api/auth/refresh" });
      return res.status(403).json({ error: "Refresh token reuse detected" });
    }

    await issueTokens(res, { id: payload.sub, email: payload.email });
    return res.json({ message: "Session rotated" });
  } catch {
    return res.status(401).json({ error: "Invalid or expired refresh token" });
  }
});

export default app;
```

### Why Redis `SREM` + `HINCRBY` Solves Race Conditions

- **Atomic Token Consumption (`SREM`):** In an in-memory `Map`, two simultaneous refresh requests arriving within the same millisecond on different Node processes could both read `has(jti) === true` before either deletes it. Redis executes `SREM` single-threadedly—only the **first** caller receives `1`, while the second receives `0` and triggers reuse detection.
- **Automatic Memory Hygiene (`EXPIRE`):** Every lockout hash and token set has a strict TTL, ensuring inactive user keys never bloat Redis RAM.
