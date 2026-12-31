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

