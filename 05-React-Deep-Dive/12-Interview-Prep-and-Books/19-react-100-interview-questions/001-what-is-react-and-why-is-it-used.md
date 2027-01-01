# Question 1: What is React, and why is it used?

### Question 1: What is React, and why is it used?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** React is a JavaScript library for building component-based user interfaces that update declaratively when application data changes.
- **Detailed Explanation:**
- **Component Model:** Splits complex interfaces into reusable, composable building blocks.
- **Declarative Rendering:** You describe _what_ the UI should look like for a given state rather than issuing imperative DOM mutation commands (`appendChild`, `classList.add`, etc.).
- **Cross-Platform Model:** React defines the core component and reconciliation model, while renderers like **React DOM** (web) and **React Native** (mobile) target specific host platforms.

- **Example:**

```js
function Welcome({ user }) {
  // Declarative: UI automatically reflects `user` prop changes
  return <h1>Welcome back, {user.name}</h1>;
}
```

- **Interview Tip:** Avoid calling React a full-stack framework. React is a UI library; routing, server data loading, and build conventions are typically supplied by a framework (like Next.js or React Router) or separate libraries.

---
