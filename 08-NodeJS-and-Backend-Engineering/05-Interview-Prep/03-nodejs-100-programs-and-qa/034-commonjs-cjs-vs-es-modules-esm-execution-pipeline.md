# CommonJS (CJS) vs ES Modules (ESM) Execution Pipeline

### 34. CommonJS (CJS) vs ES Modules (ESM) Execution Pipeline

**Deep Dive:**
CommonJS and ESM execute in fundamentally different ways:

1. **CommonJS (`require`):** Synchronous, single-phase execution. `require()` resolves the path, reads the file synchronously from disk, wraps it in a function, executes it immediately, and returns a shallow copy/reference of `module.exports`. Dynamic paths (`require(dir + "/file")`) work natively.
2. **ES Modules (`import`):** Asynchronous, three-phase pipeline:

* **Construction (Parsing):** Resolves all static `import` specifiers asynchronously and builds the complete Module Graph before running a single line of code.
* **Instantiation:** Allocates memory boxes for all exported bindings in a `Module Environment Record` and wires imports to exports as **live, read-only references** (TDZ applies until evaluation).
* **Evaluation:** Executes module bodies in post-order depth-first traversal (dependencies run before dependents), supporting **Top-Level `await**`.

```javascript
// live-bindings-esm.mjs
// counter.mjs
export let value = 0;
export function increment() {
  value += 1;
}

// consumer.mjs (demonstrating live read-only bindings vs CJS value copies)
// import { value, increment } from "./counter.mjs";
// console.log(value); // 0
// increment();
// console.log(value); // 1 — reflects updated binding automatically!

```

---

