# Question 5: What is JSX in React?

### Question 5: What is JSX in React?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** JSX is a JavaScript syntax extension that lets you write HTML-like markup inside JavaScript files, which build tools compile into standard JavaScript element-creation calls.
- **Detailed Explanation:**
- JSX keeps rendering logic and markup co-located inside components with full access to JavaScript expressions inside `{ ... }`.
- Compilers (Babel, SWC, Vite/esbuild) transform JSX into `jsx()` / `React.createElement()` calls before execution.

- **Example:**

```js
const user = "Aisha";

export default function Greeting() {
  return <h1>Hello, {user.toUpperCase()}!</h1>;
}
```

- **Important Distinction:** Browsers cannot execute JSX natively—it must be transpiled into plain JavaScript during the build step.

---
