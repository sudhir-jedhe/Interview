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

## **8. How do Error Boundaries work with **`React.lazy()`** and Suspense?**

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
