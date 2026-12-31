# **Micro Frontends – Senior React Developer Interview Preparation**

I’ll cover all five parts using the article **“Micro Frontends” by Cam Jackson (Thoughtworks)** as the foundation, with practical examples from an enterprise banking application.

The central idea is:

> Micro frontends are independently deliverable frontend applications composed into one larger application.

For example, a banking portal can have independently owned **Accounts, Payments, Investments and Profile** applications, while customers experience one unified website. 

Pasted text(20261226-074641).txt

## **Part 1. Senior React interview questions with answers**

### **1. What are Micro Frontends? Why do we need them?**

<details><summary>Show Answer</summary>


Micro frontends are an architectural approach where a large frontend application is divided into smaller, independently developed, tested and deployed applications.

**Real-world example:**

A banking application has four business domains:

- Accounts – account balance and transaction history.
- Payments – fund transfers and payment history.
- Investments – mutual funds and portfolio.
- Profile – customer information and preferences.

Each domain can be owned by a separate team and deployed independently.

**Benefits:**

- Independent deployment.
- Clear business-domain ownership.
- Smaller and more maintainable codebases.
- Incremental technology upgrades.
- Reduced coordination between teams.

**Trade-offs:** More deployment pipelines, dependency management, integration complexity and potentially duplicated JavaScript. 

Pasted text(20261226-074641).txt


</details>

### **2. What is the difference between a Monolithic Frontend and Micro Frontends?**

| Monolithic frontend                    | Micro frontends                        |
| -------------------------------------- | -------------------------------------- |
| One large frontend application         | Multiple smaller frontend applications |
| Usually one deployment unit            | Independent deployment units           |
| Shared codebase                        | Separate domain codebases              |
| Teams may depend heavily on each other | Teams can own business domains         |
| Coordinated releases are common        | Independent releases are possible      |

**Scenario:** Your organization has eight React teams working on one banking portal. Every deployment requires all eight teams to coordinate.

I would consider micro frontends if the teams need genuine domain-level ownership and independent releases—not simply because the codebase is large.

### **3. What is a Container Application?**

A container, also called a shell or host application, is the main application responsible for composing and managing micro frontends.

Its responsibilities typically include:

- Common header and navigation.
- Authentication and authorization integration.
- Global layout.
- Route selection.
- Loading micro frontends.
- Shared cross-cutting services.
- Global error handling and monitoring.

Example:

```plaintext
Banking Portal (Container)
│
├── Header
├── Navigation
├── Authentication
│
├── Accounts Micro Frontend
├── Payments Micro Frontend
├── Investments Micro Frontend
└── Profile Micro Frontend
```

The container provides a unified customer experience while the domain applications remain independently maintainable.

### **4. What are the different Micro Frontend integration approaches?**

The article discusses five approaches. 

Pasted text(20261226-074641).txt

| Approach                             | How it works                              | Key consideration                                     |
| ------------------------------------ | ----------------------------------------- | ----------------------------------------------------- |
| Server-side composition              | Server combines HTML fragments            | Composition happens before browser rendering          |
| Build-time integration               | Micro frontends are installed as packages | Can create coordinated releases                       |
| Runtime integration using iframes    | Each application runs inside an iframe    | Strong isolation, but communication and UX complexity |
| Runtime integration using JavaScript | Container loads and renders applications  | Flexible integration, requires lifecycle management   |
| Web Components                       | Applications expose custom HTML elements  | Framework-independent integration option              |

**Senior-level point:** If independent deployment is a primary requirement, runtime integration is generally preferable to build-time integration. Build-time package integration can force the container to rebuild when a micro frontend changes. 

Pasted text(20261226-074641).txt

### **5. How do Micro Frontends communicate with each other?**

I would prefer communication through explicit, minimal contracts rather than tightly coupling applications.

Common approaches:

1. **URL and routing:** Share navigation state through routes and query parameters.
2. **Custom events:** Publish and subscribe to browser events.
3. **Shared state:** Use a carefully governed shared store only when necessary.
4. **Backend:** Persist shared business data through APIs.

Example using custom events:

```javascript
// Payments application
window.dispatchEvent(
  new CustomEvent("paymentCompleted", {
    detail: {
      transactionId: "TXN123"
    }
  })
);
```

```javascript
// Accounts application
useEffect(() => {
  const handlePayment = (event) => {
    console.log(event.detail.transactionId);
  };

  window.addEventListener(
    "paymentCompleted",
    handlePayment
  );

  return () => {
    window.removeEventListener(
      "paymentCompleted",
      handlePayment
    );
  };
}, []);
```

For important business operations, the backend should remain the source of truth. Browser events should notify other applications, not replace server-side transaction processing.

### **6. How would you manage routing across multiple Micro Frontends?**

The container should own top-level routing, while individual micro frontends can own their internal routes.

Example:

```plaintext
/banking/accounts
/banking/payments
/banking/investments
/banking/profile
```

A route configuration might look like:

```javascript
const routes = [
  {
    path: "/banking/accounts/*",
    app: AccountsApp
  },
  {
    path: "/banking/payments/*",
    app: PaymentsApp
  },
  {
    path: "/banking/investments/*",
    app: InvestmentsApp
  }
];
```

The container selects the correct application based on the URL.

**Important considerations:**

- Browser back and forward should work.
- Deep links should load directly.
- The server must serve the container entry point for supported application routes.
- Avoid multiple applications fighting over browser history.
- Define clear ownership of route prefixes.

### **7. How would you share authentication between Micro Frontends?**

I would centralize authentication at the container or a dedicated identity layer.

Typical flow:

1. Customer logs in.
2. Container establishes the authenticated session.
3. Micro frontends obtain access to the required authenticated API capability.
4. APIs validate the session or token.
5. Authorization is enforced by the backend for every protected operation.

I would avoid exposing sensitive tokens through arbitrary global JavaScript variables or URL parameters.

For browser applications, a secure server-managed session using `HttpOnly`, `Secure` and appropriate `SameSite` cookie settings can be a suitable design. The backend must still enforce authorization.

The article also describes the container owning authentication and passing the necessary authentication context to micro frontends. 

Pasted text(20261226-074641).txt

### **8. How do you manage CSS conflicts between Micro Frontends?**

Suppose the Accounts application has a global CSS rule:

```css
button {
  background: blue;
}
```

This might unintentionally affect the Payments application.

I would use:

- CSS Modules.
- Scoped CSS-in-JS.
- Web Components with Shadow DOM where appropriate.
- Naming conventions and design tokens.
- Avoiding unnecessary global styles.

Example:

```javascript
import styles from "./Payment.module.css";

function PaymentButton() {
  return (
    <button className={styles.paymentButton}>
      Pay Now
    </button>
  );
}
```

The article demonstrates CSS isolation using styled-components. 

Pasted text(20261226-074641).txt

### **9. How would you share reusable components across Micro Frontends?**

I would create a shared design-system package.

```plaintext
@company/ui
│
├── Button
├── Input
├── Modal
├── Dropdown
└── Table
```

Each micro frontend consumes the package through a versioned dependency.

For example:

```bash
npm install @company/ui
```

I would establish:

- TypeScript interfaces.
- Storybook documentation.
- Accessibility standards.
- Unit and visual regression tests.
- Semantic versioning.
- Ownership and contribution guidelines.

**Important:** Share generic UI components, not every business-specific component. Excessive shared dependencies create coupling between teams.

### **10. What are the disadvantages of Micro Frontends?**

<details><summary>Show Answer</summary>


I would explain five major challenges:

1. **Payload size:** Dependencies may be duplicated across applications.
2. **Styling conflicts:** Global styles can affect other applications.
3. **Operational complexity:** More repositories, pipelines, deployments and infrastructure.
4. **Integration complexity:** Applications may work independently but fail when composed.
5. **Governance:** Teams may use different libraries, standards and development practices.

Micro frontends should solve organizational and architectural problems. They should not be introduced simply to split a React application into smaller folders. 

Pasted text(20261226-074641).txt


</details>

## **Part 2. Top 10 most important architecture questions**

These are the questions I would prioritize for a Senior React architecture round.

| #   | Interview question                                | What the interviewer expects                |
| --- | ------------------------------------------------- | ------------------------------------------- |
| 1   | Design a banking portal using Micro Frontends.    | Container, domain boundaries and ownership  |
| 2   | How do you independently deploy a Micro Frontend? | Runtime integration and CI/CD               |
| 3   | How do Micro Frontends communicate?               | Events, routing, contracts and backend      |
| 4   | How do you handle global authentication?          | Central authentication and secure session   |
| 5   | How do you manage routing across applications?    | Route ownership and browser history         |
| 6   | How do you prevent CSS conflicts?                 | CSS Modules, Shadow DOM, scoped styles      |
| 7   | How do you share components and dependencies?     | Design system and dependency governance     |
| 8   | What happens when one Micro Frontend fails?       | Isolation, fallback and error handling      |
| 9   | How do you test the complete application?         | Unit, integration, contract and E2E testing |
| 10  | When would you avoid Micro Frontends?             | Trade-offs and architectural judgment       |

### **A particularly important scenario**

**Question:** Your Payments Micro Frontend is down, but Accounts and Investments are working. What should happen?

**Expected answer:**

- The container should remain available.
- The Payments area should display an error or fallback UI.
- Other micro frontends should continue working.
- The failure should be logged with application and release information.
- The system should support retry or rollback where appropriate.
- A failure in one domain should not unnecessarily crash the complete portal.

This is an important distinction between component-level error handling and application-level resilience.

## **Part 3. Detailed concepts with practical React examples**

### **A. Container and Micro Frontend lifecycle**

The container needs to load, mount and unmount a micro frontend.

A simplified lifecycle contract could be:

```javascript
// Payments micro frontend
export function mount(element, props) {
  const root = createRoot(element);

  root.render(
    <PaymentsApp {...props} />
  );

  return () => {
    root.unmount();
  };
}
```

The container can invoke it:

```javascript
const cleanup = paymentsModule.mount(
  containerElement,
  {
    customerId: "CUST123"
  }
);

// When leaving the Payments application:
cleanup();
```

This illustrates an important principle from the article: a micro frontend should be controllable by the container, while also being runnable independently for development. 

Pasted text(20261226-074641).txt

### **B. Runtime loading with React**

A simplified React host can load a remote application:

```javascript
import React, { Suspense, lazy } from "react";

const PaymentsApp = lazy(
  () => import("payments/PaymentsApp")
);

function App() {
  return (
    <Suspense fallback={<p>Loading Payments...</p>}>
      <PaymentsApp />
    </Suspense>
  );
}
```

Here:

- `payments/PaymentsApp` is exposed by the remote application.
- `React.lazy()` loads it when needed.
- `Suspense` displays the loading fallback.

In production, I would also add an Error Boundary and handle network failures in the remote loader. Suspense alone does not handle failed remote loading.

### **C. Cross-application communication**

Use events for notifications, not as a replacement for a reliable business data layer.

For example:

```plaintext
Payments
   |
   | paymentCompleted event
   v
Container
   |
   | refreshAccounts event
   v
Accounts
```

For transaction history, the Accounts application should fetch the authoritative data from its backend API.

### **D. Backend communication**

There are two common designs:

**Design 1: Each micro frontend communicates with its own backend service.**

```plaintext
Accounts UI      → Accounts API
Payments UI      → Payments API
Investments UI   → Investments API
```

**Design 2: A shared backend or BFF serves multiple micro frontends.**

```plaintext
Accounts UI ──────┐
Payments UI ──────┼──→ Banking BFF → Backend services
Investments UI ───┘
```

The right choice depends on business-domain boundaries, API ownership, authorization and operational needs.

### **E. Testing strategy**

| Testing level | What to test                                    |
| ------------- | ----------------------------------------------- |
| Unit          | Components, hooks and business logic            |
| Integration   | A micro frontend with its APIs and dependencies |
| Contract      | Expected interfaces between applications        |
| E2E           | Complete customer journeys across applications  |

Example: A customer initiates a transfer in Payments and sees the updated transaction in Accounts.

I would test business logic at lower levels and use E2E tests for important cross-application journeys and composition. 

Pasted text(20261226-074641).txt

## **Part 4. Architecture design – Banking portal using Micro Frontends**

### **1. High-level architecture**

**Customer Browser**

Single unified banking experience

**Banking Container / Shell**

Global Header

Navigation

Authentication

Route Manager

Error Handling

Monitoring

Runtime composition

**Accounts**

Balance, transactions

Independent React app

**Payments**

Transfers, beneficiaries

Independent React app

**Investments**

Portfolio, mutual funds

Independent React app

**Profile**

Customer settings

Independent React app

**Backend / API Layer**

API Gateway · BFF · Domain APIs · Identity Provider

**Enterprise Services**

Account · Payment · Investment · Customer services

### **2. Technology stack**

| Layer               | Technology                                                          |
| ------------------- | ------------------------------------------------------------------- |
| Container           | React, TypeScript                                                   |
| Micro frontends     | React, TypeScript                                                   |
| Runtime integration | Webpack 5 Module Federation or another runtime composition solution |
| Routing             | React Router                                                        |
| Shared UI           | Internal npm design-system package                                  |
| State management    | Redux Toolkit / Context where appropriate                           |
| API communication   | REST APIs                                                           |
| Testing             | Jest, React Testing Library, Playwright                             |
| CI/CD               | Jenkins / GitHub Actions                                            |
| Monitoring          | Sentry, Web Vitals                                                  |
| Hosting             | CDN / cloud infrastructure                                          |

### **3. Independent deployment workflow**

Consider four teams:

| Team   | Application | Deployment  |
| ------ | ----------- | ----------- |
| Team 1 | Accounts    | Independent |
| Team 2 | Payments    | Independent |
| Team 3 | Investments | Independent |
| Team 4 | Profile     | Independent |

Example deployment flow:

```plaintext
Payments Team
     |
     v
Git Repository
     |
     v
CI Pipeline
     |
     ├── ESLint
     ├── TypeScript
     ├── Unit Tests
     ├── Build
     └── Security Checks
     |
     v
Deploy Payments Assets to CDN
     |
     v
Publish Remote Entry / Manifest
     |
     v
Container Loads Payments at Runtime
```

If Payments changes its UI, it should not require rebuilding Accounts or Investments, provided their integration contracts remain compatible.

### **4. How would you handle failure?**

Suppose Payments cannot load because its remote JavaScript file returns a network error.

I would implement:

- Error Boundary around the Payments area.
- Loading fallback.
- Network timeout and bounded retry.
- User-friendly error message.
- Monitoring and alerting.
- Rollback to a known-good deployment.

The Accounts and Investments applications should continue to function.

### **5. Senior-level architecture decisions**

These are important points to mention during a system design interview:

1. Split applications by business capability, not by technical layers.
2. Keep shared dependencies minimal.
3. Define ownership of routes, authentication and global state.
4. Use runtime composition when independent deployment is required.
5. Establish versioning and backward-compatible contracts.
6. Build integration testing into every deployment pipeline.
7. Measure performance because multiple applications can increase bundle size.
8. Introduce micro frontends gradually rather than rewriting everything at once.

## **Part 5. Senior React mock interview**

Let's conduct this one question at a time.

I'll act as the interviewer. You answer as a Senior React Developer. I'll evaluate your answer based on:

- Technical correctness.
- Architecture understanding.
- Real-world implementation.
- Trade-offs and failure handling.
- Senior-level decision-making.

**Question 1 of 10**

Architecture design

## **Design a Banking Application using Micro Frontends.**

Your organization has eight React developers divided into four teams:

- Accounts team
- Payments team
- Investments team
- Profile team

All four teams need to develop and deploy their applications independently, but customers should experience one unified banking portal.

**How would you design this architecture?**

Explain these points:

1. What is the responsibility of the container application?
2. How will you integrate the four React applications?
3. How will routing work?
4. How will applications communicate?
5. How will independent deployment work?
6. What happens if the Payments application fails?

Submit my answer

**Interview tip:** Don't just explain what Micro Frontends are. Demonstrate why you chose the architecture, how you would implement it, and what trade-offs you would accept.

Here is how I would answer all six questions in a **Senior React Developer interview**, using a banking application example.

## **1. What is the responsibility of the Container Application?**

The Container Application, also called the **Shell or Host**, is the main entry point of the banking portal.

It provides common functionality and integrates independently developed micro frontends.

Its responsibilities include:

- **Global layout:** Header, sidebar, navigation and footer.
- **Authentication:** Login, logout and session management.
- **Routing:** Decide which micro frontend should load.
- **Integration:** Dynamically load Accounts, Payments, Investments and Profile.
- **Shared services:** Logging, monitoring and configuration.
- **Error handling:** Handle failures without crashing the entire application.
- **Design system:** Maintain a consistent user experience.

Example:

```plaintext
Banking Container
│
├── Header
├── Sidebar
├── Authentication
├── Route Manager
│
├── Accounts Application
├── Payments Application
├── Investments Application
└── Profile Application
```

**Interview statement:** The container should own cross-cutting concerns, while individual micro frontends should own their respective business functionality.

## **2. How will you integrate the four React applications?**

I would prefer **runtime integration using Webpack 5 Module Federation** if the organization needs independent deployment.

Each team maintains its own React application.

Example:

```plaintext
accounts-app
payments-app
investments-app
profile-app
       |
       v
Independent builds
       |
       v
Remote entry files / exposed modules
       |
       v
Banking Container
```

**Step 1: Payments application exposes a component.**

Webpack configuration:

```javascript
new ModuleFederationPlugin({
  name: "payments",
  filename: "remoteEntry.js",

  exposes: {
    "./PaymentsApp": "./src/App"
  },

  shared: ["react", "react-dom"]
});
```

**Step 2: Container consumes the remote.**

```javascript
new ModuleFederationPlugin({
  name: "banking",
  remotes: {
    payments:
      "payments@https://cdn.example.com/payments/remoteEntry.js"
  },

  shared: ["react", "react-dom"]
});
```

**Step 3: Load the remote application.**

```javascript
import React, { Suspense, lazy } from "react";

const PaymentsApp = lazy(
  () => import("payments/PaymentsApp")
);

function PaymentsPage() {
  return (
    <Suspense fallback={<p>Loading Payments...</p>}>
      <PaymentsApp />
    </Suspense>
  );
}
```

The same approach can be used for Accounts, Investments and Profile.

**Senior-level consideration:** React and React DOM should have compatible versions and carefully configured shared dependencies. Otherwise, duplicate React instances can cause runtime problems.

## **3. How will routing work?**

I would maintain top-level routing in the container application.

Each micro frontend can manage its own internal routes.

Example:

| URL                    | Application |
| ---------------------- | ----------- |
| `/banking/accounts`    | Accounts    |
| `/banking/payments`    | Payments    |
| `/banking/investments` | Investments |
| `/banking/profile`     | Profile     |

Container routing:

```javascript
import { BrowserRouter, Routes, Route } from "react-router-dom";

function BankingApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/banking/accounts/*"
          element={<AccountsApp />}
        />

        <Route
          path="/banking/payments/*"
          element={<PaymentsApp />}
        />

        <Route
          path="/banking/investments/*"
          element={<InvestmentsApp />}
        />

        <Route
          path="/banking/profile/*"
          element={<ProfileApp />}
        />
      </Routes>
    </BrowserRouter>
  );
}
```

**Important considerations:**

- Avoid multiple applications independently controlling browser history.
- Define clear route ownership.
- Support browser back and forward.
- Support direct URL access and page refresh.
- Ensure the server serves the container for valid deep links.

For a more advanced setup, the container can pass a shared navigation contract to each micro frontend.

## **4. How will applications communicate?**

I would avoid tightly coupling micro frontends.

I would use three main approaches depending on the requirement.

**Approach 1: Custom events**

Example: Payments completes a transaction and notifies Accounts.

Payments application:

```javascript
window.dispatchEvent(
  new CustomEvent("paymentCompleted", {
    detail: {
      transactionId: "TXN123"
    }
  })
);
```

Accounts application:

```javascript
useEffect(() => {
  const handlePayment = (event) => {
    console.log(event.detail.transactionId);

    // Refresh account transactions
  };

  window.addEventListener(
    "paymentCompleted",
    handlePayment
  );

  return () => {
    window.removeEventListener(
      "paymentCompleted",
      handlePayment
    );
  };
}, []);
```

**Approach 2: URL-based communication**

For example:

```plaintext
/banking/payments?accountId=123
```

Useful for navigation and shareable application state.

**Approach 3: Backend communication**

If Payments updates a transaction, Accounts should fetch the latest transaction data from the backend.

```plaintext
Payments
   |
   v
Payments API
   |
   v
Backend transaction service
   |
   v
Accounts API
   |
   v
Accounts UI refreshes
```

**My preference:** Use custom events for lightweight notifications, URL communication for navigation, and backend APIs as the source of truth for business data.

## **5. How will independent deployment work?**

Each team should have its own CI/CD pipeline.

Example:

**Payments deployment pipeline**

1. Developer pushes code to Payments repository.
2. CI executes ESLint, TypeScript and unit tests.
3. Application is built and production assets are generated.
4. Assets are uploaded to a CDN using versioned, immutable filenames.
5. Remote entry or deployment manifest is published.
6. Container loads the updated Payments application at runtime.

The other three applications have their own pipelines.

For example:

| Application | Deployment  |
| ----------- | ----------- |
| Accounts    | Independent |
| Payments    | Independent |
| Investments | Independent |
| Profile     | Independent |

**Important senior-level points:**

- Backward-compatible contracts.
- Version management.
- Automated integration testing.
- CDN caching and cache invalidation.
- Rollback strategy.
- Monitoring after deployment.

A Payments deployment should not require rebuilding the Accounts application, provided their integration contracts remain compatible.

## **6. What happens if the Payments application fails?**

This is where resilience becomes important.

Suppose the Payments remote application fails to load because the CDN is unavailable.

I would implement:

1. **Error Boundary:** Catch rendering and lazy-loading errors.
2. **Fallback UI:** Display a friendly message in the Payments section.
3. **Retry:** Allow the customer to retry loading.
4. **Monitoring:** Report the failure to Sentry or another monitoring platform.
5. **Rollback:** Restore the previous working remote version if a deployment caused the issue.
6. **Isolation:** Ensure Accounts, Investments and Profile continue working.

Example:

```javascript
function PaymentsFallback() {
  return (
    <div>
      <h3>Payments temporarily unavailable</h3>
      <p>Please try again later.</p>
    </div>
  );
}
```

```javascript
function BankingApp() {
  return (
    <ErrorBoundary fallback={<PaymentsFallback />}>
      <Suspense fallback={<p>Loading Payments...</p>}>
        <PaymentsApp />
      </Suspense>
    </ErrorBoundary>
  );
}
```

In a production implementation, I would scope the Error Boundary specifically around Payments, rather than around the entire banking portal.

Also, a React Error Boundary does not catch every network or asynchronous loading failure. The remote loader must handle timeouts, failed downloads and retry logic explicitly.

## **Final senior-level interview answer**

If the interviewer asks you to summarize the complete architecture, you can say:

I would design the banking portal using a Micro Frontend architecture, where Accounts, Payments, Investments and Profile are independently developed and deployed React applications.

I would create a central Container Application responsible for global navigation, authentication, routing, shared services and application composition.

For runtime integration, I would consider Webpack Module Federation, allowing the container to dynamically load remote applications without requiring a complete rebuild whenever one application changes.

I would maintain top-level routing in the container and allow each micro frontend to manage its internal routes.

For cross-application communication, I would use custom events for lightweight notifications, URL-based communication for navigation, and backend APIs as the source of truth for business data.

Each team would maintain its own CI/CD pipeline, automated tests and deployment process.

Finally, I would implement application-level error boundaries, fallback screens, monitoring and rollback mechanisms so that failure in one micro frontend does not affect the entire banking portal.

My primary focus would be independent team ownership, loose coupling, scalability, security and a consistent customer experience.

## **Test your senior-level understanding**

One important follow-up question:

**Suppose the Payments team deploys a new version of its micro frontend, but the Banking Container is still using the old version of the integration contract. How would you prevent the application from breaking?**

This tests backward compatibility, contract testing, versioning and deployment strategy.
