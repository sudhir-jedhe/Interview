# **Frontend Error Boundaries & Resilience — Senior React Interview Notes**

Your cheat sheet is fundamentally correct. The most important senior-level concept is:

**An Error Boundary provides UI failure isolation, not complete application failure protection.**

A resilient frontend needs multiple layers: Error Boundaries, API error handling, async error handling, retry policies, state recovery, monitoring, and graceful degradation.

Let's strengthen the concepts with implementation and real-world scenarios.

## **1. How Error Boundaries work**

**React component tree**

Application renders normally

**Child component throws during rendering**

Example: DashboardWidget throws an exception

**Nearest Error Boundary catches it**

Updates its error state

**Failed widget**

Fallback UI

**Other widgets**

Continue working

Two important lifecycle methods:

| Method                     | Responsibility                        |
| -------------------------- | ------------------------------------- |
| `getDerivedStateFromError` | Updates state to display fallback UI  |
| `componentDidCatch`        | Reports the error and component stack |

Error Boundaries are still implemented using class components in React's built-in API.

## **2. Complete TypeScript implementation**

```typescript
import React from "react";

type Props = {
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

type State = {
  hasError: boolean;
};

class ErrorBoundary extends React.Component<Props, State> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(
    error: Error,
    errorInfo: React.ErrorInfo
  ) {
    console.error("Component failure:", error);

    // Example:
    // Sentry.captureException(error, {
    //   extra: {
    //     componentStack: errorInfo.componentStack,
    //   },
    // });
  }

  resetError = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div role="alert">
            <p>Something went wrong.</p>
            <button onClick={this.resetError}>
              Try Again
            </button>
          </div>
        )
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

**Important limitation:** This reset method only resets the boundary's error state. It does not automatically fix the underlying problem.

If the child throws again during rendering, the fallback will appear again. Recovery may require refetching data, resetting child state, or changing the input that caused the failure.

## **3. Boundary hierarchy: where should you place them?**

Consider a financial dashboard containing:

- Account summary
- Portfolio chart
- Recent transactions
- Market news
- Notifications

A single dashboard boundary means one widget's rendering failure can hide the entire dashboard.

A better design:

```typescript
function Dashboard() {
  return (
    <AppLayout>
      <ErrorBoundary fallback={<p>Account summary unavailable</p>}>
        <AccountSummary />
      </ErrorBoundary>

      <ErrorBoundary fallback={<p>Portfolio chart unavailable</p>}>
        <PortfolioChart />
      </ErrorBoundary>

      <ErrorBoundary fallback={<p>Transactions unavailable</p>}>
        <RecentTransactions />
      </ErrorBoundary>

      <ErrorBoundary fallback={<p>Market news unavailable</p>}>
        <MarketNews />
      </ErrorBoundary>
    </AppLayout>
  );
}
```

**Example: partial dashboard failure**

**Account summary**

# **Available**

**Portfolio chart**

**Unavailable**

Retry loading chart

**Transactions**

# **Available**

**Market news**

# **Available**

Partial availability

**Senior-level principle:** Boundary placement should follow failure domains, not simply component hierarchy.

For example:

- Application boundary: last-resort fallback.
- Route boundary: isolate a route.
- Widget boundary: isolate independent dashboard widgets.
- Critical workflow boundary: protect checkout or payment UI.

Avoid creating a boundary around every tiny component. Excessive boundaries make recovery and monitoring harder to manage.

## **4. What Error Boundaries don't catch**

This is one of the most frequently tested React interview topics.

| Error source                   | Caught by Error Boundary? | Correct handling            |
| ------------------------------ | ------------------------- | --------------------------- |
| Render exception               | Yes                       | Error Boundary              |
| Lifecycle exception            | Yes                       | Error Boundary              |
| Constructor exception in child | Yes                       | Error Boundary              |
| `onClick` exception            | No                        | `try/catch`                 |
| Promise rejection              | No, automatically         | `catch`                     |
| `setTimeout` exception         | No                        | `try/catch` inside callback |
| SSR rendering error            | No                        | Server-side error handling  |
| Error inside boundary itself   | No                        | Parent boundary             |

One important nuance: React can catch errors thrown by a descendant's rendering work, but an error thrown in an event handler or arbitrary asynchronous callback is outside the boundary's automatic capture mechanism.

### **Handling asynchronous errors**

```typescript
function SaveButton() {
  const [error, setError] = React.useState<string | null>(null);

  async function handleSave() {
    try {
      setError(null);

      await saveData();

    } catch (err) {
      setError("Unable to save your changes.");
    }
  }

  return (
    <div>
      <button onClick={handleSave}>
        Save
      </button>

      {error && <p role="alert">{error}</p>}
    </div>
  );
}
```

### **What if an async error should reach an Error Boundary?**

You can explicitly store the error and throw it during rendering:

```typescript
function DataLoader() {
  const [error, setError] = React.useState<Error | null>(null);

  React.useEffect(() => {
    fetchData().catch((err) => {
      setError(err instanceof Error ? err : new Error("Request failed"));
    });
  }, []);

  if (error) {
    throw error;
  }

  return <div>Data loaded</div>;
}
```

Now the error is thrown during rendering and can be caught by the nearest boundary.

For production applications, a server-state library such as TanStack Query can also integrate query errors with Error Boundaries using its error-boundary options.

## **5. Retry and recovery patterns**

There are three different recovery operations that developers often confuse.

| Operation         | What it does                          |
| ----------------- | ------------------------------------- |
| Reset boundary    | Allows failed UI to render again      |
| Refetch data      | Requests fresh server data            |
| Remount component | Recreates component state and effects |

A useful pattern is to combine boundary reset with data refetch.

For example, with `react-error-boundary`:

```typescript
import {
  ErrorBoundary,
} from "react-error-boundary";

function Portfolio() {
  return (
    <ErrorBoundary
      fallbackRender={({ resetErrorBoundary }) => (
        <div role="alert">
          <p>Unable to display portfolio.</p>

          <button onClick={resetErrorBoundary}>
            Try Again
          </button>
        </div>
      )}
      onReset={() => {
        // Reset relevant query/cache state here.
      }}
    >
      <PortfolioChart />
    </ErrorBoundary>
  );
}
```

If you use TanStack Query, resetting the query error state and refetching the failed query are separate concerns. Coordinate them through its error-reset integration rather than assuming the boundary reset alone will retry the request.

**Retry rules:**

- Retry transient network errors selectively.
- Use exponential backoff with jitter for automatic retries.
- Do not retry validation or authorization errors blindly.
- Avoid unlimited retries.
- Prevent duplicate mutations, particularly payments and order creation.
- Provide a manual retry option when appropriate.

## **6. Graceful degradation**

Graceful degradation means preserving essential functionality when optional functionality fails.

Examples:

| Feature failure           | Degraded experience                  |
| ------------------------- | ------------------------------------ |
| Chart library fails       | Show a summary table                 |
| Avatar image fails        | Show initials                        |
| Recommendations API fails | Hide recommendations                 |
| Notifications API fails   | Keep the rest of dashboard available |
| Search suggestions fail   | Allow normal search submission       |
| Analytics widget fails    | Keep core workflow working           |

A useful architecture:

```plaintext
Application
 ├── Critical workflow
 │    ├── Authentication
 │    └── Main transaction
 │
 ├── Important features
 │    ├── Account summary
 │    └── Transaction history
 │
 └── Optional features
      ├── Recommendations
      ├── Market news
      └── Analytics
```

Not all failures deserve the same response. A failed payment confirmation is much more serious than a failed recommendation widget.

## **7. Error monitoring and observability**

Logging only `error.message` is insufficient for production debugging.

Capture useful diagnostic context:

```typescript
componentDidCatch(error, errorInfo) {
  Sentry.captureException(error, {
    tags: {
      feature: "portfolio",
    },
    extra: {
      componentStack: errorInfo.componentStack,
    },
  });
}
```

A useful production error event includes:

- Error name and message.
- Component stack.
- Application version/build ID.
- Route.
- Browser and device information.
- Release/environment.
- Correlation or trace ID, where available.
- Relevant feature flag state.
- Timestamp.

Avoid collecting access tokens, passwords, payment details, or other sensitive user data.

Useful monitoring options include Sentry, Datadog, and New Relic.

## **8. Error Boundary vs other error-handling mechanisms**

| Mechanism            | Primary responsibility             |
| -------------------- | ---------------------------------- |
| Error Boundary       | React rendering failures           |
| `try/catch`          | Synchronous and awaited operations |
| Promise `.catch()`   | Promise rejections                 |
| API interceptor      | Centralized HTTP error handling    |
| TanStack Query       | Server-state errors and retries    |
| `window.onerror`     | Global uncaught synchronous errors |
| `unhandledrejection` | Unhandled Promise rejections       |
| Monitoring SDK       | Error reporting and diagnostics    |

Remember: global error handlers are useful for reporting, but they are not a replacement for local error handling or Error Boundaries.

## **9. Senior-level interview scenarios**

Try answering these before looking at the suggested direction.

**Interview practice**

10/10 answers revealed

**1. A dashboard contains 10 widgets. One widget throws during rendering. How do you prevent the entire dashboard from disappearing?**

Hide answer

Use widget-level Error Boundaries for independent failure domains, plus a route-level and application-level fallback. Keep shared layout outside individual widget boundaries.

**2. An API request fails inside useEffect. Why doesn't the Error Boundary catch it?**

Hide answer

The rejection occurs asynchronously, outside React's rendering/lifecycle error capture. Catch it, store the error in state, and either render an error state or throw it during a subsequent render.

**3. A user clicks Try Again, but the component crashes immediately. Why?**

Hide answer

Resetting the boundary does not fix the underlying failure. Reset relevant state, refetch data, correct the invalid input, or remount the component as appropriate.

**4. A payment component crashes after the user submits a payment. Should the user retry immediately?**

Hide answer

No. The payment outcome may be unknown. Check the operation status using an idempotency key or server-side operation ID before allowing another submission.

**5. Your Error Boundary fallback also throws an error. What happens?**

Hide answer

The same boundary cannot catch its own fallback failure. An ancestor boundary must provide another layer of protection.

**6. How would you handle an error in a lazy-loaded route?**

Hide answer

Use a route-level Error Boundary around the lazy component, provide a meaningful fallback, and offer a controlled retry or navigation path.

**7. How do you prevent monitoring from receiving duplicate error events?**

Hide answer

Use stable event identifiers where possible, deduplicate repeated reports, distinguish releases and affected sessions, and avoid reporting the same exception at multiple layers.

**8. A chart fails but its underlying API data is available. What is the best fallback?**

Hide answer

Preserve the data and show an accessible table or summary instead of losing the entire feature.

**9. A feature flag disables a widget after repeated failures. Is that sufficient?**

Hide answer

No. Add monitoring, rollout controls, safe defaults, auditability and a fallback. Feature flags should not replace backend authorization or error handling.

**10. How do you test an Error Boundary?**

Hide answer

Create a component that throws during rendering, render it inside the boundary, assert that fallback UI appears, and test reset/recovery. Also test that sibling widgets remain available.

## **10. Practical implementation checklist**

- Application-level last-resort Error Boundary.
- Route-level boundaries.
- Widget-level boundaries for independent features.
- Meaningful fallback UI.
- Retry and reset strategy.
- Async and event-handler error handling.
- API error normalization.
- Monitoring with component stacks and release information.
- No sensitive data in logs.
- Tests for rendering failures and recovery.
- Graceful degradation for optional features.
- Feature flags for controlled feature shutdown.

**Final senior-level takeaway:**

Error Boundaries protect the React component tree. Frontend resilience protects the user journey.

A mature frontend architecture doesn't just ask, "How do we catch this error?" It asks, "If this feature fails, which other features must continue working, what does the user see, and how do we safely recover?"
