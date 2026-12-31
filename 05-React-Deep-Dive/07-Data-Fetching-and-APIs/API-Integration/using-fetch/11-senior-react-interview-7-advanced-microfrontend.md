# **Senior React Interview: 7 Advanced Microfrontend Questions and Answers**

These are important senior-level follow-up questions because they test production architecture, security, deployment reliability and practical React knowledge.

## **1. What happens if two microfrontends require incompatible React versions?**

**Scenario:**

* Customer Profile uses React 18.
* Payments uses React 19.
* Both are loaded inside the same Banking Shell.

### **Problem**

If both applications share the same React runtime incorrectly, compatibility issues can occur.

For example:

* Invalid hook call errors.
* React and React DOM version mismatches.
* Runtime rendering problems.
* Shared dependency resolution conflicts.

### **Solution**

I would consider three approaches.

**Approach 1: Enforce a common React version (preferred)**

For microfrontends rendered within the same React tree, establish a common supported React and React DOM version.

```javascript
shared: {
  react: {
    singleton: true,
    requiredVersion: "^18.2.0",
    strictVersion: true
  },

  "react-dom": {
    singleton: true,
    requiredVersion: "^18.2.0",
    strictVersion: true
  }
}
```

This helps prevent incompatible dependency versions from being silently accepted.

**Approach 2: Isolate incompatible microfrontends**

If Payments absolutely requires React 19 while the shell uses React 18, I would consider:

* Web Components with Shadow DOM.
* An iframe.
* A separately mounted application with its own React runtime.

The application would communicate through an explicit interface instead of sharing React components or hooks.

**Approach 3: Upgrade progressively**

I would plan a controlled React upgrade:

1. Test the shared design system.
2. Upgrade the shell.
3. Upgrade compatible microfrontends.
4. Run integration and regression tests.
5. Deploy progressively.

Interview takeaway

`singleton: true` does not make incompatible React versions compatible. For microfrontends sharing one React tree, compatible React and React DOM versions are essential.

## **2. How would you share authentication without exposing access or refresh tokens?**

**Scenario:**

The user logs into the Banking Shell.

Payments and Investments need to know whether the user is authenticated and whether they have permission to perform operations.

### **Problem**

If I pass tokens directly to every microfrontend:

```javascript
<PaymentsApp accessToken={accessToken} />
```

There are risks:

* Tokens can be exposed through component props.
* Microfrontends may accidentally log tokens.
* Multiple applications may implement token refresh differently.
* Refresh-token handling becomes difficult to control.

### **Solution: Centralized authentication service**

I would keep authentication management inside the shell or a trusted authentication platform.

Architecture:

```plaintext
              Banking Shell
                   |
           Authentication Service
                   |
        -------------------------
        |           |           |
     Profile     Payments   Investments
```

The microfrontends receive only the authentication information they need.

Example:

```javascript
const authService = {
  getCurrentUser() {},

  isAuthenticated() {},

  hasPermission(permission) {},

  logout() {}
};
```

A microfrontend can use:

```javascript
function PaymentsApp() {
  const { user, hasPermission } = useAuth();

  if (!hasPermission("MAKE_PAYMENT")) {
    return <div>Access denied</div>;
  }

  return <PaymentDashboard user={user} />;
}
```

### **Token storage strategy**

| Credential     | Recommended handling                                            |
| -------------- | --------------------------------------------------------------- |
| Session cookie | Secure, HttpOnly, SameSite                                      |
| Refresh token  | Keep server-side or in an HttpOnly cookie                       |
| Access token   | Prefer a BFF-managed server session where possible              |
| User profile   | Shared application state                                        |
| Permissions    | Expose necessary permission information, but verify server-side |

For a banking application, I would strongly consider a Backend-for-Frontend (BFF).

The browser communicates with the BFF using a secure session cookie. The BFF manages OAuth tokens and communicates with downstream services.

```plaintext
Browser / Microfrontends
          |
    Secure HttpOnly
       Cookie
          |
          v
        BFF
          |
    OAuth / Token
      Management
          |
          v
    Banking APIs
```

The browser does not need direct access to refresh tokens.

I would also implement CSRF protection for cookie-authenticated state-changing requests.

**Interview takeaway:** Share authentication capabilities and session state, not raw credentials.

## **3. What happens if the remote entry file is unavailable during production?**

**Scenario:**

The Banking Shell loads Payments using:

```javascript
const Payments = React.lazy(
  () => import("payments/PaymentsApp")
);
```

But the remote entry file is unavailable because:

* CDN outage.
* Deployment issue.
* Network failure.
* Incorrect remote URL.
* Version mismatch.

### **Problem**

The dynamic import fails.

Without error handling, the Payments section may show a blank screen or an unhandled error.

### **Solution: Error Boundary + Retry + Fallback**

First, use a loading fallback:

```javascript
<Suspense fallback={<div>Loading Payments...</div>}>
  <Payments />
</Suspense>
```

Then add an Error Boundary:

```javascript
class RemoteErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div>
          Payments is temporarily unavailable.
          Please try again later.
        </div>
      );
    }

    return this.props.children;
  }
}
```

Usage:

```javascript
<RemoteErrorBoundary>
  <Suspense fallback={<div>Loading Payments...</div>}>
    <Payments />
  </Suspense>
</RemoteErrorBoundary>
```

### **Production improvements**

I would also implement:

1. Retry remote loading with bounded exponential backoff and jitter.
2. CDN availability and health monitoring.
3. Versioned remote URLs.
4. A last-known-good release as a fallback where safe.
5. A deployment health check before updating the production manifest.
6. Error monitoring with remote name and version.

Example:

```plaintext
Payments remote v2
       |
       v
Load remote entry
       |
   Success?
    /    \
  Yes     No
   |       |
 Render   Retry
           |
       Still failing?
           |
      Fallback UI
```

**Important:** An Error Boundary catches rendering and descendant lifecycle errors. It does not, by itself, handle every asynchronous remote-loading failure. The dynamic import failure must also be handled through the loading mechanism.

**Interview takeaway:** One unavailable remote should not make the entire banking application unavailable.

## **4. How would you share a React Query cache between independently deployed applications?**

**Scenario:**

Customer Profile and Account Dashboard both need:

```plaintext
GET /api/customers/101
```

I want to avoid making duplicate requests.

### **Solution: Shared QueryClient**

I would create the QueryClient in the Banking Shell and share the same runtime instance with compatible microfrontends.

```javascript
import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";

const queryClient = new QueryClient();

function BankingShell() {
  return (
    <QueryClientProvider client={queryClient}>
      <BankingRouter />
    </QueryClientProvider>
  );
}
```

The microfrontends must use the compatible React Query package and the same QueryClient instance.

For example, the shared configuration might include:

```javascript
shared: {
  react: {
    singleton: true
  },

  "react-dom": {
    singleton: true
  },

  "@tanstack/react-query": {
    singleton: true
  }
}
```

### **Shared customer hook**

```javascript
import { useQuery } from "@tanstack/react-query";

export function useCustomer(customerId) {
  return useQuery({
    queryKey: ["customer", customerId],

    queryFn: async () => {
      const response = await apiClient.get(
        `/customers/${customerId}`
      );

      return response.data;
    },

    staleTime: 60000
  });
}
```

Both microfrontends call the same hook:

```javascript
function CustomerProfile() {
  const { data } = useCustomer("101");

  return <div>{data?.name}</div>;
}
```

```javascript
function AccountDashboard() {
  const { data } = useCustomer("101");

  return <div>{data?.name}</div>;
}
```

React Query can share the cached response and deduplicate simultaneous in-flight requests.

### **Important production considerations**

* Use the same QueryClient instance.
* Use compatible React Query versions.
* Establish consistent query-key conventions.
* Configure cache invalidation centrally.
* Clear sensitive cached data on logout.
* Avoid exposing one customer's data to another customer.

**What if the microfrontends are completely independent applications?**

Then I would not assume they share memory.

Each application has its own JavaScript runtime and cache. I would consider:

* A BFF to reduce duplicate backend work.
* BroadcastChannel for cross-tab notifications.
* Server-side caching.
* Explicit cache synchronization events.

Interview takeaway

Sharing the React Query package is not the same as sharing the QueryClient instance. Both must be shared correctly for a common in-memory cache.

## **5. How would you prevent memory leaks when microfrontends register global event listeners?**

**Scenario:**

Payments registers an event listener:

```javascript
window.addEventListener(
  "customer:updated",
  handleCustomerUpdate
);
```

The user navigates away from Payments.

The event listener remains registered.

If the user repeatedly opens Payments, multiple listeners may accumulate.

### **Problem**

This can cause:

* Duplicate event processing.
* Unexpected state updates.
* Increased memory usage.
* Performance degradation.
* Updates after component unmounting.

### **Solution: Cleanup using useEffect**

```javascript
import { useEffect } from "react";

function PaymentsApp() {
  useEffect(() => {
    const handleCustomerUpdate = (event) => {
      console.log(event.detail);
    };

    window.addEventListener(
      "customer:updated",
      handleCustomerUpdate
    );

    return () => {
      window.removeEventListener(
        "customer:updated",
        handleCustomerUpdate
      );
    };
  }, []);

  return <div>Payments Application</div>;
}
```

React executes the cleanup when the component unmounts.

### **Additional production practices**

| Resource               | Cleanup                          |
| ---------------------- | -------------------------------- |
| Window event listeners | `removeEventListener`            |
| WebSocket connections  | `close()`                        |
| Timers                 | `clearTimeout` / `clearInterval` |
| API requests           | `AbortController.abort()`        |
| RxJS subscriptions     | `unsubscribe()`                  |
| Observers              | `disconnect()`                   |

For example, an AbortController can also simplify event-listener cleanup:

```javascript
useEffect(() => {
  const controller = new AbortController();

  window.addEventListener(
    "customer:updated",
    handleCustomerUpdate,
    { signal: controller.signal }
  );

  return () => {
    controller.abort();
  };
}, []);
```

For multiple microfrontends, I would consider a shared event-bus abstraction with explicit subscribe/unsubscribe methods.

**Interview takeaway:** Every microfrontend must have a clear lifecycle and release resources when it unmounts.

## **6. Would you choose Module Federation or iframe-based microfrontends for a highly sensitive banking application?**

This is an architectural decision. Neither option is universally better.

### **Comparison**

[How we broke up the monolith into micro frontends on the client side | by System Design with Sage | Medium](https://images.openai.com/static-rsc-4/as4unaR-lDzdSgZge7DRff-Rk8LNKr2vVsNOSJa0vKhZWW0y8tbcTyc2BodNmVLiJDKaUgxLl4Czg12B6zlmAkekvrew6kwlhelIICfHChpkZeEA57aeTiZ9KaPgTnd99_K2SzKYYntW9AWTKYABJs-GzCmCoVJMsqy87hCdcwI?purpose=inline)

**Module Federation**

Shared browser runtime

[Building a New-Gen Chat Widget: CSS and JavaScript Isolation with Cross-Origin Iframes - DEV Community](https://images.openai.com/static-rsc-4/T94gb19LlI-xzXvvwC4GgZBO_f3bKVSUO4BK8TAXOIQlFTBMbyK7mOPdNgSdSYgcQLMcFU3sYVTZKT1zNzMOXR0ClXSIX3-XElf9OsYPjA6kcqswKm5etHLI8XdzKHRuox8-jVRRTF36P7mkcI63I8CtjVIwSs29HIAknw_MzvU?purpose=inline)

**Iframe**

Separate browser context

| Feature                | Module Federation          | Iframe                    |
| ---------------------- | -------------------------- | ------------------------- |
| React sharing          | Possible                   | No                        |
| CSS isolation          | Needs strategy             | Stronger                  |
| Runtime isolation      | Limited                    | Stronger                  |
| Performance            | Usually better integration | Additional overhead       |
| Communication          | Direct/shared contracts    | `postMessage`             |
| Independent deployment | Yes                        | Yes                       |
| Security boundary      | Same origin/runtime risks  | Stronger origin isolation |
| User experience        | More seamless              | Requires integration work |

### **My recommendation**

For Customer Profile and Account Dashboard, I would generally choose Module Federation because they need close integration with the shell.

For a highly sensitive payment authorization or third-party financial application, I would seriously consider iframe isolation.

For example:

```plaintext
Banking Shell
     |
     | iframe
     v
Payment Authorization
     |
     v
Separate origin
```

The iframe should be hosted on a separate trusted origin and configured with an appropriate restrictive `sandbox` policy.

Communication should use validated `postMessage` contracts:

```javascript
iframe.contentWindow.postMessage(
  {
    type: "PAYMENT_COMPLETED",
    paymentId: "PAY123"
  },
  "https://payments.bank.com"
);
```

The receiver should validate:

* `event.origin`
* `event.source`
* Message structure
* Allowed message types

Never trust a payment-completed message as proof that a payment succeeded. The backend must verify the transaction independently.

**Interview takeaway:** Use Module Federation for close application integration; consider iframes when stronger isolation is a requirement. Neither replaces backend authorization and security controls.

## **7. How would you implement canary deployment and rollback for a remote application?**

**Scenario:**

Payments team releases version 2.0.

Instead of releasing it to all customers, we want to test it with 10% of users.

### **Solution: Canary deployment**

I would maintain multiple versioned remote builds.

```plaintext
Payments v1.0  → Stable
Payments v2.0  → Canary
```

The shell uses a remote manifest to determine which version to load.

Example:

```json
{
  "payments": {
    "stable": "https://cdn.bank.com/payments/v1/remoteEntry.js",
    "canary": "https://cdn.bank.com/payments/v2/remoteEntry.js",
    "canaryPercentage": 10
  }
}
```

The shell or deployment platform assigns a user to a release cohort.

For example:

```javascript
function selectPaymentsVersion(
  userId,
  canaryPercentage
) {
  const hash = stableHash(userId) % 100;

  return hash < canaryPercentage
    ? "canary"
    : "stable";
}
```

`stableHash` represents a deterministic hashing function that must be implemented and tested.

Using a stable user assignment ensures that the same customer does not randomly switch versions on every page load.

### **Deployment stages**

1. **Deploy version 2.0**

   Publish the new remote to a versioned CDN path without changing the stable release.
2. **Internal testing**

   Route employees and QA users to version 2.0.
3. **10% canary**

   Route a controlled group of customers to version 2.0.
4. **Monitor production metrics**

   Monitor JavaScript errors, remote load failures, API failures, latency and business-critical payment metrics.
5. **Gradual rollout**

   Increase to 25%, 50%, and finally 100% if release health remains acceptable.
6. **Rollback if necessary**

   Change the manifest back to version 1.0.

### **Example rollback**

Before:

```json
{
  "payments": {
    "url": "https://cdn.bank.com/payments/v2/remoteEntry.js"
  }
}
```

After rollback:

```json
{
  "payments": {
    "url": "https://cdn.bank.com/payments/v1/remoteEntry.js"
  }
}
```

The shell loads the previously approved version for new sessions or page loads.

### **Important production considerations**

* Keep previous remote versions available.
* Use immutable, versioned CDN assets.
* Use cache-controlled manifests so rollback propagates promptly.
* Monitor canary and stable cohorts separately.
* Define automatic rollback thresholds.
* Ensure API contracts remain backward-compatible.
* Do not roll back database changes blindly; use backward-compatible schema migrations.
* Treat in-progress payments carefully: a frontend rollback must never repeat or reverse a financial operation.

**Interview takeaway:** Canary deployment reduces release risk by exposing a new remote to a controlled user group before full rollout.

