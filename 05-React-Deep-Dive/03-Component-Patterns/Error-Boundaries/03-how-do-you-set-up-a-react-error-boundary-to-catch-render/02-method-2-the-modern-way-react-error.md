# Method 2: The Modern Way (react-error-boundary Library)

### Method 2: The Modern Way (`react-error-boundary` Library)

Writing class components in modern React feels outdated. The widely adopted industry standard is using the `react-error-boundary` npm package, which provides a clean functional API and allows you to easily reset the error state.

#### 1. Install the Library

```bash
npm install react-error-boundary

```

#### 2. Implementation

```js
import { ErrorBoundary } from "react-error-boundary";

// 1. Create a Fallback UI Component
function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert" style={{ padding: "20px", background: "#fee" }}>
      <h2>UI Crashed!</h2>
      <pre style={{ color: "red" }}>{error.message}</pre>
      {/* Clicking this button attempts to re-render the component */}
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}

// 2. Wrap your components
function App() {
  const logError = (error, info) => {
    console.error("Caught an error:", error, info);
  };

  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={logError}
      onReset={() => {
        // Reset any state that caused the error here before re-rendering
      }}
    >
      <BuggyComponent />
    </ErrorBoundary>
  );
}
```

---

### Crucial Interview Concept: What Error Boundaries DO NOT Catch

Error boundaries specifically catch **render-phase errors** (errors thrown while React is evaluating JSX). They do **NOT** catch errors in the following 4 scenarios:

1. **Event Handlers:** (e.g., `onClick`, `onChange`). If an error happens when a user clicks a button, React still knows what to render, so it doesn't crash the UI. Use standard `try/catch` here.
2. **Asynchronous Code:** (e.g., `setTimeout`, `requestAnimationFrame`, or `fetch` promises).
3. **Server-Side Rendering (SSR).**
4. **Errors thrown in the Error Boundary itself:** (Rather than its children).

#### How to catch Async / Event Handler errors in a Boundary anyway?

If you _want_ an API failure or an event handler crash to trigger your Error Boundary, you can use the `useErrorBoundary` hook from `react-error-boundary`:

```js
import { useErrorBoundary } from "react-error-boundary";

function UserProfile() {
  const { showBoundary } = useErrorBoundary();

  const handleSave = async () => {
    try {
      await saveUser();
    } catch (error) {
      // This forces the Error Boundary to catch the async error and show the fallback UI!
      showBoundary(error);
    }
  };

  return <button onClick={handleSave}>Save</button>;
}
```
