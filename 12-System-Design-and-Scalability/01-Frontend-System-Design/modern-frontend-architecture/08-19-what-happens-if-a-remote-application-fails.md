# **19. What happens if a remote application fails?**

Suppose the Accounts remote is unavailable.

Should the entire banking application crash?

Absolutely not.

Use:

- React Error Boundaries.
- Remote loading fallbacks.
- Timeouts and retry policies.
- Health checks.
- Monitoring and alerting.
- A fallback page for unavailable features.

Example:

```typescript
class RemoteErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          Accounts service is temporarily unavailable.
        </div>
      );
    }

    return this.props.children;
  }
}
```

Usage:

```typescript
<RemoteErrorBoundary>
  <Suspense fallback={<p>Loading accounts...</p>}>
    <AccountsPage />
  </Suspense>
</RemoteErrorBoundary>
```

Note: This handles rendering errors, but it does not by itself implement network timeouts or remote-loading retries. Those need to be designed separately.

For a banking application, never display fabricated account data as a fallback. Show a clear unavailable state.

