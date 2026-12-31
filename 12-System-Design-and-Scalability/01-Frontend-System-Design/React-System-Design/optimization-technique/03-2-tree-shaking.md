# 2. Tree Shaking

## Purpose

Removes unused code from bundle.

Bundlers like Webpack, Rollup, and Vite analyze imports and eliminate unused modules.

Example:

```js
// utils.js
export const a = () => {};
export const b = () => {};
```

Import only `a`:

```js
import { a } from "./utils";
```

`b` gets removed during build.

---

## Requirements for Tree Shaking

✅ Use ES modules (`import/export`)

❌ CommonJS (`require`) is not shakable

✅ Avoid side effects

✅ Use `sideEffects: false` in package.json

---

## Real-World Impact

- Massive bundle reduction
- Faster page loads
- Reduced memory usage
- Better core web vitals

Used in:

- React
- Lodash-es
- MUI
- Zustand

---

