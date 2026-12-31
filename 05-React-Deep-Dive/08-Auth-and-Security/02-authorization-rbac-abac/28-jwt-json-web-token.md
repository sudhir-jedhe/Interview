# **JWT Authentication — Senior React + Node.js Deep Dive**

Your JWT guide covers the fundamentals. The most important distinction to understand before implementing it is:

**JWT is a token format, not an authentication system by itself.**

JWT can carry identity and authorization-related claims, and its signature can protect those claims against tampering. Your application still needs to implement login, token validation, authorization, expiration, refresh, logout and session security.

I'll use a React frontend and Node.js/Express backend as the example.

## **1. JWT structure — What actually happens?**

A signed JWT (JWS) has three Base64URL-encoded parts:

```plaintext
HEADER.PAYLOAD.SIGNATURE
```

Example:

```plaintext
xxxxx.yyyyy.zzzzz
```

**Header**

`{"alg":"HS256","typ":"JWT"}`

Describes the signing algorithm and token type.

**Payload**

`{"sub":"123","role":"user","exp":...}`

Contains claims about the subject and token.

**Signature**

Protects the integrity of the header and payload.

Important corrections:

- Base64URL is encoding, not encryption.
- Anyone possessing a normal signed JWT can decode its header and payload.
- A signed JWT's signature is not a separately decoded data section.
- A JWT can also be encrypted using JWE, which is different from a signed JWS.

**Never put passwords, secrets, private keys or sensitive personal information in an ordinary JWT payload.**

## **2. How JWT authentication works**

[Handling JWT Access and Refresh Token using Axios in React App](https://images.openai.com/static-rsc-4/tVQvrbNmSuw8Poj4-dg3abiYyDwfvuxYbAsxU4gjNKeQTp21XcaS7iaO4MRs-Wd6-SONPlnOJmhBw1P_OhoWbeajC3jXgQWisqvCMt0ls-JF6ZDnSR4kEKvt3RIOa7uAOQUjlrb1F-4Z8RjF5lJ_1d8oKBAWavUBFEmEsVddVzI?purpose=inline)

[blog.theashishmaurya.me](https://blog.theashishmaurya.me/handling-jwt-access-and-refresh-token-using-axios-in-react-app?utm_source=chatgpt.com)

A typical architecture:

```plaintext
              React Application
                     |
                     | Login credentials
                     v
              Node.js Backend
                     |
                     v
             Validate Credentials
                     |
                     v
              Create Tokens
                /        \
               /          \
       Access Token    Refresh Token
          Short-lived     Longer-lived
               |              |
               v              v
       API Authorization   HttpOnly Cookie
               |
               v
         Protected APIs
               |
               v
        Verify JWT Claims
               |
               v
        Check Authorization
               |
               v
          Return Response
```

The backend should verify the token on every protected request, then independently check whether the authenticated user is allowed to perform the requested operation.

## **3. Access token vs refresh token**

This is one of the most important production authentication concepts.

| Feature    | Access token                            | Refresh token                       |
| ---------- | --------------------------------------- | ----------------------------------- |
| Purpose    | Access protected APIs                   | Obtain a new access token           |
| Lifetime   | Short                                   | Longer                              |
| Sent to    | API authorization                       | Refresh endpoint                    |
| Storage    | Prefer in-memory in browser             | Secure HttpOnly cookie              |
| Revocation | Usually short expiry; optional denylist | Server-side rotation and revocation |

A common architecture is:

- Access token: short-lived signed JWT.
- Refresh token: random, opaque value stored as a hash on the backend.
- Refresh token delivered through a `Secure`, `HttpOnly` cookie.
- Backend tracks refresh-token families and detects reuse.

Why use an opaque refresh token instead of another JWT?

Because the backend needs to manage its lifecycle anyway. An opaque random token is simpler to rotate and revoke.

## **4. Where should React store JWTs?**

Three common choices:

| Storage         | JavaScript access           | Main concern                            |
| --------------- | --------------------------- | --------------------------------------- |
| localStorage    | Yes                         | Persistent token exposure if XSS occurs |
| sessionStorage  | Yes                         | Still exposed to XSS                    |
| HttpOnly cookie | No direct JavaScript access | CSRF protection required                |

A common production design:

```plaintext
React
  |
  | Access token in memory
  |
  | API request: Authorization: Bearer ...
  v
Node.js API

Browser
  |
  | Refresh token in HttpOnly cookie
  v
Node.js refresh endpoint
```

An HttpOnly cookie prevents JavaScript from directly reading the cookie. It does not prevent injected JavaScript from making authenticated requests through the browser.

Also, cookie authentication requires appropriate CSRF protection.

## **5. JWT signing algorithms**

Your table covers the main algorithms. Here's the practical difference.

| Algorithm | Signing         | Verification       |
| --------- | --------------- | ------------------ |
| HS256     | Shared secret   | Same shared secret |
| RS256     | Private RSA key | Public RSA key     |
| ES256     | Private EC key  | Public EC key      |

### **HS256 — Symmetric signing**

```plaintext
          Shared Secret
           /        \
          /          \
     Backend A     Backend B
       Sign          Verify
```

Both signing and verification systems need the same secret.

Useful when a single trusted service issues and verifies tokens.

### **RS256 — Asymmetric signing**

```plaintext
Identity Service
      |
      | Private key
      v
   Sign JWT
      |
      v
  Signed JWT
      |
      v
  API Services
      |
      | Public key
      v
  Verify JWT
```

Useful when multiple services need to verify tokens but should not be able to issue them.

**Senior-level takeaway:** Algorithm choice is an architecture and key-management decision, not simply a performance decision.

Never let the token header freely choose an algorithm accepted by your application. Configure an explicit algorithm allowlist.

## **6. JWT validation — What must the backend check?**

Decoding a JWT is not validation.

A secure verification process should include:

1. Token structure and supported token format.
2. Signature verification using a trusted key.
3. Explicit algorithm allowlist.
4. Expiration (`exp`).
5. Not-before (`nbf`), if used.
6. Issuer (`iss`).
7. Audience (`aud`).
8. Expected token type and purpose.
9. Application authorization.

Example:

```javascript
const payload = jwt.verify(token, publicKey, {
  algorithms: ["RS256"],
  issuer: "https://auth.example.com",
  audience: "my-api",
});
```

If the token has a valid signature but an incorrect audience, reject it.

Why?

A token issued for one application or service must not automatically be accepted by another.

Also, the registered claims in JWT are not all mandatory by the standard. Your application should define which claims it requires and enforce them.

## **7. Node.js implementation — Issue and verify an access token**

Install:

```bash
npm install express jsonwebtoken cookie-parser
npm install -D @types/jsonwebtoken @types/express
```

### **Create an access token**

```javascript
import jwt from "jsonwebtoken";

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;

export function createAccessToken(user) {
  return jwt.sign(
    {
      role: user.role,
    },
    ACCESS_TOKEN_SECRET,
    {
      algorithm: "HS256",
      subject: String(user.id),
      issuer: "my-auth-service",
      audience: "my-api",
      expiresIn: "10m",
    },
  );
}
```

The secret should be a strong, randomly generated secret held in a secure server-side secret manager or environment configuration, not committed to source control.

### **Authentication middleware**

```javascript
import jwt from "jsonwebtoken";

function authenticate(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authentication required",
    });
  }

  const token = authorization.slice(7);

  try {
    const payload = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, {
      algorithms: ["HS256"],
      issuer: "my-auth-service",
      audience: "my-api",
    });

    req.user = {
      id: payload.sub,
      role: payload.role,
    };

    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
}
```

### **Protected route**

```javascript
app.get("/api/profile", authenticate, (req, res) => {
  res.json({
    userId: req.user.id,
    message: "Protected profile",
  });
});
```

Notice that authentication and authorization are different.

`authenticate` establishes who the caller is. A separate authorization check must establish whether they can access a particular resource.

## **8. Refresh token rotation — Production authentication**

Suppose an access token expires while the user is working.

You don't necessarily want to send them back to the login page.

Instead:

```plaintext
React Application
      |
      | API request
      v
Node.js API
      |
      | 401 Access token expired
      v
React calls /auth/refresh
      |
      | Refresh cookie automatically sent
      v
Node.js validates refresh token
      |
      | Rotate refresh token
      v
New access token + new refresh cookie
      |
      v
React retries original API request
```

### **Important refresh-token rules**

- Store refresh tokens server-side as hashes.
- Rotate the refresh token after successful use.
- Invalidate the previous refresh token.
- Detect reuse of an already-rotated token.
- Revoke the token family when reuse indicates possible theft.
- Expire refresh sessions and support logout.
- Protect the refresh endpoint against CSRF.

A refresh token should not be accepted indefinitely just because its signature is valid.

### **React API request example**

```javascript
let accessToken = null;
let refreshPromise = null;

export function setAccessToken(token) {
  accessToken = token;
}

async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = fetch("/auth/refresh", {
      method: "POST",
      credentials: "include",
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Session expired");
        }

        const data = await response.json();

        accessToken = data.accessToken;

        return accessToken;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

export async function apiFetch(url, options = {}) {
  const sendRequest = () =>
    fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${accessToken}`,
      },
    });

  let response = await sendRequest();

  if (response.status === 401) {
    const token = await refreshAccessToken();

    if (!token) {
      throw new Error("Authentication required");
    }

    response = await sendRequest();
  }

  return response;
}
```

This illustrates the single-flight refresh pattern: multiple simultaneous failed requests share one refresh operation.

For production, also handle:

- Retry only once; never create an infinite refresh loop.
- Distinguish expired access tokens from other authentication failures.
- Preserve the original request body safely.
- Don't automatically retry non-idempotent operations without an appropriate idempotency strategy.
- Coordinate refresh across browser tabs, because refresh-token rotation can cause races between tabs.
- On refresh failure, clear authentication state and require login.

## **9. JWT security — XSS, CSRF and cookies**

These are frequently confused in interviews.

| Threat      | What happens                                                 | Protection                                                            |
| ----------- | ------------------------------------------------------------ | --------------------------------------------------------------------- |
| XSS         | Attacker-controlled JavaScript executes in your page         | Output encoding, sanitization, CSP                                    |
| CSRF        | Browser sends authenticated cookies with an unwanted request | SameSite, CSRF tokens, Origin validation                              |
| Token theft | Attacker obtains a usable token                              | Secure storage, short expiry, rotation                                |
| Replay      | A stolen token is reused                                     | Expiry, rotation, revocation and sender constraints where appropriate |
| IDOR        | User accesses another user's resource                        | Backend resource-level authorization                                  |

### **Cookie configuration**

A refresh cookie might be configured like this:

```javascript
res.cookie("refreshToken", refreshToken, {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000,
});
```

The exact `SameSite` setting depends on your frontend/backend deployment and whether requests are same-site or cross-site.

For genuinely cross-site cookie use, `SameSite=None; Secure` is generally needed, along with explicit CSRF protection.

For a React app at `app.example.com` and API at `api.example.com`:

```javascript
fetch("https://api.example.com/auth/refresh", {
  method: "POST",
  credentials: "include",
});
```

The API must also configure CORS with the exact frontend origin and `Access-Control-Allow-Credentials: true`. CORS itself is not CSRF protection.

## **10. Authentication vs authorization**

Consider a banking application.

A user has a valid token:

```json
{
  "sub": "user-123",
  "role": "user"
}
```

They request:

```http
GET /api/accounts/account-999
Authorization: Bearer <token>
```

A valid token does not mean the user owns `account-999`.

The backend must check resource ownership:

```javascript
app.get("/api/accounts/:accountId", authenticate, async (req, res) => {
  const account = await db.account.findFirst({
    where: {
      id: req.params.accountId,
      ownerId: req.user.id,
    },
  });

  if (!account) {
    return res.status(404).json({
      message: "Account not found",
    });
  }

  res.json(account);
});
```

This prevents a user from changing an ID in the URL and accessing someone else's account.

**Never rely on frontend route guards or JWT role claims alone for resource authorization.**

## **11. Logout — Why JWT makes it more complicated**

With traditional server-side sessions, logout can invalidate the session centrally.

With a purely stateless access JWT, the server normally accepts it until it expires.

A production logout flow might be:

1. Revoke the refresh-token family in the database.
2. Clear the refresh cookie.
3. Clear the access token from React memory.
4. Optionally invalidate access tokens through a denylist or session-version check when immediate revocation is required.

```javascript
res.clearCookie("refreshToken", {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/auth",
});
```

Cookie-clearing attributes should match the original cookie's relevant scope.

Also, clear authentication state in other open tabs, for example using `BroadcastChannel`. The backend must still enforce the revocation.

## **12. JWT vs Session — Which should you choose?**

Your original comparison needs one important correction: JWT does not automatically make an application faster or more scalable.

| Feature                      | JWT                                        | Server-side session                               |
| ---------------------------- | ------------------------------------------ | ------------------------------------------------- |
| Authentication state         | Signed claims                              | Session record                                    |
| Server-side storage          | Not required for basic access validation   | Required                                          |
| Revocation                   | More involved                              | Usually straightforward                           |
| Token size                   | Usually larger                             | Small session identifier                          |
| Multiple services            | Can verify using trusted keys              | Need shared session access or an identity service |
| Immediate permission changes | Requires additional checks or short expiry | Easier with centralized session state             |
| Stateless operation          | Possible                                   | Not by default                                    |

### **When to use JWT**

- Multiple services need to verify access tokens.
- You need signed claims between trusted services.
- A centralized identity provider issues tokens.
- Short-lived API access tokens fit the architecture.

### **When to use sessions**

- Traditional web applications.
- Centralized login and logout control.
- Immediate session revocation matters.
- You want server-controlled authentication state.

A session-based system can scale horizontally using a shared session store such as Redis. JWT is not automatically superior.

## **13. Senior-level JWT interview scenarios**

Try these as practical interview questions.

**JWT interview practice**

10/10 revealed

**1. A JWT signature is valid, but the audience is incorrect. Should the API accept it?**

No. Validate the expected audience. A valid signature only establishes integrity and trusted signing; it does not establish that the token was issued for this API.

Hide answer

**2. A user's role changes from admin to user, but their JWT still contains admin. What happens?**

The old claim remains until token expiry unless the API performs a current authorization lookup, checks a permission/session version, or uses revocation. Short-lived access tokens reduce the exposure window.

Hide answer

**3. Five API requests return 401 simultaneously. How do you refresh the token?**

Use a single-flight refresh promise so all requests share one refresh call. Retry each eligible original request once, and handle refresh failure centrally.

Hide answer

**4. The refresh token is stolen and used after rotation. What should happen?**

Detect reuse of the old token, revoke its token family or session, record a security event, and require fresh authentication.

Hide answer

**5. A user changes accountId in the request URL. Is JWT validation sufficient?**

No. Verify the user's permission and ownership of that specific account on the backend.

Hide answer

**6. Can HttpOnly cookies prevent XSS?**

No. They prevent JavaScript from reading the cookie, but injected JavaScript can still make authenticated requests through the browser.

Hide answer

**7. Why is localStorage risky for access tokens?**

Any JavaScript executing in the origin can read it. An XSS vulnerability can expose the token.

Hide answer

**8. Can you immediately revoke a stateless JWT?**

Not without adding server-side state or another enforcement mechanism, such as a denylist, token version check or session lookup.

Hide answer

**9. Why should a JWT include iss and aud?**

They establish the expected issuer and intended recipient, preventing acceptance of tokens from an untrusted issuer or intended for another service.

Hide answer

**10. Can the frontend decide whether a user is an admin based on the JWT?**

It can use claims to control presentation, but the backend must independently enforce every privileged operation.

Hide answer

Hide all answers

## **Final revision**

Remember these distinctions:

1. JWT is a token format, not an authentication architecture.
2. Base64URL encoding is not encryption.
3. Signature verification does not replace issuer, audience and expiry validation.
4. Authentication is different from authorization.
5. HttpOnly prevents direct JavaScript cookie access, not authenticated requests from injected scripts.
6. Refresh-token rotation needs server-side lifecycle management.
7. Logout and immediate revocation require more than deleting a token from React memory.
8. JWT does not automatically outperform server-side sessions.

**A strong production architecture for a React + Node.js application:** short-lived access JWT held in memory, refresh token in a Secure HttpOnly cookie, refresh-token rotation and server-side revocation, CSRF protection, and backend resource-level authorization.
