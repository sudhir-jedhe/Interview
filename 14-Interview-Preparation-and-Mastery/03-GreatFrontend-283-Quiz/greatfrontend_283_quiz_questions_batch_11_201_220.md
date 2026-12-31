# GreatFrontEnd 283 Quiz Questions — Batch 11 (Questions 201–220)

This file covers quiz questions **201 to 220** with detailed explanations, comparisons, and code examples.

## 201. What are the benefits of using a module bundler?

**Meta:** JavaScript · Easy

### Answer & Detail

A module bundler (Vite/Rollup, Webpack, esbuild, Parcel) takes your source files and dependencies and packages them into optimized assets for the browser.

**Key Benefits:**

* **Dependency Management:** Resolves imports across local files and `node_modules` automatically.

* **Tree Shaking & Dead Code Elimination:** Removes unused exports to shrink final bundle size.

* **Code Splitting:** Splits code into smaller chunks loaded on demand (faster initial page load).

* **Minification & Compression:** Strips whitespace, shortens identifiers, and optimizes assets.

* **Asset & Transpilation Pipeline:** Integrates TypeScript, JSX, CSS/Sass, and image optimization seamlessly.

## 202. What are the benefits of using currying and partial application?

**Meta:** Closure, JavaScript · Easy

### Answer & Detail

* **Code Reusability:** Create specialized functions from generic ones without repeating arguments.

* **Function Composition:** Single-argument (unary) curried functions chain cleanly in pipelines (`pipe`, `compose`).

* **Readability & Clarity:** Gives descriptive names to pre-configured behavior (e.g., `const logError = log('ERROR')`).

* **Deferred Execution:** Lets you supply configuration arguments early and runtime data later.

### Example

```js
const multiply = (a) => (b) => a * b;
const double = multiply(2);
const triple = multiply(3);

[1, 2, 3].map(double); // [2, 4, 6]
[1, 2, 3].map(triple); // [3, 6, 9]
```

## 203. What are the common pitfalls of using the `this` keyword?

**Meta:** JavaScript, OOP · Easy

### Answer & Detail

1. **Losing `this` when detaching a method:** Passing `obj.method` directly to `setTimeout` or an event listener detaches it from `obj`, turning `this` into `undefined` (strict) or `window` (sloppy).

2. **Using arrow functions as object methods:** Arrow functions inherit `this` from the outer scope, not the object literal.

3. **Nested regular functions inside methods:** An inner regular function resets its own `this` instead of inheriting the outer method's `this`.

4. **Forgetting `new` on constructors:** Causes `this` to point to the global object (or `undefined` in strict mode).

### Example

```js
const user = {
  name: 'Ada',
  greet() { console.log(this?.name); },
};

setTimeout(user.greet, 100);            // undefined (lost `this`)
setTimeout(() => user.greet(), 100);    // 'Ada' (fixed)
setTimeout(user.greet.bind(user), 100); // 'Ada' (fixed)
```

## 204. What are the different methods for iterating over an array?

**Meta:** JavaScript · Easy

### Answer & Detail

* **`for` loop:** Best when you need full index control, reverse iteration, or `break`/`continue`.

* **`for...of` loop:** Clean syntax for iterating values; supports `break`/`continue`.

* **`.forEach()`:** Runs a side effect per item (cannot `break`).

* **`.map()`:** Transforms each element into a new array of the same length.

* **`.filter()`:** Returns a new array containing only matching elements.

* **`.reduce()`:** Accumulates elements into a single value (sum, object, grouped map).

* **`.some()` / `.every()` / `.find()` / `.findIndex()`:** Short-circuiting search and predicate checks.

## 205. What are the different types of errors in JavaScript?

**Meta:** JavaScript · Easy

### Answer & Detail

* **`Error`:** Generic base error class.

* **`SyntaxError`:** Invalid JavaScript syntax (e.g., missing parenthesis, invalid JSON).

* **`ReferenceError`:** Referencing a variable that doesn't exist or is in the TDZ.

* **`TypeError`:** Performing an operation on an incompatible type (e.g., calling `undefined()`).

* **`RangeError`:** Value outside the allowed range (e.g., `new Array(-1)`, stack overflow).

* **`URIError`:** Malformed URI passed to `decodeURI()` / `encodeURI()`.

* **`AggregateError`:** Wraps multiple errors into a single error (used by `Promise.any()`).

## 206. What are the different types of testing in software development?

**Meta:** JavaScript, Testing · Easy

### Answer & Detail

* **Unit Testing:** Tests individual functions or classes in isolation.

* **Integration Testing:** Tests how multiple modules/components work together.

* **End-to-End (E2E) Testing:** Tests complete user workflows in a real browser against a running app.

* **Regression Testing:** Re-runs existing tests to ensure new changes didn't break old behavior.

* **Performance / Load Testing:** Measures speed, memory, and responsiveness under heavy load.

* **Accessibility (a11y) Testing:** Ensures usability with screen readers and keyboards (`axe`, Lighthouse).

* **Security Testing:** Checks for vulnerabilities (XSS, CSRF, dependency CVEs).

## 207. What are the different ways to copy an object or an array?

**Meta:** JavaScript · Easy

### Answer & Detail

**Shallow Copies:**

* Spread syntax: `{ ...obj }`, `[...arr]`

* `Object.assign({}, obj)`

* `arr.slice()` or `Array.from(arr)`

**Deep Copies:**

* `structuredClone(obj)` *(modern built-in standard; handles `Date`, `Map`, `Set`, circular refs)*

* `JSON.parse(JSON.stringify(obj))` *(legacy; loses functions, `undefined`, `Date`, `RegExp`, `Symbol`)*

* Utility libraries like Lodash `_.cloneDeep()`

## 208. What are the different ways to make an API call in JavaScript?

**Meta:** JavaScript, Networking · Easy

### Answer & Detail

1. **`fetch()` API (standard):** Native, Promise-based, works in browsers and modern Node.js.

2. **`XMLHttpRequest` (XHR):** Legacy callback/event-based API (still useful for upload progress).

3. **Third-party HTTP clients:** **Axios**, `ky`, `got` (add interceptors, auto JSON parsing, timeouts).

4. **Real-time APIs:** **WebSockets** (`new WebSocket()`), **Server-Sent Events** (`EventSource`).

5. **Data-fetching hooks/libraries:** **TanStack Query (React Query)**, **SWR**, **Apollo Client** (GraphQL).

## 209. What are the metadata fields of a module?

**Meta:** JavaScript · Easy

### Answer & Detail

In ES Modules, **`import.meta`** is a context-specific metadata object exposed to the module. Common properties include:

* **`import.meta.url`:** The full URL of the current module (available in browsers and Node.js).

* **`import.meta.env`:** Environment variables injected by bundlers like Vite (`import.meta.env.MODE`, `DEV`, `PROD`).

* **`import.meta.hot`:** Hot Module Replacement (HMR) API provided by dev servers.

* **`import.meta.resolve(specifier)`:** Resolves a module specifier to a URL relative to the current module.

## 210. What are the potential issues caused by hoisting?

**Meta:** JavaScript · Easy

### Answer & Detail

* **Unexpected `undefined` values:** Accessing a `var` before its assignment silently returns `undefined` instead of failing loudly.

* **TDZ `ReferenceError`s:** Accessing `let`/`const` before their declaration line throws at runtime.

* **Accidental shadowing/overwriting:** Duplicate `function` declarations or `var` redeclarations in the same scope can silently override earlier definitions.

* **Harder-to-read control flow:** Calling functions before they appear visually can confuse readers if overused.

## 211. What are the potential pitfalls of using closures?

**Meta:** Closure, JavaScript · Easy

### Answer & Detail

1. **Increased memory usage / leaks:** Variables captured by a closure stay in memory as long as the inner function is reachable and cannot be garbage-collected.

2. **Stale closures (very common in React):** A callback or `useEffect` may capture an outdated version of state/props from a previous render if dependencies are missing.

3. **Loop variable bugs with `var`:** Using `var` in a `for` loop with async callbacks shares a single variable binding across all iterations (fix with `let`).

### Example

```js
// Bug with `var`: logs 3, 3, 3
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}

// Fixed with `let`: logs 0, 1, 2
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```

## 212. What are Web Workers and how can they be used to improve performance?

**Meta:** Web APIs, JavaScript, Performance · Easy

### Answer & Detail

**Web Workers** execute JavaScript on a **separate background thread**, keeping the browser's main UI thread free to handle clicks, typing, and 60fps animations.

**Best use cases:** Heavy data processing, parsing large CSV/JSON files, image/video manipulation, syntax highlighting, and cryptography.

*Constraint:* Workers cannot directly access the DOM or `window`; they communicate with the main thread via `postMessage()`.

## 213. What is async/await and how does it simplify asynchronous code?

**Meta:** Async, JavaScript · Easy

### Answer & Detail

`async`/`await` is **syntactic sugar built on top of Promises** that lets you write asynchronous code in a clean, linear, **synchronous-looking** style.

* An `async` function always returns a `Promise`.

* `await` pauses execution inside that `async` function until the Promise settles.

* Standard `try`/`catch`/`finally` handles both synchronous and asynchronous errors uniformly.

### Example

```js
async function getUserPosts(id) {
  try {
    const user = await fetch(`/api/users/${id}`).then((r) => r.json());
    const posts = await fetch(`/api/posts?user=${user.id}`).then((r) => r.json());
    return posts;
  } catch (err) {
    console.error(err);
  }
}
```

## 214. What is Cross-Site Scripting (XSS) and how can you prevent it?

**Meta:** JavaScript, Security · Easy

### Answer & Detail

**XSS** is a vulnerability where an attacker injects **malicious JavaScript** into a trusted website, which then executes in other users' browsers (allowing cookie theft, session hijacking, or UI defacement).

**Prevention:**

1. **Escape/encode untrusted output** (React escapes JSX `{value}` automatically; prefer `textContent` over `innerHTML`).

2. **Sanitize rich HTML** with a trusted library like **DOMPurify** before using `dangerouslySetInnerHTML`.

3. **Set a strict Content Security Policy (CSP)** header.

4. **Use `HttpOnly` cookies** so JS cannot read session tokens.

## 215. What is currying and how does it work?

**Meta:** Closure, JavaScript · Easy

### Answer & Detail

**Currying** transforms a function taking multiple arguments `f(a, b, c)` into a sequence of **single-argument (unary) functions** `f(a)(b)(c)`. Each call returns a new function closing over the arguments collected so far until all required arguments are supplied.

### Example

```js
const add = (a) => (b) => (c) => a + b + c;
add(1)(2)(3); // 6
```

## 216. What is `Object.freeze()` for?

**Meta:** JavaScript · Easy

### Answer & Detail

`Object.freeze(obj)` makes an object **shallowly immutable**:

* Cannot **add** new properties.

* Cannot **delete** existing properties.

* Cannot **modify** existing property values or descriptors.

*(Note: Nested objects inside `obj` remain mutable unless frozen recursively.)*

### Example

```js
const config = Object.freeze({ apiUrl: 'https://api.example.com' });
config.apiUrl = 'other'; // Silently ignored (throws TypeError in strict mode)
```

## 217. What is `Object.preventExtensions()` for?

**Meta:** JavaScript · Easy

### Answer & Detail

`Object.preventExtensions(obj)` prevents **new properties** from being added to an object. Existing properties can **still be modified or deleted**.

### Example

```js
const obj = { a: 1 };
Object.preventExtensions(obj);
obj.a = 2; // Allowed
obj.b = 3; // Ignored (throws TypeError in strict mode)
```

## 218. What is `Object.seal()` for?

**Meta:** JavaScript · Easy

### Answer & Detail

`Object.seal(obj)` prevents **adding or deleting** properties (and marks all existing properties non-configurable). However, existing writable property **values can still be updated**.

| Method | Add Props | Delete Props | Modify Values |
| --- | --- | --- | --- |
| `Object.preventExtensions()` | No | Yes | Yes |
| `Object.seal()` | No | No | Yes |
| `Object.freeze()` | No | No | No |

## 219. What is recursion and how is it used in JavaScript?

**Meta:** JavaScript, Recursion · Easy

### Answer & Detail

**Recursion** is when a function **calls itself** to break a problem down into smaller subproblems of the same shape. Every recursive function requires:

1. **Base case:** Condition that stops recursion.

2. **Recursive case:** Calls itself with a smaller input moving toward the base case.

**Common JS uses:** Flattening nested arrays, deep cloning/equality, traversing DOM trees, JSON serialization, and file-system trees.

### Example

```js
function factorial(n) {
  if (n <= 1) return 1; // Base case
  return n * factorial(n - 1); // Recursive case
}
```

## 220. What is the Command pattern and how is it used?

**Meta:** JavaScript · Easy

### Answer & Detail

The **Command pattern** encapsulates an action/request as a standalone **object** containing both the execution logic (`execute()`) and optionally an `undo()` method.

**Use cases:** Undo/redo stacks in text editors or drawing apps, task queues, macro recording, and decoupled UI buttons/shortcuts.

### Example

```js
function addCommand(value) {
  return {
    execute: (state) => state + value,
    undo: (state) => state - value,
  };
}
```
