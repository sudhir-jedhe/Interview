# GreatFrontEnd 283 Quiz Questions — Batch 12 (Questions 221–240)

This file covers quiz questions **221 to 240** with detailed explanations, comparisons, and code examples.

## 221. What is the Decorator pattern and how is it used?

**Meta:** JavaScript · Easy

### Answer & Detail

The **Decorator pattern** dynamically attaches **new behavior or responsibilities** to an object or function without modifying its original source code or creating a deep inheritance hierarchy.

In JavaScript, this is commonly implemented using **higher-order functions** (wrapping a function to add logging, memoization, or auth checks) or object composition.

### Example

```js
function withLogging(fn) {
  return function (...args) {
    console.log(`Calling ${fn.name} with`, args);
    const result = fn(...args);
    console.log(`Result:`, result);
    return result;
  };
}

function add(a, b) {
  return a + b;
}

const loggedAdd = withLogging(add);
loggedAdd(2, 3); // Logs call and result -> 5
```

## 222. What is the difference between a parameter and an argument?

**Meta:** JavaScript · Easy

### Answer & Detail

* **Parameter:** The named **variable listed in the function definition** (placeholder).
* **Argument:** The actual **value passed into the function** when it is invoked.

### Example

```js
function greet(name) { // `name` is a parameter
  return `Hello, ${name}!`;
}

greet('Ada'); // `'Ada'` is an argument
```

## 223. What is the difference between `event.preventDefault()` and `event.stopPropagation()`?

**Meta:** Web APIs, HTML, JavaScript · Easy

### Answer & Detail

* **`event.preventDefault()`:** Cancels the browser's **default action** for that event (e.g., preventing a form from submitting/reloading, stopping an `<a>` tag from navigating, or blocking a checkbox from toggling). The event **still bubbles**.
* **`event.stopPropagation()`:** Stops the event from **propagating further** up (bubbling) or down (capturing) the DOM tree to ancestor/descendant listeners. It does **not** cancel the default browser action.

### Example

```js
link.addEventListener('click', (event) => {
  event.preventDefault();  // Doesn't navigate to href
  event.stopPropagation(); // Parent click listeners won't fire
});
```

## 224. What is the difference between `innerHTML` and `textContent`?

**Meta:** Web APIs, HTML, JavaScript · Easy

### Answer & Detail

| Feature | `innerHTML` | `textContent` |
| --- | --- | --- |
| Parses HTML tags? | **Yes** (parses and renders markup) | **No** (treats everything as plain text) |
| XSS Security Risk | **High** if fed untrusted input | **Safe** (never executes scripts/HTML) |
| Performance | Slower (invokes HTML parser) | Faster (direct text node update) |
| Hidden elements | Returns markup as written | Returns text including `<script>`, `<style>`, and `display: none` nodes |

### Example

```js
const el = document.createElement('div');
el.textContent = '<b>Hello</b>'; // Renders literal: <b>Hello</b>
el.innerHTML = '<b>Hello</b>';   // Renders bold: Hello
```

## 225. What is the difference between `setTimeout()`, `setImmediate()`, and `process.nextTick()`?

**Meta:** Web APIs, JavaScript · Easy

### Answer & Detail

These schedule asynchronous callbacks at different priority levels (with `setImmediate` and `process.nextTick` being **Node.js-specific**):

1. **`process.nextTick(cb)` (Node.js only):** Highest priority. Runs **immediately after the current synchronous operation** completes, *before* the event loop proceeds to the next phase (even before Promise microtasks).
2. **`setImmediate(cb)` (Node.js only):** Runs in the **check phase** of the Node.js event loop, right after the I/O poll phase completes.
3. **`setTimeout(cb, delay)` (Browser & Node.js):** Schedules a callback to run in the **timers phase** after *at least* `delay` milliseconds.

### Example

```js
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
process.nextTick(() => console.log('nextTick'));
// nextTick always runs first; timeout vs immediate order depends on I/O context
```

## 226. What is the difference between the Window object and the Document object?

**Meta:** Web APIs, JavaScript · Easy

### Answer & Detail

* **`window`:** The global object representing the **browser tab/window**. It holds global JS variables, `location`, `history`, `localStorage`, `setTimeout`, `fetch`, and viewport dimensions (`innerWidth`, `innerHeight`).
* **`document`:** A property of `window` (`window.document`) representing the **loaded HTML document (DOM tree)**. It provides methods to query, create, and modify page elements (`querySelector`, `createElement`, `body`).

## 227. What is the DOM and how is it structured?

**Meta:** JavaScript, HTML · Easy

### Answer & Detail

The **DOM (Document Object Model)** is a language-neutral programming interface that represents an HTML/XML document as a **hierarchical tree of nodes**:

* **Document Node** (`document`) at the root.
* **Element Nodes** (`<html>`, `<body>`, `<div>`, `<p>`).
* **Text Nodes** (actual text content inside elements).
* **Comment Nodes** (`<!-- comment -->`).

JavaScript interacts with the DOM to dynamically read, add, remove, and restyle elements in real time.

## 228. What is the Factory pattern and how is it used?

**Meta:** JavaScript · Easy

### Answer & Detail

The **Factory pattern** uses a dedicated function to **create and return objects** without requiring the caller to use the `new` keyword or know the exact subclass/constructor being instantiated.

### Example

```js
function createUser(name, role = 'member') {
  return {
    name,
    role,
    greet() {
      return `Hi, I'm ${name} (${role})`;
    },
  };
}

const admin = createUser('Ada', 'admin');
```

## 229. What is the `Intl` namespace object for?

**Meta:** JavaScript, Internationalization · Easy

### Answer & Detail

The built-in **`Intl`** namespace provides native, locale-aware **internationalization APIs** without needing heavy third-party libraries:

* `Intl.DateTimeFormat` — dates and times.
* `Intl.NumberFormat` — numbers, percentages, and currencies.
* `Intl.RelativeTimeFormat` — e.g., `"2 days ago"`.
* `Intl.Collator` — locale-aware string sorting.
* `Intl.PluralRules` — pluralization rules.

### Example

```js
new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(125000);
// "₹1,25,000.00"
```

## 230. What is the Module pattern and how does it help with encapsulation?

**Meta:** JavaScript · Easy

### Answer & Detail

The **Module pattern** uses a closure (historically an IIFE, or today native **ES Modules**) to keep internal variables and helper functions **private**, exposing only a clean **public API** object/exports. This prevents global namespace pollution and enforces encapsulation.

### Example

```js
const CounterModule = (function () {
  let count = 0; // Private
  return {
    increment: () => ++count,
    get: () => count,
  };
})();
```

## 231. What is the prototype chain and how does it work?

**Meta:** JavaScript, OOP · Easy

### Answer & Detail

Every JS object has an internal `[[Prototype]]` reference pointing to another object (or `null`). When you access a property:

1. JS checks the object itself.
2. If missing, it follows `[[Prototype]]` to the parent object.
3. This repeats up to `Object.prototype`, and finally `null` (returning `undefined` if never found).

## 232. What is the purpose of the `break` and `continue` statements?

**Meta:** JavaScript · Easy

### Answer & Detail

* **`break`:** Immediately **exits** the enclosing loop (`for`, `while`, `do...while`) or `switch` statement.
* **`continue`:** **Skips the rest of the current iteration** and jumps directly to the next iteration of the loop.

### Example

```js
for (let i = 0; i < 5; i++) {
  if (i === 2) continue; // Skips 2
  if (i === 4) break;    // Stops loop at 4
  console.log(i);        // Logs: 0, 1, 3
}
```

## 233. What is the purpose of the `finally` block?

**Meta:** JavaScript · Easy

### Answer & Detail

The `finally` block in a `try...catch...finally` statement **always executes** regardless of whether an exception was thrown or caught. It is used for guaranteed cleanup—such as closing file handles, clearing timers, or setting `isLoading = false`.

## 234. What is the purpose of the `new` keyword?

**Meta:** JavaScript, OOP · Easy

### Answer & Detail

Calling a constructor function with `new` performs **four steps**:

1. Creates a brand-new empty object `{}`.
2. Links its internal `[[Prototype]]` to `Constructor.prototype`.
3. Executes the constructor with `this` bound to the new object.
4. Returns the new object automatically (unless the constructor explicitly returns another non-primitive object).

## 235. What is the purpose of the `switch` statement?

**Meta:** JavaScript · Easy

### Answer & Detail

`switch` evaluates an expression once and compares it against multiple `case` clauses using **strict equality (`===`)**. It is a clean alternative to long `if / else if` chains when branching on discrete values. Always include `break` (or `return`) to prevent accidental fall-through.

## 236. What is the spread operator and how is it used?

**Meta:** JavaScript · Easy

### Answer & Detail

The **spread operator (`...`)** expands elements of an iterable (arrays, strings, `Set`s) or enumerable own properties of an object into individual items:

```js
const copy = [...arr];
const merged = { ...objA, ...objB };
Math.max(...[3, 7, 2]); // 7
```

## 237. What is the ternary operator and how is it used?

**Meta:** JavaScript · Easy

### Answer & Detail

The conditional (ternary) operator `condition ? exprIfTrue : exprIfFalse` is a concise, single-expression alternative to `if...else`. It is widely used in JSX for conditional rendering.

### Example

```js
const label = isLoggedIn ? 'Sign out' : 'Sign in';
```

## 238. What is the use of `Promise.all()`

**Meta:** Async, JavaScript · Easy

### Answer & Detail

`Promise.all(iterable)` runs multiple independent promises **in parallel** and returns a single Promise that:

* **Resolves** with an array of results in the **same order** as the input iterable once *all* promises fulfill.
* **Rejects immediately** (fail-fast) as soon as *any* promise rejects.

## 239. What's the difference between an "attribute" and a "property" in the DOM?

**Meta:** Web APIs, JavaScript, HTML · Easy

### Answer & Detail

* **Attribute:** Defined in the **HTML markup** (e.g., `<input type="text" value="hi">`). Always stores a **string** and represents the **initial** value. Accessed via `el.getAttribute('value')` / `el.setAttribute()`.
* **Property:** Lives on the **JavaScript DOM object** in memory. Can hold any JS type (boolean, object, string) and reflects the **current live state** (e.g., `input.value` updates as the user types).

### Example

```js
// User types "hello" into <input value="hi">
input.getAttribute('value'); // "hi" (initial HTML attribute)
input.value;                 // "hello" (live DOM property)
```

## 240. Why is it generally a good idea to position CSS `<link>`s between `<head></head>` and JS `<script>`s just before `</body>`?

**Meta:** HTML, Performance · Medium

### Answer & Detail

* **CSS `<link>` in `<head>`:** Allows the browser to build the CSSOM early and render the page progressively with styles applied from the start—preventing **FOUC** (*Flash of Unstyled Content*) and jarring layout shifts.
* **JS `<script>` before `</body>`:** Traditional `<script>` tags **block HTML parsing** while downloading and executing. Placing them at the end lets the browser parse and paint visible HTML first, and ensures DOM elements exist when the script runs. *(Modern best practice: put `<script defer>` or `<script type="module">` in `<head>` so downloads start in parallel without blocking parsing.)*
