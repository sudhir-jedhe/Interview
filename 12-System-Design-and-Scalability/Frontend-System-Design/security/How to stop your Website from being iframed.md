# **How to stop your website from being loaded inside an iframe**

This is an important **web security interview question**, especially for banking, insurance and financial applications.

The main security risk is **Clickjacking**.

## **1. What is Clickjacking?**

Clickjacking is an attack where an attacker loads your legitimate website inside a hidden or transparent iframe on another website.

The attacker tricks users into clicking something they didn't intend to click.

**Example:**

Imagine your banking website has a button:

`Transfer ₹50,000`

An attacker embeds your banking website inside an invisible iframe and places a fake button such as "Claim Your Prize" over the actual transfer button.

The user thinks they are clicking the prize button, but they are actually interacting with your banking website.

[WSTG - v4.2 | OWASP Foundation](https://images.openai.com/static-rsc-4/cDwgtdapLTqyB3bqB1vZKQG8LeBjKcshE0Er6MfqdnlP62LKfD0gGxEc5QZsu1YvhfxauG7nfGSrRfGF84qpbKFTPcgWqz4kOcjfGh6GIOLbrjIckt9s-3FHYmiOePH0sj3-IRvcagMMleMEsYioiosVs6p8G_BUGWgnGnh0b7Q?purpose=inline)

[owasp.org](https://owasp.org/www-project-web-security-testing-guide/v42/4-Web_Application_Security_Testing/11-Client-side_Testing/09-Testing_for_Clickjacking?utm_source=chatgpt.com)

This attack is called **UI Redressing or Clickjacking**.

## **2. How do you prevent your website from being iframed?**

There are two primary HTTP security headers.

### **A. X-Frame-Options**

This header controls whether a browser is allowed to render your website inside a frame.

```http
X-Frame-Options: DENY
```

Options:

| Value        | Meaning                                                             |
| ------------ | ------------------------------------------------------------------- |
| `DENY`       | Website cannot be embedded in any frame.                            |
| `SAMEORIGIN` | Only pages from the same origin can embed it.                       |
| `ALLOW-FROM` | Legacy, obsolete and not supported by modern browsers consistently. |

For a banking application, if framing is not required:

```http
X-Frame-Options: DENY
```

### **B. Content-Security-Policy (CSP)**

CSP provides a modern and more flexible solution using the `frame-ancestors` directive.

Block all websites:

```http
Content-Security-Policy: frame-ancestors 'none';
```

Allow only your own origin:

```http
Content-Security-Policy: frame-ancestors 'self';
```

Allow specific trusted domains:

```http
Content-Security-Policy:
  frame-ancestors 'self' https://trusted.example.com;
```

| CSP directive   | Meaning                             |
| --------------- | ----------------------------------- |
| `'none'`        | Nobody can iframe your website.     |
| `'self'`        | Only your own origin can iframe it. |
| Specific domain | Only listed origins can embed it.   |

## **3. Implement it in a React application**

**Important:** React itself cannot reliably prevent a website from being embedded in an iframe. Configure the security headers on the server, CDN, reverse proxy, or hosting platform.

For example, with Express.js:

```javascript

const express = require("express");
const app = express();

app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "frame-ancestors 'none'"
  );

  res.setHeader("X-Frame-Options", "DENY");

  next();
});

app.listen(3000);

```

For a website that must allow same-origin framing, use:

```http
Content-Security-Policy: frame-ancestors 'self'
X-Frame-Options: SAMEORIGIN
```

**Note:** `frame-ancestors` is the modern, flexible control. `X-Frame-Options` is useful for older browser compatibility. Do not configure conflicting policies.

Also, `frame-ancestors` must be delivered as an HTTP response header; putting it inside a CSP `<meta>` tag does not work.

## **4. Important distinction:&#x20;**`frame-ancestors`**&#x20;vs&#x20;**`frame-src`

This is a common interview trap.

| Directive         | Purpose                                                               |
| ----------------- | --------------------------------------------------------------------- |
| `frame-ancestors` | Controls who can embed your website.                                  |
| `frame-src`       | Controls which websites your website can load inside its own iframes. |
| `X-Frame-Options` | Controls whether your website can be embedded.                        |
| `iframe sandbox`  | Restricts what an embedded page can do.                               |

Example:

```http
Content-Security-Policy:
  frame-ancestors 'self';
  frame-src 'self' https://trusted-video.com;
```

Here:

- Only your own origin can embed your website.
- Your website can embed itself and the trusted video domain.

[image](https://www.google.com/s2/favicons?domain=https://blogs.halodoc.io\&sz=32)

Halodoc Blog+1

## **5. Where can you configure these headers?**

Depending on your application architecture:

| Platform          | Configuration                          |
| ----------------- | -------------------------------------- |
| Node.js / Express | Middleware                             |
| Nginx             | Server configuration                   |
| Apache            | `.htaccess` or server configuration    |
| AWS CloudFront    | Response headers policy                |
| Azure             | Web server / application configuration |
| IIS               | `web.config`                           |

For example, Nginx:

```nginx
add_header Content-Security-Policy "frame-ancestors 'none'" always;
add_header X-Frame-Options "DENY" always;
```

The headers should be applied consistently to the relevant HTML responses, including error responses where appropriate.

## **6. Common interview follow-up questions**

1. What is the difference between `frame-src` and `frame-ancestors`?
2. Can React prevent clickjacking without server-side headers?
3. What is the difference between XSS and Clickjacking?
4. What is the purpose of the iframe `sandbox` attribute?
5. Can we allow only a trusted domain to iframe our website?
6. Is `X-Frame-Options: ALLOW-FROM` still recommended?

**Interview-ready answer:**

To prevent my website from being embedded inside malicious iframes, I would configure HTTP security response headers.

The primary modern approach is Content Security Policy using the `frame-ancestors` directive. For example, `frame-ancestors 'none'` blocks all websites from embedding my application.

If same-origin embedding is required, I would use `frame-ancestors 'self'`. I can also specify trusted domains when cross-origin embedding is needed.

For older browser compatibility, I would configure X-Frame-Options with DENY or SAMEORIGIN, depending on the requirement.

This helps protect against clickjacking attacks, where attackers overlay transparent or hidden iframes to trick users into clicking unintended elements.

I would configure these headers at the server, CDN or reverse-proxy level rather than relying on React code.

## **Reference articles**

- [CGS Computers – Block iFrames](https://cgscomputer.com/block-iframes-how-to-stop-your-website-from-being-iframed/?utm_source=chatgpt.com)
- [Halodoc – IFrame security threats and prevention](https://blogs.halodoc.io/iframe-security-threats-and-the-prevention/?utm_source=chatgpt.com)
- [Reflectiz – IFrame security](https://www.reflectiz.com/blog/iframe-security/?utm_source=chatgpt.com)

**Remember this for interviews:** `frame-ancestors` protects your website from being embedded by unauthorized websites. `frame-src` controls what your website is allowed to embed.

# **Senior JavaScript Interview – Iframe Security & Clickjacking**

## **1. What is the difference between&#x20;**`frame-src`**&#x20;and&#x20;**`frame-ancestors`**?**

Both are CSP directives, but they serve opposite purposes.

| `frame-src`                                                           | `frame-ancestors`                                              |
| --------------------------------------------------------------------- | -------------------------------------------------------------- |
| Controls which websites your application can load inside its iframes. | Controls which websites are allowed to embed your application. |
| Protects your application from loading unauthorized iframe content.   | Protects your application from unauthorized framing.           |
| Controls child frames.                                                | Controls parent websites.                                      |

**Example:**

```http
Content-Security-Policy:
  frame-src 'self' https://youtube.com;
  frame-ancestors 'self';
```

Meaning:

- My application can embed content from itself and YouTube.
- Only my own origin can embed my application.

**Interview trick:** `frame-src` controls what I load; `frame-ancestors` controls who can load me.

## **2. Can React prevent clickjacking without server-side headers?**

**No, React alone cannot reliably prevent clickjacking.**

Why?

An attacker can load your website inside an iframe before your React application executes.

The browser controls framing through HTTP security headers.

The recommended solution is:

```http
Content-Security-Policy: frame-ancestors 'none';
X-Frame-Options: DENY
```

You might see older JavaScript frame-busting code:

```javascript
if (window.top !== window.self) {
  window.top.location = window.self.location;
}
```

But this is not a reliable security control:

- It can be blocked by cross-origin restrictions.
- It can be restricted by sandboxing.
- It runs only after JavaScript executes.
- Attackers can work around client-side protections.

**Senior answer:** Enforce framing restrictions through HTTP response headers at the server, CDN or reverse proxy.

## **3. What is the difference between XSS and Clickjacking?**

Both are web security attacks, but their attack mechanisms differ.

[Write-up: A Practical Guide to Identifying and Exploiting XSS Vulnerabilities | by Muhammad Shaheer | Medium](https://images.openai.com/static-rsc-4/cbjPh8xEKzZK7HL4Vkks220K9Xy4iTghpkrXskF64H95UxiWsH7v2T9IFv8YCxfU4nyXYUdX6JmCjC9zEmPaQiUWRWEpDmTAvt-stJ2Ngg_Ax2-T4VsP9Js6s210JHjJubfdKqmnku5Lv9ojxIMP5ZrUfS-nmXWb2lo1knP1M-w?purpose=inline)

**XSS (Cross-Site Scripting)**

Attacker injects malicious JavaScript into a trusted website, causing it to execute in the victim's browser.

[WSTG - v4.2 | OWASP Foundation](https://images.openai.com/static-rsc-4/cDwgtdapLTqyB3bqB1vZKQG8LeBjKcshE0Er6MfqdnlP62LKfD0gGxEc5QZsu1YvhfxauG7nfGSrRfGF84qpbKFTPcgWqz4kOcjfGh6GIOLbrjIckt9s-3FHYmiOePH0sj3-IRvcagMMleMEsYioiosVs6p8G_BUGWgnGnh0b7Q?purpose=inline)

**Clickjacking**

Attacker tricks users into interacting with a legitimate website embedded inside a deceptive or transparent iframe.

| XSS                                                              | Clickjacking                                                |
| ---------------------------------------------------------------- | ----------------------------------------------------------- |
| Injects malicious scripts.                                       | Manipulates the user interface.                             |
| Executes attacker-controlled JavaScript.                         | Tricks users into unintended clicks.                        |
| Can steal accessible tokens/data or perform actions as the user. | Can trigger actions using the user's authenticated session. |
| Prevent using output encoding, sanitization and CSP.             | Prevent using `frame-ancestors` and X-Frame-Options.        |

**Banking example:**

- XSS: Attacker injects JavaScript that reads accessible customer data.
- Clickjacking: Attacker tricks a customer into clicking an actual money-transfer button hidden beneath a fake button.

## **4. What is the purpose of the iframe&#x20;**`sandbox`**&#x20;attribute?**

The `sandbox` attribute applies additional restrictions to content loaded inside an iframe.

Example:

```html
<iframe
  src="https://untrusted.example.com"
  sandbox
></iframe>
```

Without additional permissions, sandboxing restricts several capabilities, including scripts, form submissions and navigation of the top-level browsing context.

You can selectively allow capabilities:

```html
<iframe
  src="https://trusted.example.com"
  sandbox="allow-scripts allow-forms"
></iframe>
```

Common sandbox permissions:

| Attribute              | Purpose                                                                           |
| ---------------------- | --------------------------------------------------------------------------------- |
| `allow-scripts`        | Allows JavaScript execution.                                                      |
| `allow-forms`          | Allows form submission.                                                           |
| `allow-same-origin`    | Keeps the embedded content's actual origin instead of assigning an opaque origin. |
| `allow-popups`         | Allows popups.                                                                    |
| `allow-downloads`      | Allows downloads.                                                                 |
| `allow-top-navigation` | Allows top-level navigation.                                                      |

**Important:** Be careful combining `allow-scripts` and `allow-same-origin` for same-origin content. This can significantly weaken sandbox protection.

Remember: `sandbox` restricts what embedded content can do. It does not prevent your website from being embedded.

## **5. Can we allow only a trusted domain to iframe our website?**

**Yes. Use CSP&#x20;**`frame-ancestors`**.**

For example, suppose:

- Your banking application is `https://bank.example.com`.
- Your trusted partner portal is `https://partner.example.com`.

Configure:

```http
Content-Security-Policy:
  frame-ancestors https://partner.example.com;
```

Now:

- Partner portal can embed your banking application.
- Other domains cannot embed it.

You can allow multiple trusted origins:

```http
Content-Security-Policy:
  frame-ancestors 'self'
  https://partner.example.com
  https://portal.example.com;
```

**Important senior-level points:**

- The origin includes scheme, hostname and port.
- `frame-ancestors` checks all ancestors in a nested iframe chain.
- It must be configured as an HTTP response header.
- `X-Frame-Options: SAMEORIGIN` would conflict with allowing a different trusted origin, so don't use it as a substitute for this policy.

## **6. Is&#x20;**`X-Frame-Options: ALLOW-FROM`**&#x20;still recommended?**

No – obsolete

`ALLOW-FROM` is obsolete and not consistently supported by modern browsers.

Example of the old approach:

```http
X-Frame-Options: ALLOW-FROM https://trusted.com
```

Use CSP instead:

```http
Content-Security-Policy:
  frame-ancestors https://trusted.com;
```

| Header                        | Recommendation              |
| ----------------------------- | --------------------------- |
| `X-Frame-Options: DENY`       | Supported legacy protection |
| `X-Frame-Options: SAMEORIGIN` | Supported legacy protection |
| `X-Frame-Options: ALLOW-FROM` | Obsolete                    |
| CSP `frame-ancestors`         | Recommended modern approach |

## **Quick interview revision**

| Question                          | One-line answer                             |
| --------------------------------- | ------------------------------------------- |
| `frame-src` vs `frame-ancestors`? | What I embed vs who embeds me.              |
| Can React prevent clickjacking?   | Not reliably; use HTTP response headers.    |
| XSS vs Clickjacking?              | Script injection vs UI manipulation.        |
| iframe sandbox?                   | Restricts capabilities of embedded content. |
| Allow trusted domain?             | CSP `frame-ancestors`.                      |
| Is ALLOW-FROM recommended?        | No, use CSP.                                |

## **Test yourself – Senior interview**

**1. Your application allows YouTube inside an iframe but should not be embedded by other websites. Which directives do you configure?**

frame-src 'none'; frame-ancestors 'self'

frame-src https\://youtube.com; frame-ancestors 'none'

X-Frame-Options: ALLOW-FROM youtube.com

**2. A trusted partner must embed your application. Which is the best solution?**

X-Frame-Options: ALLOW-FROM

CSP frame-ancestors https\://partner.example.com

iframe sandbox

**3. Does iframe sandbox prevent clickjacking against the parent website?**

Yes, always

No, it restricts the embedded content

It replaces CSP

Check answers

**Senior developer tip:** In a banking application, don't rely on iframe restrictions alone. Combine framing protection with authentication, authorization, CSRF protection and server-side validation of every sensitive transaction.
