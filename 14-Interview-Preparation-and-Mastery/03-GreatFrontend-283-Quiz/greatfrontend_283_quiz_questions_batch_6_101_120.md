# GreatFrontEnd 283 Quiz Questions — Batch 6 (Questions 101–120)

This file covers quiz questions **101 to 120** with detailed explanations, comparisons, and code examples.

## 101. What tools and techniques do you use for debugging JavaScript code?

**Meta:** JavaScript · Hard

### Answer & Detail

1. **Browser DevTools (Sources tab):** Set line/conditional/DOM breakpoints, step through code (`Step Over`, `Step Into`, `Step Out`), inspect the call stack, watch expressions, and use **Source Maps** to debug original TypeScript/minified code.
2. **Debugger statement:** Place `debugger;` directly in code to pause execution automatically when DevTools is open.
3. **Structured `console` methods:** `console.table()` for arrays/objects, `console.trace()` for stack traces, `console.time()`/`timeEnd()` for quick timing, and `console.assert()`.
4. **Network & Performance tabs:** Inspect HTTP payloads, timing waterfalls, CPU flamegraphs, and memory heap snapshots.
5. **Static checks & linting:** TypeScript and ESLint catch many runtime bugs before code even runs.

### Example

```js
function processOrder(order) {
  if (!order.id) debugger; // Pauses only when order.id is missing
  console.table(order.items);
}
```

## 102. What is reconciliation in React?

**Meta:** React · Hard

### Answer & Detail

**Reconciliation** is React's diffing algorithm for comparing the **previous Virtual DOM tree** with the **newly rendered Virtual DOM tree** to determine the minimal set of real DOM mutations required.

React uses two key heuristics for $O(n)$ performance:

1. **Different element types** (e.g., `<div>` → `<span>`) tear down the old subtree and mount a brand-new one from scratch.
2. **Same element type** keeps the existing DOM node/component instance and updates only the changed attributes/props.
3. **Keys in lists** let React match moved, inserted, or deleted children accurately instead of mutating every sibling.

## 103. What are workers in JavaScript used for?

**Meta:** JavaScript · Medium

### Answer & Detail

Workers allow you to run JavaScript on **background threads**, separate from the main UI thread, preventing heavy computations from freezing the browser.

- **Web Workers:** Run CPU-intensive tasks (image processing, parsing huge JSON, crypto) off the main thread. Communicate via `postMessage` / `onmessage` and have **no direct DOM access**.
- **Service Workers:** Act as a programmable network proxy between the browser and the network—enabling offline caching, background sync, and push notifications (core to PWAs).
- **Shared Workers:** Can be shared across multiple browser tabs/windows from the same origin.

### Example

```js
// main.js
const worker = new Worker("worker.js");
worker.postMessage({ data: [1, 2, 3] });
worker.onmessage = (e) => console.log("Result:", e.data);
```

## 104. What is React Suspense and what does it enable?

**Meta:** React · Medium

### Answer & Detail

`<Suspense fallback={...}>` lets you declaratively display a **fallback UI** (like a spinner or skeleton) while child components are waiting for something asynchronous—such as:

- **Code-split components** loaded via `React.lazy()`.
- **Async data fetching** in Suspense-enabled frameworks/libraries (Next.js Server Components, Relay, TanStack Query `useSuspenseQuery`).
- **Streaming SSR:** The server streams the initial shell immediately and fills in suspended sections as their data resolves.

### Example

```js
<Suspense fallback={<Spinner />}>
  <UserProfile userId={id} />
</Suspense>
```

## 105. Explain what happens when the `useState` setter function is called in React

**Meta:** React · Medium

### Answer & Detail

1. React compares the **new value** against the current state using `Object.is()`. If they are identical, React **bails out** (skips re-rendering).
2. If different, React **enqueues** the state update rather than mutating state synchronously (which is why logging the state variable right after calling the setter still shows the old value).
3. React **batches** multiple updates inside the same event handler/tick into a single re-render.
4. During the next render phase, React re-executes the component function with the updated state, diffs the Virtual DOM (reconciliation), and commits minimal DOM changes.

### Example

```js
const [count, setCount] = useState(0);

function handleClick() {
  setCount(count + 1);
  console.log(count); // Still 0! Current render's closure is unchanged
}
```

## 106. How does JavaScript garbage collection work?

**Meta:** JavaScript · Hard

### Answer & Detail

JavaScript engines (like V8) automatically manage memory using a **Mark-and-Sweep** algorithm:

1. **Roots:** The GC starts from root references (global object, current call stack variables, active closures).
2. **Mark:** It recursively traverses every object reachable from those roots and marks them as _alive_.
3. **Sweep:** Any unmarked object is unreachable and its memory is freed.

Modern engines optimize this with **generational GC** (short-lived objects live in the "young generation" and are collected frequently; long-lived objects move to the "old generation").

**Common memory leaks to avoid:** Forgotten timers/intervals, detached DOM references, unremoved event listeners, and accidental global variables.

## 107. Are you familiar with styling SVG?

**Meta:** CSS · Easy

### Answer & Detail

Yes! Inline SVGs can be styled directly with CSS using SVG presentation properties:

- `fill`: Interior color of a shape.
- `stroke` & `stroke-width`: Outline color and thickness.
- `currentColor`: Lets an SVG icon automatically inherit the parent element's CSS text `color`.

_Note:_ External SVGs loaded via `<img>` cannot be styled with page CSS; use inline SVG or CSS masks for dynamic styling.

### Example

```css
.icon {
  width: 24px;
  height: 24px;
  fill: currentColor;
  transition: transform 200ms ease;
}
.icon:hover {
  transform: scale(1.1);
}
```

## 108. Explain the concept of a callback function in asynchronous operations

**Meta:** Async, JavaScript · Easy

### Answer & Detail

A **callback** is a function passed as an argument to another function, to be **invoked later** once an asynchronous task finishes (e.g., timer expires, file reads, network response arrives).

Node.js popularized the **error-first callback** convention: `(err, result) => {}`.

### Example

```js
setTimeout(() => {
  console.log("Runs after 1 second");
}, 1000);
```

## 109. Explain the concept of a microtask queue

**Meta:** Async, JavaScript · Easy

### Answer & Detail

The **microtask queue** is a high-priority FIFO queue in the JavaScript event loop for callbacks scheduled by:

- `Promise.then()` / `.catch()` / `.finally()`
- `queueMicrotask()`
- `MutationObserver`

Whenever the call stack becomes empty, the runtime **drains the entire microtask queue** before running the next macrotask (`setTimeout`, DOM event) or painting the screen.

### Example

```js
setTimeout(() => console.log("macrotask"), 0);
queueMicrotask(() => console.log("microtask"));
// Output: "microtask", then "macrotask"
```

## 110. Explain the concept of caching and how it can be used to improve performance

**Meta:** JavaScript, Performance · Easy

### Answer & Detail

**Caching** stores the result of an expensive computation or network request in fast-access memory so subsequent identical requests return instantly without redoing the work.

**Types in frontend:**

- **In-memory / Memoization:** Caching pure function outputs (`Map`) or API responses (TanStack Query, SWR).
- **HTTP Caching:** Browser cache controlled via `Cache-Control`, `ETag`, and `Last-Modified` headers.
- **Service Worker / Cache API:** Offline-first caching for assets and API data.

## 111. Explain the concept of code coverage and how it can be used to assess test quality

**Meta:** JavaScript, Testing · Easy

### Answer & Detail

**Code coverage** measures what percentage of your codebase is executed during automated tests. Common metrics:

- **Line coverage:** % of executable lines run.
- **Branch coverage:** % of `if`/`else`, ternary, and switch branches tested.
- **Function coverage:** % of functions called.
- **Statement coverage:** % of statements executed.

_Caveat:_ High coverage (e.g., 90%+) confirms code was _executed_, not necessarily that assertions are meaningful.

## 112. Explain the concept of Content Security Policy (CSP) and how it enhances security

**Meta:** JavaScript, Security · Easy

### Answer & Detail

**Content Security Policy (CSP)** is an HTTP response header (`Content-Security-Policy`) that tells the browser which sources of scripts, styles, images, fonts, and network connections are **trusted and allowed**.

It is one of the strongest defenses against **Cross-Site Scripting (XSS)** and data injection attacks by blocking unauthorized inline scripts or third-party domains.

### Example

```http
Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.example.com;
```

## 113. Explain the concept of Cross-Site Request Forgery (CSRF) and its mitigation techniques

**Meta:** JavaScript, Networking, Security · Easy

### Answer & Detail

**CSRF** tricks an authenticated user's browser into sending an **unwanted request** (e.g., changing an email or transferring money) to a site where they are already logged in—exploiting the fact that browsers automatically attach cookies.

**Mitigations:**

1. **`SameSite=Lax` or `SameSite=Strict` cookies:** Prevents cookies from being sent on cross-site requests.
2. **CSRF Tokens:** Server generates a secret unpredictable token per session; client must echo it in a custom header or hidden form field.
3. **Check `Origin` / `Referer` headers** on state-changing requests.

## 114. Explain the concept of debouncing and throttling

**Meta:** Async, JavaScript, Performance · Easy

### Answer & Detail

Both limit how often an expensive function runs during rapid events (scroll, resize, typing):

- **Debouncing:** Waits until the user **stops** triggering the event for `wait` ms, then invokes the function **once** (e.g., search autocomplete input).
- **Throttling:** Guarantees the function runs **at most once every `wait` ms** while events keep firing (e.g., infinite scroll listener, button spam protection).

### Example

```js
// Debounce: fires 300ms after typing pauses
input.addEventListener("input", debounce(fetchSuggestions, 300));

// Throttle: fires at most once every 200ms during scrolling
window.addEventListener("scroll", throttle(updateHeader, 200));
```

## 115. Explain the concept of destructuring assignment for objects and arrays

**Meta:** JavaScript · Easy

### Answer & Detail

**Destructuring** unpacks values from arrays or properties from objects directly into distinct variables, supporting defaults, renaming, and rest syntax.

### Example

```js
const [first, second = 10] = [1]; // first = 1, second = 10

const { name: userName, role = "guest" } = { name: "Ada" };
// userName = 'Ada', role = 'guest'
```

## 116. Explain the concept of error propagation in JavaScript

**Meta:** JavaScript · Easy

### Answer & Detail

When an error is thrown inside a function and not caught locally with `try...catch`, it **unwinds (bubbles up) the call stack** to the caller function, and continues up until either a matching `catch` block handles it or it hits the top level as an uncaught exception.

In Promise chains, rejections propagate down `.then()` handlers until the next `.catch()` (or `try...catch` with `await`).

## 117. Explain the concept of hoisting with regards to functions

**Meta:** JavaScript · Easy

### Answer & Detail

- **Function Declarations** (`function greet() {}`) are hoisted **entirely** (both name and body), so they can be called before their definition.
- **Function Expressions** (`const greet = function() {}` or arrow functions `const greet = () => {}`) follow variable hoisting rules (`var` → `undefined`, `let`/`const` → TDZ) and **cannot** be called before the assignment line.

## 118. Explain the concept of inheritance in ES2015 classes

**Meta:** JavaScript, OOP · Easy

### Answer & Detail

ES2015 classes use `extends` to inherit properties and methods from a parent class (syntactic sugar over JavaScript's prototype chain). Inside a subclass constructor, you **must call `super()`** before accessing `this`.

### Example

```js
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return `${this.name} makes a sound.`;
  }
}

class Dog extends Animal {
  speak() {
    return `${this.name} barks.`;
  }
}
```

## 119. Explain the concept of input validation and its importance in security

**Meta:** JavaScript, Security · Easy

### Answer & Detail

**Input validation** ensures incoming data matches expected type, format, length, and range before it is processed or stored.

- **Client-side validation:** Improves UX with instant feedback.
- **Server-side validation (mandatory):** Never trust the client; validates against injection attacks (XSS, SQL injection), malformed payloads, and business-logic abuse.

## 120. Explain the concept of lazy loading and how it can improve performance

**Meta:** JavaScript, Performance · Easy

### Answer & Detail

**Lazy loading** defers loading non-critical resources (images below the fold, heavy JS bundles, modals, tabs) **until they are actually needed** (e.g., scrolled into view or navigated to).

This shrinks the initial bundle size, reduces Time to Interactive (TTI), and saves bandwidth.

### Example

```html
<!-- Native image lazy loading -->
<img src="hero-gallery.jpg" loading="lazy" alt="Gallery photo" />
```

```js
// Dynamic JS module import
button.addEventListener("click", async () => {
  const { openChart } = await import("./heavyChart.js");
  openChart();
});
```
