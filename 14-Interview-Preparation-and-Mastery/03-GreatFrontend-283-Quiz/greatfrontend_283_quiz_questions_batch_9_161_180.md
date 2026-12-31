# GreatFrontEnd 283 Quiz Questions — Batch 9 (Questions 161–180)

This file covers quiz questions **161 to 180** with detailed explanations, comparisons, and code examples.

## 161. How do you convert a `Set` to an array in JavaScript?

**Meta:** JavaScript · Easy

### Answer & Detail

There are two common, concise ways to convert a `Set` into an array:

1. **Spread syntax (`[...set]`):** Clean and widely preferred.
2. **`Array.from(set)`:** Explicitly converts any iterable to an array (and accepts an optional mapping callback).

### Example

```js
const set = new Set([1, 2, 3]);

const arr1 = [...set];        // [1, 2, 3]
const arr2 = Array.from(set); // [1, 2, 3]
```

## 162. How do you convert a string to a number in JavaScript?

**Meta:** JavaScript · Easy

### Answer & Detail

| Method | Behavior | Example |
| :--- | :--- | :--- |
| `Number(str)` | Strict conversion; returns `NaN` if any non-numeric characters exist | `Number('42.5')` → `42.5`, `Number('42px')` → `NaN` |
| `parseInt(str, 10)` | Parses leading integer, ignoring trailing text | `parseInt('42px', 10)` → `42` |
| `parseFloat(str)` | Parses leading floating-point number | `parseFloat('3.14em')` → `3.14` |
| Unary `+str` | Shorthand equivalent to `Number(str)` | `+'42'` → `42` |

### Example

```js
Number('123');        // 123
parseInt('123px', 10);// 123
parseFloat('3.14');   // 3.14
+'99';                // 99
```

## 163. How do you create a constructor function?

**Meta:** JavaScript, OOP · Easy

### Answer & Detail

Define a regular function (by convention named in **PascalCase**) that assigns properties to `this`, and invoke it with the `new` keyword. Shared methods should be attached to `Constructor.prototype` so all instances share a single function reference.

### Example

```js
function Person(name, age) {
  this.name = name;
  this.age = age;
}

Person.prototype.greet = function () {
  return `Hi, I'm ${this.name}`;
};

const ada = new Person('Ada', 36);
ada.greet(); // "Hi, I'm Ada"
```

## 164. How do you detect if JavaScript is disabled on a page?

**Meta:** Browser, JavaScript · Easy

### Answer & Detail

Use the HTML **`<noscript>`** tag. Its contents are rendered **only** if JavaScript is disabled or unsupported in the browser.

### Example

```html
<noscript>
  <p>Please enable JavaScript to use this application.</p>
</noscript>
```

## 165. How do you get the query string values of the current page in JavaScript?

**Meta:** Web APIs, JavaScript · Easy

### Answer & Detail

Use the built-in **`URLSearchParams`** API with `window.location.search`. It automatically handles URL decoding and multiple values for the same key.

### Example

```js
// URL: https://example.com/?page=2&tag=js&tag=react
const params = new URLSearchParams(window.location.search);

params.get('page');     // '2'
params.getAll('tag');   // ['js', 'react']
params.has('page');     // true
```

## 166. How do you handle errors in asynchronous operations?

**Meta:** Async, JavaScript · Easy

### Answer & Detail

* **Promises:** Chain `.catch((err) => ...)` at the end of the chain (and `.finally()` for cleanup).
* **`async`/`await`:** Wrap `await` calls inside a `try { ... } catch (err) { ... } finally { ... }` block.
* **Callbacks:** Follow Node's error-first pattern `(err, data) => { if (err) return handleError(err); }`.
* **Global fallback:** Listen for `window.addEventListener('unhandledrejection', ...)` to catch missed rejections.

### Example

```js
async function loadData() {
  try {
    const res = await fetch('/api/items');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('Failed to load:', err);
  }
}
```

## 167. How do you handle errors using `try...catch` blocks?

**Meta:** JavaScript · Easy

### Answer & Detail

* **`try`:** Contains code that might throw a runtime error.
* **`catch (err)`:** Executes only if an error is thrown inside `try`.
* **`finally`:** Always executes after `try`/`catch` finishes (whether an error occurred or not)—ideal for cleanup like closing connections or resetting loading spinners.

### Example

```js
try {
  const data = JSON.parse(rawInput);
  return data;
} catch (error) {
  console.error('Invalid JSON:', error.message);
  return null;
} finally {
  console.log('Parsing attempt finished');
}
```

## 168. How do you import and export modules in JavaScript?

**Meta:** JavaScript · Easy

### Answer & Detail

ES Modules support **named exports** (multiple per file) and a **default export** (at most one per file):

### Example

```js
// math.js
export const PI = 3.14;
export function add(a, b) { return a + b; }
export default function multiply(a, b) { return a * b; }

// app.js
import multiply, { PI, add } from './math.js';
```

## 169. How do you make an HTTP request using the Fetch API?

**Meta:** JavaScript, Networking · Easy

### Answer & Detail

Call `fetch(url, options)`, which returns a Promise resolving to a `Response` object. Always check `res.ok` because `fetch()` does not reject on HTTP 4xx/5xx status codes.

### Example

```js
// POST request
const res = await fetch('/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Ada' }),
});

if (!res.ok) throw new Error(`Request failed: ${res.status}`);
const user = await res.json();
```

## 170. How do you manipulate CSS styles using JavaScript?

**Meta:** CSS, Web APIs, JavaScript · Easy

### Answer & Detail

1. **Toggle CSS classes (recommended):** `el.classList.add('active')`, `.remove()`, `.toggle()`.
2. **Inline styles:** `el.style.backgroundColor = 'blue'` (uses camelCase property names).
3. **CSS Custom Properties (variables):** `el.style.setProperty('--primary', '#2563eb')`.
4. **Read computed styles:** `getComputedStyle(el).color`.

## 171. How do you prevent the default behavior of an event?

**Meta:** Web APIs, JavaScript · Easy

### Answer & Detail

Call **`event.preventDefault()`** inside the event handler (for example, stopping a `<form>` submission from reloading the page or preventing an `<a>` link from navigating).

### Example

```js
form.addEventListener('submit', (event) => {
  event.preventDefault();
  // Handle submission via JS instead
});
```

## 172. How do you redirect to a new page in JavaScript?

**Meta:** Web APIs, JavaScript · Easy

### Answer & Detail

* **`window.location.href = '/new-page'`:** Navigates and **adds** the current page to browser history (user can click Back).
* **`window.location.assign('/new-page')`:** Same as setting `href`.
* **`window.location.replace('/new-page')`:** Navigates and **replaces** the current history entry (Back button skips the redirected page).

## 173. How do you reliably determine whether an object is empty?

**Meta:** JavaScript · Easy

### Answer & Detail

Check that the value is a non-null object and that `Object.keys(obj).length === 0`. (If you also care about Symbol keys, check `Reflect.ownKeys(obj).length === 0`.)

### Example

```js
function isEmptyObject(obj) {
  return (
    obj !== null &&
    typeof obj === 'object' &&
    !Array.isArray(obj) &&
    Object.keys(obj).length === 0
  );
}
```

## 174. How do you use `window.history` API?

**Meta:** Web APIs, JavaScript · Easy

### Answer & Detail

The History API lets you navigate and manipulate the browser's session history stack without full page reloads (core to SPA routers):

* `history.back()` / `history.forward()` / `history.go(-2)`
* `history.pushState(state, '', '/new-route')` — adds a history entry.
* `history.replaceState(state, '', '/updated-route')` — replaces the current entry.
* Listen to `window.addEventListener('popstate', ...)` to react to Back/Forward buttons.

## 175. How do you validate form elements using the Constraint Validation API?

**Meta:** Web APIs, JavaScript · Easy

### Answer & Detail

HTML5 inputs expose built-in validation methods and properties:

* `input.checkValidity()` — returns `true`/`false` without showing browser UI.
* `input.reportValidity()` — checks validity and shows the native browser tooltip.
* `input.setCustomValidity('Message')` — sets a custom error message (pass `''` to clear).
* `input.validity` — object with flags like `valueMissing`, `typeMismatch`, `tooShort`, `patternMismatch`.

### Example

```js
const email = document.querySelector('#email');
if (!email.checkValidity()) {
  console.log(email.validationMessage);
}
```

## 176. How do you write unit tests for JavaScript code?

**Meta:** JavaScript, Testing · Easy

### Answer & Detail

Use a test runner like **Vitest** or **Jest** following the **Arrange → Act → Assert (AAA)** pattern:

### Example

```js
import { describe, it, expect } from 'vitest';
import { add } from './math';

describe('add', () => {
  it('adds two positive numbers', () => {
    // Arrange
    const a = 2;
    const b = 3;
    // Act
    const result = add(a, b);
    // Assert
    expect(result).toBe(5);
  });
});
```

## 177. How does hoisting affect function declarations and expressions?

**Meta:** JavaScript · Easy

### Answer & Detail

* **Function Declarations** (`function foo() {}`): Fully hoisted (name + body) and callable before they appear in code.
* **Function Expressions** (`var foo = function() {}`, `const foo = () => {}`): Only the variable binding is hoisted—`var` is initialized to `undefined` (calling early throws `TypeError`), while `let`/`const` stay in the **TDZ** (calling early throws `ReferenceError`).

## 178. How is `Promise.all()` different from `Promise.allSettled()`?

**Meta:** Async, JavaScript · Easy

### Answer & Detail

| Feature | `Promise.all()` | `Promise.allSettled()` |
| :--- | :--- | :--- |
| Behavior on rejection | **Fail-fast:** rejects immediately as soon as any promise rejects | **Never rejects:** waits for every promise to settle |
| Resolved value | Array of fulfilled values `[v1, v2]` | Array of outcome objects `[{ status: 'fulfilled', value }, { status: 'rejected', reason }]` |
| Best use case | All operations must succeed to continue | Independent batch tasks where partial failures are acceptable |

## 179. Provide some examples of how currying and partial application can be used

**Meta:** Closure, JavaScript · Easy

### Answer & Detail

* **Pre-configured loggers:** `const logError = log('ERROR'); logError('Disk full');`
* **Reusable API fetchers:** `const getFromApi = (base) => (path) => fetch(base + path);`
* **Array transformations:** `const add = (a) => (b) => a + b; [1, 2, 3].map(add(10)); // [11, 12, 13]`
* **Discount / tax calculators:** `const applyTax = (rate) => (price) => price * (1 + rate);`

## 180. What are callback functions and how are they used?

**Meta:** Async, JavaScript · Easy

### Answer & Detail

A **callback function** is a function passed as an argument to another function to be executed later—either **synchronously** (e.g., `arr.map(cb)`, `arr.filter(cb)`) or **asynchronously** (e.g., `setTimeout(cb, 100)`, `el.addEventListener('click', cb)`).

### Example

```js
function greetUser(name, callback) {
  const message = `Hello, ${name}!`;
  callback(message);
}

greetUser('Ada', (msg) => console.log(msg));
```
