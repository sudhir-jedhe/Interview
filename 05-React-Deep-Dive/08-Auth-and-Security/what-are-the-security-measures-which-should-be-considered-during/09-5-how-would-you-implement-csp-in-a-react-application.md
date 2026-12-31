# **5. How would you implement CSP in a React application?**

CSP stands for Content Security Policy.

It is a browser security mechanism that controls which resources a webpage is allowed to load and execute.

It helps reduce XSS risks.

## **Example attack scenario**

An attacker injects a script into an application.

Without appropriate protection, the browser might execute the injected script.

CSP allows us to restrict script execution to trusted sources.

## **Step 1: Configure CSP**

For an Express application, use Helmet.

```javascript
import helmet from "helmet";

app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],

      scriptSrc: ["'self'"],

      styleSrc: ["'self'"],

      imgSrc: ["'self'", "data:", "https:"],

      connectSrc: ["'self'", "https://api.example.com"],

      fontSrc: ["'self'"],

      objectSrc: ["'none'"],

      baseUri: ["'self'"],

      frameAncestors: ["'none'"],
    },
  }),
);
```

## **Step 2: Understand important directives**

| Directive       | Purpose                            |
| --------------- | ---------------------------------- |
| default-src     | Default resource policy            |
| script-src      | Allowed JavaScript sources         |
| style-src       | Allowed CSS sources                |
| img-src         | Allowed image sources              |
| connect-src     | API, WebSocket, fetch destinations |
| font-src        | Allowed fonts                      |
| object-src      | Restricts plugins                  |
| frame-ancestors | Controls embedding in frames       |
| base-uri        | Restricts base URL manipulation    |

## **Step 3: Use nonce-based CSP for inline scripts when required**

A nonce is a cryptographically random value generated for a particular response.

```javascript
import crypto from "crypto";

app.use((req, res, next) => {
  res.locals.cspNonce = crypto.randomBytes(16).toString("base64");

  next();
});
```

The server must insert the same nonce into its CSP response header and the corresponding trusted script elements.

For example, the policy includes:

```plaintext
script-src 'self' 'nonce-RANDOM_VALUE'
```

Do not use a fixed nonce or `'unsafe-inline'` as a workaround.

### **React-specific considerations**

- Avoid unsafe HTML rendering.
- Avoid inline event handlers.
- Configure CSP for the actual Vite or Next.js build.
- Account for legitimate analytics and third-party scripts.
- Use CSP Report-Only mode before enforcing a new policy.
- Monitor CSP violation reports.

**Interview takeaway:** CSP is a defense-in-depth measure. It does not replace input validation, output encoding, or HTML sanitization.

