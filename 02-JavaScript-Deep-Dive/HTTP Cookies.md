# **HTTP Cookies – Complete Senior Developer Interview Guide**

The article explains the fundamentals of HTTP cookies, but some statements need clarification for modern web development, especially around browser security, third-party cookies, `SameSite`, and authentication.

Let's understand cookies from a **React + Node.js + Express + browser architecture** perspective.

## **1. What is an HTTP cookie?**

An HTTP cookie is a small name-value piece of data stored by the browser and associated with a website.

The browser automatically sends matching cookies with applicable HTTP requests.

Example:

```http
HTTP/1.1 200 OK
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Lax; Path=/
```

The browser stores the cookie.

On a subsequent matching request:

```http
GET /dashboard HTTP/1.1
Host: example.com
Cookie: sessionId=abc123
```

The server reads the cookie and identifies the session associated with it.

**Important:** Cookies do not automatically store the user's entire profile or login information. Often, the cookie contains only a random session identifier, while the actual session data is stored on the server.

## **2. How HTTP cookies work**

## **Cookie request-response lifecycle**

**Browser**

User visits example.com

GET /login

**Node.js / Express server**

Validates credentials and creates a session

Set-Cookie response header

**Browser cookie storage**

Stores session cookie

Cookie request header on matching requests

**Server validates session**

Loads the user's authorized session

The key headers are:

| Header       | Purpose                                  |
| ------------ | ---------------------------------------- |
| `Set-Cookie` | Server asks browser to store a cookie    |
| `Cookie`     | Browser sends matching cookies to server |

Example:

```http
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Lax
```

```http
Cookie: sessionId=abc123
```

The browser does not send `Set-Cookie` back. It sends the cookie name and value through the `Cookie` request header.

## **3. Why are cookies important?**

Cookies are commonly used for three purposes.

| Purpose            | Example                       |
| ------------------ | ----------------------------- |
| Session management | Login sessions, shopping cart |
| Personalization    | Language, theme, preferences  |
| Tracking           | Analytics and advertising     |

One important correction to the article:

HTTP is stateless, but that does not mean the server cannot remember users. The server can maintain session state in a database, Redis, or another storage system and use a cookie identifier to find that state.

## **4. Types of cookies**

### **A. Session cookies**

A session cookie normally has no `Expires` or `Max-Age` attribute.

```http
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Lax; Path=/
```

It is generally removed when the browser session ends.

Common uses:

- Login session identifiers.
- Temporary shopping cart identifiers.
- Temporary workflow state.

Note: Browser session restoration can sometimes restore session cookies, so closing the browser does not guarantee immediate deletion.

### **B. Persistent cookies**

A persistent cookie has an explicit expiration time or lifetime.

```http
Set-Cookie: theme=dark; Max-Age=2592000; Path=/
```

This cookie can remain stored for up to 30 days, subject to browser policies and user settings.

Common uses:

- Remembering language preferences.
- Theme preferences.
- Remember-me functionality, when implemented securely.

**Interview question: What's the difference between&#x20;**`Expires`**&#x20;and&#x20;**`Max-Age`**?**

| Expires                                     | Max-Age                           |
| ------------------------------------------- | --------------------------------- |
| Specifies an absolute date/time             | Specifies lifetime in seconds     |
| Uses an HTTP date                           | Uses an integer number of seconds |
| Can be affected by clock differences        | Relative lifetime                 |
| Overridden by Max-Age when both are present | Takes precedence                  |

## **5. First-party vs third-party cookies**

[Behind the One-Way Mirror: A Deep Dive Into the Technology of Corporate Surveillance | Electronic Frontier Foundation](https://images.openai.com/static-rsc-4/6MT0hcjkXuhKmg6TBVs8yqMxoulaq3LFU0dWkzb2oHXUX6tu5pwB4VCLgGVha9WPM6ujjwafCAQrHOILrJv-XK7E_Yuzt6lJ0WIgclQL5T7erSSen8CARTTKf9dN_9wLc4CZ-smFG800ggGknvW3f1K5Huw_TDras7v9w8gzcQI?purpose=inline)

**First-party cookie**

Set in the context of the website the user is visiting.

[Third-Party Cookies: What Are They and Why Should You Care?](https://images.openai.com/static-rsc-4/-7cgSFKZn-12gk6DPq5APvxAk1xHRmTQtSz-u7Nh5GA5ETckygnCzHKtbjOBzKKB26GPadSZmKvlD-tdasCndrZ0nUawjsdL9bEDmm7PvCcwx1gE-fKo0ExImMs4bjf4t61nNIjSOqTdFjaeA244Sy3Q6l09PUvuxGvpkxILwYA?purpose=inline)

**Third-party cookie**

Associated with a different site embedded or used in the context of the website being visited.

Example:

- User visits `shop.example`.
- The shop sets its own session cookie: first-party.
- The page embeds content from `analytics.example`.
- A cookie associated with `analytics.example` used in that embedded cross-site context is a third-party cookie.

### **Important modern browser clarification**

Third-party cookie behavior is not uniform across browsers. Browsers may block, restrict, partition, or otherwise limit cross-site cookies.

A third-party cookie is not automatically available to every website, and a website cannot simply read cookies belonging to arbitrary domains.

Also, `SameSite=None` does not guarantee that a browser will accept or send a third-party cookie. Browser privacy settings and tracking protections still apply.

## **6. Important cookie attributes**

These are particularly important in senior-level interviews.

| Attribute  | Meaning                                              | Security purpose                                |
| ---------- | ---------------------------------------------------- | ----------------------------------------------- |
| `HttpOnly` | Prevents JavaScript access through `document.cookie` | Reduces cookie theft through many XSS scenarios |
| `Secure`   | Sends cookie only over secure connections            | Protects transmission                           |
| `SameSite` | Controls cross-site cookie sending                   | Helps mitigate CSRF                             |
| `Domain`   | Controls eligible hosts                              | Limits cookie scope                             |
| `Path`     | Controls eligible URL paths                          | Limits cookie scope                             |
| `Expires`  | Sets expiration date                                 | Controls lifetime                               |
| `Max-Age`  | Sets lifetime in seconds                             | Controls lifetime                               |

### **A. HttpOnly**

```http
Set-Cookie: sessionId=abc123; HttpOnly
```

JavaScript cannot read this cookie:

```javascript
console.log(document.cookie);
```

The session cookie will not appear in the result.

However, the browser can still automatically attach it to matching HTTP requests.

**Interview question: Does HttpOnly prevent XSS?**

No. It prevents JavaScript from reading the protected cookie, but malicious JavaScript may still perform actions using the victim's authenticated browser session.

### **B. Secure**

```http
Set-Cookie: sessionId=abc123; Secure
```

The browser sends this cookie only over secure connections, subject to browser rules for local development environments.

Use HTTPS for production authentication.

### **C. SameSite**

This is one of the most important cookie security attributes.

There are three commonly used values:

Strict

**SameSite=Strict**

Strongest cross-site restriction. The cookie is generally not sent with cross-site requests, including a user following a link from another site.

```http
Set-Cookie: session=abc; SameSite=Strict
```

Lax

**SameSite=Lax**

Allows cookies in certain top-level cross-site navigations, generally using safe HTTP methods such as GET. It restricts many cross-site subrequests.

```http
Set-Cookie: session=abc; SameSite=Lax
```

None

**SameSite=None**

Allows cross-site cookie sending when browser policies permit it. Must be paired with `Secure` in modern browsers.

```http
Set-Cookie: session=abc; SameSite=None; Secure
```

**Common interview trap:** SameSite is based on the concept of a _site_, not simply an origin. An origin includes scheme, hostname, and port. A site is based primarily on the scheme and registrable domain.

For example, two different subdomains can be same-site while still being different origins.

### **D. Domain and Path**

Example:

```http
Set-Cookie: session=abc; Domain=example.com; Path=/
```

- `Domain=example.com` allows the cookie to be sent to eligible subdomains as well as the domain itself.
- `Path=/` makes it eligible for requests throughout the site's URL paths.

If you omit `Domain`, the cookie is host-only: it is restricted to the host that set it.

Important: `Path` is not a strong security boundary. It should not be used to isolate sensitive applications from one another.

## **7. Cookie security: correcting the article**

The article says cookies cannot cause harm. That is too broad.

Cookies are not executable programs and cannot independently install a virus, but insecure cookie handling can create serious security problems.

| Risk                      | Explanation                                        | Mitigation                               |
| ------------------------- | -------------------------------------------------- | ---------------------------------------- |
| XSS-related session theft | JavaScript may read cookies without HttpOnly       | HttpOnly, output encoding, CSP           |
| CSRF                      | Browser automatically attaches eligible cookies    | SameSite, CSRF tokens, origin validation |
| Session fixation          | Attacker causes a victim to use a known session ID | Regenerate session ID after login        |
| Session hijacking         | Stolen session identifier may be reused            | HTTPS, short lifetimes, rotation         |
| Overly broad cookie scope | Cookie sent to more hosts than necessary           | Host-only cookies, narrow scope          |

### **Recommended authentication cookie**

For a typical server-managed login session:

```http
Set-Cookie: __Host-session=<random-session-id>; Path=/; HttpOnly; Secure; SameSite=Lax
```

The `__Host-` prefix has additional browser-enforced requirements:

- Must use `Secure`.
- Must use `Path=/`.
- Must not specify `Domain`.

This helps restrict the cookie to the exact host that set it.

The server should store the associated session data securely and validate the session on each authenticated request.

## **8. Cookies vs localStorage vs sessionStorage vs Cache**

These are frequently confused in interviews.

| Feature                               | Cookies                                 | localStorage            | sessionStorage                 | Cache API                |
| ------------------------------------- | --------------------------------------- | ----------------------- | ------------------------------ | ------------------------ |
| Storage capacity                      | Small, typically around 4 KB per cookie | Larger                  | Larger                         | Depends on browser quota |
| Automatically sent with HTTP requests | Yes, when eligible                      | No                      | No                             | No                       |
| JavaScript access                     | Yes, unless HttpOnly                    | Yes                     | Yes                            | Through JavaScript APIs  |
| Expiration                            | Configurable                            | Until cleared           | Usually until tab session ends | Managed by application   |
| Typical purpose                       | Sessions, preferences                   | Client-side preferences | Temporary tab state            | Cached network responses |

**Senior-level recommendation:**

- Use HttpOnly cookies for server-managed authentication sessions.
- Use localStorage for non-sensitive preferences that should persist.
- Use sessionStorage for temporary tab-specific state.
- Use Cache API for application-managed response caching.

Avoid storing sensitive authentication credentials in localStorage because JavaScript running on the page can access them.

## **9. Practical implementation: Node.js + Express**

Let's implement a basic session-cookie authentication flow.

### **Step 1: Install dependencies**

```bash
npm install express cookie-parser express-session
npm install -D typescript tsx @types/express @types/cookie-parser @types/express-session
```

For a real application, use a persistent session store such as Redis or a database-backed session store rather than the default in-memory store.

### **Step 2: Configure Express**

`server.ts`

```typescript
import express from "express";
import session from "express-session";

const app = express();

app.use(express.json());

app.set("trust proxy", 1);

app.use(
  session({
    name: "__Host-session",
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,

    cookie: {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 30 * 60 * 1000,
    },
  }),
);
```

This example assumes HTTPS in production and a compatible persistent session store should be configured before production use.

### **Step 3: Login API**

```typescript
app.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Verify credentials against your user database.
    const user = await authenticateUser(email, password);

    if (!user) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // Prevent session fixation.
    req.session.regenerate((error) => {
      if (error) {
        return next(error);
      }

      req.session.userId = user.id;

      req.session.save((error) => {
        if (error) {
          return next(error);
        }

        res.json({
          message: "Login successful",
        });
      });
    });
  } catch (error) {
    next(error);
  }
});
```

`authenticateUser` represents your application's credential verification function; passwords should be verified using a suitable password-hashing library.

### **Step 4: Authentication middleware**

```typescript
function authenticate(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
) {
  if (!req.session.userId) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  next();
}
```

### **Step 5: Protected API**

```typescript
app.get("/dashboard", authenticate, (req, res) => {
  res.json({
    message: "Welcome to dashboard",
    userId: req.session.userId,
  });
});
```

### **Step 6: Logout API**

```typescript
app.post("/logout", (req, res, next) => {
  req.session.destroy((error) => {
    if (error) {
      return next(error);
    }

    res.clearCookie("__Host-session", {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
    });

    res.json({
      message: "Logged out successfully",
    });
  });
});
```

## **10. How does React send cookies to the backend?**

When React and Node.js are on different origins, configure the request to include credentials.

```typescript
async function fetchDashboard() {
  const response = await fetch("https://api.example.com/dashboard", {
    method: "GET",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch dashboard");
  }

  return response.json();
}
```

`credentials: "include"` tells the browser to include eligible cookies in cross-origin requests and respect eligible `Set-Cookie` response headers.

The browser still applies cookie scope, SameSite, Secure, and privacy restrictions.

### **Backend CORS configuration**

```typescript
import cors from "cors";

app.use(
  cors({
    origin: "https://app.example.com",
    credentials: true,
  }),
);
```

Important CORS rules:

- The server must specify the exact allowed origin.
- `Access-Control-Allow-Credentials: true` must be returned.
- `Access-Control-Allow-Origin: *` cannot be used with credentialed requests.
- CORS is not a replacement for CSRF protection.

For cross-site cookie authentication, the cookie may require `SameSite=None; Secure`, depending on the application architecture and browser policies.

## **11. Important security topic: Cookies and CSRF**

**What is CSRF?**

Cross-Site Request Forgery occurs when a malicious website causes a user's browser to send an unwanted request to another website where the user is authenticated.

Why are cookies involved?

Because browsers automatically attach eligible cookies to requests.

Example:

1. User logs in to `bank.example`.
2. Browser stores the session cookie.
3. User visits an untrusted website.
4. That website attempts to cause a request to `bank.example`.
5. If the request is accepted and the browser sends the session cookie, the server might mistake it for an authorized user action.

### **How to prevent CSRF**

1. Configure appropriate `SameSite` cookie attributes.
2. Use CSRF tokens for state-changing requests where appropriate.
3. Validate `Origin` or, where appropriate, `Referer`.
4. Never use GET requests for state-changing operations.
5. Validate authorization on the server.

Example CSRF token flow:

```plaintext
React application
      |
      | Obtain CSRF token
      v
Node.js server
      |
      | Return token
      v
React application
      |
      | POST /transfer
      | X-CSRF-Token: token
      | Cookie: session=...
      v
Node.js server
      |
      | Validate session + CSRF token
      v
Process authorized request
```

A CSRF token is separate from the session cookie. It helps the server verify that a state-changing request originated from an expected application context.

# **12. Senior-level interview questions**

These are the questions I would prioritize after studying the article.

| #   | Interview question                         | What the interviewer expects                                  |
| --- | ------------------------------------------ | ------------------------------------------------------------- |
| 1   | Cookie vs localStorage?                    | Storage, security, automatic transmission                     |
| 2   | What is HttpOnly?                          | JavaScript access restrictions                                |
| 3   | Does HttpOnly prevent XSS?                 | No; it limits cookie theft                                    |
| 4   | What is SameSite?                          | Cross-site request behavior                                   |
| 5   | What is CSRF?                              | Automatic cookie transmission and request forgery             |
| 6   | How do you prevent session fixation?       | Regenerate session after authentication                       |
| 7   | What happens when a cookie expires?        | Browser stops sending it when expired                         |
| 8   | Can JavaScript set HttpOnly?               | No                                                            |
| 9   | Can a subdomain access a host-only cookie? | No                                                            |
| 10  | What is `__Host-`?                         | Secure cookie prefix requirements                             |
| 11  | How do cookies work with CORS?             | Credentials and explicit allowed origins                      |
| 12  | Can two applications share a cookie?       | Depends on domain, host, path and other attributes            |
| 13  | How do you implement logout?               | Destroy server session and expire cookie                      |
| 14  | Can cookies prevent CSRF completely?       | No; layered protection is needed                              |
| 15  | What happens if a session is stolen?       | Potential session impersonation; rotation and revocation help |

## **13. Test your understanding**

**Cookie security quiz**

0/5

**1. Which attribute prevents JavaScript from reading a cookie?**

Secure

HttpOnly

SameSite

**2. Which header does a server use to create a cookie?**

Cookie

Set-Cookie

Create-Cookie

**3. Which cookie attribute is required with SameSite=None in modern browsers?**

Secure

Path

Expires

**4. Does CORS alone prevent CSRF?**

Yes

No

**5. What is the recommended response to session fixation after login?**

Reuse the session ID

Regenerate the session ID

Store it in localStorage

Submit answers

**My recommended next step:** Build a complete authentication project with React + TypeScript, Node.js + Express, Redis-backed sessions, HttpOnly cookies, CSRF protection, login, logout, session expiration, and protected routes. That will connect the browser concepts to real senior-level full-stack interview scenarios.

# **localStorage vs sessionStorage – Complete JavaScript Interview Guide**

Both `localStorage` and `sessionStorage` are Web Storage APIs. They allow JavaScript to store key-value pairs in the browser.

They are part of the Web Storage API and store values as **strings**.

## **1. What is localStorage?**

`localStorage` stores data in the browser and generally keeps it even after:

- Page refresh.
- Browser tab closure.
- Browser restart.
- Navigation to another page on the same origin.

Data remains until it is explicitly removed or browser storage is cleared or evicted.

### **Example**

```javascript
// Store data
localStorage.setItem("username", "John");

// Read data
const username = localStorage.getItem("username");

console.log(username); // John

// Remove one item
localStorage.removeItem("username");

// Remove everything for this origin
localStorage.clear();
```

**Try localStorage**

Simulate save

Saved in this demo's UI state

Stored value: John

Illustrative UI only. Actual browser persistence requires the JavaScript localStorage API.

## **2. What is sessionStorage?**

`sessionStorage` stores data for a particular page session, generally scoped to a specific browser tab.

It survives:

- Page refresh.
- Navigation within the same tab.
- Reloading the page.

It is generally cleared when that tab or window session ends.

### **Example**

```javascript
// Store
sessionStorage.setItem("token", "abc123");

// Read
const token = sessionStorage.getItem("token");

console.log(token);

// Remove
sessionStorage.removeItem("token");

// Clear all
sessionStorage.clear();
```

## **3. localStorage vs sessionStorage**

## **Storage lifecycle**

**localStorage**

Persistent storage

**sessionStorage**

Tab-scoped storage

| Action          | localStorage           | sessionStorage       |
| --------------- | ---------------------- | -------------------- |
| Refresh page    | Retained               | Retained             |
| Navigate pages  | Retained               | Retained in same tab |
| Close tab       | Retained               | Usually cleared      |
| Restart browser | Retained               | Usually cleared      |
| New tab         | Shared for same origin | Separate session     |

### **Technical comparison**

| Feature           | localStorage                                        | sessionStorage                                      |
| ----------------- | --------------------------------------------------- | --------------------------------------------------- |
| API               | Web Storage                                         | Web Storage                                         |
| Data format       | String                                              | String                                              |
| Capacity          | Browser-dependent, commonly around 5 MiB per origin | Browser-dependent, commonly around 5 MiB per origin |
| Expiration        | No built-in expiration                              | Tab session lifecycle                               |
| Scope             | Origin                                              | Origin + top-level browsing context                 |
| Async or sync     | Synchronous                                         | Synchronous                                         |
| Server access     | No automatic transmission                           | No automatic transmission                           |
| JavaScript access | Yes                                                 | Yes                                                 |

**Important:** Both are synchronous APIs. Large amounts of data or frequent operations can block the main thread.

## **4. How to store objects and arrays**

Both APIs store strings, so use `JSON.stringify()` and `JSON.parse()`.

```javascript
const user = {
  id: 101,
  name: "John",
  role: "Developer",
};

// Store
localStorage.setItem("user", JSON.stringify(user));

// Retrieve
const storedUser = JSON.parse(localStorage.getItem("user"));

console.log(storedUser.name);
```

### **Safe parsing**

Stored data might be invalid or manually modified.

```javascript
function getStoredJSON(key) {
  try {
    const value = localStorage.getItem(key);

    return value ? JSON.parse(value) : null;
  } catch (error) {
    console.error("Invalid stored JSON", error);
    return null;
  }
}
```

## **5. Real-world use cases**

| Scenario                             | Recommended storage |
| ------------------------------------ | ------------------- |
| Theme preference                     | localStorage        |
| Language preference                  | localStorage        |
| Temporary form progress              | sessionStorage      |
| Temporary search filters             | sessionStorage      |
| Tab-specific workflow                | sessionStorage      |
| Persistent shopping preferences      | localStorage        |
| Sensitive authentication credentials | Neither by default  |

For authentication, prefer a server-managed session with an `HttpOnly`, `Secure`, appropriately configured `SameSite` cookie.

Never assume sessionStorage is secure simply because it disappears when the tab closes. Both storage APIs are accessible to JavaScript running on the page, including injected malicious scripts in an XSS scenario.

## **6. How does localStorage work across multiple tabs?**

One important interview topic is the `storage` event.

When one tab modifies localStorage, other same-origin tabs can receive a storage event.

Example:

**Tab 1:**

```javascript
localStorage.setItem("theme", "dark");
```

**Tab 2:**

```javascript
window.addEventListener("storage", (event) => {
  console.log("Key:", event.key);
  console.log("Old value:", event.oldValue);
  console.log("New value:", event.newValue);
});
```

Expected output:

```plaintext
Key: theme
Old value: null
New value: dark
```

Important:

- The event fires in other relevant documents, not the document that performed the change.
- `sessionStorage` storage events do not propagate to unrelated tabs.
- A newly opened tab with an opener can initially receive a copy of the opener's sessionStorage, but subsequent changes are independent.

## **7. Build a reusable React hook for localStorage**

A common senior React interview exercise.

`useLocalStorage.ts`

```typescript
import { useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key);

      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const updateValue = (newValue: T) => {
    setValue(newValue);

    try {
      localStorage.setItem(key, JSON.stringify(newValue));
    } catch (error) {
      console.error("Storage write failed", error);
    }
  };

  const removeValue = () => {
    localStorage.removeItem(key);
    setValue(initialValue);
  };

  return {
    value,
    setValue: updateValue,
    removeValue,
  };
}
```

### **Usage in React**

```typescript
function ThemeSwitcher() {
  const {
    value: theme,
    setValue: setTheme
  } = useLocalStorage("theme", "light");

  return (
    <button
      onClick={() =>
        setTheme(
          theme === "light" ? "dark" : "light"
        )
      }
    >
      Current theme: {theme}
    </button>
  );
}
```

For production, improve this hook to support functional state updates, cross-tab synchronization, storage failures, SSR, and initial values that can change.

## **8. Important senior-level interview questions**

| #   | Question                                                   | Key concept                     |
| --- | ---------------------------------------------------------- | ------------------------------- |
| 1   | What happens to localStorage after browser restart?        | Persistence                     |
| 2   | What happens to sessionStorage after refresh?              | Session lifecycle               |
| 3   | Can localStorage store objects directly?                   | JSON serialization              |
| 4   | Is localStorage synchronous or asynchronous?               | Main-thread blocking            |
| 5   | Can two tabs share localStorage?                           | Same-origin storage             |
| 6   | Does sessionStorage share data across tabs?                | Tab isolation                   |
| 7   | What is the storage event?                                 | Cross-tab synchronization       |
| 8   | What happens if storage is full?                           | QuotaExceededError              |
| 9   | Is localStorage secure for JWTs?                           | XSS exposure                    |
| 10  | What is the difference between cookies and Web Storage?    | Automatic HTTP transmission     |
| 11  | What is the difference between IndexedDB and localStorage? | Structured asynchronous storage |
| 12  | How do you handle storage data corruption?                 | Validation and error handling   |

## **9. Test your understanding**

**JavaScript storage quiz**

0/5

**1. Which storage survives browser restart?**

localStorage

sessionStorage

**2. Which storage is scoped to a browser tab session?**

localStorage

sessionStorage

**3. Are localStorage operations asynchronous?**

Yes

No

**4. Which event helps synchronize localStorage changes across tabs?**

change

storage

mutation

**5. Should sensitive authentication tokens normally be stored in localStorage?**

Yes

No

Submit

**My recommendation for interview preparation:** Study these four together:

1. Cookies vs localStorage vs sessionStorage.
2. IndexedDB vs Cache API.
3. Browser storage security and XSS.
4. React custom hooks for persistent state and cross-tab synchronization.
