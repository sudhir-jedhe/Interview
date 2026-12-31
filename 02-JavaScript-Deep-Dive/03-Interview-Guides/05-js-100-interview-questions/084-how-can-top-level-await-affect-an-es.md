# Question 84: How can top-level await affect an ES module graph and application startup?

### Question 84: How can top-level `await` affect an ES module graph and application startup?

- **Category:** Scenario | **Level:** Advanced
- **Direct Answer:** Top-level `await` turns a module into an asynchronous module, pausing evaluation of that module and any parent modules that statically import it until the awaited Promise settles—while allowing sibling branches in the graph to continue evaluating concurrently.
- **Detailed Explanation:**
- **Benefit:** Guarantees configuration, WebAssembly compilation, or database connections are initialized before dependent modules execute.
- **Risk:** Slow network calls at module top level can waterfall and delay app startup, and circular dependencies involving top-level `await` can deadlock module evaluation.

- **Example:**

```javascript
// config.js (async module)
export const config = await fetch("/config.json").then((r) => r.json());

// app.js (waits for config.js before running top-level code)
import { config } from "./config.js";
console.log(config.apiUrl);
```

- **Architecture Signal:** Reserve top-level `await` for critical startup prerequisites; use explicit `init()` functions or dynamic `import()` for optional/lazy dependencies.

---

