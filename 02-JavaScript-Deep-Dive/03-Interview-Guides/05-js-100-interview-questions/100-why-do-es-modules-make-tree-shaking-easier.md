# Question 100: Why do ES modules make tree shaking easier, and why can side effects still p

### Question 100: Why do ES modules make tree shaking easier, and why can side effects still prevent dead-code elimination?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** ES modules use static `import`/`export` syntax that bundlers can analyze into a dependency graph without executing code, enabling dead-code elimination (tree shaking); however, modules containing top-level side effects cannot be safely dropped even if none of their exports are imported.
- **Detailed Explanation:**
- CommonJS (`require(dynamicPath)`) resolves dependencies dynamically at runtime, making static tree shaking unreliable.
- If an imported file mutates `window`, registers a polyfill, or invokes a function with side effects at top level, bundlers must retain that module to preserve program behavior unless `"sideEffects": false` is explicitly declared in `package.json`.

- **Example:**

```javascript
// utils.js
export const used = () => 1;
export const unused = () => 2; // Eliminated by tree shaking

// sideEffectModule.js
window.__APP_READY__ = true; // Top-level side effect: bundler retains this!
export const helper = () => 3;
```

- **Architecture Payoff:** Writing pure, side-effect-free modules with named exports enables aggressive tree shaking, faster startup times, and predictable code splitting.

---
