***crossorigin.md***

Here is a technical breakdown of the `crossorigin` HTML attribute, detailing **Cross-Origin Resource Sharing (CORS) mode switching**, **Opaque Responses**, **Subresource Integrity (SRI)**, and **Cross-Origin Error Masking (`Script error.`)**.

---

# The HTML `crossorigin` Attribute: Security & Error Inspection

When a browser encounters a `<script>` tag pointing to an external domain (e.g., loading a CDN asset from `[https://cdn.example.com/script.js](https://cdn.example.com/script.js)` on `[https://my-app.com](https://my-app.com)`), it defaults to a **no-cors** request mode.

Adding `crossorigin` explicitly switches the browser's request mode to **CORS**, altering how credentials are transmitted, how the response is stored in memory, and whether browser subsystems can inspect the file.

```text
 ┌────────────────────────────────────────────────────────────────────────┐
 │ NO CROSSORIGIN ATTRIBUTE (Default: no-cors mode)                       │
 │ • Response is OPAQUE (Black box)                                       │
 │ • Window.onerror yields masked "Script error."                         │
 │ • Subresource Integrity (SRI) integrity="..." FAILS                    │
 └───────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼ Add crossorigin="anonymous"
 ┌────────────────────────────────────────────────────────────────────────┐
 │ CROSSORIGIN="ANONYMOUS" (CORS mode)                                    │
 │ • Sends sec-fetch-mode: cors (No cookies/credentials sent)            │
 │ • Requires server header: Access-Control-Allow-Origin: *               │
 │ • Enables full stack traces in window.onerror & SRI verification        │
 └────────────────────────────────────────────────────────────────────────┘

```

---

## 1. Opaque Responses & Why SRI Requires CORS

When a cross-origin resource is loaded without CORS (`no-cors` mode), the browser wraps the response in an **Opaque Response**.

To prevent cross-site data leaks (e.g., an attacker using a `<script>` tag to read private user JSON or sensitive HTML from another site), the browser executes the JavaScript binary but **blocks the client-side environment from reading the underlying bytes**.

### Why Subresource Integrity (SRI) Fails Without CORS

Subresource Integrity relies on the browser calculating a cryptographic hash (SHA-256, SHA-384, or SHA-512) over the exact raw response bytes before execution:

```html
<!-- ❌ WRONG: SRI will fail because the opaque response blocks byte inspection -->
<script 
  src="https://cdn.example.com/library.js" 
  integrity="sha384-oqVuAfXR..."
></script>

<!-- ✅ CORRECT: CORS mode allows byte inspection to verify the hash -->
<script 
  src="https://cdn.example.com/library.js" 
  integrity="sha384-oqVuAfXR..." 
  crossorigin="anonymous"
></script>

```

If `crossorigin` is omitted when using an `integrity` attribute, the browser cannot inspect the raw byte stream to calculate the checksum. **The browser rejects the script and refuses to execute it.**

---

## 2. Solving the Cryptic `"Script error."` Bug

Without `crossorigin`, if a third-party CDN script throws an unhandled runtime error, the browser’s `window.onerror` handler suppresses the error details for security reasons:

```text
 ❌ Without crossorigin:
 Uncaught Script error. at line 0, column 0. (No message, no stack trace, no line number)

 ✅ With crossorigin="anonymous" (and Access-Control-Allow-Origin header):
 Uncaught TypeError: Cannot read property 'map' of undefined at CDNComponent.js:42:15

```

### Why Browsers Mask Cross-Origin Errors

If error messages were exposed across origins in `no-cors` mode, an attacker could load a private cross-origin file as a script and infer private data based on syntax error messages thrown by the parser.

Enabling `crossorigin="anonymous"` tells the browser to request CORS clearance. Once the CDN responds with `Access-Control-Allow-Origin: *` (or matching origin), the browser unmasks the error, providing full stack traces to logging tools like Sentry or Datadog.

---

## 3. `anonymous` vs. `use-credentials`

| Mode                       | HTML Syntax                                  | Outgoing Request Headers                               | Required Server Response Header    |
| -------------------------- | -------------------------------------------- | ------------------------------------------------------ | ---------------------------------- |
| **No Attribute (Default)** | `<script src="...">`                         | No CORS headers, sends origin cookies by default       | None required (Executes as Opaque) |
| **Anonymous**              | `<script src="..." crossorigin="anonymous">` | `Origin: [https://my-app.com](https://my-app.com)`<br> |

<br>`Sec-Fetch-Mode: cors`<br>

<br>*(No cookies/HTTP Auth)* | `Access-Control-Allow-Origin: *` *(or specific origin)* |
| **Use Credentials** | `<script src="..." crossorigin="use-credentials">` | `Origin: [https://my-app.com](https://my-app.com)`<br>

<br>`Sec-Fetch-Mode: cors`<br>

<br>*(Sends cookies/HTTP Auth)* | `Access-Control-Allow-Origin: [https://my-app.com](https://my-app.com)`<br>

<br>`Access-Control-Allow-Credentials: true` |

---

## Summary Checklist

1. **SRI Integrity Enforcement:** Always pair `integrity="..."` with `crossorigin="anonymous"`.
2. **CDN Error Visibility:** Use `crossorigin="anonymous"` on third-party libraries so global error handlers can log full stack traces instead of generic `"Script error."`.
3. **Server Configuration:** Ensure your CDN or static file storage (AWS S3, Cloudflare, Fastly) emits `Access-Control-Allow-Origin: *` for script assets, or CORS requests will be blocked.

Your `crossorigin.md` covers an important browser-security topic for senior React interviews. The explanation of CORS, Subresource Integrity (SRI), and the `"Script error."` problem is useful.

However, **there are a few significant technical inaccuracies**, especially around opaque responses, cookies, and SRI. These are worth correcting because they are common interview traps.

# **1. Important corrections**

| Your explanation                                     | Correct explanation                                                                                                                                                            |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Cross-origin scripts default to `no-cors`.           | Correct for classic scripts without a `crossorigin` attribute.                                                                                                                 |
| The response becomes an opaque response.             | More precisely, opaque responses are a Fetch API concept. A classic script can still be fetched and executed in `no-cors` mode, but its response is not exposed to JavaScript. |
| SRI always fails without `crossorigin`.              | Incorrect. Cross-origin SRI requires a CORS-enabled request. Without it, the browser blocks the resource when cross-origin integrity checking cannot be performed.             |
| Anonymous mode sends no cookies.                     | It omits cross-origin credentials such as cookies and HTTP authentication. Same-origin credentials are still included.                                                         |
| `Access-Control-Allow-Origin: *` is always required. | Incorrect. The server can return `*` or the requesting origin, depending on its configuration.                                                                                 |
| `crossorigin` guarantees complete stack traces.      | It enables detailed cross-origin error reporting when the server grants CORS access. It does not guarantee that every error has a complete stack trace.                        |

# **2. What does crossorigin actually do?**

The `crossorigin` attribute configures the CORS settings mode for elements such as:

- `<script>`
- `<link>`
- `<img>`
- `<audio>`
- `<video>`

For external JavaScript files, it determines how the browser makes the request and whether cross-origin error details can be exposed.

There are three important configurations:

**1. Attribute omitted**

No-CORS mode for classic scripts

```html
<script src="https://cdn.example.com/app.js"></script>
```

The browser can execute the script, but cross-origin runtime errors may be masked.

**2. Anonymous**

CORS mode

```html
<script
  src="https://cdn.example.com/app.js"
  crossorigin="anonymous"
></script>
```

Uses CORS without cross-origin credentials. The CDN must permit the requesting origin.

**3. Use credentials**

CORS mode with credentials

```html
<script
  src="https://cdn.example.com/app.js"
  crossorigin="use-credentials"
></script>
```

Sends credentials for the cross-origin request. The server must explicitly permit the origin and credentials.

# **3.&#x20;**`anonymous`**&#x20;vs&#x20;**`use-credentials`

Here is the corrected comparison.

| Feature                            | No attribute                              | anonymous              | use-credentials                    |
| ---------------------------------- | ----------------------------------------- | ---------------------- | ---------------------------------- |
| Request mode                       | `no-cors` for classic scripts             | `cors`                 | `cors`                             |
| Credentials mode                   | `same-origin`                             | `same-origin`          | `include`                          |
| Cross-origin cookies               | Included according to normal cookie rules | Not sent               | Sent if permitted by cookie policy |
| CORS response required             | No                                        | Yes                    | Yes                                |
| `Access-Control-Allow-Origin`      | Not required                              | `*` or matching origin | Exact origin                       |
| `Access-Control-Allow-Credentials` | Not required                              | Not required           | `true`                             |

Sources: [MDN crossorigin reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/crossorigin?utm_source=chatgpt.com).&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1

**Important nuance:** Cookies may still be excluded due to `SameSite`, `Secure`, third-party cookie restrictions, or browser privacy policies, even when `use-credentials` is specified.

For credentialed requests, the server needs:

```http
Access-Control-Allow-Origin: https://my-app.com
Access-Control-Allow-Credentials: true
```

It cannot use `Access-Control-Allow-Origin: *` with credentials.

# **4. Why does SRI require crossorigin?**

Subresource Integrity protects your application from unexpected modifications to externally hosted scripts and stylesheets.

Example:

```html
<script
  src="https://cdn.example.com/library.js"
  integrity="sha384-actual-generated-hash"
  crossorigin="anonymous"
></script>
```

The browser:

1. Downloads the external resource.
2. Calculates its cryptographic hash.
3. Compares the calculated hash against the `integrity` attribute.
4. Executes the resource only if the hash matches.

For cross-origin SRI, the request must use CORS and the CDN must return an appropriate `Access-Control-Allow-Origin` response header.

Without CORS, the browser blocks cross-origin SRI requests. This is an intentional security restriction, not simply an inability to calculate a hash.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1

# **5. Understanding the "Script error." problem**

This is especially important when debugging React applications that load third-party scripts.

Consider:

```html
<script src="https://cdn.example.com/library.js"></script>
```

Suppose the external library throws an unhandled JavaScript error.

Your application's global error handler might receive:

```plaintext
Script error.
```

The browser masks cross-origin error details when the script wasn't loaded through a successful CORS-enabled request.

**Solution:**

```html
<script
  src="https://cdn.example.com/library.js"
  crossorigin="anonymous"
></script>
```

The CDN must respond with:

```http
Access-Control-Allow-Origin: *
```

Now the browser can expose more useful error information, including the message and source location, subject to the browser's error-reporting behavior.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1

# **6. Important React interview connection**

Suppose your React application loads a third-party library dynamically.

You can configure the attribute through JavaScript:

```javascript
import { useEffect } from "react";

function ExternalScript() {
  useEffect(() => {
    const script = document.createElement("script");

    script.src = "https://cdn.example.com/library.js";
    script.crossOrigin = "anonymous";

    script.onload = () => {
      console.log("Script loaded successfully");
    };

    script.onerror = () => {
      console.error("Script loading failed");
    };

    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return <div>External library integration</div>;
}

export default ExternalScript;
```

Note that removing the script element does not undo JavaScript that has already executed or necessarily reverse its global side effects.

Also, `script.onerror` handles loading failures. It does not replace `window.onerror` or `unhandledrejection` for runtime errors.

# **7. Senior React interview questions**

| #   | Interview question                                               | Concept                       |
| --- | ---------------------------------------------------------------- | ----------------------------- |
| 1   | What happens when crossorigin is omitted from a script?          | No-CORS mode                  |
| 2   | What is the difference between anonymous and use-credentials?    | Credential modes              |
| 3   | Why does cross-origin SRI require CORS?                          | Browser security              |
| 4   | Why does window\.onerror sometimes show Script error?            | Cross-origin error masking    |
| 5   | Can crossorigin solve every CORS error?                          | CORS configuration            |
| 6   | Why can't we use wildcard origin with credentials?               | Credentialed CORS             |
| 7   | Does crossorigin prevent XSS attacks?                            | Security boundaries           |
| 8   | What is the difference between CORS and SRI?                     | Access control vs integrity   |
| 9   | How do you load external scripts dynamically in React?           | useEffect and DOM integration |
| 10  | What happens when a module script is loaded without crossorigin? | Module script CORS behavior   |

# **8. CORS vs SRI vs crossorigin**

This is the most important distinction to remember.

| Technology       | Main responsibility                                                |
| ---------------- | ------------------------------------------------------------------ |
| CORS             | Controls whether cross-origin resource sharing is permitted        |
| `crossorigin`    | Configures the resource's CORS request mode and credentials        |
| SRI              | Verifies that downloaded resource contents match the expected hash |
| CSP              | Controls which resource sources the browser permits                |
| `window.onerror` | Reports JavaScript runtime errors                                  |

**Interview-ready answer:**

The `crossorigin` HTML attribute configures how the browser fetches cross-origin resources. For external scripts, `anonymous` enables CORS without cross-origin credentials, while `use-credentials` enables CORS with credentials. It is particularly useful for Subresource Integrity verification and obtaining detailed cross-origin JavaScript error information. The server must return appropriate CORS headers for the request to succeed.

**Useful documentation:**

- [MDN – crossorigin](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/crossorigin?utm_source=chatgpt.com)
- [MDN – Subresource Integrity](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity?utm_source=chatgpt.com)
- [MDN – CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS?utm_source=chatgpt.com)

My recommendation: Remember this simple distinction — **CORS controls access, SRI checks integrity, and crossorigin configures the browser request.**
