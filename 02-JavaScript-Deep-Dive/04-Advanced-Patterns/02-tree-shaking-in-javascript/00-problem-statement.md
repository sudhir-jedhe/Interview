# **Tree Shaking in JavaScript — Complete Senior React Developer Guide**

**Tree shaking** is a JavaScript build optimization technique that removes unused code from the final production bundle.

It is a form of **Dead Code Elimination (DCE)**.

The goal is simple:

- Ship only the JavaScript your application actually uses.
- Reduce bundle size.
- Reduce download and decompression work.
- Reduce JavaScript parsing, compilation, and execution costs.
- Improve application loading performance.

This is particularly important in large React applications that use many libraries, utility modules, and shared components.

## **1. Why do we need tree shaking?**

Imagine you have a utility file containing 100 functions:

```javascript
// utils.js

export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export function multiply(a, b) {
  return a * b;
}

export function divide(a, b) {
  return a / b;
}

// 96 more functions...
```

Your React component uses only `add`.

```javascript
import * as utils from "./utils";

console.log(utils.add(10, 20));
```

Without effective tree shaking, the production bundle may contain many unused functions.

With successful tree shaking, the bundler can remove unused exports.

```javascript
import { add } from "./utils";

console.log(add(10, 20));
```

Conceptually, the production output becomes:

```javascript
function add(a, b) {
  return a + b;
}

console.log(add(10, 20));
```

**Without tree shaking**

**Utility module**

100 functions

add · subtract · multiply · divide · ... · 96 more

**Production bundle**

All or much of the utility module may remain.

**With tree shaking**

**Utility module**

1 used export

**add()**

Unused exports are eligible for removal.

**Smaller production bundle**

Only the required functionality remains.

Note: Actual output depends on the bundler, module format, side effects, and optimization configuration.

## **2. How does tree shaking work?**

Tree shaking relies heavily on ES Modules (ESM).

ES Modules use static imports and exports.

```javascript
import { add } from "./math.js";
```

Because the import is statically declared, a bundler can analyze the module dependency graph before executing the application.

The bundler identifies:

1. Entry points.
2. Imported modules.
3. Used exports.
4. Unused exports.
5. Side-effectful modules.
6. Code that can safely be removed.

### **Dependency tree example**

**App.jsx**

**math.js**

add() used

subtract() unused

multiply() unused

**format.js**

formatDate() used

formatCurrency() unused

The bundler analyzes which exports are actually needed.

**Optimized output**

- `add()`
- `formatDate()`

This is why static imports are important.

## **3. ESM vs CommonJS — why it matters**

This is one of the most important interview topics.

### **ES Modules**

```javascript
// math.js

export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}
```

Import:

```javascript
import { add } from "./math.js";
```

ESM imports and exports are statically analyzable.

The bundler can determine which exports are referenced.

### **CommonJS**

```javascript
// math.js

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

module.exports = {
  add,
  subtract,
};
```

Import:

```javascript
const math = require("./math");

console.log(math.add(10, 20));
```

CommonJS uses runtime `require()` and dynamic module behavior.

This makes precise tree shaking more difficult.

| Feature       | ES Modules          | CommonJS                     |
| ------------- | ------------------- | ---------------------------- |
| Syntax        | `import` / `export` | `require` / `module.exports` |
| Analysis      | Static              | Often runtime-dependent      |
| Tree shaking  | Strong support      | More limited                 |
| Import timing | Statically declared | Can be dynamic               |
| Typical usage | Modern frontend     | Node.js and legacy packages  |

**Senior interview point:** CommonJS is not necessarily impossible to optimize, but ESM provides much better information for reliable static analysis.

## **4. Named imports vs namespace imports**

Consider:

```javascript
import * as utils from "./utils.js";

utils.add(10, 20);
```

Versus:

```javascript
import { add } from "./utils.js";

add(10, 20);
```

The second style communicates the required export more directly.

However, an important correction to the article:

**Namespace imports do not automatically prevent tree shaking.**

Modern bundlers can often analyze statically accessed properties such as:

```javascript
import * as utils from "./utils.js";

utils.add(10, 20);
```

But dynamic property access can make analysis harder:

```javascript
import * as utils from "./utils.js";

const functionName = getFunctionName();

utils[functionName]();
```

The bundler cannot always know which export is required.

My recommendation: prefer named imports when they make dependencies clearer, but don't assume changing every namespace import will automatically reduce your bundle.

## **5. What are side effects?**

This is the most important configuration concept in tree shaking.

A side effect occurs when a module changes something outside its own local computation or performs an observable action during module evaluation.

Example:

```javascript
// logger.js

console.log("Logger initialized");

window.appInitialized = true;

export function log(message) {
  console.log(message);
}
```

Even if nobody imports `log()`, importing this module can still produce observable behavior.

Other examples:

- Registering a global event listener.
- Registering a custom element.
- Modifying a global variable.
- Adding a polyfill.
- Registering a plugin.
- Importing CSS.
- Initializing a library globally.

### **Pure module example**

```javascript
// math.js

export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}
```

These functions don't modify external state.

If an export is unused, it is generally safe to remove.

### **Side-effectful module example**

```javascript
// analytics.js

window.addEventListener("click", () => {
  console.log("Click tracked");
});
```

Even without importing an exported function, importing this module registers an event listener.

Removing this module could change application behavior.

## **6. What is **`sideEffects`** in package.json?**

Bundlers such as webpack use the `sideEffects` package metadata as an optimization hint.

