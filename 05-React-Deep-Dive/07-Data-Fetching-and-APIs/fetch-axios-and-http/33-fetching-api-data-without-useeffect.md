# Fetching API Data Without useEffect

### 1. Fetching API Data Without `useEffect`

- **Data-Fetching Libraries:** **TanStack Query (`useQuery`)** or **SWR (`useSWR`)** handle caching, deduplication, retries, and background revalidation automatically.
- **React 19 `use()` Hook + Suspense:** Pass a cached Promise directly into `use(promise)` during render; React suspends until it resolves.
- **React Server Components (RSC):** Fetch directly inside `async` components on the server using `await fetch(...)`.
- **Router Loaders:** React Router (`loader`) or Next.js/Remix route loaders fetch data before rendering the route.
- **Event Handlers:** Trigger `fetch()` inside `onClick` or `onSubmit` callbacks for user-initiated actions.

---

### 2. Frontend Security Measures During Development

- **Prevent XSS:** Escape user-generated content by default, avoid `dangerouslySetInnerHTML`, and sanitize rich HTML with **DOMPurify**.
- **Token Storage & CSRF:** Store session tokens in `HttpOnly`, `Secure`, `SameSite=Strict` cookies rather than `localStorage`; attach anti-CSRF tokens for state-changing requests.
- **Content Security Policy (CSP):** Restrict allowed origins for scripts, styles, images, and API calls via HTTP headers.
- **Secret Management:** Never expose private API keys in client-side bundles (`VITE_*` / `NEXT_PUBLIC_*` are public).
- **Supply-Chain & Transport Security:** Enforce HTTPS, enable Subresource Integrity (SRI) for CDN scripts, and audit dependencies with `npm audit`.

---

### 3. Can You Return `setData` Inside a Component?

- **From a Custom Hook:** Yes—returning `[data, setData]` or `{ data, setData }` is standard practice.
- **From a UI Component:** A component must return valid React nodes (JSX, strings, `null`, etc.) to render UI. Returning a setter function directly from a component throws a runtime render error (`Objects/Functions are not valid as a React child`). Calling `setData()` unconditionally inside the render body also triggers an infinite re-render loop.

---

### 4. Multiple `useEffect` Hooks in the Same Component

Yes, using multiple `useEffect` hooks is recommended for **separation of concerns**. Each `useEffect` isolates one side effect (e.g., document title sync, WebSocket subscription, analytics tracking) with its own specific dependency array and cleanup function, preventing unrelated state changes from re-running every effect.

---

### 5. Higher-Order Components (HOCs) vs. Custom Hooks

**Custom Hooks** are the preferred default in modern React:

- **No Wrapper Hell:** Avoids deeply nested component trees in React DevTools.
- **No Prop Collisions:** Explicit return values prevent HOCs from silently overwriting props with the same name.
- **Cleaner TypeScript Inference:** Typing hook arguments and return tuples is straightforward compared to generic HOC prop injection.
- **When to use HOCs:** Only when wrapping legacy class components or injecting cross-cutting JSX wrappers (such as an `ErrorBoundary` or layout shell).

---

### 6. Currying in JavaScript

Currying transforms a multi-argument function `f(a, b, c)` into a sequence of unary functions `f(a)(b)(c)` using closures. It enables **partial application** (pre-configuring reusable functions) and clean **function composition**.

```javascript
const applyDiscount = (discountRate) => (price) => price - price * discountRate;

const tenPercentOff = applyDiscount(0.1);
console.log(tenPercentOff(500)); // 450
console.log(tenPercentOff(120)); // 108
```

---

### 7. Array Prototyping and Generators

- **Array Prototyping:** Every JavaScript array inherits shared methods (`map`, `filter`, `reduce`, `push`) from `Array.prototype` via the prototype chain, avoiding duplicate method allocations per array instance. Custom utilities can be attached there, though mutating built-in prototypes in production risks naming collisions.
- **Generators (`function*`):** Special functions that pause execution at `yield` and resume later, returning an `Iterator` object (`{ value, done }`). They enable lazy evaluation, infinite sequences, and custom iteration protocols.

```javascript
function* idGenerator() {
  let id = 1;
  while (true) yield id++;
}
const gen = idGenerator();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
```

---

### 8. Middlewares in React Ecosystem

- **Redux Thunk / Redux Saga:** Intercepts dispatched actions before they reach reducers to execute asynchronous API calls, side effects, or complex action orchestration.
- **RTK Query Middleware:** Manages cache lifetimes, polling, and automatic invalidation for Redux Toolkit API slices.
- **Next.js Edge Middleware:** Runs before a request completes to handle authentication checks, geolocation rewrites, A/B testing, and redirects.

---

### 9. Function Closures vs. `bind` Method

- **Closure:** A lexical mechanism where an inner function retains access to variables from its outer scope even after the outer function has returned. Created automatically whenever a function is defined.
- **`Function.prototype.bind()`:** A method that explicitly creates a new function with a permanently locked `this` context and optional pre-set leading arguments, independent of where or how the function is invoked.

---

### 10. Service Workers vs. Web Workers

| Feature                  | Web Worker                                                                 | Service Worker                                                                                   |
| ------------------------ | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| **Primary Purpose**      | Offload CPU-heavy tasks (parsing, image math, crypto) from the main thread | Act as a programmable network proxy for offline caching, push notifications, and background sync |
| **Lifecycle**            | Tied to a single browser tab/page                                          | Independent of tabs; persists in the background                                                  |
| **Network Interception** | Cannot intercept `fetch` requests                                          | Intercepts all network requests via the `fetch` event                                            |
| **DOM Access**           | No direct DOM access (communicates via `postMessage`)                      | No direct DOM access (communicates via `Clients` API / `postMessage`)                            |

---

### 11. Real-Time Cricket/Football Match Data Program

Using WebSockets with automatic fallback polling and cleanup:

```js
import { useEffect, useState } from 'react';

interface MatchScore {
  matchId: string;
  teams: string;
  score: string;
  status: string;
}

export function LiveMatchTicker({ matchId }: { matchId: string }) {
  const [match, setMatch] = useState<MatchScore | null>(null);

  useEffect(() => {
    const ws = new WebSocket(`wss://api.sports-live.example/matches/${matchId}`);

    ws.onmessage = (event) => {
      const data: MatchScore = JSON.parse(event.data);
      setMatch(data);
    };

    ws.onerror = () => ws.close();

    return () => ws.close();
  }, [matchId]);

  if (!match) return <p>Connecting to live feed...</p>;
  return (
    <div>
      <h3>{match.teams}</h3>
      <p>{match.score} — {match.status}</p>
    </div>
  );
}

```

---

### 12. Stateless Components

Stateless (presentational) components are pure functions that accept `props` and return JSX without maintaining internal state (`useState`/`useReducer`) or lifecycle side effects. They are predictable, easy to test, and reusable across views.

---

### 13. Fetching Multiple APIs Simultaneously

- **`Promise.all([p1, p2])`:** Runs requests in parallel and resolves when **all** succeed; rejects immediately if any single request fails.
- **`Promise.allSettled([p1, p2])`:** Waits for all requests to finish regardless of individual failures, returning `{ status: 'fulfilled' | 'rejected', value | reason }`.
- **`Promise.any([p1, p2])`:** Resolves as soon as the **first** request succeeds (useful for redundant mirrors).
- **`Promise.race([p1, p2])`:** Settles as soon as the first promise resolves or rejects (useful for request timeouts).

---

### 14. Interceptors in Axios

Interceptors hook into requests before they leave the browser and responses before they reach `.then()` or `.catch()`:

- **Request Interceptor:** Inject `Authorization: Bearer <token>`, correlation IDs, or custom headers globally.
- **Response Interceptor:** Normalize error payloads, refresh expired tokens on `401 Unauthorized` and retry the original request, or trigger global toast notifications.

---

### 15. React Suspense

`<Suspense fallback={<Spinner/>}>` lets components declaratively wait for asynchronous operations—such as lazy-loaded code (`React.lazy`), Suspense-enabled data fetching (`use()`), or streaming SSR—and display a fallback UI until the subtree is ready.

---

### 16. Selecting Between SSR and CSR

| Parameter                 | Choose SSR (Server-Side Rendering)              | Choose CSR (Client-Side Rendering)                    |
| ------------------------- | ----------------------------------------------- | ----------------------------------------------------- |
| **SEO & Social Previews** | Critical (e-commerce, blogs, marketing pages)   | Not needed (authenticated dashboards, internal tools) |
| **Initial Load (FCP)**    | Faster First Contentful Paint on slow devices   | Slower initial paint until JS bundle downloads        |
| **Server Cost & Scaling** | Higher CPU load per request                     | Cheap static CDN hosting                              |
| **Interactivity**         | Content-heavy pages with moderate interactivity | Rich, stateful, desktop-like web applications         |

---

### 17. Accessibility (A11y) Issues and Handling

- **Common Issues:** Missing `alt` attributes, low color contrast, non-keyboard-accessible custom widgets (`div` buttons), missing `<label>` associations, and trapped focus in modals.
- **How to Handle:** Use semantic HTML (`<button>`, `<nav>`, `<main>`), manage focus with `tabIndex` and focus traps, add `aria-label`/`aria-live` only where native semantics fall short, test keyboard-only navigation, and run automated checks with **axe-core** or Lighthouse.

---

### 18. Box Model, CSS Animation, SASS Variables & Mixins

- **Box Model:** Every element comprises **Content -> Padding -> Border -> Margin**. Setting `box-sizing: border-box` includes padding and border inside the declared `width` and `height`.
- **CSS Animation:** Defined with `@keyframes` and applied via `animation: name duration timing-function iteration-count`.
- **SASS Variables & Mixins:**

```scss
$primary-color: #2563eb;

@mixin flex-center($gap: 8px) {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $gap;
}

.card {
  color: $primary-color;
  @include flex-center(16px);
}
```

---

### 19. Authentication with JWT

1. User submits credentials; server verifies them and signs a **JSON Web Token** (`Header.Payload.Signature`) using a secret or private key.
2. Token is sent back to the client (ideally stored in an `HttpOnly` cookie or in-memory variable).
3. Subsequent requests include the JWT (via cookie or `Authorization: Bearer <token>` header).
4. The server verifies the cryptographic signature and `exp` timestamp statelessly without a session lookup. Short-lived access tokens are paired with rotating refresh tokens.

---

### 20. Selective Hydration

Introduced in React 18, Selective Hydration allows React to hydrate streamed HTML sections wrapped in `<Suspense>` independently rather than blocking until the entire page's JavaScript finishes loading. If a user clicks or interacts with an unhydrated component first, React prioritizes hydrating that specific boundary immediately.

---

### 21. Crawlers and Page Indexing

Search crawlers (like Googlebot) discover URLs via links and sitemaps, fetch the HTML, execute JavaScript in a headless browser queue, and index the rendered content.

- **Control Indexing via:** `robots.txt` (crawl permissions), `sitemap.xml` (URL discovery), `<meta name="robots" content="noindex">`, `<link rel="canonical">` (duplicate URL consolidation), semantic HTML headings, and SSR/SSG for instant HTML availability.

---

### 22. Redux Architecture

Redux enforces a strict **unidirectional data flow**:

1. **UI / View** triggers an event and calls `dispatch(action)`.
2. **Action** (plain object `{ type, payload }`) passes through optional **Middleware**.
3. **Reducer** (pure function `(state, action) => newState`) computes the next immutable state tree.
4. **Store** saves the new state and notifies subscribed UI components to re-render.

---

### 23. Setting Redirects Using Axios

Browsers automatically follow HTTP `301`/`302` redirects on XHR/fetch requests internally, which does not change the browser's URL bar. To perform **application-level redirects** (e.g., redirecting to `/login` on `401` or handling a custom redirect payload), use an Axios response interceptor:

```javascript
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.location.assign("/login");
    }
    return Promise.reject(error);
  },
);
```

---

### 24. Different Types of Object Creation in JS

1. **Object Literal:** `const user = { name: 'Sudhir' };`
2. **Constructor Function:** `function User(name) { this.name = name; } const u = new User('Sudhir');`
3. **ES6 Class:** `class User { constructor(name) { this.name = name; } }`
4. **`Object.create(proto)`:** Creates an object inheriting directly from a specified prototype.
5. **Factory Function:** `const createUser = (name) => ({ name });`
6. **`new Object()`:** `const obj = new Object();`

---

### 25. Hoisting and Temporal Dead Zone (TDZ)

- **Hoisting:** During compilation, JS allocates memory for declarations before execution. Function declarations are hoisted with their full definitions; `var` declarations are hoisted and initialized to `undefined`.
- **Temporal Dead Zone (TDZ):** `let`, `const`, and `class` declarations are hoisted into scope, **but remain uninitialized**. Accessing them between the start of the block and their declaration line throws a `ReferenceError`.

---

### 26. IIFE (Immediately Invoked Function Expression)

An IIFE executes immediately upon definition, creating an isolated lexical scope to prevent polluting the global namespace.

```javascript
const counter = (() => {
  let count = 0; // private variable
  return {
    increment: () => ++count,
    value: () => count,
  };
})();

console.log(counter.increment()); // 1
```

---

### 27. Object Literal vs. JSON Object

| Aspect              | JavaScript Object Literal                         | JSON (JavaScript Object Notation)                   |
| ------------------- | ------------------------------------------------- | --------------------------------------------------- |
| **Format**          | In-memory JavaScript data structure               | Strict UTF-8 text interchange format                |
| **Keys**            | Unquoted, single-quoted, or double-quoted         | Must be double-quoted strings                       |
| **Allowed Values**  | Functions, `undefined`, `Symbol`, `BigInt`, Dates | Strings, numbers, booleans, `null`, arrays, objects |
| **Trailing Commas** | Allowed                                           | Syntax error                                        |

---

### 28. First-Class Functions

JavaScript treats functions as first-class citizens—meaning functions can be stored in variables, passed as arguments to other functions (callbacks), returned from functions (higher-order functions), and stored inside arrays or objects.

---

### 29. Error Pages Creation

- **Runtime Component Crashes:** Wrap subtrees in a React **Error Boundary** (`componentDidCatch` / `getDerivedStateFromError` or `react-error-boundary`) to render a fallback recovery UI.
- **Route-Level Errors (404 / 500):** Define a wildcard catch-all route (`<Route path="*" element={<NotFound/>} />`) in React Router, or use framework conventions like `not-found.tsx` and `error.tsx` in Next.js App Router.

---

### 30. Scopes in JavaScript

- **Global Scope:** Accessible everywhere (`window` / `globalThis`).
- **Function Scope:** Variables declared with `var`, `let`, or `const` inside a function stay local to that function.
- **Block Scope:** `let` and `const` are scoped to the nearest `{ ... }` block (`if`, `for`, `while`).
- **Module Scope:** Top-level variables in ES modules (`type="module"`) are scoped to that file unless explicitly exported.
- **Lexical Scope:** Inner functions resolve variables outward through the scope chain based on where they were written in source code.

---

### 31. Event Loop: Task vs. Microtask Queues

1. JavaScript executes synchronous code on the **Call Stack** until empty.
2. The Event Loop drains **all** callbacks in the **Microtask Queue** (`Promise.then/catch/finally`, `queueMicrotask`, `MutationObserver`), including any new microtasks queued during that turn.
3. The browser performs UI rendering updates if needed.
4. The Event Loop dequeues **one** macrotask from the **Task Queue** (`setTimeout`, `setInterval`, DOM events, I/O), runs it to completion, and repeats from Step 2.

---

### 32. Second Largest Number Without `Math` or `sort`

Single-pass $O(n)$ time and $O(1)$ space solution:

```javascript
function secondLargest(arr) {
  let first = -Infinity;
  let second = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    const num = arr[i];
    if (num > first) {
      second = first;
      first = num;
    } else if (num > second && num < first) {
      second = num;
    }
  }

  return second === -Infinity ? null : second;
}

console.log(secondLargest([12, 35, 1, 10, 34, 1])); // 34
```

---

### 33. Synthetic Events

`SyntheticEvent` is React's cross-browser wrapper around the browser's native DOM event. It normalizes event properties across browsers (`preventDefault()`, `stopPropagation()`) and uses **event delegation**—attaching listeners at the React root container rather than individual DOM nodes—for lower memory overhead. Access the underlying browser event via `e.nativeEvent`.

---

### 34. Cookies vs. `localStorage` vs. `sessionStorage`

| Feature                     | Cookies                              | `localStorage`                    | `sessionStorage`                    |
| --------------------------- | ------------------------------------ | --------------------------------- | ----------------------------------- |
| **Capacity**                | ~4 KB per cookie                     | ~5–10 MB                          | ~5 MB                               |
| **Sent with HTTP Requests** | Yes (automatically)                  | No                                | No                                  |
| **Lifespan**                | Configurable (`Expires` / `Max-Age`) | Persists until explicitly cleared | Cleared when the browser tab closes |
| **Tab Sharing**             | Shared across tabs on same origin    | Shared across tabs on same origin | Isolated to a single tab            |

---

### 35. How Babel Works

Babel compiles modern JavaScript/JSX/TypeScript into backwards-compatible JavaScript in three stages:

1. **Parse:** Converts source code into an **Abstract Syntax Tree (AST)** using `@babel/parser` (lexical tokenization + syntactic parsing).
2. **Transform:** Traverses the AST and applies plugins/presets (`@babel/preset-env`, `@babel/preset-react`) to rewrite modern syntax nodes into older equivalents.
3. **Generate:** Converts the transformed AST back into executable JavaScript string code and source maps (`@babel/generator`).

---

### 36. Webpack vs. Parcel

- **Webpack:** Highly configurable module bundler using entry points, **loaders** (transform non-JS assets like CSS/images), and **plugins** (bundle optimization, HTML injection). Supports tree shaking, code splitting, and Hot Module Replacement (HMR).
- **Parcel:** Zero-configuration bundler with out-of-the-box support for TypeScript, JSX, SCSS, and images. Uses multi-core worker threads and persistent filesystem caching for fast builds without config files.

---

### 37. Challenges with React.js

- **Unnecessary Re-renders:** Parent state changes cascade down unless memoized or properly structured.
- **SEO Limitations in Pure CSR:** Requires SSR/SSG frameworks (Next.js/Remix) for reliable search indexing.
- **Ecosystem Decision Fatigue:** React is a UI library, requiring teams to choose routers, state managers, and data-fetching layers.
- **Hook Dependency Pitfalls:** Stale closures and infinite `useEffect` loops when dependencies are mismanaged.

---

### 38. Memoization Techniques, Pure Functions, and Pure Components

- **Memoization in React:**
- `useMemo(() => compute(a, b), [a, b])`: Caches expensive computed values.
- `useCallback(fn, [deps])`: Preserves function reference identity across renders.
- `React.memo(Component)`: Skips re-rendering a component if its props are shallowly equal.

- **Pure Function:** Given identical inputs, always returns the exact same output with zero observable side effects.
- **Pure Component:** A component whose rendered output depends solely on its props and state, skipping re-renders when shallow prop/state comparisons match.

---

### 39. HTTP Methods

| Method        | Purpose                                          | Safe | Idempotent   |
| ------------- | ------------------------------------------------ | ---- | ------------ |
| **`GET`**     | Retrieve a resource                              | Yes  | Yes          |
| **`POST`**    | Create a new resource or trigger processing      | No   | No           |
| **`PUT`**     | Replace an entire resource at a known URI        | No   | Yes          |
| **`PATCH`**   | Partially update an existing resource            | No   | No (usually) |
| **`DELETE`**  | Remove a resource                                | No   | Yes          |
| **`HEAD`**    | Fetch response headers without a body            | Yes  | Yes          |
| **`OPTIONS`** | Query supported methods and CORS preflight rules | Yes  | Yes          |

---

### 40. `call`, `apply`, and `bind`

All three explicitly set the `this` value of a function:

- **`fn.call(thisArg, arg1, arg2)`:** Invokes `fn` immediately with comma-separated arguments.
- **`fn.apply(thisArg, [arg1, arg2])`:** Invokes `fn` immediately with an array of arguments.
- **`fn.bind(thisArg, arg1)`:** Returns a **new bound function** without executing it immediately.

---

### 41. Arrow Functions, Anonymous Functions, and `this`

- **Arrow Functions (`() => {}`):** Have no `this`, `arguments`, or `prototype` of their own; they inherit `this` lexically from the enclosing scope and cannot be called with `new`.
- **Anonymous Functions:** Functions without a name identifier (`const fn = function() {}` or callbacks); regular anonymous functions determine `this` dynamically at call time.
- **`this` Keyword:** Determined by how a function is called—global object/`undefined` (strict mode) in standalone calls, the owning object in method calls, the new instance with `new`, or explicitly via `call`/`apply`/`bind`.

---

### 42. Key ES6 (ES2015) Features

- Block-scoped `let` and `const`
- Arrow functions (`=>`) and default parameters
- Destructuring assignment (objects & arrays) and rest/spread operators (`...`)
- Template literals (`Hello ${name}`)
- Native `Promise` and `Symbol`
- ES Modules (`import` / `export`) and `class` syntax
- `Map`, `Set`, `WeakMap`, and `WeakSet`

---

### 43. Creating a Triangle Using CSS

```css
/* Method 1: Zero-dimension transparent borders */
.triangle-up {
  width: 0;
  height: 0;
  border-left: 40px solid transparent;
  border-right: 40px solid transparent;
  border-bottom: 70px solid #2563eb;
}

/* Method 2: Modern clip-path */
.triangle-clip {
  width: 80px;
  height: 70px;
  background-color: #2563eb;
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}
```

---

### 44. Rate Limiting and Code Demonstration

Rate limiting caps how many requests a client can make within a time window to protect APIs from abuse, brute-force attacks, and traffic spikes (typically returning `429 Too Many Requests`).

```javascript
// Sliding-window in-memory rate limiter
function createRateLimiter(maxRequests, windowMs) {
  const hits = new Map();

  return function isAllowed(clientId) {
    const now = Date.now();
    const timestamps = (hits.get(clientId) || []).filter(
      (t) => now - t < windowMs,
    );

    if (timestamps.length >= maxRequests) {
      hits.set(clientId, timestamps);
      return false;
    }

    timestamps.push(now);
    hits.set(clientId, timestamps);
    return true;
  };
}

const limiter = createRateLimiter(3, 10_000); // 3 requests per 10s
console.log(limiter("user-1")); // true
```

---

### 45. ESLint and Security Plugins

- **Core Quality:** `eslint-plugin-react-hooks`, `typescript-eslint`, `eslint-plugin-jsx-a11y`.
- **Security Plugins:**
- `eslint-plugin-security`: Flags unsafe regexes (ReDoS), dynamic `eval()`, non-literal `fs` paths, and object injection sinks.
- `eslint-plugin-no-unsanitized`: Blocks unsanitized assignments to `innerHTML` or `insertAdjacentHTML`.
- `eslint-plugin-react`: Enforces `rel="noopener noreferrer"` on `target="_blank"` links (`react/jsx-no-target-blank`).

---

### 46. CORS, CSP, and XSS

- **CORS (Cross-Origin Resource Sharing):** Browser security mechanism using HTTP headers (`Access-Control-Allow-Origin`) to control whether a frontend on Origin A can read responses from an API on Origin B.
- **CSP (Content Security Policy):** An HTTP response header (`Content-Security-Policy`) whitelisting trusted domains for scripts, styles, frames, and network connections to mitigate injection attacks.
- **XSS (Cross-Site Scripting):** Vulnerability where an attacker injects malicious JavaScript into a trusted website, allowing theft of session data or unauthorized actions as the victim.

---

### 47. Tree Shaking, Debouncing, and Throttling

- **Tree Shaking:** Build-time dead-code elimination performed by bundlers (Webpack/Rollup/Vite) that strips unused ES module `export`s from the final bundle.
- **Debouncing:** Delays executing a function until a specified quiet period has elapsed since the last call (e.g., search autocomplete input).
- **Throttling:** Guarantees a function executes at most once every $N$ milliseconds during continuous events (e.g., scroll position or window resize tracking).

---

### 48. Form Validation Without Any Library

```js
import React, { useState } from 'react';

export function SignupForm() {
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const nextErrors: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (values.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    console.log('Submitted:', values);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <input
        type="email"
        value={values.email}
        onChange={(e) => setValues({ ...values, email: e.target.value })}
        placeholder="Email"
      />
      {errors.email && <span>{errors.email}</span>}

      <input
        type="password"
        value={values.password}
        onChange={(e) => setValues({ ...values, password: e.target.value })}
        placeholder="Password"
      />
      {errors.password && <span>{errors.password}</span>}

      <button type="submit">Register</button>
    </form>
  );
}

```

---

### 49. Common Array Operations

- **Transform:** `map()` (1-to-1 projection), `flatMap()` (map + 1-level flatten).
- **Filter & Search:** `filter()`, `find()`, `findIndex()`, `some()`, `every()`, `includes()`.
- **Aggregate:** `reduce()`, `reduceRight()`.
- **Immutable vs. Mutating:** `slice()`, `concat()`, `toSorted()`, `toReversed()` return copies; `push()`, `pop()`, `splice()`, `sort()`, `reverse()` mutate in place.

---

### 50. Nested Array Operations & Flattening

```javascript
const nested = [1, [2, [3, [4]], 5]];

// 1. Built-in ES2019 flat()
console.log(nested.flat(Infinity)); // [1, 2, 3, 4, 5]

// 2. Recursive reduce (custom implementation)
const flattenDeep = (arr) =>
  arr.reduce(
    (acc, item) => acc.concat(Array.isArray(item) ? flattenDeep(item) : item),
    [],
  );

console.log(flattenDeep(nested)); // [1, 2, 3, 4, 5]
```

---

### 51. React & Web Performance Optimization Techniques

- **Code Splitting:** Split routes and heavy widgets with `React.lazy()` and `<Suspense>` to shrink the initial JS bundle.
- **List Virtualization:** Render only visible viewport rows in large lists using `@tanstack/react-virtual` or `react-window`.
- **Prevent Render Cascades:** Colocate state close to where it is used, pass `children` as props, and apply `React.memo`/`useMemo`/`useCallback` on measured bottlenecks.
- **Asset & Network Optimization:** Serve WebP/AVIF images with explicit `width`/`height` (preventing CLS), enable HTTP caching, and debounce high-frequency inputs.

---

### 52. Shallow Copy vs. Deep Copy

- **Shallow Copy:** Duplicates top-level properties, but nested objects/arrays still share memory references with the original.
- _Creation:_ `{ ...obj }`, `Object.assign({}, obj)`, `[...arr]`.

- **Deep Copy:** Recursively clones all nested levels so mutations never affect the original object.
- _Creation:_ `structuredClone(obj)` (native modern JS—handles Dates, Maps, Sets, and circular references) or a recursive clone helper.

---

### 53. Various React & Ecosystem Hooks Syntax

```js
// 1. useContext
const theme = useContext(ThemeContext);

// 2. useReducer
const [state, dispatch] = useReducer(reducerFn, initialState);

// 3. useRef (DOM reference or mutable instance value)
const inputRef = useRef<HTMLInputElement>(null);

// 4. useTransition (non-blocking UI state updates)
const [isPending, startTransition] = useTransition();
startTransition(() => setFilter(nextValue));

// 5. useId (SSR-safe unique accessibility IDs)
const fieldId = useId();

// 6. useParams (React Router dynamic route params)
const { userId } = useParams<{ userId: string }>();

// 7. useQuery (TanStack Query server state)
const { data, isLoading, error } = useQuery({
  queryKey: ['todos'],
  queryFn: fetchTodos,
});

```
