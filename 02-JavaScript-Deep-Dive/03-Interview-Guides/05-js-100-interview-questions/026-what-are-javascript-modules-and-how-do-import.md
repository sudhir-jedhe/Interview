# Question 26: What are JavaScript modules, and how do import and export work?

### Question 26: What are JavaScript modules, and how do `import` and `export` work?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** ES modules organize code into separate files with isolated module scopes, sharing bindings explicitly via static `export` and `import` declarations.
- **Detailed Explanation:**
- **Named Exports:** Multiple exports per file (`export const add = ...`), imported by matching name (`import { add } from './math.js'`).
- **Default Export:** At most one per module (`export default class User {}`), imported with any local identifier (`import MyUser from './User.js'`).
- ES modules run in **strict mode** automatically and allow static dependency analysis (enabling bundlers to perform tree shaking).

- **Example:**

```javascript
// math.js
export const PI = 3.14159;
export default function add(a, b) {
  return a + b;
}

// app.js
import add, { PI } from "./math.js";
```

- **Interview Progression:** At intermediate/advanced levels, be ready to discuss live bindings, circular dependencies, dynamic `import()`, and top-level `await`.

---

