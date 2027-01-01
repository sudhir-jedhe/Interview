# Question 69: What is an Error Boundary in React, and what errors does it handle?

### Question 69: What is an Error Boundary in React, and what errors does it handle?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** An Error Boundary is a class component implementing `static getDerivedStateFromError()` and/or `componentDidCatch()` that catches JavaScript errors during rendering, lifecycle methods, and constructors of its child tree, rendering a fallback UI instead of crashing the whole app.
- **Detailed Explanation:**
- **Does Catch:** Render errors, lifecycle errors, constructor errors in descendants.
- **Does NOT Catch:** Event handler errors (use `try/catch`), asynchronous `setTimeout`/Promise errors outside render, SSR errors, or errors thrown inside the Error Boundary itself.

- **Example:**

```js
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    logErrorToService(error, info);
  }
  render() {
    return this.state.hasError ? <Fallback /> : this.props.children;
  }
}
```

- **Current Limitation:** React still has no built-in function-component Hook equivalent for `componentDidCatch`, so teams define one reusable class boundary (or use `react-error-boundary`).

---
