# **1. How would you protect JWT authentication against XSS and CSRF?**

## **Understanding the problem**

JWT authentication commonly uses two tokens:

- **Access token:** Short-lived token used to access protected APIs.
- **Refresh token:** Longer-lived credential used to obtain new access tokens.

Two major attacks need to be considered.

**XSS (Cross-Site Scripting)**

An attacker exploits an application vulnerability to execute malicious JavaScript in the application's browser context.

**CSRF (Cross-Site Request Forgery)**

An attack causes a browser to send an unwanted authenticated request using automatically attached cookies.

## **Recommended architecture**

**React Frontend**

Access token held in memory

**Access token**

Memory

Authorization header

**Refresh token**

HttpOnly cookie

Secure + SameSite

**Node.js Authentication API**

JWT verification, refresh rotation, CSRF validation

**Redis / Database**

Refresh-token session state and revocation

### **Step 1: Set secure refresh cookie**

```javascript
res.cookie("refreshToken", refreshToken, {
  httpOnly: true,
  secure: true,
  sameSite: "strict",
  path: "/auth/refresh",
  maxAge: 7 * 24 * 60 * 60 * 1000,
});
```

Why these options?

| Property | Purpose                                    |
| -------- | ------------------------------------------ |
| HttpOnly | JavaScript cannot directly read the cookie |
| Secure   | Cookie sent only over HTTPS                |
| SameSite | Restricts cross-site cookie sending        |
| Path     | Limits where browser sends cookie          |

### **Step 2: Keep access token in memory**

```javascript
let accessToken = null;

export function setAccessToken(token) {
  accessToken = token;
}

export function getAccessToken() {
  return accessToken;
}
```

Attach it to API requests:

```javascript
async function apiRequest(url, options = {}) {
  const token = getAccessToken();

  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });
}
```

Memory storage reduces persistent token exposure, but XSS can still perform authenticated actions from the compromised page.

### **Step 3: CSRF protection**

For cookie-authenticated refresh requests, use a CSRF token strategy, such as a synchronizer token or a properly implemented signed double-submit cookie.

Also validate the expected origin.

```javascript
function verifyOrigin(req, res, next) {
  const allowedOrigin = "https://app.example.com";

  if (req.get("Origin") !== allowedOrigin) {
    return res.status(403).json({
      message: "Invalid origin",
    });
  }

  next();
}
```

Apply CSRF protection to cookie-authenticated state-changing endpoints, including refresh and logout where applicable.

### **Senior interview edge cases**

- XSS can still make authenticated requests even if tokens are HttpOnly.
- CSRF protection is still important for cookie-authenticated endpoints.
- CORS is not a replacement for CSRF protection.
- Access tokens should have short expiration periods.
- Refresh tokens should be revocable.

**Interview answer:** I would use short-lived access tokens in memory, refresh tokens in HttpOnly Secure cookies, CSRF protection for cookie-authenticated endpoints, strict CSP, refresh rotation, and server-side authorization.

