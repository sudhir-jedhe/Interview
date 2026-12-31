### **Approach 3: Shared state**

A shared state mechanism can be useful for truly global information, but it creates coupling.

For example:

```typescript
type UserSession = {
  userId: string;
  accessToken: string | null;
  roles: string[];
};
```

A better production boundary is often to provide a controlled authentication/session interface rather than letting every Micro Frontend access and modify the same global state object.

### **Which communication method should you choose?**

| Requirement                       | Preferred approach        |
| --------------------------------- | ------------------------- |
| Navigation                        | URL / router              |
| Simple event notification         | Custom events             |
| Global session                    | Shared auth interface     |
| Feature-specific data             | Feature API               |
| Shared server data                | Backend API / query cache |
| Cross-origin iframe communication | Secure `postMessage`      |

**Senior-level principle:** Prefer communication through explicit contracts. Avoid direct access to another application's internal React state.

## **6. How do you handle shared authentication?**

Consider a banking application with three independently deployed Micro Frontends:

- Customer Profile.
- Payments.
- Reports.

A user signs in once. All three applications should recognize the authenticated session.

### **Recommended architecture**

**Authentication / Identity Provider**

Login · Session · Token renewal

**Main Shell**

Coordinates authenticated application session

**Profile**

Uses approved session interface

**Payments**

Uses approved session interface

**Reports**

Uses approved session interface

Each backend API independently verifies the user's identity and permissions.

### **Important security principles**

1. Don't treat a hidden menu item as authorization.
2. Every backend service must verify the user's access.
3. Don't expose refresh tokens to every Micro Frontend.
4. Prefer a secure session architecture, such as a Backend-for-Frontend (BFF) with HttpOnly, Secure, appropriately configured SameSite cookies where suitable.
5. Coordinate logout and session expiry across applications.
6. Handle token renewal and concurrent API requests centrally where possible.

### **What happens when the user logs out?**

```plaintext
User clicks Logout
       |
       v
Shell initiates logout
       |
       v
Identity session invalidated
       |
       v
All applications receive logout notification
       |
       v
Clear feature caches and sensitive UI state
       |
       v
Redirect to login
```

Do not rely only on frontend logout events. The backend session or refresh-token lifecycle must also be invalidated appropriately.

## **7. How do you manage shared dependencies?**

One of the biggest Module Federation challenges is dependency management.

Suppose:

- Shell uses React 19.
- User application uses React 19.
- Payment application uses React 18.

This can create compatibility problems, especially when React components or hooks cross application boundaries.

### **Common strategy: Share framework dependencies**

Conceptual Module Federation configuration:

```javascript
shared: {
  react: {
    singleton: true,
    requiredVersion: "^19.0.0"
  },
  "react-dom": {
    singleton: true,
    requiredVersion: "^19.0.0"
  }
}
```

### **What does **`singleton: true`** mean?**

It tells the federation runtime to use a single shared instance of the dependency within the relevant share scope.

This can prevent multiple React instances from being loaded into the same integration environment.

But it introduces a compatibility requirement: all participating applications must agree on a compatible React version and runtime contract.

### **What should be shared?**

Good candidates:

- React and React DOM.
- Design system packages.
- Common authentication interfaces.
- Stable utility libraries.

Think carefully before sharing:

- Feature-specific business logic.
- Large global state stores.
- Every third-party dependency.
- Frequently changing internal packages.

### **Trade-off**

| Share dependency              | Bundle independently         |
| ----------------------------- | ---------------------------- |
| Potentially smaller downloads | Greater isolation            |
| Consistent runtime instance   | Independent version upgrades |
| More coordination             | Less dependency coupling     |
| Version compatibility risk    | Possible duplicated bundles  |

**Interview takeaway:** Share only what needs to be shared. Dependency sharing is a deliberate compatibility contract, not an optimization to apply everywhere.

## **8. How do you handle independent deployment without breaking the shell?**

Imagine the Payments team deploys a new version while the shell still expects the previous module interface.

This is a deployment compatibility problem.

### **Use versioned contracts**

Example:

```typescript
export type PaymentModuleProps = {
  customerId: string;
  onPaymentComplete: (paymentId: string) => void;
};
```

Keep the interface backward-compatible whenever possible.

Avoid changing required properties without coordinating consumers.

### **Deployment considerations**

- Version remote module contracts.
- Publish immutable, versioned assets.
- Update remote manifests atomically.
- Keep a known-good remote version available.
- Use health checks before promoting a deployment.
- Test the shell against the remote version it will load.
- Provide a fallback if a remote cannot be loaded.
- Monitor remote loading failures.

### **Example: Remote failure handling**

```typescript
import React, {
  Component,
  Suspense,
  lazy
} from "react";

const PaymentApp = lazy(
  () => import("payment/PaymentApp")
);

class RemoteErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = {
    hasError: false
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          Payments are temporarily unavailable.
          Please try again later.
        </div>
      );
    }

    return this.props.children;
  }
}

export function PaymentSection() {
  return (
    <RemoteErrorBoundary>
      <Suspense fallback={<p>Loading payments...</p>}>
        <PaymentApp />
      </Suspense>
    </RemoteErrorBoundary>
  );
}
```

This handles rendering and lazy-loading errors that reach the boundary. It does not handle every possible asynchronous failure inside the remote application.

**Senior-level consideration:** A remote application's deployment must not make the entire shell unusable.

## **9. How do you handle routing across Micro Frontends?**

Suppose the application has these routes:

```plaintext
/dashboard
/user/profile
/payments/history
/reports/monthly
```

The shell should own top-level route composition, while individual applications can own their internal routes.

Example:

```typescript
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/user/*"
          element={<UserApp />}
        />

        <Route
          path="/payments/*"
          element={<PaymentApp />}
        />

        <Route
          path="/reports/*"
          element={<ReportsApp />}
        />
      </Routes>
    </BrowserRouter>
  );
}
```

For a production system, define who owns the browser router. A remote application should not independently create a conflicting `BrowserRouter` when it is already running inside the shell's router.

### **Important routing requirements**

- Deep links must work after refresh.
- Browser Back and Forward must work.
- Applications should not create route collisions.
- Route ownership must be documented.
- Authentication redirects must preserve the intended destination.
- Unavailable remote applications need a fallback route.

## **10. When should you NOT use Micro Frontends?**

This is a particularly important senior-level interview question.

Avoid introducing Micro Frontends when:

- There is only one small frontend team.
- The application has clear modular boundaries already.
- Independent deployment isn't actually needed.
- Teams frequently share and modify the same features.
- Runtime integration complexity outweighs the benefits.
- There is no platform team to support infrastructure.
- The organization cannot maintain independent pipelines and observability.

### **Modular Monolith vs Micro Frontends**

| Area                | Modular Monolith                | Micro Frontends                |
| ------------------- | ------------------------------- | ------------------------------ |
| Deployment          | Usually one application release | Independent releases possible  |
| Development         | One integrated codebase         | Separate application codebases |
| Runtime             | One frontend runtime            | Multiple composed applications |
| Shared dependencies | Simpler                         | Requires governance            |
| Communication       | Direct module interfaces        | Explicit cross-app contracts   |
| Operations          | Simpler                         | More complex                   |
| Team autonomy       | Moderate                        | Potentially higher             |

**My recommendation:** Start with a modular monolith. Move to Micro Frontends when independent ownership and deployment provide measurable value that justifies the operational cost.

# **11. Performance challenges in Micro Frontends**

Micro Frontends can increase the amount of JavaScript the browser downloads and executes.

Consider three applications:

```plaintext
Shell       → React + Router + UI library
Payments   → React + Router + UI library
Reports    → React + Router + Chart library
```

If dependencies are duplicated, the browser may download and execute unnecessary code.

### **Optimization strategies**

1. Share compatible framework dependencies where appropriate.
2. Lazy-load remote applications.
3. Split large feature bundles.
4. Avoid loading inactive applications.
5. Cache immutable, versioned assets.
6. Monitor JavaScript bundle size.
7. Measure real-user performance, not just build size.

### **What should you measure?**

- LCP: How quickly the main content appears.
- INP: How responsive the application is.
- CLS: Whether the layout shifts unexpectedly.
- JavaScript download and execution time.
- Remote module loading failures.
- Time to first usable feature.

A shell that loads quickly but displays an unavailable Payments application is not a successful user experience.

# **12. How would you test Micro Frontends?**

Testing must happen at multiple levels.

| Testing level           | What to test                                              |
| ----------------------- | --------------------------------------------------------- |
| Unit                    | Individual components and business logic                  |
| Application integration | Feature application with its dependencies                 |
| Contract                | Shell and remote interfaces                               |
| E2E                     | Complete user journeys across applications                |
| Deployment              | Compatibility of deployed remote versions                 |
| Failure testing         | Remote unavailable, network timeout, incompatible version |

### **Example: Playwright E2E**

```typescript
import { test, expect } from "@playwright/test";

test("user can navigate from dashboard to payments", async ({ page }) => {
  await page.goto("/dashboard");

  await page.getByRole("link", { name: "Payments" }).click();

  await expect(page).toHaveURL(/\/payments/);

  await expect(
    page.getByRole("heading", {
      name: "Payment History",
    }),
  ).toBeVisible();
});
```

### **Important failure scenarios to test**

- Payments remote is unavailable.
- User remote loads slowly.
- User refreshes on a deep link.
- Authentication expires in one application.
- Shared dependency version is incompatible.
- One application fails without breaking the others.
- A remote deployment is rolled back.

# **13. Ten senior-level Micro Frontend interview questions**

These are the questions I would prepare after understanding the architecture.

1. The Shell application uses React 19, but one remote uses React 18. How would you handle dependency compatibility?
2. A remote application deploys a breaking change while the Shell is still using its old interface. How do you prevent production failure?
3. How would you implement shared authentication across three independently deployed React applications?
4. How do you share global state without tightly coupling all Micro Frontends?
5. One Micro Frontend is unavailable. How do you ensure the remaining application continues working?
6. How would you implement cross-application routing and browser history?
7. How do you prevent duplicated dependencies and excessive JavaScript downloads?
8. How would you implement feature flags across independently deployed applications?
9. How do you trace an error that originates in a remote application but appears in the Shell?
10. When would you migrate from a modular monolith to Micro Frontends?

## **14. Suggested implementation roadmap**

For practical senior React preparation, build a small application with three independently developed features.

## **Micro Frontend implementation project**

Recommended learning sequence

1. **Build the Shell**

   React, routing, navigation, layout and authentication integration.

2. **Build three independent applications**

   User Profile, Payments and Reports.

3. **Integrate with Module Federation**

   Expose and consume remote modules.

4. **Implement shared authentication**

   Session management, logout propagation and authorization boundaries.

5. **Implement communication contracts**

   Custom events, URL state and shared interfaces.

6. **Implement independent deployments**

   Separate pipelines, remote manifests and versioned assets.

7. **Implement failure recovery**

   Remote loading errors, timeouts, fallback UI and rollback.

8. **Add testing and monitoring**

   Playwright, contract tests, performance monitoring and distributed tracing.

## **Final interview revision**

| Question                           | Senior-level answer                                                    |
| ---------------------------------- | ---------------------------------------------------------------------- |
| What are Micro Frontends?          | Independently owned frontend applications composed into one experience |
| Why use them?                      | Team autonomy and independent deployment                               |
| Which approach?                    | Module Federation, Single-SPA or iframe depending on requirements      |
| Who owns authentication?           | Central identity/session architecture, with backend verification       |
| How do applications communicate?   | Explicit contracts, URLs and events                                    |
| How to share dependencies?         | Carefully governed shared dependencies                                 |
| How to handle deployment failures? | Versioned contracts, fallbacks and rollback                            |
| How to manage routing?             | Shell-owned top-level routing and clear route ownership                |
| How to optimize?                   | Lazy loading, dependency governance and real-user monitoring           |
| When to avoid them?                | When a modular monolith is sufficient                                  |

**The most important senior-level insight:**

Micro Frontends introduce distributed-system-like problems into frontend development:

- Independent deployment creates version compatibility problems.
- Separate applications create communication problems.
- Shared authentication creates security and session-coordination problems.
- Multiple runtimes create performance problems.
- Independent teams create ownership and governance problems.

Treat those as first-class architectural concerns.

**Next topic: Performance Monitoring — You Can't Improve What You Don't Measure.**
