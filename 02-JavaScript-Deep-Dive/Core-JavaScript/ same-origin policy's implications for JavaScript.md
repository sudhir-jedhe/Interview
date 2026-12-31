# **Same-Origin Policy (SOP) and Its Implications for JavaScript – Senior React Developer Interview Guide**

The **Same-Origin Policy (SOP)** is an important browser security mechanism that restricts how JavaScript running on one website can access resources belonging to another website.

It protects users from malicious websites attempting to read sensitive information from other websites.

Let's understand it with examples, browser behavior, React applications, APIs, CORS, and interview scenarios.

## **1. What is the Same-Origin Policy?**

Same-Origin Policy is a browser security rule that restricts interactions between documents and resources from different origins.

An **origin** consists of three parts:

1. Protocol (scheme)
2. Domain (hostname)
3. Port

For example:

```plaintext
https://example.com:443
```

**Origin structure**

\*\*https\://\*\*

Protocol

**example.com**

Hostname

**:443**

Port

All three must match for two URLs to have the same origin.

## **2. When are two URLs considered same-origin?**

Consider the following examples.

Assume the original website is:

```plaintext
https://example.com:443
```

| URL                         | Same origin? | Reason                                 |
| --------------------------- | ------------ | -------------------------------------- |
| `https://example.com`       | Yes          | Same protocol, host and effective port |
| `https://example.com/about` | Yes          | Path does not affect origin            |
| `http://example.com`        | No           | Different protocol                     |
| `https://api.example.com`   | No           | Different hostname                     |
| `https://example.com:8080`  | No           | Different port                         |
| `https://other.com`         | No           | Different hostname                     |

**Important interview point:** Subdomains are different origins.

For example:

```plaintext
https://app.example.com
https://api.example.com
```

These are different origins, even though they share the same parent domain.

## **3. Why does Same-Origin Policy exist?**

Imagine you are logged into your banking website:

```plaintext
https://bank.example.com
```

Now you open a malicious website in another tab:

```plaintext
https://malicious.example
```

The malicious website runs JavaScript.

Without browser security restrictions, its JavaScript could potentially attempt to read sensitive information from your banking website.

SOP prevents JavaScript from freely reading cross-origin resources.

[Preventing XSS Attacks](https://images.openai.com/static-rsc-4/-3KlTKSzlQRxLzgF--PXC49eyfoEyXMG-iTZ4XH3LWw-s5xwc66BBJ9_U2YW6hNjsgv9d1cXXltS7lYHPnuyQHc_GhgpaviR_HWP6AV9gd99b7_TFBDPnO_jD7Aymr9JJQif6W3OpRfwMRqmceIZMIUAku1uxmFDQ0ljqWMglJk?purpose=inline)

[goteleport.com](https://goteleport.com/blog/xss-attacks/?utm_source=chatgpt.com)

**Main objectives:**

- Protect sensitive user information.
- Prevent unauthorized cross-origin data access.
- Isolate websites from each other.
- Reduce risks associated with malicious scripts.
- Protect authenticated browser sessions from cross-origin reading attacks.

Note: SOP is not a complete defense against CSRF or XSS. Those require additional security measures.

## **4. What are the implications of SOP for JavaScript?**

This is the most important interview question.

JavaScript running on one origin cannot freely read data from another origin.

### **Example: Same-origin request**

Suppose React runs on:

```plaintext
http://localhost:3000
```

And the API runs on:

```plaintext
http://localhost:3000/api/users
```

JavaScript can access the response normally.

```javascript
async function fetchUsers() {
  const response = await fetch("/api/users");

  const users = await response.json();

  console.log(users);
}
```

### **Example: Cross-origin request**

React:

```plaintext
http://localhost:3000
```

API:

```plaintext
http://localhost:5000
```

These are different origins because their ports differ.

```javascript
async function fetchUsers() {
  const response = await fetch("http://localhost:5000/api/users");

  const users = await response.json();

  console.log(users);
}
```

If the API does not permit the frontend origin through CORS, the browser blocks JavaScript from accessing the response.

You may see an error similar to:

```plaintext
Access to fetch at 'http://localhost:5000/api/users'
from origin 'http://localhost:3000'
has been blocked by CORS policy.
```

## **5. Does SOP block all cross-origin requests?**

No. This is a common interview trap.

SOP primarily restricts cross-origin reading and certain interactions. Browsers still permit several types of cross-origin resource loading.

| Resource        | Cross-origin behavior                        |
| --------------- | -------------------------------------------- |
| Images          | Generally allowed to display                 |
| Scripts         | Can generally be loaded                      |
| CSS stylesheets | Can generally be loaded                      |
| Fonts           | Subject to CORS restrictions                 |
| Fetch API       | Response access subject to CORS              |
| XMLHttpRequest  | Response access subject to CORS              |
| iframe          | Cross-origin DOM access restricted           |
| Canvas          | Drawing cross-origin images can taint canvas |

For example:

```html
<img src="https://other-site.com/image.jpg" />
```

The image can generally display, but JavaScript cannot freely read its pixel data through canvas without appropriate CORS permission.

### **Canvas example**

```javascript
const image = new Image();

image.src = "https://other-site.com/image.jpg";

image.onload = () => {
  const canvas = document.createElement("canvas");

  const context = canvas.getContext("2d");

  context.drawImage(image, 0, 0);

  // May throw SecurityError
  const pixels = context.getImageData(0, 0, 100, 100);
};
```

The browser can mark the canvas as tainted when a cross-origin image is drawn without appropriate CORS authorization.

## **6. What is the difference between SOP and CORS?**

These concepts are closely related but not identical.

**SOP:** Browser security policy that restricts cross-origin access.

**CORS:** A mechanism through which a server explicitly allows certain cross-origin requests and response sharing.

[CORS Security: Beyond Basic Configuration](https://images.openai.com/static-rsc-4/2Bdf6avFsqX35SpKTMcMgnJC-J_lqtRtodJ4NYYGo80EvyuDoIm1iCcbyQNzFKkiEdFfWZam3EZ6H-kTOYp3vWjIWMi0mRRSAqR1qr_rvbj1t_g8YL8c0NvjvSVsiWFj7J4afoBqhobLkTm0ib9Ps3VR3jsVYuTOi6o6c5gJGA0?purpose=inline)

[aikido.dev](https://www.aikido.dev/blog/cors-security-beyond-basic-configuration?utm_source=chatgpt.com)

### **Example**

Frontend:

```plaintext
http://localhost:3000
```

Backend:

```plaintext
http://localhost:5000
```

Backend response:

```http
Access-Control-Allow-Origin: http://localhost:3000
```

This tells the browser that the specified frontend origin is allowed to access the response.

### **Node.js Express example**

```javascript
import express from "express";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
  }),
);

app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "John" },
    { id: 2, name: "David" },
  ]);
});

app.listen(5000);
```

Now the React frontend can read the permitted API response.

**Important:** CORS is enforced by the browser. Adding CORS headers does not make an otherwise unauthorized server request safe, and CORS is not authentication.

## **7. What is a CORS Preflight Request?**

A preflight request is an HTTP `OPTIONS` request sent by the browser before certain cross-origin requests.

It checks whether the server permits the intended method and headers.

For example:

```javascript
fetch("http://localhost:5000/api/users", {
  method: "PUT",

  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer token",
  },

  body: JSON.stringify({
    name: "John",
  }),
});
```

The browser may first send:

```http
OPTIONS /api/users HTTP/1.1
Origin: http://localhost:3000
Access-Control-Request-Method: PUT
Access-Control-Request-Headers: authorization,content-type
```

Server response:

```http
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS
Access-Control-Allow-Headers: Authorization, Content-Type
```

If the preflight succeeds, the browser sends the actual request.

```plaintext

React Application
       |
       | OPTIONS (preflight)
       v
Backend API
       |
       | CORS permission granted
       v
Browser sends actual PUT
       |
       v
Backend API
       |
       | Response + CORS headers
       v
React receives response

```

Not every cross-origin request triggers preflight. Certain simple requests can be sent without it.

## **8. What is the difference between Same-Origin and Same-Site?**

This is an important senior-level security concept.

**Same-origin** compares protocol, hostname and port.

**Same-site** uses the scheme and registrable domain, with additional browser rules.

Example:

```plaintext
https://app.example.com
https://api.example.com
```

- Same-origin: No.
- Same-site: Yes, assuming the same scheme and registrable domain.

Another example:

```plaintext
http://example.com
https://example.com
```

- Same-origin: No.
- Schemeful same-site: No, because the schemes differ.

Why does this matter?

Cookies use attributes such as `SameSite=Strict`, `SameSite=Lax`, and `SameSite=None` to control when cookies are sent in cross-site contexts.

SOP and cookie SameSite restrictions solve related but different security problems.

## **9. How does SOP affect iframes in JavaScript?**

Suppose you embed another website:

```html
<iframe id="myFrame" src="https://other-site.com"></iframe>
```

You try to access its document:

```javascript
const iframe = document.getElementById("myFrame");

console.log(iframe.contentWindow.document.body);
```

If the iframe is cross-origin, the browser blocks access to its document.

You can generally access limited window properties, but not the other origin's DOM or private JavaScript state.

### **How can two cross-origin windows communicate?**

Use `postMessage()`.

Parent:

```javascript
const iframe = document.getElementById("myFrame");

iframe.contentWindow.postMessage(
  { type: "GREETING", message: "Hello" },
  "https://other-site.com",
);
```

Iframe:

```javascript
window.addEventListener("message", (event) => {
  if (event.origin !== "https://parent-site.com") {
    return;
  }

  console.log(event.data);
});
```

**Security considerations:**

- Always validate `event.origin`.
- Validate message structure and expected values.
- Use a specific target origin instead of `*` whenever possible.
- Do not trust messages just because they came through `postMessage()`.

## **10. How does SOP affect localStorage and cookies?**

Storage APIs have their own origin-based security rules.

### **localStorage**

Different origins have separate storage areas.

```javascript
// On https://app.example.com
localStorage.setItem("user", "John");
```

JavaScript running on:

```plaintext
https://api.example.com
```

cannot directly access the first origin's localStorage.

### **Cookies**

Cookies have different scoping rules from localStorage.

For example:

```http
Set-Cookie: sessionId=abc123;
HttpOnly;
Secure;
SameSite=Lax;
```

- `HttpOnly`: JavaScript cannot read the cookie.
- `Secure`: Cookie is sent over secure connections.
- `SameSite`: Controls cross-site cookie sending.
- Cookie `Domain` and `Path` determine additional scope restrictions.

Important: Cookies are not strictly isolated by port in the same way as origins. Do not confuse cookie scope with localStorage or SOP origin boundaries.

# **11. Real-world React scenario: Frontend and backend on different origins**

Imagine a production application:

```plaintext
Frontend:
https://app.company.com

Backend:
https://api.company.com
```

React API call:

```typescript
const response = await fetch("https://api.company.com/users", {
  method: "GET",
  credentials: "include",
});
```

Backend needs suitable CORS configuration.

```javascript
app.use(
  cors({
    origin: "https://app.company.com",
    credentials: true,
  }),
);
```

Backend response needs:

```http
Access-Control-Allow-Origin: https://app.company.com
Access-Control-Allow-Credentials: true
```

Important: When credentials are included, `Access-Control-Allow-Origin: *` is not permitted.

Also, if authentication uses cross-site cookies, cookie settings such as `SameSite=None; Secure` may be necessary. Browser third-party-cookie policies can impose additional restrictions.

# **12. Senior React Interview – Scenario-Based Questions**

Here are 10 practical scenarios you should be able to explain.

| #   | Scenario                                              | Expected explanation                                                                    |
| --- | ----------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 1   | React API request fails with CORS error               | Check browser origin and backend CORS headers                                           |
| 2   | Two localhost apps use different ports                | Different origins                                                                       |
| 3   | An iframe cannot access its parent DOM                | Cross-origin isolation                                                                  |
| 4   | Cross-origin image displays but canvas fails          | Canvas tainting                                                                         |
| 5   | API request works in Postman but fails in browser     | Postman is not subject to browser CORS enforcement                                      |
| 6   | OPTIONS request fails                                 | Investigate preflight response and permitted headers/methods                            |
| 7   | Cookies are missing in cross-origin fetch             | Check credentials, cookie attributes and browser policies                               |
| 8   | Two subdomains need to communicate                    | CORS for API access or postMessage for window communication                             |
| 9   | localStorage data is unavailable on another subdomain | Different origin storage                                                                |
| 10  | CORS error occurs despite server returning 200        | Response may be blocked from JavaScript access due to missing or incorrect CORS headers |

## **13. Practical interview exercise**

## **SOP and CORS knowledge check**

Choose one answer per question.

0/5

**1. React runs on http\://localhost:3000 and API runs on http\://localhost:5000. Are they same-origin?**

Yes

No

**2. Can JavaScript freely access the DOM of a cross-origin iframe?**

Yes

No

**3. Which HTTP method is commonly used for CORS preflight?**

GET

POST

OPTIONS

PATCH

**4. Postman succeeds but browser fetch fails with CORS. Why?**

Postman enforces browser SOP

CORS is enforced by browsers, not ordinary Postman requests

API must always return JSON

React blocks all API calls

**5. Can https\://app.example.com directly read localStorage from https\://api.example.com?**

Yes

No

Check answers

## **14. Final interview revision**

Remember these distinctions:

| Concept      | Meaning                                                      |
| ------------ | ------------------------------------------------------------ |
| SOP          | Restricts cross-origin access                                |
| Origin       | Protocol + hostname + port                                   |
| CORS         | Server-controlled browser permission for cross-origin access |
| Preflight    | OPTIONS permission check                                     |
| postMessage  | Cross-origin window communication                            |
| localStorage | Isolated by origin                                           |
| SameSite     | Cookie cross-site sending policy                             |
| XSS          | Injection of malicious scripts                               |
| CSRF         | Abuse of a user's authenticated browser session              |

**Most important senior-level interview answer:**

SOP is a browser-enforced security mechanism that prevents JavaScript from freely reading resources belonging to another origin. When a React application needs to communicate with an API hosted on another origin, the backend must explicitly permit the frontend through CORS. SOP does not block every cross-origin request; it primarily restricts access to cross-origin data and document contents.

A strong senior developer should also understand the distinction between SOP, CORS, CSRF, XSS, cookie security, and browser storage isolation.
