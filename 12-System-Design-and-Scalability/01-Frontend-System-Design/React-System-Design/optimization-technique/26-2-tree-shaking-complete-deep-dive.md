# 2. Tree Shaking — Complete Deep Dive

## What is Tree Shaking?

Tree shaking is a compiler-level optimization that removes:

```txt
Unused exports
Dead code
Modules never imported
```

Bundlers like Webpack, Rollup, Vite, esbuild use it during production build.

Result:

- Smaller bundles
- Faster load
- Better performance

---

## Analogy

Imagine a bookshelf with 100 books.

You only read 10.

Tree shaking is the process of shipping only those 10 books instead of all 100.

---

## Requirements for Tree Shaking

Tree shaking only works if:

✅ Uses ES Modules (`import`/`export`)

✅ Static structure (no dynamic requires)

✅ Package marked `"sideEffects": false`

✅ Uses dead-code elimination-friendly library

❌ CommonJS (`require`) breaks tree shaking

---

## Example — Tree Shaking Works

```js
// utils.js
export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}
```

Import only `add`:

```js
import { add } from "./utils";
```

Bundler removes `subtract` at build.

Result: smaller bundle.

---

## Example — Tree Shaking Breaks

Using CommonJS:

```js
// utils.js
module.exports = {
  add,
  subtract,
};
```

Import only `add`:

```js
const { add } = require("./utils");
```

Tree shaking does NOT work.

Full module included.

Bundle bloats.

---

## sideEffects Flag

Bundlers rely on this in `package.json`:

```json
{
  "sideEffects": false
}
```

Meaning:

- Modules do not modify global state
- Safe to eliminate

Otherwise, bundler cannot safely remove code.

Add allow list:

```json
{
  "sideEffects": ["./polyfills.js", "./analytics.js"]
}
```

Great optimization.

---

## Tree Shakable Libraries

Modern libraries are tree-shakable:

✅ Lodash-es
✅ MUI (v5)
✅ Chakra UI
✅ Ant Design (with babel plugin)
✅ Zustand
✅ Recoil
✅ Radix UI

Import optimized:

```js
import Button from "lodash-es/debounce";
```

Instead of:

```js
import _ from "lodash";
```

Which imports the entire library.

---

## Real-World Impact

Netflix reduced JS by 40% using:

- Tree shaking
- Removing side-effect imports
- Using lodash-es

Airbnb reduced bundle size by:

- Migrating to ES Modules
- Using modular imports

Tree shaking often shaves **200KB–1MB** off production builds.

---

## Benefits of Tree Shaking

✅ Smaller JS payload

✅ Faster load

✅ Lower memory usage

✅ Cleaner build output

✅ Better web vitals

✅ Better SEO

✅ Lower hosting cost

✅ Better mobile UX

---

## Common Mistakes

❌ Using CommonJS

❌ Legacy libraries without ES modules

❌ Not enabling `sideEffects: false`

❌ Importing entire library (`import _ from "lodash"`)

❌ Not using tree-shakable UI kits

❌ Poor bundler configuration

Fix these and bundle size drops significantly.

---

