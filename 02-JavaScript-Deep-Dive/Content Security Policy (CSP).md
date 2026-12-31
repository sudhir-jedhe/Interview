# **Content Security Policy (CSP) — Complete Senior-Level Guide**

CSP is one of the most important browser security mechanisms for protecting React and JavaScript applications against XSS, clickjacking, malicious resource loading, and mixed content.

The key concept:

**CSP tells the browser which resources and operations are permitted by your application.**

It is a defense-in-depth mechanism. It does not replace input validation, output encoding, or HTML sanitization.

## **1. How CSP works**

CSP is generally delivered through an HTTP response header.

```http
Content-Security-Policy: default-src 'self'; img-src 'self' https://cdn.example.com
```

The browser receives this policy and enforces its restrictions.

**CSP execution flow**

**Web server**

Sends HTML + CSP response header

**Browser**

Parses and applies CSP directives

**Allowed**

Trusted resources load

**Blocked**

Violations are reported

There are two main delivery approaches:

1. HTTP response header — recommended for production.
2. HTML meta element — useful in limited static hosting scenarios, but does not support every CSP feature. For example, `frame-ancestors` and Report-Only policies cannot be configured through meta.

## **2. Important CSP directives**

| Directive                   | Purpose                                             |
| --------------------------- | --------------------------------------------------- |
| `default-src`               | Fallback resource policy                            |
| `script-src`                | JavaScript sources                                  |
| `script-src-elem`           | Script elements                                     |
| `script-src-attr`           | Inline event-handler attributes                     |
| `style-src`                 | CSS sources                                         |
| `img-src`                   | Image sources                                       |
| `font-src`                  | Font sources                                        |
| `connect-src`               | Fetch, XHR, WebSocket and similar connections       |
| `media-src`                 | Audio and video                                     |
| `object-src`                | Plugin resources                                    |
| `frame-src`                 | Frames loaded by your page                          |
| `frame-ancestors`           | Who can embed your page                             |
| `base-uri`                  | Permitted base URLs                                 |
| `form-action`               | Permitted form submission destinations              |
| `upgrade-insecure-requests` | Upgrades eligible HTTP requests to HTTPS            |
| `require-trusted-types-for` | Enforces Trusted Types at supported injection sinks |
| `trusted-types`             | Restricts permitted Trusted Types policy names      |

### **Example**

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  style-src 'self';
  img-src 'self' https://cdn.example.com;
  font-src 'self';
  connect-src 'self' https://api.example.com;
  object-src 'none';
  base-uri 'self';
  frame-ancestors 'none';
```

Important: `default-src` is a fallback, not a universal restriction. Some directives, such as `frame-ancestors`, `form-action`, and `base-uri`, do not fall back to it.

## **3. How CSP prevents XSS**

Suppose an attacker-controlled value gets inserted into a page.

Common injection patterns include:

- External malicious script.
- Inline JavaScript.
- Inline event handlers.
- `javascript:` URLs.
- Dangerous execution APIs such as `eval()`.

CSP provides an additional layer of protection.

### **Example: external script**

```html
<script src="https://evil.example.com/hacker.js"></script>
```

Policy:

```http
Content-Security-Policy: script-src 'self'
```

The browser blocks the external script because it does not come from the permitted origin.

### **Example: inline script**

```html
<script>
  console.log("Inline script");
</script>
```

Policy:

```http
Content-Security-Policy: script-src 'self'
```

The browser blocks this inline script.

### **Example: inline event handler**

```html
<button onclick="doSomething()">Click</button>
```

A strict `script-src` policy without an inline allowance blocks this handler.

Prefer:

```javascript
document.querySelector("#submit").addEventListener("click", doSomething);
```

### **Example: eval**

```javascript
eval("console.log('hello')");
```

A policy without `'unsafe-eval'` blocks `eval()` and related string-to-code execution mechanisms.

**Interview point:** CSP reduces the impact of XSS, but it cannot make unsafe application code safe by itself.

## **4. Controlling resource loading**

CSP uses source expressions to decide which resources can load.

### **Common source expressions**

| Expression      | Meaning                                |
| --------------- | -------------------------------------- |
| `'self'`        | Same origin                            |
| `'none'`        | Block all resources for that directive |
| `https:`        | HTTPS resources                        |
| `example.com`   | Resources from specified host          |
| `*.example.com` | Resources from matching subdomains     |
| `'nonce-...'`   | Resource with matching nonce           |
| `'sha256-...'`  | Resource matching an approved hash     |

For example:

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  img-src 'self' https:;
  connect-src 'self' https://api.example.com;
  object-src 'none';
```

This means:

- Scripts must be same-origin.
- Images can be same-origin or HTTPS.
- Network connections can go to the application or specified API.
- Plugin-based embedded resources are blocked.

**Important:** `'none'` should be used alone in a directive. If combined with other source expressions, it is ignored.

### `default-src`**&#x20;versus specific directives**

```http
Content-Security-Policy:
  default-src 'self';
  img-src https://images.example.com;
```

Images can load from `images.example.com`, even though `default-src` is `'self'`.

The more specific `img-src` overrides the fallback for images.

## **5. Nonce-based CSP**

A nonce is a random, unpredictable value generated by the server for each HTML response.

The server includes the nonce in:

1. The CSP response header.
2. The script elements it intentionally authorizes.

### **Express implementation**

```javascript
import express from "express";
import crypto from "node:crypto";

const app = express();

app.get("/", (req, res) => {
  const nonce = crypto.randomBytes(32).toString("base64");

  res.setHeader("Cache-Control", "private");

  res.setHeader(
    "Content-Security-Policy",
    [
      `default-src 'self'`,
      `script-src 'self' 'nonce-${nonce}'`,
      `object-src 'none'`,
      `base-uri 'none'`,
      `frame-ancestors 'none'`,
    ].join("; "),
  );

  res.send(`
    <!doctype html>
    <html>
      <head>
        <title>CSP Demo</title>
        <script nonce="${nonce}" src="/assets/main.js"></script>
      </head>
      <body>
        <h1>CSP enabled</h1>

        <script nonce="${nonce}">
          console.log("Authorized inline script");
        </script>
      </body>
    </html>
  `);
});

app.listen(3000);
```

### **What happens?**

**Nonce validation**

CSP nonce

abc123

Script nonce

abc123

Browser allows the script.

If an injected script doesn't have the matching nonce, the browser blocks it.

### **Senior-level considerations**

- Generate a cryptographically secure nonce for every HTML response.
- Never reuse a nonce across responses.
- Never allow user input to determine a nonce.
- Only add nonces to scripts intentionally generated by your application.
- Be careful with CDNs and shared caches: cached HTML and CSP headers must not reuse a nonce across users.
- Use `Cache-Control: private` where appropriate for nonce-bearing HTML responses.

A nonce is not a substitute for sanitization. If an attacker can inject markup and somehow obtain or reuse a valid nonce, the policy may be bypassed.

## **6. Hash-based CSP**

Hash-based CSP allows scripts whose content matches an approved cryptographic hash.

Supported algorithms include:

- SHA-256
- SHA-384
- SHA-512

### **Generate a SHA-256 hash**

```javascript
import crypto from "node:crypto";

const script = `console.log("Hello CSP");`;

const hash = crypto.createHash("sha256").update(script).digest("base64");

console.log(`sha256-${hash}`);
```

### **Use it in CSP**

```http
Content-Security-Policy:
  script-src 'sha256-YOUR_BASE64_HASH';
  object-src 'none';
  base-uri 'none';
```

HTML:

```html
<script>
  console.log("Hello CSP");
</script>
```

The browser calculates the hash of the script and compares it against the policy.

For external scripts, Subresource Integrity must also be used with the matching hash.

```html
<script src="/assets/main.js" integrity="sha256-BASE64_HASH"></script>
```

### **Nonce versus hash**

| Feature              | Nonce                           | Hash                       |
| -------------------- | ------------------------------- | -------------------------- |
| Value                | Random per response             | Based on content           |
| Changes per response | Yes                             | No, unless content changes |
| Dynamic HTML         | Suitable                        | Less convenient            |
| Static applications  | Requires nonce injection        | Often suitable             |
| Script modification  | Nonce remains valid if reissued | Hash must be recalculated  |

**Interview answer:** Use nonces when your server dynamically generates HTML. Use hashes when script content is static and can be reliably versioned.

## **7. Strict CSP**

A Strict CSP uses nonce-based or hash-based script authorization instead of relying primarily on a list of trusted script domains.

Example:

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'nonce-RANDOM_VALUE' 'strict-dynamic';
  object-src 'none';
  base-uri 'none';
  frame-ancestors 'none';
```

### **Why is strict CSP preferred?**

Consider:

```http
script-src 'self' https://trusted-cdn.example.com
```

If a trusted CDN hosts a vulnerable script or allows unsafe content, simply trusting that domain may be insufficient.

A strict CSP authorizes scripts through their nonce or hash rather than assuming every script from an allowed domain is safe.

### `strict-dynamic`

This keyword allows a nonce- or hash-authorized script to load additional scripts dynamically.

Example:

```javascript
const script = document.createElement("script");

script.src = "/assets/secondary.js";

document.head.appendChild(script);
```

If this operation is performed by an authorized script, `strict-dynamic` can allow the dynamically loaded script without requiring its own nonce or hash.

**Security trade-off:** Trust is delegated to the authorized script. If that script constructs script URLs from untrusted input, the policy can become unsafe.

Do not add `strict-dynamic` without reviewing how trusted scripts load other scripts.

## **8. Disable unsafe inline JavaScript and eval**

Two CSP keywords deserve special attention.

Avoid in production

```http
script-src 'self' 'unsafe-inline' 'unsafe-eval'
```

### `'unsafe-inline'`

Allows inline scripts and event-handler attributes in applicable contexts.

Avoid this:

```html
<button onclick="saveData()">Save</button>
```

Use:

```javascript
button.addEventListener("click", saveData);
```

### `'unsafe-eval'`

Allows APIs that compile or execute strings as code, including:

```javascript
eval("console.log('hello')");

new Function("return 10")();

setTimeout("console.log('hello')", 1000);
```

Replace dynamic code execution with ordinary functions and explicit data structures.

### **What about development tools?**

Some development servers, debugging tools, and older dependencies may require capabilities that production CSP blocks.

Keep development and production policies separate. Do not weaken production security just to accommodate a development dependency.

## **9. Clickjacking protection**

Clickjacking happens when another website embeds your page and tricks a user into interacting with content they did not intend to use.

Use:

```http
Content-Security-Policy: frame-ancestors 'none'
```

This prevents other pages from embedding your application.

If you need to allow your own application to embed a page:

```http
Content-Security-Policy: frame-ancestors 'self'
```

If a trusted partner must embed it:

```http
Content-Security-Policy:
  frame-ancestors 'self' https://partner.example.com;
```

`frame-ancestors` is a more flexible replacement for the older `X-Frame-Options` header.

Remember the distinction:

| Directive         | Controls                        |
| ----------------- | ------------------------------- |
| `frame-src`       | Which frames your page can load |
| `frame-ancestors` | Which pages can embed your page |

## **10. Upgrade insecure requests**

Suppose your application is served over HTTPS but contains:

```html
<img src="http://example.com/image.png" />
```

This can create mixed-content problems.

You can use:

```http
Content-Security-Policy: upgrade-insecure-requests
```

The browser upgrades eligible insecure resource URLs to HTTPS.

However, the best solution is to fix the actual HTTP URLs.

Also configure HSTS:

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

HSTS and `upgrade-insecure-requests` have different purposes:

- CSP upgrade directive upgrades eligible requests made by a document.
- HSTS tells browsers to use HTTPS for future connections to the protected host.

Do not enable `includeSubDomains` until all affected subdomains support HTTPS.

## **11. Trusted Types integration with CSP**

This connects directly to the previous DOM XSS exercise.

Trusted Types protects supported injection sinks such as:

```javascript
element.innerHTML = userInput;
```

Use these two CSP directives:

```http
require-trusted-types-for 'script';
trusted-types app-html;
```

Example complete policy:

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  object-src 'none';
  base-uri 'self';
  require-trusted-types-for 'script';
  trusted-types app-html;
```

The two directives have different responsibilities:

| Directive                            | Responsibility                                          |
| ------------------------------------ | ------------------------------------------------------- |
| `require-trusted-types-for 'script'` | Requires trusted values at supported injection sinks    |
| `trusted-types app-html`             | Restricts which policy names the application can create |

A policy can still be badly implemented. The browser cannot determine whether your sanitization logic is actually secure.

For rich HTML, use DOMPurify. For plain text, prefer `textContent` or React JSX.

## **12. CSP Report-Only mode**

Deploying a strict CSP immediately can break an existing application.

For example, your application might depend on:

- Inline scripts.
- Third-party analytics.
- External fonts.
- Payment-provider scripts.
- WebSocket connections.
- Dynamically loaded scripts.

Use Report-Only first.

### **Report-Only header**

```http
Content-Security-Policy-Report-Only:
  default-src 'self';
  script-src 'self';
  object-src 'none';
  base-uri 'self';
  report-uri /csp-report;
```

The browser reports policy violations but does not block resources because of this Report-Only policy.

### **Enforced versus Report-Only**

| Feature                        | Enforced CSP       | Report-Only CSP    |
| ------------------------------ | ------------------ | ------------------ |
| Blocks violating resource      | Yes                | No                 |
| Reports violations             | Yes, if configured | Yes, if configured |
| Suitable for initial migration | Not usually        | Yes                |
| Production enforcement         | Yes                | No                 |

You can send both headers simultaneously:

```http
Content-Security-Policy: default-src 'self'; object-src 'none'

Content-Security-Policy-Report-Only: default-src 'self'; script-src 'nonce-NEW_NONCE'; object-src 'none'
```

The first policy is enforced. The second is monitored.

Important: A Report-Only policy cannot be delivered through a meta element.

## **13. Violation reporting with Reporting API**

The modern approach uses `Reporting-Endpoints` and `report-to`.

### **Step 1: Configure reporting endpoint**

```http
Reporting-Endpoints:
  csp-endpoint="https://example.com/csp-reports"
```

### **Step 2: Reference it from CSP**

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  object-src 'none';
  report-to csp-endpoint;
```

For compatibility with browsers that still use the older reporting mechanism, you can also configure `report-uri`:

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  object-src 'none';
  report-to csp-endpoint;
  report-uri /csp-reports;
```

### **Step 3: Create an Express endpoint**

```javascript
import express from "express";

const app = express();

app.use(
  "/csp-reports",
  express.raw({
    type: ["application/reports+json", "application/csp-report"],
    limit: "100kb",
  }),
);

app.post("/csp-reports", (req, res) => {
  try {
    const report = JSON.parse(req.body.toString());

    console.log("CSP report:", report);

    // Production:
    // Store validated, normalized reports in a monitoring system.
  } catch {
    console.error("Invalid CSP report");
  }

  res.sendStatus(204);
});
```

The Reporting API generally sends `application/reports+json`. Older `report-uri` reports use `application/csp-report`.

Browsers may batch reports, so the modern Reporting API payload can be an array.

### **Step 4: Understand a violation**

A report may contain:

```json
{
  "type": "csp-violation",
  "body": {
    "blockedURL": "inline",
    "effectiveDirective": "script-src-elem",
    "disposition": "report",
    "documentURL": "https://example.com/dashboard",
    "sourceFile": "https://example.com/dashboard",
    "lineNumber": 121
  }
}
```

Important fields:

| Field                | Meaning                                       |
| -------------------- | --------------------------------------------- |
| `blockedURL`         | Resource that was blocked or would be blocked |
| `effectiveDirective` | Directive responsible                         |
| `disposition`        | `enforce` or `report`                         |
| `documentURL`        | Page where violation occurred                 |
| `sourceFile`         | Source file associated with violation         |
| `lineNumber`         | Approximate source line                       |

### **How to investigate**

1. Identify the violated directive.
2. Locate the affected component or script.
3. Determine whether the resource is legitimate.
4. If legitimate, update the policy narrowly.
5. If unexpected, investigate the source and data flow.
6. Test again in Report-Only.
7. Enforce after resolving legitimate violations.

Never automatically whitelist every reported domain. Some violations are caused by attacks, browser extensions, or unexpected third-party code.

## **14. Monitoring scripts with hash reporting**

CSP supports script hash reporting through:

- `'report-sha256'`
- `'report-sha384'`
- `'report-sha512'`

Example:

```http
Reporting-Endpoints:
  csp-endpoint="https://example.com/reports"

Content-Security-Policy:
  script-src 'self' 'report-sha256';
  report-to csp-endpoint;
```

This allows same-origin scripts and requests hash reports for scripts the document loads.

### **Why is this useful?**

Suppose your application loads:

```plaintext
/assets/main.js
/assets/vendor.js
/assets/analytics.js
```

You can monitor the script URLs and hashes.

If the contents of an external script unexpectedly change, its hash changes too.

This can help identify:

- Unexpected third-party script modifications.
- Supply-chain security problems.
- Changes in scripts loaded by the application.
- Unapproved external script dependencies.

A hash report is not a violation report. It records script information without deciding whether the script is permitted.

| Report type     | Purpose                   |
| --------------- | ------------------------- |
| `csp-violation` | Reports policy violations |
| `csp-hash`      | Reports script hashes     |

Cross-origin scripts need appropriate CORS configuration and `crossorigin` for their content hash to be available in the report.

## **15. Complete React + Node.js CSP implementation**

Let's put the concepts together.

### **Architecture**

```plaintext
React Application
       |
       v
Node.js / Express Server
       |
       +---- Generate nonce
       |
       +---- Set CSP headers
       |
       +---- Serve HTML
       |
       v
Browser
       |
       +---- Enforce script-src
       |
       +---- Enforce Trusted Types
       |
       +---- Restrict resource loading
       |
       +---- Report violations
       |
       v
CSP Monitoring Endpoint
```

### **Express middleware**

```javascript
import crypto from "node:crypto";

function securityHeaders(req, res, next) {
  const nonce = crypto.randomBytes(32).toString("base64");

  res.locals.nonce = nonce;

  const directives = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}'`,
    "style-src 'self'",
    "img-src 'self' data: https:",
    "font-src 'self'",
    "connect-src 'self' https://api.example.com",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    "require-trusted-types-for 'script'",
    "trusted-types app-html dompurify",
    "upgrade-insecure-requests",
    "report-uri /csp-reports",
  ];

  res.setHeader("Content-Security-Policy", directives.join("; "));

  res.setHeader("Cache-Control", "private");

  next();
}
```

Register it before the route that serves the HTML:

```javascript
app.use(securityHeaders);
```

The nonce must also be injected into the intended script elements by the HTML rendering layer.

**Important React deployment detail:** A normal static Vite build produces static HTML. Adding a nonce to the response header alone does not automatically add it to the generated script tags. You need an SSR/template/edge rendering strategy that inserts the same nonce into the authorized HTML script elements. Alternatively, use a hash-based policy for static assets.

Also, the example is a starting policy, not a drop-in universal configuration. Check actual resource requirements, third-party dependencies, and DOMPurify policy creation behavior before enforcement.

## **16. CSP testing in Chrome DevTools**

[javascript - Why is this simple app throwing this error? - Stack Overflow](https://images.openai.com/static-rsc-4/d_3ylmeXD2yU6KzHKo-sjuhOoa1IYsgTVG6JmytcfklS_Uf09G3POtfdMbDSGySMNkARFTo9olbp4_XC8VfR2vZaF-GPJ4rESe8nMeovI6fVT2Z7pD9_BitvFVs_KtVBm2gkofVYF_kTDz4YZ2K0lCa3vaLXW2OMGeYgpx9dbVc?purpose=inline)

[How to Implement Content Security Policy in Rails](https://images.openai.com/static-rsc-4/2gcf0VlQfeRheRt4qGi99ay0IQUXEJzPyhGFhzxegb2QQ2V8oySjVRPlGwKKFV2nUt4DXzaxjdBckz2yIzeiFtQVbeaOWxMXCcWc1oIVi2Ax6mwqfat6or3iLgvf_0RoFFiv3ZBH2dqlfqi5KKrNbzikyHADOXWEF2mOoZnIqjw?purpose=inline)

[What's new in DevTools (Chrome 121)  |  Blog  |  Chrome for Developers](https://images.openai.com/static-rsc-4/b3GKS4_3uBAg050aasgoRsQbq0OH4Q99y00Ng4veko8IEP1IPbZEoVmx-W_vFfZxSFp7UFZlw0IjgpED5HRs0s4u7P1XLNwHcqVFG-Dkfzb7Mt5_T8QE8NVbv1IqHhxjSw4IX0qXUwqPVLWuAvdak11bBMHV2RW-E8eDoFFxcM0?purpose=inline)

10

### **Testing procedure**

1. Open your React application.
2. Open Chrome DevTools.
3. Select Network.
4. Reload the page.
5. Select the document request.
6. Inspect Response Headers.
7. Verify the CSP header.
8. Open Console.
9. Test an intentionally unauthorized script in a local test page.
10. Check the resulting CSP violation.

### **Common errors**

| Error                            | Likely cause                             |
| -------------------------------- | ---------------------------------------- |
| Refused to load script           | `script-src` restriction                 |
| Refused to execute inline script | Missing nonce/hash                       |
| Refused to connect               | `connect-src` restriction                |
| Refused to frame                 | `frame-ancestors` or `frame-src`         |
| Trusted Types violation          | Ordinary string passed to protected sink |
| Refused to evaluate string       | `unsafe-eval` not allowed                |

## **17. Practical interview exercises**

Use these exercises to demonstrate CSP implementation skills.

**CSP practical checklist**

# **0/15**

Configure default-src and script-src in Express.

Block an external malicious script.

Block inline JavaScript and event handlers.

Generate a cryptographically secure nonce per response.

Implement hash-based script authorization.

Configure strict-dynamic and explain its security trade-offs.

Implement frame-ancestors to prevent clickjacking.

Configure upgrade-insecure-requests and HSTS.

Enable Trusted Types through CSP.

Configure CSP Report-Only mode.

Build an Express violation-report endpoint.

Implement Reporting-Endpoints and report-to.

Monitor script hashes using report-sha256.

Migrate a React application from an allowlist CSP to a strict CSP.

Write automated browser tests for CSP enforcement.

Reset checklist

## **18. Senior-level scenario-based interview questions**

**Scenario 1: Your React application uses Google Analytics, a payment gateway, and multiple third-party scripts. How would you design CSP?**

Expected answer:

- Prefer nonce-based or hash-based strict CSP.
- Review third-party scripts and their dependencies.
- Use `strict-dynamic` only after assessing trust delegation.
- Restrict `connect-src`, `frame-src`, and other resource directives.
- Monitor violations before enforcement.

**Scenario 2: Your production application breaks after enabling CSP. What do you do?**

Expected answer:

- Inspect violation reports.
- Identify the exact directive.
- Determine whether the resource is legitimate.
- Fix inline scripts, unsafe dependencies, or resource configuration.
- Avoid adding `'unsafe-inline'` or broad wildcards as quick fixes.

**Scenario 3: Your application has 200&#x20;**`innerHTML`**&#x20;assignments. How do you migrate?**

Expected answer:

- Inventory and classify sinks.
- Replace text-only sinks with `textContent`.
- Sanitize necessary rich HTML with DOMPurify.
- Introduce named Trusted Types policies.
- Use Report-Only and gradually enforce.

**Scenario 4: A third-party analytics script dynamically loads another script. What happens with strict CSP?**

Expected answer:

Without `strict-dynamic`, the dynamically loaded script generally needs independent authorization.

With `strict-dynamic`, trust can propagate from the nonce- or hash-authorized script. This makes the loading chain important to audit.

**Scenario 5: An attacker injects an external script from an untrusted domain. How does CSP help?**

Expected answer:

`script-src` restricts script loading. A strict nonce/hash-based policy can block the injected script even if it is hosted on an otherwise reachable domain. CSP is defense in depth, not a substitute for fixing the injection vulnerability.

**Scenario 6: You have a static React SPA hosted on S3 and CloudFront. How do you implement CSP?**

Expected answer:

- Configure response headers through CloudFront or an appropriate hosting layer.
- Consider hash-based CSP for static scripts.
- Avoid assuming a static build can generate a fresh nonce per request.
- Verify script, style, API, font, and image requirements.
- Test the deployed response headers.

## **19. CSP versus other browser security mechanisms**

| Security mechanism | Main responsibility                         |
| ------------------ | ------------------------------------------- |
| CSP                | Restricts resources and execution           |
| Trusted Types      | Protects supported injection sinks          |
| DOMPurify          | Sanitizes untrusted HTML                    |
| CORS               | Controls cross-origin response access       |
| CSRF tokens        | Help prevent forged state-changing requests |
| HSTS               | Enforces HTTPS for future connections       |
| SRI                | Verifies fetched resource integrity         |
| X-Frame-Options    | Older clickjacking protection               |
| Permissions Policy | Controls access to browser features         |

These mechanisms complement one another; they are not interchangeable.

## **20. Final interview revision**

Remember these distinctions:

1. `default-src` is the fallback policy.
2. `script-src` controls script execution and loading.
3. Nonces are random and generated per response.
4. Hashes are based on script content.
5. Strict CSP uses nonces or hashes rather than relying only on domain allowlists.
6. `strict-dynamic` propagates trust to dynamically loaded scripts.
7. `frame-ancestors` prevents unauthorized embedding.
8. `upgrade-insecure-requests` helps address mixed content.
9. `require-trusted-types-for 'script'` enforces Trusted Types at supported sinks.
10. Report-Only monitors violations without blocking them.
11. Reporting API delivers CSP reports to configured endpoints.
12. Hash reporting helps monitor external scripts.

**The senior developer's approach:** Combine a strict CSP, Trusted Types, safe React rendering, server-side validation, secure dependency management, and automated browser tests. No single mechanism is sufficient on its own.

For the next practical step, build one complete React + TypeScript + Express project that demonstrates CSP nonces, Trusted Types, violation reporting, and automated security tests together.
