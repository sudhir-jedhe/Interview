# **Modern React Banking Application Architecture**

For a senior React developer interview, I would design a banking application using a **feature-based modular architecture**, TypeScript, reusable design-system components, centralized API management, automated testing, CI/CD and production observability.

The architecture should support:

- Multiple banking modules such as Accounts, Payments, Transfers, Cards and Investments.
- Secure authentication and role-based authorization.
- Independent development by multiple teams.
- Reusable UI components and business logic.
- High performance and scalability.
- Reliable deployments without affecting the entire application.

Let's design this as a real-world banking platform.

## **1. High-level architecture**

**Users / Banking Customers / Administrators**

Desktop · Mobile · Tablet

**CDN / WAF / Load Balancer**

TLS · Security headers · Static assets · Routing

**Frontend – React + TypeScript**

Authentication

Dashboard

Accounts

Payments

Transfers

Cards

Investments

Customer Profile

**Shared platform**

Design System · Routing · Auth · API Client · State · Telemetry

**API Gateway / Backend-for-Frontend (BFF)**

Authentication · Authorization · Rate limiting · API aggregation

Customer Service

Account Service

Payment Service

Transaction Service

Card Service

Notification Service

**Data and infrastructure**

Databases · Cache · Message Broker · Audit Logs · Monitoring

This is a logical architecture. Services may be deployed independently, while the frontend can start as a modular monolith and evolve into microfrontends when organizational needs justify it.

## **2. Recommended technology stack**

| Layer             | Technology                             |
| ----------------- | -------------------------------------- |
| UI                | React + TypeScript                     |
| Build             | Vite                                   |
| Routing           | React Router                           |
| Server state      | TanStack Query                         |
| Client state      | Redux Toolkit                          |
| Forms             | React Hook Form                        |
| Validation        | Zod                                    |
| Styling           | CSS Modules / SCSS / design tokens     |
| API               | REST / OpenAPI                         |
| Authentication    | OIDC / OAuth 2.0                       |
| Unit testing      | Vitest / Jest                          |
| Component testing | React Testing Library                  |
| E2E testing       | Playwright                             |
| Monorepo          | Nx / Turborepo                         |
| CI/CD             | Jenkins / GitHub Actions               |
| Monitoring        | Sentry / OpenTelemetry / RUM           |
| Deployment        | Docker + CDN / Kubernetes where needed |

**Important architectural decision:** Don't put everything into Redux.

- TanStack Query: API data, caching, retries, invalidation and server synchronization.
- Redux Toolkit: shared client-side state such as UI workflows and cross-feature interactions.
- React state: local component state.
- URL state: filters, pagination, search and navigation context.

## **3. Standardized project and folder structure**

For a large banking application, I recommend a feature/domain-based structure rather than grouping the entire application only by file type.

Example:

```plaintext
banking-platform/
│
├── apps/
│   └── banking-web/
│       ├── public/
│       └── src/
│           ├── app/
│           │   ├── App.tsx
│           │   ├── router.tsx
│           │   ├── providers.tsx
│           │   └── store.ts
│           │
│           ├── features/
│           │   ├── authentication/
│           │   ├── dashboard/
│           │   ├── accounts/
│           │   ├── payments/
│           │   ├── transfers/
│           │   ├── cards/
│           │   └── investments/
│           │
│           ├── shared/
│           │   ├── components/
│           │   ├── hooks/
│           │   ├── utils/
│           │   ├── constants/
│           │   └── types/
│           │
│           ├── services/
│           │   ├── api-client.ts
│           │   ├── auth-service.ts
│           │   └── error-handler.ts
│           │
│           ├── styles/
│           └── main.tsx
│
├── packages/
│   ├── design-system/
│   ├── api-contracts/
│   ├── shared-utils/
│   ├── eslint-config/
│   └── tsconfig/
│
├── tests/
├── package.json
└── nx.json
```

### **Example: Payments feature**

Each feature owns its UI, API integration, business rules and tests.

```plaintext
features/payments/
│
├── components/
│   ├── PaymentForm.tsx
│   ├── PaymentConfirmation.tsx
│   └── PaymentHistory.tsx
│
├── hooks/
│   ├── usePayments.ts
│   └── usePaymentValidation.ts
│
├── services/
│   └── payment-api.ts
│
├── schemas/
│   └── payment-schema.ts
│
├── types/
│   └── payment.types.ts
│
├── pages/
│   └── PaymentsPage.tsx
│
└── __tests__/
```

**Why feature-based architecture?**

Suppose the Payments team needs to change payment validation.

They can work primarily inside the Payments feature without modifying the Accounts, Cards or Investments modules.

This improves:

- Code ownership.
- Maintainability.
- Reusability.
- Independent testing.
- Team collaboration.

## **4. Design system and reusable UI components**

I would build a centralized design system instead of allowing each team to create its own buttons, inputs and modal components.

**Banking design system**

**Buttons**

Primary

Secondary

Danger

**Form controls**

Input · Select · Checkbox

Radio · Validation

**Feedback**

Toast · Dialog · Alert

Loading · Error state

**Data display**

Table · Card · Charts

Pagination · Skeleton

**Design tokens**

```css
:root {
  --color-primary: #1456a0;
  --color-success: #16834a;
  --color-danger: #c93636;

  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;

  --radius-md: 8px;
}
```

Example reusable button:

```typescript
type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
  onClick?: () => void;
};

function Button({
  children,
  variant = "primary",
  disabled,
  onClick
}: ButtonProps) {
  return (
    <button
      className={`btn btn-${variant}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

A design-system package should also define accessibility behavior, keyboard interactions, focus management, error states and responsive behavior.

## **5. API layer and state management**

I would avoid calling APIs directly from every component.

Use this flow:

**React component**

**Custom hook – useAccounts()**

**Account service**

**Central API client**

**Backend API / BFF**

Example:

```typescript
// services/api-client.ts

const API_BASE_URL = "/api";

export async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...options?.headers
      }
    }
  );

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}
```

Account service:

```typescript
// features/accounts/services/account-api.ts

export function getAccounts() {
  return apiRequest<Account[]>("/accounts");
}
```

Custom hook:

```typescript
import { useQuery } from "@tanstack/react-query";

function useAccounts() {
  return useQuery({
    queryKey: ["accounts"],
    queryFn: getAccounts,
    staleTime: 30_000
  });
}
```

Component:

```typescript
function AccountsPage() {
  const { data, isLoading, isError } = useAccounts();

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Unable to load accounts.</p>;

  return <AccountList accounts={data ?? []} />;
}
```

**Banking-specific security:** The example illustrates the API boundary, not a complete authentication implementation. Session cookies should be configured securely on the server, and state-changing requests need appropriate CSRF protection. The backend must independently enforce account ownership, permissions, transaction limits and business rules. Never trust frontend authorization alone.

## **6. Authentication and authorization architecture**

Use a centralized authentication strategy.

**Login / Identity Provider**

OIDC / OAuth 2.0

**Authentication callback**

**Session management / Auth provider**

**Customer**

Own accounts

**Administrator**

Authorized operations

Important controls:

- Secure, HttpOnly, SameSite cookies.
- Appropriate session expiry and renewal.
- Role-based access control (RBAC).
- Fine-grained authorization at API level.
- Multi-factor authentication for sensitive operations.
- CSRF and XSS protections.
- Audit logging for financial operations.

## **7. Developer tooling and automation**

For a team of 8 developers, I would standardize:

| Tool                  | Purpose                                 |
| --------------------- | --------------------------------------- |
| TypeScript            | Static type checking                    |
| ESLint                | Code quality                            |
| Prettier              | Formatting                              |
| Husky                 | Git hooks                               |
| lint-staged           | Run checks on changed files             |
| Storybook             | Component development and documentation |
| Jira                  | Sprint and task tracking                |
| GitHub / Bitbucket    | Source control                          |
| SonarQube             | Static code analysis                    |
| Renovate / Dependabot | Dependency updates                      |

Example pre-commit:

```json
{
  "scripts": {
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "build": "vite build"
  }
}
```

Local Git hooks improve developer feedback, but CI checks and branch protection must enforce quality because hooks can be bypassed.

## **8. Testing architecture**

| Testing level     | What to test                           | Tool                       |
| ----------------- | -------------------------------------- | -------------------------- |
| Unit              | Utilities, calculations, validation    | Vitest                     |
| Component         | Forms, buttons, loading states         | React Testing Library      |
| Integration       | API and feature workflows              | RTL / MSW                  |
| E2E               | Login, transfer, payment journeys      | Playwright                 |
| Visual regression | Design-system consistency              | Storybook / visual testing |
| Security          | Authorization and vulnerability checks | SAST / DAST                |

Example banking transfer test scenarios:

1. Successful transfer.
2. Insufficient balance.
3. Invalid beneficiary.
4. Double-click on Submit.
5. API timeout.
6. Unauthorized transaction.
7. Duplicate transaction/idempotency.
8. User navigates away during submission.

Financial transaction correctness must be enforced by the backend. Frontend tests verify the user experience and client behavior, not financial integrity by themselves.

## **9. Production monitoring and performance**

I would monitor both frontend experience and backend/API health.

| Area            | Metrics                                      |
| --------------- | -------------------------------------------- |
| Core Web Vitals | LCP, INP, CLS                                |
| API             | Latency, error rate, throughput              |
| JavaScript      | Runtime errors, unhandled rejections         |
| User experience | Page loading, route transitions              |
| Infrastructure  | CPU, memory, availability                    |
| Security        | Authentication failures, suspicious activity |

Tools can include Sentry, OpenTelemetry, Grafana and a Real User Monitoring platform.

Use correlation IDs to trace a request from the browser through the BFF and backend services. Never send passwords, access tokens, full account numbers or sensitive transaction details into telemetry.

For Core Web Vitals, target the good thresholds at the 75th percentile:

- LCP: 2.5 seconds or less.
- INP: 200 ms or less.
- CLS: 0.1 or less.

## **10. CI/CD and development environments**

I would maintain separate environments:

- Local: developer environment.
- Development: continuous integration.
- QA: functional and integration testing.
- UAT: business validation.
- Staging: production-like verification.
- Production: live banking application.

Example pipeline:

1. **Developer creates pull request**
2. **Quality checks** – ESLint, TypeScript, unit tests, SonarQube.
3. **Build** – optimized production bundle.
4. **Security checks** – dependency scanning and applicable security tests.
5. **Deploy to QA / staging** – integration and E2E tests.
6. **Approval and production deployment**
7. **Post-deployment monitoring** – health checks and rollback if needed.

For financial applications, use controlled releases, feature flags, deployment approvals and a tested rollback strategy.

# **11. Monolith vs Monorepo vs Microfrontend**

This is one of the most important architecture discussions for a senior developer.

First, understand that these three terms describe different things.

| Architecture  | Meaning                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------- |
| Monolith      | One application is built and deployed as a single unit.                                     |
| Monorepo      | Multiple applications and libraries are maintained in one Git repository.                   |
| Microfrontend | One frontend is divided into independently developed and potentially deployed applications. |

They are not mutually exclusive. You can have microfrontends inside a monorepo.

### **A. Modular monolith**

**One React application**

**Accounts**

**Payments**

**Transfers**

**Cards**

**Investments**

**Dashboard**

Shared components, routing, state and API layer

One build and deployment unit, with clear internal feature boundaries.

Advantages:

- Simple deployment.
- Easier integration testing.
- Shared dependencies.
- Easier debugging.
- Less runtime complexity.

Disadvantages:

- Large build as the application grows.
- Teams may conflict over shared code.
- Releases are coordinated.
- A shared deployment can affect the entire frontend.

### **B. Microfrontend architecture**

**Banking application – Shell / Host**

Navigation · Authentication · Layout · Routing

**Accounts MFE**

Team A

Independent deployment

**Payments MFE**

Team B

Independent deployment

**Cards MFE**

Team C

Independent deployment

**Investments MFE**

Team D

Independent deployment

**Shared platform packages**

Design system · Auth contracts · API contracts · Telemetry

Advantages:

- Independent team ownership.
- Independent deployments.
- Smaller application boundaries.
- Technology migration can happen incrementally.
- Failures can be isolated to a feature with proper runtime boundaries.

Disadvantages:

- More complex deployment.
- Dependency version conflicts.
- Runtime integration failures.
- Duplicate libraries if dependencies are not shared.
- Cross-application testing becomes more difficult.
- Authentication and state synchronization need clear contracts.

**My recommendation:** Start with a modular monolith. Adopt microfrontends only when independent team ownership and deployment are genuine business requirements. Nx's current architecture guidance also emphasizes this trade-off.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://nx.dev\&sz=32)

Nx+1

# **12. Deep dive: Microfrontend architecture**

Let's assume our banking company has four frontend teams.

| Team   | Ownership   | Responsibility                       |
| ------ | ----------- | ------------------------------------ |
| Team A | Accounts    | Balance, statements, account details |
| Team B | Payments    | Payment initiation and history       |
| Team C | Cards       | Card details, block/unblock          |
| Team D | Investments | Portfolio and investments            |

Each team owns its own frontend application.

### **How do these applications work together?**

There are three important concepts:

1. Shell application (Host).
2. Remote applications.
3. Module Federation.

## **13. What is Module Federation?**

Module Federation is a feature that allows independently built JavaScript applications to expose and consume modules at runtime.

In simple words:

**One React application can load a component from another React application without bundling that component into its own build at compile time.**

Example:

- Banking Shell exposes the main layout.
- Accounts application exposes `AccountsPage`.
- Payments application exposes `PaymentsPage`.
- The Shell dynamically loads these pages.

[Webpack Module Federation: Clearly Explained With a Simple Example | by Lovepreet Singh | Frontend For Everyone | Medium](https://images.openai.com/static-rsc-4/YlFqlQkHU28Sit7DqegEIP62eOJW5cHbNlo5Uvg8jQbKcNTSbaxtZquRXaM52hfac-fri-zT2FUtt5bq8-KHInFiGXYb1bC1Hr623bf672510Tn4sKNOLkFMoCQ4wQhomElPYBwZQdTqxIVvQ9CsgMF-t8nu8hACcqggaTKrTsA?purpose=inline)

[medium.com](https://medium.com/frontend-for-everyone/module-federation-clearly-explained-with-a-simple-example-5aa761bfef8c?utm_source=chatgpt.com)

### **Important terminology**

| Term                | Meaning                                                   |
| ------------------- | --------------------------------------------------------- |
| Host                | Application that loads remote modules.                    |
| Remote              | Application that exposes modules.                         |
| Exposes             | Components/modules made available by a remote.            |
| Remotes             | Remote applications configured in a host.                 |
| Shared dependencies | Libraries shared across host and remotes.                 |
| Runtime loading     | Loading a remote module while the application is running. |

## **14. Practical implementation using React + Webpack 5**

Let's implement a simplified banking example.

We will create:

```plaintext
banking-mf/
│
├── shell/              # Host application
│
├── accounts/           # Remote application
│
└── payments/           # Remote application
```

Assume:

- Shell runs on port 3000.
- Accounts runs on port 3001.
- Payments runs on port 3002.

### **Step 1: Configure the Accounts remote**

Install the Module Federation-capable Webpack 5 setup and configure its plugin.

`accounts/webpack.config.js`

```javascript

const ModuleFederationPlugin =
  require("webpack").container.ModuleFederationPlugin;

module.exports = {
  output: {
    publicPath: "auto"
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "accounts",
      filename: "remoteEntry.js",

      exposes: {
        "./AccountsPage":
          "./src/AccountsPage"
      },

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
    })
  ]
};

```

What happens here?

- `name`: identifies the remote.
- `filename`: generates the remote entry file.
- `exposes`: publishes the AccountsPage component.
- `shared`: allows React dependencies to be shared.

### **Step 2: Create the exposed component**

`accounts/src/AccountsPage.tsx`

```typescript

import React from "react";

export default function AccountsPage() {
  return (
    <div>
      <h2>My Accounts</h2>

      <p>Savings Account: ₹1,50,000</p>
      <p>Current Account: ₹80,000</p>
    </div>
  );
}

```

This component is now available for consumption by the Shell.

### **Step 3: Configure the Shell host**

`shell/webpack.config.js`

```javascript

const ModuleFederationPlugin =
  require("webpack").container.ModuleFederationPlugin;

module.exports = {
  output: {
    publicPath: "auto"
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "shell",

      remotes: {
        accounts:
          "accounts@http://localhost:3001/remoteEntry.js",

        payments:
          "payments@http://localhost:3002/remoteEntry.js"
      },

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
    })
  ]
};

```

The Shell now knows where to find the remote applications.

### **Step 4: Load the remote dynamically**

`shell/src/App.tsx`

```typescript

import React, { lazy, Suspense } from "react";

const AccountsPage = lazy(
  () => import("accounts/AccountsPage")
);

const PaymentsPage = lazy(
  () => import("payments/PaymentsPage")
);

export default function App() {
  return (
    <div>
      <h1>Banking Dashboard</h1>

      <Suspense fallback={<p>Loading Accounts...</p>}>
        <AccountsPage />
      </Suspense>

      <Suspense fallback={<p>Loading Payments...</p>}>
        <PaymentsPage />
      </Suspense>
    </div>
  );
}

```

In a TypeScript project, declare the remote module types (or generate them through your federation tooling), so TypeScript can understand these imports.

For example:

```typescript
declare module "accounts/AccountsPage" {
  import { ComponentType } from "react";

  const AccountsPage: ComponentType;
  export default AccountsPage;
}
```

### **Step 5: What happens at runtime?**

1. **User opens banking application**

   Browser loads Shell from port 3000.
2. **Shell initializes Module Federation**

   It identifies the configured remote applications.
3. **Shell loads remoteEntry.js**

   It fetches the Accounts remote entry from port 3001.
4. **Shell requests AccountsPage**

   The remote module is loaded and evaluated.
5. **React renders AccountsPage**

   The Accounts component appears inside the Shell.

This is runtime composition rather than a traditional compile-time import from a local source folder.

The configuration above is a simplified Webpack 5 illustration. Production setup also needs compatible bundler configuration, remote type handling, asset paths, deployment URLs, error boundaries and version management.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://module-federation.io\&sz=32)

Module federation+1

# **15. How do you share dependencies between microfrontends?**

Suppose Shell, Accounts and Payments each bundle their own React dependency.

This can cause:

- Duplicate JavaScript.
- Larger bundles.
- Increased download time.
- React context and hooks problems if different React instances are loaded.

We configure shared dependencies:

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

### **What does&#x20;**`singleton: true`**&#x20;mean?**

It tells Module Federation to use a single shared instance of that dependency in the federation runtime.

Other useful options:

| Option            | Purpose                               |
| ----------------- | ------------------------------------- |
| `singleton`       | Use one shared instance               |
| `requiredVersion` | Specify compatible dependency version |
| `strictVersion`   | Reject incompatible versions          |
| `eager`           | Load shared dependency eagerly        |

**Senior interview point:** Share only dependencies that need to be shared. Don't share every library by default. React and React DOM are common singleton candidates.

# **16. How do you share state between microfrontends?**

This is a very important interview question.

Suppose:

- Accounts MFE displays account details.
- Payments MFE needs the selected account.
- Shell manages the logged-in user's navigation.

There are several approaches.

| Approach       | When to use                                          |
| -------------- | ---------------------------------------------------- |
| Props          | Parent-to-child communication                        |
| Context API    | Shared state within a React application boundary     |
| Redux          | Coordinated shared client state, if genuinely needed |
| Custom events  | Loosely coupled communication                        |
| URL parameters | Share navigation context                             |
| Backend API    | Shared business data and source of truth             |

### **Example: Custom event communication**

Accounts MFE:

```javascript
window.dispatchEvent(
  new CustomEvent("account-selected", {
    detail: {
      accountId: "ACC101"
    }
  })
);
```

Payments MFE:

```javascript
useEffect(() => {
  function handleAccount(event) {
    console.log(event.detail.accountId);
  }

  window.addEventListener(
    "account-selected",
    handleAccount
  );

  return () => {
    window.removeEventListener(
      "account-selected",
      handleAccount
    );
  };
}, []);
```

This allows independent applications to communicate without directly importing each other's internal code.

**Production recommendation:** Define versioned event contracts and TypeScript interfaces. Don't use the browser's global event system as an uncontrolled shared-state mechanism.

For sensitive banking data, don't broadcast account balances, credentials or transaction details unnecessarily. Pass identifiers where appropriate and fetch authorized data from the backend.

# **17. How do you handle routing in microfrontends?**

There are two common approaches.

**Approach A: Shell owns routing**

```plaintext
/banking/accounts/*       → Accounts MFE
/banking/payments/*       → Payments MFE
/banking/cards/*          → Cards MFE
/banking/investments/*    → Investments MFE
```

The Shell decides which remote should be loaded.

**Approach B: Each remote owns its internal routing**

```plaintext
/banking/accounts
    /overview
    /statements
    /details

/banking/payments
    /history
    /beneficiary
    /transfer
```

My recommendation:

- Shell owns top-level navigation.
- Each remote owns its internal feature routes.
- Define a routing contract between Shell and remote.
- Support browser back/forward navigation.
- Ensure deep links work after a page refresh.

# **18. How do you deploy microfrontends independently?**

This is one of the biggest advantages of Module Federation.

Suppose the Accounts team makes a change.

They can:

1. Build the Accounts application.
2. Run unit, integration and contract tests.
3. Deploy the new remote assets.
4. Publish the new remote manifest or entry reference.
5. Verify the remote with the Shell.
6. Roll back to the previous version if required.

The Shell doesn't necessarily need to be redeployed.

**Independent deployment**

**Shell**

v1.0

Deployed separately

**Accounts**

v2.1

Updated independently

**Payments**

v1.4

No deployment required

**Cards**

v1.2

No deployment required

Illustrative version numbers.

### **Important production considerations**

- Use immutable, versioned asset filenames.
- Publish remote manifests atomically.
- Keep old assets available during deployment transitions.
- Maintain backward-compatible contracts.
- Use staged rollout and rollback.
- Test the Shell against the exact remote versions being promoted.

Independent deployments introduce a risk called **version skew**: the Shell and remote may be running versions that were not tested together.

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

# **20. How do you handle authentication in microfrontends?**

This is especially important for a banking system.

My recommended approach:

1. Centralize authentication in the Shell or a shared identity integration.
2. Use an approved identity provider with OIDC/OAuth 2.0.
3. Prefer secure session cookies or a properly designed BFF architecture.
4. Ensure every remote API independently validates the session and permissions.
5. Avoid storing credentials or long-lived access tokens in shared global state.
6. Enforce authorization on the backend, not only in the Shell.

**Important:** Loading a remote component does not grant it permission to access banking data. Every API request must be independently authorized.

# **21. Testing microfrontends**

Microfrontend testing needs additional layers beyond normal React testing.

| Testing level | Responsibility                                       |
| ------------- | ---------------------------------------------------- |
| Unit          | Test individual remote components                    |
| Component     | Test remote UI interactions                          |
| Contract      | Verify Shell and remote interfaces                   |
| Integration   | Test remote loading inside Shell                     |
| E2E           | Test complete banking journeys                       |
| Compatibility | Test supported host/remote version combinations      |
| Resilience    | Test remote unavailable and failed loading scenarios |

Example critical E2E journey:

```plaintext
Login
  ↓
Open Accounts
  ↓
Select account
  ↓
Open Payments
  ↓
Select beneficiary
  ↓
Initiate transfer
  ↓
Confirm transaction
  ↓
Verify transaction status
```

Use mock data in automated tests. Use controlled test accounts and environments for integration tests.

# **22. What is the difference between Webpack Module Federation and modern Vite-based federation?**

This is a useful current architecture discussion.

Module Federation is not limited to Webpack anymore.

| Webpack 5 federation                                | Vite-based federation                                 |
| --------------------------------------------------- | ----------------------------------------------------- |
| Built into Webpack 5 through its federation plugin. | Uses a Module Federation plugin integrated with Vite. |
| Mature Webpack ecosystem.                           | Vite development workflow.                            |
| Uses Webpack configuration.                         | Uses Vite configuration and federation plugin.        |
| Common in existing enterprise applications.         | Useful for newer Vite-based projects.                 |

Current tooling worth knowing:

- [Module Federation official integration documentation](https://module-federation.io/integrations/bundler/webpack?utm_source=chatgpt.com)
- [Nx Vite Module Federation guide](https://nx.dev/docs/kb/vite-module-federation?utm_source=chatgpt.com)
- [Nx React Microfrontend template](https://nx.dev/docs/templates/react-mfe?utm_source=chatgpt.com)

A particularly relevant current detail: Nx v23 introduced consumer/provider generators for its newer Module Federation setup, and Nx v24 removed its older Module Federation wrapper APIs. Avoid blindly copying old Nx `host`/`remote` tutorials into a new workspace.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://nx.dev\&sz=32)

Nx+1

# **23. Server Components vs Client Components – where do they fit?**

Another important modern architecture topic.

| Server Components                                                       | Client Components                                  |
| ----------------------------------------------------------------------- | -------------------------------------------------- |
| Render in a server environment.                                         | Run in the browser for interactivity.              |
| Can access server-side data sources.                                    | Handle user interactions and browser APIs.         |
| Do not send their component implementation as normal client JavaScript. | Their JavaScript is included in the client bundle. |
| Cannot use client hooks like `useState` and `useEffect`.                | Can use React hooks and event handlers.            |

React recommends considering a framework for building a complete application, rather than assuming every React application needs to be built from scratch.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://react.dev\&sz=32)

React+1

For a banking application:

- Public pages: SSR or SSG where appropriate.
- Authenticated interactive dashboard: client components for interactive workflows.
- Server-side rendering: useful when the application's framework and security model support it.
- Sensitive customer information: never accidentally expose server-only data through rendered output or client payloads.

**Important:** Server Components and Module Federation solve different architectural problems. They are not interchangeable, and combining them requires compatible framework and federation tooling.

# **24. Final architecture recommendation**

For a large banking platform, I would propose this evolution:

Phase 1

**Modular React application**

Feature-based architecture, TypeScript, design system, centralized API layer, automated testing.

Phase 2

**Monorepo**

Introduce Nx or Turborepo, shared libraries, dependency boundaries and affected builds.

Phase 3

**Microfrontends**

Separate Accounts, Payments, Cards and Investments when independent deployment and team ownership justify it.

Phase 4

**Enterprise platform**

Runtime observability, resilient remote loading, security governance, versioned contracts and controlled releases.

## **25. The five architecture questions to prepare for your senior interview**

| Priority | Architecture question                        | What to demonstrate                              |
| -------- | -------------------------------------------- | ------------------------------------------------ |
| 1        | Design a scalable React banking application  | Complete architecture and folder structure       |
| 2        | Monolith vs Monorepo vs Microfrontend        | Trade-offs and decision-making                   |
| 3        | Explain Module Federation                    | Host, remote, shared dependencies and deployment |
| 4        | Server Components vs Client Components       | SSR, CSR, SSG and data boundaries                |
| 5        | Design state management and API architecture | Redux, TanStack Query, API layer and caching     |

**My strongest recommendation:** Be able to explain why you would *not* immediately choose microfrontends. A senior architect is expected to justify complexity based on team size, release independence, deployment requirements and operational cost—not simply choose the newest technology.

For your next interview practice, I recommend going deeper into a complete **React banking microfrontend implementation**, including Shell, Accounts remote, Payments remote, authentication, routing, shared state, deployment and failure handling.

# **Complete React Banking Microfrontend Implementation**

Let's build a realistic enterprise banking application using three independently deployable React applications:

1. **Shell application** – Main application, navigation, authentication, routing and shared layout.
2. **Accounts remote** – Account overview, balances and account details.
3. **Payments remote** – Beneficiary selection, payment initiation and payment history.

We'll use **React + TypeScript + Webpack 5 Module Federation** for this implementation.

The objective is to understand how multiple frontend applications work together while remaining independently developed and deployed.

## **1. Application architecture**

**Customer browser**

[https://bank.example.com](https://bank.example.com?utm_source=chatgpt.com)

**Shell – Host application**

Authentication

Navigation

Route management

Session context

**Module Federation Runtime**

**Accounts remote**

Port 3001

Account overview

Balance and statements

Account details

**Payments remote**

Port 3002

Beneficiaries

Payment initiation

Payment history

**Shared platform**

Design system · Type contracts · API client · Telemetry

**Backend for Frontend / API Gateway**

Identity · Accounts API · Payments API · Authorization

### **Application responsibilities**

| Responsibility          | Owner                     |
| ----------------------- | ------------------------- |
| Login and logout        | Shell / Identity Provider |
| Navigation and layout   | Shell                     |
| Top-level routing       | Shell                     |
| Account information     | Accounts remote           |
| Payment workflow        | Payments remote           |
| Session context         | Shell                     |
| API authorization       | Backend                   |
| UI consistency          | Shared design system      |
| Independent deployments | Each application          |

**Architecture decision:** The Shell owns authentication and top-level routing. Each remote owns its internal feature pages. The backend remains the source of truth for authentication, permissions, account balances and transactions.

## **2. Technology stack**

| Technology                   | Purpose                           |
| ---------------------------- | --------------------------------- |
| React + TypeScript           | Frontend                          |
| Webpack 5                    | Bundling                          |
| Module Federation            | Runtime integration               |
| React Router                 | Routing                           |
| Redux Toolkit                | Shared client-side workflow state |
| TanStack Query               | Server-state management           |
| React Error Boundary         | Remote failure isolation          |
| Jest / React Testing Library | Unit and component tests          |
| Playwright                   | End-to-end tests                  |
| Jenkins                      | CI/CD                             |
| Docker / CDN                 | Deployment                        |

For this walkthrough, we will use Webpack 5 so that the host/remote mechanics are explicit and easy to explain in interviews.

## **3. Project structure**

```plaintext
banking-microfrontend/
│
├── shell/
│   ├── src/
│   │   ├── app/
│   │   │   ├── App.tsx
│   │   │   └── router.tsx
│   │   ├── auth/
│   │   │   ├── AuthProvider.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── RemoteErrorBoundary.tsx
│   │   ├── store/
│   │   │   └── store.ts
│   │   ├── types/
│   │   │   └── remotes.d.ts
│   │   └── main.tsx
│   └── webpack.config.js
│
├── accounts/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── AccountsPage.tsx
│   │   │   └── AccountDetails.tsx
│   │   ├── components/
│   │   ├── services/
│   │   │   └── account-api.ts
│   │   ├── hooks/
│   │   ├── App.tsx
│   │   └── bootstrap.tsx
│   └── webpack.config.js
│
├── payments/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── PaymentsPage.tsx
│   │   │   └── PaymentHistory.tsx
│   │   ├── components/
│   │   ├── services/
│   │   │   └── payment-api.ts
│   │   ├── hooks/
│   │   ├── App.tsx
│   │   └── bootstrap.tsx
│   └── webpack.config.js
│
└── packages/
    ├── shared-types/
    ├── design-system/
    └── shared-utils/
```

Each application has its own build and deployment pipeline.

## **4. Configure the three applications**

### **Step 1: Install dependencies**

Use a consistent React and Webpack version across the three applications.

Example dependencies:

```bash
npm install react react-dom react-router-dom
npm install @reduxjs/toolkit react-redux
npm install @tanstack/react-query
npm install
```

Webpack build dependencies:

```bash
npm install -D webpack webpack-cli webpack-dev-server
npm install -D html-webpack-plugin
npm install -D typescript ts-loader
npm install -D @types/react @types/react-dom
```

For production, pin compatible dependency versions in the lockfile and use the same React major version across the federation applications.

### **Step 2: Configure the Accounts remote**

`accounts/webpack.config.js`

```javascript

const HtmlWebpackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin =
  require("webpack").container.ModuleFederationPlugin;

module.exports = {
  mode: "development",

  entry: "./src/index.tsx",

  devServer: {
    port: 3001,
    historyApiFallback: true,
    headers: {
      "Access-Control-Allow-Origin": "*"
    }
  },

  output: {
    publicPath: "auto",
    clean: true
  },

  resolve: {
    extensions: [".tsx", ".ts", ".jsx", ".js"]
  },

  module: {
    rules: [
      {
        test: /\.tsx?$/,
        loader: "ts-loader",
        exclude: /node_modules/
      }
    ]
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "accounts",
      filename: "remoteEntry.js",

      exposes: {
        "./AccountsApp": "./src/App"
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^18.3.0"
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "^18.3.0"
        },

        "react-router-dom": {
          singleton: true,
          requiredVersion: "^6.28.0"
        }
      }
    }),

    new HtmlWebpackPlugin({
      template: "./public/index.html"
    })
  ]
};

```

The Accounts remote exposes one application entry point called `AccountsApp`.

### **Step 3: Configure the Payments remote**

`payments/webpack.config.js`

The configuration is almost identical, except for the application name, port and exposed module.

```javascript

const HtmlWebpackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin =
  require("webpack").container.ModuleFederationPlugin;

module.exports = {
  mode: "development",

  entry: "./src/index.tsx",

  devServer: {
    port: 3002,
    historyApiFallback: true
  },

  output: {
    publicPath: "auto",
    clean: true
  },

  resolve: {
    extensions: [".tsx", ".ts", ".jsx", ".js"]
  },

  module: {
    rules: [
      {
        test: /\.tsx?$/,
        loader: "ts-loader",
        exclude: /node_modules/
      }
    ]
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "payments",
      filename: "remoteEntry.js",

      exposes: {
        "./PaymentsApp": "./src/App"
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^18.3.0"
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "^18.3.0"
        },

        "react-router-dom": {
          singleton: true,
          requiredVersion: "^6.28.0"
        }
      }
    }),

    new HtmlWebpackPlugin({
      template: "./public/index.html"
    })
  ]
};

```

### **Step 4: Configure the Shell host**

`shell/webpack.config.js`

This is the most important configuration because the Shell connects both remote applications.

```javascript

const HtmlWebpackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin =
  require("webpack").container.ModuleFederationPlugin;

module.exports = {
  mode: "development",

  entry: "./src/index.tsx",

  devServer: {
    port: 3000,
    historyApiFallback: true
  },

  output: {
    publicPath: "auto",
    clean: true
  },

  resolve: {
    extensions: [".tsx", ".ts", ".jsx", ".js"]
  },

  module: {
    rules: [
      {
        test: /\.tsx?$/,
        loader: "ts-loader",
        exclude: /node_modules/
      }
    ]
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "shell",

      remotes: {
        accounts:
          "accounts@http://localhost:3001/remoteEntry.js",

        payments:
          "payments@http://localhost:3002/remoteEntry.js"
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^18.3.0"
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "^18.3.0"
        },

        "react-router-dom": {
          singleton: true,
          requiredVersion: "^6.28.0"
        }
      }
    }),

    new HtmlWebpackPlugin({
      template: "./public/index.html"
    })
  ]
};

```

### **Step 5: Configure TypeScript remote declarations**

`shell/src/types/remotes.d.ts`

```typescript
declare module "accounts/AccountsApp" {
  import { ComponentType } from "react";

  const AccountsApp: ComponentType;
  export default AccountsApp;
}

declare module "payments/PaymentsApp" {
  import { ComponentType } from "react";

  const PaymentsApp: ComponentType;
  export default PaymentsApp;
}
```

These declarations tell TypeScript that the remote modules exist, even though they are loaded at runtime.

### **Step 6: Start the applications**

Each application needs its own development script:

```json
{
  "scripts": {
    "start": "webpack serve --mode development",
    "build": "webpack --mode production"
  }
}
```

Start each application in a separate terminal:

```bash
# Terminal 1
cd accounts
npm start

# Terminal 2
cd payments
npm start

# Terminal 3
cd shell
npm start
```

**Local development URLs**

Shell

3000

Accounts remote

3001

Payments remote

3002

The remote entry URLs are:

```plaintext
http://localhost:3001/remoteEntry.js
http://localhost:3002/remoteEntry.js
```

These are loaded by the Shell at runtime.

## **5. Implement the Shell application**

The Shell owns the main layout and navigation.

`Shell/src/App.tsx`

```typescript

import React, { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  NavLink
} from "react-router-dom";

import AuthProvider from "./auth/AuthProvider";
import ProtectedRoute from "./auth/ProtectedRoute";
import RemoteErrorBoundary from "./components/RemoteErrorBoundary";

const AccountsApp = lazy(
  () => import("accounts/AccountsApp")
);

const PaymentsApp = lazy(
  () => import("payments/PaymentsApp")
);

function Dashboard() {
  return <h2>Welcome to Banking Dashboard</h2>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <header>
          <h1>My Banking</h1>

          <nav>
            <NavLink to="/dashboard">Dashboard</NavLink>
            {" | "}
            <NavLink to="/accounts">Accounts</NavLink>
            {" | "}
            <NavLink to="/payments">Payments</NavLink>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={
              <Navigate to="/dashboard" replace />
            } />

            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />

            <Route path="/accounts/*" element={
              <ProtectedRoute>
                <RemoteErrorBoundary>
                  <Suspense fallback={<p>Loading Accounts...</p>}>
                    <AccountsApp />
                  </Suspense>
                </RemoteErrorBoundary>
              </ProtectedRoute>
            } />

            <Route path="/payments/*" element={
              <ProtectedRoute>
                <RemoteErrorBoundary>
                  <Suspense fallback={<p>Loading Payments...</p>}>
                    <PaymentsApp />
                  </Suspense>
                </RemoteErrorBoundary>
              </ProtectedRoute>
            } />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}

```

Notice the `/*` in the remote routes. It allows nested routes inside the remote application.

## **6. Authentication implementation**

Authentication should be centralized, not independently implemented by Accounts and Payments.

The recommended production design is:

```plaintext
User
  ↓
Shell
  ↓
Identity Provider (OIDC)
  ↓
Backend session / BFF
  ↓
Shell checks session
  ↓
Protected routes
  ↓
Accounts and Payments
  ↓
Backend independently checks permissions
```

For this example, we'll assume the backend has a session endpoint:

```http
GET /api/session
```

It returns the current user if authenticated, or `401 Unauthorized` otherwise.

### **AuthProvider.tsx**

```typescript

import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

type User = {
  id: string;
  name: string;
  roles: string[];
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true
});

export function useAuth() {
  return useContext(AuthContext);
}

export default function AuthProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/session", {
      credentials: "include",
      signal: controller.signal
    })
      .then(response => {
        if (!response.ok) {
          throw new Error("Not authenticated");
        }

        return response.json();
      })
      .then(data => setUser(data.user))
      .catch(error => {
        if (error.name !== "AbortError") {
          setUser(null);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

```

The server should set the session cookie with suitable attributes, such as `HttpOnly`, `Secure` and an appropriate `SameSite` policy.

### **ProtectedRoute.tsx**

```typescript

import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

export default function ProtectedRoute({
  children
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Checking session...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

```

For a complete implementation, add the `/login` route and an OIDC login/callback flow. The session endpoint alone is a session-checking example, not a complete identity provider integration.

**Senior interview point:** Hiding a Payments menu item based on the user's role is not sufficient security. The Payments API must independently verify whether that user can initiate the requested payment.

## **7. Routing inside Accounts and Payments remotes**

The Shell owns top-level routes:

```plaintext
/dashboard
/accounts/*
/payments/*
```

The remote applications own their internal routes.

### **Accounts remote**

`accounts/src/App.tsx`

```typescript

import React from "react";
import {
  Routes,
  Route,
  Navigate,
  NavLink
} from "react-router-dom";

function AccountsOverview() {
  return (
    <div>
      <h2>My Accounts</h2>

      <p>Savings Account: ₹1,50,000</p>
      <p>Current Account: ₹80,000</p>
    </div>
  );
}

function AccountDetails() {
  return <h2>Account Details</h2>;
}

export default function AccountsApp() {
  return (
    <section>
      <h2>Accounts Module</h2>

      <nav>
        <NavLink to="/accounts/overview">
          Overview
        </NavLink>
        {" | "}
        <NavLink to="/accounts/details">
          Details
        </NavLink>
      </nav>

      <Routes>
        <Route
          index
          element={<Navigate to="overview" replace />}
        />

        <Route
          path="overview"
          element={<AccountsOverview />}
        />

        <Route
          path="details"
          element={<AccountDetails />}
        />
      </Routes>
    </section>
  );
}

```

### **Payments remote**

`payments/src/App.tsx`

```typescript

import React from "react";
import {
  Routes,
  Route,
  Navigate,
  NavLink
} from "react-router-dom";

function PaymentHome() {
  return <h2>Make a Payment</h2>;
}

function PaymentHistory() {
  return <h2>Payment History</h2>;
}

export default function PaymentsApp() {
  return (
    <section>
      <h2>Payments Module</h2>

      <nav>
        <NavLink to="/payments/new">New Payment</NavLink>
        {" | "}
        <NavLink to="/payments/history">History</NavLink>
      </nav>

      <Routes>
        <Route
          index
          element={<Navigate to="new" replace />}
        />

        <Route
          path="new"
          element={<PaymentHome />}
        />

        <Route
          path="history"
          element={<PaymentHistory />}
        />
      </Routes>
    </section>
  );
}

```

Both remotes use the Shell's existing React Router context. That's why we share `react-router-dom` as a singleton and don't create another `BrowserRouter` inside each remote.

The Shell's `BrowserRouter` owns the browser history.

## **8. Shared state between Accounts and Payments**

Let's consider a realistic banking scenario.

The user opens Accounts and selects:

```plaintext
Account ID: ACC101
```

Then the user navigates to Payments.

The Payments module should know which account was selected.

There are three possible architectural approaches.

| Approach           | Description                                     |
| ------------------ | ----------------------------------------------- |
| Shared Redux store | Centralized state available to host and remotes |
| Custom events      | Loosely coupled communication                   |
| URL state          | Share selected account through navigation       |

For this implementation, we'll use a small event contract. It avoids tightly coupling the remote applications to the Shell's Redux implementation.

### **Step 1: Define the shared event contract**

`packages/shared-types/src/events.ts`

```typescript
export type AccountSelectedEvent = {
  accountId: string;
};

export const ACCOUNT_SELECTED =
  "banking:account-selected";
```

### **Step 2: Accounts remote publishes the event**

```typescript
import {
  ACCOUNT_SELECTED,
  AccountSelectedEvent
} from "@banking/shared-types";

function AccountsOverview() {
  function selectAccount(accountId: string) {
    const detail: AccountSelectedEvent = {
      accountId
    };

    window.dispatchEvent(
      new CustomEvent(ACCOUNT_SELECTED, {
        detail
      })
    );
  }

  return (
    <div>
      <h2>My Accounts</h2>

      <button onClick={() => selectAccount("ACC101")}>
        Select Savings Account
      </button>

      <button onClick={() => selectAccount("ACC102")}>
        Select Current Account
      </button>
    </div>
  );
}
```

### **Step 3: Payments remote listens for the event**

```typescript
import { useEffect, useState } from "react";
import {
  ACCOUNT_SELECTED,
  AccountSelectedEvent
} from "@banking/shared-types";

function PaymentHome() {
  const [accountId, setAccountId] =
    useState<string | null>(null);

  useEffect(() => {
    function handleAccountSelected(event: Event) {
      const customEvent =
        event as CustomEvent<AccountSelectedEvent>;

      setAccountId(customEvent.detail.accountId);
    }

    window.addEventListener(
      ACCOUNT_SELECTED,
      handleAccountSelected
    );

    return () => {
      window.removeEventListener(
        ACCOUNT_SELECTED,
        handleAccountSelected
      );
    };
  }, []);

  return (
    <div>
      <h2>Make a Payment</h2>

      <p>
        Selected account: {accountId ?? "Please select an account"}
      </p>
    </div>
  );
}
```

### **Important issue: Events are not persistent state**

Suppose the user selects an account and then navigates to Payments.

If Payments loads after the event was published, it might miss that event.

A production solution needs an initial-state mechanism as well.

Possible solutions:

- Keep the selected account in Shell state and pass it as a prop.
- Put the selected account ID in the URL.
- Use a shared store.
- Fetch the current selection from a suitable backend context.

For this banking application, I would use **Shell-owned shared state for the selected account**, with URL state when a selection needs to survive refresh or be shareable through navigation.

### **A better implementation: Shell-owned state**

The Shell can own the selected account and pass it to the remote:

```typescript
<AccountsApp
  selectedAccountId={selectedAccountId}
  onAccountSelect={setSelectedAccountId}
/>

<PaymentsApp
  selectedAccountId={selectedAccountId}
/>
```

Update the remote declaration:

```typescript
declare module "accounts/AccountsApp" {
  import { ComponentType } from "react";

  type Props = {
    selectedAccountId: string | null;
    onAccountSelect: (id: string) => void;
  };

  const AccountsApp: ComponentType<Props>;
  export default AccountsApp;
}
```

And the Payments declaration:

```typescript
declare module "payments/PaymentsApp" {
  import { ComponentType } from "react";

  type Props = {
    selectedAccountId: string | null;
  };

  const PaymentsApp: ComponentType<Props>;
  export default PaymentsApp;
}
```

The Shell needs to own these values:

```typescript
function BankingRoutes() {
  const { user } = useAuth();

  const [selectedAccountId, setSelectedAccountId] =
    React.useState<string | null>(null);

  return (
    <Routes>
      <Route
        path="/accounts/*"
        element={
          <ProtectedRoute>
            <AccountsApp
              selectedAccountId={selectedAccountId}
              onAccountSelect={setSelectedAccountId}
            />
          </ProtectedRoute>
        }
      />

      <Route
        path="/payments/*"
        element={
          <ProtectedRoute>
            <PaymentsApp
              selectedAccountId={selectedAccountId}
            />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
```

This is the better option when the Shell owns both remotes and needs predictable state sharing.

The selected account ID is only a UI selection. The backend must verify the user's authorization to use that account before processing any transaction.

## **9. API integration in Accounts remote**

Accounts remote should own its account-related API integration.

`accounts/src/services/account-api.ts`

```typescript

export type Account = {
  id: string;
  accountType: string;
  maskedNumber: string;
  balance: number;
};

export async function getAccounts(): Promise<Account[]> {
  const response = await fetch("/api/accounts", {
    credentials: "include"
  });

  if (!response.ok) {
    throw new Error("Unable to fetch accounts");
  }

  return response.json();
}

```

`accounts/src/hooks/useAccounts.ts`

```typescript
import { useQuery } from "@tanstack/react-query";
import { getAccounts } from "../services/account-api";

export function useAccounts() {
  return useQuery({
    queryKey: ["accounts"],
    queryFn: getAccounts,
    staleTime: 30_000
  });
}
```

`accounts/src/pages/AccountsPage.tsx`

```typescript
import { useAccounts } from "../hooks/useAccounts";

export default function AccountsPage() {
  const { data, isLoading, isError } = useAccounts();

  if (isLoading) return <p>Loading accounts...</p>;

  if (isError) return <p>Unable to load accounts.</p>;

  return (
    <div>
      <h2>Account Overview</h2>

      {data?.map(account => (
        <div key={account.id}>
          <h3>{account.accountType}</h3>
          <p>{account.maskedNumber}</p>
          <p>₹{account.balance.toLocaleString("en-IN")}</p>
        </div>
      ))}
    </div>
  );
}
```

## **10. API integration in Payments remote**

`payments/src/services/payment-api.ts`

```typescript
export type PaymentRequest = {
  sourceAccountId: string;
  beneficiaryId: string;
  amount: number;
  idempotencyKey: string;
};

export async function initiatePayment(
  payment: PaymentRequest
) {
  const response = await fetch("/api/payments", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": payment.idempotencyKey
    },
    body: JSON.stringify(payment)
  });

  if (!response.ok) {
    throw new Error("Payment failed");
  }

  return response.json();
}
```

The Payments remote owns its workflow, but the backend remains responsible for:

- Validating the source account.
- Verifying the beneficiary.
- Checking the user's permissions.
- Checking available funds and transaction limits.
- Preventing duplicate transactions.
- Persisting the transaction.
- Returning an authoritative transaction status.

For production, use a server-issued or securely generated idempotency key with defined lifecycle and retry semantics. Don't automatically retry an uncertain payment request with a new key.

## **11. Handle remote application failures**

Imagine the Payments remote is unavailable because of a deployment issue.

The Accounts remote should continue working.

We should isolate remote failures instead of allowing the entire Shell to crash.

### **React Error Boundary**

`shell/src/components/RemoteErrorBoundary.tsx`

```typescript

import React from "react";

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
};

export default class RemoteErrorBoundary extends React.Component<
  Props,
  State
> {
  state: State = {
    hasError: false
  };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    // Send sanitized error information to monitoring
    console.error("Remote application failed", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          <h3>Module temporarily unavailable</h3>
          <p>Please try again later.</p>

          <button
            onClick={() => window.location.reload()}
          >
            Reload application
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

```

### **Important: Error Boundaries don't catch every error**

They catch rendering errors in their descendant component trees, but not every asynchronous or remote loading failure.

For production, I would also implement:

| Failure                                | Handling                     |
| -------------------------------------- | ---------------------------- |
| Remote entry unavailable               | Loading timeout and fallback |
| Remote component throws                | React Error Boundary         |
| API returns 500                        | Feature-level error state    |
| API returns 401                        | Central session handling     |
| API returns 403                        | Permission-denied state      |
| Remote deployment breaks compatibility | Version rollback             |
| Network disconnected                   | Offline/network error UI     |

For a more complete remote-loading strategy, use a dynamic remote loader with timeout, controlled retries and monitoring. Avoid retrying indefinitely.

### **Example failure scenario**

**Banking Shell**

Available

**Accounts remote**

Available

**Payments remote**

Unavailable

**Expected customer experience**

- Dashboard continues working.
- Accounts remains accessible.
- Payments displays a temporary unavailable message.
- The failure is reported to monitoring.

## **12. Deployment architecture**

Now let's discuss how each application is deployed independently.

Example production URLs:

| Application | URL                                |
| ----------- | ---------------------------------- |
| Shell       | `https://bank.example.com`         |
| Accounts    | `https://accounts-cdn.example.com` |
| Payments    | `https://payments-cdn.example.com` |

### **Deployment flow**

**Accounts team**

Git commit → Build → Tests → Deploy Accounts

Accounts CDN

remoteEntry.js + versioned assets

**Payments team**

Git commit → Build → Tests → Deploy Payments

Payments CDN

remoteEntry.js + versioned assets

**Shell**

Shell deployment references approved remote versions.

### **Production configuration**

Do not hardcode localhost remote URLs into the production build.

A better approach is runtime remote configuration.

For example, the server can provide:

```json
{
  "accounts": "https://accounts-cdn.example.com/releases/2.1/remoteEntry.js",
  "payments": "https://payments-cdn.example.com/releases/1.4/remoteEntry.js"
}
```

The Shell loads the approved remote locations at runtime.

Benefits:

- Remote versions can be changed independently.
- Rollbacks are easier.
- Different environments can use different remote URLs.
- The Shell does not need rebuilding for every remote release.

The runtime loader must validate configuration, handle missing entries and load only trusted, approved remote origins. A remote JavaScript bundle executes with the privileges of the page that loads it; it is not a security sandbox.

### **Deployment checklist**

1. Build the remote application.
2. Run unit and integration tests.
3. Validate compatibility with the Shell.
4. Publish immutable assets.
5. Publish the remote entry or manifest.
6. Update the approved runtime configuration.
7. Run smoke tests.
8. Monitor errors and performance.
9. Roll back if necessary.

**Important:** Don't replace a remote entry or its assets in a way that breaks users who have already loaded an older Shell. Retain old versioned assets during the transition.

## **13. Production security considerations**

For a banking application, microfrontend architecture introduces additional security concerns.

| Area              | Recommendation                                           |
| ----------------- | -------------------------------------------------------- |
| Authentication    | Central identity provider and secure session             |
| Authorization     | Backend validates every sensitive operation              |
| Remote origins    | Allowlist trusted deployment origins                     |
| CSP               | Restrict `script-src`, `connect-src` and other resources |
| Iframe security   | Apply appropriate `frame-ancestors`                      |
| API communication | HTTPS                                                    |
| Session           | Secure, HttpOnly, appropriately scoped cookies           |
| Payments          | Idempotency and backend validation                       |
| Logging           | Avoid tokens and sensitive customer data                 |
| Dependencies      | Regular vulnerability scanning                           |

One critical interview point:

**Module Federation is runtime code composition, not a security isolation mechanism.**

If Accounts and Payments load into the same browser page, their JavaScript generally operates within the same security origin context of the host document. Do not assume one remote is isolated from another.

If strong security isolation is required, consider separate origins and carefully designed communication boundaries.

## **14. Testing the complete application**

I would implement testing at four levels.

| Test type   | Example                                    |
| ----------- | ------------------------------------------ |
| Unit        | Payment validation, account formatting     |
| Component   | Account card, payment form                 |
| Integration | Shell loads Accounts remote                |
| E2E         | Login → Accounts → Payments → Confirmation |

### **Important test cases**

**Shell**

- Authenticated user can access the dashboard.
- Unauthenticated user is redirected to login.
- Logout clears the server session.
- Navigation works after page refresh.

**Accounts remote**

- Account data loads correctly.
- API failure shows an error.
- Selecting an account updates Shell state.

**Payments remote**

- Selected account appears correctly.
- Invalid amount is rejected.
- Double submission is prevented.
- API failure is handled.
- Unauthorized payment is rejected by the backend.

**Microfrontend integration**

- Remote entry loads.
- Remote module renders.
- Remote failure does not crash Shell.
- Shared React dependency is compatible.
- Browser back and forward navigation works.

### **Example Playwright test**

```typescript
import { test, expect } from "@playwright/test";

test("customer can navigate between banking modules", async ({
  page
}) => {
  await page.goto("/");

  // Authentication is provided by the test environment
  await expect(
    page.getByText("Welcome to Banking Dashboard")
  ).toBeVisible();

  await page.getByRole("link", {
    name: "Accounts"
  }).click();

  await expect(
    page.getByText("Accounts Module")
  ).toBeVisible();

  await page.getByRole("link", {
    name: "Payments"
  }).click();

  await expect(
    page.getByText("Payments Module")
  ).toBeVisible();
});
```

For production-like E2E testing, configure an authenticated test session through a dedicated test identity provider or supported test fixture. Avoid embedding real credentials in the test.

# **15. Important architecture decisions – interview discussion**

These are the questions an interviewer may ask after you explain the implementation.

| Interview question                     | Expected senior-level answer                                      |
| -------------------------------------- | ----------------------------------------------------------------- |
| Why use Module Federation?             | Runtime composition and independent deployment                    |
| Why use Shell?                         | Centralized layout, authentication and top-level routing          |
| Can remotes work independently?        | Yes, with standalone entry points and their own development setup |
| How do remotes communicate?            | Props, shared contracts, events or URL state                      |
| Should every remote have Redux?        | Only when its complexity requires it                              |
| How do you share React?                | Module Federation singleton dependencies                          |
| What if a remote fails?                | Isolate with boundaries and loading fallbacks                     |
| How do you deploy independently?       | Separate pipelines and versioned assets                           |
| How do you avoid version conflicts?    | Compatibility contracts and tested version combinations           |
| Is Module Federation secure isolation? | No, it is runtime composition                                     |

# **16. What I would improve before production**

The implementation above is an architectural reference, not a complete deployable banking repository. Before production, I would add these items:

- A complete OIDC login, callback, refresh and logout flow.
- Shared authentication and authorization contracts.
- A working login route.
- Shared package configuration and TypeScript project references.
- Remote standalone development entry points.
- Runtime remote loading with timeout and retry.
- Versioned remote manifests and rollback.
- Centralized API error handling and CSRF protection.
- Server-side authorization and payment idempotency.
- Automated integration, contract and security tests.
- Accessibility, observability and performance budgets.

For the Webpack bootstrap, use an asynchronous entry:

```typescript
// src/index.tsx
import("./bootstrap");
```

```typescript
// src/bootstrap.tsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

This helps Webpack initialize the federation sharing runtime before application code consumes shared modules.

# **17. Senior interview: explain this architecture in 2 minutes**

I would design the banking application using a microfrontend architecture with React, TypeScript and Webpack Module Federation.

I would divide the application into three main applications: Shell, Accounts and Payments.

The Shell would act as the host application and manage the common layout, navigation, authentication integration, session management and top-level routing.

Accounts and Payments would be independent remote applications. Each team would own its components, business workflows, API integration, tests and deployment pipeline.

I would use Module Federation to expose remote entry points and load the remote applications dynamically at runtime. React and React DOM would be shared as singleton dependencies to avoid duplicate React instances.

For routing, the Shell would manage top-level routes, while individual remotes would manage their internal feature routes.

For shared state, I would prefer Shell-owned state and explicit TypeScript contracts for cross-feature communication. I would use TanStack Query for server data and avoid unnecessarily sharing internal state between microfrontends.

Authentication would be integrated through a central identity provider and secure backend session. Each backend API would independently validate authorization rather than trusting the frontend.

For failure handling, I would use React Error Boundaries, remote loading fallbacks, monitoring and rollback mechanisms so that a failure in Payments does not bring down the entire application.

Finally, I would deploy each remote independently using CI/CD, versioned assets, compatibility checks and controlled runtime configuration.

My main architectural goal would be independent team ownership and deployment without compromising security, performance, maintainability or customer experience.

# **18. Practical implementation exercises**

I recommend completing these in order:

**Implementation checklist**

0/8 completed

**1. Shell application**

Create layout, navigation, authentication provider and protected routes.

**2. Accounts remote**

Expose AccountsApp and implement account listing and account selection.

**3. Payments remote**

Expose PaymentsApp and implement payment form and history.

**4. Module Federation**

Connect Shell to both remotes and configure shared dependencies.

**5. Shared state**

Pass selected account from Accounts to Payments through the Shell.

**6. Failure handling**

Simulate remote unavailable, API timeout and authentication expiry.

**7. Deployment**

Deploy remotes independently and test a remote version rollback.

**8. Testing**

Write unit, integration and Playwright tests for the complete journey.

**My recommendation for your senior React interview:** Focus especially on these three areas:

1. How Module Federation works internally: host, remote, remote entry, shared dependencies.
2. How authentication, routing and state are shared without tightly coupling applications.
3. How independent deployment, version compatibility and remote failure are handled.

These three topics distinguish someone who can build React components from someone who can design and maintain an enterprise React architecture.

# **Senior React Architecture: Deep Dive into Module Federation**

These three topics are closely connected. In a senior React interview, you should be able to explain not only how to configure Module Federation, but also what happens internally when the browser loads a remote, how applications communicate, and how the system behaves when deployments or remote applications fail.

We'll use the same banking example:

- **Shell:** Host application.
- **Accounts:** Remote application.
- **Payments:** Remote application.

# **1. How Module Federation works internally**

## **1.1 Understand the architecture first**

**Shell – Host**

localhost:3000

Loads remoteEntry.js at runtime

**Accounts remote**

3001

remoteEntry.js

AccountsApp exposed module

**Payments remote**

3002

remoteEntry.js

PaymentsApp exposed module

**Shared dependency scope**

React · React DOM · Shared libraries

The key idea:

**The Shell doesn't need the remote component's source code during its own build. It can load the remote module at runtime.**

## **1.2 What is a Host?**

A Host is the application that consumes modules exposed by other applications.

In our example, Shell is the Host.

```javascript
new ModuleFederationPlugin({
  name: "shell",

  remotes: {
    accounts:
      "accounts@http://localhost:3001/remoteEntry.js",

    payments:
      "payments@http://localhost:3002/remoteEntry.js"
  }
});
```

The Host knows:

- Remote application names.
- Remote entry locations.
- Shared dependencies.
- Which modules it wants to consume.

## **1.3 What is a Remote?**

A Remote is an independently built application that exposes selected modules.

Accounts configuration:

```javascript
new ModuleFederationPlugin({
  name: "accounts",

  filename: "remoteEntry.js",

  exposes: {
    "./AccountsApp": "./src/App",
    "./AccountSummary": "./src/components/AccountSummary"
  }
});
```

The `exposes` configuration determines which modules can be consumed by another application.

The remote does not expose its entire source code automatically.

## **1.4 What exactly is remoteEntry.js?**

This is a very important interview question.

When you build the Accounts application, Webpack generates:

```plaintext
dist/
│
├── remoteEntry.js
├── main.js
├── 482.js
├── 739.js
└── styles.css
```

`remoteEntry.js` is the runtime entry for the federated application.

It provides the information and mechanisms required by the federation runtime to:

1. Identify the remote container.
2. Initialize its shared dependency scope.
3. Resolve exposed modules.
4. Load the required chunks.
5. Return the requested module factory.

Think of it as a runtime manifest and module-loading interface, rather than the complete Accounts application bundle.

## **1.5 What happens internally when the Shell loads Accounts?**

Suppose the user opens:

```plaintext
https://bank.example.com/accounts
```

The execution flow is approximately:

1. **Browser loads Shell**

   Shell JavaScript and initial application assets are downloaded.
2. **React Router matches&#x20;**`/accounts`

   Shell determines that the Accounts remote is required.
3. **React.lazy initiates the import**

   ```javascript
   const AccountsApp = lazy(
     () => import("accounts/AccountsApp")
   );
   ```

4. **Federation runtime loads remoteEntry.js**

   The browser requests the Accounts remote entry from its configured URL.
5. **Container initialization**

   The runtime initializes the remote's container and coordinates shared dependencies.
6. **Exposed module is requested**

   The runtime requests `./AccountsApp` from the remote container.
7. **Required JavaScript chunks are loaded**

   The remote module and its dependent assets are downloaded.
8. **React renders AccountsApp**

   The Accounts application appears inside the Shell's React tree.

There is an important distinction:

- `remoteEntry.js` is loaded first to access the remote container.
- The exposed module's actual JavaScript may be in separate chunks.
- The browser does not necessarily download every remote asset immediately.

The exact chunk-loading and initialization order depends on the federation runtime and bundler configuration.

## **1.6 What is the difference between static and dynamic remote loading?**

**Static remote configuration:**

```javascript
remotes: {
  accounts:
    "accounts@https://accounts.example.com/remoteEntry.js"
}
```

The URL is known during the Shell build.

Disadvantage: Changing the remote URL may require rebuilding the Shell.

**Dynamic remote configuration:**

The Shell gets the remote URL from a runtime configuration endpoint.

```json
{
  "accounts": "https://accounts.example.com/releases/2.1/remoteEntry.js",
  "payments": "https://payments.example.com/releases/1.4/remoteEntry.js"
}
```

This allows remote URLs to be changed independently of the Shell build.

Dynamic loading needs a proper loader that resolves the URL, loads the container, initializes sharing and gets the exposed module. Merely downloading a JSON configuration does not implement all those steps.

Senior interview point: Runtime remote configuration is useful for independent deployment, environment management and rollback.

## **1.7 How does shared dependency management work internally?**

This is probably the most important Module Federation concept.

Imagine:

- Shell uses React 18.
- Accounts uses React 18.
- Payments uses React 18.

If each application loads its own React instance, problems can occur, particularly with React context and hooks across federated component boundaries.

We configure:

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

### **What happens internally?**

Module Federation uses a shared dependency scope.

At runtime:

1. Each application registers the shared dependencies it provides.
2. Applications initialize the shared scope.
3. The runtime checks available versions against requirements.
4. It selects a compatible shared instance according to the sharing configuration.
5. The applications consume the selected dependency.

For example:

**Shell**

Requires React

**Accounts**

Requires React

**Payments**

Requires React

**Federation shared scope**

Singleton React instance

### **Important configuration options**

| Option                | Explanation                                                                                         |
| --------------------- | --------------------------------------------------------------------------------------------------- |
| `singleton: true`     | Request one shared instance of a dependency.                                                        |
| `requiredVersion`     | Declares the acceptable version range.                                                              |
| `strictVersion: true` | Rejects incompatible versions rather than silently accepting them.                                  |
| `eager: true`         | Makes a shared dependency available eagerly rather than relying on normal asynchronous consumption. |
| `import: false`       | Does not provide a local fallback implementation for that shared dependency.                        |

**Senior-level nuance:** `singleton: true` does not guarantee that every version conflict will automatically be resolved safely. You need compatible version policies, initialization order and testing. A singleton can still produce runtime problems if an incompatible version is selected.

### **Interview scenario**

Interviewer asks:

"Shell uses React 18, but Accounts uses React 19. What happens?"

My answer:

- I would first establish a supported React version policy.
- Check the remote and host version requirements.
- Decide whether the two versions are compatible with the chosen federation setup.
- If not, align versions or isolate the remote rather than assuming singleton sharing will fix it.
- Test hooks, context, rendering and production builds before rollout.

# **2. How authentication, routing and state are shared without tight coupling**

The biggest mistake in microfrontend architecture is allowing every application to depend directly on the internal implementation of another application.

For example:

```plaintext
Payments imports Accounts Redux store
Payments imports Accounts API service
Payments imports Accounts internal components
```

This creates tight coupling.

Instead, I would define clear contracts between Shell and remote applications.

## **2.1 Authentication: centralize identity, decentralize authorization**

Consider this scenario:

A customer logs into the banking application. They should be able to navigate between Accounts and Payments without logging in again.

I would use this architecture:

**Shell**

Login / Logout / Session integration

**Identity Provider**

OIDC / OAuth 2.0

**Secure session / BFF**

HttpOnly session cookie

**Accounts**

Calls authorized APIs

**Payments**

Calls authorized APIs

### **Authentication responsibilities**

**Shell:**

- Starts the login flow.
- Handles the identity provider callback.
- Maintains session status.
- Handles logout.
- Provides user/session information to the UI.

**Accounts and Payments:**

- Consume the authenticated session.
- Display permitted UI actions.
- Handle session-expiry responses.
- Never assume that being loaded by an authenticated Shell grants API access.

**Backend:**

- Validates the session or access token.
- Checks user permissions.
- Validates account ownership.
- Authorizes each transaction.

### **How does a remote know the user is logged in?**

With a BFF-based session architecture, the browser sends the session cookie to the appropriate backend endpoint.

```typescript
const response = await fetch("/api/accounts", {
  credentials: "include"
});
```

The browser handles the cookie according to its domain, path, Secure and SameSite settings.

If the Shell and remotes use different origins, cookie and CORS configuration must be designed carefully. A shared login does not automatically mean cookies are sent to every domain.

### **What should we share between applications?**

Share a minimal user/session contract, not credentials.

```typescript
export type CurrentUser = {
  id: string;
  displayName: string;
  roles: string[];
};

export type AuthState = {
  user: CurrentUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
};
```

Example:

```typescript
const auth = useAuth();

if (!auth.isAuthenticated) {
  return <p>Please sign in.</p>;
}
```

This is a UI-level check. The backend still performs authorization.

**Senior interview point:** Authentication establishes identity; authorization determines what that identity can access. Centralize identity integration, but enforce authorization independently at every backend boundary.

## **2.2 Routing: Shell owns top-level routes, remotes own feature routes**

Suppose the banking application has these routes:

```plaintext
/dashboard

/accounts
/accounts/overview
/accounts/statements
/accounts/details

/payments
/payments/new
/payments/history
```

I would divide ownership as follows:

| Route                  | Owner           |
| ---------------------- | --------------- |
| `/dashboard`           | Shell           |
| `/accounts/*`          | Accounts remote |
| `/payments/*`          | Payments remote |
| `/accounts/statements` | Accounts remote |
| `/payments/history`    | Payments remote |

### **Shell routing**

```typescript
<BrowserRouter>
  <Routes>
    <Route
      path="/dashboard"
      element={<Dashboard />}
    />

    <Route
      path="/accounts/*"
      element={<AccountsApp />}
    />

    <Route
      path="/payments/*"
      element={<PaymentsApp />}
    />
  </Routes>
</BrowserRouter>
```

### **Accounts routing**

```typescript
function AccountsApp() {
  return (
    <Routes>
      <Route
        index
        element={<AccountsOverview />}
      />

      <Route
        path="overview"
        element={<AccountsOverview />}
      />

      <Route
        path="statements"
        element={<Statements />}
      />

      <Route
        path="details"
        element={<AccountDetails />}
      />
    </Routes>
  );
}
```

### **Payments routing**

```typescript
function PaymentsApp() {
  return (
    <Routes>
      <Route
        index
        element={<NewPayment />}
      />

      <Route
        path="new"
        element={<NewPayment />}
      />

      <Route
        path="history"
        element={<PaymentHistory />}
      />
    </Routes>
  );
}
```

### **Important routing consideration**

In this example, the remotes consume the Shell's React Router context. Therefore:

- Share compatible `react-router-dom` dependencies.
- Avoid creating another `BrowserRouter` inside the remote.
- Use consistent route ownership.
- Test browser back and forward.
- Test direct navigation to nested routes.
- Configure the web server to return the Shell's entry HTML for application routes.

For example, refreshing `/accounts/statements` must load the Shell, which then loads the Accounts remote.

### **What if the remote needs to navigate to another remote?**

Suppose Payments has a button called "View Account".

It should not directly import Accounts components.

Instead:

```typescript
import { useNavigate } from "react-router-dom";

function PaymentSuccess() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/accounts/overview")}
    >
      View Account
    </button>
  );
}
```

This uses the agreed route contract.

**Senior-level recommendation:** Publish route constants or route contracts in a shared package, rather than hardcoding route strings across multiple teams.

```typescript
export const BANKING_ROUTES = {
  dashboard: "/dashboard",
  accounts: "/accounts",
  payments: "/payments",
  paymentHistory: "/payments/history"
};
```

## **2.3 State management: what should be shared?**

This is a common architecture interview question.

Suppose we have the following state:

| State              | Recommended owner                       |
| ------------------ | --------------------------------------- |
| Logged-in user     | Shell / authentication layer            |
| Selected account   | Shell or URL, depending on workflow     |
| Account balance    | Accounts remote / server-state cache    |
| Payment form       | Payments remote                         |
| Payment history    | Payments remote / server-state cache    |
| Sidebar visibility | Shell                                   |
| Search filter      | Feature or URL                          |
| Transaction status | Backend, reflected through server state |

The key principle:

**Don't share all application state just because you are using microfrontends.**

Share only the state that genuinely needs to cross application boundaries.

### **Option A: Props and callbacks**

This is my first choice for a small number of interactions.

Shell:

```typescript
function BankingShell() {
  const [selectedAccount, setSelectedAccount] =
    useState<string | null>(null);

  return (
    <AccountsApp
      selectedAccountId={selectedAccount}
      onAccountSelect={setSelectedAccount}
    />
  );
}
```

Payments:

```typescript
<PaymentsApp
  selectedAccountId={selectedAccount}
/>
```

Advantages:

- Explicit dependency.
- Easy to test.
- Type-safe.
- No hidden global state.

Disadvantage: Passing many props through multiple levels can become cumbersome.

### **Option B: Shared Redux store**

Use a shared store when several features genuinely need coordinated client-side state.

Example:

```typescript
import { configureStore, createSlice } from "@reduxjs/toolkit";

const bankingSlice = createSlice({
  name: "banking",
  initialState: {
    selectedAccountId: null as string | null
  },
  reducers: {
    setSelectedAccount(state, action) {
      state.selectedAccountId = action.payload;
    }
  }
});

export const { setSelectedAccount } =
  bankingSlice.actions;

export const store = configureStore({
  reducer: {
    banking: bankingSlice.reducer
  }
});
```

Shell:

```typescript
<Provider store={store}>
  <BankingApp />
</Provider>
```

The remotes can consume the same store if they are configured to use the same React Redux context and compatible shared dependencies.

However, this introduces a stronger coupling to the Shell's state contract. I would expose a stable shared state interface rather than allow remotes to import arbitrary Shell internals.

### **Option C: Custom events**

Use custom events for loosely coupled notifications.

Example:

```typescript
window.dispatchEvent(
  new CustomEvent("banking:account-selected", {
    detail: {
      accountId: "ACC101"
    }
  })
);
```

Good use cases:

- Account selected.
- Navigation requested.
- Session expired notification.
- Refresh a feature after a relevant event.

Less suitable for:

- Large, frequently changing state.
- Complex transactional workflows.
- Sensitive data broadcasting.

Events are not durable state: a remote loaded later may miss them.

### **Option D: URL as shared state**

For state that should survive refresh and navigation, use URL parameters.

```plaintext
/payments/new?accountId=ACC101
```

Payments:

```typescript
const [searchParams] = useSearchParams();

const accountId = searchParams.get("accountId");
```

Advantages:

- Refresh-friendly.
- Supports browser history.
- Easy to debug.
- Can support deep linking.

For sensitive information, only put appropriate non-secret identifiers in the URL. The backend must still validate authorization.

### **My recommended combination**

**Banking application state strategy**

Authentication

**Shell / identity layer**

Server data

**TanStack Query**

Cross-feature client state

**Shell / Redux where justified**

Feature-specific state

**Local React state**

Navigation state

**React Router / URL**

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

# **4. Real-world senior interview scenarios**

These are the scenarios I would practise.

| Scenario                             | What interviewer expects         |
| ------------------------------------ | -------------------------------- |
| Accounts remote is down              | Failure isolation                |
| Shell v1 loads Accounts v2           | Contract compatibility           |
| React versions differ                | Shared dependency strategy       |
| User logs out while remote is active | Central session handling         |
| Payments needs selected account      | Cross-MFE communication          |
| Remote deployment breaks production  | Rollback strategy                |
| Browser caches old remote entry      | Cache/version strategy           |
| Payments API returns 401             | Central authentication recovery  |
| One remote takes 15 seconds to load  | Timeout and performance strategy |
| Remote loads but component crashes   | Error Boundary                   |

## **5. Test your understanding**

**Senior architecture quiz**

0/6 answered

**1. What is the primary purpose of remoteEntry.js?**

It contains the entire remote application's source code

It provides the remote container interface for initialization and exposed module loading

It stores authentication tokens

It manages React Router

**2. What does singleton: true do?**

Makes the application a singleton page

Requests one shared instance of a dependency in the federation scope

Prevents remote deployments

Shares Redux state automatically

**3. Who should own top-level banking routes?**

Every remote independently

The Shell

The backend database

The CDN

**4. Payments needs an account selected in Accounts. Which approach is best?**

Import the Accounts internal Redux store

Read another remote's localStorage directly

Use a documented Shell-owned state contract or URL state

Duplicate the entire Accounts application

**5. What is the safest way to deploy a new remote version?**

Overwrite every existing JavaScript file

Delete the previous remote version immediately

Publish immutable assets, validate compatibility, then switch the approved manifest

Rebuild all remotes for every change

**6. Does React Suspense automatically handle a failed remote network request?**

Yes, always

No, use error handling and a remote-loading recovery strategy

Only in production

Only when Redux is used

Submit answers

# **6. Two-minute senior interview answer**

I would design the application using Webpack Module Federation, where the Shell acts as the host and Accounts and Payments are independent remote applications.

Internally, the host uses the remote configuration to locate each remote's remoteEntry.js file. The federation runtime initializes the remote container, negotiates shared dependencies and loads the requested exposed module and its required chunks dynamically.

I would share React and React DOM as singleton dependencies, with explicit version requirements to avoid multiple React instances and compatibility issues.

For authentication, I would centralize the identity provider integration and session management in the Shell or BFF architecture. However, each backend API would independently enforce authorization.

For routing, the Shell would own top-level navigation, while Accounts and Payments would own their internal feature routes. I would share the router context rather than create separate browser routers.

For state management, I would share only the state required across applications. For example, the selected account could be owned by the Shell and passed to Payments through a typed interface. Server data would be managed using TanStack Query, and feature-specific state would remain local.

For independent deployment, each remote would have its own CI/CD pipeline, versioned assets and runtime configuration. I would maintain backward-compatible contracts and test supported host and remote version combinations before release.

Finally, I would implement error boundaries, remote loading timeouts, retry policies, monitoring and rollback mechanisms. This ensures that a failure in one remote does not bring down the entire banking application.

My focus would be independent team ownership while maintaining consistent security, dependency management, performance and customer experience.

**The most important distinction to remember:** Module Federation solves runtime code composition. It does not automatically solve authentication, routing, shared state, deployment compatibility or security. Those are separate architectural responsibilities that you must design explicitly.

# **The Newest Approach to Building Scalable Frontends: Micro-Frontend Architecture**

**Micro-frontends** are an architectural approach where a large frontend application is divided into smaller, independently developed, tested and deployed frontend applications.

They apply the microservices principle to frontend development.

For a senior React developer interview, understand not only Module Federation, but also when micro-frontends are useful, their implementation strategies, advantages and trade-offs.

## **1. What is Micro-Frontend Architecture?**

Imagine we are developing a large banking application.

It contains:

- Dashboard
- Accounts
- Payments
- Transactions
- Cards
- Investments
- Customer Profile

In a traditional frontend application, all these features are developed and deployed as one application.

With micro-frontends, different teams can own different business domains.

**Banking Shell / Container**

Authentication · Navigation · Layout · Routing

**Accounts**

Team A · Independent ownership

**Payments**

Team B · Independent ownership

**Transactions**

Team C · Independent ownership

**Investments**

Team D · Independent ownership

**Cards**

Team E · Independent ownership

**Profile**

Team F · Independent ownership

**Shared platform**

Design system · Contracts · API standards · Monitoring

Each team can develop its application independently while the Shell provides a consistent customer experience.

## **2. Why do we need Micro-frontends?**

Consider a banking application with 50 developers working on one large React application.

Some challenges:

| Traditional frontend challenge                 | Micro-frontend solution                      |
| ---------------------------------------------- | -------------------------------------------- |
| Large codebase                                 | Split by business domain                     |
| Multiple teams modifying same code             | Independent ownership                        |
| One release process                            | Independent deployment                       |
| Shared dependencies become difficult to manage | Explicit dependency contracts                |
| Changes can affect unrelated features          | Better isolation of development and releases |
| Difficult to scale team ownership              | Teams own individual domains                 |

However, micro-frontends do not automatically improve runtime performance. Loading multiple applications can increase JavaScript, network requests and complexity if poorly designed.

## **3. Different Micro-Frontend implementation strategies**

There are several ways to compose micro-frontends.

### **Strategy 1: Build-time integration**

Each micro-frontend is published as an npm package.

The Shell installs the packages during its build.

```bash
npm install @bank/accounts
npm install @bank/payments
```

Shell:

```typescript
import AccountsApp from "@bank/accounts";
import PaymentsApp from "@bank/payments";

function App() {
  return (
    <>
      <AccountsApp />
      <PaymentsApp />
    </>
  );
}
```

**Advantages**

- Simple implementation.
- TypeScript support.
- Easier dependency management.
- Good developer experience.

**Disadvantages**

- Shell needs rebuilding when a remote package changes.
- Does not provide independent runtime deployment.

Best suited for teams that want modular ownership but can coordinate releases.

### **Strategy 2: Runtime integration using Module Federation**

This is the approach we discussed earlier.

The Shell dynamically loads remote applications at runtime.

```typescript
const AccountsApp = React.lazy(
  () => import("accounts/AccountsApp")
);

const PaymentsApp = React.lazy(
  () => import("payments/PaymentsApp")
);
```

Webpack configuration:

```javascript
new ModuleFederationPlugin({
  name: "shell",

  remotes: {
    accounts:
      "accounts@https://accounts.example.com/remoteEntry.js",

    payments:
      "payments@https://payments.example.com/remoteEntry.js"
  },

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
});
```

**Advantages**

- Runtime integration.
- Independent deployments.
- Shared dependencies.
- Lazy loading of features.
- Independent team ownership.

**Disadvantages**

- Runtime dependency failures.
- Version compatibility challenges.
- More complicated deployment and debugging.
- Requires careful shared dependency management.

### **Strategy 3: Web Components**

Each team develops its frontend feature as a custom HTML element.

For example:

```html
<bank-accounts></bank-accounts>
<bank-payments></bank-payments>
```

React can consume these components:

```typescript
function BankingApp() {
  return (
    <>
      <bank-accounts />
      <bank-payments />
    </>
  );
}
```

The components can be registered using the browser's Custom Elements API.

**Advantages**

- Framework-independent integration.
- Can be consumed by React, Angular or Vue.
- Clear DOM-level boundaries.

**Disadvantages**

- Communication needs explicit events or properties.
- Styling and design consistency require planning.
- React integration and lifecycle handling need care.
- Shared React context does not automatically cross the custom-element boundary.

### **Strategy 4: Server-side composition**

The server combines independently rendered frontend fragments into a complete HTML response.

For example:

```plaintext
Banking Page
    |
    |-- Header fragment
    |
    |-- Accounts fragment
    |
    |-- Payments fragment
    |
    |-- Footer fragment
```

**Advantages**

- Can support server-rendered pages.
- Useful for content-heavy applications.
- Composition can happen before the browser renders the page.

**Disadvantages**

- More complex server orchestration.
- Fragment caching and failure handling.
- Hydration and shared state coordination can be difficult.

### **Strategy comparison**

| Strategy                | Integration time    | Independent runtime deployment | Framework independent                         |
| ----------------------- | ------------------- | ------------------------------ | --------------------------------------------- |
| Build-time packages     | Build time          | No                             | Usually no                                    |
| Module Federation       | Runtime             | Yes                            | Usually same framework in a React-based setup |
| Web Components          | Runtime / DOM       | Yes                            | Yes                                           |
| Server-side composition | Server/request time | Yes, with appropriate setup    | Yes                                           |

## **4. How do we design a scalable micro-frontend architecture?**

For our banking application, I would use domain-driven boundaries.

```plaintext
banking-platform/
│
├── shell/
│   ├── authentication/
│   ├── navigation/
│   ├── routing/
│   └── layout/
│
├── accounts/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── hooks/
│
├── payments/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── hooks/
│
├── transactions/
│
├── investments/
│
└── shared/
    ├── design-system/
    ├── contracts/
    ├── api-client/
    └── utilities/
```

### **Responsibilities**

| Application          | Responsibility                                                  |
| -------------------- | --------------------------------------------------------------- |
| Shell                | Application composition, authentication integration, navigation |
| Accounts             | Account information and statements                              |
| Payments             | Payment initiation and history                                  |
| Transactions         | Transaction listing and search                                  |
| Investments          | Investment portfolio                                            |
| Shared design system | Reusable UI components                                          |
| Shared contracts     | Stable interfaces between teams                                 |

The important principle is to divide applications by business capability, not merely by technical components.

For example, creating separate micro-frontends for buttons, tables and forms would usually create unnecessary complexity.

## **5. Advantages of Micro-frontends**

1. **Independent development:** Teams can work on separate business domains.
2. **Independent deployment:** One remote can be released without rebuilding the entire frontend, provided its contracts remain compatible.
3. **Technology flexibility:** Different frameworks can be used when the integration strategy supports them.
4. **Team scalability:** Clear ownership reduces coordination overhead.
5. **Code ownership:** Each team maintains its own feature codebase.
6. **Incremental modernization:** Legacy features can be replaced gradually.
7. **Failure isolation:** A remote can have a fallback so its failure does not necessarily crash the entire Shell.

## **6. Disadvantages and challenges**

| Challenge                 | How to address it                                      |
| ------------------------- | ------------------------------------------------------ |
| Duplicate dependencies    | Shared dependency strategy                             |
| Inconsistent UI           | Central design system                                  |
| Authentication complexity | Shared identity integration                            |
| Routing conflicts         | Shell-owned route boundaries                           |
| State synchronization     | Explicit contracts and URL state                       |
| Remote loading failures   | Error boundaries and timeout handling                  |
| Version conflicts         | Versioned contracts and compatibility tests            |
| Performance overhead      | Lazy loading, caching and bundle analysis              |
| Difficult debugging       | Centralized logging and distributed frontend telemetry |
| Security concerns         | Backend authorization, CSP and trusted remote origins  |

## **7. When should we use Micro-frontends?**

Micro-frontends are not the best solution for every application.

| Situation                                         | Recommendation                     |
| ------------------------------------------------- | ---------------------------------- |
| Small application with 3–5 developers             | Modular React application          |
| Medium application with multiple features         | Modular monolith or monorepo       |
| Large application with independent domain teams   | Consider micro-frontends           |
| Different teams need independent release cycles   | Micro-frontends can be useful      |
| Legacy application requires gradual modernization | Micro-frontends can help           |
| Only need reusable UI components                  | Design system, not micro-frontends |

**My recommendation:** Start with a modular monolith. Introduce micro-frontends when independent team ownership, release cycles or technology requirements justify the additional operational complexity.

## **8. Senior React interview questions**

These are the questions I would prepare after understanding the architecture.

1. What is the difference between a monolithic frontend and a micro-frontend?
2. What is the difference between a monorepo and micro-frontends?
3. How does Module Federation work internally?
4. What is the purpose of `remoteEntry.js`?
5. How do you share React dependencies between remotes?
6. How do you handle authentication across multiple micro-frontends?
7. How do you manage routing between Shell and remote applications?
8. How do you share state between independent applications?
9. What happens if one remote application is unavailable?
10. How do you independently deploy a remote?
11. How do you handle incompatible remote versions?
12. How do you prevent duplicate React instances?
13. How do you maintain a consistent design system?
14. How do you implement micro-frontend communication?
15. How do you measure whether micro-frontends improve or degrade performance?

**Interview-ready conclusion:**

A micro-frontend architecture helps large organizations scale frontend development by dividing an application into independently owned business domains. I would use a Shell application for composition, authentication integration and top-level routing, and use Module Federation for runtime integration where independent deployment is required. I would also establish shared design systems, typed contracts, dependency policies, CI/CD pipelines, observability and failure-handling strategies. The objective is not simply to split the frontend, but to enable independent teams to deliver features safely without compromising the overall customer experience.

# **Micro-Frontend Architecture – 15 Senior React Interview Questions and Answers**

These are senior-level answers using a real-world banking application. I'll include the concept, implementation approach and important points to mention during an interview.

## **1. What is the difference between a monolithic frontend and a micro-frontend?**

**Monolithic frontend:** The entire application is developed, maintained and generally deployed as one frontend application.

**Micro-frontend:** The application is divided into smaller business-domain applications that can be developed and deployed independently.

| Monolithic frontend                         | Micro-frontend                                    |
| ------------------------------------------- | ------------------------------------------------- |
| Single frontend application                 | Multiple frontend applications                    |
| Usually one deployment unit                 | Independent deployment possible                   |
| Shared codebase                             | Separate codebases or independently owned modules |
| Centralized release process                 | Team-level release processes                      |
| Easier initial setup                        | More architectural complexity                     |
| Scaling team ownership can become difficult | Supports independent team ownership               |

**Real-world example:**

In a banking application:

- Monolithic: Accounts, Payments, Cards and Investments are all part of one React application.
- Micro-frontend: Accounts, Payments, Cards and Investments are separate applications integrated through a Shell.

**Interview answer:**

"I would choose a monolithic frontend for a small or medium-sized application because it is easier to develop, test and maintain. For a large enterprise application with multiple teams working on different business domains and requiring independent deployments, I would consider micro-frontends."

## **2. What is the difference between a monorepo and micro-frontends?**

This is a frequently asked architecture question.

**Monorepo is a repository management strategy. Micro-frontend is an application architecture.**

A monorepo means multiple applications and shared libraries are maintained in a single Git repository.

Example:

```plaintext
banking-platform/
│
├── apps/
│   ├── shell/
│   ├── accounts/
│   └── payments/
│
├── packages/
│   ├── ui-components/
│   ├── shared-utils/
│   └── contracts/
│
└── package.json
```

Micro-frontends can exist inside a monorepo or across separate repositories.

| Monorepo                                 | Micro-frontends                               |
| ---------------------------------------- | --------------------------------------------- |
| Repository strategy                      | Frontend architecture                         |
| Multiple projects in one repository      | Multiple independently owned frontend modules |
| Shared code is easier to manage          | Communication needs explicit contracts        |
| Does not imply independent deployment    | Can support independent deployment            |
| Can contain monoliths or micro-frontends | Can use one or multiple repositories          |

**Interview answer:**

"I can implement micro-frontends inside a monorepo using Nx or Turborepo. The repository is shared, but Accounts and Payments can still have separate build and deployment pipelines. So monorepo and micro-frontends are not competing approaches."

## **3. How does Module Federation work internally?**

Module Federation allows one frontend application to consume modules exposed by another application at runtime.

It uses a Host and Remote architecture.

- Host: Consumes remote modules.
- Remote: Exposes modules.
- Remote entry: Provides the remote container interface.
- Shared dependencies: Coordinate dependencies such as React.

Example:

**Accounts remote:**

```javascript
new ModuleFederationPlugin({
  name: "accounts",

  filename: "remoteEntry.js",

  exposes: {
    "./AccountsApp": "./src/App"
  },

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
});
```

**Shell host:**

```javascript
new ModuleFederationPlugin({
  name: "shell",

  remotes: {
    accounts:
      "accounts@http://localhost:3001/remoteEntry.js"
  }
});
```

Shell consumes it:

```typescript
const AccountsApp = React.lazy(
  () => import("accounts/AccountsApp")
);
```

**Internal execution flow:**

1. Shell starts.
2. User navigates to Accounts.
3. React.lazy requests the remote module.
4. Federation runtime loads `remoteEntry.js`.
5. The remote container is initialized.
6. Shared dependencies are negotiated.
7. The exposed module and its required chunks are loaded.
8. React renders the remote component.

**Important:** Module Federation provides runtime code composition. It does not automatically provide authentication, state management or application security.

## **4. What is the purpose of&#x20;**`remoteEntry.js`**?**

`remoteEntry.js` is the runtime entry point generated for a federated remote application.

It exposes the remote container interface.

Its responsibilities include:

- Identifying the remote container.
- Providing initialization of shared dependency scopes.
- Making exposed modules available.
- Loading the chunks required by requested modules.
- Returning the requested module factory to the consumer.

Example:

```plaintext
accounts/
  remoteEntry.js
  main.js
  123.js
  456.js
```

When Shell requests:

```typescript
import("accounts/AccountsApp");
```

The federation runtime uses the remote entry to locate and retrieve the exposed `AccountsApp` module.

**Interview answer:**

"I consider remoteEntry.js the runtime entry point of a federated application. It provides the container interface through which the host initializes the remote, shares dependencies and requests exposed modules. It is not necessarily the complete application bundle; additional chunks can be loaded when required."

## **5. How do you share React dependencies between remotes?**

Suppose:

- Shell uses React 18.
- Accounts uses React 18.
- Payments uses React 18.

If each application loads its own React instance, problems can occur with hooks, context and component integration.

I would configure React and React DOM as shared singleton dependencies.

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

### **What do these properties mean?**

| Property          | Purpose                                  |
| ----------------- | ---------------------------------------- |
| `singleton`       | Requests one shared instance             |
| `requiredVersion` | Specifies acceptable dependency versions |
| `strictVersion`   | Rejects incompatible versions            |
| `eager`           | Makes dependency available eagerly       |
| `import: false`   | Does not provide a local fallback        |

**Senior-level scenario:**

What if Shell uses React 18 and Payments uses React 19?

I would:

1. Check compatibility requirements.
2. Maintain an approved dependency version policy.
3. Align React versions if the applications share the same React runtime.
4. Test the supported host/remote combinations.
5. Avoid assuming singleton automatically resolves incompatible versions.

## **6. How do you handle authentication across multiple micro-frontends?**

Consider a customer logging into the banking application.

The customer should not need to log in separately when navigating from Accounts to Payments.

I would centralize identity integration in the Shell or Backend-for-Frontend (BFF) architecture.

**Shell**

Login · Logout · Session management

**Identity Provider**

OAuth 2.0 / OpenID Connect

**Secure session**

HttpOnly · Secure · SameSite cookie

Accounts API

Payments API

### **Responsibilities**

**Shell:**

- Login and logout.
- Identity provider integration.
- Session status.
- Session expiry handling.

**Remote applications:**

- Consume the authenticated session.
- Display appropriate UI.
- Handle 401 and 403 responses.

**Backend:**

- Validate the session.
- Verify user permissions.
- Check account ownership.
- Authorize every sensitive operation.

Example:

```typescript
const response = await fetch("/api/accounts", {
  credentials: "include"
});
```

**Senior interview point:** Authentication should be centralized where practical, but authorization must be enforced by every backend service. Never trust a role or permission just because the frontend displays it.

## **7. How do you manage routing between Shell and remote applications?**

I would divide routing responsibilities.

- Shell owns top-level routes.
- Remote applications own their internal feature routes.

Example:

```plaintext
/dashboard

/accounts/*
    /accounts/overview
    /accounts/statements
    /accounts/details

/payments/*
    /payments/new
    /payments/history
```

**Shell routing:**

```typescript
<BrowserRouter>
  <Routes>
    <Route
      path="/dashboard"
      element={<Dashboard />}
    />

    <Route
      path="/accounts/*"
      element={<AccountsApp />}
    />

    <Route
      path="/payments/*"
      element={<PaymentsApp />}
    />
  </Routes>
</BrowserRouter>
```

**Accounts remote:**

```typescript
function AccountsApp() {
  return (
    <Routes>
      <Route
        path="overview"
        element={<AccountsOverview />}
      />

      <Route
        path="statements"
        element={<Statements />}
      />
    </Routes>
  );
}
```

### **Important considerations**

- Share compatible React Router dependencies.
- Avoid another BrowserRouter inside a federated remote.
- Support browser back and forward.
- Support direct navigation and page refresh.
- Ensure the server serves the Shell entry HTML for nested routes.

**Scenario:** Payments wants to navigate to Accounts.

```typescript
const navigate = useNavigate();

navigate("/accounts/overview");
```

The remote navigates through the agreed route contract rather than importing another remote's internal components.

## **8. How do you share state between independent applications?**

I would avoid sharing the entire Redux store across all micro-frontends.

Instead, I would choose a strategy based on the type of state.

| State                       | Recommended approach            |
| --------------------------- | ------------------------------- |
| Authentication status       | Shell / Auth provider           |
| Selected account            | Shell-owned state or URL        |
| Account balance             | Accounts server-state cache     |
| Payment form                | Payments local state            |
| Payment history             | Payments server-state cache     |
| Navigation                  | React Router                    |
| Cross-feature notifications | Custom events where appropriate |

### **Option 1: Props and callbacks**

```typescript
<AccountsApp
  selectedAccountId={selectedAccountId}
  onAccountSelect={setSelectedAccountId}
/>
```

### **Option 2: Shared Redux store**

Useful when multiple remotes genuinely need the same client-side state.

The store, reducers and React Redux context must be configured consistently across the applications.

### **Option 3: Custom events**

```typescript
window.dispatchEvent(
  new CustomEvent("banking:account-selected", {
    detail: {
      accountId: "ACC101"
    }
  })
);
```

Useful for loosely coupled notifications, but events are transient and should not be the only source of important state.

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

# **Final revision: 15 questions at a glance**

| No. | Topic                      | Key phrase to remember                   |
| --- | -------------------------- | ---------------------------------------- |
| 1   | Monolith vs micro-frontend | Single deployment vs independent domains |
| 2   | Monorepo vs micro-frontend | Repository strategy vs architecture      |
| 3   | Module Federation          | Runtime module composition               |
| 4   | remoteEntry.js             | Remote container interface               |
| 5   | Shared React               | Singleton dependency                     |
| 6   | Authentication             | Central identity, backend authorization  |
| 7   | Routing                    | Shell routes, remote feature routes      |
| 8   | State sharing              | Explicit state contracts                 |
| 9   | Remote failure             | Error Boundary, timeout, fallback        |
| 10  | Independent deployment     | Separate CI/CD                           |
| 11  | Version compatibility      | Semantic versioning, contract testing    |
| 12  | Duplicate React            | Shared singleton                         |
| 13  | Design system              | Shared UI components and tokens          |
| 14  | Communication              | Props, events, URL, shared state         |
| 15  | Performance                | Core Web Vitals and RUM                  |

## **My recommendation for your senior React interview**

Give extra preparation time to these five topics:

1. Module Federation internals and remote loading.
2. Authentication and state sharing between remotes.
3. Independent deployment and version compatibility.
4. Remote failure handling and rollback.
5. Performance measurement using Web Vitals and Network Waterfall.

These five topics help demonstrate architectural decision-making rather than just knowledge of React APIs.

# **Senior React Interview Preparation: 5 Critical Micro-Frontend Topics**

These five topics are the most important areas to master for a Senior React Developer architecture round.

I'll explain each using a banking application with three applications:

- **Shell:** Main application and composition layer.
- **Accounts:** Account information and statements.
- **Payments:** Payment initiation and payment history.

For each topic, focus on the architecture, implementation, real-world scenario and interview answer.

# **1. Module Federation Internals and Remote Loading**

High priority

## **1.1 How does Module Federation work?**

Module Federation allows multiple independently built applications to share and consume JavaScript modules at runtime.

Consider:

```plaintext
Banking Shell (Host)
       |
       |-- Accounts Remote
       |
       |-- Payments Remote
       |
       |-- Transactions Remote
```

The Shell does not need to bundle all remote source code during its own build.

Instead, it loads the remote modules dynamically.

### **Important concepts**

| Concept        | Explanation                                               |
| -------------- | --------------------------------------------------------- |
| Host           | Application that consumes remote modules                  |
| Remote         | Application exposing modules                              |
| remoteEntry.js | Runtime container entry                                   |
| Exposes        | Modules made available by remote                          |
| Remotes        | Remote applications configured in host                    |
| Shared         | Dependencies shared between applications                  |
| Container      | Runtime interface for initializing and retrieving modules |

## **1.2 Implementation**

**Accounts remote configuration**

```javascript
new ModuleFederationPlugin({
  name: "accounts",
  filename: "remoteEntry.js",

  exposes: {
    "./AccountsApp": "./src/App"
  },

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
});
```

**Shell configuration**

```javascript
new ModuleFederationPlugin({
  name: "shell",

  remotes: {
    accounts:
      "accounts@http://localhost:3001/remoteEntry.js",

    payments:
      "payments@http://localhost:3002/remoteEntry.js"
  }
});
```

**Shell React component**

```typescript
const AccountsApp = React.lazy(
  () => import("accounts/AccountsApp")
);

function App() {
  return (
    <React.Suspense fallback={<p>Loading...</p>}>
      <AccountsApp />
    </React.Suspense>
  );
}
```

## **1.3 What happens internally when a remote loads?**

1. **User opens Accounts**

   Browser loads the Shell application.
2. **React Router matches the route**

   `/accounts` requires the Accounts remote.
3. **React.lazy triggers import**

   `import("accounts/AccountsApp")`.
4. **Remote entry downloads**

   Browser loads `remoteEntry.js`.
5. **Remote container initializes**

   Federation runtime initializes shared dependency scope.
6. **Exposed module is requested**

   Runtime retrieves `./AccountsApp`.
7. **Required chunks load**

   JavaScript and associated assets are fetched.
8. **React renders remote**

   Accounts appears inside the Shell application.

## **1.4 Senior-level scenario**

**Interviewer:** What happens if the Shell uses React 18 and Accounts uses React 19?

Answer:

- Check the required version ranges.
- Check the federation shared dependency configuration.
- Decide whether the versions can safely coexist.
- Prefer an aligned React version if the remote shares the same React runtime.
- Test the supported combinations before deployment.

Remember: `singleton: true` requests one shared instance; it does not magically make incompatible React versions compatible.

**What you should be able to explain:** Host, Remote, remoteEntry.js, exposed modules, shared dependency scope, dynamic loading and chunk loading.

# **2. Authentication and State Sharing Between Remotes**

High priority

This is where many senior candidates struggle.

The interviewer wants to know how independent applications work together without becoming tightly coupled.

## **2.1 Authentication architecture**

Scenario:

A customer logs into the banking application and navigates between Accounts and Payments.

They should not need to log in again.

Recommended architecture:

**Shell**

Login · Logout · Session management

**Identity Provider**

OAuth 2.0 / OpenID Connect

**BFF / Secure Session**

HttpOnly · Secure · SameSite cookie

Accounts API

Payments API

### **Responsibilities**

| Application | Responsibility                           |
| ----------- | ---------------------------------------- |
| Shell       | Login, logout, session status            |
| Accounts    | Consume session and call Accounts API    |
| Payments    | Consume session and call Payments API    |
| Backend     | Validate identity and authorize requests |

Example:

```typescript
const response = await fetch("/api/accounts", {
  credentials: "include"
});
```

The backend validates the session cookie and checks the user's permissions.

For cross-origin deployments, cookie scope, SameSite, CORS and CSRF protections must be configured correctly.

**Important:** Authentication is centralized, but backend authorization must remain independent.

## **2.2 How do you share state?**

Suppose a user selects an account in Accounts and wants to use it in Payments.

There are four main approaches.

### **Approach A: Props and callbacks**

```typescript
<AccountsApp
  selectedAccountId={selectedAccountId}
  onAccountSelect={setSelectedAccountId}
/>

<PaymentsApp
  selectedAccountId={selectedAccountId}
/>
```

Best when Shell coordinates a small number of interactions.

### **Approach B: Shared Redux store**

Use when multiple remotes need coordinated client-side state.

The store and its React context must be shared consistently.

### **Approach C: Custom events**

```typescript
window.dispatchEvent(
  new CustomEvent("banking:account-selected", {
    detail: { accountId: "ACC101" }
  })
);
```

Useful for loosely coupled notifications, but not reliable as durable state because a remote might not be mounted when the event is sent.

### **Approach D: URL state**

```plaintext
/payments/new?accountId=ACC101
```

Useful for selections that should survive refresh and browser navigation.

## **2.3 My recommended architecture**

| State            | Owner                     |
| ---------------- | ------------------------- |
| Authentication   | Shell / Auth provider     |
| Selected account | Shell or URL              |
| Account balance  | Accounts / TanStack Query |
| Payment form     | Payments local state      |
| Payment history  | Payments / TanStack Query |
| Navigation       | React Router              |

**Senior interview answer:**

"I would avoid sharing the entire application state across micro-frontends. I would use Shell-owned state for cross-feature coordination, TanStack Query for server data, local state for feature-specific UI and URL state for navigation. For authentication, I would centralize identity integration and session management while enforcing authorization at the backend."

# **3. Independent Deployment and Version Compatibility**

High priority

## **3.1 How does independent deployment work?**

Imagine three development teams.

| Team   | Application |
| ------ | ----------- |
| Team A | Shell       |
| Team B | Accounts    |
| Team C | Payments    |

Accounts team fixes a statement bug.

Should the Shell and Payments applications be rebuilt?

Not necessarily.

The Accounts team can deploy its remote independently if the existing integration contracts remain compatible.

### **Deployment architecture**

**Accounts CI/CD**

Build · Test · Deploy

**Payments CI/CD**

Build · Test · Deploy

**Accounts CDN**

v2.1

**Payments CDN**

v1.4

**Runtime remote configuration**

Approved remote URLs and versions

**Shell loads remote applications**

## **3.2 How do you handle incompatible versions?**

Scenario:

Old Shell:

```typescript
<AccountsApp customerId="C101" />
```

New Accounts remote:

```typescript
<AccountsApp userId="C101" />
```

The component contract has changed.

My solution:

1. Maintain shared TypeScript contracts.
2. Use semantic versioning.
3. Avoid breaking changes wherever possible.
4. Perform contract testing.
5. Use expand-and-contract migration.

Example:

```typescript
type AccountsProps = {
  customerId?: string;
  userId?: string;
};
```

Initially, the remote supports both props.

Then:

- Deploy backward-compatible remote.
- Update Shell.
- Verify supported versions.
- Remove old prop in a planned breaking release.

## **3.3 How do you prevent deployment issues?**

Use immutable, versioned assets.

```plaintext
/accounts/releases/1.0/remoteEntry.js
/accounts/releases/2.0/remoteEntry.js
```

Deployment sequence:

1. Upload all new assets.
2. Verify the chunks are available.
3. Run integration smoke tests.
4. Publish the new remote entry or manifest.
5. Update the runtime configuration.
6. Monitor the release.
7. Roll back the configuration if necessary.

Use long-lived immutable caching for versioned chunks, and controlled revalidation for remote manifests and remote entries.

**Senior interview answer:**

"I would implement independent CI/CD pipelines, immutable versioned assets, shared contracts, compatibility testing and runtime remote configuration. This allows each team to release independently without breaking existing Shell versions."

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

# **5. Performance Measurement: Web Vitals and Network Waterfall**

High priority

This is one of the strongest ways to demonstrate senior-level thinking.

The interviewer may ask:

"You introduced micro-frontends. How will you prove performance improved?"

Your answer must be based on measurable evidence.

## **5.1 Core Web Vitals**

These metrics measure real user experience.

| Metric | Measures                  | Good threshold |
| ------ | ------------------------- | -------------- |
| LCP    | Largest Contentful Paint  | ≤ 2.5 sec      |
| INP    | Interaction to Next Paint | ≤ 200 ms       |
| CLS    | Cumulative Layout Shift   | ≤ 0.1          |

These are assessed at the 75th percentile of page visits.

### **LCP**

Measures how quickly the largest visible content element appears.

For a banking dashboard, this could be the main account summary panel.

Improve it through:

- Optimizing the LCP image or content.
- Prioritizing critical API requests.
- Reducing render-blocking resources.
- Reducing initial JavaScript.
- Avoiding unnecessary remote loading before first paint.

### **INP**

Measures responsiveness to user interactions.

For example, clicking the Payments menu should not freeze the browser.

Improve it through:

- Reducing long JavaScript tasks.
- Avoiding unnecessary re-renders.
- Virtualizing large lists.
- Deferring non-critical computation.
- Splitting heavy feature bundles.

### **CLS**

Measures unexpected layout movement.

For example, when the Payments remote loads, it should not suddenly push the entire dashboard down.

Improve it through:

- Reserving space for remote containers.
- Setting image dimensions.
- Using skeletons with predictable dimensions.
- Avoiding late insertion of large UI sections.

## **5.2 What is Network Waterfall?**

Network Waterfall is a Chrome DevTools visualization that shows the timing and sequence of network requests.

[Network issues guide - Microsoft Edge Developer documentation | Microsoft Learn](https://images.openai.com/static-rsc-4/NaA-KR5yheNgUremW8D1-Te3-DzFdOELEZhAJZS_tD-SuwPHNQ9820n6WtzEIzpaK5IrwScjHspKC5UGpO-awNzbqEKsrSUGeOm6SrGu9SKfqwFYtJwoc7nQbFJZEJ-yQp4tyc90i6IuGKkX9Cg09pIKmN4iGqh35rTQnbpR0aA?purpose=inline)

[learn.microsoft.com](https://learn.microsoft.com/en-us/microsoft-edge/devtools/network/issues?utm_source=chatgpt.com)

For micro-frontends, I would inspect:

1. Shell JavaScript loading.
2. Remote entry download.
3. Remote chunk downloads.
4. Duplicate React dependencies.
5. API requests triggered by remotes.
6. Requests waiting in queue.
7. Cache hits and revalidation.

### **Example performance investigation**

Imagine the Accounts remote takes 3 seconds to appear.

Network Waterfall shows:

| Resource              | Duration |
| --------------------- | -------- |
| Shell bundle          | 400 ms   |
| Accounts remote entry | 200 ms   |
| Accounts main chunk   | 900 ms   |
| Duplicate React chunk | 500 ms   |
| Accounts API          | 1,000 ms |

The problem is not necessarily Module Federation itself.

Possible improvements:

- Eliminate duplicate React dependencies.
- Reduce Accounts bundle size.
- Lazy-load non-critical components.
- Cache immutable remote chunks.
- Optimize Accounts API response time.
- Avoid serial requests where independent requests can run in parallel.

## **5.3 How do you reduce initial JavaScript?**

Use route-based lazy loading:

```typescript
const AccountsApp = React.lazy(
  () => import("accounts/AccountsApp")
);

const PaymentsApp = React.lazy(
  () => import("payments/PaymentsApp")
);
```

Other techniques:

- Tree shaking.
- Dynamic imports.
- Bundle analysis.
- Remove unused dependencies.
- Brotli compression.
- Long-term caching.
- Preload only critical resources.
- Avoid downloading all remotes on initial page load.

## **5.4 How do you measure performance before and after?**

Use an illustrative comparison:

**Performance comparison**

Illustrative measurements, not actual production results.

**Initial JavaScript**

Before: 2.5 MB

After: 1.4 MB

**Initial loading**

Before: 4.5 sec

After: 2.8 sec

**LCP**

Before: 3.5 sec

After: 2.3 sec

Before

After

I would also verify:

- Remote loading success rate.
- Route navigation latency.
- API error rate.
- JavaScript error rate.
- INP and CLS.
- Performance on slower devices and networks.

**Interview answer:**

"I would establish a baseline using Lighthouse, Chrome DevTools and Real User Monitoring. After introducing micro-frontends, I would compare initial JavaScript size, LCP, INP, CLS, route transition time and remote loading failures. I would inspect Network Waterfall for duplicate dependencies, excessive requests and slow remote chunks. I would consider the architecture successful only if it improves team autonomy without degrading the customer experience."

# **6. Final senior-level scenario-based questions**

Now test whether you can apply these concepts rather than just define them.

**Try answering these in your own words**

**Scenario 1: Accounts remote is unavailable, but Payments is working. What should happen?**

Reveal answer

**Scenario 2: Accounts team deploys v2, but the Shell still expects v1 props. How do you avoid breaking users?**

Reveal answer

**Scenario 3: Payments needs the selected account from Accounts. Would you share the entire Redux store?**

Reveal answer

**Scenario 4: Initial load becomes slower after introducing micro-frontends. How do you investigate?**

Reveal answer

**Scenario 5: A payment request times out. Should the remote retry the POST request?**

Reveal answer

## **7. Your final interview preparation priority**

| Priority | Topic                    | What to master                      |
| -------- | ------------------------ | ----------------------------------- |
| 1        | Module Federation        | Internal loading and shared scope   |
| 2        | Authentication and state | OIDC, cookies, contracts, Redux     |
| 3        | Deployment               | CI/CD, versioning, rollback         |
| 4        | Failure handling         | Error boundaries, timeout, recovery |
| 5        | Performance              | Web Vitals, Network Waterfall, RUM  |

**My advice:** For each of these five topics, prepare one real-world banking scenario, one architecture diagram, one implementation example and one failure scenario. That will prepare you for both conceptual and practical senior-level interview questions.
