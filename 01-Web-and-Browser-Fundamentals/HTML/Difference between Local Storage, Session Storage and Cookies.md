# **Difference between Local Storage, Session Storage and Cookies**

All three are browser-side mechanisms used to store data, but they differ in **storage lifetime, capacity, server communication and security**.

## **1. Comparison table**

| Feature              | Local Storage                     | Session Storage                           | Cookies                                        |
| -------------------- | --------------------------------- | ----------------------------------------- | ---------------------------------------------- |
| Lifetime             | Until manually cleared            | Until the browser tab/window session ends | Configurable expiration                        |
| Storage capacity     | Usually around 5–10 MB per origin | Usually around 5–10 MB per origin         | Usually around 4 KB per cookie                 |
| Server communication | Not automatically sent to server  | Not automatically sent to server          | Automatically sent with matching HTTP requests |
| Scope                | Same origin across tabs           | Same origin and individual tab            | Depends on domain, path and attributes         |
| JavaScript access    | Yes                               | Yes                                       | Depends on HttpOnly                            |
| Expiration           | No automatic expiry               | Tab session ends                          | Expires or Max-Age                             |
| Use case             | User preferences, theme           | Temporary form data, tab-specific state   | Session management, authentication cookies     |

*Storage limits vary by browser.*

## **2. Local Storage**

Local Storage stores data in the browser with no automatic expiration.

Example:

```javascript
// Store data
localStorage.setItem("username", "Sudhir");

// Read data
const username = localStorage.getItem("username");

// Remove specific item
localStorage.removeItem("username");

// Clear all items for this origin
localStorage.clear();
```

**Real-world example:**

In a banking dashboard:

- Store preferred theme (light/dark).
- Store dashboard layout preferences.
- Store non-sensitive user preferences.

Even after closing and reopening the browser, the data normally remains until cleared.

## **3. Session Storage**

Session Storage stores data for an individual tab's page session.

Example:

```javascript
// Store data
sessionStorage.setItem("step", "2");

// Read data
const step = sessionStorage.getItem("step");

// Remove data
sessionStorage.removeItem("step");
```

**Real-world example:**

Suppose a user is applying for a loan through a multi-step form:

1. Personal details.
2. Employment details.
3. Loan details.
4. Confirmation.

We can temporarily store non-sensitive form progress in Session Storage.

When the tab session ends, the data is normally removed.

**Important:** Session Storage is tab-specific. Opening another tab does not normally share its data.

## **4. Cookies**

Cookies are small pieces of data stored by the browser and automatically sent to the server with matching requests, subject to their attributes.

Example:

```javascript
document.cookie =
  "theme=dark; Max-Age=3600; Path=/; SameSite=Lax";
```

Read cookies:

```javascript
console.log(document.cookie);
```

Delete a cookie:

```javascript
document.cookie =
  "theme=; Max-Age=0; Path=/";
```

**Real-world example:**

Cookies are commonly used for:

- Authentication sessions.
- Session identifiers.
- User preferences.
- Server-side session management.

### **Important cookie security attributes**

| Attribute         | Purpose                                     |
| ----------------- | ------------------------------------------- |
| HttpOnly          | Prevents JavaScript from reading the cookie |
| Secure            | Sends the cookie only over HTTPS            |
| SameSite          | Controls cross-site cookie sending          |
| Expires / Max-Age | Controls cookie lifetime                    |
| Path              | Controls which URL paths receive the cookie |
| Domain            | Controls the cookie's domain scope          |

Example of a secure authentication cookie configured by the backend:

```http
Set-Cookie: sessionId=abc123;
HttpOnly;
Secure;
SameSite=Lax;
Path=/;
Max-Age=3600
```

React JavaScript cannot read an HttpOnly cookie. The browser sends it automatically with eligible requests.

## **5. Which one would you use for authentication in React?**

This is an important senior React interview question.

For a banking or financial application, I would generally prefer:

- **HttpOnly + Secure cookie:** Store the authentication session or refresh token, depending on the authentication architecture.
- **Local Storage:** Avoid storing sensitive access tokens or refresh tokens.
- **Session Storage:** Avoid treating it as a secure token store; JavaScript can still access it.

Why avoid Local Storage for authentication tokens?

Because if an attacker successfully exploits XSS, malicious JavaScript can potentially read Local Storage and steal the token.

HttpOnly cookies prevent JavaScript from reading the cookie, although they do not eliminate all XSS or CSRF risks.

Also, cookie-based authentication requires appropriate CSRF protection, such as suitable SameSite settings and server-side CSRF defenses where needed.

## **6. React practical example**

```javascript
import { useEffect, useState } from "react";

function Dashboard() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div>
      <h2>Banking Dashboard</h2>

      <button
        onClick={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
      >
        Change Theme
      </button>
    </div>
  );
}

export default Dashboard;
```

Here, Local Storage remembers the user's theme preference across browser sessions.

## **7. Interview-ready answer**

Local Storage, Session Storage and Cookies are browser storage mechanisms, but they differ in terms of lifetime, capacity and server communication.

Local Storage persists data until it is manually cleared. I use it for non-sensitive preferences such as themes and dashboard settings.

Session Storage stores data for an individual tab session. I use it for temporary information such as multi-step form progress.

Cookies are small storage mechanisms that can have configurable expiration and are automatically sent to the server with matching HTTP requests. They are commonly used for session management and authentication.

From a security perspective, I avoid storing sensitive authentication tokens in Local Storage or Session Storage because JavaScript can access them. For authentication, I generally prefer appropriately configured HttpOnly, Secure and SameSite cookies, along with CSRF protection.

## **8. Quick interview test**

**1. Which storage is automatically sent with matching HTTP requests?**

Local Storage

Session Storage

Cookies

**2. Which storage is isolated to an individual tab session?**

Local Storage

Session Storage

Cookies

**3. Can JavaScript read an HttpOnly cookie?**

Yes

No

Only in React

**4. Where would you store a non-sensitive theme preference?**

Local Storage

HttpOnly cookie only

Session ID in a cookie

Submit answers
