***When should you use a class component over a function component?.md***

In modern React (especially with React 19 and the introduction of hooks, Server Components, and the React Compiler), **you should almost never write new class components**. Function components are the universal standard.

However, from a practical standpoint, there are only two scenarios where you might still encounter or need to use a class component:

1. **Legacy Codebases:** If you are maintaining a large, older React application written years ago, migrating thousands of lines of class components to function components is often too expensive or risky, so they are left as-is.
2. **Rare Lifecycle Edge Cases:** There are two legacy lifecycle methods—`componentDidCatch` and `getDerivedStateFromError`—that **do not yet have direct hook equivalents**. If you need to build a global **Error Boundary** from scratch without using a third-party library (like `react-error-boundary`), you must use a class component because only class components can act as error boundaries.

### Summary

Outside of maintaining legacy codebases or building low-level custom Error Boundaries, **always use function components and hooks**. Every feature—state, lifecycle effects, context, refs, and performance memoization—is fully supported in function components.

The only modern, practical scenario where you are forced to use a class component is when building a custom **Error Boundary** from scratch.

Because React does not yet have a hook equivalent for catching rendering errors (such as `componentDidCatch` or `getDerivedStateFromError`), you must write an Error Boundary as a class component.

---

### Example: Custom Error Boundary Class Component

```jsx
import React from "react";

// 1. Must be a class component because hooks cannot catch render errors yet
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  // Updates state so the fallback UI renders on the next pass
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  // Logs the error details (e.g., to an error-tracking service like Sentry)
  componentDidCatch(error, errorInfo) {
    console.error("Logged Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // Render custom fallback UI
      return (
        <div className="error-box">⚠️ This widget crashed. Please refresh.</div>
      );
    }

    // Otherwise, render normal child components
    return this.props.children;
  }
}

export default ErrorBoundary;
```

### How You Use It in Function Components

You wrap your normal function components inside this class-based boundary just like any other wrapper component:

```jsx
export default function App() {
  return (
    <div>
      <h1>My App</h1>
      <ErrorBoundary>
        {/* If this component throws an error during render, 
            the class component catches it and prevents a white screen crash */}
        <BuggyWidget />
      </ErrorBoundary>
    </div>
  );
}
```

Your explanation is mostly correct and suitable for a senior React interview. The main takeaway is that function components are the default for modern React development, while class components remain relevant for legacy applications and Error Boundaries.

However, I would refine a few statements to make your answer technically precise.

1. When should you use a class component?
There are three practical situations worth discussing.
Scenario Why a class component may be used
Legacy applications Existing class components may be stable and expensive to migrate.
Custom Error Boundaries React's built-in Error Boundary lifecycle APIs are class-based.
Existing class-based libraries You may need to maintain or extend older code that uses class components.
Important: You don't need to convert every class component into a function component. If existing code works reliably, migration should be driven by maintainability or a concrete technical benefit.
2. Why are Error Boundaries class-based?
React provides two lifecycle methods for Error Boundaries:

- static getDerivedStateFromError(error) – updates state to display fallback UI.
- componentDidCatch(error, errorInfo) – handles error reporting and logging.
There is currently no direct built-in Hook equivalent that allows a function component to catch errors thrown by its descendants during rendering.

This is why a custom Error Boundary is still implemented using a class component.
3. Practical Error Boundary example
Your implementation is correct. Here is a slightly improved version:
import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true
    };
  }

  componentDidCatch(error, errorInfo) {
    // Send error information to monitoring service
    console.error("Component error:", error);

    console.error("Component stack:", errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Something went wrong.</h2>
          <button
            onClick={() => this.setState({ hasError: false })}
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

The retry button resets the boundary's error state. In a real application, you may also need to reset the failed component's state or remount it, depending on the cause of the error.
4. Important: What Error Boundaries can and cannot catch
This is a frequently asked senior-level interview question.
Error scenario Caught by Error Boundary?
Error during component rendering Yes
Error in child lifecycle methods Yes
Error in child constructor Yes
Error inside event handlers (onClick) No
Error inside setTimeout callback No
Error in ordinary asynchronous callbacks No
Error inside the Error Boundary itself No
Server-side rendering errors No
For event-handler errors, use normal JavaScript try/catch and update component state to show an error message.

One additional nuance: React can route errors thrown inside certain transition functions to an Error Boundary.

React+2

1. Real-world senior React scenario
Imagine an insurance application with three independent dashboard sections:

- Customer profile
- Policy information
- Claims history
Suppose the Claims History component crashes because of unexpected API data.

Without appropriately placed Error Boundaries, the error could affect a much larger part of the UI.

With separate boundaries:
function Dashboard() {
  return (
    <div>
      <h1>Customer Dashboard</h1>

      <ErrorBoundary>
        <CustomerProfile />
      </ErrorBoundary>

      <ErrorBoundary>
        <PolicyInformation />
      </ErrorBoundary>

      <ErrorBoundary>
        <ClaimsHistory />
      </ErrorBoundary>
    </div>
  );
}

Each section can display its own fallback UI while the other sections remain available.

This is called error isolation.
6. Function components vs class components
Feature Class component Function component
State this.state, this.setState useState, useReducer
Lifecycle Lifecycle methods Hooks such as useEffect
Context this.context useContext
Refs createRef useRef
Error Boundary Supported No direct built-in equivalent
Code reuse HOCs, render props Custom hooks
New development Not recommended by React Recommended by React
React officially recommends function components for new development, while continuing to support class components.

React+1

See the official React Component documentation.
7. Senior React interview questions
Interview practice
8/8 revealed

Q1. Why would you still use a class component in React 19?
Primarily for maintaining existing class-based applications or implementing a custom Error Boundary.
Hide answer

Q2. Can a function component act as an Error Boundary?
Not directly using React's built-in Error Boundary API. Use a class component or a library such as react-error-boundary.
Hide answer

Q3. What is the difference between getDerivedStateFromError and componentDidCatch?
getDerivedStateFromError updates state to render fallback UI. componentDidCatch is used for logging and reporting the error.
Hide answer

Q4. Can Error Boundaries catch errors in event handlers?
No. Use JavaScript try/catch in event handlers.
Hide answer

Q5. Should you migrate all class components to function components?
No. Migrate when there is a meaningful benefit. A stable legacy component does not need rewriting just because hooks are available.
Hide answer

Q6. Can a class Error Boundary contain function components?
Yes. Error Boundaries can wrap any React component subtree, including function components.
Hide answer

Q7. Can an Error Boundary catch errors thrown by itself?
No. Its own errors must be handled by another Error Boundary higher in the component tree.
Hide answer

Q8. Why is error isolation important in enterprise applications?
It prevents a failure in one independent UI section from unnecessarily taking down the entire application.
Hide answer

1. Interview-ready answer
If the interviewer asks, "When should you use a class component over a function component?", you can answer:
In modern React, I prefer function components because Hooks provide state management, lifecycle synchronization, context and reusable logic through custom Hooks.

However, class components are still useful when maintaining legacy applications and when implementing custom Error Boundaries.

React's built-in Error Boundary mechanism uses getDerivedStateFromError and componentDidCatch, for which there is currently no direct Hook equivalent.

In real-world applications, I generally use function components for business UI and keep a reusable class-based Error Boundary to isolate rendering errors.

Senior-level takeaway: You don't choose class components because they are faster or more powerful. You use them when a specific existing API or compatibility requirement calls for them.
