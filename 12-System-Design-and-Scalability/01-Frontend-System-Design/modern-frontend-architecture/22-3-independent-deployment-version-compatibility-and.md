# **3. Independent deployment, version compatibility and remote failure**

This is where the architecture becomes enterprise-grade.

## **3.1 How does independent deployment work?**

Imagine three teams:

| Team   | Application | Deployment  |
| ------ | ----------- | ----------- |
| Team A | Shell       | Independent |
| Team B | Accounts    | Independent |
| Team C | Payments    | Independent |

Accounts team fixes an account statement bug.

Should Shell and Payments need to be rebuilt and deployed?

**No, not necessarily.**

The Accounts team can:

1. Build its remote.
2. Run its tests.
3. Deploy the new version.
4. Publish its remote entry or manifest.
5. Run integration smoke tests.
6. Monitor the deployment.

The Shell can continue using its existing build, provided the new Accounts remote is compatible with the Shell's contracts.

### **Deployment architecture**

**Accounts pipeline**

Build · Test · Deploy

**Payments pipeline**

Build · Test · Deploy

**Accounts CDN**

v2.1

**Payments CDN**

v1.4

**Runtime configuration / remote manifest**

Approved remote versions and URLs

**Shell loads the configured remotes**

## **3.2 How do you prevent version compatibility issues?**

Consider this scenario:

- Shell was built against Accounts v1.
- Accounts team deploys v2.
- Accounts v2 changes the exposed component interface.

Old Shell:

```typescript
<AccountsApp
  customerId="C101"
/>
```

New Accounts remote expects:

```typescript
<AccountsApp
  userId="C101"
  accountType="SAVINGS"
/>
```

Now the Shell and Accounts remote have incompatible contracts.

This is called a **version compatibility problem**.

### **My approach: versioned contracts**

I would create a shared package:

```plaintext
packages/
  contracts/
    src/
      accounts.ts
      payments.ts
      auth.ts
```

Example:

```typescript
export type AccountsAppProps = {
  customerId: string;
  selectedAccountId?: string | null;
  onAccountSelect: (accountId: string) => void;
};
```

Both the Shell and Accounts remote consume the same contract.

### **Compatibility rules**

| Change                         | Compatibility                  |
| ------------------------------ | ------------------------------ |
| Add optional prop              | Usually backward compatible    |
| Add a new optional API field   | Usually backward compatible    |
| Rename required prop           | Breaking                       |
| Remove existing exposed module | Breaking                       |
| Change event payload structure | Potentially breaking           |
| Change required React version  | Requires compatibility testing |

I would use semantic versioning for shared contracts:

```plaintext
1.0.0 → Initial contract
1.1.0 → Backward-compatible additions
2.0.0 → Breaking changes
```

### **Use an expand-and-contract migration**

Suppose we need to rename `customerId` to `userId`.

Don't remove the old prop immediately.

**Release 1:**

```typescript
type AccountsProps = {
  customerId?: string;
  userId?: string;
};
```

The remote supports both.

**Release 2:**

Update Shell to use `userId`.

**Release 3:**

Remove `customerId` after all consumers have migrated.

This allows teams to deploy independently without requiring a synchronized release.

## **3.3 How do you handle React version conflicts?**

Example:

```plaintext
Shell     → React 18
Accounts  → React 18
Payments  → React 19
```

My approach:

1. Maintain an approved dependency compatibility matrix.
2. Use `singleton` for React and React DOM when sharing is required.
3. Set `requiredVersion` explicitly.
4. Use `strictVersion` where an incompatible version should fail fast.
5. Test all supported host/remote combinations.
6. Upgrade React through a coordinated compatibility process.

Example:

```javascript
shared: {
  react: {
    singleton: true,
    requiredVersion: "^18.3.0",
    strictVersion: true
  },

  "react-dom": {
    singleton: true,
    requiredVersion: "^18.3.0",
    strictVersion: true
  }
}
```

Don't assume that setting `singleton: true` automatically solves incompatible React versions.

## **3.4 How do you avoid breaking existing users during deployment?**

This is a particularly good senior-level scenario.

Imagine:

1. User opens Shell v1.
2. Shell loads Accounts v1.
3. Accounts team deploys v2.
4. The browser has cached the old Shell.
5. The old Shell attempts to load a newly published remote entry.

This can produce version-skew problems.

### **My solution: immutable, versioned deployments**

Use version-specific paths:

```plaintext
/accounts/releases/1.0/remoteEntry.js
/accounts/releases/2.0/remoteEntry.js
```

Avoid overwriting old JavaScript chunks.

A release process should:

1. Upload all new versioned assets.
2. Verify that all assets are available.
3. Publish the new remote entry or manifest.
4. Update runtime configuration.
5. Keep previous releases available.
6. Roll back configuration if the new version fails.

### **Caching strategy**

| Asset                   | Recommended approach                       |
| ----------------------- | ------------------------------------------ |
| Versioned JS/CSS chunks | Long-lived immutable cache                 |
| Remote manifest         | Revalidate or short-lived cache            |
| Remote entry            | Revalidate or controlled short-lived cache |
| Runtime configuration   | Short-lived cache with controlled updates  |

For example:

```http
Cache-Control: public, max-age=31536000, immutable
```

For versioned JavaScript chunks.

For a runtime manifest:

```http
Cache-Control: no-cache
ETag: "release-2.1"
```

This permits revalidation while retaining cached data when unchanged.

**Senior point:** Deployment safety depends on both version management and cache invalidation. A correct deployment can still fail if an old Shell references assets that have already been deleted.

## **3.5 What happens when a remote application fails?**

Consider three scenarios:

**Scenario A: remoteEntry.js is unavailable**

The browser cannot initialize the remote container.

**Scenario B: remoteEntry.js loads but a chunk fails**

The container exists, but the requested exposed module cannot be fully loaded.

**Scenario C: remote loads, but React component crashes**

The remote module was successfully loaded, but rendering fails.

Each failure requires a different handling strategy.

| Failure                        | Handling                            |
| ------------------------------ | ----------------------------------- |
| Remote entry network failure   | Loader timeout, fallback and alert  |
| Missing exposed module         | Compatibility error and monitoring  |
| Chunk download failure         | Controlled retry or reload strategy |
| React rendering error          | Error Boundary                      |
| API error                      | Feature-level error state           |
| Authentication expiry          | Central session recovery            |
| Incompatible shared dependency | Fail fast and rollback              |

### **Implement a remote error boundary**

```typescript
import React from "react";

class RemoteBoundary extends React.Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    // Send sanitized error to monitoring
  }

  render() {
    if (this.state.failed) {
      return (
        <section role="alert">
          <h3>Module unavailable</h3>
          <p>Please try again later.</p>
        </section>
      );
    }

    return this.props.children;
  }
}
```

### **Add timeout and retry around remote loading**

A common mistake is assuming `Suspense` handles network timeouts.

It doesn't provide a timeout policy by itself.

A remote loader should:

- Start the remote import.
- Enforce a loading deadline.
- Retry only when appropriate.
- Avoid infinite retries.
- Report failures to monitoring.
- Show a feature-level fallback.

Example of a simplified timeout wrapper:

```typescript
function withTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number
): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => {
      setTimeout(() => {
        reject(new Error("Remote loading timed out"));
      }, timeoutMs);
    })
  ]);
}
```

Usage:

```typescript
const AccountsApp = React.lazy(() =>
  withTimeout(
    import("accounts/AccountsApp"),
    10000
  )
);
```

This demonstrates the timeout concept. For production, also handle late promise resolution, retry backoff, chunk caching, cancellation limitations and recovery from stale remote URLs.

### **Important distinction: Error Boundary vs Suspense**

| Suspense                                            | Error Boundary                                 |
| --------------------------------------------------- | ---------------------------------------------- |
| Handles loading states for supported suspended work | Handles descendant rendering errors            |
| Shows fallback while waiting                        | Shows fallback after a caught error            |
| Does not provide automatic retry                    | Does not automatically recover from all errors |
| Used with `React.lazy`                              | Used around remote component trees             |

Both should be used together.

## **3.6 How do you monitor remote application failures?**

I would introduce centralized frontend observability.

For each remote, monitor:

| Metric                  | Example                      |
| ----------------------- | ---------------------------- |
| Remote loading success  | Accounts loaded successfully |
| Remote loading duration | Time to load Accounts        |
| Remote failure rate     | Payments loading failures    |
| JavaScript errors       | Runtime exceptions           |
| API errors              | Payment API failures         |
| User experience         | LCP, INP, CLS                |
| Release version         | Shell v1 + Accounts v2       |

Include metadata such as:

```typescript
type RemoteTelemetry = {
  remoteName: string;
  remoteVersion: string;
  shellVersion: string;
  errorType: string;
  route: string;
  correlationId?: string;
};
```

Send this to a monitoring platform such as Sentry or an OpenTelemetry-based observability system.

Never include authentication tokens, passwords, full account numbers or sensitive transaction data.

## **3.7 How would you test deployment compatibility?**

Suppose we have:

- Shell v1.
- Accounts v1 and v2.
- Payments v1.

Before promoting Accounts v2, I would test the supported combinations.

| Shell | Accounts | Payments | Expected                      |
| ----- | -------- | -------- | ----------------------------- |
| v1    | v1       | v1       | Supported                     |
| v1    | v2       | v1       | Must pass compatibility tests |
| v2    | v2       | v1       | Supported                     |
| v2    | v2       | v2       | Supported                     |

I would automate these checks in CI/CD using:

- Contract tests.
- Remote loading integration tests.
- E2E tests.
- Dependency compatibility checks.
- Smoke tests against deployed artifacts.

A remote should not be promoted simply because its own unit tests pass. It must also work with its supported host versions.

