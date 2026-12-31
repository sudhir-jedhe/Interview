# First Implementation: useCustomCookie

The code you're providing implements a custom cookie-like system using JavaScript. It allows setting, getting, and managing "cookies" (stored in memory) with expiration handling. Below is an explanation of how both implementations (`useCustomCookie` and `install`) work and how they manage cookie-like behavior:

### First Implementation: `useCustomCookie`

This implementation uses a `Map` to store cookie-like key-value pairs with expiration handling.

- **`store`**: A `Map` to store cookies where the key is the cookie name and the value is an object that contains the cookie value and expiration timestamp.
- **`Object.defineProperty`**: This defines a custom property `myCookie` on the `document` object that mimics the behavior of cookies.
  - **Getter**: Returns a string of all cookies that haven't expired. It checks if any cookies have expired based on the current time, and deletes them if they have.
  - **Setter**: Parses a cookie string and stores it in the `store`. It handles the `max-age` option to set the expiration time for cookies.

### Code Breakdown for `useCustomCookie`

```javascript
function useCustomCookie() {
  // Map to store cookie key-value pairs along with expiration info
  const store = new Map();

  // Defining a getter and setter for document.myCookie
  Object.defineProperty(document, "myCookie", {
    configurable: true,

    // Getter for 'myCookie'
    get() {
      const cookies = [];
      const time = Date.now();

      // Loop through the stored cookies to filter expired ones
      for (const [name, { value, expires }] of store) {
        // If expired, remove it
        if (expires <= time) {
          store.delete(name);
        } else {
          // Otherwise, keep the cookie
          cookies.push(`${name}=${value}`);
        }
      }

      // Return all valid cookies as a single string
      return cookies.join("; ");
    },

    // Setter for 'myCookie'
    set(val) {
      const { key, value, options } = parseCookieString(val);

      // Default expiration time is Infinity if not provided
      let expires = Infinity;
      if (options["max-age"]) {
        expires = Date.now() + Number(options["max-age"]) * 1000;
      }

      // Store the cookie in the Map
      store.set(key, { value, expires });
    },
  });
}

function parseCookieString(val) {
  // Parse the cookie string into key, value, and options
  const [keyValuePair, ...optionsArr] = val.split(";");
  const [key, value] = keyValuePair.split("=");
  const options = {};

  optionsArr.forEach((option) => {
    const [optKey, optValue] = option.split("=");
    if (optKey && optValue) {
      options[optKey] = optValue;
    }
  });

  return { key, value, options };
}
```

### Explanation

1. **`get`**:
   - The getter retrieves cookies and checks if any have expired.
   - It removes expired cookies and returns a formatted string of active cookies.
2. **`set`**:
   - The setter parses the input string to extract key, value, and options.
   - If the `max-age` option is provided, it calculates the expiration timestamp.
   - The cookie is stored in the `store` map.

### Example Usage

```javascript
useCustomCookie();

// Setting cookies
document.myCookie = "blog=learnersbucket";
document.myCookie = "name=prashant;max-age=1";

// Checking cookies immediately
console.log(document.myCookie); // Output: blog=learnersbucket; name=prashant

// After 1.5 seconds (prashant cookie expires)
setTimeout(() => {
  console.log(document.myCookie); // Output: blog=learnersbucket
}, 1500);
```

In this example:

- `blog=learnersbucket` is set first and doesn't expire.
- `name=prashant` is set with a 1-second expiration, so it will expire after 1 second.

---

### Second Implementation: `install`

The `install` function is an alternative version that also provides similar functionality for setting, getting, and expiring cookies.

- **`store`**: A `Map` object is used to store cookies with an added `maxAge` for expiration.
- **`Object.defineProperty`**: This is used to define the getter and setter for `document.myCookie`, similar to the previous implementation.

- **Expiration Handling**: The `maxAge` is provided in seconds. Each time a cookie is accessed, it checks if the cookie has expired based on the current time.

### Code Breakdown for `install`

```javascript
function install() {
  // Map to store cookies with expiration info
  const store = new Map();

  // Define getter and setter for 'myCookie' property on document
  Object.defineProperty(document, "myCookie", {
    get() {
      const result = [];
      for (let [key, entry] of store.entries()) {
        if (entry.maxAge !== undefined) {
          if (Date.now() - entry.createdAt >= entry.maxAge) {
            // Expired cookie, remove it
            store.delete(key);
            continue;
          }
        }
        // Add valid cookies to the result
        result.push(`${key}=${entry.value}`);
      }
      return result.join("; ");
    },

    set(valueStr) {
      const [keyValuePair, ...options] = valueStr.replace(/ /g, "").split(";");
      const [key, value] = keyValuePair.split("=");
      if (!key || !value) return;

      const entry = {
        value,
        createdAt: Date.now(),
      };

      options.forEach((option) => {
        const [optionKey, optionValue] = option.split("=");
        if (!optionKey || !optionValue) return;

        // If 'max-age' is provided, set the expiration time
        if (optionKey === "max-age") {
          const maxAge = parseInt(optionValue, 10);
          if (Number.isNaN(maxAge)) return;
          entry.maxAge = maxAge * 1000; // Convert max-age to milliseconds
        }
      });

      // Store the cookie
      store.set(key, entry);
    },

    configurable: true,
  });
}

// Uninstall 'myCookie' from document
function uninstall() {
  delete document.myCookie;
}
```

### Explanation

1. **`get`**:
   - Retrieves all cookies and checks for expiration.
   - If expired, it removes the cookie from the `store`.
   - Returns all valid cookies in a semicolon-separated string.

2. **`set`**:
   - The setter parses the cookie string to extract the key, value, and options.
   - If `max-age` is specified, it calculates the expiration timestamp.
   - The cookie is stored with the key, value, and the expiration timestamp.

### Example Usage

```javascript
install();

// Setting cookies
document.myCookie = "blog=learnersbucket";
document.myCookie = "name=prashant;max-age=1";

// Checking cookies immediately
console.log(document.myCookie); // Output: blog=learnersbucket; name=prashant

// After 1.5 seconds (prashant cookie expires)
setTimeout(() => {
  console.log(document.myCookie); // Output: blog=learnersbucket
}, 1500);

// Uninstall the custom cookie implementation
uninstall();
```

### Summary

Both implementations provide custom handling for "cookies" in JavaScript, but there are slight differences in how they store and manage expiration:

- **`useCustomCookie`** stores the cookies with `expires` and removes them if they are expired during each access.
- **`install`** uses `max-age` and a `createdAt` timestamp to handle expiration.

Both can be used to simulate cookie storage and expiration in memory, useful for simple scenarios where you want to handle temporary data without actual browser cookies.

useCustomCookieHere's my take: To build a custom **`useCookie`** React hook, you wrap `document.cookie` in React component state so that changes re-render your components automatically.

---

### Production-Grade `useCookie` Hook

This hook provides a `[value, updateCookie, deleteCookie]` tuple, supporting expiration days, path scoping, and `SameSite` options.

```javascript
import { useState, useCallback } from "react";

// Helper to parse document.cookie string into a key-value pair
const getItem = (key) => {
  if (typeof document === "undefined") return null; // SSR Check

  return (
    document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${key}=`))
      ?.split("=")[1] || null
  );
};

/**
 * Custom React Hook to read, update, and delete browser cookies.
 *
 * @param {string} key - The cookie name
 * @param {string} [initialValue=null] - Default fallback value if cookie isn't set
 * @returns {[string|null, Function, Function]} [cookieValue, setCookie, deleteCookie]
 */
export function useCookie(key, initialValue = null) {
  const [cookieValue, setCookieValue] = useState(() => {
    return getItem(key) ?? initialValue;
  });

  // Setter function to create or update the cookie
  const updateCookie = useCallback(
    (newValue, options = {}) => {
      const { days = 7, path = "/", sameSite = "Lax", secure = true } = options;

      // Calculate expiration date
      const expires = new Date(Date.now() + days * 864e5).toUTCString();
      const cookieOptions = `path=${path}; expires=${expires}; SameSite=${sameSite}${secure ? "; Secure" : ""}`;

      // Set cookie in browser
      document.cookie = `${key}=${encodeURIComponent(newValue)}; ${cookieOptions}`;

      // Update React state to trigger re-render
      setCookieValue(newValue);
    },
    [key],
  );

  // Function to delete the cookie by setting expiration in the past
  const deleteCookie = useCallback(
    (path = "/") => {
      document.cookie = `${key}=; path=${path}; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
      setCookieValue(null);
    },
    [key],
  );

  return [cookieValue, updateCookie, deleteCookie];
}
```

---

### Example Usage in a React Component

```jsx
import React from "react";
import { useCookie } from "./useCookie";

function ThemePreference() {
  const [theme, setTheme, removeTheme] = useCookie("user_theme", "light");

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme, { days: 30, sameSite: "Lax" });
  };

  return (
    <div style={{ padding: "20px" }}>
      <p>
        Current Theme Cookie: <strong>{theme}</strong>
      </p>

      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <button onClick={() => removeTheme()} style={{ marginLeft: "10px" }}>
        Reset Preference
      </button>
    </div>
  );
}

export default ThemePreference;
```

---

### Key Features Included

1. **SSR-Safe:** Guards against `document is not defined` errors during Next.js or Remix server-side rendering.
2. **Memoized Handlers:** Uses `useCallback` to maintain reference stability for `setCookie` and `deleteCookie`.
3. **Security Defaults:** Sets `SameSite=Lax` and `Secure` flags by default to guard against basic CSRF vulnerabilities.

How do you synchronize custom hook states across multiple browser tabs in React?

How do you synchronize custom hook states across multiple browser tabs in React? Here's my take: To synchronize state across multiple browser tabs in React, you need a mechanism that broadcasts state updates across browsing contexts under the same origin.

The two best tools for this are the **`BroadcastChannel` API** (ideal for general state synchronization) and the **`storage` event** (ideal for persisting and syncing `localStorage`).

---

