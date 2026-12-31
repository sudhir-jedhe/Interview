# GreatFrontEnd 283 Quiz Questions — Batch 7 (Questions 121–140)

This file covers quiz questions **121 to 140** with detailed explanations, comparisons, and code examples.

## 121. Explain the concept of lexical scoping

**Meta:** JavaScript · Easy

### Answer & Detail

**Lexical scoping** (static scoping) means a variable's scope is determined by **where it is written in the source code** at author/compile time—not by where the function is called at runtime. Inner functions have access to variables declared in their own scope and all outer enclosing scopes.

### Example

```js
const x = 'global';

function outer() {
  const x = 'outer';
  function inner() {
    console.log(x); // 'outer' (lexically enclosed in `outer`)
  }
  inner();
}

outer();
```

## 122. Explain the concept of partial application

**Meta:** JavaScript, Closure · Easy

### Answer & Detail

**Partial application** creates a new function by **pre-filling (fixing) one or more arguments** of an existing function, returning a function that accepts the remaining arguments.

### Example

```js
function multiply(a, b, c) {
  return a * b * c;
}

const doubleAndMultiply = multiply.bind(null, 2);
doubleAndMultiply(3, 4); // 24
```

## 123. Explain the concept of scope in JavaScript

**Meta:** JavaScript · Easy

### Answer & Detail

**Scope** defines the region of code where a variable, function, or object is **accessible and visible**. It prevents naming collisions, enforces encapsulation, and controls variable lifetimes for garbage collection.

JavaScript has three main scopes: **Global**, **Function**, and **Block** (`let`/`const`).

## 124. Explain the concept of tagged templates

**Meta:** JavaScript · Easy

### Answer & Detail

A **tagged template** is a template literal prefixed by a function name. JavaScript parses the template and invokes the tag function with:

1. An array of **string literals** as the first argument.
2. Each **interpolated expression value** as the remaining arguments.

**Common use cases:** Styled-components CSS, SQL query escaping, GraphQL (`gql`), and XSS-safe HTML sanitization.

### Example

```js
function highlight(strings, ...values) {
  return strings.reduce((acc, str, i) => {
    const val = values[i] !== undefined ? `**${values[i]}**` : '';
    return acc + str + val;
  }, '');
}

const name = 'Ada';
highlight`Hello, ${name}!`; // "Hello, **Ada**!"
```

## 125. Explain the concept of test-driven development (TDD)

**Meta:** JavaScript, Testing · Easy

### Answer & Detail

**TDD** is a software development workflow following the **Red → Green → Refactor** cycle:

1. **Red:** Write a failing automated test describing the desired behavior before writing implementation code.
2. **Green:** Write the **minimal code** required to make the test pass.
3. **Refactor:** Clean up and optimize the code while keeping all tests green.

## 126. Explain the concept of the Prototype pattern

**Meta:** JavaScript, OOP · Easy

### Answer & Detail

The **Prototype pattern** creates new objects by **cloning or delegating to an existing prototype object** rather than instantiating a class from scratch. In JavaScript, this is built natively into the language via `Object.create()` and the prototype chain, allowing memory-efficient method sharing across instances.

### Example

```js
const carPrototype = {
  drive() {
    return `Driving a ${this.brand}`;
  },
};

const car = Object.create(carPrototype);
car.brand = 'Tesla';
car.drive(); // "Driving a Tesla"
```

## 127. Explain the concept of the Singleton pattern

**Meta:** JavaScript · Easy

### Answer & Detail

The **Singleton pattern** restricts a class or module to **only one shared instance** across the entire application and provides a global access point to it (e.g., a logger, config store, or database connection pool).

In modern JavaScript, **ES modules** are naturally singletons because the runtime evaluates and caches each module once.

### Example

```js
let instance = null;

export const ConfigStore = {
  getInstance() {
    if (!instance) instance = { env: 'prod', cache: new Map() };
    return instance;
  },
};
```

## 128. Explain the concept of the spread operator and its uses

**Meta:** JavaScript · Easy

### Answer & Detail

The **spread operator (`...`)** expands an iterable (array, string, `Set`) or an object's enumerable properties into individual elements/key-value pairs.

**Common uses:**

* Shallow cloning arrays/objects (`[...arr]`, `{ ...obj }`).
* Merging arrays/objects (`{ ...defaults, ...overrides }`).
* Passing an array as individual function arguments (`Math.max(...nums)`).
* Immutable updates in React state.

## 129. Explain the concept of the Strategy pattern

**Meta:** JavaScript · Easy

### Answer & Detail

The **Strategy pattern** defines a family of interchangeable algorithms, encapsulates each one behind a common interface, and lets you swap them at runtime without long `if`/`else` or `switch` chains.

### Example

```js
const shippingStrategies = {
  standard: (weight) => weight * 5,
  express: (weight) => weight * 12,
  overnight: (weight) => weight * 25,
};

function calculateShipping(type, weight) {
  return shippingStrategies[type](weight);
}
```

## 130. Explain the concept of the Web Socket API

**Meta:** JavaScript, Networking · Easy

### Answer & Detail

The **WebSocket API** (`new WebSocket(url)`) provides a **persistent, full-duplex (two-way)** communication channel between client and server over a single TCP connection (`ws://` or `wss://`). Unlike HTTP polling, either side can push messages at any time with very low latency.

**Use cases:** Chat apps, multiplayer games, collaborative editing (Google Docs/Figma), and live stock tickers.

### Example

```js
const ws = new WebSocket('wss://example.com/socket');
ws.onopen = () => ws.send('Hello server!');
ws.onmessage = (event) => console.log('Received:', event.data);
```

## 131. Explain the concept of `this` binding in event handlers

**Meta:** JavaScript, Closure, Web APIs · Easy

### Answer & Detail

* **Regular function listener:** The browser sets `this` to the **element the listener is attached to** (`event.currentTarget`).
* **Arrow function listener:** Has no own `this`, so it lexically inherits `this` from its enclosing scope.

### Example

```js
btn.addEventListener('click', function () {
  console.log(this === btn); // true
});

btn.addEventListener('click', (e) => {
  // `this` is outer scope; use `e.currentTarget` instead
  console.log(e.currentTarget === btn); // true
});
```

## 132. Explain the concept of tree shaking in module bundling

**Meta:** JavaScript · Easy

### Answer & Detail

**Tree shaking** is a dead-code elimination optimization performed by bundlers (Webpack, Rollup, Vite/esbuild). It statically analyzes ES Module `import`/`export` graphs and **strips out unused exports** from the final production bundle, reducing download and parse time.

## 133. Explain the difference between classical inheritance and prototypal inheritance

**Meta:** JavaScript, OOP · Easy

### Answer & Detail

* **Classical Inheritance (Java, C++):** Objects are instantiated from rigid **class blueprints**. Behavior is copied/inherited down a class hierarchy.
* **Prototypal Inheritance (JavaScript):** Objects **inherit directly from other objects** via the `[[Prototype]]` link. Properties and methods are delegated dynamically up the prototype chain at lookup time.

## 134. Explain the difference between `document.querySelector()` and `document.getElementById()`

**Meta:** Web APIs, JavaScript, HTML · Easy

### Answer & Detail

* **`document.getElementById('id')`:** Accepts only an **ID string** (no `#`). Slightly faster because browsers maintain an internal ID map.
* **`document.querySelector('selector')`:** Accepts **any valid CSS selector** (`#id`, `.class`, `div > p`, `[data-test="ok"]`) and returns the **first** matching element (or `null`).

## 135. Explain the difference between dot notation and bracket notation for accessing object properties

**Meta:** JavaScript · Easy

### Answer & Detail

* **Dot notation (`obj.name`):** Cleaner and more concise, but only works for **valid static identifier names** (cannot start with digits or contain spaces/hyphens).
* **Bracket notation (`obj['first-name']` or `obj[dynamicKey]`):** Works with **any string/Symbol key**, including dynamic variables, spaces, hyphens, or numeric indices.

## 136. Explain the difference between global scope, function scope, and block scope

**Meta:** JavaScript · Easy

### Answer & Detail

* **Global scope:** Variables declared outside any function or block; accessible everywhere.
* **Function scope:** Variables declared with `var` inside a function; accessible throughout that entire function (ignoring `if`/`for` blocks).
* **Block scope:** Variables declared with `let` or `const` inside `{ ... }` (`if`, `for`, `while`, standalone block); accessible only inside that block.

## 137. Explain the difference between shallow copy and deep copy

**Meta:** JavaScript · Easy

### Answer & Detail

* **Shallow copy** (`{ ...obj }`, `[...arr]`, `Object.assign`): Copies only the **top-level properties**. Nested objects/arrays still share the **same memory reference** with the original.
* **Deep copy** (`structuredClone(obj)`): Recursively clones **all nested levels**, so mutating nested objects in the copy never affects the original.

### Example

```js
const orig = { a: 1, nested: { b: 2 } };
const shallow = { ...orig };
shallow.nested.b = 99;
console.log(orig.nested.b); // 99 (mutated!)

const deep = structuredClone(orig);
deep.nested.b = 123;
console.log(orig.nested.b); // 99 (safe!)
```

## 138. Explain the difference between unit testing, integration testing, and end-to-end testing

**Meta:** JavaScript, Testing · Easy

### Answer & Detail

* **Unit testing:** Tests a single function, hook, or class **in isolation** (fast, cheap, mocks external deps).
* **Integration testing:** Tests how **multiple units work together** (e.g., a React form component + reducer + mocked API).
* **End-to-End (E2E) testing:** Tests complete user journeys across the **real app, browser, and backend** (Playwright, Cypress; slowest, highest confidence).

## 139. Explain the difference in hoisting between `var`, `let`, and `const`

**Meta:** JavaScript · Easy

### Answer & Detail

* **`var`:** Hoisted and **initialized to `undefined`**. Accessing it before its line returns `undefined`.
* **`let` & `const`:** Hoisted into their block scope, **but remain uninitialized** in the **Temporal Dead Zone (TDZ)** until execution reaches the declaration line—throwing a `ReferenceError` if accessed early.

## 140. Explain the different states of a Promise

**Meta:** Async, JavaScript · Easy

### Answer & Detail

A `Promise` is always in exactly one of **three states**:

1. **Pending:** Initial state—the async operation has not yet completed.
2. **Fulfilled (Resolved):** The operation completed successfully and has a resulting `value`.
3. **Rejected:** The operation failed with a `reason` (error).

Once a Promise transitions from *pending* to *fulfilled* or *rejected*, it is **settled** and its state can never change again.
