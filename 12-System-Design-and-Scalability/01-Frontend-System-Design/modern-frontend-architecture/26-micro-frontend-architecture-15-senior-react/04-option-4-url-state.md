# Option 4: URL state

### **Option 4: URL state**

```plaintext
/payments/new?accountId=ACC101
```

Useful for state that should survive refresh and browser navigation.

**My preferred approach:** Shell-owned state for cross-feature coordination, TanStack Query for server data, local React state for feature-specific state and URL state for navigable selections.

## **9. What happens if one remote application is unavailable?**

Imagine Payments is down, but Accounts is working.

I would make sure the entire banking application does not crash.

There are three different failure scenarios:

1. `remoteEntry.js` cannot be loaded.
2. Remote JavaScript chunks fail to load.
3. Remote loads successfully, but its React component crashes.

### **Error Boundary**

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
    // Log sanitized error to monitoring
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          Payments is temporarily unavailable.
          Please try again later.
        </div>
      );
    }

    return this.props.children;
  }
}
```

Use it with Suspense:

```typescript
<RemoteErrorBoundary>
  <React.Suspense fallback={<p>Loading Payments...</p>}>
    <PaymentsApp />
  </React.Suspense>
</RemoteErrorBoundary>
```

Also implement:

- Remote loading timeout.
- Controlled retry.
- API error handling.
- Monitoring and alerts.
- Rollback capability.

**Important:** Error Boundaries catch descendant rendering errors, not every network or asynchronous error. Remote import rejection must also be handled by an error boundary or explicit loader recovery strategy.

## **10. How do you independently deploy a remote?**

Imagine Accounts and Payments have separate development teams.

Accounts team fixes a statement-related bug.

The team should be able to deploy Accounts without rebuilding Shell or Payments, assuming the existing contracts remain compatible.

Example deployment:

```plaintext
Shell:
https://bank.example.com

Accounts:
https://accounts-cdn.example.com

Payments:
https://payments-cdn.example.com
```

### **Deployment process**

1. Developer pushes code.
2. CI runs linting and type checking.
3. Unit and integration tests execute.
4. Build generates remote assets.
5. Assets are uploaded to a versioned location.
6. Smoke tests verify the deployed remote.
7. Runtime configuration is updated.
8. Monitoring verifies the rollout.

Example runtime configuration:

```json
{
  "accounts": "https://accounts-cdn.example.com/releases/2.1/remoteEntry.js",
  "payments": "https://payments-cdn.example.com/releases/1.4/remoteEntry.js"
}
```

This configuration requires a dynamic remote loader in the Shell.

**Senior point:** Each remote needs its own CI/CD pipeline, deployment artifacts, compatibility checks and rollback strategy.

## **11. How do you handle incompatible remote versions?**

Suppose Shell expects:

```typescript
<AccountsApp customerId="C101" />
```

But Accounts v2 expects:

```typescript
<AccountsApp userId="C101" />
```

The contract has changed.

I would use:

1. Shared TypeScript contracts.
2. Semantic versioning.
3. Backward-compatible changes.
4. Contract testing.
5. Expand-and-contract migration.

Example:

```typescript
export type AccountsProps = {
  customerId?: string;
  userId?: string;
};
```

Initially, the remote supports both properties.

Then:

- Deploy remote with backward compatibility.
- Update Shell to use the new property.
- Verify all supported Shell versions.
- Remove the old property in a planned breaking release.

Versioning example:

| Version | Change                       |
| ------- | ---------------------------- |
| 1.0.0   | Initial contract             |
| 1.1.0   | Backward-compatible addition |
| 2.0.0   | Breaking contract change     |

**Interview answer:** I would never assume all teams can deploy simultaneously. I would design contracts that allow multiple supported versions to coexist during migration.

## **12. How do you prevent duplicate React instances?**

Duplicate React instances can cause invalid hook calls and problems with React context.

I would configure React and React DOM as shared singleton dependencies.

```javascript
shared: {
  react: {
    singleton: true,
    requiredVersion: "^18.3.0"
  },

  "react-dom": {
    singleton: true,
    requiredVersion: "^18.3.0"
  }
}
```

I would also:

- Align dependency versions.
- Maintain a shared dependency policy.
- Verify Webpack federation configuration.
- Test the production bundle.
- Monitor invalid hook call errors.

**Important:** Sharing React as a singleton is different from sharing application state. A shared React runtime does not mean all applications share the same Redux store.

## **13. How do you maintain a consistent design system?**

Imagine six teams building different banking features.

Without common standards:

- Buttons look different.
- Forms behave differently.
- Colors and typography are inconsistent.
- Accessibility varies.
- Developers duplicate components.

I would introduce a shared design system.

```plaintext
packages/
  design-system/
    components/
      Button/
      Input/
      Modal/
      Table/
      Dropdown/
    tokens/
      colors.ts
      spacing.ts
      typography.ts
    themes/
      banking-theme.ts
```

Example:

```typescript
import { Button } from "@bank/design-system";

function PaymentForm() {
  return (
    <Button variant="primary">
      Submit Payment
    </Button>
  );
}
```

### **Design system responsibilities**

- Reusable components.
- Design tokens.
- Typography.
- Themes.
- Accessibility.
- Responsive behavior.
- Component documentation through Storybook.
- Versioned component releases.

**Senior point:** A design system should provide reusable presentation components, not become a place where all business logic is centralized.

## **14. How do you implement micro-frontend communication?**

Suppose a customer selects an account in Accounts and then navigates to Payments.

Payments needs to know which account was selected.

There are several approaches.

| Approach            | Suitable use                          |
| ------------------- | ------------------------------------- |
| Props and callbacks | Direct Shell-to-remote communication  |
| Shared Redux store  | Shared application-level client state |
| Custom events       | Loosely coupled notifications         |
| URL parameters      | Navigation and persistent selections  |
| Backend APIs        | Authoritative business data           |

### **Custom event example**

Accounts:

```typescript
window.dispatchEvent(
  new CustomEvent("account:selected", {
    detail: {
      accountId: "ACC101"
    }
  })
);
```

Payments:

```typescript
useEffect(() => {
  const handler = (event: Event) => {
    const customEvent = event as CustomEvent<{
      accountId: string;
    }>;

    console.log(customEvent.detail.accountId);
  };

  window.addEventListener(
    "account:selected",
    handler
  );

  return () => {
    window.removeEventListener(
      "account:selected",
      handler
    );
  };
}, []);
```

For important state, I would prefer Shell-owned state or URL state because a remote can miss an event if it is not mounted when the event is dispatched.

For sensitive banking information, share only necessary identifiers and fetch authorized data from the backend.

## **15. How do you measure whether micro-frontends improve or degrade performance?**

This is a very important senior-level question.

I would not claim that micro-frontends automatically improve performance.

I would compare the application before and after implementation using measurable metrics.

### **A. Core Web Vitals**

| Metric | Good target (75th percentile) |
| ------ | ----------------------------- |
| LCP    | ≤ 2.5 seconds                 |
| INP    | ≤ 200 milliseconds            |
| CLS    | ≤ 0.1                         |

### **B. Network performance**

Use Chrome DevTools Network Waterfall to measure:

- Total JavaScript downloaded.
- Remote entry loading time.
- Number of network requests.
- Duplicate dependencies.
- Time to first byte.
- Remote chunk loading duration.
- Cache effectiveness.

### **C. Runtime performance**

Use React Profiler and browser performance tools to measure:

- Component render duration.
- Unnecessary re-renders.
- Long JavaScript tasks.
- Main-thread blocking.
- Memory usage.

### **D. Production monitoring**

Track real-user metrics segmented by:

- Shell version.
- Remote version.
- Browser.
- Route.
- Device type.
- Network conditions.

### **E. Compare before and after**

| Metric                  | Before   | After   |
| ----------------------- | -------- | ------- |
| Initial JS size         | 2.5 MB   | 1.4 MB  |
| Initial loading time    | 4.5 sec  | 2.8 sec |
| LCP                     | 3.5 sec  | 2.3 sec |
| Remote loading failures | Baseline | Compare |
| INP                     | Baseline | Compare |

Illustrative numbers only, not actual benchmark results.

I would also verify that lazy loading hasn't made navigation slower.

**Interview answer:**

"I would establish a baseline using Lighthouse, Chrome DevTools and production Real User Monitoring. After introducing micro-frontends, I would compare initial JavaScript size, LCP, INP, CLS, route transition time, remote loading failures and API performance. I would also check for duplicate dependencies and excessive network requests. My goal would be to improve initial loading and maintain responsive navigation, not just split the application into multiple bundles."

