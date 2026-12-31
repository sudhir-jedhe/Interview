***componentDidCatchInHooks.md***

**No. There is currently no React Hook equivalent to `componentDidCatch()`.**

`componentDidCatch()` is only available in **Class Components** and is used for **Error Boundaries**.

### Class Component Example

```jsx id="d8w7q2"
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  componentDidCatch(error, errorInfo) {
    console.error(error, errorInfo);
    this.setState({ hasError: true });
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }

    return this.props.children;
  }
}
```

---

## Can Functional Components Be Error Boundaries?

**Not directly.**

There is no hook like:

```jsx id="f8q2t1"
// ❌ Does not exist
const [error, setError] = useComponentDidCatch();
```

React does not provide such a hook.

---

## Production Approach

Use a Class-based Error Boundary and wrap functional components with it.

```jsx id="h4s7p9"
<ErrorBoundary>
  <Dashboard />
</ErrorBoundary>
```

---

## Popular Alternative: `react-error-boundary`

The library provides a hook-friendly API for functional components.

```jsx id="u2k9m3"
import { ErrorBoundary } from "react-error-boundary";

function ErrorFallback() {
  return <div>Something went wrong.</div>;
}

function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Dashboard />
    </ErrorBoundary>
  );
}
```

This is commonly used in modern React applications.

---

## Important Limitation

Error Boundaries catch errors in:

✅ Rendering
✅ Lifecycle methods
✅ Constructors of child components

They do **not** catch:

❌ Event handler errors
❌ Async code (`setTimeout`, `fetch`, promises)
❌ Server-side rendering errors

For those cases, use `try/catch` or promise error handling.

---

## Interview Answer

> There is no Hook equivalent of `componentDidCatch` in React. Error boundaries can only be implemented using class components. In modern React applications, a common approach is to use a class-based Error Boundary or a library such as `react-error-boundary` to provide error handling around functional components.

Your notes are correct on the main point: **React does not currently provide a Hook equivalent of&#x20;**`componentDidCatch()`. A class component is still needed to implement an Error Boundary directly.

There are a few important senior-level details worth adding.

## **1. Improved Error Boundary implementation**

```javascript
import React from "react";

class ErrorBoundary extends React.Component {
  state = {
    hasError: false,
  };

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, errorInfo) {
    // Send error details to monitoring service
    console.error("Application error:", error);
    console.error("Component stack:", errorInfo.componentStack);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          <h2>Something went wrong.</h2>
          <button onClick={this.handleRetry}>
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

**Important distinction:**

| Method                       | Responsibility                         |
| ---------------------------- | -------------------------------------- |
| `getDerivedStateFromError()` | Updates state to display fallback UI   |
| `componentDidCatch()`        | Logs error details and component stack |

The retry button above resets the boundary state, but it does not automatically fix the underlying error. If the child continues to throw, the fallback will appear again.

## **2. Important limitations**

Error Boundaries generally catch errors in:

- Rendering descendant components.
- Constructors of descendant components.
- Lifecycle methods of descendant components.

They do not catch errors in:

- Event handlers.
- Asynchronous callbacks such as `setTimeout`.
- Promise rejections.
- Errors thrown by the Error Boundary itself.
- Server-side rendering.

For asynchronous operations, handle errors explicitly:

```javascript
async function handleSave() {
  try {
    await saveData();
  } catch (error) {
    setError(error.message);
  }
}
```

For event handlers:

```javascript
function handleClick() {
  try {
    performAction();
  } catch (error) {
    setError(error.message);
  }
}
```

## **3. Using&#x20;**`react-error-boundary`

The library react-error-boundary provides a convenient API for functional React applications.

```javascript
import {
  ErrorBoundary,
} from "react-error-boundary";

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert">
      <p>Something went wrong.</p>
      <pre>{error.message}</pre>

      <button onClick={resetErrorBoundary}>
        Retry
      </button>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={(error, info) => {
        console.error(error, info);
      }}
    >
      <Dashboard />
    </ErrorBoundary>
  );
}
```

## **4. Senior React interview scenarios**

| Scenario                     | Recommended approach                                              |
| ---------------------------- | ----------------------------------------------------------------- |
| A dashboard widget crashes   | Wrap widgets in separate Error Boundaries                         |
| Entire application crashes   | Add a root-level Error Boundary                                   |
| API request fails            | Handle with `try/catch` or data-fetching library                  |
| Button click throws an error | Handle inside the event handler                                   |
| Lazy-loaded component fails  | Use Error Boundary around Suspense                                |
| User clicks Retry            | Reset boundary and, if needed, reset the failed component's state |
| Error needs monitoring       | Log through `componentDidCatch` or library `onError`              |

### **Example: Error Boundary with Suspense**

```javascript
<ErrorBoundary FallbackComponent={ErrorFallback}>
  <React.Suspense fallback={<p>Loading dashboard...</p>}>
    <Dashboard />
  </React.Suspense>
</ErrorBoundary>
```

Suspense handles the loading state; the Error Boundary handles rendering errors.

## **5. Interview questions to prepare**

1. Why doesn't React provide a `useComponentDidCatch` Hook?
2. Difference between `getDerivedStateFromError` and `componentDidCatch`?
3. Can Error Boundaries catch API errors?
4. Can an Error Boundary catch errors in its own component?
5. Why should we use multiple Error Boundaries instead of one global boundary?
6. How would you reset an Error Boundary after an API failure?
7. Can Error Boundaries catch errors from React event handlers?
8. How do Error Boundaries work with `React.lazy()` and Suspense?

**Senior-level interview answer:**

> React does not provide a Hook equivalent of `componentDidCatch`. Error Boundaries are implemented using class components. `getDerivedStateFromError` updates state to render fallback UI, while `componentDidCatch` is used for logging error details. In functional React applications, I can use a class-based Error Boundary or a library such as `react-error-boundary`. I would also use boundaries at appropriate component levels so that one failing dashboard widget does not bring down the entire application.
>
> # **Senior React Interview: Error Boundaries**

## **1. Why doesn't React provide a&#x20;**`useComponentDidCatch`**&#x20;Hook?**

React does not currently provide a Hook equivalent to `componentDidCatch()`.

Error Boundaries are part of React's error-handling mechanism. They need to catch errors during rendering and update the component tree to display fallback UI.

React currently requires a class component to implement an Error Boundary directly.

**Example:**

```javascript
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info);
  }

  render() {
    return this.state.hasError
      ? <h2>Something went wrong.</h2>
      : this.props.children;
  }
}
```

Functional components can still be protected by an Error Boundary.

**Interview point:** Hooks can manage state and effects, but React has not exposed a Hook for implementing Error Boundaries.

## **2. Difference between&#x20;**`getDerivedStateFromError`**&#x20;and&#x20;**`componentDidCatch`**?**

Both methods belong to class-based Error Boundaries, but they have different responsibilities.

| Feature               | getDerivedStateFromError | componentDidCatch         |
| --------------------- | ------------------------ | ------------------------- |
| Purpose               | Update state             | Log errors                |
| Parameters            | Error                    | Error and errorInfo       |
| Static method         | Yes                      | No                        |
| Can access `this`?    | No                       | Yes                       |
| Used for fallback UI? | Yes                      | Usually not directly      |
| Error details         | Error object             | Error and component stack |

**Example:**

```javascript
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error:", error);
    console.error("Component stack:", errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return <h2>Something went wrong!</h2>;
    }

    return this.props.children;
  }
}
```

**Remember:**

- `getDerivedStateFromError()` determines what UI should be displayed.
- `componentDidCatch()` is useful for reporting and logging the error.

## **3. Can Error Boundaries catch API errors?**

**Not automatically.** It depends on how the API error is handled.

Consider:

```javascript
useEffect(() => {
  fetch("/api/users")
    .then(response => response.json())
    .then(data => setUsers(data))
    .catch(error => {
      console.error(error);
    });
}, []);
```

The error is handled inside `.catch()`. The Error Boundary will not automatically receive it.

### **Approach 1: Handle API errors locally**

```javascript
function Users() {
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/users")
      .then(response => {
        if (!response.ok) {
          throw new Error("API request failed");
        }

        return response.json();
      })
      .catch(setError);
  }, []);

  if (error) {
    return <p>{error.message}</p>;
  }

  return <div>Users loaded</div>;
}
```

### **Approach 2: Forward the error to an Error Boundary**

```javascript
function Users() {
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/users")
      .then(response => {
        if (!response.ok) {
          throw new Error("API failed");
        }

        return response.json();
      })
      .catch(setError);
  }, []);

  if (error) {
    throw error;
  }

  return <div>Users loaded</div>;
}
```

The error is now thrown during rendering, where the nearest Error Boundary can catch it.

**Senior-level point:** Expected API failures, such as validation errors or an empty response, should generally be handled locally. Error Boundaries are better suited to unexpected rendering failures.

## **4. Can an Error Boundary catch errors in its own component?**

**No.**

An Error Boundary cannot catch errors thrown by itself.

It catches errors in its descendant component tree.

```javascript
<ErrorBoundary>
  <Dashboard />
</ErrorBoundary>
```

If `Dashboard` throws during rendering, the Error Boundary can catch it.

But if the Error Boundary's own `render()` method throws, it cannot catch that error itself. A higher-level Error Boundary may catch it.

**Error Boundary hierarchy**

**Root Error Boundary**

**Dashboard Error Boundary**

**Dashboard component throws**

Dashboard Error Boundary catches the error.

## **5. Why should we use multiple Error Boundaries instead of one global boundary?**

Imagine an enterprise dashboard with multiple independent sections:

- User Profile
- Transaction History
- Analytics
- Notifications

If Analytics crashes, we don't necessarily want the entire dashboard to disappear.

Use separate Error Boundaries:

```javascript
function Dashboard() {
  return (
    <>
      <ErrorBoundary>
        <UserProfile />
      </ErrorBoundary>

      <ErrorBoundary>
        <TransactionHistory />
      </ErrorBoundary>

      <ErrorBoundary>
        <Analytics />
      </ErrorBoundary>

      <ErrorBoundary>
        <Notifications />
      </ErrorBoundary>
    </>
  );
}
```

**Advantages:**

1. Isolates component failures.
2. Preserves unaffected sections.
3. Provides section-specific fallback UI.
4. Makes debugging easier.
5. Improves application resilience.

A root-level boundary is still useful as a final safety net.

## **6. How would you reset an Error Boundary after an API failure?**

Use a reset mechanism to allow the failed component to render again.

With `react-error-boundary`:

```javascript
import {
  ErrorBoundary,
} from "react-error-boundary";

function ErrorFallback({
  error,
  resetErrorBoundary,
}) {
  return (
    <div role="alert">
      <p>{error.message}</p>

      <button onClick={resetErrorBoundary}>
        Retry
      </button>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
    >
      <Dashboard />
    </ErrorBoundary>
  );
}
```

When the user clicks Retry, the boundary resets and attempts to render its children again.

**Important:** Resetting the boundary does not automatically retry an API request. The component must initiate the request again, or its data-fetching mechanism must be configured to retry.

You can also reset when a relevant value changes:

```javascript
<ErrorBoundary
  FallbackComponent={ErrorFallback}
  resetKeys={[userId]}
>
  <UserDashboard userId={userId} />
</ErrorBoundary>
```

When `userId` changes, the boundary resets.

## **7. Can Error Boundaries catch errors from React event handlers?**

**No.**

Consider:

```javascript
function Dashboard() {
  const handleClick = () => {
    throw new Error("Button failed");
  };

  return (
    <button onClick={handleClick}>
      Click Me
    </button>
  );
}
```

An Error Boundary does not catch this event-handler error.

Handle it explicitly:

```javascript
function Dashboard() {
  const [error, setError] = useState(null);

  const handleClick = () => {
    try {
      throw new Error("Button failed");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <>
      <button onClick={handleClick}>
        Click Me
      </button>

      {error && <p role="alert">{error}</p>}
    </>
  );
}
```

For asynchronous event handlers:

```javascript
async function handleSubmit() {
  try {
    await saveData();
  } catch (error) {
    setError(error.message);
  }
}
```

**Interview point:** Error Boundaries catch descendant rendering and lifecycle errors, not ordinary event-handler or asynchronous errors.

## **8. How do Error Boundaries work with&#x20;**`React.lazy()`**&#x20;and Suspense?**

`React.lazy()` loads a component dynamically.

`Suspense` handles the loading state, while an Error Boundary handles a failed lazy import.

```javascript
import React, { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

const Dashboard = React.lazy(
  () => import("./Dashboard")
);

function App() {
  return (
    <ErrorBoundary
      FallbackComponent={({ resetErrorBoundary }) => (
        <div role="alert">
          <p>Unable to load dashboard.</p>
          <button onClick={resetErrorBoundary}>
            Retry
          </button>
        </div>
      )}
    >
      <Suspense fallback={<h2>Loading...</h2>}>
        <Dashboard />
      </Suspense>
    </ErrorBoundary>
  );
}
```

**Execution flow:**

**React.lazy() starts loading**

Success

**Component loads**

Suspense stops showing its fallback and the component renders.

Failure

**Import rejects**

The Error Boundary displays its fallback UI.

Important distinction:

- Suspense handles pending loading.
- Error Boundary handles rendering errors, including rejected lazy imports.
- Resetting an Error Boundary does not guarantee a failed dynamic import will be fetched successfully again. Browser and bundler module-loading caches can affect retries.

## **Final interview revision**

| Question                    | Short answer                                              |
| --------------------------- | --------------------------------------------------------- |
| Hook equivalent?            | No direct Hook exists.                                    |
| `getDerivedStateFromError`? | Updates fallback state.                                   |
| `componentDidCatch`?        | Logs error information.                                   |
| API errors?                 | Not automatically; explicitly forward if needed.          |
| Own errors?                 | Cannot catch its own errors.                              |
| Multiple boundaries?        | Isolate failures.                                         |
| Reset?                      | Reset boundary and retry failed operation.                |
| Event-handler errors?       | No; use try/catch.                                        |
| Lazy + Suspense?            | Suspense handles loading; Error Boundary handles failure. |

**Strong senior-level interview answer:**

"Error Boundaries provide fault isolation in React. I use them around critical application sections and at the root level. `getDerivedStateFromError` updates the fallback UI, while `componentDidCatch` reports the error. API and event-handler failures are handled explicitly unless intentionally forwarded into the rendering tree. For lazy-loaded components, Suspense handles loading and Error Boundaries handle failed imports. I also design retry behavior carefully because resetting the boundary alone doesn't guarantee the underlying operation will succeed."
