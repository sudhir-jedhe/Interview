# **Solution: Scalable Microfrontend Architecture for a Banking Application**

I would design the banking application using **Webpack Module Federation**, with a centralized application shell and independently deployable React microfrontends.

The main objective is to achieve:

1. Independent development and deployment.
2. Consistent authentication across applications.
3. Shared API communication and caching.
4. Compatible React dependencies.
5. CSS isolation.
6. Reliable communication between microfrontends.
7. Fault isolation so one application failure does not crash the entire banking portal.

## **1. Design the overall architecture**

I would divide the application into four independently developed microfrontends.

**Banking application shell**

Routing · Authentication · Navigation · Layout · Error boundaries

**Customer Profile**

Team A

**Account Dashboard**

Team B

**Payments**

Team C

**Investments**

Team D

**Shared platform capabilities**

Authentication · API client · Design system · Shared dependencies · Monitoring

**Backend services**

Customer · Accounts · Payments · Investments

The application shell owns the global layout and loads the required microfrontends dynamically.

Each team owns its business logic, UI components, tests and deployment pipeline.

## **2. Solve different React versions using Module Federation**

The problem is that different teams may use different React versions.

For example:

* Customer Profile uses React 18.
* Account Dashboard uses React 18.
* Payments uses React 19.
* Investments uses React 18.

If multiple React instances are loaded into the same application, problems can occur, especially when components and hooks cross React instance boundaries.

### **My approach**

I would establish a platform compatibility policy.

For microfrontends that render React components directly into the same React application tree, I would enforce compatible React and React DOM versions and share them as singletons.

Example: Payments `webpack.config.js`.

```javascript

const ModuleFederationPlugin =
  require("webpack/lib/container/ModuleFederationPlugin");

module.exports = {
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
          requiredVersion: "^18.2.0"
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "^18.2.0"
        }
      }
    })
  ]
};

```

Host configuration:

```javascript
new ModuleFederationPlugin({
  name: "bankingShell",

  remotes: {
    customer:
      "customer@https://cdn.bank.com/customer/remoteEntry.js",

    dashboard:
      "dashboard@https://cdn.bank.com/dashboard/remoteEntry.js",

    payments:
      "payments@https://cdn.bank.com/payments/remoteEntry.js",

    investments:
      "investments@https://cdn.bank.com/investments/remoteEntry.js"
  },

  shared: {
    react: {
      singleton: true,
      requiredVersion: "^18.2.0"
    },

    "react-dom": {
      singleton: true,
      requiredVersion: "^18.2.0"
    }
  }
});
```

**Important senior-level point:**

`singleton: true` does not automatically make incompatible React versions safe.

I would define an approved React version range and validate compatibility during CI/CD. An incompatible remote should fail deployment validation rather than unexpectedly breaking production.

If a microfrontend needs a different React major version, I would consider isolating it behind a custom element or iframe rather than sharing React internals across incompatible runtimes.

## **3. Centralize authentication**

Suppose the customer logs in through the Banking Shell.

The customer navigates between:

* Customer Profile.
* Account Dashboard.
* Payments.
* Investments.

I would avoid implementing separate login and token-refresh logic inside every microfrontend.

Instead, authentication belongs to the application shell or a shared authentication platform.

Responsibilities:

* Login and logout.
* Session validation.
* Token refresh.
* Authorization.
* Session expiry.
* Cross-tab session synchronization.

### **Example authentication context**

```javascript
import {
  createContext,
  useContext
} from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children, auth }) {
  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
```

The shell wraps the application:

```javascript
<AuthProvider auth={authService}>
  <BankingRouter />
</AuthProvider>
```

A microfrontend can consume the shared authentication service:

```javascript
function PaymentsApp() {
  const { user, hasPermission } = useAuth();

  if (!hasPermission("MAKE_PAYMENT")) {
    return <div>Access denied</div>;
  }

  return <PaymentDashboard user={user} />;
}
```

### **Security consideration**

For banking applications:

* Prefer Secure, HttpOnly, SameSite cookies for session/refresh credentials where appropriate.
* Do not expose refresh tokens to microfrontends.
* Never trust frontend permission checks as the security boundary.
* Every backend API must independently validate authentication and authorization.
* Avoid storing sensitive credentials in localStorage.

The shell can expose a limited authentication interface, rather than exposing raw tokens.

## **4. Prevent duplicate API calls**

Suppose Customer Profile and Account Dashboard both need customer details.

Without shared caching:

```plaintext
Customer Profile  → GET /api/customer/101
Account Dashboard → GET /api/customer/101
Payments          → GET /api/customer/101
```

Three microfrontends make three requests.

I would introduce a shared API client and shared server-state cache.

A practical solution is to share a compatible React Query client instance through the application shell.

### **Shell configuration**

```javascript
import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";

const queryClient = new QueryClient();

function BankingApp() {
  return (
    <QueryClientProvider client={queryClient}>
      <BankingRouter />
    </QueryClientProvider>
  );
}
```

### **Shared customer hook**

```javascript
import { useQuery } from "@tanstack/react-query";

export function useCustomer(customerId) {
  return useQuery({
    queryKey: ["customer", customerId],

    queryFn: () =>
      apiClient.get(`/customers/${customerId}`),

    staleTime: 60_000
  });
}
```

Both Customer Profile and Account Dashboard use the same hook and query key.

```javascript
function CustomerProfile() {
  const { data } = useCustomer("101");

  return <div>{data?.name}</div>;
}

function AccountDashboard() {
  const { data } = useCustomer("101");

  return <div>Welcome {data?.name}</div>;
}
```

React Query can reuse the same cached data and deduplicate simultaneous in-flight requests when both components use the same query client and query key.

**Important:** Sharing the query client alone is not sufficient. The React Query version, query-key conventions and API response contract must also be compatible.

For independent applications that cannot share a runtime cache, I would use a backend-for-frontend (BFF), or another suitable shared data service, rather than relying on separate caches magically synchronizing.

## **5. Prevent one microfrontend from breaking another**

One team deploys a new Payments version, but it introduces a breaking change.

I would use independent deployment with contract validation.

For example:

```plaintext
Payments v1
  └── PaymentApp exports

Payments v2
  └── PaymentApp exports

Banking Shell
  └── Loads a compatible Payments version
```

My deployment strategy:

1. Build and test each microfrontend independently.
2. Validate its exposed module contract.
3. Run integration tests against the shell.
4. Deploy to a versioned CDN path.
5. Update the shell's remote manifest to point to the approved version.
6. Monitor errors and performance.
7. Roll back the manifest if a deployment fails.

I would avoid deploying directly to a mutable production `remoteEntry.js` without a controlled release process.

### **Error isolation**

The shell should use React Error Boundaries around each microfrontend.

```javascript
class MicrofrontendErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Microfrontend failed:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return <div>Unable to load this section.</div>;
    }

    return this.props.children;
  }
}
```

Usage:

```javascript
<MicrofrontendErrorBoundary>
  <PaymentsApp />
</MicrofrontendErrorBoundary>
```

If Payments fails, Customer Profile and Account Dashboard should remain functional.

For a dynamically loaded remote, I would also handle network failures, loading timeouts and retry policies.

## **6. Prevent CSS conflicts**

Suppose Payments defines:

```css
button {
  background: red;
}

.container {
  padding: 20px;
}
```

These global styles can affect Investments.

I would apply CSS isolation.

Possible strategies:

| Strategy               | Use case                                 |
| ---------------------- | ---------------------------------------- |
| CSS Modules            | Component-level scoped styles            |
| CSS naming conventions | Namespaced styles                        |
| Shadow DOM             | Strong style encapsulation               |
| Design system          | Consistent shared components             |
| CSS-in-JS              | Scoped styling with controlled injection |

### **Example using CSS Modules**

Payments:

```javascript
import styles from "./Payments.module.css";

function PaymentsApp() {
  return (
    <div className={styles.container}>
      <button className={styles.payButton}>
        Make Payment
      </button>
    </div>
  );
}
```

`Payments.module.css`:

```css
.container {
  padding: 20px;
}

.payButton {
  background: blue;
  color: white;
}
```

The generated CSS class names are scoped, reducing conflicts with Investments.

I would also avoid global selectors such as `button`, `div`, and `*` in microfrontend stylesheets.

## **7. Communication between microfrontends**

Suppose a customer updates their profile name.

The Customer Profile microfrontend updates successfully, and the Account Dashboard must reflect the new name.

I would avoid tightly coupling microfrontends by importing each other's internal components or state.

Instead, I would use a small, versioned event contract.

Example:

```javascript
// Shared event contract
const CUSTOMER_UPDATED = "customer:updated";

// Customer Profile
function publishCustomerUpdate(customer) {
  window.dispatchEvent(
    new CustomEvent(CUSTOMER_UPDATED, {
      detail: {
        customerId: customer.id,
        version: customer.version
      }
    })
  );
}
```

Account Dashboard:

```javascript
useEffect(() => {
  const handleCustomerUpdate = (event) => {
    const { customerId } = event.detail;

    queryClient.invalidateQueries({
      queryKey: ["customer", customerId]
    });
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
}, [queryClient]);
```

I would publish an event after the backend confirms the update, not merely after an optimistic UI change.

For applications that run in separate browser contexts, I would consider `BroadcastChannel` or a backend event service.

For this architecture, I would keep the event contracts small and documented.

## **8. Routing strategy**

The application shell should own top-level navigation.

Example:

| Route          | Microfrontend     |
| -------------- | ----------------- |
| `/profile`     | Customer Profile  |
| `/accounts`    | Account Dashboard |
| `/payments`    | Payments          |
| `/investments` | Investments       |

The shell can use React Router to select the relevant remote application.

```javascript
<Routes>
  <Route
    path="/profile/*"
    element={<CustomerRemote />}
  />

  <Route
    path="/accounts/*"
    element={<DashboardRemote />}
  />

  <Route
    path="/payments/*"
    element={<PaymentsRemote />}
  />

  <Route
    path="/investments/*"
    element={<InvestmentsRemote />}
  />
</Routes>
```

Each microfrontend can own its internal routes beneath its assigned route prefix.

## **9. Independent CI/CD architecture**

Each team should own its deployment pipeline.

**Independent team pipelines**

**Customer Profile**

Build → Test → Contract check → Deploy

**Account Dashboard**

Build → Test → Contract check → Deploy

**Payments**

Build → Test → Contract check → Deploy

**Investments**

Build → Test → Contract check → Deploy

**Remote manifest / Release management**

Select compatible remote versions and support rollback

**Banking Shell**

Loads approved microfrontend versions

This allows Payments to deploy without requiring Investments to deploy at the same time.

## **10. Final architecture decisions**

| Challenge                | Recommended solution                                                         |
| ------------------------ | ---------------------------------------------------------------------------- |
| Different React versions | Shared singleton React for compatible remotes; isolate incompatible runtimes |
| Shared authentication    | Central authentication service owned by shell/platform                       |
| Duplicate customer APIs  | Shared API client and React Query cache                                      |
| Breaking deployments     | Versioned remotes, contract tests and rollback                               |
| CSS conflicts            | CSS Modules and design system                                                |
| Cross-app communication  | Versioned custom events                                                      |
| Remote failure           | Per-microfrontend Error Boundaries                                           |
| Navigation               | Shell-owned routing                                                          |
| Independent development  | Separate repositories and CI/CD pipelines                                    |

## **11. Interview-ready conclusion**

> I would implement a shell-based microfrontend architecture using Webpack Module Federation.
>
> The application shell would own authentication, routing, navigation and shared platform capabilities, while individual teams would independently develop and deploy Customer Profile, Account Dashboard, Payments and Investments.
>
> I would share compatible React and React DOM dependencies as singletons, use a shared React Query client to avoid duplicate API requests, and centralize API communication through a common API client.
>
> For deployment reliability, I would use versioned remote entries, contract testing, integration testing and rollback mechanisms.
>
> I would isolate CSS using CSS Modules and establish a shared design system. For communication, I would use versioned custom events instead of tightly coupling microfrontends.
>
> Finally, I would implement Error Boundaries so that a failure in one microfrontend does not bring down the entire banking application.
>
> This provides independent deployment, team autonomy, maintainability and controlled integration.

## **Important follow-up questions for a senior interview**

These are the deeper questions an interviewer may ask after your main answer:

1. What happens if two microfrontends require incompatible React versions?
2. How would you share authentication without exposing access or refresh tokens?
3. What happens if the remote entry file is unavailable during production?
4. How would you share a React Query cache between independently deployed applications?
5. How would you prevent a memory leak when microfrontends register global event listeners?
6. Would you choose Module Federation or iframe-based microfrontends for a highly sensitive banking application?
7. How would you implement a canary deployment and rollback for a remote application?

**My recommendation for interview preparation:** Pay particular attention to questions 1, 3 and 4. They test whether you understand the operational limitations of Module Federation, not just its configuration.

