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

