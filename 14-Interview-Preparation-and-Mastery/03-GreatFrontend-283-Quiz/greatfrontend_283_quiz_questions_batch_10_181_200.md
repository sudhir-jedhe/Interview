# GreatFrontEnd 283 Quiz Questions — Batch 10 (Questions 181–200)

This file covers quiz questions **181 to 200** with detailed explanations, comparisons, and code examples.

## 181. What are default parameters and how are they used?

**Meta:** JavaScript · Easy

### Answer & Detail

**Default parameters** allow function parameters to be initialized with default values if no argument or `undefined` is passed. (Passing `null` does **not** trigger the default.)

### Example

```javascript
function greet(name = 'Guest', punctuation = '!') {
  return `Hello, ${name}${punctuation}`;
}

greet();              // "Hello, Guest!"
greet(undefined, '?'); // "Hello, Guest?"
greet(null);          // "Hello, null!"
```

## 182. What are design patterns and why are they useful?

**Meta:** JavaScript · Easy

### Answer & Detail

**Design patterns** are proven, reusable solutions to recurring software architecture problems. They provide:

* **Shared vocabulary** across engineering teams (e.g., saying "Singleton" or "Observer" conveys intent instantly).
* **Maintainability & scalability** by encouraging loose coupling and separation of concerns.
* **Fewer bugs** by relying on battle-tested structures rather than ad-hoc logic.

## 183. What are event listeners and how are they used?

**Meta:** Web APIs, JavaScript · Easy

### Answer & Detail

**Event listeners** are callback functions registered on a DOM node (or `window`/`document`) via `addEventListener(type, listener, options)` that execute whenever a specific event (click, keydown, scroll, submit) fires.

Unlike `onclick = ...`, `addEventListener` lets you attach **multiple handlers** to the same event and remove them with `removeEventListener`.

### Example

```javascript
const btn = document.querySelector('#save');
const onClick = () => console.log('Saved!');

btn.addEventListener('click', onClick);
// Later, clean up:
btn.removeEventListener('click', onClick);
```

## 184. What are mocks and stubs and how are they used in testing?

**Meta:** JavaScript, Testing · Easy

### Answer & Detail

Both are **test doubles** used to replace real dependencies (APIs, databases, timers) during unit tests:

* **Stub:** Provides **canned/hardcoded return values** to control the test scenario without running real logic (e.g., stubbing `fetch` to return a fake user object).
* **Mock:** A stub that **also records and verifies interactions**—asserting *whether*, *how many times*, and *with what arguments* a function was called (e.g., `expect(sendEmail).toHaveBeenCalledWith('ada@example.com')`).

## 185. What are modules and why are they useful?

**Meta:** JavaScript · Easy

### Answer & Detail

**Modules** are self-contained JavaScript files with their own scope that explicitly `export` public values and `import` dependencies.

**Benefits:** Prevents global scope pollution, improves maintainability, enables code reuse, and allows bundlers to perform **tree shaking** and **lazy loading**.

## 186. What are Progressive Web Applications (PWAs)?

**Meta:** Browser, JavaScript · Easy

### Answer & Detail

**PWAs** are web applications enhanced with modern browser APIs to deliver an **app-like experience**:

* **Installable** on mobile/desktop home screens (via `manifest.json`).
* **Offline-capable** and fast (via **Service Workers** and the Cache API).
* Supports **push notifications** and background sync.
* Served securely over **HTTPS**.

## 187. What are Promises and how do they work?

**Meta:** JavaScript · Easy

### Answer & Detail

A **Promise** is an object representing the eventual completion (or failure) of an asynchronous operation. It starts as **pending**, and settles once as either **fulfilled** (with a value) or **rejected** (with an error). Results are consumed via `.then()`, `.catch()`, `.finally()`, or `async`/`await`.

### Example

```javascript
const p = new Promise((resolve, reject) => {
  setTimeout(() => resolve('Done!'), 500);
});

p.then((msg) => console.log(msg)).catch(console.error);
```

## 188. What are rest parameters and how are they used?

**Meta:** JavaScript · Easy

### Answer & Detail

**Rest parameters (`...args`)** collect an indefinite number of remaining arguments into a **real JavaScript Array**. A function can have only **one** rest parameter, and it must be the **last** parameter.

### Example

```javascript
function sum(multiplier, ...numbers) {
  return numbers.reduce((total, n) => total + n, 0) * multiplier;
}

sum(2, 1, 2, 3); // 12
```

## 189. What are `Set`s and `Map`s and how are they used?

**Meta:** JavaScript · Easy

### Answer & Detail

* **`Set`:** A collection of **unique values** (great for deduplication and $O(1)$ `.has()` lookups).
* **`Map`:** A collection of **key-value pairs** where keys can be **any data type** (objects, functions, primitives) and insertion order is preserved.

### Example

```javascript
const unique = [...new Set([1, 2, 2, 3])]; // [1, 2, 3]

const scores = new Map();
scores.set({ name: 'Ada' }, 100);
```

## 190. What are some best practices for handling sensitive data in JavaScript?

**Meta:** JavaScript, Security · Easy

### Answer & Detail

1. **Never expose secrets/API keys** in client-side bundles or Git repositories.
2. **Use `HttpOnly`, `Secure`, `SameSite` cookies** instead of `localStorage` for auth tokens.
3. **Always transmit over HTTPS** and avoid passing sensitive data in URL query strings (which get logged).
4. **Sanitize/escape outputs** to prevent XSS and **mask sensitive fields** in logs/UI.

## 191. What are some best practices for writing maintainable and effective tests in JavaScript?

**Meta:** JavaScript, Testing · Easy

### Answer & Detail

* Test **behavior and user outcomes**, not internal implementation details.
* Keep tests **isolated, independent, and deterministic** (no shared mutable state or flaky real timers).
* Use clear, descriptive test names following **Arrange → Act → Assert**.
* Focus on edge cases and critical user paths rather than chasing 100% coverage blindly.

## 192. What are some common performance bottlenecks in JavaScript applications?

**Meta:** JavaScript, Performance · Easy

### Answer & Detail

* **Large JavaScript bundles** slowing initial download, parse, and compile time.
* **Long synchronous tasks** blocking the main thread and causing janky interactions.
* **Excessive DOM manipulations / layout thrashing** triggering frequent reflows and repaints.
* **Unnecessary re-renders** in UI frameworks like React.
* **Memory leaks** from unremoved listeners, intervals, or detached DOM nodes.

## 193. What are some common security headers and their purpose?

**Meta:** JavaScript, Security · Easy

### Answer & Detail

* **`Content-Security-Policy (CSP)`:** Restricts trusted sources for scripts, styles, images, and frames (mitigates XSS).
* **`Strict-Transport-Security (HSTS)`:** Forces browsers to use HTTPS exclusively.
* **`X-Content-Type-Options: nosniff`:** Prevents MIME-type sniffing attacks.
* **`X-Frame-Options: DENY` / `CSP frame-ancestors`:** Prevents clickjacking.
* **`Referrer-Policy`:** Controls how much referrer URL info is sent on navigation.

## 194. What are some popular JavaScript testing frameworks?

**Meta:** JavaScript, Testing · Easy

### Answer & Detail

* **Unit / Integration:** **Vitest**, **Jest**, **Mocha** (often paired with Chai).
* **Component Testing:** **React Testing Library**, **Vue Test Utils**.
* **End-to-End (E2E):** **Playwright**, **Cypress**.

## 195. What are some techniques for reducing reflows and repaints?

**Meta:** Browser, JavaScript, Performance · Easy

### Answer & Detail

* Animate GPU-composited properties (**`transform`**, **`opacity`**) instead of `top`, `left`, `width`, or `height`.
* Batch DOM changes using `DocumentFragment` or toggle a single CSS class.
* Avoid interleaving DOM style reads and writes (layout thrashing).
* Use `will-change` sparingly on complex animated layers.

## 196. What are some tools and techniques for identifying security vulnerabilities in JavaScript code?

**Meta:** JavaScript, Security · Easy

### Answer & Detail

* **Dependency auditing:** `npm audit`, **Snyk**, **Dependabot**.
* **Static analysis (SAST):** ESLint security plugins (`eslint-plugin-security`), **CodeQL**, **SonarQube**.
* **Secret scanning:** GitHub Secret Scanning, `gitleaks`.
* **Dynamic testing (DAST):** OWASP ZAP, manual penetration testing.

## 197. What are some tools that can be used for JavaScript testing?

**Meta:** JavaScript, Testing · Easy

### Answer & Detail

* **Test Runners:** Vitest, Jest, Node.js built-in test runner (`node:test`).
* **DOM / UI Testing:** Testing Library (`@testing-library/react`), jsdom, happy-dom.
* **API Mocking:** MSW (Mock Service Worker).
* **E2E / Browser Automation:** Playwright, Cypress.
* **Visual Regression:** Storybook, Chromatic.

## 198. What are some tools that can be used to measure and analyze JavaScript performance?

**Meta:** JavaScript, Performance · Easy

### Answer & Detail

* **Chrome DevTools:** Performance tab (flamegraphs, Core Web Vitals), Memory tab (heap snapshots), Coverage tab.
* **Lighthouse / PageSpeed Insights:** Automated audits for LCP, INP, CLS, and bundle size.
* **Web Vitals library (`web-vitals`):** Real-user monitoring (RUM) in production.
* **Bundle Analyzers:** `webpack-bundle-analyzer`, `rollup-plugin-visualizer`.

## 199. What are template literals and how are they used?

**Meta:** JavaScript · Easy

### Answer & Detail

**Template literals** are string literals enclosed in backticks (`` ` ``) that support:

* **String interpolation** with `${expression}`.
* **Multi-line strings** without `\n` escapes.
* **Tagged templates** for custom parsing.

### Example

```javascript
const user = 'Ada';
const msg = `Hello, ${user}!
2 + 2 = ${2 + 2}`;
```

## 200. What are the advantages of using the spread operator with arrays and objects?

**Meta:** JavaScript · Easy

### Answer & Detail

* **Concise, readable syntax** compared to `concat()` or `Object.assign()`.
* **Immutability:** Easily creates shallow copies for React state updates without mutating originals.
* **Flexible composition:** Combines arrays, merges objects, and inserts elements anywhere cleanly.

### Example

```javascript
const merged = { ...defaults, ...userSettings };
const appended = [...items, newItem];
```
