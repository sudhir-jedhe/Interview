# **Prevent DOM-Based XSS Vulnerabilities with Trusted Types**

**Trusted Types** is a browser security feature that helps prevent DOM-based Cross-Site Scripting (DOM XSS) by controlling how potentially dangerous strings are passed into sensitive DOM APIs.

It is particularly useful in large React and JavaScript applications where developers may accidentally insert untrusted data into HTML.

## **1. What is DOM-based XSS?**

DOM-based Cross-Site Scripting occurs when JavaScript takes untrusted input and uses it in a dangerous DOM operation.

For example:

```html
<div id="output"></div>

<script>
  const params = new URLSearchParams(location.search);

  const name = params.get("name");

  document.getElementById("output").innerHTML = name;
</script>
```

Imagine the URL contains HTML with an event handler.

The problem is:

1. The application reads untrusted input.
2. JavaScript passes it to `innerHTML`.
3. The browser interprets it as HTML.
4. An attacker-controlled script may execute.

Vulnerable pattern

```javascript
element.innerHTML = userInput;
```

The important distinction is that DOM XSS can happen entirely in client-side JavaScript without the server rendering the malicious content.

## **2. What are Trusted Types?**

Trusted Types introduces special types that represent values approved for particular DOM operations.

Instead of accepting arbitrary strings, protected DOM sinks can require trusted values.

The main types are:

| Type               | Purpose                              |
| ------------------ | ------------------------------------ |
| `TrustedHTML`      | Values approved for HTML insertion   |
| `TrustedScript`    | Values approved for script execution |
| `TrustedScriptURL` | Values approved for script URLs      |

Examples of sensitive DOM sinks include:

- `element.innerHTML`
- `element.outerHTML`
- `document.write()`
- `script.src`
- `eval()` and other script execution sinks, depending on the API and browser enforcement.

Trusted Types does not automatically sanitize data. A policy must create trusted values using appropriate validation or sanitization.

## **3. Before and after Trusted Types**

**Without Trusted Types**

```javascript
const userInput = getUserInput();

document.querySelector("#output").innerHTML = userInput;
```

Any string can be passed to the HTML sink.

**With Trusted Types enforcement**

```javascript
const userInput = getUserInput();

document.querySelector("#output").innerHTML = userInput;
```

If enforcement is enabled, this assignment is rejected because `userInput` is an ordinary string, not a `TrustedHTML` value.

This creates an additional security boundary.

## **4. How do Trusted Types work?**

Trusted Types uses three main steps:

**Untrusted input**

URL · API response · User input

**Trusted Types policy**

Validate or sanitize the input

**Trusted value**

TrustedHTML / TrustedScriptURL

**Protected DOM sink**

For example, innerHTML

A policy is created using `trustedTypes.createPolicy()`.

### **5. Create a Trusted Types policy**

First, install DOMPurify, a widely used HTML sanitization library:

```bash
npm install dompurify
npm install -D @types/dompurify
```

Create a security utility:

`src/security/trustedTypes.ts`

```typescript
import DOMPurify from "dompurify";

const trustedTypesApi = window.trustedTypes;

export const htmlPolicy = trustedTypesApi?.createPolicy("app-html", {
  createHTML(input: string) {
    return DOMPurify.sanitize(input, {
      USE_PROFILES: { html: true },
    });
  },
});
```

Now use the policy:

```typescript
const untrustedHTML = `
  <h2>Restaurant Menu</h2>
  <p>Today's special menu</p>
`;

const trustedHTML = htmlPolicy?.createHTML(untrustedHTML);

if (trustedHTML) {
  document.querySelector("#output")!.innerHTML = trustedHTML;
}
```

DOMPurify removes dangerous HTML constructs according to its sanitization rules. Trusted Types then ensures that this approved value, rather than an arbitrary string, is passed to the protected sink.

**Important:** The policy itself is security-sensitive code. Don't create a policy that simply returns the input unchanged.

### **6. Enable Trusted Types using Content Security Policy**

Creating a policy alone does not enforce Trusted Types across your application.

You need a Content Security Policy (CSP).

Configure your server to send this HTTP response header:

```http
Content-Security-Policy:
  require-trusted-types-for 'script';
  trusted-types app-html;
```

These directives have different responsibilities:

| Directive                            | Purpose                                             |
| ------------------------------------ | --------------------------------------------------- |
| `require-trusted-types-for 'script'` | Enforces Trusted Types at supported protected sinks |
| `trusted-types app-html`             | Allows the named policy to be created               |

Now, arbitrary strings passed into protected sinks are rejected.

For example:

```javascript
const input = "<p>Hello</p>";

document.querySelector("#output").innerHTML = input;
```

With enforcement active, this should throw a TypeError in a supporting browser.

But this is allowed:

```javascript
const trusted = htmlPolicy.createHTML(input);

document.querySelector("#output").innerHTML = trusted;
```

The policy name in the CSP must match the name used by `createPolicy()`.

### **7. What happens if you use&#x20;**`textContent`**&#x20;instead?**

For plain text, prefer `textContent`.

```javascript
const userInput = "<img src=x onerror=alert(1)>";

document.querySelector("#output")!.textContent =
  userInput;
```

The browser displays the supplied value as text rather than interpreting it as HTML.

Safer for plain text

```javascript
element.textContent = userInput;
```

Dangerous for untrusted HTML

```javascript
element.innerHTML = userInput;
```

Trusted Types is most useful when an application genuinely needs to insert HTML or use other protected DOM sinks.

## **8. Trusted Types in React**

React escapes strings rendered as ordinary text.

For example:

```typescript
interface Props {
  username: string;
}

function UserProfile({ username }: Props) {
  return <h2>{username}</h2>;
}
```

If `username` contains HTML-like text, React renders it as text rather than interpreting it as HTML.

However, this is different:

```typescript
function UserContent({ html }: { html: string }) {
  return (
    <div dangerouslySetInnerHTML={{ __html: html }} />
  );
}
```

`dangerouslySetInnerHTML` is a security-sensitive API. It should only receive sanitized content.

A Trusted Types policy can be used at this boundary:

```typescript
import DOMPurify from "dompurify";

function UserContent({ html }: { html: string }) {
  const sanitized = DOMPurify.sanitize(html);

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: sanitized,
      }}
    />
  );
}
```

This sanitizes the HTML, but it does not demonstrate Trusted Types enforcement by itself.

For a React application, centralize the policy and ensure the React version, DOM renderer, and TypeScript types handle `TrustedHTML` correctly. Avoid converting a trusted value back into an ordinary string just to satisfy a type checker.

Also, don't assume every React DOM sink behaves identically under Trusted Types enforcement. Test the actual production build in browsers where enforcement is supported.

## **9. Trusted Types and CSP: how they work together**

These are complementary security mechanisms.

| Trusted Types                                 | CSP                                                     |
| --------------------------------------------- | ------------------------------------------------------- |
| Controls values passed to protected DOM sinks | Controls resource loading and execution policies        |
| Helps prevent DOM XSS                         | Helps reduce multiple XSS attack paths                  |
| Uses policies                                 | Uses directives                                         |
| Can require trusted HTML/script values        | Can restrict inline scripts and external script sources |

Example production CSP (illustrative; adjust sources to the application's actual dependencies):

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'nonce-{RANDOM_NONCE}';
  object-src 'none';
  base-uri 'self';
  require-trusted-types-for 'script';
  trusted-types app-html;
```

Use a cryptographically random nonce generated per response. Avoid `'unsafe-inline'` as a shortcut.

### **10. What is a default Trusted Types policy?**

A default policy is a policy created with the special name `default`.

```javascript
trustedTypes.createPolicy("default", {
  createHTML(input) {
    return DOMPurify.sanitize(input);
  },
});
```

When a protected sink receives a string, the browser can pass that string through the default policy.

This can help with gradual migration of legacy applications.

However, it has an important trade-off: it can hide unsafe assignments because developers may not realize that a string is being automatically processed.

For a new application, prefer explicit named policies and explicit trusted values.

## **11. What is&#x20;**`TrustedScriptURL`**?**

`TrustedScriptURL` is used when assigning a URL to a script element's `src` property.

Example of a risky pattern:

```javascript
const script = document.createElement("script");

script.src = userProvidedUrl;

document.head.appendChild(script);
```

An attacker-controlled URL could cause the application to load an untrusted script.

Instead, create an explicit allowlist policy:

```javascript
const scriptUrlPolicy = trustedTypes.createPolicy("app-script-url", {
  createScriptURL(input) {
    const url = new URL(input, location.origin);

    if (
      url.origin !== location.origin ||
      !url.pathname.startsWith("/assets/")
    ) {
      throw new TypeError("Unapproved script URL");
    }

    return url.href;
  },
});
```

Usage:

```javascript
const script = document.createElement("script");

script.src = scriptUrlPolicy.createScriptURL("/assets/app.js");

document.head.appendChild(script);
```

Allow this policy in CSP:

```http
trusted-types app-html app-script-url dompurify;
```

The `dompurify` policy name may be needed depending on the DOMPurify version and configuration. Check the policies created by your actual dependencies.

Never allow arbitrary user-provided script URLs.

## **12. How do you introduce Trusted Types into an existing application?**

For a large React application, enabling enforcement immediately can break legacy code.

A safer migration approach:

1. **Audit dangerous DOM sinks**

   Search for:
   - `innerHTML`
   - `outerHTML`
   - `insertAdjacentHTML`
   - `document.write`
   - Dynamic script URLs
   - `dangerouslySetInnerHTML`

2. **Replace unnecessary HTML insertion**

   Use `textContent` for plain text and React JSX for ordinary UI.

3. **Introduce sanitization**

   Use a maintained sanitizer such as DOMPurify for HTML that genuinely needs to be rendered.

4. **Create explicit policies**

   Centralize policy creation in a security module. Keep policy creation restricted to trusted application code.

5. **Test with CSP Report-Only**

   Deploy a report-only policy first and investigate violations.

6. **Enable enforcement**

   Introduce `require-trusted-types-for 'script'` after resolving violations.

7. **Monitor continuously**

   Add regression tests and monitor CSP violation reports.

A report-only header can look like this:

```http
Content-Security-Policy-Report-Only:
  require-trusted-types-for 'script';
  trusted-types app-html dompurify;
  report-uri /csp-reports;
```

Report-only mode reports violations but does not block them. Configure an appropriate reporting endpoint and validate that your browser and reporting infrastructure support the selected reporting mechanism.

## **13. Important limitations of Trusted Types**

Trusted Types is not a complete XSS solution.

| Limitation                               | Explanation                                                     |
| ---------------------------------------- | --------------------------------------------------------------- |
| Does not sanitize automatically          | Policies must validate or sanitize data                         |
| Does not prevent every XSS vulnerability | Other execution paths and application bugs still matter         |
| Browser support varies                   | Enforcement is not universal across all browsers                |
| Does not replace CSP                     | Both controls serve complementary purposes                      |
| Does not secure backend APIs             | Server-side validation and authorization remain necessary       |
| Bad policies defeat protection           | A policy that trusts arbitrary input provides little protection |

Also, Trusted Types does not make a malicious URL safe merely because it was wrapped in a trusted value. The policy must enforce the correct rules.

## **14. Senior-level interview questions**

| #   | Question                                           | Expected answer                                       |
| --- | -------------------------------------------------- | ----------------------------------------------------- |
| 1   | What are Trusted Types?                            | Browser API for controlling dangerous DOM assignments |
| 2   | What is DOM-based XSS?                             | Untrusted input reaches an unsafe DOM sink            |
| 3   | What is `TrustedHTML`?                             | Trusted value for HTML sinks                          |
| 4   | What is `TrustedScript`?                           | Trusted value for supported script execution sinks    |
| 5   | What is `TrustedScriptURL`?                        | Trusted value for script URLs                         |
| 6   | What is a Trusted Types policy?                    | A controlled mechanism to create trusted values       |
| 7   | What is `createPolicy()`?                          | Creates a named policy                                |
| 8   | What does `require-trusted-types-for 'script'` do? | Enforces trusted values at supported sinks            |
| 9   | Does Trusted Types sanitize HTML?                  | No; a policy must sanitize it                         |
| 10  | Why use DOMPurify?                                 | To sanitize untrusted HTML                            |
| 11  | What is a default policy?                          | A fallback policy for string assignments              |
| 12  | How does Trusted Types work with React?            | Adds protection at relevant DOM sink boundaries       |
| 13  | Does React JSX need Trusted Types for normal text? | Generally no; React escapes text                      |
| 14  | What is the role of CSP?                           | Enforces browser security policies                    |
| 15  | How would you migrate a large application?         | Audit, sanitize, report-only, fix, enforce            |

## **15. Practical interview exercises**

**Trusted Types practice**

# **0/10**

Identify unsafe innerHTML assignments in a JavaScript application.

Replace unsafe HTML insertion with textContent.

Create a TrustedHTML policy using DOMPurify.

Enable Trusted Types through CSP.

Demonstrate how an arbitrary string assignment is blocked.

Create a TrustedScriptURL policy with an origin allowlist.

Integrate sanitized HTML into a React component.

Configure CSP Report-Only and investigate violations.

Migrate an existing application from unsafe sinks to explicit policies.

Write automated tests for DOM XSS prevention.

Reset progress

## **16. Key takeaways for senior React developers**

Remember these five points:

1. **DOM XSS:** Untrusted input reaches an unsafe DOM sink.
2. **Trusted Types:** Controls which values can reach supported dangerous DOM sinks.
3. **DOMPurify:** Sanitizes HTML before it is trusted.
4. **CSP:** Enables enforcement through `require-trusted-types-for 'script'`.
5. **React:** Normal JSX text is escaped, but `dangerouslySetInnerHTML` requires special care.

**Interview-ready answer:**

"Trusted Types is a browser security mechanism that helps prevent DOM-based XSS. It restricts assignments to supported dangerous DOM sinks so that arbitrary strings cannot be used directly. We create named policies using `trustedTypes.createPolicy()`, sanitize HTML using a library like DOMPurify, and enable enforcement using the CSP directive `require-trusted-types-for 'script'`. In React applications, I would centralize the policy, audit `dangerouslySetInnerHTML` and other DOM sinks, and gradually introduce enforcement using CSP Report-Only."

# **Trusted Types & DOM XSS Prevention — Complete Implementation**

We'll implement all 10 exercises in one practical **JavaScript + React + TypeScript security project**.

10 exercises covered

## **1. Project setup**

Use Vite with React and TypeScript.

```bash
npm create vite@latest trusted-types-demo -- --template react-ts
cd trusted-types-demo
npm install
npm install dompurify
npm install -D @types/dompurify vitest jsdom @testing-library/react
```

Suggested structure:

```plaintext
src/
├── security/
│   ├── trustedTypes.ts
│   ├── sanitizeHtml.ts
│   └── scriptUrlPolicy.ts
├── components/
│   ├── SafeText.tsx
│   ├── SafeHtml.tsx
│   └── SecurityDemo.tsx
├── tests/
│   └── security.test.tsx
├── App.tsx
└── main.tsx

public/
└── trusted-types-demo.html
```

## **2. Identify unsafe innerHTML assignments**

The following patterns are potential DOM XSS vulnerabilities:

```javascript
// Unsafe: URL parameter
element.innerHTML = location.search;

// Unsafe: API response
element.innerHTML = response.data;

// Unsafe: localStorage
element.innerHTML = localStorage.getItem("username");

// Unsafe: user input
element.innerHTML = input.value;

// Unsafe: string interpolation
element.innerHTML = `<h2>${user.name}</h2>`;
```

### **Search your application**

Search for these patterns:

```plaintext
.innerHTML
.outerHTML
.insertAdjacentHTML
document.write
document.writeln
dangerouslySetInnerHTML
srcdoc
```

Not every occurrence is automatically vulnerable. Check whether untrusted data can reach the sink.

**Senior-level security review:**

Trace the data flow:

```plaintext
URL / API / localStorage / user input
                 |
                 v
          Untrusted string
                 |
                 v
          DOM HTML sink
                 |
                 v
             DOM XSS
```

## **3. Replace unsafe HTML insertion with textContent**

If you only need to display text, never parse it as HTML.

Unsafe

```javascript
const username = location.search;

document.querySelector("#output").innerHTML = username;
```

Safe for plain text

```javascript
const username = location.search;

document.querySelector("#output").textContent = username;
```

### **React implementation**

```typescript
type SafeTextProps = {
  value: string;
};

export function SafeText({ value }: SafeTextProps) {
  return <div>{value}</div>;
}
```

React escapes text interpolated into JSX.

Example:

```typescript
<SafeText value={userInput} />
```

The browser displays the input as text rather than interpreting it as HTML.

## **4. Create a TrustedHTML policy using DOMPurify**

Trusted Types does not sanitize HTML automatically.

DOMPurify sanitizes HTML, and the Trusted Types policy creates a `TrustedHTML` value from the sanitized result.

Create `src/security/trustedTypes.ts`:

```typescript
import DOMPurify from "dompurify";

type TrustedTypesWindow = Window & {
  trustedTypes?: {
    createPolicy: (
      name: string,
      rules: {
        createHTML?: (input: string) => string;
        createScriptURL?: (input: string) => string;
      },
    ) => {
      createHTML?: (input: string) => unknown;
      createScriptURL?: (input: string) => unknown;
    };
  };
};

const trustedWindow = window as TrustedTypesWindow;

export const htmlPolicy = trustedWindow.trustedTypes?.createPolicy("app-html", {
  createHTML(input: string) {
    return DOMPurify.sanitize(input, {
      USE_PROFILES: { html: true },
      RETURN_TRUSTED_TYPE: false,
    });
  },
});
```

Important:

- `RETURN_TRUSTED_TYPE: false` makes DOMPurify return a string to the policy callback.
- Create the policy once, in a central module.
- Do not create policies repeatedly during component rendering.
- If your DOMPurify version creates its own internal Trusted Types policy, configure its name in CSP as required by that version.

### **Create a reusable sanitizer**

`src/security/sanitizeHtml.ts`:

```typescript
import DOMPurify from "dompurify";
import { htmlPolicy } from "./trustedTypes";

export function sanitizeHtml(input: string) {
  if (htmlPolicy) {
    return htmlPolicy.createHTML!(input);
  }

  // Fallback for browsers without Trusted Types.
  return DOMPurify.sanitize(input, {
    USE_PROFILES: { html: true },
  });
}
```

The fallback still sanitizes the HTML. It does not provide Trusted Types enforcement.

For a stricter application, fail closed if the policy is unavailable rather than allowing untrusted HTML into a sink.

## **5. Enable Trusted Types through CSP**

Trusted Types enforcement is configured using Content Security Policy.

### **Example HTTP response header**

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  object-src 'none';
  base-uri 'self';
  require-trusted-types-for 'script';
  trusted-types app-html;
```

If DOMPurify requires its own policy, add the exact configured policy name:

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  object-src 'none';
  base-uri 'self';
  require-trusted-types-for 'script';
  trusted-types app-html dompurify;
```

Do not allow arbitrary policy names with `*` in production.

### **What does this enforce?**

The browser checks protected DOM injection sinks.

For example:

```javascript
const element = document.querySelector("#output");

element.innerHTML = "<h1>Hello</h1>";
```

With Trusted Types enforcement, assigning an ordinary string to a protected sink is rejected.

Use:

```javascript
element.innerHTML = htmlPolicy.createHTML!(
  "<h1>Hello</h1>"
) as string;
```

The TypeScript cast above is only for typing compatibility; it does not convert the runtime TrustedHTML object into a normal string. Prefer accurate Trusted Types typings in production.

## **6. Demonstrate arbitrary string assignment being blocked**

Create a test page:

```html
<div id="output"></div>

<script>
  const output = document.querySelector("#output");

  try {
    output.innerHTML = "<h1>Unsafe content</h1>";
  } catch (error) {
    console.error("Trusted Types blocked the assignment:", error);
  }
</script>
```

With enforcement enabled in a supporting browser, the assignment should fail with a Trusted Types violation, commonly a `TypeError`.

Now use a policy-created value:

```javascript
const policy = trustedTypes.createPolicy("demo-html", {
  createHTML(input) {
    return DOMPurify.sanitize(input, {
      RETURN_TRUSTED_TYPE: false,
    });
  },
});

output.innerHTML = policy.createHTML("<h1>Safe content</h1>");
```

The policy-created value is accepted.

**Expected behavior**

Ordinary string → blocked

Sanitized TrustedHTML → accepted

## **7. Create a TrustedScriptURL policy with an origin allowlist**

TrustedScriptURL protects script URL sinks, such as dynamically assigning a script's `src`.

The policy should accept only explicitly trusted script locations.

`src/security/scriptUrlPolicy.ts`:

```typescript
const allowedOrigins = new Set([
  window.location.origin,
  "https://cdn.example.com",
]);

const trustedTypesWindow = window as Window & {
  trustedTypes?: {
    createPolicy: (
      name: string,
      rules: {
        createScriptURL: (input: string) => string;
      },
    ) => {
      createScriptURL: (input: string) => unknown;
    };
  };
};

export const scriptUrlPolicy = trustedTypesWindow.trustedTypes?.createPolicy(
  "app-script-url",
  {
    createScriptURL(input: string) {
      const url = new URL(input, window.location.origin);

      if (!allowedOrigins.has(url.origin)) {
        throw new TypeError("Untrusted script origin");
      }

      if (url.protocol !== "https:") {
        throw new TypeError("HTTPS required");
      }

      if (url.username || url.password) {
        throw new TypeError("Credentials are not allowed");
      }

      if (!url.pathname.startsWith("/assets/")) {
        throw new TypeError("Script path not allowed");
      }

      return url.href;
    },
  },
);
```

Usage:

```typescript
const script = document.createElement("script");

const trustedUrl = scriptUrlPolicy?.createScriptURL!(
  "https://cdn.example.com/assets/widget.js",
);

if (!trustedUrl) {
  throw new Error("Trusted Types is unavailable");
}

script.src = trustedUrl as string;

document.head.appendChild(script);
```

**Important:** An origin allowlist alone is insufficient. Also validate HTTPS, paths, and any relevant query parameters. Prefer static script imports over dynamically loading scripts from user-controlled values.

## **8. Integrate sanitized HTML into React**

Create `src/components/SafeHtml.tsx`:

```typescript
import { sanitizeHtml } from "../security/sanitizeHtml";

type SafeHtmlProps = {
  html: string;
};

export function SafeHtml({ html }: SafeHtmlProps) {
  const safeHtml = sanitizeHtml(html);

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: safeHtml as string,
      }}
    />
  );
}
```

The assertion here is for TypeScript compatibility only. Verify that your React version and DOM renderer preserve the TrustedHTML runtime value rather than coercing it to a string.

If your React setup does not support this integration correctly, use a sanitizer with a safe React-compatible rendering approach instead of bypassing enforcement.

### **Example usage**

```typescript
import { SafeHtml } from "./components/SafeHtml";

export default function App() {
  const article = `
    <h2>React Security</h2>
    <p>Trusted Types protects DOM injection sinks.</p>
    <img src="x" onerror="alert('XSS')" />
  `;

  return (
    <main>
      <h1>Security Demo</h1>
      <SafeHtml html={article} />
    </main>
  );
}
```

DOMPurify removes unsafe event-handler attributes.

For plain text, continue using JSX interpolation rather than `dangerouslySetInnerHTML`.

## **9. Configure CSP Report-Only and investigate violations**

Before enforcing Trusted Types across a legacy application, start with Report-Only.

Example HTTP header:

```http
Content-Security-Policy-Report-Only:
  default-src 'self';
  require-trusted-types-for 'script';
  trusted-types app-html dompurify;
  report-uri /csp-report;
```

Report-Only monitors violations without blocking the affected operation.

### **What should you investigate?**

1. Open Chrome DevTools.
2. Open the Console.
3. Reproduce the application workflow.
4. Find Trusted Types or CSP violations.
5. Identify the file, line number, and sink.
6. Trace the source of the value.
7. Replace the unsafe sink or create an explicit sanitizing policy.
8. Repeat testing before switching to enforcement.

### **Example Express reporting endpoint**

```javascript
app.post(
  "/csp-report",
  express.json({
    type: ["application/csp-report", "application/reports+json"],
  }),
  (req, res) => {
    console.log("CSP report:", req.body);
    res.sendStatus(204);
  },
);
```

In production, validate report formats, limit request sizes, rate-limit this endpoint, and avoid logging sensitive values.

Modern browsers may send CSP reports using the Reporting API format. Support both formats if required by your browser targets.

## **10. Migrate an existing application from unsafe sinks to explicit policies**

Use an incremental migration rather than changing every sink blindly.

**Migration strategy**

1. **Inventory**

   Search for `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, and React's `dangerouslySetInnerHTML`.

2. **Classify**

   Determine whether each value is plain text, trusted static markup, or untrusted rich HTML.

3. **Replace**

   Use `textContent` or React JSX for text.

4. **Sanitize**

   Use DOMPurify for required user-generated rich HTML.

5. **Centralize**

   Create explicit policies in one security module.

6. **Monitor**

   Deploy CSP Report-Only and resolve violations.

7. **Enforce**

   Enable `require-trusted-types-for 'script'`.

8. **Verify**

   Run regression tests and monitor CSP reports.

### **Before and after**

Before:

```javascript
function renderProfile(user) {
  document.querySelector("#profile").innerHTML = `
    <h2>${user.name}</h2>
    <p>${user.description}</p>
  `;
}
```

After, when the values are plain text:

```javascript
function renderProfile(user) {
  const profile = document.querySelector("#profile");

  const heading = document.createElement("h2");
  heading.textContent = user.name;

  const description = document.createElement("p");
  description.textContent = user.description;

  profile.replaceChildren(heading, description);
}
```

This is preferable because there is no HTML parsing of untrusted data.

## **11. Write automated tests for DOM XSS prevention**

Install and configure Vitest.

`vite.config.ts`:

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
  },
});
```

Add test script:

```json
{
  "scripts": {
    "test": "vitest"
  }
}
```

### **Test 1: Plain text rendering**

`src/tests/security.test.tsx`:

```typescript
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SafeText } from "../components/SafeText";

describe("DOM XSS protection", () => {
  it("renders user input as text", () => {
    const payload = "<img src=x onerror=alert(1)>";

    render(<SafeText value={payload} />);

    expect(screen.getByText(payload)).toBeTruthy();

    expect(
      document.querySelector("img")
    ).toBeNull();
  });
});
```

### **Test 2: Sanitized HTML**

```typescript
import { render } from "@testing-library/react";
import { SafeHtml } from "../components/SafeHtml";

it("removes unsafe event handlers", () => {
  const payload = `
    <h2>Hello</h2>
    <img src="x" onerror="alert(1)">
  `;

  const { container } = render(
    <SafeHtml html={payload} />
  );

  expect(container.querySelector("h2")).not.toBeNull();

  expect(
    container.querySelector("[onerror]")
  ).toBeNull();
});
```

### **Test 3: Script URL origin allowlist**

```typescript
import { describe, it, expect } from "vitest";
import { scriptUrlPolicy } from "../security/scriptUrlPolicy";

describe("TrustedScriptURL policy", () => {
  it("rejects an untrusted origin", () => {
    expect(() =>
      scriptUrlPolicy?.createScriptURL!("https://evil.example/steal.js"),
    ).toThrow();
  });
});
```

### **Test 4: Trusted Types enforcement**

This must run in a real browser with the actual CSP response header. JSDOM does not implement browser Trusted Types enforcement.

Example Playwright test:

```typescript
import { test, expect } from "@playwright/test";

test("blocks ordinary strings at protected sinks", async ({ page }) => {
  await page.goto("/trusted-types-demo.html");

  const result = await page.evaluate(() => {
    const element = document.createElement("div");

    try {
      element.innerHTML = "<h1>Unsafe</h1>";
      return "not-blocked";
    } catch {
      return "blocked";
    }
  });

  expect(result).toBe("blocked");
});
```

Ensure the test page is served with the enforcing CSP header and that the browser supports Trusted Types.

## **12. Complete project verification**

**Project completion**

# **0/15**

**DOM sink identification**

Find unsafe HTML sinks

Trace untrusted data sources

**Safe DOM operations**

Replace text insertion with textContent

Use React JSX for text

**Trusted Types**

Create DOMPurify TrustedHTML policy

Enable CSP enforcement

Verify arbitrary string rejection

Create TrustedScriptURL allowlist

**React integration**

Build SafeHtml component

Verify runtime TrustedHTML compatibility

**Migration and testing**

Deploy CSP Report-Only

Investigate violations

Migrate legacy sinks

Write unit tests

Write browser enforcement tests

Reset project checklist

## **13. Senior React interview questions**

| Question                                       | Expected senior-level answer                                             |
| ---------------------------------------------- | ------------------------------------------------------------------------ |
| Does Trusted Types sanitize HTML?              | No. Policies must validate or sanitize.                                  |
| Does DOMPurify replace Trusted Types?          | No. They complement each other.                                          |
| Is textContent safer than innerHTML?           | Yes, for displaying plain text.                                          |
| Does HttpOnly prevent DOM XSS?                 | No. It restricts JavaScript cookie access.                               |
| Does CSP Report-Only block attacks?            | No. It reports violations without enforcing the policy.                  |
| Can React prevent all DOM XSS?                 | No. Unsafe sinks and third-party libraries still need review.            |
| Is an origin allowlist sufficient for scripts? | Not always. Validate paths and use trusted static resources.             |
| Does JSDOM test Trusted Types enforcement?     | No. Use a supporting real browser.                                       |
| What if a dependency uses innerHTML?           | Audit it, update or replace it, and configure explicit safe integration. |
| Is Trusted Types supported everywhere?         | No. Browser support varies; use defense in depth.                        |

## **14. Important production considerations**

- Trusted Types enforcement is not a substitute for input validation, output encoding, or a strong CSP.
- Never create a permissive default policy just to silence violations.
- Avoid `eval`, `new Function`, and string-based script execution.
- Keep DOMPurify updated.
- Avoid sanitizing HTML and then modifying it with unsafe transformations.
- Restrict script loading with CSP and, where appropriate, Subresource Integrity.
- Test the actual production CSP header, not just development configuration.
- Treat third-party HTML and API responses as untrusted.

**Interview takeaway:** Trusted Types changes the security model from allowing arbitrary strings into dangerous DOM sinks to requiring explicitly created trusted values. DOMPurify provides sanitization, CSP enforces the policy, and automated tests prevent regressions.
