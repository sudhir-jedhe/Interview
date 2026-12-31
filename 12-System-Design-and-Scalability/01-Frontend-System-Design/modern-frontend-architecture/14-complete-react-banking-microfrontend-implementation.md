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

