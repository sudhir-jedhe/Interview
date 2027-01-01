# GreatFrontEnd 283 Quiz Questions — Batch 5 (Questions 81–100)

This file covers quiz questions **81 to 100** with detailed explanations, comparisons, and code examples.

## 81. Explain static generation of React applications and its benefits

**Meta:** React · Medium

### Answer & Detail

**Static Site Generation (SSG)** renders React pages into **static HTML, CSS, and JS files at build time** rather than on each incoming request. Frameworks like Next.js, Astro, and Gatsby support SSG out of the box.

**Benefits:**

- **Blazing-Fast Performance:** Pre-built HTML can be served directly from a CDN edge node with zero server compute time (lowest TTFB).
- **Excellent SEO:** Search engines receive complete, ready-to-index HTML immediately.
- **High Scalability & Reliability:** No database or Node.js server needed per request, so traffic spikes are handled effortlessly.
- **Lower Hosting Cost:** Static files are cheap or free to host on CDNs.

_Best for:_ Marketing pages, blogs, documentation, and product catalogs that don't change per user request.

## 82. What are iterators and generators in JavaScript and what are they used for?

**Meta:** JavaScript · Hard

### Answer & Detail

- **Iterator:** An object implementing a `.next()` method that returns `{ value, done }`. Any object with a `[Symbol.iterator]()` method returning an iterator is **iterable** (works with `for...of`, spread `...`, destructuring).
- **Generator (`function*`):** A special function that can **pause and resume execution** using `yield`. Calling a generator returns a Generator object (which is both an iterator and an iterable).

**Use cases:** Lazy/infinite sequences, custom data structure traversal, memory-efficient streaming, and managing step-by-step control flow.

### Example

```js
function* idGenerator() {
  let id = 1;
  while (true) {
    yield id++;
  }
}

const gen = idGenerator();
gen.next(); // { value: 1, done: false }
gen.next(); // { value: 2, done: false }
```

## 83. Explain the difference between mutable and immutable objects in JavaScript

**Meta:** JavaScript · Medium

### Answer & Detail

- **Mutable objects:** Their internal state/properties can be modified **in place** after creation. In JavaScript, plain objects, arrays, `Map`, and `Set` are mutable by default.
- **Immutable values/objects:** Cannot be altered after creation; any "change" produces a **new copy**. All JS primitives (`string`, `number`, `boolean`, etc.) are immutable. Objects can be made shallowly immutable with `Object.freeze()`.

**Why immutability matters in React:** Reference checks (`Object.is`) can detect changes in $O(1)$ time, preventing subtle mutation bugs and enabling reliable memoization.

## 84. Explain the presentational vs container component pattern in React

**Meta:** React · Medium

### Answer & Detail

- **Presentational ("dumb") components:** Focus purely on **how things look**. They receive data and callbacks via `props` and rarely hold business logic or data-fetching code.
- **Container ("smart") components:** Focus on **how things work**. They fetch data, manage state/subscriptions, and pass processed props down to presentational components.

_Modern note:_ Custom hooks largely replaced the need for separate container wrapper components, allowing logic and UI to be cleanly separated without extra component nesting.

## 85. What is the difference between a `Map` object and a plain object in JavaScript?

**Meta:** JavaScript · Easy

### Answer & Detail

| Feature                           | `Map`                                         | Plain Object (`{}`)                          |
| --------------------------------- | --------------------------------------------- | -------------------------------------------- |
| Key types                         | **Any type** (objects, functions, primitives) | Strings and Symbols only                     |
| Insertion order                   | Guaranteed                                    | Mostly preserved (integer keys sorted first) |
| Size                              | Built-in `map.size` ($O(1)$)                  | `Object.keys(obj).length` ($O(n)$)           |
| Iteration                         | Directly iterable (`for...of`)                | Requires `Object.keys/entries()`             |
| Prototype collisions              | None (no inherited keys)                      | Inherits from `Object.prototype`             |
| Performance (frequent add/delete) | Optimized                                     | Slower                                       |

## 86. What are some common pitfalls when doing data fetching in React?

**Meta:** React · Medium

### Answer & Detail

1. **Race conditions:** Earlier slow requests resolving _after_ newer fast requests and overwriting fresh state (fix with `AbortController` or an `ignore` boolean flag in `useEffect` cleanup).
2. **Waterfalls:** Sequential `await` / nested component fetches instead of fetching in parallel (`Promise.all`).
3. **Missing error/loading/empty states:** Leaving users with a blank screen or silent failure.
4. **Setting state on unmounted components / double fetches in StrictMode:** Always clean up side effects properly.
5. **No caching or deduplication:** Re-fetching the same data on every mount (use TanStack Query / SWR).

## 87. What are the differences between `Map`/`Set` and `WeakMap`/`WeakSet` in JavaScript?

**Meta:** JavaScript · Medium

### Answer & Detail

| Feature             | `Map` / `Set`                       | `WeakMap` / `WeakSet`                                                        |
| ------------------- | ----------------------------------- | ---------------------------------------------------------------------------- |
| Allowed keys/values | Any value                           | **Objects** (and non-registered symbols) only                                |
| Garbage collection  | Strong references (prevent GC)      | **Weak references** (if no other ref exists, GC collects them automatically) |
| Iterable / `.size`? | Yes                                 | **No** (since keys can disappear anytime)                                    |
| Use case            | General lookups, unique collections | Private metadata tied to DOM nodes/objects without memory leaks              |

## 88. What are render props in React and what are they for?

**Meta:** React · Medium

### Answer & Detail

A **render prop** is a prop whose value is a **function that returns a React Element**. A component calls that function to delegate _what_ to render while keeping control over the _shared logic/state_.

### Example

```js
function MouseTracker({ render }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
      {render(pos)}
    </div>
  );
}

<MouseTracker
  render={({ x, y }) => (
    <p>
      Mouse: {x}, {y}
    </p>
  )}
/>;
```

## 89. Why might you want to create static class members in JavaScript?

**Meta:** JavaScript, OOP · Medium

### Answer & Detail

`static` methods and properties belong to the **class itself**, not to instances created with `new`.

**Common use cases:**

- **Utility/helper methods** related to the class (e.g., `Math.max()`, `Array.isArray()`, `Object.keys()`).
- **Alternative factory constructors** (e.g., `Date.now()`, `User.fromJSON(data)`).
- **Shared constants or counters** across all instances.

### Example

```js
class User {
  static count = 0;
  constructor(name) {
    this.name = name;
    User.count++;
  }
  static fromJSON(json) {
    return new User(JSON.parse(json).name);
  }
}
```

## 90. What are some React anti-patterns?

**Meta:** React · Medium

### Answer & Detail

1. **Using array index as `key`** on dynamic/reorderable lists.
2. **Mutating state directly** (`arr.push(x); setArr(arr)`).
3. **Derived state in `useEffect`:** Storing values in state and syncing them via `useEffect` instead of computing them during render.
4. **Defining components inside other components:** Causes full unmount/remount on every parent render.
5. **Prop drilling excessively** or overusing Context for high-frequency state.
6. **Ignoring `useEffect` dependencies** or omitting cleanup functions.

## 91. What are `Symbol`s used for in JavaScript?

**Meta:** JavaScript · Medium

### Answer & Detail

A `Symbol` is a **unique and immutable primitive** introduced in ES6. Even two symbols with the same description are never equal: `Symbol('id') === Symbol('id')` is `false`.

**Use cases:**

- **Collision-free object property keys** (e.g., attaching metadata to objects without risking name clashes).
- **Well-known symbols** that customize language behavior (`Symbol.iterator`, `Symbol.toPrimitive`, `Symbol.hasInstance`).
- Hidden properties (ignored by `for...in`, `Object.keys()`, and `JSON.stringify()`).

## 92. How do you decide between using React state, context, and external state managers?

**Meta:** React · Medium

### Answer & Detail

1. **Local state (`useState` / `useReducer`):** Default choice for UI state used by one component or a small nearby subtree.
2. **React Context:** Best for **low-frequency global/subtree values** like theme, current user, locale, or router state—avoiding prop drilling.
3. **Server-state libraries (TanStack Query / SWR):** Best for cached API data, background refetching, and pagination.
4. **External client-state managers (Zustand / Redux Toolkit / Jotai):** Best for **complex, high-frequency shared client state** where components need fine-grained selectors to avoid unnecessary re-renders.

## 93. Explain the composition pattern in React

**Meta:** React · Medium

### Answer & Detail

Composition builds complex UIs by **combining smaller, specialized components** (often using the `children` prop or slot props) instead of inheritance or bloated boolean prop flags.

### Example

```js
function Card({ header, children }) {
  return (
    <section className="card">
      <div className="card-header">{header}</div>
      <div className="card-body">{children}</div>
    </section>
  );
}
```

## 94. What are server-sent events?

**Meta:** JavaScript, Networking · Hard

### Answer & Detail

**Server-Sent Events (SSE)** is a web standard (`EventSource` API) that enables a **unidirectional, real-time stream** from the server to the browser over a single persistent HTTP connection (`Content-Type: text/event-stream`).

- **Built-in automatic reconnection** and event IDs.
- **Lightweight** compared to WebSockets when you only need server → client updates (live feeds, notifications, LLM token streaming).

### Example

```js
const source = new EventSource("/api/events");
source.onmessage = (event) => {
  console.log("Update:", JSON.parse(event.data));
};
```

## 95. What are JavaScript object property flags and descriptors?

**Meta:** JavaScript · Medium

### Answer & Detail

Every property on a JS object has hidden **descriptor flags** (configurable via `Object.defineProperty` / inspected via `Object.getOwnPropertyDescriptor`):

- **`value`:** The property's value.
- **`writable`:** If `false`, the value cannot be reassigned.
- **`enumerable`:** If `false`, omitted from `for...in` and `Object.keys()`.
- **`configurable`:** If `false`, the property cannot be deleted or have its flags changed.

_(Accessor properties replace `value`/`writable` with `get`/`set` functions.)_

## 96. What is virtual DOM in React?

**Meta:** React · Hard

### Answer & Detail

The **Virtual DOM (VDOM)** is a lightweight, in-memory **JavaScript object representation** of the real browser DOM tree (composed of React Elements). Updating plain JS objects in memory is much faster than directly querying and mutating the real DOM.

## 97. What are JavaScript object getters and setters for?

**Meta:** JavaScript · Medium

### Answer & Detail

Getters (`get`) and setters (`set`) are **accessor properties** that look like normal properties when read or assigned, but execute functions behind the scenes.

**Use cases:** Computed properties, validation on assignment, logging, or backwards-compatible API changes.

### Example

```js
const user = {
  first: "Ada",
  last: "Lovelace",
  get fullName() {
    return `${this.first} ${this.last}`;
  },
};
console.log(user.fullName); // "Ada Lovelace"
```

## 98. How does virtual DOM in React work? What are its benefits and downsides?

**Meta:** React · Hard

### Answer & Detail

**How it works:**

1. On state/prop change, React builds a **new Virtual DOM tree**.
2. React **diffs** the new tree against the previous tree (reconciliation).
3. React **batches and commits** only the minimal real DOM updates needed.

**Benefits:** Declarative programming model, cross-platform abstraction (React Native), batched updates.
**Downsides:** Extra memory overhead for maintaining VDOM trees and JS CPU time spent diffing on every render (which is why fine-grained reactive frameworks like Solid/Svelte skip VDOM).

## 99. What are proxies in JavaScript used for?

**Meta:** JavaScript · Easy

### Answer & Detail

A `Proxy` wraps an object and **intercepts fundamental operations** (property reads `get`, writes `set`, deletes, `in`, function calls) using **handler traps**.

**Common use cases:** Reactive state engines (Vue 3, MobX), immutable draft states (Immer), validation, logging, and negative array indexing.

### Example

```js
const user = new Proxy(
  {},
  {
    set(target, prop, value) {
      if (prop === "age" && value < 0) throw new RangeError("Age must be >= 0");
      target[prop] = value;
      return true;
    },
  },
);
```

## 100. What is React Fiber and how is it an improvement over the previous approach?

**Meta:** React · Hard

### Answer & Detail

**React Fiber** is React's reimplementation of its core reconciliation algorithm (introduced in React 16).

- **Previous (Stack) reconciler:** Rendered trees **synchronously and recursively**—once started, it could not pause, blocking the main thread and dropping animation frames on large updates.
- **Fiber reconciler:** Represents each unit of work as a linked-list **Fiber node**. This enables:
  - **Interruptible / incremental rendering:** React can pause low-priority work to handle urgent user input (typing, clicks) and resume later.
  - **Priority scheduling** and **Concurrent Features** (`useTransition`, `Suspense`).
