# Circular Dependencies in CommonJS vs ES Modules

### 39. Circular Dependencies in CommonJS vs ES Modules

**Deep Dive:**

* **In CommonJS:** Because Node inserts `module` into `require.cache` *before* executing its body, a circular `A -> B -> A` causes `B` to receive whatever properties `A` had attached to `module.exports` **up to the line where `A` called `require('./b')**`. Any properties exported below that line in `A` are missing during `B`'s top-level evaluation.
* **In ES Modules:** Because ESM links **live bindings** during the Instantiation phase before Evaluation begins, circular imports resolve cleanly as long as neither module accesses the other's exported `const`/`let` variable synchronously at top-level before it is initialized (which triggers a `ReferenceError: Cannot access 'X' before initialization` due to the Temporal Dead Zone).

```javascript
// circular-esm-safe.mjs
// a.mjs
import { bValue } from "./b.mjs";
export const aValue = "Initialized A";
export function getB() {
  return bValue; // Safe: accessed inside function after both modules finish evaluating
}

// b.mjs
import { aValue } from "./a.mjs";
export const bValue = "Initialized B";
export function getA() {
  return aValue; // Safe: live binding resolves to "Initialized A"
}

```

---

