# Question 83: What are live bindings in ES modules, and how do they affect circular depende

### Question 83: What are live bindings in ES modules, and how do they affect circular dependencies?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** ES module imports are **live, read-only views** pointing to the exporting module's variable binding rather than static copies; this allows circular imports to resolve once initialized, though reading a binding before the exporting module evaluates it triggers a TDZ `ReferenceError`.
- **Detailed Explanation:**
- ES modules execute in three phases: **Construction** (fetch/parse) $\rightarrow$ **Instantiation** (allocate memory slots and link live import/export bindings) $\rightarrow$ **Evaluation** (run top-level code depth-first).
- Because bindings are linked _before_ evaluation, circular imports succeed if accessed inside functions called _after_ initialization, but fail if evaluated eagerly at top level.

- **Example:**

```javascript
// counter.js
export let count = 0;
export function inc() {
  count++;
}

// main.js
import { count, inc } from "./counter.js";
console.log(count); // 0
inc();
console.log(count); // 1 (live binding reflects mutation in counter.js)
```

- **Senior Answer:** Explain linking vs. evaluation phases—saying _"ES modules are cached"_ alone does not explain live bindings or circular TDZ errors.

---

