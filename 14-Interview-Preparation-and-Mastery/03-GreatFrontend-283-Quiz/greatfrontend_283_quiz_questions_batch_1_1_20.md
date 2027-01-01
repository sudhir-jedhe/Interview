# GreatFrontEnd 283 Quiz Questions — Batch 1 (Questions 1–20)

This file covers quiz questions **1 to 20** with detailed explanations, comparisons, and code examples.

---

## 1. Explain your understanding of the box model and how you would tell the browser in CSS to render your layout in different box models.

**Meta:** CSS · Medium

### Answer & Detail

The CSS box model describes the rectangular boxes generated for elements in the document tree. Every box consists of four concentric areas:

1. **Content:** The actual text, image, or media.
2. **Padding:** Transparent space between the content and the border.
3. **Border:** A line wrapping the padding and content.
4. **Margin:** Transparent outer space separating the element from neighboring elements.

You control which box model the browser uses with the `box-sizing` property:

- `content-box` (default): `width` and `height` apply **only to the content**. Padding and border are added _outside_ that size.
- `border-box`: `width` and `height` include **content, padding, and border** (margin is still outside).

### Example

```css
/* Default: total rendered width = 200 + 20*2 + 5*2 = 250px */
.content-box {
  box-sizing: content-box;
  width: 200px;
  padding: 20px;
  border: 5px solid black;
}

/* Border-box: total rendered width = 200px (content shrinks to 150px) */
.border-box {
  box-sizing: border-box;
  width: 200px;
  padding: 20px;
  border: 5px solid black;
}
```

---

## 2. What does `* { box-sizing: border-box; }` do?

**Meta:** CSS · Medium

### Answer & Detail

It applies `box-sizing: border-box` to **every element** in the document, ensuring that an element's declared `width` and `height` include its `padding` and `border`.

**Why developers use it:**

- Makes layouts much more predictable (e.g., two `width: 50%` columns with `padding: 16px` will still fit side-by-side instead of wrapping).
- Simplifies responsive math.

_Best practice note:_ It's often paired with pseudo-elements (`*, *::before, *::after { box-sizing: border-box; }`), or inherited via `html { box-sizing: border-box; } *, *::before, *::after { box-sizing: inherit; }` so third-party widgets can opt out cleanly.

### Example

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}

.column {
  width: 50%;
  padding: 16px;
  border: 2px solid #ccc;
  /* Still occupies exactly 50% of the parent! */
}
```

---

## 3. What is the CSS `display` property and can you give a few examples of its use?

**Meta:** CSS · Medium

### Answer & Detail

The `display` property sets whether an element is treated as a **block** or **inline** box (outer display type) and controls the **layout algorithm** used for its children (inner display type).

### Common Values & Examples

- `block`: Starts on a new line and stretches to fill available width (`<div>`, `<p>`, `<section>`).
- `inline`: Flows within text; ignores `width`/`height` and vertical margins (`<span>`, `<a>`, `<strong>`).
- `inline-block`: Flows inline like text, but respects `width`, `height`, and vertical `margin`/`padding`.
- `flex`: Turns the element into a 1D flex container for aligning children along a row or column.
- `grid`: Turns the element into a 2D grid container for rows and columns.
- `none`: Removes the element from the layout and accessibility tree entirely.

```css
.nav {
  display: flex;
  gap: 1rem;
}
.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}
.hidden {
  display: none;
}
```

---

## 4. What is CSS selector specificity and how does it work?

**Meta:** CSS · Hard

### Answer & Detail

Specificity is the algorithm browsers use to decide **which CSS rule wins** when multiple rules target the same element. It is commonly represented as a 3-column tuple `(ID, Class, Type)`:

1. **Inline styles** (`style="..."`): Highest priority over stylesheet selectors (conceptually `1,0,0,0`).
2. **ID selectors** (`#header`): `(1, 0, 0)`
3. **Class, attribute, and pseudo-class selectors** (`.btn`, `[type="text"]`, `:hover`): `(0, 1, 0)`
4. **Type (element) and pseudo-element selectors** (`div`, `h1`, `::before`): `(0, 0, 1)`
5. **Universal selector** (`*`), combinators (`>`, `+`, `~`), and `:where()`: `(0, 0, 0)`

`!important` overrides normal specificity rules and should be used sparingly. If specificity ties, the **last rule declared** in source order wins.

### Example

```css
div#main p.text {
  color: blue;
} /* (1, 1, 2) -> WINS */
#main .text {
  color: green;
} /* (1, 1, 0) */
.a.b.c.d.e.f {
  color: red;
} /* (0, 6, 0) -> loses to a single ID */
```

---

## 5. What's the difference between `block`, `inline`, and `inline-block`?

**Meta:** CSS · Easy

### Answer & Detail

| Feature                                 | `block`              | `inline`                                                                | `inline-block`   |
| --------------------------------------- | -------------------- | ----------------------------------------------------------------------- | ---------------- |
| Starts on a new line?                   | Yes                  | No                                                                      | No               |
| Respects `width` / `height`?            | Yes                  | No                                                                      | Yes              |
| Respects vertical `margin` / `padding`? | Yes                  | Padding visually shows, but doesn't push lines; vertical margin ignored | Yes              |
| Default width                           | Full width of parent | Width of content                                                        | Width of content |

### Example

```css
.badge {
  display: inline-block;
  padding: 4px 8px;
  height: 24px;
  margin-top: 4px;
}
```

---

## 6. What's the difference between a `relative`, `fixed`, `absolute`, `sticky` and `static`-ally positioned element?

**Meta:** CSS · Medium

### Answer & Detail

- **`static`** (default): Follows normal document flow. `top`, `right`, `bottom`, `left`, and `z-index` have no effect.
- **`relative`**: Stays in normal flow (reserves its original space), but is offset relative to its normal position using `top`/`left`/etc. Also creates a containing block for `absolute` children.
- **`absolute`**: Removed from normal flow. Positioned relative to the **nearest positioned ancestor** (any ancestor whose `position` is not `static`), or the initial containing block if none exists.
- **`fixed`**: Removed from normal flow. Positioned relative to the **viewport** and stays in place when scrolling (unless an ancestor has `transform`, `perspective`, or `filter` set).
- **`sticky`**: Hybrid of `relative` and `fixed`. Acts `relative` until a scroll threshold (`top`, `left`, etc.) is crossed, then sticks inside its scrolling container.

### Example

```css
.parent {
  position: relative;
}
.badge {
  position: absolute;
  top: 0;
  right: 0;
}
.navbar {
  position: sticky;
  top: 0;
}
.chat-widget {
  position: fixed;
  bottom: 20px;
  right: 20px;
}
```

---

## 7. What is React? Describe the benefits of React

**Meta:** React · Medium

### Answer & Detail

React is a declarative, component-based JavaScript library for building user interfaces (created by Meta).

**Key Benefits:**

- **Declarative UI:** You describe _what_ the UI should look like for a given state; React handles _how_ to update the DOM.
- **Component-Based Architecture:** Reusable, self-contained UI building blocks make large apps maintainable and testable.
- **Virtual DOM & Reconciliation:** Efficiently diffs UI trees and batches minimal DOM mutations.
- **One-Way Data Flow:** Predictable state updates make debugging easier.
- **Rich Ecosystem:** React Native, Next.js, Server Components, dev tools, and massive community support.

### Example

```js
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}
```

---

## 8. Explain the concept of "hoisting" in JavaScript

**Meta:** JavaScript · Hard

### Answer & Detail

Hoisting is JavaScript's compile-phase behavior of registering variable and function declarations in their containing scope **before code execution begins**.

- **`var` declarations:** Hoisted and initialized to `undefined`. Accessing before assignment yields `undefined`.
- **`function` declarations:** Hoisted _with their body_, so they can be called before they appear in code.
- **`let` and `const` declarations:** Hoisted into the scope, **but uninitialized** until their declaration line is reached. The region before declaration is the **Temporal Dead Zone (TDZ)**, throwing a `ReferenceError` if accessed.

### Example

```js
console.log(a); // undefined (hoisted & initialized)
var a = 1;

sayHi(); // "Hi!" (hoisted with body)
function sayHi() {
  console.log("Hi!");
}

console.log(b); // ReferenceError: Cannot access 'b' before initialization (TDZ)
let b = 2;
```

---

## 9. What are the differences between JavaScript variables created using `let`, `var` or `const`?

**Meta:** JavaScript · Medium

### Answer & Detail

| Feature                           | `var`                      | `let`         | `const`       |
| --------------------------------- | -------------------------- | ------------- | ------------- |
| Scope                             | Function / Global          | Block (`{}`)  | Block (`{}`)  |
| Hoisting                          | Initialized as `undefined` | Hoisted (TDZ) | Hoisted (TDZ) |
| Redeclaration in same scope       | Allowed                    | Not allowed   | Not allowed   |
| Reassignment                      | Allowed                    | Allowed       | Not allowed   |
| Global object property (`window`) | Yes (if top-level)         | No            | No            |

_Note:_ `const` prevents _reassignment_ of the variable binding, not mutation of an object/array's contents.

### Example

```js
const user = { name: "Ada" };
user.name = "Grace"; // Allowed!
// user = {};        // TypeError: Assignment to constant variable.
```

---

## 10. What is the difference between React Node, React Element, and a React Component?

**Meta:** React · Medium

### Answer & Detail

- **React Element:** A plain immutable JS object describing what should be rendered on screen (created by JSX or `React.createElement`). Has `type`, `props`, and `key`.
- **React Component:** A function (or class) that accepts `props` and returns a React Node.
- **React Node:** The broadest TypeScript/React type representing **anything React can render**: a React Element, string, number, boolean, `null`, `undefined`, Fragment, or an array of React Nodes.

### Example

```js
// Component
function Button({ label }) {
  // Returns a React Element
  return <button>{label}</button>;
}

const el = <Button label="Save" />; // React Element
const node = ["Hi", 42, el, null]; // React Node
```

---

## 11. What is the difference between `==` and `===` in JavaScript?

**Meta:** JavaScript · Easy

### Answer & Detail

- **`==` (Abstract / Loose Equality):** Compares values **after performing type coercion** if their types differ.
- **`===` (Strict Equality):** Compares both **value and type** with no coercion.

### Example

```js
5 == "5"; // true (string coerced to number)
5 === "5"; // false (number !== string)
null == undefined; // true
null === undefined; // false
0 == false; // true
0 === false; // false
```

---

## 12. What is JSX and how does it work?

**Meta:** React · Medium

### Answer & Detail

JSX (JavaScript XML) is a syntax extension for JavaScript that lets you write HTML-like markup inside JS files. Browsers cannot execute JSX directly; build tools (Babel, SWC, TypeScript) transpile it into JavaScript function calls (`jsx()` from `react/jsx-runtime` in modern React, or `React.createElement()` in older versions), which return **React Element** objects.

### Example

```js
// JSX
const el = <h1 className="title">Hello</h1>;

// Compiled output (modern automatic runtime)
import { jsx as _jsx } from "react/jsx-runtime";
const el = _jsx("h1", { className: "title", children: "Hello" });
```

---

## 13. What is the difference between state and props in React?

**Meta:** React · Easy

### Answer & Detail

- **Props (properties):** Inputs passed _from a parent component to a child_. They are **read-only (immutable)** inside the receiving component and let you configure/customize components.
- **State:** Internal data **owned and managed by a component itself** (via `useState`/`useReducer`). When state changes via its setter, React schedules a re-render.

### Example

```js
function Counter({ step = 1 }) {
  // `step` is a prop
  const [count, setCount] = useState(0); // `count` is state
  return <button onClick={() => setCount((c) => c + step)}>{count}</button>;
}
```

---

## 14. What is the event loop in JavaScript runtimes?

**Meta:** JavaScript · Hard

### Answer & Detail

JavaScript is single-threaded with one **Call Stack**. The event loop coordinates asynchronous execution by checking when the call stack is empty and moving queued callbacks onto it:

1. Execute synchronous code on the **Call Stack**.
2. When the stack is empty, drain the **entire Microtask Queue** (`Promise.then/catch/finally`, `queueMicrotask`, `MutationObserver`). Microtasks queued by microtasks also run before moving on.
3. (Browser) Run rendering steps if needed (`requestAnimationFrame`, layout, paint).
4. Pick **one** task from the **Macrotask (Task) Queue** (`setTimeout`, `setInterval`, DOM events, I/O) and execute it.
5. Repeat.

### Example

```js
console.log("1: sync");
setTimeout(() => console.log("4: macrotask"), 0);
Promise.resolve().then(() => console.log("3: microtask"));
console.log("2: sync");
// Output order: 1, 2, 3, 4
```

---

## 15. Explain event delegation in JavaScript

**Meta:** Web APIs, JavaScript · Medium

### Answer & Detail

Event delegation takes advantage of **event bubbling**. Instead of attaching individual event listeners to every child element, you attach **one listener to a common ancestor** and inspect `event.target` (often using `.closest()`).

**Benefits:**

- Lower memory footprint and fewer listeners.
- Automatically handles dynamically added or removed child elements.

### Example

```js
document.querySelector("ul").addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (!item) return;
  console.log("Clicked item:", item.textContent);
});
```

---

## 16. What is the purpose of the `key` prop in React?

**Meta:** React · Medium

### Answer & Detail

The `key` prop gives each element in a list a **stable, unique identity** across renders. During reconciliation, React uses keys to match old and new children so it knows which items were added, removed, updated, or reordered—preserving DOM nodes and component state accurately.

### Example

```js
<ul>
  {users.map((user) => (
    <li key={user.id}>{user.name}</li>
  ))}
</ul>
```

---

## 17. What is the consequence of using array indices as the value for `key`s in React?

**Meta:** React · Medium

### Answer & Detail

If the list is **reordered, filtered, or has items inserted/deleted** at the start or middle, array indices shift. React matches components by index instead of actual item identity, leading to:

- **Corrupted component state** (e.g., an input value or checkbox staying attached to the wrong row).
- **Unnecessary re-renders** and lost CSS transitions/focus.

_Exception:_ Using index as a key is safe only if the list is static, has no unique IDs, and is never reordered or filtered.

### Example

```js
// Bad if items can be prepended or deleted:
items.map((item, index) => <TodoItem key={index} item={item} />);

// Good:
items.map((item) => <TodoItem key={item.id} item={item} />);
```

---

## 18. Explain how `this` works in JavaScript

**Meta:** JavaScript, OOP · Hard

### Answer & Detail

For regular functions, `this` is determined **at call time** based on how the function is invoked (priority order, highest to lowest):

1. **`new` binding:** Inside `new Foo()`, `this` is the newly created object.
2. **Explicit binding:** `.call(obj)`, `.apply(obj)`, or `.bind(obj)` sets `this` to `obj`.
3. **Implicit (method) binding:** `obj.foo()` sets `this` to `obj`.
4. **Default binding:** Standalone call `foo()` sets `this` to `undefined` in strict mode, or the global object (`window`/`globalThis`) in sloppy mode.

**Arrow functions** have _no own `this`_; they lexically inherit `this` from the enclosing scope where they were defined.

### Example

```js
const obj = {
  value: 42,
  regular() {
    return this.value;
  },
  arrow: () => this?.value,
};
obj.regular(); // 42
obj.arrow(); // undefined (inherits outer scope's `this`)
```

---

## 19. Describe the difference between a cookie, `sessionStorage` and `localStorage` in browsers

**Meta:** Web APIs, JavaScript · Medium

### Answer & Detail

| Feature                  | Cookie                                 | `localStorage`              | `sessionStorage`               |
| ------------------------ | -------------------------------------- | --------------------------- | ------------------------------ |
| Capacity                 | ~4 KB                                  | ~5–10 MB                    | ~5–10 MB                       |
| Lifespan                 | Until expiry date / session            | Persists until cleared      | Cleared when tab/window closes |
| Sent with HTTP requests? | Yes (automatically)                    | No                          | No                             |
| Scope                    | Origin + path/domain                   | Origin (shared across tabs) | Origin + specific tab          |
| Access                   | Client JS (unless `HttpOnly`) & Server | Client JS only              | Client JS only                 |

### Example

```js
localStorage.setItem("theme", "dark");
sessionStorage.setItem("draft", "Hello...");
document.cookie = "session=abc; SameSite=Lax; Secure";
```

---

## 20. What is the difference between controlled and uncontrolled React components?

**Meta:** React · Medium

### Answer & Detail

- **Controlled component:** Form input value is driven by **React state**. Changes flow through `onChange`, making React the single source of truth. Great for live validation, formatting, or conditional disabling.
- **Uncontrolled component:** Form data is managed by the **DOM itself**. You read the value when needed (e.g., on submit) using a `useRef` or `FormData`.

### Example

```js
// Controlled
function ControlledInput() {
  const [text, setText] = useState("");
  return <input value={text} onChange={(e) => setText(e.target.value)} />;
}

// Uncontrolled
function UncontrolledInput() {
  const ref = useRef(null);
  return <input ref={ref} defaultValue="initial" />;
}
```
