# **4. Remote Failure Handling and Rollback**

High priority

Imagine Payments remote becomes unavailable while a customer is using the banking application.

Should the entire banking application crash?

Absolutely not.

The goal is to isolate the failure.

## **4.1 Types of remote failures**

| Failure              | Example                               |
| -------------------- | ------------------------------------- |
| Remote entry failure | `remoteEntry.js` returns 404          |
| Chunk failure        | Required JavaScript chunk cannot load |
| Runtime error        | React component throws                |
| API failure          | Payments API returns 500              |
| Timeout              | Remote takes too long to load         |
| Dependency failure   | Incompatible shared dependency        |

## **4.2 Implement Error Boundary**

```typescript
class RemoteErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    // Send error to monitoring
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          Payments is temporarily unavailable.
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
  <React.Suspense fallback={<p>Loading Payments...</p>}>
    <PaymentsApp />
  </React.Suspense>
</RemoteErrorBoundary>
```

Remember:

- Suspense handles supported pending work.
- Error Boundary handles descendant rendering errors.
- A rejected remote import needs error handling.
- A timeout needs an explicit loading strategy.

## **4.3 How do you handle retries?**

A production remote loader should consider:

- Maximum retry count.
- Exponential backoff.
- Network failure detection.
- Timeout handling.
- Avoiding infinite retries.
- Version-aware recovery.
- Monitoring and user feedback.

Don't blindly retry payment submissions. A payment may have succeeded on the backend even if the browser timed out. Use idempotency keys and transaction-status reconciliation.

## **4.4 How do you roll back a broken remote?**

Scenario:

Accounts v2 has a production issue.

The previous working version was v1.

I would:

1. Identify the failing remote version.
2. Stop further rollout.
3. Change the runtime manifest back to v1.
4. Keep old versioned assets available.
5. Verify Shell and remote integration.
6. Monitor recovery.
7. Investigate the issue before releasing again.

**Remote rollback**

Accounts v1

Stable

Accounts v2

Failure

Update runtime manifest

**Shell loads stable Accounts v1**

Recovered

**Important:** Already-open browser tabs may have loaded or cached the failed remote. Manifest rollback primarily helps new loads; existing sessions may require a controlled reload or recovery mechanism.

