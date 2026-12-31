# **2.23 – Enterprise React Architecture and System Design**

**Topics:** Micro Frontends, Monorepos, Module Federation, Scalability, Design Systems, API Gateway, Backend for Frontend (BFF), Server-Side Rendering (SSR), and Enterprise Application Architecture.

Enterprise React architecture is about designing frontend applications that remain maintainable, scalable, reusable, secure, and performant as teams, features, and business requirements grow.

As a senior React developer, you should be able to explain not only how to build components, but also how to design the architecture of an application used by multiple teams and thousands or millions of users.

## **1. Enterprise React Application Architecture**

Consider an enterprise banking and wealth-management application.

It has different business modules:

- Customer management.
- Account management.
- Portfolio management.
- Investment management.
- Transaction management.
- Insurance management.
- Financial planning.
- Reports and analytics.

A basic architecture might look like this:

**Presentation Layer**

React components · Pages · Design System

**Feature Modules**

Accounts · Portfolio

**Feature Modules**

Payments · Reports

**Application Services**

API clients · Custom hooks · State management · Business logic

**Backend Integration**

API Gateway · BFF · Authentication

**Backend Services**

Customer · Account · Payment · Investment services

The objective is to separate responsibilities so that individual features can evolve without unnecessarily affecting the entire application.

## **2. Feature-Based Architecture**

In small React applications, developers sometimes organize files by technical type:

```text
src/
├── components/
├── pages/
├── hooks/
├── services/
├── utils/
└── styles/
```

This works initially, but in a large enterprise application, related feature files become scattered.

A feature-based structure groups files according to business functionality.

### **Recommended enterprise folder structure**

```text
src/
├── app/
│   ├── App.jsx
│   ├── router.jsx
│   ├── providers/
│   └── store/
│
├── features/
│   ├── authentication/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── pages/
│   │   └── index.js
│   │
│   ├── customers/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── pages/
│   │   └── index.js
│   │
│   ├── portfolio/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── pages/
│   │   └── index.js
│   │
│   └── transactions/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── pages/
│       └── index.js
│
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   └── constants/
│
├── services/
│   ├── apiClient.js
│   └── interceptors.js
│
├── assets/
└── styles/
```

### **Example: Portfolio feature**

`features/portfolio/services/portfolioService.js`

```js
export async function getPortfolio(signal) {
  const response = await fetch("/api/portfolio", { signal });

  if (!response.ok) {
    throw new Error("Unable to fetch portfolio");
  }

  return response.json();
}
```

`features/portfolio/hooks/usePortfolio.js`

```js
import { useEffect, useState } from "react";
import { getPortfolio } from "../services/portfolioService";

export function usePortfolio() {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPortfolio() {
      try {
        setLoading(true);
        setError(null);

        const data = await getPortfolio(controller.signal);
        setPortfolio(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPortfolio();

    return () => controller.abort();
  }, []);

  return { portfolio, loading, error };
}
```

`features/portfolio/pages/PortfolioPage.jsx`

```js
import { usePortfolio } from "../hooks/usePortfolio";

export default function PortfolioPage() {
  const { portfolio, loading, error } = usePortfolio();

  if (loading) return <p>Loading portfolio...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section>
      <h1>Portfolio</h1>
      <pre>{JSON.stringify(portfolio, null, 2)}</pre>
    </section>
  );
}
```

### **Advantages**

- Better code organization.
- Easier feature ownership.
- Improved maintainability.
- Clearer separation of responsibilities.
- Easier testing.
- Easier migration toward micro frontends when justified.

**Senior-level point:** Feature-based architecture does not automatically mean micro frontends. A single React application can have a well-structured feature-based architecture.

## **3. Monorepo Architecture**

A monorepo is a single repository containing multiple applications and shared packages.

Imagine an enterprise organization with three applications:

1. Customer portal.
2. Admin portal.
3. Employee portal.

All three use the same design system and shared utilities.

Instead of maintaining three independent repositories, the organization can use a monorepo.

[بناء مستودع أحادي جاهز للإنتاج باستخدام Turborepo و Next.js والحزم المشتركة](https://images.openai.com/static-rsc-4/YhVbsc3rcEOdwzfou9FSqILDENIlbQ2PVZgLHktrdXyMr8ZLfWsFesbIX--WUsE2BCuhbaKNJjcvqZZC5NzzkPZOfZvHAYU6wmBA5RZupr1c1YazNO7ssN4cMbtSf31UTlohovTB2Ohj2168ZTtzQiY1zF0v5iM8y6VKVR_lQsA?purpose=inline)

[noqta.tn](https://noqta.tn/ar/tutorials/turborepo-nextjs-monorepo-shared-packages-2026?utm_source=chatgpt.com)

### **Example monorepo structure**

```text
enterprise-platform/
│
├── apps/
│   ├── customer-portal/
│   ├── admin-portal/
│   └── employee-portal/
│
├── packages/
│   ├── ui-components/
│   ├── design-system/
│   ├── authentication/
│   ├── api-client/
│   ├── utilities/
│   └── shared-types/
│
├── package.json
├── package-lock.json
└── turbo.json
```

### **What is shared?**

| Package          | Responsibility                    |
| ---------------- | --------------------------------- |
| `ui-components`  | Reusable React components         |
| `design-system`  | Tokens, themes, design guidelines |
| `authentication` | Shared authentication utilities   |
| `api-client`     | HTTP client and API abstractions  |
| `utilities`      | Common JavaScript functions       |
| `shared-types`   | TypeScript interfaces and types   |

### **Example shared Button component**

`packages/ui-components/src/Button.jsx`

```jsx
export function Button({ children, variant = "primary", onClick }) {
  return (
    <button
      className={`btn btn-${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

Customer portal:

```jsx
import { Button } from "@company/ui-components";

export default function CustomerPage() {
  return <Button>View Portfolio</Button>;
}
```

Admin portal:

```jsx
import { Button } from "@company/ui-components";

export default function AdminPage() {
  return <Button variant="secondary">Manage Users</Button>;
}
```

### **Monorepo tools**

- Nx
- Turborepo
- pnpm
- Lerna

### **Advantages**

- Shared code and dependencies.
- Consistent tooling.
- Centralized code review.
- Simplified refactoring across applications.
- Shared design-system development.
- Build caching and task orchestration.

### **Disadvantages**

- Repository complexity can increase.
- CI pipelines need dependency-aware execution.
- Shared package changes can affect many applications.
- Requires clear ownership and versioning policies.

### **Monorepo vs Polyrepo**

| Monorepo                             | Polyrepo                               |
| ------------------------------------ | -------------------------------------- |
| Multiple projects in one repository  | Separate repository per project        |
| Easier shared-code changes           | Independent repository ownership       |
| Centralized tooling                  | Independent tooling                    |
| Can use shared dependency versions   | Dependencies managed separately        |
| Requires repository-level governance | Requires cross-repository coordination |

**Interview question: When would you choose a monorepo?**

When multiple applications share components, design systems, business utilities, or types, and teams benefit from coordinated changes and shared tooling.

A monorepo does not mean all applications must be deployed together.

## **4. Micro Frontends Architecture**

Micro frontends extend the microservices architectural idea to the frontend.

Instead of developing one large frontend application, we divide it into independently owned frontend applications.

### **Real-world example**

Consider an enterprise banking platform:

- Customer team owns the customer dashboard.
- Investment team owns the investment module.
- Payment team owns the payment module.
- Insurance team owns the insurance module.

Each team can develop and deploy its frontend independently, subject to agreed integration contracts.

[Mastering Microfrontends with Module Federation | Medium](https://images.openai.com/static-rsc-4/tECoG8DGuJJgRCS3Y8pP8j5slIVaZR8HzQREmaO9nG_0DMyDRTF4ELT5b0CoTegJTYni2Tf7Q5wd7-jQx1OihC5P20qI1i4WMVLV6RbbxyS9-g7BTBohkyt7OfmHX40bmVfXHERhNOND_qu5UPqZDGFEjp4ahnZJwAxpCwpU428?purpose=inline)

[joudwawad.medium.com](https://joudwawad.medium.com/mastering-microfrontends-with-module-federation-bea5047d84c7?utm_source=chatgpt.com)

### **Micro frontend architecture**

```text
                 Main Application
                  (Shell / Host)
                        |
       ┌────────────────┼────────────────┐
       |                |                |
       ▼                ▼                ▼
 Customer MFE      Investment MFE    Payment MFE
 React App         React App         React App
       |                |                |
       ▼                ▼                ▼
 Customer API      Investment API     Payment API
```

### **Responsibilities**

| Application     | Responsibility                             |
| --------------- | ------------------------------------------ |
| Shell / Host    | Routing, layout, navigation                |
| Customer MFE    | Customer profile and dashboard             |
| Investment MFE  | Portfolio and investment data              |
| Payment MFE     | Payments and transfers                     |
| Shared platform | Authentication and design-system contracts |

### **Why micro frontends?**

1. Independent deployment.
2. Independent team ownership.
3. Different frontend applications can evolve separately.
4. Large applications can be divided into manageable domains.
5. Teams can coordinate releases less frequently.

### **Example: Shell application**

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CustomerDashboard from "./CustomerDashboard";
import InvestmentDashboard from "./InvestmentDashboard";
import PaymentDashboard from "./PaymentDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/customers/*" element={<CustomerDashboard />} />
        <Route path="/investments/*" element={<InvestmentDashboard />} />
        <Route path="/payments/*" element={<PaymentDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
```

This example shows route composition, but the modules are still locally imported components. It is not yet a fully independent micro frontend architecture.

### **Disadvantages of micro frontends**

- More deployment complexity.
- Dependency duplication.
- Potential CSS conflicts.
- Shared authentication challenges.
- Cross-application communication complexity.
- Inconsistent user experience if governance is weak.
- More difficult end-to-end testing.

**Important senior-level point:** Micro frontends are not automatically better than a modular monolithic React application. They introduce operational and architectural complexity. Use them when independent team ownership and deployment provide meaningful business value.

## **5. Module Federation**

Module Federation is a Webpack feature that allows separate applications to expose and consume modules at runtime.

It is commonly used to implement micro frontends.

### **Basic terminology**

| Term    | Meaning                                 |
| ------- | --------------------------------------- |
| Host    | Application consuming remote modules    |
| Remote  | Application exposing modules            |
| Exposes | Modules available to other applications |
| Remotes | External modules consumed by host       |
| Shared  | Dependencies shared across applications |

### **Architecture**

[Webpack Module Federation: Clearly Explained With a Simple Example | by Lovepreet Singh | Frontend For Everyone | Medium](https://images.openai.com/static-rsc-4/YlFqlQkHU28Sit7DqegEIP62eOJW5cHbNlo5Uvg8jQbKcNTSbaxtZquRXaM52hfac-fri-zT2FUtt5bq8-KHInFiGXYb1bC1Hr623bf672510Tn4sKNOLkFMoCQ4wQhomElPYBwZQdTqxIVvQ9CsgMF-t8nu8hACcqggaTKrTsA?purpose=inline)

[medium.com](https://medium.com/frontend-for-everyone/module-federation-clearly-explained-with-a-simple-example-5aa761bfef8c?utm_source=chatgpt.com)

### **Example**

Suppose we have:

- Host application: Customer Portal.
- Remote application: Investment Dashboard.

The remote exposes a React component.

### **Remote configuration**

`webpack.config.js`:

```js
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: "investment",
      filename: "remoteEntry.js",

      exposes: {
        "./Dashboard": "./src/Dashboard"
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^18.0.0"
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "^18.0.0"
        }
      }
    })
  ]
};
```

### **Host configuration**

```js
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: "customerPortal",

      remotes: {
        investment:
          "investment@https://cdn.example.com/investment/remoteEntry.js"
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^18.0.0"
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "^18.0.0"
        }
      }
    })
  ]
};
```

### **Consume remote component**

```jsx
import React, { Suspense } from "react";

const InvestmentDashboard = React.lazy(
  () => import("investment/Dashboard")
);

export default function App() {
  return (
    <Suspense fallback={<p>Loading investment module...</p>}>
      <InvestmentDashboard />
    </Suspense>
  );
}
```

### **Important concepts**

**Why use **`singleton: true`** for React?**

It helps ensure that applications share a single compatible React instance. Multiple incompatible React instances can create problems with hooks and component interoperability.

However, singleton sharing must be configured and version compatibility must be managed carefully.

**What is **`remoteEntry.js`**?**

It is the remote application's federation manifest/runtime entry that allows a host to discover and load exposed modules.

**Can Module Federation support independent deployment?**

Yes. A remote can be deployed separately, and the host can load its updated remote entry or versioned remote URL without rebuilding the entire host, provided the integration contract remains compatible.

### **Webpack vs Vite**

Webpack 5 provides built-in Module Federation support.

Vite does not provide the same built-in Webpack Module Federation implementation. Vite projects can use community plugins such as `@module-federation/vite`, but configuration and capabilities depend on the plugin and versions.

## **6. Scalability in React Applications**

Scalability means the architecture can handle growing application complexity, users, features, teams, and data without becoming difficult to maintain or operate.

There are several dimensions of scalability.

### **A. Code scalability**

Use:

- Feature-based architecture.
- Reusable components.
- Custom hooks.
- Clear service boundaries.
- TypeScript.
- Consistent coding standards.

### **B. Team scalability**

Use:

- Feature ownership.
- Code review guidelines.
- Shared design systems.
- Monorepo governance.
- Independent release responsibilities.

### **C. Runtime scalability**

Use:

- Code splitting.
- Lazy loading.
- Virtualization.
- CDN caching.
- Efficient API requests.
- Pagination.
- Server-side rendering when appropriate.

### **D. Data scalability**

Avoid downloading huge datasets into the browser.

Example: A transaction history with 500,000 records.

Instead of loading everything:

```js
const response = await fetch("/api/transactions");
```

Use server-side pagination:

```js
const response = await fetch(
  "/api/transactions?page=1&pageSize=50"
);
```

The backend should perform filtering, sorting, and pagination efficiently.

### **E. State scalability**

Organize state according to ownership and lifecycle.

| State type          | Suggested approach              |
| ------------------- | ------------------------------- |
| Local UI state      | `useState`                      |
| Complex local state | `useReducer`                    |
| Shared client state | Context, Redux Toolkit, Zustand |
| Server state        | TanStack Query or RTK Query     |
| URL state           | React Router search params      |

Do not put every piece of state into one global store.

### **Enterprise scalability example**

A financial dashboard may have:

- User authentication state.
- Portfolio API data.
- Selected account.
- Transaction filters.
- Modal visibility.
- Theme preferences.

Each state should have a clear owner and appropriate lifecycle.

## **7. Design Systems in React**

A design system is a collection of reusable UI components, design tokens, patterns, and guidelines that ensure consistent user experiences across applications.

### **Example**

Imagine three enterprise applications:

- Customer portal.
- Employee portal.
- Admin portal.

All three need:

- Buttons.
- Inputs.
- Tables.
- Dropdowns.
- Modals.
- Cards.
- Typography.
- Colors.
- Spacing.

Instead of implementing them independently, create a shared design system.

[Design System Implementation: A Step-By-Step Guide | Figma](https://images.openai.com/static-rsc-4/iNdl2CHexl2rhUEPeh-g6EUoHY_vnQo96UlSzFGBVAcwdFYBAFdGJuzYDiadTyGqgd0nm5P_ADQP2u158zm5cJzpK2gCrVAmIyPSgd-fy9xI0tQ3tEx-LtVnZbPSgOnTadYgXlJfak-Cfj12jkxFdy4_lpTFg71xYtBxDPaCdAg?purpose=inline)

[figma.com](https://www.figma.com/resource-library/design-system-implementation/?utm_source=chatgpt.com)

### **Design system architecture**

```text
design-system/
│
├── tokens/
│   ├── colors.js
│   ├── spacing.js
│   ├── typography.js
│   └── breakpoints.js
│
├── components/
│   ├── Button/
│   ├── Input/
│   ├── Modal/
│   ├── Table/
│   └── Dropdown/
│
├── themes/
│   ├── light.js
│   └── dark.js
│
├── hooks/
│
└── index.js
```

### **Design tokens**

```js
export const colors = {
  primary: "#2563EB",
  secondary: "#64748B",
  success: "#16A34A",
  danger: "#DC2626",
  background: "#FFFFFF",
  text: "#111827"
};

export const spacing = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px"
};
```

### **Reusable Button component**

```jsx
import "./Button.css";

export function Button({
  children,
  variant = "primary",
  disabled = false,
  onClick
}) {
  return (
    <button
      className={`button button--${variant}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

### **CSS**

```css
.button {
  padding: 12px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.button--primary {
  background: #2563eb;
  color: white;
}

.button--secondary {
  background: #64748b;
  color: white;
}
```

### **Design system tools**

- Storybook
- Figma
- Material UI
- Tailwind CSS

### **Benefits**

- Consistent UI.
- Faster development.
- Reusable components.
- Better accessibility governance.
- Centralized styling.
- Easier theme management.
- Reduced duplicate implementation.

**Interview question: What is the difference between a component library and a design system?**

A component library provides reusable UI components. A design system is broader: it includes components, design tokens, interaction patterns, accessibility standards, documentation, and design guidelines.

## **8. API Gateway Architecture**

An API Gateway is an entry point between frontend applications and backend services.

Instead of the React application communicating with many backend services directly, it can communicate through a centralized gateway.

[How to Use API Gateway Patterns in Microservices in 2026](https://images.openai.com/static-rsc-4/xTH8-pl1xFXqxQ81TBz5QPSbxndRxShW0Ydbrw-j8gULp--6gq-ELgvSfjiTHwmCKhlk3IcGlIUQ1ru3CTVVzOPjaEmkWOmq6ODoEP0Gi4jV69VWR4ppYmxR01bT700r553xEm1o-eDdTuPWgvsaVEXUhu4vadDfVq93GjRuhas?purpose=inline)

[code-b.dev](https://code-b.dev/blog/api-gateway-patterns?utm_source=chatgpt.com)

### **Without API Gateway**

```text
React Application
       |
       ├── Customer Service
       ├── Account Service
       ├── Investment Service
       ├── Payment Service
       └── Insurance Service
```

### **With API Gateway**

```text
React Application
       |
       ▼
   API Gateway
       |
       ├── Customer Service
       ├── Account Service
       ├── Investment Service
       ├── Payment Service
       └── Insurance Service
```

### **Responsibilities**

- Request routing.
- Authentication integration.
- Rate limiting.
- Request/response transformation.
- API version management.
- Observability.
- Traffic management.

### **Example React API calls**

```js
const customer = await fetch("/api/customers/101");

const portfolio = await fetch("/api/portfolio/101");

const transactions = await fetch("/api/transactions/101");
```

The gateway routes these requests to the appropriate backend services.

### **Benefits**

- Centralized entry point.
- Reduced frontend integration complexity.
- Centralized traffic policies.
- Easier backend service evolution.

### **Important security point**

The API Gateway does not replace authorization inside backend services. Each service must still enforce access permissions and resource ownership.

## **9. Backend for Frontend (BFF) Pattern**

BFF stands for Backend for Frontend.

It is a backend layer specifically designed for a particular frontend application or client experience.

For example, a company may have:

- React web application.
- Mobile application.
- Admin portal.

Each may require different response shapes and data.

[Evolution of Java Usage at Netflix - ByteByteGo Newsletter](https://images.openai.com/static-rsc-4/yaotrsrp0CbbwVEhevq8yba9cD6eEbJ4ZofYuxMdX8TkPblKlMDjh2sYMjIZV2AXUjg9MqKoVM3OMe_H0Ke4Rcq6DZ3ID2h15A8DIhNB8EksuwkBAbs7mFMJfY9fHkHIuubLHIiTGWCktqfn7qjNIwAx0TytIVOLZ3H2PUubPWk?purpose=inline)

[blog.bytebytego.com](https://blog.bytebytego.com/p/evolution-of-java-usage-at-netflix?utm_source=chatgpt.com)

### **Without BFF**

React might need to call several services:

```js
const [customer, accounts, portfolio, transactions] =
  await Promise.all([
    fetch("/api/customer"),
    fetch("/api/accounts"),
    fetch("/api/portfolio"),
    fetch("/api/transactions")
  ]);
```

The frontend coordinates multiple calls and combines the results.

### **With BFF**

The React application calls one endpoint:

```js
const response = await fetch("/api/dashboard");

const dashboard = await response.json();
```

The BFF calls the necessary backend services and returns a response tailored for the dashboard.

Example response:

```json
{
  "customer": {
    "name": "John"
  },
  "portfolio": {
    "totalValue": 500000
  },
  "accounts": {
    "totalAccounts": 3
  },
  "recentTransactions": []
}
```

### **BFF responsibilities**

1. Aggregate multiple API responses.
2. Transform backend data into frontend-friendly structures.
3. Handle frontend-specific orchestration.
4. Reduce unnecessary network requests.
5. Provide a suitable API contract for the UI.

### **API Gateway vs BFF**

| API Gateway                            | BFF                                     |
| -------------------------------------- | --------------------------------------- |
| Central entry point                    | Frontend-specific backend               |
| Routes API requests                    | Aggregates and transforms data          |
| Shared infrastructure responsibility   | UI experience responsibility            |
| Often shared across clients            | May be separate per frontend            |
| Handles policies such as rate limiting | Handles frontend-oriented orchestration |

They can coexist:

```text
React Web ──► Web BFF ──┐
                        ├──► API Gateway ──► Backend Services
Mobile App ─► Mobile BFF┘
```

**Senior-level point:** BFF is useful when different clients have genuinely different data and interaction needs. Creating a separate BFF for every screen can introduce unnecessary maintenance overhead.

## **10. Server-Side Rendering (SSR)**

Server-Side Rendering means generating HTML on the server before sending the response to the browser.

Traditional client-side rendering (CSR) sends a basic HTML document and JavaScript bundles. React then renders the application in the browser.

### **Client-side rendering**

**CSR flow**

1. Browser requests HTML.
2. Server returns a basic HTML document and JavaScript assets.
3. Browser downloads JavaScript.
4. React executes and renders the page.
5. Application becomes interactive.

### **Server-side rendering**

**SSR flow**

1. Browser requests a page.
2. Server loads required data.
3. React renders HTML on the server.
4. Browser receives rendered HTML.
5. JavaScript loads and hydrates the page.

[How we brought a website’s Total Blocking Time below 50 ms with Lazy Hydration | Land Rover](https://images.openai.com/static-rsc-4/nNmR2llM_LahOMuKOEzkhZYHc1shOUQoD5cvRvYQJW--FnvrdUDotSHO0Iqd45B7wNKJTzQ4bpEfTez-JHSv4hGcdDzG3TYMe7H8GoD8nKWTMbADKIzKgDFpI7BHuPoEFk2_SfvUk3yClHOYCqM4x_vqKqs7e3sbgbfBI3qmTqQ?purpose=inline)

[reffine.com](https://www.reffine.com/en/blog/total-blocking-time-below-50-ms-with-lazy-hydration?utm_source=chatgpt.com)

### **CSR vs SSR**

| CSR                                     | SSR                                         |
| --------------------------------------- | ------------------------------------------- |
| Rendering primarily happens in browser  | Initial HTML generated on server            |
| May show loading state initially        | Can deliver meaningful HTML earlier         |
| Browser performs much of rendering work | Server performs rendering work              |
| Good for many authenticated dashboards  | Useful for content-rich and indexable pages |
| Simpler static hosting                  | Requires SSR-capable runtime or platform    |

### **Example SSR with React**

Modern applications commonly use frameworks such as Next.js rather than manually implementing SSR from scratch.

A simplified React server rendering example:

```jsx
import express from "express";
import React from "react";
import { renderToString } from "react-dom/server";
import App from "./src/App.js";

const server = express();

server.get("/", (req, res) => {
  const html = renderToString(<App />);

  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Enterprise Application</title>
      </head>
      <body>
        <div id="root">${html}</div>
        <script src="/client.js" defer></script>
      </body>
    </html>
  `);
});

server.listen(3000);
```

This is an illustrative simplified example. A production SSR implementation also needs proper client hydration, routing, asset manifests, data handling, error handling, and security.

### **Hydration**

Hydration is the process by which React attaches client-side behavior to HTML that was already rendered on the server.

For a React application using server-rendered HTML:

```jsx
import { hydrateRoot } from "react-dom/client";
import App from "./App";

hydrateRoot(
  document.getElementById("root"),
  <App />
);
```

Use `createRoot` for a client-rendered application; use `hydrateRoot` when the initial HTML was produced by React server rendering.

### **SSR advantages**

- Faster delivery of initial HTML in many scenarios.
- Improved search engine discoverability for public content.
- Better social sharing previews when metadata is rendered on the server.
- Can improve perceived loading performance.

### **SSR challenges**

- Server infrastructure complexity.
- Hydration mismatches.
- Server and client rendering differences.
- Data fetching complexity.
- Increased server resource usage.
- Caching and personalization challenges.

### **Important distinction: SSR vs SSG vs ISR**

| Rendering model | Explanation                                                                         |
| --------------- | ----------------------------------------------------------------------------------- |
| CSR             | Browser renders the application                                                     |
| SSR             | Server renders HTML for each request                                                |
| SSG             | HTML generated during build                                                         |
| ISR             | Static pages regenerated after deployment according to framework revalidation rules |

For example:

- Public product information: SSG or ISR.
- Frequently changing public news: ISR or SSR.
- Personalized banking dashboard: often authenticated CSR or carefully designed SSR.

SSR is not automatically better for every React application.

## **11. Next.js and Enterprise React Architecture**

Next.js provides features for building production React applications.

Important capabilities include:

- Server Components.
- Client Components.
- SSR.
- Static generation.
- Incremental Static Regeneration.
- Routing.
- Data fetching.
- Image optimization.
- Streaming.
- Server-side functionality.

### **Server Components vs Client Components**

In the Next.js App Router:

**Server Components**

- Render on the server.
- Can access server-side resources.
- Reduce the amount of JavaScript sent to the browser.
- Cannot use client-side hooks such as `useState` and `useEffect`.

**Client Components**

- Use browser APIs and React interactive hooks.
- Support event handlers.
- Require the `"use client"` directive at the appropriate module boundary.

Example:

`app/dashboard/page.jsx`

```jsx
import PortfolioSummary from "./PortfolioSummary";

export default async function DashboardPage() {
  const response = await fetch(
    "https://api.example.com/portfolio"
  );

  if (!response.ok) {
    throw new Error("Failed to load portfolio");
  }

  const portfolio = await response.json();

  return (
    <main>
      <h1>Portfolio Dashboard</h1>
      <PortfolioSummary portfolio={portfolio} />
    </main>
  );
}
```

`app/dashboard/PortfolioSummary.jsx`

```jsx
"use client";

import { useState } from "react";

export default function PortfolioSummary({ portfolio }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section>
      <h2>Portfolio Value: {portfolio.totalValue}</h2>

      <button onClick={() => setShowDetails(!showDetails)}>
        Toggle Details
      </button>

      {showDetails && <p>Portfolio details...</p>}
    </section>
  );
}
```

**Security consideration:** Server Components are not a reason to expose private data. Validate authorization on the server before fetching and returning personalized information. Never pass secrets or unnecessary sensitive data into Client Components.

## **12. State Management in Enterprise Architecture**

A large application needs a clear state-management strategy.

A common mistake is storing everything inside Redux or Context.

Instead, classify state by responsibility.

### **State architecture**

**Local Component State**

useState · useReducer

Modal visibility, input values, tabs

**Global Client State**

Redux Toolkit · Zustand · Context

Theme, user preferences, selected account

**Server State**

TanStack Query · RTK Query

API data, caching, refetching, mutations

**URL State**

React Router search params

Filters, sorting, pagination, selected tab

### **Example: URL state**

```jsx
import { useSearchParams } from "react-router-dom";

function TransactionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page") || 1);

  function nextPage() {
    setSearchParams({ page: String(page + 1) });
  }

  return (
    <section>
      <h1>Transactions - Page {page}</h1>
      <button onClick={nextPage}>Next</button>
    </section>
  );
}
```

The page number is shareable through the URL and survives a refresh.

## **13. Enterprise Authentication Architecture**

In an enterprise application, authentication should be centrally designed rather than independently implemented by every feature.

Example:

```text
                 Identity Provider
                        |
                        ▼
                 Authentication
                        |
                        ▼
                 Application Shell
                        |
       ┌────────────────┼────────────────┐
       |                |                |
       ▼                ▼                ▼
 Customer MFE    Investment MFE     Payment MFE
       |                |                |
       └────────────────┼────────────────┘
                        |
                        ▼
                 API Gateway / BFF
                        |
                        ▼
                Backend Authorization
```

### **Responsibilities**

- Identity provider manages user authentication.
- Shell coordinates login state and application navigation.
- Backend services enforce authorization.
- Each micro frontend consumes approved authentication contracts.
- Session expiration and logout are handled consistently.

### **Important security practices**

1. Use established OAuth 2.0 / OpenID Connect flows where appropriate.
2. Use Authorization Code Flow with PKCE for browser-based public clients.
3. Prefer secure server-managed sessions or an appropriately designed token architecture.
4. Validate permissions on the backend.
5. Avoid storing sensitive credentials in browser-accessible storage.
6. Handle session expiry consistently.
7. Protect state-changing cookie-authenticated requests against CSRF.
8. Avoid sharing authentication tokens through arbitrary cross-application messaging.

**Interview point:** Hiding a payment button in React is not authorization. The backend must verify that the authenticated user is allowed to perform the payment.

## **14. Micro Frontends vs Monolithic React vs Monorepo**

These three concepts solve different architectural problems.

| Architecture     | Description                                       | Best suited for                                        |
| ---------------- | ------------------------------------------------- | ------------------------------------------------------ |
| Monolithic React | One application with modules                      | Small and medium teams                                 |
| Modular monolith | One deployable app with strong feature boundaries | Many enterprise applications                           |
| Monorepo         | Multiple projects in one repository               | Shared code across applications                        |
| Micro frontends  | Independently integrated frontend applications    | Large teams needing independent ownership and releases |

### **Important distinction**

A monorepo can contain micro frontends.

For example:

```text
monorepo/
├── apps/
│   ├── shell/
│   ├── customers/
│   ├── investments/
│   └── payments/
│
└── packages/
    ├── design-system/
    └── shared-utils/
```

These applications can be independently deployed even though their source code is maintained in one repository.

## **15. Real-World Enterprise System Design Scenario**

**Question: Design a scalable React-based wealth-management platform.**

Requirements:

- 1 million registered customers.
- Customer dashboard.
- Portfolio management.
- Investment transactions.
- Insurance management.
- Admin portal.
- Multiple development teams.
- Independent release cycles.
- Responsive design.
- Secure authentication.

### **Proposed architecture**

[Architecting the Digital Wealth Management Platform with Microservices | by Waqar Malik | Medium](https://images.openai.com/static-rsc-4/DO54ZAOahpBRJMIkq4AGCHRLeSAfBwh_5PiF_geX4q39K0-q4mBI7aDUr-sR2I9GjhdWKeNV2aq2NRkDuTvSj5vqtVlFlNu3gpM3yUssiTa0OkWk_LJ6-PKoFfKfehuIc2CZ8O-LaLXq9eyNKMENVSW4z44323VyNtJIr5uVF-s?purpose=inline)

[medium.com](https://medium.com/%40wrmalik84/architecting-the-digital-wealth-management-platform-with-microservices-155973aed776?utm_source=chatgpt.com)

### **Frontend architecture**

Use a modular React architecture initially.

If independent teams and deployment requirements justify it, split major domains into micro frontends:

- Customer dashboard.
- Portfolio management.
- Investment management.
- Insurance management.
- Admin portal.

Use a common design system and shared UI components.

### **Repository architecture**

Use a monorepo with Nx or Turborepo when coordinated tooling and shared packages are valuable.

### **Integration**

Use a shell application to handle:

- Navigation.
- Global layout.
- Authentication integration.
- Feature loading.
- Common error handling.

Use Module Federation or another integration strategy when independent runtime composition is required.

### **Backend integration**

Use a BFF to aggregate dashboard data.

Use an API Gateway for routing, rate limiting, and centralized traffic management.

### **Rendering**

Use CSR for highly interactive authenticated dashboards when it meets performance needs.

Use SSR, SSG, or ISR for public content where initial HTML and search discoverability matter.

### **Performance**

- Code splitting.
- Lazy loading.
- Virtualized transaction tables.
- CDN for static assets.
- Server-side pagination.
- Caching of safe, non-personalized data.
- Real User Monitoring.

### **Security**

- Central identity provider.
- Secure session/token architecture.
- Backend authorization.
- API rate limiting.
- CSRF and XSS protections.
- Audit logging for financial actions.

### **Deployment**

- CI/CD through GitHub Actions.
- Versioned build artifacts.
- Independent deployment where appropriate.
- Canary or blue-green rollout.
- Monitoring and rollback.

### **Scalability principle**

A million registered customers does not necessarily require micro frontends. Architecture decisions should be based on active traffic, team boundaries, release requirements, operational capabilities, and actual performance bottlenecks.

## **16. Common Enterprise Architecture Mistakes**

| Mistake                                 | Better approach                             |
| --------------------------------------- | ------------------------------------------- |
| Using micro frontends for every project | Start with a modular monolith               |
| Sharing too much global state           | Define clear state ownership                |
| Duplicating React dependencies          | Establish dependency-sharing policies       |
| Creating one giant API client           | Organize API clients by domain              |
| Putting all logic in components         | Separate UI, hooks, and services            |
| Overusing Context                       | Use appropriate state-management tools      |
| Building an unnecessary BFF             | Introduce it when frontend needs justify it |
| SSR for every page                      | Choose rendering based on requirements      |
| Caching personalized data publicly      | Define safe cache boundaries                |
| Sharing design tokens informally        | Govern a documented design system           |

## **17. Senior React System Design Interview Questions**

### **Q1. How would you design an enterprise React application for multiple teams?**

I would begin with a modular, feature-based architecture. I would establish clear domain ownership, shared component standards, API contracts, and testing guidelines. If independent deployment becomes important, I would evaluate micro frontends.

### **Q2. What is the difference between monorepo and micro frontend?**

A monorepo describes repository organization. Micro frontends describe frontend application decomposition and integration. They are independent concepts and can be used together.

### **Q3. When would you use Module Federation?**

When multiple frontend applications need to expose and consume modules at runtime and independently release features without rebuilding the entire host application.

### **Q4. What problems can occur with micro frontends?**

Dependency duplication, CSS conflicts, shared authentication complexity, integration failures, inconsistent UI, and increased deployment and testing overhead.

### **Q5. How do you share authentication across micro frontends?**

Use a centralized identity and session architecture, define consistent authentication contracts, and ensure backend authorization. Avoid distributing sensitive credentials through loosely controlled browser communication.

### **Q6. What is the difference between API Gateway and BFF?**

API Gateway provides centralized request routing and infrastructure policies. BFF provides frontend-specific aggregation and response transformation.

### **Q7. How would you improve performance in a large React application?**

I would measure first, then use route-level code splitting, lazy loading, virtualization, efficient state management, API pagination, CDN caching, and Core Web Vitals monitoring.

### **Q8. When would you choose SSR over CSR?**

SSR is useful for pages where meaningful initial HTML, search engine discoverability, or server-side data loading matters. CSR can be a good fit for authenticated, highly interactive applications.

### **Q9. What is hydration in React?**

Hydration attaches React's client-side event handling and behavior to HTML already generated on the server.

### **Q10. How do you avoid dependency conflicts in a monorepo?**

Use workspace tooling, consistent dependency policies, lockfiles, dependency constraints, automated checks, and carefully versioned shared packages.

### **Q11. How do you handle communication between micro frontends?**

Prefer explicit contracts and minimal communication. Depending on the use case, use URL navigation, shared platform services, custom events, or a carefully governed message interface.

### **Q12. How do you prevent one micro frontend from breaking the entire application?**

Use isolated error boundaries, lazy loading, runtime health checks, versioned integration contracts, monitoring, and a fallback experience. Also validate remote deployments before exposing them broadly.

### **Q13. How do you handle global styles in micro frontends?**

Use CSS Modules, scoped styling, naming conventions, or Shadow DOM where appropriate. Establish shared design tokens and avoid uncontrolled global selectors.

### **Q14. How would you decide whether to introduce micro frontends?**

I would evaluate team autonomy, release independence, codebase ownership, integration requirements, and operational maturity. If a modular monolith solves the problem, I would prefer the simpler architecture.

### **Q15. How would you design a React application used by millions of users?**

I would focus on efficient API contracts, server-side pagination, CDN distribution, scalable backend services, appropriate rendering strategies, caching, observability, secure authentication, and performance measurement. Frontend architecture must work with backend and infrastructure scaling rather than attempting to solve all scale problems inside React.

## **18. Two-Minute Interview Answer**

**Question: Explain your approach to enterprise React architecture and system design.**

"In an enterprise React application, I prefer a modular, feature-based architecture where each business domain has its own components, hooks, services, and state management.

For applications shared across multiple teams, I evaluate monorepo architecture using tools such as Nx or Turborepo. This allows us to share UI components, design systems, utilities, and TypeScript types.

When teams need independent frontend development and deployment, I consider micro frontends. Module Federation can help applications expose and consume components at runtime. However, I avoid introducing micro frontends unless the business and team structure justify the additional complexity.

For UI consistency, I establish a reusable design system with shared components, design tokens, themes, accessibility guidelines, and Storybook documentation.

For backend integration, I use an API Gateway for centralized routing and infrastructure policies. If the frontend needs data aggregation or specialized API responses, I consider a Backend for Frontend pattern.

For rendering, I choose between CSR, SSR, SSG, and ISR depending on the requirements. For interactive authenticated dashboards, CSR can be sufficient, while public content may benefit from SSR or static generation.

I also focus on scalability through code splitting, lazy loading, virtualization, efficient state management, server-side pagination, and CDN caching.

Finally, I ensure the architecture supports secure authentication, backend authorization, automated CI/CD, monitoring, independent testing, and reliable rollback.

My overall approach is to build an architecture that is maintainable today and can evolve as the application, teams, and business requirements grow."

## **19. Quick Revision Table**

| Concept                    | Key takeaway                                  |
| -------------------------- | --------------------------------------------- |
| Feature-based architecture | Organize by business domain                   |
| Monorepo                   | Multiple projects in one repository           |
| Micro frontends            | Independently developed frontend applications |
| Module Federation          | Runtime module sharing                        |
| Scalability                | Support growth in users, features, and teams  |
| Design system              | Shared UI standards and components            |
| API Gateway                | Centralized backend entry point               |
| BFF                        | Backend tailored to frontend needs            |
| CSR                        | Browser-side rendering                        |
| SSR                        | Server-generated HTML                         |
| SSG                        | Build-time HTML generation                    |
| ISR                        | Framework-managed static regeneration         |
| Hydration                  | Attach React behavior to server HTML          |
| State architecture         | Separate local, global, server, and URL state |

## **20. Practical System Design Exercises**

Try designing these systems as a senior React developer:

1. Design a banking application with customer, investment, and payment modules.
2. Design a React architecture for three independently deployed applications.
3. Explain how you would migrate a monolithic React application to micro frontends.
4. Design a reusable enterprise design system for 10 development teams.
5. Design API integration for a dashboard that aggregates five backend services.
6. Explain how you would use Module Federation to load an investment dashboard remotely.
7. Design a scalable transaction-history page supporting millions of records.
8. Decide between CSR, SSR, SSG, and ISR for a wealth-management application.
9. Design authentication and authorization across multiple micro frontends.
10. Explain how you would prevent a failed remote module from crashing the entire application.

**Recommended next topic:**

**2.24 – Advanced React System Design Interview Scenarios: Design a Banking Dashboard, E-commerce Platform, Multi-Tenant SaaS, Real-Time Notification System, Large Data Table, Authentication Platform, and Scalable Component Architecture.**

