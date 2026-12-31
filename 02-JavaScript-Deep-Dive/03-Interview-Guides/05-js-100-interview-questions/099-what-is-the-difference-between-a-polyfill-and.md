# Question 99: What is the difference between a polyfill and transpilation, and why can some

### Question 99: What is the difference between a polyfill and transpilation, and why can some JavaScript features not be perfectly polyfilled?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** **Transpilation** (e.g., Babel, SWC) rewrites modern syntax into equivalent older syntax at build time, while a **polyfill** (e.g., `core-js`) injects missing runtime APIs/methods; syntax cannot be polyfilled because old parsers fail before executing any script, and low-level engine mechanics (like `Proxy` or weak references) cannot be emulated accurately in pure JS.
- **Detailed Explanation:**
- **Syntax requires transpilation:** Optional chaining (`a?.b`) or nullish coalescing (`a ?? b`) causes an immediate `SyntaxError` in older engines if not compiled down.
- **APIs use polyfills:** `Array.prototype.at` or `Promise.allSettled` are standard functions that can be attached at runtime if missing.
- **Unpolyfillable semantics:** `Proxy` traps, `WeakMap` true garbage-collection semantics, and `Tail Call Optimization` depend on internal engine slots that userland JavaScript cannot replicate.

- **Example:**

```javascript
// Polyfill example (Runtime API)
if (!Array.prototype.at) {
  Array.prototype.at = function (n) {
    n = Math.trunc(n) || 0;
    if (n < 0) n += this.length;
    return this[n];
  };
}
```

- **Strong Interview Answer:** Distinguish **compile-time syntax transformation** (transpiler) from **runtime API supplementation** (polyfill).

---

