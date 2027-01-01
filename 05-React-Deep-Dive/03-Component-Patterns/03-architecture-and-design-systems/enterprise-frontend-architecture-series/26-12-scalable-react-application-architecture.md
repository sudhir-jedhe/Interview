# **12. Scalable React Application Architecture**

Now let's combine the concepts into a practical enterprise architecture.

Consider a banking and wealth-management application.

### **Business modules**

- Authentication
- Customer Profile
- Accounts
- Payments
- Investments
- Reports
- Notifications
- Administration

## **12.1 Recommended Folder Structure**

```text
banking-platform/
|
|-- public/
|
|-- src/
|   |
|   |-- app/
|   |   |-- App.tsx
|   |   |-- routes.tsx
|   |   |-- providers/
|   |   |   |-- AppProviders.tsx
|   |   |   |-- AuthProvider.tsx
|   |   |   |-- QueryProvider.tsx
|   |   |
|   |   |-- config/
|   |   |-- store/
|   |
|   |-- features/
|   |   |
|   |   |-- authentication/
|   |   |-- customer-profile/
|   |   |-- accounts/
|   |   |-- payments/
|   |   |-- investments/
|   |   |-- reports/
|   |   |-- notifications/
|   |   |-- administration/
|   |
|   |-- shared/
|   |   |
|   |   |-- components/
|   |   |-- hooks/
|   |   |-- utils/
|   |   |-- constants/
|   |   |-- types/
|   |   |-- api/
|   |
|   |-- infrastructure/
|   |   |-- http/
|   |   |-- logging/
|   |   |-- monitoring/
|   |
|   |-- assets/
|   |
|   |-- main.tsx
|
|-- tests/
|-- package.json
|-- vite.config.ts
|-- tsconfig.json
```

## **12.2 Internal Feature Structure**

For a payment feature:

```text
features/
|
|-- payments/
    |
    |-- components/
    |   |-- PaymentForm.tsx
    |   |-- PaymentTable.tsx
    |   |-- PaymentStatus.tsx
    |
    |-- hooks/
    |   |-- usePayments.ts
    |
    |-- services/
    |   |-- paymentService.ts
    |
    |-- domain/
    |   |-- paymentRules.ts
    |   |-- paymentTypes.ts
    |
    |-- application/
    |   |-- createPayment.ts
    |
    |-- infrastructure/
    |   |-- paymentRepository.ts
    |
    |-- pages/
    |   |-- PaymentsPage.tsx
    |
    |-- index.ts
```

You do not have to implement every Clean Architecture layer in every feature. Add the separation that the business complexity justifies.

## **12.3 Application Dependency Flow**

[A Structured Workflow for "Vibe Coding" Full-Stack Apps - DEV Community](https://images.openai.com/static-rsc-4/Tha_ncJt34MsNrTDnCptTuNgJzt-sQhXDRkMz_cKsa6AgTbN0mAVKAnL01B3JixcRR0I12plGl_IE-Ka9UfR0c1VCZifJlRmhIFEJo73QbMLgIfdCbvePsh1cAirvPgdvWUvP_yV-1bjjAHw8A2zBZa5aOISYhwerQ2IYA_J1KY?purpose=inline)

[dev.to](https://dev.to/wasp/a-structured-workflow-for-vibe-coding-full-stack-apps-352l?utm_source=chatgpt.com)

A useful conceptual flow:

```text
React Page
    |
    v
Custom Hook / Controller
    |
    v
Application Use Case
    |
    v
Domain Rules
    |
    v
Repository Abstraction
    |
    v
API Implementation
    |
    v
Backend
```

The exact flow can vary. The important architectural principle is that domain rules should not be tightly coupled to React or a particular HTTP client.

## **12.4 State Management Strategy**

Not all state belongs in one global store.

| State Type                      | Suggested Solution                               |
| ------------------------------- | ------------------------------------------------ |
| Local input state               | useState                                         |
| Complex local state transitions | useReducer                                       |
| Shared UI state                 | Context or state store                           |
| Server/API state                | TanStack Query or similar                        |
| URL state                       | React Router/search params                       |
| Form state                      | React Hook Form or controlled state              |
| Authentication UI state         | Auth context/store                               |
| Persistent user preferences     | Appropriate storage with security considerations |

### **Important senior-level distinction**

**Server state is different from client state.**

Server state has:

- Loading lifecycle.
- Refetching.
- Caching.
- Stale data.
- Synchronization.
- Network errors.
- Invalidation.

A server-state library can manage these concerns more effectively than manually placing every API response in Redux or Context.

## **12.5 Routing Architecture**

A scalable route setup can separate route definitions by feature.

```js
import { createBrowserRouter } from "react-router-dom";

import AppLayout from "./AppLayout";

import Dashboard from "../features/dashboard/pages/Dashboard";
import Payments from "../features/payments/pages/Payments";
import Accounts from "../features/accounts/pages/Accounts";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "payments",
        element: <Payments />,
      },
      {
        path: "accounts",
        element: <Accounts />,
      },
    ],
  },
]);
```

For large applications, lazy-load route components and use appropriate loading boundaries.

## **12.6 Feature Boundaries**

A feature should expose a clear public API.

`features/payments/index.ts`

```bash
export { default as PaymentsPage } from "./pages/PaymentsPage";

export { usePayments } from "./hooks/usePayments";
```

Other features should avoid reaching into another feature's private internal files.

Prefer:

```js
import { usePayments } from "@/features/payments";
```

Avoid:

```js
import { usePayments } from "@/features/payments/hooks/internal/usePayments";
```

This helps maintain feature boundaries and makes future refactoring easier.
