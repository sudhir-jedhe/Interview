# Method 1: The Native Class Component (Standard React)

### Method 1: The Native Class Component (Standard React)

Because React does not currently have a Hook equivalent for `componentDidCatch`, native Error Boundaries **must** be written as Class Components.

#### 1. Create the Error Boundary Component (`ErrorBoundary.jsx`)

```js
import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  // 1. Update state so the next render shows the fallback UI
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  // 2. Catch the error and log it to an error reporting service (e.g., Sentry)
  componentDidCatch(error, errorInfo) {
    console.error("Error caught by Error Boundary:", error, errorInfo);
    // Example: logErrorToService(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <div
          style={{
            padding: "20px",
            border: "1px solid red",
            background: "#ffe6e6",
          }}
        >
          <h2>Oops, something went wrong!</h2>
          <p>{this.state.error?.message}</p>
          <button onClick={() => window.location.reload()}>Reload Page</button>
        </div>
      );
    }

    // If no error, render children normally
    return this.props.children;
  }
}

export default ErrorBoundary;
```

#### 2. Wrap Your Components (`App.jsx`)

You can wrap your entire app, or wrap individual widgets so a crash in one widget doesn't take down the whole page.

```js
import ErrorBoundary from "./ErrorBoundary";
import HeavyWidget from "./HeavyWidget";

function App() {
  return (
    <div>
      <h1>My Dashboard</h1>

      {/* If HeavyWidget crashes, only this box shows the error UI */}
      <ErrorBoundary>
        <HeavyWidget />
      </ErrorBoundary>
    </div>
  );
}
```

---
