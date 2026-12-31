# **React Micro Frontend Architecture**

**Topics:** Micro Frontends, Module Federation, Independent Deployments, Shared Dependencies, Application Shells, Routing, Communication Between Micro Frontends, and Enterprise Scalability.

Micro Frontend Architecture is a frontend architectural approach in which a large application is divided into smaller, independently developed and maintained frontend applications.

It applies the principles of microservices architecture to frontend development.

Consider a large banking platform with multiple business domains:

- Customer accounts.
- Payments and transfers.
- Investment management.
- Insurance services.
- Customer profile.
- Reports and analytics.
- Administration.

Instead of building and deploying the entire frontend as one large React application, different teams can own separate frontend applications and integrate them into one customer experience.

## **1. What is Micro Frontend Architecture?**

A **Micro Frontend** is an independently developed frontend application or feature that integrates with other frontend applications to form a larger application.

Traditional frontend architecture:

**Monolithic React application**

**Single React application**

Accounts

Payments

Investments

Insurance

Profile

Reports

One frontend build and deployment unit

Micro frontend architecture:

**Micro frontend application**

**Application Shell**

Navigation · Authentication integration · Global layout

**Accounts MFE**

Independent frontend module

**Payments MFE**

Independent frontend module

**Investments MFE**

Independent frontend module

**Insurance MFE**

Independent frontend module

Each micro frontend can have its own development and release lifecycle.

The application appears to the customer as one application, even though different parts are owned by different teams.

### **Main characteristics**

1. Independent development.
2. Independent deployment.
3. Business-domain ownership.
4. Separate frontend modules.
5. Integration through a shell or composition layer.
6. Controlled sharing of dependencies.
7. Defined communication contracts.

**Interview answer:** Micro Frontend Architecture decomposes a large frontend application into smaller, independently owned and deployable frontend modules. These modules are integrated into a unified user experience through an application shell or another composition mechanism.

## **2. Monolithic frontend vs Micro Frontend**

| Monolithic frontend                | Micro frontend                                    |
| ---------------------------------- | ------------------------------------------------- |
| One application                    | Multiple frontend applications/modules            |
| Usually one deployment unit        | Independent deployment possible                   |
| Shared application lifecycle       | Independent team lifecycles                       |
| Centralized codebase               | Multiple codebases or independently owned modules |
| Shared dependencies within one app | Dependencies must be coordinated                  |
| Simpler initial setup              | More integration complexity                       |
| Easier local communication         | Requires communication contracts                  |

### **Example: Banking application**

**Monolithic approach**

```text
banking-app/
├── src/
│   ├── accounts/
│   ├── payments/
│   ├── investments/
│   ├── insurance/
│   ├── profile/
│   └── reports/
└── package.json
```

All features are part of one application and generally share the same release process.

**Micro frontend approach**

```text
banking-platform/
│
├── shell-app/
│
├── accounts-mfe/
│
├── payments-mfe/
│
├── investments-mfe/
│
├── insurance-mfe/
│
└── profile-mfe/
```

Each micro frontend can have its own repository, build pipeline, team, and release schedule.

However, separate repositories are not mandatory. Micro frontends can also exist inside a monorepo.

## **3. When should an organization use Micro Frontends?**

Micro frontends are not automatically better than a well-structured React application.

They are most useful when:

- Multiple teams work on separate business domains.
- Teams need independent release cycles.
- Different frontend modules have different scaling needs.
- A large organization has clear ownership boundaries.
- A legacy frontend needs gradual modernization.
- Teams need technology autonomy within agreed standards.

### **When Micro Frontends may not be suitable**

- Small applications.
- Small development teams.
- Applications with tightly coupled features.
- Projects without independent deployment requirements.
- Applications where integration complexity outweighs team benefits.

**Senior-level point:** Do not introduce micro frontends just to split folders or make an application appear modular. A feature-based monolith with clear boundaries may be a better choice for many applications.

## **4. Micro Frontend integration approaches**

There are several ways to combine independent frontend applications.

| Approach                | Description                                  | Typical use                            |
| ----------------------- | -------------------------------------------- | -------------------------------------- |
| Build-time integration  | Packages are installed and bundled together  | Shared component libraries             |
| Runtime integration     | Modules are loaded when the application runs | Module Federation                      |
| Route-based integration | Different applications own URL sections      | Enterprise portals                     |
| iframe integration      | Application rendered inside an iframe        | Strong isolation or legacy integration |
| Web Components          | Components exposed through custom elements   | Framework-independent integration      |
| Server-side composition | HTML assembled on the server                 | Server-rendered platforms              |

### **A. Build-time integration**

A host application installs a shared package:

```bash
npm install @company/accounts
```

Then imports it:

```jsx
import Accounts from "@company/accounts";

function App() {
  return <Accounts />;
}
```

The host generally needs to rebuild and redeploy to consume an updated package version.

### **B. Runtime integration**

A host application loads a remote module while running.

For example:

```text
Host application
      |
      ├── Accounts remote
      |
      ├── Payments remote
      |
      └── Investments remote
```

A remote can be deployed independently, and the host can load its latest compatible version without bundling its source into the host build.

This is the basic idea behind Module Federation.

## **5. Module Federation architecture**

Webpack Module Federation is a feature that allows independently built frontend applications to expose and consume modules at runtime.

It is one of the most commonly used approaches for implementing React micro frontends.

### **Core terminology**

| Term                | Meaning                                                |
| ------------------- | ------------------------------------------------------ |
| Host                | Application that loads remote modules                  |
| Remote              | Application that exposes modules                       |
| Exposes             | Modules made available to other applications           |
| Remotes             | Remote applications consumed by a build                |
| Shared dependencies | Libraries reused between host and remotes              |
| Remote entry        | Entry file used to load a remote container             |
| Share scope         | Runtime mechanism for coordinating shared dependencies |

A build can be both a host and a remote.

### **How Module Federation works**

**Runtime module loading**

**Host: Banking Shell**

Loads remote modules when required

**Payments Remote**

remoteEntry.js

**Accounts Remote**

remoteEntry.js

**Shared dependency scope**

React · React DOM · Approved shared libraries

The host loads a remote container and requests an exposed module from it. Loading is asynchronous; the remote module is then evaluated and used by the host. 

[image](https://www.google.com/s2/favicons?domain=https://webpack.js.org\&sz=32)

webpack+1

## **6. Host and Remote applications**

Let's build a simplified example with two React applications:

```text
banking-platform/
│
├── shell/
│   ├── src/
│   ├── webpack.config.js
│   └── package.json
│
└── payments/
    ├── src/
    ├── webpack.config.js
    └── package.json
```

- Shell runs on `http://localhost:3000`.
- Payments runs on `http://localhost:3002`.

The shell will load the Payments application at runtime.

### **A. Configure the Remote application**

Install Webpack 5 and the required React dependencies in the remote project. In an existing Webpack 5 React project, configure the Module Federation plugin.

`payments/webpack.config.js`

```js
const HtmlWebpackPlugin = require("html-webpack-plugin");

const { ModuleFederationPlugin } =
  require("webpack").container;

const deps = require("./package.json").dependencies;

module.exports = {
  mode: "development",

  entry: "./src/index.js",

  devServer: {
    port: 3002,
    headers: {
      "Access-Control-Allow-Origin": "*"
    }
  },

  output: {
    publicPath: "auto",
    uniqueName: "payments"
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "payments",

      filename: "remoteEntry.js",

      exposes: {
        "./PaymentsApp": "./src/PaymentsApp"
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: deps.react
        },

        "react-dom": {
          singleton: true,
          requiredVersion: deps["react-dom"]
        }
      }
    }),

    new HtmlWebpackPlugin({
      template: "./public/index.html"
    })
  ]
};
```

Important configuration:

- `name`: Unique name of the remote container.
- `filename`: Remote entry file.
- `exposes`: Modules available to other applications.
- `shared`: Dependencies coordinated between builds.
- `singleton`: Requests a single shared instance in the relevant share scope.
- `requiredVersion`: Declares the expected dependency version.
- `uniqueName`: Helps prevent runtime naming collisions.

The development CORS setting above is illustrative. In production, allow only approved origins.

### **B. Create the exposed React module**

`payments/src/PaymentsApp.jsx`

```js
import React from "react";

function PaymentsApp() {
  return (
    <div>
      <h1>Payments Module</h1>

      <p>Manage your payments here.</p>

      <button type="button">
        Make Payment
      </button>
    </div>
  );
}

export default PaymentsApp;
```

The remote exposes this component through:

```text
exposes: {
  "./PaymentsApp": "./src/PaymentsApp"
}
```

The exposed module can be imported by a host at runtime.

### **C. Configure the Host application**

`shell/webpack.config.js`

```js
const HtmlWebpackPlugin = require("html-webpack-plugin");

const { ModuleFederationPlugin } =
  require("webpack").container;

const deps = require("./package.json").dependencies;

module.exports = {
  mode: "development",

  entry: "./src/index.js",

  devServer: {
    port: 3000
  },

  output: {
    publicPath: "auto",
    uniqueName: "bankingShell"
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "bankingShell",

      remotes: {
        payments:
          "payments@http://localhost:3002/remoteEntry.js"
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: deps.react
        },

        "react-dom": {
          singleton: true,
          requiredVersion: deps["react-dom"]
        }
      }
    }),

    new HtmlWebpackPlugin({
      template: "./public/index.html"
    })
  ]
};
```

The host declares the remote:

```text
remotes: {
  payments:
    "payments@http://localhost:3002/remoteEntry.js"
}
```

The remote name must match the container's configured name.

### **D. Load the remote module inside React**

Use `React.lazy()` and `Suspense`.

`shell/src/App.jsx`

```jsx
import React, { Suspense } from "react";

const PaymentsApp = React.lazy(
  () => import("payments/PaymentsApp")
);

function App() {
  return (
    <div>
      <h1>Banking Application</h1>

      <Suspense fallback={<p>Loading payments...</p>}>
        <PaymentsApp />
      </Suspense>
    </div>
  );
}

export default App;
```

Because the remote import is asynchronous, `Suspense` provides a loading fallback while the module loads.

For TypeScript projects, declare the federated module so the host can type-check its import:

```js
declare module "payments/PaymentsApp" {
  import { ComponentType } from "react";

  const PaymentsApp: ComponentType;

  export default PaymentsApp;
}
```

### **E. Run the applications**

Start the remote and host independently:

```text
# Terminal 1: Payments
cd payments
npm run start
```

```text
# Terminal 2: Shell
cd shell
npm run start
```

When the user opens the shell, it loads the Payments remote when React renders the corresponding component.

**Important:** These snippets demonstrate the Webpack 5 Module Federation approach. They are not a complete production starter project; each application also needs compatible Webpack, Babel or TypeScript, HTML, and development-server configuration.

Official reference: [Webpack Module Federation documentation](https://webpack.js.org/concepts/module-federation/?utm_source=chatgpt.com). 

[image](https://www.google.com/s2/favicons?domain=https://webpack.js.org\&sz=32)

webpack

## **7. Module Federation with Vite**

Many React applications use Vite rather than Webpack.

Module Federation is not limited to Webpack. The current Module Federation ecosystem provides build integrations for Vite, Rspack, Webpack, and other tools. 

[image](https://www.google.com/s2/favicons?domain=https://module-federation.io\&sz=32)

Module federation+1

For Vite, one current option is:

```bash
npm install @module-federation/vite
```

Example configuration for a remote:

`module-federation.config.ts`

```js
import { createModuleFederationConfig } from "@module-federation/vite";

export default createModuleFederationConfig({
  name: "payments",

  filename: "remoteEntry.js",

  exposes: {
    "./PaymentsApp": "./src/PaymentsApp.tsx"
  },

  shared: {
    react: {
      singleton: true
    },

    "react/": {
      singleton: true
    }
  }
});
```

Register the plugin in Vite:

```js
import { defineConfig } from "vite";
import { federation } from "@module-federation/vite";

import mfConfig from "./module-federation.config";

export default defineConfig({
  plugins: [
    federation(mfConfig)
  ],

  server: {
    port: 3002
  },

  build: {
    target: "chrome89"
  }
});
```

This is an illustrative configuration; exact options and output formats should be aligned with the installed plugin version and the host's remote format.

Official documentation: [Module Federation Vite integration](https://module-federation.io/integrations/build-tool/vite?utm_source=chatgpt.com). 

[image](https://www.google.com/s2/favicons?domain=https://module-federation.io\&sz=32)

Module federation+1

## **8. Shared dependencies architecture**

One of the most important parts of Module Federation is dependency sharing.

Imagine that the host and four remotes each bundle their own React version.

This can lead to:

- Duplicate downloads.
- Increased bundle size.
- Multiple React instances.
- Hook-related errors.
- Dependency compatibility problems.

Module Federation allows applications to share dependencies through a runtime share scope.

### **Example shared configuration**

```text
shared: {
  react: {
    singleton: true,
    requiredVersion: "^19.0.0"
  },

  "react-dom": {
    singleton: true,
    requiredVersion: "^19.0.0"
  },

  "react-router-dom": {
    singleton: true,
    requiredVersion: "^7.0.0"
  }
}
```

The versions here are illustrative. All applications should agree on compatible versions and package conventions.

### **Important sharing options**

| Option            | Purpose                                                                        |
| ----------------- | ------------------------------------------------------------------------------ |
| `singleton`       | Requests one instance in the share scope                                       |
| `requiredVersion` | Specifies an acceptable version range                                          |
| `strictVersion`   | Enforces version compatibility in supported configurations                     |
| `eager`           | Makes a shared dependency available synchronously in certain loading scenarios |
| `shareScope`      | Selects the dependency sharing scope                                           |
| `import`          | Controls the local fallback module                                             |

### **Why singleton matters for React**

React relies on consistent runtime identity between React and React DOM, and components using hooks must execute against the compatible React runtime.

Sharing React as a singleton is therefore a common configuration.

However, `singleton: true` does not automatically guarantee that every version combination is safe. You still need to manage version ranges and compatibility.

### **Dependency-sharing strategy**

| Dependency                    | Typical strategy                                     |
| ----------------------------- | ---------------------------------------------------- |
| React                         | Shared singleton                                     |
| React DOM                     | Shared singleton                                     |
| React Router                  | Shared when using one router ecosystem               |
| Design system                 | Shared package or remote, depending on release needs |
| Utility libraries             | Share selectively                                    |
| Feature-specific dependencies | Keep local when appropriate                          |

Avoid sharing every dependency. Excessive sharing creates tight runtime coupling and makes upgrades harder.

The Module Federation documentation explains shared modules, version requirements, singleton behavior, and share scopes. 

[image](https://www.google.com/s2/favicons?domain=https://webpack.js.org\&sz=32)

webpack+1

## **9. Application Shell architecture**

The **Application Shell** is the main application responsible for integrating and coordinating micro frontends.

It provides the common experience around independently developed modules.

Typical responsibilities:

- Global navigation.
- Header and footer.
- Authentication integration.
- Route configuration.
- Remote module loading.
- Global error handling.
- Shared theme.
- User preferences.
- Global notifications.
- Monitoring and logging.

### **Banking application example**

**Banking Application Shell**

Logo · Navigation · User profile

Authenticated

**Accounts Remote**

Account balances and details

**Payments Remote**

Transfers and beneficiaries

**Investments Remote**

Portfolio and investments

**Insurance Remote**

Policies and claims

Shared footer and global notification region

### **Recommended separation of responsibilities**

| Application Shell                 | Remote application                  |
| --------------------------------- | ----------------------------------- |
| Global navigation                 | Feature-specific navigation         |
| Global authentication integration | Feature-specific permissions and UI |
| Top-level routes                  | Internal feature routes             |
| Theme configuration               | Theme consumption                   |
| Global error handling             | Feature error handling              |
| Remote discovery                  | Feature business logic              |
| Global monitoring                 | Feature-specific telemetry          |

The shell should not become a central place for all business logic.

Each remote should own its business domain and expose a stable integration contract.

### **Shell folder structure**

```text
shell/
│
├── src/
│   ├── app/
│   │   ├── App.jsx
│   │   ├── router.jsx
│   │   └── providers/
│   │
│   ├── layout/
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   └── MainLayout.jsx
│   │
│   ├── remotes/
│   │   ├── AccountsRemote.jsx
│   │   ├── PaymentsRemote.jsx
│   │   └── InvestmentsRemote.jsx
│   │
│   ├── services/
│   │   ├── authService.js
│   │   └── remoteRegistry.js
│   │
│   └── components/
│       ├── RemoteErrorBoundary.jsx
│       └── LoadingFallback.jsx
│
└── webpack.config.js
```

## **10. Routing architecture in Micro Frontends**

Routing is one of the most important integration decisions.

Suppose a banking application has these URLs:

```text
/dashboard
/accounts
/accounts/123
/payments
/payments/history
/investments
/insurance
```

A practical architecture is:

- The shell owns top-level route selection.
- Each remote owns the internal UI and feature behavior for its route area.
- The browser URL remains the navigation source of truth.
- The shell and remotes follow one agreed routing contract.

### **A. Shell-level routing**

For example, the shell can use React Router:

```bash
npm install react-router-dom
```

The following example uses the familiar React Router v6/v7 DOM package import convention.

```jsx
import React, { Suspense } from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

const AccountsApp = React.lazy(
  () => import("accounts/AccountsApp")
);

const PaymentsApp = React.lazy(
  () => import("payments/PaymentsApp")
);

const InvestmentsApp = React.lazy(
  () => import("investments/InvestmentsApp")
);

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Suspense fallback={<p>Loading feature...</p>}>
          <Routes>
            <Route
              path="/accounts/*"
              element={<AccountsApp />}
            />

            <Route
              path="/payments/*"
              element={<PaymentsApp />}
            />

            <Route
              path="/investments/*"
              element={<InvestmentsApp />}
            />
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
}
```

The `/*` allows the remote to handle its nested route paths.

### **B. Remote-level routing**

The Payments remote can define its own nested routes using the existing router context.

```jsx
import {
  Routes,
  Route
} from "react-router-dom";

function PaymentsApp() {
  return (
    <Routes>
      <Route
        index
        element={<PaymentsDashboard />}
      />

      <Route
        path="history"
        element={<PaymentHistory />}
      />

      <Route
        path="beneficiaries"
        element={<BeneficiaryList />}
      />
    </Routes>
  );
}

export default PaymentsApp;
```

The shell owns the main browser router. The remote should not create another `BrowserRouter` around itself in this arrangement.

### **C. Route ownership**

| Route            | Owner                     |
| ---------------- | ------------------------- |
| `/dashboard`     | Shell or dashboard remote |
| `/accounts/*`    | Accounts remote           |
| `/payments/*`    | Payments remote           |
| `/investments/*` | Investments remote        |
| `/insurance/*`   | Insurance remote          |

### **Important routing considerations**

- Agree on route ownership.
- Avoid multiple competing browser routers.
- Share compatible React Router dependencies if using a common router context.
- Support direct URL refreshes.
- Configure server-side SPA fallback correctly.
- Handle route not found states.
- Preserve query parameters and browser history.
- Define a strategy for deep links.

**Senior-level point:** A remote should not assume that it owns the entire browser environment. The shell and remotes must agree on who owns navigation, history, and route boundaries.

## **11. Independent deployment architecture**

One of the major benefits of micro frontends is independent deployment.

Imagine the Payments team needs to release a new beneficiary feature.

In a monolithic application:

```text
Payments change
      |
      v
Build entire application
      |
      v
Test entire application
      |
      v
Deploy entire application
```

In a micro frontend architecture:

```text
Payments change
      |
      v
Build Payments remote
      |
      v
Test Payments remote
      |
      v
Deploy Payments remote
```

The shell does not necessarily need to be rebuilt when a compatible remote implementation changes.

### **Example deployment architecture**

| Application | Deployment URL                         |
| ----------- | -------------------------------------- |
| Shell       | `https://bank.example.com`             |
| Accounts    | `https://cdn.example.com/accounts/`    |
| Payments    | `https://cdn.example.com/payments/`    |
| Investments | `https://cdn.example.com/investments/` |

The host can load a remote entry from the relevant deployment location.

### **Remote entry versioning**

A common deployment strategy is to avoid relying on an uncontrolled mutable remote entry.

For example:

```text
payments/
├── releases/
│   ├── 1.0.0/
│   │   └── remoteEntry.js
│   ├── 1.1.0/
│   │   └── remoteEntry.js
│   └── 1.2.0/
│       └── remoteEntry.js
```

A remote registry or deployment manifest can identify which compatible release should be loaded.

Example manifest:

```json
{
  "accounts": {
    "version": "2.1.0",
    "entry": "https://cdn.example.com/accounts/2.1.0/remoteEntry.js"
  },
  "payments": {
    "version": "1.4.0",
    "entry": "https://cdn.example.com/payments/1.4.0/remoteEntry.js"
  }
}
```

The shell can use this manifest to resolve remote locations.

### **Deployment safety**

A production deployment should include:

1. Build and test the remote.
2. Publish versioned assets.
3. Verify the remote entry and chunks are available.
4. Validate compatibility with the host.
5. Update the remote registry or manifest.
6. Monitor errors after release.
7. Roll back the manifest if necessary.

Avoid replacing assets in place while old HTML or remote entries may still reference them. Use immutable, versioned asset paths and deliberate cache policies.

### **Blue-green and canary deployment**

For a critical Payments remote:

- Deploy a new version alongside the existing version.
- Test the new version.
- Route a controlled percentage of traffic to it.
- Monitor failures and performance.
- Increase traffic if stable.
- Roll back if necessary.

Independent deployment is powerful, but it does not mean independent compatibility. The shell and remote still need a versioned integration contract.

## **12. Communication between Micro Frontends**

Micro frontends are independent modules, but sometimes they need to communicate.

Example:

1. The customer selects an account in Accounts.
2. The customer navigates to Payments.
3. The Payments module needs the selected account.

There are several communication approaches.

### **A. Custom browser events**

Custom events allow independent modules to communicate without importing each other's implementation.

**Accounts remote:**

```jsx
function AccountSelector() {
  const selectAccount = (accountId) => {
    window.dispatchEvent(
      new CustomEvent("account:selected", {
        detail: {
          accountId
        }
      })
    );
  };

  return (
    <button
      onClick={() => selectAccount("ACC-101")}
    >
      Select Account
    </button>
  );
}
```

**Payments remote:**

```jsx
import { useEffect, useState } from "react";

function PaymentsPage() {
  const [accountId, setAccountId] = useState(null);

  useEffect(() => {
    const handleAccountSelected = (event) => {
      setAccountId(event.detail.accountId);
    };

    window.addEventListener(
      "account:selected",
      handleAccountSelected
    );

    return () => {
      window.removeEventListener(
        "account:selected",
        handleAccountSelected
      );
    };
  }, []);

  return (
    <div>
      Selected Account: {accountId || "None"}
    </div>
  );
}
```

Advantages:

- Loose coupling.
- No direct dependency between remote applications.
- Simple event-based integration.

Disadvantages:

- Event contracts must be documented.
- Debugging can be difficult.
- Events are not automatically persisted.
- Multiple listeners can create unintended behavior.

### **B. Shared state through a global store**

A common state library can be shared across the host and remotes.

For example, using Redux Toolkit:

```js
const initialState = {
  selectedAccount: null
};
```

A slice can expose actions to update the selected account.

However, global state sharing increases coupling. It should be used only for genuinely cross-application state.

### **C. URL-based communication**

The URL is often the simplest way to share navigation state.

Example:

```text
/payments?accountId=ACC-101
```

Payments can read the query parameter:

```js
import { useSearchParams } from "react-router-dom";

function PaymentsPage() {
  const [searchParams] = useSearchParams();

  const accountId = searchParams.get("accountId");

  return <p>Account: {accountId}</p>;
}
```

Benefits:

- Bookmarkable.
- Shareable.
- Browser refresh friendly.
- Does not require direct state sharing.

However, do not trust query parameters for authorization. The backend must verify that the user is allowed to access the account.

### **D. Backend-based communication**

Sometimes the best communication approach is not frontend-to-frontend communication at all.

For example:

- Accounts remote updates account information through an API.
- Payments remote retrieves account information through its own API.
- Both systems use the backend as the source of truth.

This avoids unnecessary frontend coupling.

### **Communication approach comparison**

| Approach             | Best suited for                               |
| -------------------- | --------------------------------------------- |
| Custom events        | Lightweight cross-remote notifications        |
| Shared state         | Small set of genuinely global UI state        |
| URL/query parameters | Navigation and shareable state                |
| Backend APIs         | Business data and authoritative state         |
| Message channel      | More advanced isolated communication contexts |

**Important:** Never use browser events or shared frontend state as a security boundary. Payment authorization, account ownership, and transaction validation must always be enforced by backend services.

## **13. Authentication and authorization across Micro Frontends**

Authentication should generally be coordinated by the shell or a dedicated authentication layer.

Suppose the user logs into the banking portal.

The shell needs to provide a consistent authenticated experience across:

- Accounts.
- Payments.
- Investments.
- Insurance.

### **Recommended architecture**

```text
Customer
   |
   v
Application Shell
   |
   v
Authentication / BFF
   |
   v
Secure application session
   |
   ├── Accounts Remote
   ├── Payments Remote
   ├── Investments Remote
   └── Insurance Remote
```

### **Responsibilities**

**Shell:**

- Integrates with the authentication flow.
- Displays authenticated user information.
- Coordinates login and logout navigation.
- Provides an approved API access mechanism.

**Remote:**

- Displays feature-specific UI based on permissions.
- Calls authorized backend APIs.
- Handles feature-specific authorization failures.
- Does not independently invent authentication rules.

### **Example authentication context**

```jsx
import {
  createContext,
  useContext
} from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children, value }) {
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
```

A remote can consume the shared context if the host and remote share the same React context instance and compatible React runtime.

### **Security best practices**

1. Prefer a Backend-for-Frontend (BFF) or secure server-managed session for sensitive applications where appropriate.
2. Avoid putting long-lived authentication tokens in local storage.
3. Never expose OAuth client secrets in browser code.
4. Validate user permissions on the backend.
5. Verify resource ownership on every protected API operation.
6. Apply CSRF protection when using cookie-based authentication.
7. Do not allow arbitrary remote URLs to be loaded.
8. Restrict remote origins and validate deployment manifests.
9. Treat remote JavaScript as executable code with the same security privileges as the host page.

**Critical security point:** A remote application loaded through Module Federation runs in the host page's browser security context. Module Federation is not a security sandbox. A compromised remote can affect the overall application.

## **14. Error handling and remote failure recovery**

In a monolithic application, a module failure can affect the whole application.

In a micro frontend architecture, remote loading introduces additional failure scenarios:

- Remote entry unavailable.
- Network timeout.
- Remote JavaScript fails to load.
- Incompatible dependency version.
- Remote component throws during rendering.
- Remote API unavailable.
- Remote deployment publishes broken assets.

The shell should isolate failures where possible.

### **A. React Error Boundary**

```js
import React from "react";

class RemoteErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Remote failed:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          This feature is temporarily unavailable.
        </div>
      );
    }

    return this.props.children;
  }
}

export default RemoteErrorBoundary;
```

### **B. Wrap each remote independently**

```jsx
<RemoteErrorBoundary>
  <Suspense fallback={<p>Loading accounts...</p>}>
    <AccountsApp />
  </Suspense>
</RemoteErrorBoundary>

<RemoteErrorBoundary>
  <Suspense fallback={<p>Loading payments...</p>}>
    <PaymentsApp />
  </Suspense>
</RemoteErrorBoundary>
```

Now a rendering error in one remote can be isolated from sibling areas.

### **C. Handle remote loading errors**

A React Error Boundary catches rendering errors, but it does not catch errors from every asynchronous operation or event handler.

Use an error-aware lazy loader:

```js
import React from "react";

function loadPaymentsRemote() {
  return import("payments/PaymentsApp").catch((error) => {
    console.error("Unable to load Payments remote", error);

    return {
      default: function PaymentsUnavailable() {
        return (
          <div role="alert">
            Payments is temporarily unavailable.
          </div>
        );
      }
    };
  });
}

const PaymentsApp = React.lazy(loadPaymentsRemote);
```

The fallback component can be rendered if the dynamic import fails.

For production, also consider:

- Request timeout.
- Retry policy with backoff.
- Remote health checks.
- Last-known-good release.
- Deployment rollback.
- Error telemetry.
- User-friendly recovery actions.

Do not retry indefinitely. A failing remote should not block the entire shell.

## **15. CSS isolation and styling conflicts**

Multiple teams may develop remote applications independently.

This creates a risk of global CSS collisions.

For example:

```css
.button {
  background: red;
}
```

If two remotes define `.button`, one can unintentionally affect the other.

### **Recommended CSS isolation strategies**

**A. CSS Modules**

```css
/* Button.module.css */

.button {
  padding: 10px;
}
```

```jsx
import styles from "./Button.module.css";

function Button() {
  return (
    <button className={styles.button}>
      Submit
    </button>
  );
}
```

CSS Modules generate locally scoped class names.

**B. CSS naming conventions**

Use feature-specific prefixes:

```css
.payments-button {
  background: blue;
}

.accounts-button {
  background: green;
}
```

This is simpler but relies on naming discipline.

**C. Design tokens**

Share a common token package:

```text
:root {
  --brand-primary: #155eef;
  --surface-primary: #ffffff;
  --text-primary: #101828;
}
```

Every remote consumes the same design values.

**D. Shadow DOM or Web Components**

Shadow DOM can provide stronger style encapsulation, but introduces additional integration considerations for events, theming, accessibility, and React context.

### **Recommendation**

For most React micro frontend applications:

- Use CSS Modules or scoped styling.
- Establish a shared design system.
- Avoid broad global selectors.
- Define clear ownership of global CSS.
- Keep the shell responsible for global typography and page-level styling.

## **16. Performance optimization in Micro Frontends**

Micro frontends can increase performance costs if poorly designed.

Potential issues:

- Multiple JavaScript bundles.
- Duplicate dependencies.
- Too many remote entry requests.
- Large shared libraries.
- Excessive runtime loading.
- Repeated rendering.
- Slow remote APIs.
- Too many independent monitoring or analytics scripts.

### **Optimization strategies**

| Strategy                       | Benefit                         |
| ------------------------------ | ------------------------------- |
| Lazy-load remotes              | Load features when needed       |
| Share compatible dependencies  | Reduce duplication              |
| Use CDN delivery               | Improve asset delivery          |
| Cache versioned assets         | Reduce repeated downloads       |
| Preload critical remotes       | Reduce navigation delay         |
| Keep remote bundles small      | Faster loading                  |
| Use route-level code splitting | Load only required feature code |
| Monitor Core Web Vitals        | Measure actual user experience  |
| Avoid excessive global state   | Reduce cross-feature updates    |

### **Lazy-load remote applications**

```js
const PaymentsApp = React.lazy(
  () => import("payments/PaymentsApp")
);
```

The Payments code is loaded when the component is rendered.

### **Preload a critical remote**

For example, if the Accounts page is the first page after login, the shell can preload its assets after the shell has loaded.

However, preload only likely-to-be-used remotes. Preloading every remote can increase startup cost.

### **Measure performance**

Monitor:

- LCP (Largest Contentful Paint).
- INP (Interaction to Next Paint).
- CLS (Cumulative Layout Shift).
- Remote loading time.
- Remote failure rate.
- JavaScript bundle size.
- API response time.

A useful production metric is:

```text
Remote loading success rate =
Successful remote loads / Total remote load attempts
```

Measure this per remote, release version, and user environment.

## **17. Testing Micro Frontend applications**

Testing must cover both individual remotes and the integrated application.

### **Testing layers**

| Test type         | Responsibility                           |
| ----------------- | ---------------------------------------- |
| Unit tests        | Remote component behavior                |
| Integration tests | Remote functionality                     |
| Contract tests    | Shell and remote interface compatibility |
| E2E tests         | Full user journey                        |
| Visual tests      | Integrated appearance                    |
| Performance tests | Remote loading performance               |
| Failure tests     | Network and remote outages               |

### **A. Test each remote independently**

The Payments team should test its application without requiring the complete banking shell.

```text
Payments remote tests
├── Payment form
├── Beneficiary selection
├── Payment validation
├── API integration
└── Error handling
```

### **B. Test the shell and remote integration**

Example user journey:

```text
Login
  |
  v
Open Dashboard
  |
  v
Navigate to Accounts
  |
  v
Select Account
  |
  v
Open Payments
  |
  v
Submit Payment
  |
  v
Verify Confirmation
```

### **C. Contract testing**

A remote should provide a documented integration contract.

For example:

```ts
export interface PaymentsRemoteProps {
  customerId: string;

  onPaymentCompleted?: (
    paymentId: string
  ) => void;
}
```

The shell and remote should agree on:

- Exposed module name.
- Component props.
- Event names.
- Shared dependency requirements.
- Route ownership.
- Error behavior.
- Version compatibility.

Contract tests verify that changes do not unexpectedly break the consuming application.

## **18. Remote discovery and runtime configuration**

A production application should avoid hardcoding every remote URL directly into its source code.

Instead, use a remote registry or deployment manifest.

Example:

```json
{
  "remotes": {
    "accounts": {
      "url": "https://cdn.example.com/accounts/remoteEntry.js",
      "enabled": true
    },
    "payments": {
      "url": "https://cdn.example.com/payments/remoteEntry.js",
      "enabled": true
    },
    "investments": {
      "url": "https://cdn.example.com/investments/remoteEntry.js",
      "enabled": false
    }
  }
}
```

The shell can retrieve this configuration during startup.

### **Benefits**

- Change remote URLs without rebuilding the shell.
- Enable or disable a feature.
- Support controlled rollout.
- Roll back a broken remote.
- Maintain environment-specific configuration.

### **Security considerations**

Remote configuration is security-sensitive.

- Only load remotes from approved origins.
- Protect the registry from unauthorized changes.
- Use HTTPS.
- Apply suitable Content Security Policy restrictions.
- Validate the remote's compatibility.
- Avoid allowing arbitrary user-provided URLs.
- Consider signed manifests and integrity controls as part of the deployment security model.

A remote URL is not just a configuration value: it determines which JavaScript executes inside the application.

## **19. Micro Frontend architecture patterns**

There are several architectural patterns for composing micro frontends.

### **A. Route-based composition**

Each remote owns a complete route area.

```text
/dashboard       → Shell
/accounts/*      → Accounts remote
/payments/*      → Payments remote
/investments/*   → Investments remote
```

Good enterprise starting point

Advantages:

- Clear ownership.
- Independent routing.
- Easier deployment boundaries.
- Less runtime coordination.

### **B. Component-based composition**

A remote exposes a smaller component rather than a complete page.

Example:

```jsx
function Dashboard() {
  return (
    <>
      <AccountsSummary />
      <PaymentsWidget />
      <InvestmentSummary />
    </>
  );
}
```

Advantages:

- Flexible dashboard composition.
- Reusable business widgets.

Disadvantages:

- More integration between teams.
- Increased dependency on remote availability.
- More complicated page-level loading and error handling.

### **C. Application-level composition**

Each remote owns a complete application section and its internal navigation.

Example:

```text
Shell
  |
  ├── Accounts Application
  │      ├── Account List
  │      └── Account Details
  │
  └── Payments Application
         ├── Payment Form
         └── Payment History
```

This is useful when teams have clear domain ownership.

### **Which pattern should be selected?**

For many enterprise banking applications, route-based composition is a good starting point. Component-level composition can be introduced when there is a genuine need for cross-domain widgets.

## **20. Micro Frontends vs Microservices vs Monorepos**

These concepts are related but solve different problems.

| Concept           | Main purpose                                            |
| ----------------- | ------------------------------------------------------- |
| Microservices     | Independently deployable backend services               |
| Micro Frontends   | Independently developed and integrated frontend modules |
| Monorepo          | Repository organization strategy                        |
| Module Federation | Runtime sharing and loading of modules                  |
| Design System     | Consistent UI and reusable design standards             |

### **Example architecture**

```text
Enterprise Banking Platform
│
├── Frontend
│   ├── Application Shell
│   ├── Accounts MFE
│   ├── Payments MFE
│   └── Investments MFE
│
├── Backend
│   ├── Account Service
│   ├── Payment Service
│   └── Investment Service
│
└── Shared Infrastructure
    ├── Authentication
    ├── API Gateway
    ├── Design System
    └── Monitoring
```

A Payments frontend remote does not need to map one-to-one to a Payments backend microservice.

Frontend boundaries should be based on user experience and team ownership, while backend boundaries should be based on domain and service responsibilities.

## **21. Enterprise challenges and solutions**

| Challenge                       | Solution                                     |
| ------------------------------- | -------------------------------------------- |
| Multiple React versions         | Dependency compatibility policy              |
| Remote unavailable              | Error boundary and fallback UI               |
| CSS conflicts                   | CSS Modules and design tokens                |
| Routing conflicts               | Shell-owned top-level routes                 |
| Cross-remote communication      | Stable events and contracts                  |
| Shared state complexity         | Minimize global state                        |
| Independent deployment failures | Versioned assets and rollback                |
| Duplicate dependencies          | Selective dependency sharing                 |
| Inconsistent UI                 | Centralized design system                    |
| Security risks                  | Trusted remotes and backend authorization    |
| Performance overhead            | Lazy loading and monitoring                  |
| Difficult debugging             | Centralized logging and distributed tracing  |
| Incompatible remote changes     | Contract testing and release governance      |
| Too many teams modifying shell  | Clear shell ownership and contribution rules |

### **Important concept: Independent deployment does not mean zero coordination**

Even when teams deploy independently, they must agree on:

- Shared dependency versions.
- Public module interfaces.
- Route contracts.
- Authentication contracts.
- Design system versions.
- Browser support.
- Monitoring standards.

Without these agreements, micro frontend architecture can become difficult to operate.

## **22. Production observability and monitoring**

A large micro frontend application needs centralized observability.

Imagine a customer reports that the Payments page is blank.

The engineering team should be able to identify:

- Which remote failed?
- Which version was loaded?
- Did the remote entry load?
- Did a JavaScript exception occur?
- Did an API request fail?
- Which browser and application environment were involved?

### **Recommended monitoring architecture**

```text
Application Shell
       |
       ├── Accounts telemetry
       |
       ├── Payments telemetry
       |
       └── Investments telemetry
               |
               v
       Central Monitoring
               |
       ├── Error tracking
       ├── Performance monitoring
       ├── Application logs
       └── Distributed tracing
```

### **Useful metrics**

| Metric               | Purpose                    |
| -------------------- | -------------------------- |
| Remote load success  | Remote reliability         |
| Remote load duration | Loading performance        |
| JavaScript errors    | Runtime stability          |
| API error rate       | Backend integration health |
| LCP / INP / CLS      | User experience            |
| Deployment version   | Release troubleshooting    |
| Route failure rate   | Navigation reliability     |

Use correlation IDs and trace context to connect frontend activity with backend requests.

Avoid sending passwords, access tokens, account secrets, or sensitive personal data to logs.

## **23. Recommended enterprise folder architecture**

A practical organization could look like this:

```text
banking-platform/
│
├── apps/
│   │
│   ├── shell/
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── layout/
│   │   │   ├── router/
│   │   │   ├── remotes/
│   │   │   ├── providers/
│   │   │   └── monitoring/
│   │   └── webpack.config.js
│   │
│   ├── accounts/
│   │   ├── src/
│   │   │   ├── pages/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   ├── hooks/
│   │   │   └── PaymentsApp.tsx
│   │   └── webpack.config.js
│   │
│   ├── payments/
│   │   ├── src/
│   │   │   ├── pages/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   ├── hooks/
│   │   │   └── PaymentsApp.tsx
│   │   └── webpack.config.js
│   │
│   └── investments/
│       ├── src/
│       └── webpack.config.js
│
├── packages/
│   ├── ui/
│   ├── design-tokens/
│   ├── shared-types/
│   ├── auth-contract/
│   └── monitoring/
│
└── infrastructure/
    ├── deployment/
    ├── remote-registry/
    └── ci-cd/
```

The folder structure can be managed through a monorepo such as Nx or Turborepo, or across independent repositories.

The important thing is to maintain clear ownership and package boundaries.

## **24. Senior React developer interview questions**

| Question                                | Expected answer                                                             |
| --------------------------------------- | --------------------------------------------------------------------------- |
| What is Micro Frontend Architecture?    | Splitting a frontend into independently owned and integrated applications.  |
| Why use micro frontends?                | Independent team ownership, development and deployment.                     |
| What is Module Federation?              | Runtime sharing and consumption of modules between independent builds.      |
| What is a host?                         | The application that consumes remote modules.                               |
| What is a remote?                       | The application that exposes modules.                                       |
| What is `remoteEntry.js`?               | The remote container entry used to access exposed modules.                  |
| What is `exposes`?                      | Configuration specifying modules made available to other builds.            |
| What is `remotes`?                      | Configuration specifying remote containers consumed by a build.             |
| What is `shared`?                       | Configuration for sharing dependencies across builds.                       |
| Why use singleton for React?            | To coordinate a single React runtime instance in the relevant share scope.  |
| What is an application shell?           | The host responsible for global application integration.                    |
| How do you handle routing?              | Shell owns top-level routes; remotes own agreed feature routes.             |
| How do you communicate between remotes? | Custom events, shared state, URL contracts or backend APIs.                 |
| How do you handle remote failures?      | Suspense, error boundaries, loading fallbacks and recovery strategies.      |
| How do you deploy independently?        | Build, publish and release each remote separately using versioned assets.   |
| What is dependency version mismatch?    | Different builds require incompatible versions of a shared package.         |
| How do you prevent CSS conflicts?       | CSS Modules, scoped styling, naming conventions and design tokens.          |
| How do you handle authentication?       | Central authentication integration with backend-enforced authorization.     |
| How do you test micro frontends?        | Unit, integration, contract, visual and E2E tests.                          |
| What are the performance concerns?      | Duplicate dependencies, extra bundles, remote loading and runtime overhead. |
| How do you handle remote discovery?     | A trusted remote registry or deployment manifest.                           |
| Micro frontend vs microservices?        | Frontend decomposition vs backend service decomposition.                    |
| Micro frontend vs monorepo?             | Architectural composition vs repository organization.                       |
| Is Module Federation mandatory?         | No; other composition techniques can be used.                               |
| What is the biggest disadvantage?       | Operational and integration complexity.                                     |

## **25. Real-world senior interview scenarios**

### **Scenario 1: Payments remote is unavailable**

**Question:** The Payments application is deployed independently, but its remote entry is unavailable. The entire banking portal should not crash. How would you handle it?

Expected answer:

1. Detect remote loading failure.
2. Show a feature-specific fallback.
3. Keep the shell and other remotes available.
4. Report the error to monitoring.
5. Retry with a bounded policy if appropriate.
6. Roll back the remote deployment if necessary.

### **Scenario 2: React hooks error after integration**

**Question:** The remote application works independently, but after integration it throws an invalid hook call error. What would you investigate?

Expected answer:

- Check for multiple React instances.
- Review Module Federation `shared` configuration.
- Check `react` and `react-dom` compatibility.
- Verify singleton configuration.
- Check package versions and dependency resolution.
- Verify that components use the same compatible React runtime.

### **Scenario 3: Two remotes need to share selected account information**

**Question:** The Accounts module selects an account, and the Payments module needs that account. How would you communicate?

Expected answer:

- If the state is navigation-related, use URL parameters.
- If it is a lightweight event, use a documented custom event.
- If multiple modules genuinely need shared UI state, use a controlled shared store.
- Retrieve authoritative account data from the backend.
- Never trust the selected account ID as proof of authorization.

### **Scenario 4: A remote deployment breaks the shell**

**Question:** Payments team deploys a new remote version, and the shell starts failing. What would you do?

Expected answer:

- Roll back the remote registry to the last known good release.
- Inspect remote version and shared dependency compatibility.
- Validate the exposed module contract.
- Add contract and integration tests.
- Introduce staged releases.
- Improve backward compatibility.

### **Scenario 5: Five teams are developing five remotes**

**Question:** How would you maintain consistent UI and development standards?

Expected answer:

- Create a shared design system.
- Standardize TypeScript and linting.
- Define common API and routing contracts.
- Maintain shared authentication conventions.
- Provide Storybook documentation.
- Establish versioning and release policies.
- Set up central monitoring and governance.

### **Scenario 6: Should we share Redux globally?**

**Question:** Every remote wants access to the same Redux store. Is this a good approach?

Expected answer:

Not necessarily. A global store can tightly couple otherwise independent modules.

Share only the state that genuinely belongs to the overall application, such as a small set of user-interface preferences. Keep domain-specific state local to each remote and retrieve business data through APIs.

## **26. Recommended enterprise technology stack**

| Requirement                | Technology                                |
| -------------------------- | ----------------------------------------- |
| Frontend                   | React + TypeScript                        |
| Runtime module integration | Webpack Module Federation                 |
| Modern Vite integration    | `@module-federation/vite`                 |
| Alternative bundler        | Rspack                                    |
| Routing                    | React Router                              |
| Shared UI                  | Internal React design system              |
| Global UI state            | Context / Redux Toolkit where justified   |
| Server state               | TanStack Query                            |
| Authentication             | OIDC / BFF architecture                   |
| Testing                    | Vitest / Jest / React Testing Library     |
| E2E                        | Playwright / Cypress                      |
| Monorepo                   | Nx / Turborepo                            |
| Package manager            | pnpm                                      |
| CI/CD                      | GitHub Actions / Azure DevOps             |
| CDN                        | CloudFront / Azure CDN                    |
| Monitoring                 | Sentry / OpenTelemetry-compatible tooling |
| Versioning                 | Semantic Versioning / Changesets          |

For current Module Federation integrations, consult the official [integration guide](https://module-federation.io/integrations/index.html?utm_source=chatgpt.com). It lists supported build-tool integrations and distinguishes build plugins from runtime-only integration. 

[image](https://www.google.com/s2/favicons?domain=https://module-federation.io\&sz=32)

Module federation

## **27. Final revision checklist**

**Micro Frontend interview preparation**

0/27

Micro Frontend fundamentals

Monolithic vs micro frontend architecture

When to use and avoid micro frontends

Build-time vs runtime composition

Module Federation concepts

Host and remote configuration

Exposes and remotes

React.lazy and Suspense integration

Vite Module Federation

Shared dependencies and singleton

Dependency version compatibility

Application Shell architecture

Shell and remote responsibilities

Top-level and nested routing

Independent deployments

Remote manifests and versioning

Custom event communication

Shared state and URL communication

Authentication and authorization

Remote error handling and fallback UI

CSS isolation and design systems

Performance optimization

Unit, contract and E2E testing

CI/CD and rollback strategies

Security and remote trust

Observability and monitoring

Enterprise governance and team ownership

Reset checklist

## **28. Final senior-level takeaway**

A successful Micro Frontend architecture is not simply multiple React applications running on one page.

It requires clear boundaries and contracts for:

1. **Ownership:** Which team owns each business domain?
2. **Composition:** How are independent applications integrated?
3. **Dependencies:** Which libraries are shared and which remain local?
4. **Routing:** Who controls navigation and browser history?
5. **Communication:** How do modules exchange information?
6. **Security:** How are remote code and business operations protected?
7. **Deployment:** How can teams release and roll back independently?
8. **Observability:** How are failures diagnosed across applications?

For a senior React developer, the most important architectural judgment is knowing when a modular monolith is sufficient and when organizational scale genuinely justifies micro frontends.

**Next recommended topic:** React Enterprise State Management Architecture — Redux Toolkit, Context API, Zustand, TanStack Query, server state vs client state, caching, normalization, and cross-feature state management.

