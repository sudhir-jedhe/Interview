# Option 2: Double-Submit Cookie Pattern with csrf-csrf (Stateless / SPAs)

### Option 2: Double-Submit Cookie Pattern with `csrf-csrf` (Stateless / SPAs)

Use this pattern if you don't use server-side sessions. It generates an encrypted/signed HMAC token in a cookie and requires the client to mirror that token back in a custom HTTP header (e.g., `X-CSRF-Token`).

#### 1. Install Dependencies

```bash
npm install express cookie-parser csrf-csrf

```

#### 2. Server Setup (`app.js`)

```javascript
import express from "express";
import cookieParser from "cookie-parser";
import { doubleCsrf } from "csrf-csrf";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser("cookie-secret-key"));

// Configure double-submit cookie protection
const { doubleCsrfProtection, generateToken } = doubleCsrf({
  getSecret: () => "csrf-secret-key-must-be-secure",
  cookieName: "__Host-ps.x-csrf-token", // Secure host prefix
  cookieOptions: {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  },
  getTokenFromRequest: (req) => req.headers["x-csrf-token"],
});

// Route to get token (sets the HTTP-only cookie and returns the raw token)
app.get("/api/csrf-token", (req, res) => {
  const token = generateToken(req, res);
  res.json({ csrfToken: token });
});

// Apply protection to state-changing methods (POST, PUT, DELETE, etc.)
app.use(doubleCsrfProtection);

app.post("/api/update-profile", (req, res) => {
  res.json({ message: "Profile updated successfully!" });
});
```

---

### Client-Side Integration Examples

#### Standard HTML Form (Server-Side Templating e.g., EJS/Pug)

Include the token as a hidden input field:

```html
<form action="/api/transfer" method="POST">
  <!-- Include hidden token input -->
  <input type="hidden" name="_csrf" value="<%= csrfToken %>" />

  <input type="number" name="amount" placeholder="Amount" />
  <button type="submit">Submit Transfer</button>
</form>
```

#### SPA Client (`fetch` / `axios`)

Fetch the token on initialization and pass it in the `X-CSRF-Token` header:

```javascript
// 1. Fetch token from server
const response = await fetch("/api/csrf-token");
const { csrfToken } = await response.json();

// 2. Attach token header to subsequent POST/PUT/DELETE requests
await fetch("/api/transfer", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-CSRF-Token": csrfToken, // Required by CSRF middleware
  },
  body: JSON.stringify({ amount: 500 }),
});
```

---

### Summary Checklist for Anti-CSRF Setup

1. **HTTP-Only Cookies:** Set `httpOnly: true` on session cookies so malicious scripts cannot read them via JavaScript (`XSS`).
2. **`SameSite=Lax` or `Strict`:** Instructs modern browsers to withhold cookies on cross-site state-changing requests.
3. **Safe Methods Ignored:** Ensure `GET`, `HEAD`, and `OPTIONS` requests remain read-only and bypass token checks.
4. **`Secure` Flag:** Always enforce `secure: true` in production so cookies travel exclusively over HTTPS.

What are the key differences between SameSite Lax, Strict, and None cookie attributes with real-world examples?
Here's my take: The `SameSite` cookie attribute controls whether cookies are sent along with **cross-site requests** (e.g., when navigating to or fetching resources on `siteA.com` from `siteB.com`).

It serves as a primary browser-level defense against **Cross-Site Request Forgery (CSRF)** attacks by preventing unauthorized session cookie leakage.

---

### Understanding "Site" vs "Origin"

Before looking at the attributes, remember that `SameSite` evaluates the **eTLD+1** (effective Top-Level Domain + 1 level).

- `app.example.com` and `api.example.com` are **Same-Site** (both belong to `example.com`).
- `example.com` and `evil.com` are **Cross-Site**.

---

### The Three Modes Compared

#### 1. `SameSite=Lax` (The Modern Default)

The cookie is withheld on cross-site subrequests (like `<img>`, `<iframe>`, or `POST` forms), but **it IS sent during top-level user navigations using safe HTTP methods (`GET`)**.

- **Behavior:** Sent on same-site requests + top-level `GET` navigation from external sites.
- **Withheld on:** Cross-site `POST` requests, AJAX `fetch()` / `axios`, images, or iframes embedded on another site.
- **Real-World Example:** You are logged into `github.com`. Someone posts a link to `[github.com/my-repo](https://github.com/my-repo)` on Twitter. When you click that link, your browser performs a top-level `GET` navigation. Because the cookie is `SameSite=Lax`, your session cookie is attached, and GitHub renders the page with you already logged in. However, if `evil.com` tries to submit an auto-submitting `<form action="[github.com/settings](https://github.com/settings)" method="POST">`, the cookie is withheld, blocking the CSRF attack.

#### 2. `SameSite=Strict`

The cookie is **never** sent in any cross-site context. It is strictly limited to first-party requests originating from the exact same site.

- **Behavior:** Sent ONLY when the user is already navigating within your domain.
- **Withheld on:** ALL cross-site requests, including incoming links clicked from external sites.
- **Real-World Example:** Your online banking application sets `Set-Cookie: session=xyz; SameSite=Strict`. You are logged in, but then click a link to your bank from an email or a Google search result. Because you arrived from an external origin, the browser withholds the `Strict` cookie. The bank sees you as unauthenticated and prompts you to log in again.
- **Best Used For:** High-security sensitive portals (banking, admin panels) where UX friction (re-authentication upon external link click) is acceptable for maximum security.

#### 3. `SameSite=None`

The cookie is sent across **all** contexts, including third-party `<iframe>` embeds, cross-origin `fetch()` requests, and cross-site form posts.

- **Mandatory Requirement:** You **MUST** append the `Secure` attribute (`SameSite=None; Secure`). Browsers will reject `SameSite=None` cookies sent over plain HTTP.
- **Behavior:** Behaves like legacy cookies (sent everywhere).
- **Real-World Example:** Embedded widgets, cross-domain SSO, or embedded video players. If `youtube.com` embeds an interactive player via an `<iframe>` inside `news-website.com`, Youtube needs your user preference cookies attached to that iframe request. Youtube sets its session/preference cookies with `SameSite=None; Secure`.
- **Best Used For:** Embedded widgets, cross-site API integrations, and third-party embeds.

---

### Summary Comparison Table

| Feature / Scenario                                           | `SameSite=Strict` | `SameSite=Lax` (Default) | `SameSite=None; Secure`       |
| ------------------------------------------------------------ | ----------------- | ------------------------ | ----------------------------- |
| **Internal navigation** (`a.com` $\to$ `a.com`)              | ✅ Sent           | ✅ Sent                  | ✅ Sent                       |
| **Clicking external link** (`b.com` $\to$ `a.com` via `GET`) | ❌ Withheld       | ✅ Sent                  | ✅ Sent                       |
| **Cross-site POST Form** (`b.com` $\to$ `a.com`)             | ❌ Withheld       | ❌ Withheld              | ✅ Sent                       |
| **Cross-site `fetch()` / AJAX** (`b.com` $\to$ `a.com`)      | ❌ Withheld       | ❌ Withheld              | ✅ Sent                       |
| **Embedded `<iframe>` / `<img>**` (`b.com`embeds`a.com`)     | ❌ Withheld       | ❌ Withheld              | ✅ Sent                       |
| **Requires `Secure` flag?**                                  | Optional          | Optional                 | **Mandatory**                 |
| **CSRF Defense Level**                                       | Maximum           | Strong (Default)         | None (Requires manual tokens) |

---

### Syntax Quick Reference

```http
# Modern Default (Safe for most web apps)
Set-Cookie: session=123; Path=/; SameSite=Lax; HttpOnly; Secure

# High Security (Banking / Admin)
Set-Cookie: session=123; Path=/; SameSite=Strict; HttpOnly; Secure

# Third-Party / Embedded Content
Set-Cookie: widget_id=abc; Path=/; SameSite=None; Secure; HttpOnly

```
