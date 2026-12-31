# 1. Error Boundaries in Micro Frontends

## Why Error Boundaries Are Critical

In a monolith:

```text
Component Crash
↓
Part of App Fails
```

In Micro Frontends:

```text
Checkout MFE Crash
↓
Entire Host App Crash
```

Without isolation, one team's deployment can impact every user.

Runtime observability guidance for micro-frontends specifically highlights using React Error Boundaries to isolate failures and capture errors with module attribution.

---

## Strategy 1: Boundary Around Each Remote MFE

```jsx
<AppShell>
  <ErrorBoundary mfe="Header">
    <HeaderMFE />
  </ErrorBoundary>

  <ErrorBoundary mfe="Cart">
    <CartMFE />
  </ErrorBoundary>

  <ErrorBoundary mfe="Checkout">
    <CheckoutMFE />
  </ErrorBoundary>
</AppShell>
```

Result:

```text
Checkout crashes
↓
Only Checkout replaced
↓
Rest of application works
```

---

## Production Error Boundary

```jsx
class MFEErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, errorInfo) {
    Sentry.captureException(error, {
      tags: {
        mfe: this.props.mfe,
      },

      extra: {
        errorInfo,
      },
    });
  }

  render() {
    if (this.state.hasError) {
      return <div>Service temporarily unavailable</div>;
    }

    return this.props.children;
  }
}
```

This gives:

```text
Error Isolation
MFE Attribution
Fallback UI
Production Monitoring
```

Frontend monitoring platforms frequently use error tracking, replay, tracing and module-level instrumentation to identify runtime failures.

---

## Advanced Fallback

```jsx
<ErrorBoundary>
  <Suspense fallback={<Loader />}>
    <CheckoutMFE />
  </Suspense>
</ErrorBoundary>
```

Handle:

```text
Render Failures
Network Failures
Remote Load Failures
```

independently.

---

