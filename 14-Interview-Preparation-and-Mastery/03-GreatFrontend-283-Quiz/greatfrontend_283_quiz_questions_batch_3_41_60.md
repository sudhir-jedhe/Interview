# GreatFrontEnd 283 Quiz Questions — Batch 3 (Questions 41–60)

This file covers quiz questions **41 to 60** with detailed explanations, comparisons, and code examples.

## 41. What is a closure in JavaScript, and how/why would you use one?

**Meta:** JavaScript, Closure · Medium

### Answer & Detail

A **closure** is the combination of a function bundled together with references to its surrounding **lexical environment**. In other words, an inner function retains access to the outer function's variables _even after the outer function has finished executing_.

**Common use cases:**

- **Data privacy / encapsulation:** Creating private state that can only be modified through returned methods.
- **Function factories / currying:** Generating specialized functions pre-configured with specific parameters.
- **Callbacks & event handlers:** Remembering context inside `setTimeout`, promises, or DOM listeners.
- **Memoization:** Caching results in a private `Map` across invocations.

### Example

```javascript
function makeCounter(initial = 0) {
  let count = initial; // Private via closure
  return {
    increment: () => ++count,
    get: () => count,
  };
}

const counter = makeCounter(10);
counter.increment(); // 11
counter.get(); // 11
```

## 42. What is the `useId` hook in React and when should it be used?

**Meta:** React · Medium

### Answer & Detail

`useId()` is a React Hook for generating **unique, stable IDs** that match between **server-side rendering (SSR) and client-side hydration**, preventing hydration mismatch errors.

**When to use it:** Linking form `<label htmlFor>` with `<input id>`, or accessibility attributes like `aria-describedby` / `aria-labelledby`.

_Important:_ Do **not** use `useId()` to generate `key` props in lists.

### Example

```js
function EmailField() {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>Email</label>
      <input id={id} type="email" />
    </div>
  );
}
```

## 43. What is the definition of a higher-order function in JavaScript?

**Meta:** JavaScript · Medium

### Answer & Detail

A **higher-order function (HOF)** is a function that does at least one of the following:

1. Takes one or more **functions as arguments** (e.g., `Array.prototype.map`, `filter`, `reduce`, `setTimeout`).
2. **Returns a function** as its result (e.g., `debounce`, `memoize`, `curry`).

### Example

```javascript
function withLogging(fn) {
  return function (...args) {
    console.log("Calling with:", args);
    return fn(...args);
  };
}

const add = withLogging((a, b) => a + b);
add(2, 3); // Logs: Calling with: [2, 3] -> returns 5
```

## 44. What does re-rendering mean in React?

**Meta:** React · Hard

### Answer & Detail

Re-rendering is the process where React **calls your component function again** to compute a new Virtual DOM tree when:

- The component's **state** changes (`useState` / `useReducer` setter called with a different value per `Object.is`).
- Its **parent component** re-renders (by default, all children re-render unless wrapped in `React.memo`).
- A consumed **Context** value changes.

**Crucial distinction:** A React _re-render_ does **not** necessarily mean the browser DOM is mutated. React diffs the new Virtual DOM against the previous one (reconciliation) and only commits actual changes to the real DOM.

### Example

```js
function Parent() {
  const [count, setCount] = useState(0);
  // Clicking button re-renders Parent AND Child (even though Child takes no props)
  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>
      <Child />
    </>
  );
}
```

## 45. What are React Fragments used for?

**Meta:** React · Medium

### Answer & Detail

React components must return a single root element. **Fragments** (`<React.Fragment>` or the shorthand `<>...</>`) let you group multiple sibling elements **without adding an extra wrapper `<div>` node** to the DOM.

This keeps the DOM cleaner, avoids breaking CSS layouts (like Flexbox/Grid or `<table><tr><td>`), and slightly reduces memory usage. Use the explicit `<React.Fragment key={id}>` syntax when you need to pass a `key` inside `.map()`.

### Example

```js
function TableCells() {
  return (
    <>
      <td>Name</td>
      <td>Age</td>
    </>
  );
}
```

## 46. What are the differences between JavaScript ES2015 classes and ES5 function constructors?

**Meta:** JavaScript, OOP · Hard

### Answer & Detail

| Feature               | ES2015 `class`                            | ES5 Function Constructor             |
| --------------------- | ----------------------------------------- | ------------------------------------ |
| Hoisting              | **Not hoisted** (TDZ, like `let`/`const`) | Hoisted (if function declaration)    |
| Calling without `new` | Throws `TypeError`                        | Allowed (runs as regular function)   |
| Strict mode           | Body is **always** in strict mode         | Opt-in (`'use strict';`)             |
| Method enumerability  | Prototype methods are **non-enumerable**  | Enumerable by default                |
| Inheritance           | Clean `extends` & `super` syntax          | Manual `Object.create()` + `.call()` |

### Example

```javascript
// ES2015 Class
class Dog extends Animal {
  speak() {
    return `${this.name} barks`;
  }
}
```

## 47. Describe event bubbling in JavaScript and browsers

**Meta:** Web APIs, JavaScript · Medium

### Answer & Detail

When an event fires on a DOM element (e.g., a `<button>` inside a `<div>`), the **bubbling phase** propagates the event **upward** from the target element through each of its ancestors (`button` → `div` → `body` → `html` → `document` → `window`).

Most DOM events bubble by default (exceptions include `focus`, `blur`, `mouseenter`, `mouseleave`). You can stop propagation with `event.stopPropagation()`.

### Example

```javascript
parent.addEventListener("click", () => console.log("Parent clicked"));
child.addEventListener("click", () => console.log("Child clicked"));
// Clicking child logs: "Child clicked", then "Parent clicked"
```

## 48. What is `forwardRef()` in React used for?

**Meta:** React · Medium

### Answer & Detail

`forwardRef` lets a component **expose a DOM node or child ref** to its parent component. _(Note: In React 19+, `ref` can be passed as a regular prop without `forwardRef`, though `forwardRef` remains widely used in React 18 and earlier.)_

### Example

```js
const TextInput = forwardRef(function TextInput(props, ref) {
  return <input ref={ref} {...props} />;
});

function Form() {
  const inputRef = useRef(null);
  return <TextInput ref={inputRef} placeholder="Focus me" />;
}
```

## 49. Describe event capturing in JavaScript and browsers

**Meta:** Web APIs, JavaScript · Medium

### Answer & Detail

Event capturing (also called the _trickling phase_) is the opposite of bubbling: the event travels **downward** from the root (`window` → `document` → `html` → `body` → parent) **to the target element** _before_ the bubbling phase begins.

To listen during the capturing phase, pass `{ capture: true }` (or `true`) as the third argument to `addEventListener`.

### Example

```javascript
parent.addEventListener("click", () => console.log("Parent (capture)"), {
  capture: true,
});
child.addEventListener("click", () => console.log("Child (target)"));
// Clicking child logs: "Parent (capture)", then "Child (target)"
```

## 50. How do you reset a component's state in React?

**Meta:** React · Medium

### Answer & Detail

1. **Change its `key` prop (idiomatic & cleanest):** Passing a new `key` tells React to unmount the old component instance and mount a fresh one with initial state.
2. **Explicit reset handler:** Call each state setter back to its initial value (or dispatch a `{ type: 'RESET' }` action in `useReducer`).

### Example

```js
function ProfilePage({ userId }) {
  // Whenever userId changes, ProfileEditor resets all its internal state
  return <ProfileEditor key={userId} userId={userId} />;
}
```

## 51. What is the difference between `mouseenter` and `mouseover` event in JavaScript and browsers?

**Meta:** Web APIs, HTML, JavaScript · Easy

### Answer & Detail

- **`mouseenter`:** Does **not** bubble. Fires **only** when the pointer enters the element itself—moving over its child elements does _not_ re-fire it.
- **`mouseover`:** **Bubbles**. Fires when the pointer enters the element **or any of its descendants**.

The same distinction applies to `mouseleave` vs `mouseout`.

### Example

```javascript
box.addEventListener("mouseenter", () => console.log("Entered box once"));
box.addEventListener("mouseover", () => console.log("Entered box or a child"));
```

## 52. Why does React recommend against mutating state?

**Meta:** React · Hard

### Answer & Detail

React checks if state changed using a **shallow reference comparison (`Object.is`)**. If you mutate an object or array in place and pass the same reference back to the setter:

- React assumes **nothing changed** and **skips the re-render**.
- Features like `React.memo`, `useEffect` dependencies, and `useMemo` break.
- Time-travel debugging, undo/redo, and React Concurrent Mode become unreliable because previous state snapshots are overwritten.

### Example

```js
// Bad: mutates in place (same array reference -> no re-render)
items.push(newItem);
setItems(items);

// Good: creates a new array reference
setItems((prev) => [...prev, newItem]);
```

## 53. What are error boundaries in React for?

**Meta:** React · Medium

### Answer & Detail

Error boundaries are **React class components** that catch JavaScript errors anywhere in their **child component tree** during rendering, lifecycle methods, and constructors, preventing the entire app from crashing with a blank screen. Instead, they log the error and render a fallback UI.

_They do NOT catch:_ Event handler errors, async code (`setTimeout`/`fetch`), SSR errors, or errors thrown inside the error boundary itself.

### Example

```js
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error(error, info);
  }
  render() {
    return this.state.hasError ? (
      <h2>Something went wrong.</h2>
    ) : (
      this.props.children
    );
  }
}
```

## 54. What is `'use strict';` (strict mode) in JavaScript for?

**Meta:** JavaScript · Hard

### Answer & Detail

Strict mode (`'use strict';`) opts a script or function into a **stricter variant of JavaScript** that catches common silent errors early and prevents unsafe features:

- Prevents accidental global variables (`x = 5;` throws `ReferenceError`).
- Sets `this` to `undefined` in standalone function calls instead of `window`.
- Disallows duplicate parameter names and deleting undeletable properties.
- Makes assigning to read-only properties (`NaN`, non-writable descriptors) throw a `TypeError`.

_Note:_ ES modules and `class` bodies are automatically in strict mode.

### Example

```javascript
"use strict";
undeclaredVar = 10; // ReferenceError: undeclaredVar is not defined
```

## 55. Explain the difference between synchronous and asynchronous functions in JavaScript

**Meta:** Async, JavaScript · Medium

### Answer & Detail

- **Synchronous functions:** Execute sequentially, line by line, **blocking** further execution on the call stack until they finish and return a value.
- **Asynchronous functions:** Start an operation (e.g., network request, timer, file I/O) and **yield control** back to the event loop immediately, allowing other code to run while waiting. The result is delivered later via a callback, `Promise`, or `async`/`await`.

### Example

```javascript
// Sync
const result = 2 + 2;

// Async
async function loadUser() {
  const res = await fetch("/api/user");
  return res.json();
}
```

## 56. How do you test React applications?

**Meta:** React · Medium

### Answer & Detail

A balanced testing strategy follows the Testing Trophy / Pyramid:

1. **Static Analysis:** TypeScript and ESLint catch type and logic errors early.
2. **Unit Tests:** Test pure helpers, reducers, and custom hooks (e.g., Vitest / Jest).
3. **Component / Integration Tests:** Render components and interact with them **the way a user would** using **React Testing Library** (querying by role/label, firing clicks/typing with `userEvent`, asserting visible output rather than internal state).
4. **End-to-End (E2E) Tests:** Test full critical user flows in a real browser using **Playwright** or **Cypress**.

### Example

```js
test("increments counter on click", async () => {
  render(<Counter />);
  await userEvent.click(screen.getByRole("button", { name: /increment/i }));
  expect(screen.getByText("Count: 1")).toBeInTheDocument();
});
```

## 57. What are the pros and cons of using Promises instead of callbacks in JavaScript?

**Meta:** Async, JavaScript · Medium

### Answer & Detail

**Pros:**

- Avoids deeply nested "callback hell" via flat `.then()` chaining or `async`/`await`.
- Centralized error handling with a single `.catch()` or `try`/`catch`.
- Built-in concurrency combinators (`Promise.all`, `allSettled`, `race`, `any`).
- Guarantees a Promise settles **at most once** (prevents accidental double-callback bugs).

**Cons:**

- Slightly more syntax/memory overhead for trivial one-off async calls.
- Not natively cancellable without an external `AbortController`.

## 58. Explain what React hydration is

**Meta:** React · Hard

### Answer & Detail

When using Server-Side Rendering (SSR), the server sends **static HTML** to the browser so users see content immediately (fast FCP). However, that HTML isn't interactive yet.

**Hydration** (`hydrateRoot`) is the process where React runs on the client, **attaches event listeners** and internal state/Fiber nodes to the **existing server-rendered DOM**, and makes the page fully interactive without destroying and recreating the DOM.

### Example

```js
import { hydrateRoot } from "react-dom/client";
hydrateRoot(document.getElementById("root"), <App />);
```

## 59. Explain AJAX in as much detail as possible

**Meta:** JavaScript, Networking · Hard

### Answer & Detail

**AJAX** (_Asynchronous JavaScript and XML_) is the technique of exchanging data with a server asynchronously in the background and updating parts of a web page **without a full page reload**.

Despite the name containing "XML," modern AJAX almost always uses **JSON** and the **`fetch()` API** (replacing the older `XMLHttpRequest`).

**Typical lifecycle:**

1. User event triggers a JS request (`fetch('/api/items')`).
2. Browser sends an HTTP request asynchronously; UI stays responsive.
3. Server responds with JSON.
4. JS parses the response and updates the DOM.

## 60. What are React Portals used for?

**Meta:** React · Hard

### Answer & Detail

`createPortal(children, domNode)` lets you render a component's children into a **different DOM node** outside its parent's DOM hierarchy—while still keeping it inside the same **React component tree** (so React Context and synthetic event bubbling continue to work normally).

**Common use cases:** Modals, dialogs, tooltips, dropdowns, and toast notifications that need to escape a parent's `overflow: hidden` or `z-index` stacking context.

### Example

```js
import { createPortal } from "react-dom";

function Modal({ children }) {
  return createPortal(
    <div className="modal-overlay">{children}</div>,
    document.body,
  );
}
```
