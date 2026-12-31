Error Boundaries are essential for building resilient React applications, particularly dashboards and large applications containing independently developed features.

The most important principle is:

**A failure in one part of the UI should not unnecessarily destroy the entire user experience.**

However, there is a senior-level distinction worth understanding:

An Error Boundary catches errors during React rendering and certain lifecycle operations. It does not automatically catch every JavaScript error or asynchronous failure.

Let's understand how to design a production-ready error-handling strategy.

# **1. Global vs feature-level Error Boundaries**

**Single global boundary**

**Application Error Boundary**

**Application fallback**

One uncaught descendant rendering error replaces the boundary's entire subtree.

**Feature-level boundaries**

**Application Error Boundary**

**Dashboard boundary**

Working

Revenue chart

Fallback

Analytics widget

Recent orders

**Profile boundary**

Working

Profile info

Activity

Preferences

The dashboard failure is contained; the profile remains available.

A global boundary is still important. It acts as a last-resort fallback if an error escapes more specific boundaries.

# **2. How Error Boundaries work internally**

React renders componentRendering successful?Commit UIFind nearest Error BoundarygetDerivedStateFromErrorRender fallback UIcomponentDidCatchLog error and componentstackOther application sectionscontinueYesNo

Two lifecycle methods are particularly important:

| Method                              | Responsibility                             |
| ----------------------------------- | ------------------------------------------ |
| `static getDerivedStateFromError()` | Update state to render fallback UI         |
| `componentDidCatch()`               | Log errors and component stack information |

# **3. Build a reusable Error Boundary**

React's traditional Error Boundary API is class-based.

```typescript
// shared/components/ErrorBoundary.tsx

import React from "react";

type Props = {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  onError?: (
    error: Error,
    info: React.ErrorInfo
  ) => void;
};

type State = {
  hasError: boolean;
};

export class ErrorBoundary extends React.Component<
  Props,
  State
> {
  state: State = {
    hasError: false
  };

  static getDerivedStateFromError(): State {
    return {
      hasError: true
    };
  }

  componentDidCatch(
    error: Error,
    info: React.ErrorInfo
  ) {
    this.props.onError?.(error, info);

    console.error("React rendering error:", error);
    console.error("Component stack:", info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div role="alert">
            Something went wrong.
          </div>
        )
      );
    }

    return this.props.children;
  }
}
```

This component provides:

- Error detection.
- Fallback rendering.
- Error logging.
- Reusable boundary behavior.
- Custom fallback support.

# **4. Where should you place Error Boundaries?**

Don't put a boundary around every individual component. That creates unnecessary complexity.

Choose boundaries around meaningful failure domains.

For example:

```typescript
function DashboardPage() {
  return (
    <AppLayout>
      <DashboardHeader />

      <ErrorBoundary
        fallback={<p>Dashboard unavailable</p>}
      >
        <DashboardContent />
      </ErrorBoundary>

      <ErrorBoundary
        fallback={<p>Unable to load analytics</p>}
      >
        <AnalyticsWidget />
      </ErrorBoundary>
    </AppLayout>
  );
}
```

Notice that the analytics widget has its own boundary. Its failure doesn't need to hide the rest of the dashboard.

A practical hierarchy:

| Boundary    | Purpose                                         |
| ----------- | ----------------------------------------------- |
| Application | Last-resort fallback                            |
| Route/page  | Isolate an entire page                          |
| Feature     | Isolate independent business functionality      |
| Widget      | Protect independently failing dashboard widgets |

# **5. Important: What Error Boundaries DON'T catch**

This is a frequently asked senior React interview question.

| Error scenario                              | Error Boundary catches it?              |
| ------------------------------------------- | --------------------------------------- |
| Error during component rendering            | Yes                                     |
| Error in constructor of descendant          | Yes                                     |
| Error in descendant lifecycle methods       | Yes                                     |
| Error inside event handler                  | No                                      |
| Error inside `setTimeout` callback          | No                                      |
| Rejected Promise in ordinary async callback | No                                      |
| Error inside the boundary itself            | No, not by itself                       |
| Server-side rendering error                 | No, not through client Error Boundaries |

For example, this error is not automatically caught:

```typescript
function SaveButton() {
  const handleSave = async () => {
    await saveData(); // Promise might reject
  };

  return (
    <button onClick={handleSave}>
      Save
    </button>
  );
}
```

Handle asynchronous failures explicitly:

```typescript
function SaveButton() {
  const [error, setError] = useState("");

  const handleSave = async () => {
    try {
      await saveData();
      setError("");
    } catch {
      setError("Unable to save data.");
    }
  };

  return (
    <>
      <button onClick={handleSave}>
        Save
      </button>

      {error && <p role="alert">{error}</p>}
    </>
  );
}
```

**Remember:** Error Boundaries handle rendering failures. API errors, validation errors and event-handler failures still need their own handling strategy.

# **6. Error Boundary with retry functionality**

A production fallback should give users a recovery option where recovery is possible.

Here is a reusable boundary with a reset button:

```typescript
import React from "react";

class ErrorBoundary extends React.Component {
  state = {
    hasError: false
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info.componentStack);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          <h3>Something went wrong</h3>

          <button onClick={this.handleRetry}>
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
```

The reset makes React attempt rendering again. It does not guarantee recovery: if the underlying error remains, the boundary will catch it again.

For production applications, consider a boundary implementation with `resetKeys` or an explicit reset mechanism, such as the `react-error-boundary` library.

# **7. Error Boundaries + Suspense + TanStack Query**

These three concepts solve different problems.

| Technology     | Responsibility                                   |
| -------------- | ------------------------------------------------ |
| Suspense       | Display fallback while supported work is pending |
| Error Boundary | Display fallback when rendering fails            |
| TanStack Query | Manage server data, loading, errors and caching  |

Consider a lazy-loaded analytics widget:

```typescript
const AnalyticsWidget = React.lazy(
  () => import("./AnalyticsWidget")
);

function Dashboard() {
  return (
    <ErrorBoundary
      fallback={<p>Analytics unavailable.</p>}
    >
      <React.Suspense
        fallback={<p>Loading analytics...</p>}
      >
        <AnalyticsWidget />
      </React.Suspense>
    </ErrorBoundary>
  );
}
```

Here:

- While the component is loading, Suspense displays its fallback.
- If loading the module fails and the error reaches React rendering, the Error Boundary displays its fallback.
- If the widget renders successfully, the normal UI appears.

For TanStack Query, configure `throwOnError` when you intentionally want query errors to reach an Error Boundary. Otherwise, handle query error states directly in the component.

# **8. Production monitoring strategy**

An Error Boundary should not only display a fallback. It should also help the engineering team understand what happened.

A monitoring service such as Sentry can capture:

- Error message and stack.
- Component stack.
- Application version.
- Browser or device information.
- Relevant route and release context.

For React Native, Firebase Crashlytics can help monitor application crashes and non-fatal errors.

Avoid sending passwords, authentication tokens, payment credentials or other sensitive information in error metadata.

A useful production monitoring flow:

Component ErrorError BoundaryRender FallbackMonitoring ServiceGroup and Track ErrorDeveloper InvestigatesFix and Release

# **9. Advanced senior-level scenarios**

These are especially useful when discussing real production applications.

**Scenario 1: A dashboard contains 10 widgets. One widget throws an error.**

Solution: Give independently recoverable widgets their own boundaries. Keep the dashboard shell and remaining widgets available.

**Scenario 2: An API returns HTTP 500. Will an Error Boundary catch it?**

Not automatically. Handle the error through the query or mutation lifecycle, or deliberately propagate it to an Error Boundary.

**Scenario 3: A lazy-loaded route fails to download its JavaScript chunk.**

Use a route-level boundary or a surrounding Error Boundary, provide retry/reload guidance, and monitor deployment-version mismatches.

**Scenario 4: The Error Boundary fallback itself throws an error.**

The same boundary cannot catch its own rendering failure. A parent boundary can provide another recovery layer.

**Scenario 5: The user clicks Retry, but the component fails again.**

Resetting boundary state alone doesn't fix the underlying problem. Retry the failed operation, invalidate stale data or reload the appropriate resource depending on the failure.

# **10. Production checklist**

- Global application-level Error Boundary.
- Route-level boundaries where appropriate.
- Feature-level boundaries for independent failure domains.
- Meaningful fallback UI.
- Retry or recovery functionality.
- API errors handled separately.
- Event-handler errors handled explicitly.
- Errors reported to monitoring.
- Sensitive information excluded from logs.
- Tests verify fallback and recovery behavior.

## **Final senior React interview answer**

"I implement layered Error Boundary strategies to isolate rendering failures. I use an application-level boundary as a last-resort fallback, with route-, feature- and widget-level boundaries where independent recovery is valuable. I distinguish rendering errors from asynchronous and API errors, which require their own handling. I also integrate production monitoring and provide meaningful recovery mechanisms so that one component failure doesn't unnecessarily interrupt the entire application."

**Key takeaway: Error Boundaries don't prevent failures. They contain rendering failures, preserve unaffected parts of the UI and give users a better recovery experience.**
