# Option 2: The storage Event (localStorage Syncing)

### Option 2: The `storage` Event (`localStorage` Syncing)

When a tab updates `localStorage`, the browser automatically fires a `storage` event on **all OTHER open tabs** on the same origin.

#### Custom `useSyncedLocalStorage` Hook

```javascript
import { useState, useEffect, useCallback } from "react";

export function useSyncedLocalStorage(key, initialValue) {
  // Get initial value from localStorage or fallback
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading key "${key}":`, error);
      return initialValue;
    }
  });

  // Listen for storage events from OTHER tabs
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === key) {
        try {
          const newValue = event.newValue
            ? JSON.parse(event.newValue)
            : initialValue;
          setStoredValue(newValue);
        } catch (error) {
          console.error(`Error parsing synced key "${key}":`, error);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [key, initialValue]);

  // Update localStorage and local React state
  const setValue = useCallback(
    (value) => {
      try {
        const valueToStore =
          value instanceof Function ? value(storedValue) : value;

        setStoredValue(valueToStore);

        if (typeof window !== "undefined") {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }
      } catch (error) {
        console.error(`Error writing key "${key}":`, error);
      }
    },
    [key, storedValue],
  );

  return [storedValue, setValue];
}
```

---

### Comparison & Selection Matrix

| Feature           | `BroadcastChannel` Hook                                                                           | `storage` Event Hook                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| **Persistence**   | In-memory only (cleared when all tabs close).                                                     | Persisted in `localStorage`.                                                            |
| **Data Types**    | Supports complex objects, `Blob`, `ArrayBuffer`, primitives.                                      | Strings/JSON-serializable objects only.                                                 |
| **Performance**   | Faster (direct message passing without disk I/O).                                                 | Slightly slower due to disk serialization.                                              |
| **Trigger Rule**  | `postMessage()` reaches all listening channels.                                                   | `storage` event **only triggers in OTHER tabs** (not the tab making the change).        |
| **Best Use Case** | Synchronizing transient state (e.g., audio playback position, active shopping cart drawer state). | Synchronizing user preference data (e.g., auth tokens, theme toggles, locale settings). |

What are the pros and cons of writing a custom useCookie hook versus using third-party libraries like react-cookie or js-cookie?

Here's my take: Deciding between writing a custom `useCookie` hook versus bringing in third-party libraries like **`js-cookie`** or **`react-cookie`** comes down to balancing **bundle size vs. RFC spec compliance and cross-tab reactive state management**.

---

### Comparison Matrix

| Metric / Capability        | Custom `useCookie` Hook                      | `js-cookie` (~800 B)                              | `react-cookie` (~2-7 KB)                          |
| -------------------------- | -------------------------------------------- | ------------------------------------------------- | ------------------------------------------------- |
| **Primary Focus**          | Minimal, self-contained React state binding. | Pure JavaScript cookie parser utility.            | Full-featured React Provider & Hook system.       |
| **React State Reactivity** | ✅ Triggers component re-renders.            | ❌ Manual re-renders required (pure JS).          | ✅ Triggers component re-renders.                 |
| **RFC 6265 Compliance**    | ⚠️ Basic (`encodeURIComponent`).             | ✅ Full compliance (special characters/encoding). | ✅ Full compliance (uses `universal-cookie`).     |
| **SSR / Next.js Support**  | ⚠️ Requires manual window/document guards.   | ❌ Client-side only (`document.cookie`).          | ✅ Built-in SSR support with `<CookiesProvider>`. |
| **Bundle Impact**          | **0 KB** (Included in app code).             | **< 1 KB** gzipped.                               | **~3–5 KB** gzipped.                              |

---

### 1. Custom `useCookie` Hook

#### Pros

- **Zero Dependencies:** Eliminates supply-chain security risks and keeps your bundle slim.
- **Exact Fit:** You write only the features you need (e.g., custom expiration formatting or targeted `SameSite` policies).
- **React State Binding:** Natively updates component state, causing re-renders when the value changes locally.

#### Cons

- **Cross-Tab Reactivity Gap:** `document.cookie` does **not** emit a native browser event when updated. A basic custom hook will update state in the current component, but won't automatically sync if another tab changes the cookie unless you layer in `BroadcastChannel` or polling.
- **Edge-Case Encoding Bugs:** RFC 6265 cookie encoding has subtle rules around semicolons, quotes, spaces, and Unicode characters that plain `encodeURIComponent` doesn't always address correctly.
- **SSR Hydration Mismatches:** Reading `document.cookie` during initial state setup can cause hydration errors during Server-Side Rendering (e.g., in Next.js or Remix) if the server value differs from the browser value.

---

### 2. `js-cookie` (Utility Library)

#### Pros

- **Battle-Tested & Lightweight:** Under 1 KB gzipped, heavily tested, and handles complex RFC 6265 character encoding automatically.
- **Framework Agnostic:** Can be used anywhere (utility files, Redux middleware, API callers, or React components).

#### Cons

- **Non-Reactive:** It is a imperative DOM utility, not a React hook. Updating a cookie via `Cookies.set('key', 'val')` **will not trigger a React component re-render** unless you wrap it inside a custom React state setter.

```javascript
// Wrapping js-cookie in a custom hook for React reactivity + spec safety
import { useState, useCallback } from "react";
import Cookies from "js-cookie";

export function useJsCookie(key, defaultValue = null) {
  const [value, setValue] = useState(() => Cookies.get(key) ?? defaultValue);

  const updateCookie = useCallback(
    (newValue, options) => {
      Cookies.set(key, newValue, options);
      setValue(newValue);
    },
    [key],
  );

  const removeCookie = useCallback(
    (options) => {
      Cookies.remove(key, options);
      setValue(null);
    },
    [key],
  );

  return [value, updateCookie, removeCookie];
}
```

---

### 3. `react-cookie` (Framework Ecosystem)

#### Pros

- **Full Ecosystem Integration:** Built specifically for React using Context Providers (`<CookiesProvider>`), allowing universal access to cookies across your component tree.
- **SSR Ready:** Integrates cleanly with server-side rendered apps by allowing cookie state to be seeded from HTTP request headers.
- **Global Syncing:** Automatically updates state across multiple components when a cookie changes.

#### Cons

- **Heavier Footprint:** Pulls in external dependencies (like `universal-cookie`), making it significantly larger than a custom implementation or `js-cookie`.
- **Provider Boilerplate:** Requires wrapping your root component in `<CookiesProvider>` for full SSR/context functionality.

---

### Decision Framework: Which Should You Choose?

1. **Use a Custom Hook when:** You have a small, client-rendered React app, need to manage basic state (e.g., dismissing a banner or saving a UI preference), and want zero external dependencies.
2. **Use `js-cookie` + Custom Hook when:** You want bulletproof character encoding and cookie parsing without pulling in a heavy React framework library.
3. **Use `react-cookie` (or `nookies`) when:** You are building a complex Server-Side Rendered (SSR) application (e.g., Next.js/Remix) where session cookies must be seamlessly parsed on the server and hydrated on the client.
