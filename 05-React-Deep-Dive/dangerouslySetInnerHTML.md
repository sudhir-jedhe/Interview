***dangerouslySetInnerHTML.md***

Using `dangerouslySetInnerHTML` in React allows you to directly set HTML content from a string, bypassing React's default behavior of escaping content to prevent cross-site scripting (XSS) attacks. This feature can be useful in certain situations, but it comes with significant risks if not used carefully. Here's a detailed breakdown of its significance and when (or why) you should use it:

### 1. **What is `dangerouslySetInnerHTML`?**

In React, `dangerouslySetInnerHTML` is a property used to set HTML content directly inside a component. It is a way to inject raw HTML into the React component, which is typically not recommended because it could lead to security vulnerabilities.

```jsx
function MyComponent() {
  const htmlContent = "<p>This is some <strong>HTML</strong> content</p>";

  return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />;
}
```

### 2. **Why the "Dangerous" Label?**

The term "dangerous" in `dangerouslySetInnerHTML` is a warning. By default, React escapes HTML content to prevent any executable scripts from being injected into the DOM. This is important to avoid security risks, especially **cross-site scripting (XSS)** attacks, where malicious code could be injected into the application.

```jsx
// Example of XSS vulnerability (unsafe content)
const unsafeHtml = "<img src='x' onerror='alert(1)' />";
```

If React didn’t escape this content, the malicious script would execute when rendered.

### 3. **When to Use `dangerouslySetInnerHTML`?**

`dangerouslySetInnerHTML` is useful in cases where you need to render content that includes raw HTML, and you trust that content, such as:

- Rendering **user-generated content** that contains valid HTML (e.g., rich text editors or Markdown rendering).
- Displaying **static HTML content** that’s part of your application's data, such as descriptions, news articles, or blog posts.
- When integrating with **third-party libraries** that generate HTML directly (e.g., embedding widgets, rich text, or if you’re rendering HTML from an external source like a CMS).

### 4. **Security Risks and Mitigation**

While `dangerouslySetInnerHTML` gives you direct control over HTML, it also bypasses React's sanitization and security features, which can lead to **XSS vulnerabilities**. To mitigate the risks:

- **Sanitize HTML**: Before setting HTML content, sanitize it to ensure that any malicious content is removed. You can use libraries like [DOMPurify](https://github.com/cure53/DOMPurify) to clean HTML.

  ```javascript
  import DOMPurify from "dompurify";

  function MyComponent() {
    const rawHtml = "<script>alert('XSS!')</script><p>Hello</p>";
    const sanitizedHtml = DOMPurify.sanitize(rawHtml);

    return <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />;
  }
  ```

- **Limit user input**: If you are allowing users to input HTML, carefully define and limit the types of HTML and JavaScript they can use.

### 5. **Alternatives**

Whenever possible, avoid using `dangerouslySetInnerHTML`. Instead:

- Use **React components** to safely render dynamic content. If you’re working with user-generated content, consider a rich text editor like [Draft.js](https://draftjs.org/) or [Quill](https://quilljs.com/) that can handle sanitization for you.
- For markdown rendering, use libraries like [react-markdown](https://github.com/remarkjs/react-markdown) that safely convert markdown into HTML.

### 6. **Best Practices**

- **Avoid user-generated HTML**: If you're dealing with untrusted content, always sanitize it before rendering. Avoid using `dangerouslySetInnerHTML` for user-generated HTML unless absolutely necessary.
- **Understand the source of the HTML**: When using `dangerouslySetInnerHTML`, ensure the source of the HTML is trusted and sanitized.
- **Content Security Policy (CSP)**: Implementing a CSP header can add an additional layer of protection by restricting the execution of inline scripts.

### 7. **Conclusion**

`dangerouslySetInnerHTML` gives you direct access to raw HTML in React components, but it should be used carefully due to its potential to open up your application to XSS attacks. Always sanitize HTML before injecting it into the DOM, and consider safer alternatives like using React components to render content or libraries designed to handle HTML rendering securely.

# `dangerouslySetInnerHTML`**&#x20;in React — technical review**

Your notes cover the main purpose of `dangerouslySetInnerHTML`, its XSS risks, sanitization, and alternatives. This is an important senior React interview topic, particularly when working with CMS content, rich-text editors, Markdown, and user-generated content.

There are a few technical points worth refining.

## **1. What is&#x20;**`dangerouslySetInnerHTML`**?**

`dangerouslySetInnerHTML` allows React to insert raw HTML into a DOM element instead of treating the content as ordinary text.

**Normal React rendering:**

```javascript
function App() {
  const content = "<h1>Hello React</h1>";

  return <div>{content}</div>;
}
```

Output: The browser displays the literal HTML text.

**Using&#x20;**`dangerouslySetInnerHTML`**:**

```javascript
function App() {
  const content = "<h1>Hello React</h1>";

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: content,
      }}
    />
  );
}
```

Output: The browser renders an actual heading.

The `__html` property is required.

## **2. Why is it dangerous?**

React automatically escapes text interpolated into JSX.

For example:

```javascript
function App() {
  const userInput = "<img src=x onerror=alert(1)>";

  return <div>{userInput}</div>;
}
```

React displays the input as text rather than interpreting it as HTML.

However:

```javascript
function App() {
  const userInput = "<img src=x onerror=alert(1)>";

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: userInput,
      }}
    />
  );
}
```

The browser interprets the string as HTML, potentially executing an injected event handler.

This is a potential **Cross-Site Scripting (XSS)** vulnerability.

Important distinction: React does not sanitize HTML supplied through `dangerouslySetInnerHTML`. It is the application's responsibility to ensure that the HTML is safe.

## **3. How do you prevent XSS attacks?**

Use an HTML sanitization library such as DOMPurify.

**Example:**

```javascript
import DOMPurify from "dompurify";

function SafeHtml({ html }) {
  const sanitizedHtml = DOMPurify.sanitize(html);

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: sanitizedHtml,
      }}
    />
  );
}
```

DOMPurify removes potentially dangerous HTML and attributes according to its sanitization rules.

For production applications, consider:

- Use a restrictive allowlist of permitted HTML elements and attributes.
- Sanitize content close to the point where it enters the DOM.
- Do not modify sanitized HTML afterward in ways that reintroduce unsafe markup.
- Configure DOMPurify appropriately for your environment.
- Use server-side sanitization when HTML is stored or distributed to multiple consumers.

**Important:** Sanitization must happen before HTML is inserted into the DOM, not after rendering.

## **4. When should you use&#x20;**`dangerouslySetInnerHTML`**?**

| Scenario                | Recommended approach                                                       |
| ----------------------- | -------------------------------------------------------------------------- |
| Plain text              | Normal JSX                                                                 |
| CMS HTML content        | Sanitize, then render                                                      |
| Rich-text editor output | Sanitize, then render                                                      |
| Markdown content        | Use a safe Markdown renderer                                               |
| Static React UI         | Normal JSX components                                                      |
| Third-party HTML widget | Prefer its supported integration API; otherwise validate and sanitize HTML |

Example: A blogging platform receives HTML from a CMS.

```javascript
function BlogArticle({ article }) {
  return (
    <article>
      <h1>{article.title}</h1>

      <div
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(article.content),
        }}
      />
    </article>
  );
}
```

## **5. What are the alternatives?**

**A. Normal React components**

```javascript
function Article() {
  return (
    <article>
      <h1>React Introduction</h1>
      <p>React is a JavaScript library.</p>
      <strong>Learn React</strong>
    </article>
  );
}
```

**B. React Markdown**

Use react-markdown when the source is Markdown rather than HTML.

```javascript
import ReactMarkdown from "react-markdown";

function Article({ markdown }) {
  return <ReactMarkdown>{markdown}</ReactMarkdown>;
}
```

For untrusted Markdown, avoid enabling raw HTML without a carefully configured sanitization pipeline. Also validate URL protocols and any custom plugins or components.

**C. Rich-text editors**

Libraries such as Quill can provide rich-text editing interfaces. However, an editor does not automatically make all generated HTML safe for every rendering context. Sanitize the output before injecting it.

## **6. Important corrections to your notes**

| Original statement                    | Correction                                                                                              |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| React sanitizes normal JSX            | React escapes text; escaping is not the same as HTML sanitization.                                      |
| DOMPurify makes HTML completely safe  | It reduces HTML injection risks but must be configured appropriately.                                   |
| Rich-text editors handle sanitization | Editors are not a substitute for an explicit sanitization strategy.                                     |
| CSP prevents XSS                      | CSP is an additional defense, not a replacement for sanitization.                                       |
| Trusted HTML can be inserted directly | Trust must be based on the content's provenance and security guarantees, not simply where it came from. |

# **Senior React interview questions**

Here are 15 practical scenario-based questions worth preparing.

1. What happens internally when React renders `dangerouslySetInnerHTML`?
2. Why does React escape normal JSX strings but not `dangerouslySetInnerHTML` content?
3. What is the difference between HTML escaping and HTML sanitization?
4. How would you render HTML returned by a CMS safely?
5. How would you prevent stored XSS in a rich-text editor application?
6. What is DOMPurify, and how does it help prevent XSS?
7. Why is sanitizing HTML on the frontend alone insufficient for some applications?
8. Can an HTML string containing a `<script>` element always execute when inserted using `dangerouslySetInnerHTML`?
9. What are DOM-based XSS, reflected XSS, and stored XSS?
10. What is the purpose of Content Security Policy (CSP)?
11. What happens if React updates an element that already uses `dangerouslySetInnerHTML`?
12. Why should you avoid mixing React-managed children with `dangerouslySetInnerHTML` on the same element?
13. How would you safely render Markdown containing HTML?
14. What are the security risks of allowing arbitrary HTML attributes and URL protocols?
15. How would you test a React component that renders sanitized HTML?

**My recommendation:** Pay particular attention to questions 3, 4, 6, 7, 8, and 12. They test whether you understand the difference between React's rendering behavior and actual browser security.

**Interview takeaway:** `dangerouslySetInnerHTML` is a rendering mechanism, not a sanitization mechanism. React escapes ordinary JSX text, but applications must explicitly sanitize untrusted HTML before inserting it into the DOM.

# **Senior React Interview:&#x20;**`dangerouslySetInnerHTML`**&#x20;— 15 Questions and Answers**

These answers focus on React internals, browser behavior, security, and practical production scenarios.

## **1. What happens internally when React renders&#x20;**`dangerouslySetInnerHTML`**?**

React uses the `__html` property to insert an HTML string into a DOM element.

Example:

```javascript
function App() {
  const html = "<h2>Hello React</h2>";

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: html,
      }}
    />
  );
}
```

Conceptually, React performs an operation similar to:

```javascript
element.innerHTML = html;
```

Internally:

1. React receives the `dangerouslySetInnerHTML` prop.
2. It validates that the object contains the expected `__html` property.
3. During DOM updates, React sets the element's HTML content.
4. The browser parses the HTML string and creates DOM nodes.
5. The browser renders those nodes.

**Important points:**

- React does not sanitize the HTML.
- The browser interprets the HTML.
- Existing DOM children may be replaced.
- React expects you not to provide normal React children alongside `dangerouslySetInnerHTML`.

Interview answer: React uses the DOM's HTML insertion mechanism to insert raw HTML rather than creating individual React-managed child elements.

## **2. Why does React escape normal JSX strings but not&#x20;**`dangerouslySetInnerHTML`**&#x20;content?**

React escapes normal JSX text to prevent HTML from being interpreted as executable markup.

Example:

```javascript
function App() {
  const input = "<img src=x onerror=alert(1)>";

  return <div>{input}</div>;
}
```

The browser displays the input as text.

However:

```javascript
function App() {
  const input = "<img src=x onerror=alert(1)>";

  return (
    <div dangerouslySetInnerHTML={{ __html: input }} />
  );
}
```

The browser parses it as HTML, potentially triggering the event handler.

| Normal JSX                        | dangerouslySetInnerHTML             |
| --------------------------------- | ----------------------------------- |
| Treats strings as text            | Treats strings as HTML              |
| React escapes text                | No automatic sanitization           |
| Safer for untrusted text          | Requires explicit security handling |
| React creates/manages child nodes | Browser parses inserted markup      |

**Interview answer:** React escapes normal JSX strings because they are intended to represent text. `dangerouslySetInnerHTML` explicitly tells React that the supplied value should be interpreted as HTML.

## **3. What is the difference between HTML escaping and HTML sanitization?**

These are two different security techniques.

**HTML escaping**

Converts special characters into their HTML entity representations so the browser displays them as text.

Example:

```javascript
const input = "<script>alert(1)</script>";
```

Escaped representation:

```html
&lt;script&gt;alert(1)&lt;/script&gt;
```

The browser displays the string instead of interpreting it as a script element.

**HTML sanitization**

Examines HTML and removes or modifies potentially dangerous elements, attributes, and URL values while preserving permitted formatting.

Example:

```html
<p>Hello <strong>React</strong></p>
<img src="x" onerror="alert(1)">
```

A sanitizer might produce:

```html
<p>Hello <strong>React</strong></p>
<img src="x">
```

| HTML escaping                                                  | HTML sanitization            |
| -------------------------------------------------------------- | ---------------------------- |
| Converts special characters                                    | Removes unsafe HTML          |
| Displays markup as text                                        | Preserves permitted HTML     |
| Useful for plain text                                          | Useful for rich-text content |
| Prevents interpretation as markup in the relevant text context | Reduces HTML injection risks |

**Interview answer:** Escaping makes HTML display as text, whereas sanitization allows selected HTML while removing potentially dangerous content.

## **4. How would you render HTML returned by a CMS safely?**

**Real-world scenario:**

A company has a blogging application. The CMS returns article content containing paragraphs, headings, links, and images.

We need to render this content without introducing XSS vulnerabilities.

Use DOMPurify before inserting the HTML.

```javascript
import DOMPurify from "dompurify";

function BlogArticle({ article }) {
  const safeHtml = DOMPurify.sanitize(
    article.content,
    {
      USE_PROFILES: { html: true },
    }
  );

  return (
    <article>
      <h1>{article.title}</h1>

      <div
        dangerouslySetInnerHTML={{
          __html: safeHtml,
        }}
      />
    </article>
  );
}

export default BlogArticle;
```

Additional production considerations:

- Validate CMS content on the server.
- Allow only required HTML elements and attributes.
- Restrict URL protocols.
- Sanitize again at the rendering boundary if appropriate.
- Apply a Content Security Policy.
- Keep DOMPurify updated.

**Interview answer:** I would treat CMS HTML as untrusted, sanitize it using DOMPurify, and only then render it through `dangerouslySetInnerHTML`.

## **5. How would you prevent stored XSS in a rich-text editor application?**

**Real-world scenario:**

A user creates an article using a rich-text editor. The application saves the HTML in a database. Another user opens that article.

If malicious HTML is stored and rendered without sanitization, it can affect other users.

This is called stored XSS.

Recommended architecture:

**1. Rich-text editor**

User creates article content

**2. Backend validation and sanitization**

Validate allowed HTML and attributes

**3. Database**

Store content according to the application's sanitization policy

**4. Frontend sanitization**

Sanitize at the HTML rendering boundary

**5. Safe HTML rendering**

Render permitted content

Example:

```javascript
import DOMPurify from "dompurify";

function ArticleContent({ content }) {
  const cleanHtml = DOMPurify.sanitize(content);

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: cleanHtml,
      }}
    />
  );
}
```

**Additional security measures:**

- Server-side sanitization and validation.
- Authorization checks for editing and publishing.
- Restrictive HTML allowlists.
- CSP headers.
- Security testing of stored content.

The backend should never rely on frontend sanitization for security.

## **6. What is DOMPurify, and how does it help prevent XSS?**

DOMPurify is an open-source HTML sanitization library.

It removes potentially dangerous HTML elements, attributes, and URL values while preserving allowed formatting.

Example:

```javascript
import DOMPurify from "dompurify";

const dirtyHtml = `
  <h2>React</h2>
  <img src="x" onerror="alert(1)">
  <script>alert("XSS")</script>
`;

const cleanHtml = DOMPurify.sanitize(dirtyHtml);

console.log(cleanHtml);
```

The resulting HTML retains permitted content but removes dangerous markup.

It can also be configured:

```javascript
const cleanHtml = DOMPurify.sanitize(dirtyHtml, {
  ALLOWED_TAGS: [
    "p",
    "h1",
    "h2",
    "strong",
    "em",
    "ul",
    "li",
    "a",
  ],
  ALLOWED_ATTR: [
    "href",
    "title",
  ],
});
```

**Why use it?**

- Helps prevent HTML-based XSS.
- Supports configurable allowlists.
- Can sanitize HTML in browser and supported server environments.
- Preserves legitimate rich-text formatting.

Note: DOMPurify is not a complete application security solution. URL handling, server configuration, CSP, and other injection contexts still need attention.

## **7. Why is sanitizing HTML on the frontend alone insufficient for some applications?**

Consider an application where the same CMS content is consumed by:

- React web application.
- Mobile application.
- Admin dashboard.
- Email generation service.
- Public API.

If only the React frontend sanitizes HTML, other consumers might display the original unsafe content.

Example:

```plaintext
CMS
 |
Backend API
 |
Database
 |
 +---- React application
 |
 +---- Mobile application
 |
 +---- Admin application
```

The React application might sanitize its content, but the mobile application or another consumer might not.

Therefore:

1. Validate and sanitize at appropriate backend trust boundaries.
2. Apply context-specific output encoding.
3. Sanitize again at the frontend HTML insertion boundary when necessary.
4. Ensure every consumer follows the correct security policy.

**Important:** HTML sanitization is context-dependent. HTML safe for insertion into an HTML body is not automatically safe inside JavaScript, CSS, or URL contexts.

## **8. Can an HTML string containing a&#x20;**`<script>`**&#x20;element always execute when inserted using&#x20;**`dangerouslySetInnerHTML`**?**

**No.**

This is a common interview trap.

Example:

```javascript
function App() {
  const html = `
    <script>
      alert("Hello");
    </script>
  `;

  return (
    <div dangerouslySetInnerHTML={{ __html: html }} />
  );
}
```

Scripts inserted through the `innerHTML` mechanism generally do not execute just because the browser parsed them.

However, this does not mean the HTML is safe.

For example:

```javascript
const html = `
  <img
    src="invalid-image"
    onerror="alert('XSS')"
  />
`;
```

An event handler can execute when its associated event occurs.

Other dangerous HTML mechanisms include:

- Event-handler attributes.
- Unsafe URL schemes.
- Certain embedded elements.
- Other browser-supported injection mechanisms.

**Interview answer:** Script elements inserted through `innerHTML` generally do not execute, but other HTML injection vectors, such as event-handler attributes, can still execute JavaScript. Therefore, sanitization is essential.

## **9. What are DOM-based XSS, reflected XSS, and stored XSS?**

These are three common XSS categories.

| Type          | Explanation                                                                             | Example                                         |
| ------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------- |
| Stored XSS    | Malicious content is saved and later displayed to users                                 | Unsafe article stored in database               |
| Reflected XSS | Malicious input is immediately reflected in a server response                           | Search query included unsafely in returned HTML |
| DOM-based XSS | Client-side JavaScript processes untrusted input and inserts it into an unsafe DOM sink | URL parameter passed to `innerHTML`             |

**DOM-based XSS example:**

```javascript
const params = new URLSearchParams(
  window.location.search
);

const message = params.get("message");

document.getElementById("output").innerHTML =
  message;
```

This is unsafe because untrusted URL input is inserted as HTML.

Safer approach:

```javascript
document.getElementById("output").textContent =
  message;
```

If HTML is genuinely required, sanitize it using an appropriate sanitizer.

**Interview takeaway:** Stored and reflected XSS often describe how malicious input reaches a victim, while DOM-based XSS describes a client-side injection vulnerability.

## **10. What is the purpose of Content Security Policy (CSP)?**

CSP is a browser security mechanism configured through HTTP response headers.

It controls which sources are permitted to load or execute resources.

Example:

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  object-src 'none';
  base-uri 'self';
  frame-ancestors 'self';
```

Explanation:

| Directive         | Purpose                                 |
| ----------------- | --------------------------------------- |
| `default-src`     | Default resource source policy          |
| `script-src`      | Controls JavaScript sources             |
| `style-src`       | Controls CSS sources                    |
| `img-src`         | Controls image sources                  |
| `object-src`      | Controls plugin/object sources          |
| `base-uri`        | Restricts base URLs                     |
| `frame-ancestors` | Controls which sites can embed the page |

CSP helps reduce the impact of certain XSS attacks by restricting executable scripts and other resources.

**Senior-level points:**

- Prefer nonce-based or hash-based script policies where appropriate.
- Avoid allowing arbitrary inline scripts.
- Start with report-only mode when introducing a policy.
- Monitor CSP violations.
- Do not consider CSP a replacement for sanitization.

## **11. What happens if React updates an element that already uses&#x20;**`dangerouslySetInnerHTML`**?**

React manages updates based on changes to the `dangerouslySetInnerHTML` prop.

Example:

```javascript
function App() {
  const [message, setMessage] = React.useState(
    "<p>Hello</p>"
  );

  return (
    <>
      <button
        onClick={() =>
          setMessage("<h2>Updated content</h2>")
        }
      >
        Update
      </button>

      <div
        dangerouslySetInnerHTML={{
          __html: message,
        }}
      />
    </>
  );
}
```

When the HTML value changes, React updates the DOM HTML content.

Conceptually:

```javascript
element.innerHTML = newHtml;
```

Consequences:

- Previous child DOM nodes are replaced.
- Event listeners attached directly to replaced child nodes are lost.
- Browser parsing happens again.
- The new content must also be sanitized.

**Performance consideration:** Replacing a large HTML subtree can be expensive. Avoid unnecessary changes to large HTML strings.

## **12. Why should you avoid mixing React-managed children with&#x20;**`dangerouslySetInnerHTML`**&#x20;on the same element?**

React expects to control the child content of an element.

This is incorrect:

```javascript
function App() {
  return (
    <div
      dangerouslySetInnerHTML={{
        __html: "<p>Hello</p>",
      }}
    >
      <h2>React Child</h2>
    </div>
  );
}
```

React throws an error because both child-rendering approaches are being used together.

Why?

- React manages normal JSX children through its reconciliation process.
- `dangerouslySetInnerHTML` directly controls the DOM's HTML content.
- Both approaches would compete to manage the same child content.

Correct approach:

```javascript
function App() {
  return (
    <div
      dangerouslySetInnerHTML={{
        __html: "<p>Hello</p>",
      }}
    />
  );
}
```

Or:

```javascript
function App() {
  return (
    <div>
      <h2>React Child</h2>
      <p>Hello</p>
    </div>
  );
}
```

**Interview answer:** An element should use either React-managed children or raw HTML insertion, not both.

## **13. How would you safely render Markdown containing HTML?**

**Real-world scenario:**

A documentation platform allows users to write Markdown with headings, links, code blocks, and formatting.

Use a Markdown renderer rather than manually converting Markdown to HTML.

Example using react-markdown:

```javascript
import ReactMarkdown from "react-markdown";

function MarkdownContent({ content }) {
  return (
    <ReactMarkdown>
      {content}
    </ReactMarkdown>
  );
}
```

By default, `react-markdown` does not enable arbitrary raw HTML parsing.

If raw HTML is enabled using `rehype-raw`, add sanitization:

```javascript
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";

function MarkdownContent({ content }) {
  return (
    <ReactMarkdown
      rehypePlugins={[
        rehypeRaw,
        rehypeSanitize,
      ]}
    >
      {content}
    </ReactMarkdown>
  );
}
```

The order matters:

1. Parse Markdown.
2. Parse embedded raw HTML.
3. Sanitize the resulting syntax tree.
4. Render permitted content.

**Interview answer:** I prefer `react-markdown` because it renders Markdown through React elements. If raw HTML is required, I enable HTML parsing only with a sanitization plugin.

## **14. What are the security risks of allowing arbitrary HTML attributes and URL protocols?**

An attacker may inject dangerous event handlers or URLs.

**Example 1: Event handler**

```html
<img src="x" onerror="alert(1)">
```

The event handler may execute JavaScript.

**Example 2: Unsafe URL protocol**

```html
<a href="javascript:alert(1)">
  Click here
</a>
```

The `javascript:` protocol can execute JavaScript when activated in supported browser contexts.

**Example 3: Unsafe embedded content**

```html
<iframe src="untrusted-content"></iframe>
```

Untrusted embedded content may introduce additional security and privacy risks.

Recommended approach:

- Restrict HTML elements.
- Restrict HTML attributes.
- Allow only appropriate URL protocols, such as `https:` and `http:`, where needed.
- Reject event-handler attributes such as `onclick`.
- Avoid arbitrary iframe embedding.
- Use a sanitizer with a carefully configured allowlist.

Example:

```javascript
const cleanHtml = DOMPurify.sanitize(dirtyHtml, {
  ALLOWED_TAGS: [
    "p",
    "strong",
    "em",
    "a",
    "ul",
    "li",
  ],
  ALLOWED_ATTR: [
    "href",
    "title",
  ],
  ALLOW_UNKNOWN_PROTOCOLS: false,
});
```

Do not enable unknown URL protocols just to make links work.

## **15. How would you test a React component that renders sanitized HTML?**

Use:

- Jest or Vitest for test execution.
- React Testing Library for component rendering and assertions.
- DOMPurify for sanitization.

Example component:

```javascript
import DOMPurify from "dompurify";

function SafeHtml({ html }) {
  const cleanHtml = DOMPurify.sanitize(html);

  return (
    <div
      data-testid="content"
      dangerouslySetInnerHTML={{
        __html: cleanHtml,
      }}
    />
  );
}

export default SafeHtml;
```

Test cases:

```javascript
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import SafeHtml from "./SafeHtml";

describe("SafeHtml", () => {
  it("renders valid HTML", () => {
    render(
      <SafeHtml html="<p>Hello React</p>" />
    );

    expect(
      screen.getByText("Hello React")
    ).toBeInTheDocument();
  });

  it("removes script elements", () => {
    render(
      <SafeHtml
        html='<script>alert("XSS")</script><p>Safe</p>'
      />
    );

    expect(
      screen.getByText("Safe")
    ).toBeInTheDocument();

    expect(
      document.querySelector("script")
    ).toBeNull();
  });

  it("removes dangerous event handlers", () => {
    render(
      <SafeHtml
        html='<img src="x" onerror="alert(1)" />'
      />
    );

    const img = screen.getByRole("img");

    expect(img).not.toHaveAttribute("onerror");
  });
});
```

Other useful test cases:

- Unsafe URL protocols are removed.
- Allowed HTML tags remain.
- Disallowed attributes are removed.
- Empty HTML renders correctly.
- Malformed HTML is handled safely.
- Sanitization works for multiple content updates.

**Important:** These tests verify DOM output, not whether a browser successfully executes or blocks every possible attack. Security testing should also include browser-level tests and sanitizer regression tests.

# **Final interview revision sheet**

| Question | Key concept to remember              |
| -------- | ------------------------------------ |
| 1        | React uses DOM HTML insertion        |
| 2        | JSX escaping vs raw HTML             |
| 3        | Escaping vs sanitization             |
| 4        | Sanitize CMS HTML                    |
| 5        | Stored XSS prevention                |
| 6        | DOMPurify                            |
| 7        | Backend and frontend security        |
| 8        | Script elements vs event handlers    |
| 9        | Three types of XSS                   |
| 10       | Content Security Policy              |
| 11       | DOM subtree replacement              |
| 12       | React children conflict              |
| 13       | Markdown sanitization                |
| 14       | Dangerous attributes and URL schemes |
| 15       | React Testing Library security tests |

## **Five important points to remember for a senior interview**

1. React escaping is not HTML sanitization.
2. `dangerouslySetInnerHTML` does not sanitize supplied HTML.
3. DOMPurify helps prevent HTML-based XSS.
4. Backend validation and frontend sanitization serve complementary purposes.
5. CSP is an additional security layer, not a replacement for sanitization.

**Strong senior-level interview statement:**

"I use `dangerouslySetInnerHTML` only when rendering actual HTML is necessary, such as CMS or rich-text content. I treat the HTML as untrusted, sanitize it using DOMPurify with an appropriate allowlist, validate it at backend boundaries, and apply CSP as an additional defense. For ordinary dynamic content, I prefer React's normal JSX rendering."
