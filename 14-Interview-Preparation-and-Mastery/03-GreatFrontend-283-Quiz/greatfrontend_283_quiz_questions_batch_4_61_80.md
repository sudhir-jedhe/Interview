# GreatFrontEnd 283 Quiz Questions — Batch 4 (Questions 61–80)

This file covers quiz questions **61 to 80** with detailed explanations, comparisons, and code examples.

## 61. What are the advantages and disadvantages of using AJAX?

**Meta:** JavaScript, Networking · Hard

### Answer & Detail

**Advantages:**

- **Better User Experience:** Updates only the parts of the page that change, avoiding jarring full-page reloads and preserving scroll/form state.

- **Reduced Bandwidth & Latency:** Transfers compact data payloads (usually JSON) instead of re-fetching entire HTML documents, stylesheets, and scripts.

- **Responsive UI:** Requests run asynchronously in the background so users can continue interacting with the page.

**Disadvantages:**

- **Complexity:** Requires managing loading states, error handling, retries, and race conditions in JavaScript.

- **SEO & Initial Load:** Dynamically fetched content isn't always immediately visible in the initial HTML payload (mitigated today by SSR/SSG).

- **History & Bookmarking:** Does not automatically update the browser URL or history stack unless explicitly handled via the History API.

- **Accessibility:** Screen readers won't automatically announce dynamically injected content unless ARIA live regions (`aria-live`) are used.

## 62. How do you debug React applications?

**Meta:** React · Hard

### Answer & Detail

1. **React DevTools (Browser Extension):**
   - _Components tab:_ Inspect component hierarchy, props, state, hooks, and source files.
   - _Profiler tab:_ Record renders and view flamegraphs to identify slow components and _why_ they re-rendered.

2. **Browser DevTools:**
   - Set breakpoints, inspect the call stack, watch variables, and monitor network requests (`fetch`/XHR).

3. **React `<StrictMode>`:** Helps catch impure renders, missing effect cleanups, and deprecated APIs during development.

4. **Console & Error Boundaries:** Use `console.log`/`console.trace` sparingly and wrap subtrees in Error Boundaries with clear logging.

## 63. What is React Strict Mode and what are its benefits?

**Meta:** React · Medium

### Answer & Detail

`<StrictMode>` is a **development-only** wrapper component that does **not** render any visible UI and has **zero impact on production builds**.

**Benefits (checks run in dev mode):**

- **Detects impure rendering:** Intentionally double-invokes component bodies, state updaters, and `useMemo` callbacks to expose unintended side effects.

- **Finds missing `useEffect` cleanups:** Mounts, unmounts, and re-mounts components to ensure subscriptions, timers, and listeners are properly cleaned up.

- **Warns about deprecated APIs:** Flags legacy lifecycle methods, string refs, and outdated patterns.

### Example

```js
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

## 64. What are the differences between `XMLHttpRequest` and `fetch()` in JavaScript and browsers?

**Meta:** JavaScript, Networking · Hard

### Answer & Detail

| Feature                 | `XMLHttpRequest` (XHR)                     | `fetch()`                                                     |
| :---------------------- | :----------------------------------------- | :------------------------------------------------------------ |
| API Style               | Event/callback-based (`onload`, `onerror`) | Modern **Promise-based** (works with `async`/`await`)         |
| HTTP 4xx / 5xx handling | Treated as response; check `xhr.status`    | **Does NOT reject** on HTTP error status; check `res.ok`      |
| Request Cancellation    | `xhr.abort()`                              | `AbortController` (`signal`)                                  |
| Upload Progress         | Built-in (`xhr.upload.onprogress`)         | No built-in upload progress event (uses Streams for download) |
| Cookies / Credentials   | Sent by default (same-origin)              | Sent by default (same-origin) in modern browsers              |
| Streams Support         | No                                         | Yes (`ReadableStream` via `res.body`)                         |

### Example

```javascript
// fetch() requires explicitly checking res.ok
const res = await fetch("/api/data");
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();
```

## 65. How do you localize React applications?

**Meta:** React, Internationalization · Medium

### Answer & Detail

Localization (l10n) adapts your app for different languages, regions, and formatting conventions:

1. **Translation libraries:** Use libraries like `react-i18next` or `react-intl` (`FormatJS`) to externalize strings into JSON locale files (`en.json`, `fr.json`) and handle pluralization/interpolation.

2. **Native `Intl` API:** Format dates, times, numbers, and currencies natively (`Intl.DateTimeFormat`, `Intl.NumberFormat`).

3. **RTL Support:** Set `dir="rtl"` / `dir="ltr"` on the `<html>` element and use CSS logical properties (`margin-inline-start`, `padding-inline-end`) instead of `left`/`right`.

### Example

```js
import { useTranslation } from "react-i18next";

function Welcome({ name }) {
  const { t } = useTranslation();
  return <h1>{t("welcome_user", { name })}</h1>;
}
```

## 66. How do you abort a web request using `AbortController` in JavaScript?

**Meta:** JavaScript, Networking · Hard

### Answer & Detail

`AbortController` provides a `signal` object that you pass into `fetch(url, { signal })`. Calling `controller.abort()` cancels the in-flight request and rejects the fetch promise with an `AbortError` (`DOMException`). This is essential in React `useEffect` cleanups to prevent race conditions when dependencies change rapidly.

### Example

```javascript
const controller = new AbortController();

fetch("/api/search?q=react", { signal: controller.signal })
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((err) => {
    if (err.name === "AbortError") {
      console.log("Request was aborted");
    } else {
      console.error("Real error:", err);
    }
  });

// Cancel the request
controller.abort();
```

## 67. What are JavaScript polyfills for?

**Meta:** JavaScript · Medium

### Answer & Detail

A **polyfill** is a piece of JavaScript code that implements a **modern standard feature** (like `Array.prototype.at`, `Promise`, or `Object.hasOwn`) in **older environments/browsers** that do not natively support it. It checks if the feature exists first, and only attaches the fallback implementation if it is missing.

### Example

```javascript
if (!Array.prototype.at) {
  Array.prototype.at = function (index) {
    const i = index < 0 ? this.length + index : index;
    return this[i];
  };
}
```

## 68. What is code splitting in a React application?

**Meta:** React · Medium

### Answer & Detail

Code splitting breaks your application's JavaScript bundle into **smaller chunks** that are loaded **on demand** (e.g., per route or heavy modal/widget) instead of forcing the user to download the entire app upfront.

In React, this is done with dynamic `import()`, `React.lazy()`, and `<Suspense>`.

### Example

```js
import { lazy, Suspense } from "react";

const SettingsPage = lazy(() => import("./SettingsPage"));

function App() {
  return (
    <Suspense fallback={<p>Loading settings...</p>}>
      <SettingsPage />
    </Suspense>
  );
}
```

## 69. Why is extending built-in JavaScript objects not a good idea?

**Meta:** JavaScript, OOP · Medium

### Answer & Detail

Modifying built-in prototypes (`Array.prototype`, `Object.prototype`, `String.prototype`) is generally discouraged because:

1. **Naming collisions with future standards:** If ECMAScript later introduces a method with the same name (e.g., the famous MooTools vs `Array.prototype.includes` / `flatten` conflict), your custom implementation can break the native spec or libraries.

2. **Third-party conflicts:** Different libraries may overwrite the same method name with incompatible behavior.

3. **Enumerability bugs:** Improperly added properties can show up in `for...in` loops.

_Prefer:_ Standalone utility functions (`import { unique } from './utils'`) or subclassing.

## 70. How would you optimize the performance of React contexts to reduce rerenders?

**Meta:** React, Performance · Medium

### Answer & Detail

1. **Split Contexts by concern / update frequency:** Separate `UserContext` (rarely changes) from `CartContext` or `ThemeContext`.

2. **Split State and Dispatch:** Put state in one context and the `dispatch` / setter functions (which have stable references) in another so action-only consumers never re-render when state changes.

3. **Memoize Provider values:** Wrap the `value` object in `useMemo` and callbacks in `useCallback`.

4. **Use `React.memo` or composition:** Prevent heavy subtrees from re-rendering unnecessarily.

5. **Use an external selector-based store** (e.g., Zustand, Redux Toolkit) for high-frequency, fine-grained updates.

### Example

```js
const StateContext = createContext(null);
const DispatchContext = createContext(null);

function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
}
```

## 71. Why is it, in general, a good idea to leave the global JavaScript scope of a website as-is and never touch it?

**Meta:** JavaScript · Medium

### Answer & Detail

- **Prevents naming collisions:** Global variables (`window.foo`) can overwrite or be overwritten by other scripts, analytics tools, browser extensions, or third-party libraries.

- **Improves maintainability & predictability:** Any function anywhere can mutate global state, making bugs hard to trace.

- **Garbage collection:** Global variables live for the entire lifetime of the page and cannot be garbage-collected automatically, risking memory leaks.

_Solution:_ Use ES modules (`import`/`export`), block scoping (`let`/`const`), or IIFEs.

## 72. What are higher-order components in React?

**Meta:** React · Medium

### Answer & Detail

A **Higher-Order Component (HOC)** is a function that takes a component as an argument and **returns a new enhanced component** with extra props, behavior, or wrapper UI.

_Modern note:_ HOCs were popular in class-based React for reusing logic (e.g., `withRouter`, `connect`). Today, **custom hooks** are generally preferred because they avoid wrapper nesting and prop-name collisions.

### Example

```js
function withAuth(WrappedComponent) {
  return function AuthenticatedComponent(props) {
    const { user } = useAuth();
    if (!user) return <Login />;
    return <WrappedComponent {...props} user={user} />;
  };
}
```

## 73. What is the Flux pattern and what are its benefits?

**Meta:** React · Medium

### Answer & Detail

Flux is an architectural pattern created by Meta for **unidirectional (one-way) data flow** in client-side apps:

`Action → Dispatcher → Store → View → (triggers new Action)`

**Benefits:**

- Predictable state transitions (state only changes in response to explicit actions).

- Easier debugging (every change can be traced through a single pipeline).

- Inspired modern state managers like **Redux** and `useReducer`.

## 74. Explain the differences between CommonJS modules and ES modules in JavaScript

**Meta:** JavaScript · Hard

### Answer & Detail

| Feature           | CommonJS (`require` / `module.exports`) | ES Modules (`import` / `export`)                    |
| :---------------- | :-------------------------------------- | :-------------------------------------------------- |
| Loading           | **Synchronous** (runtime)               | **Asynchronous / Static** (parsed before execution) |
| Tree-shaking      | Difficult (dynamic exports)             | Supported natively (static structure)               |
| Binding type      | **Value copy** (primitives copied)      | **Live read-only binding**                          |
| Top-level `await` | Not supported                           | Supported                                           |
| Strict mode       | Opt-in (`'use strict'`)                 | Always enabled                                      |
| Environment       | Node.js default (legacy)                | Browser standard & modern Node.js                   |

## 75. What are the various data types in JavaScript?

**Meta:** JavaScript · Easy

### Answer & Detail

JavaScript has **8 data types** (7 primitives + 1 non-primitive):

**Primitives (immutable, stored by value):**

1. `string`
2. `number`
3. `bigint`
4. `boolean`
5. `undefined`
6. `null`
7. `symbol`

**Non-primitive (mutable, stored by reference):** 8. `object` (includes plain objects, arrays, functions, `Date`, `Map`, `Set`, `RegExp`)

## 76. Explain one-way data flow of React and its benefits

**Meta:** React · Medium

### Answer & Detail

In React, data flows **downward** from parent components to child components via `props`. Child components cannot directly mutate parent state; instead, they invoke **callback functions** passed down as props to request a state change in the parent.

**Benefits:**

- **Predictable UI:** Given the same state/props, the UI is deterministic.

- **Easier Debugging:** When data looks wrong, you trace upward to the single owner of that state.

- **Simpler Data Synchronization:** Fewer conflicting copies of state compared to two-way binding.

## 77. What language constructs do you use for iterating over object properties and array items in JavaScript?

**Meta:** JavaScript · Medium

### Answer & Detail

**For Arrays:**

- `for (let i = 0; i < arr.length; i++)` — full index control, supports `break`/`continue`.
- `for (const item of arr)` — clean iterable loop, supports `break`/`continue`.
- `arr.forEach()`, `.map()`, `.filter()`, `.reduce()` — declarative array methods.

**For Plain Objects:**

- `Object.keys(obj)` / `Object.values(obj)` / `Object.entries(obj)` — returns own enumerable properties (preferred).
- `for (const key in obj)` — iterates enumerable keys _including inherited prototype keys_ (use with `Object.hasOwn(obj, key)`).

## 78. How do you handle asynchronous data loading in React applications?

**Meta:** React, Async · Medium

### Answer & Detail

Track three core UI states—**loading**, **error**, and **data (success)**—and handle race conditions/unmounts with `AbortController`:

1. **Manual `useEffect` + `useState`:** Good for simple cases or custom hooks.

2. **Data-fetching libraries (recommended for production):** **TanStack Query (React Query)** or **SWR** handle caching, deduplication, background refetching, retries, and pagination out of the box.

3. **React Suspense + Server Components / framework loaders:** Next.js, Remix, React Router loaders.

## 79. What are the benefits of using spread syntax in JavaScript and how is it different from rest syntax?

**Meta:** JavaScript · Medium

### Answer & Detail

Both use `...`, but they do **opposite** jobs depending on where they appear:

- **Spread syntax** (`...` in calls, array literals, object literals): **Expands** an iterable or object into individual elements/properties. Useful for shallow cloning, merging, and immutable updates.

- **Rest syntax** (`...` in function parameters or destructuring): **Collects** remaining elements/properties into a new array or object.

### Example

```javascript
// Spread: expands array
const combined = [1, ...[2, 3], 4]; // [1, 2, 3, 4]

// Rest: collects remaining args
function sum(first, ...rest) {
  return rest.reduce((acc, n) => acc + n, first);
}
sum(1, 2, 3, 4); // 10
```

## 80. Explain server-side rendering of React applications and its benefits

**Meta:** React · Medium

### Answer & Detail

**Server-Side Rendering (SSR)** renders React components into **HTML strings on the server for each incoming request**, sending ready-to-display HTML to the browser. Once loaded, React **hydrates** the HTML on the client to attach event listeners and make it interactive.

**Benefits:**

- **Faster First Contentful Paint (FCP):** Users see real content immediately before JS finishes downloading/executing.

- **Better SEO:** Search engine crawlers receive complete HTML right away.

- **Dynamic Data:** Always serves fresh, request-specific data (e.g., authenticated user dashboards).
