# **React Routing Architecture**

**Topics:** React Router, Nested Routes, Dynamic Routes, Lazy Loading, Route Guards, Layouts, Data Loaders, Navigation, Error Boundaries, and Scalable Routing in Enterprise Applications.

Routing is a fundamental part of enterprise React architecture. It determines how users navigate between pages, how application layouts are shared, how route parameters are handled, and how access to pages is controlled.

Consider a banking application with different modules:

- Dashboard
- Customer accounts
- Transactions
- Payments
- Investments
- Insurance
- Reports
- User management
- Administration

A scalable routing architecture should support nested layouts, authentication, permissions, lazy loading, API integration, route-level error handling, and deep linking.

## **1. What is routing in React?**

Routing determines which React component should render based on the current URL.

For example:

| URL              | Component          |
| ---------------- | ------------------ |
| `/login`         | LoginPage          |
| `/dashboard`     | DashboardPage      |
| `/accounts`      | AccountsPage       |
| `/accounts/101`  | AccountDetailsPage |
| `/payments`      | PaymentsPage       |
| `/payments/5001` | PaymentDetailsPage |
| `/admin/users`   | UserManagementPage |

React itself does not provide a complete routing solution. A routing library such as React Router manages URL matching, navigation, nested routes, route parameters, and related functionality.

The current React Router documentation supports multiple approaches, including Declarative, Data, and Framework modes. The examples below primarily use the Data Router approach with `createBrowserRouter`, which is useful for enterprise applications. 

[image](https://www.google.com/s2/favicons?domain=https://www.rfc-editor.org\&sz=32)

rfc-editor.org+1

Install:

```bash
npm install react-router
```

For applications following the React Router v6 package convention, you may also encounter:

```bash
npm install react-router-dom
```

Follow the package and import conventions for the React Router version already used by your application.

## **2. Basic React Router setup**

The simplest routing configuration uses `BrowserRouter`, `Routes`, and `Route`.

```jsx
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import AccountsPage from "./pages/AccountsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/dashboard"
          element={<DashboardPage />}
        />

        <Route
          path="/accounts"
          element={<AccountsPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

### **Important routing components**

| Component        | Purpose                                   |
| ---------------- | ----------------------------------------- |
| `BrowserRouter`  | Enables browser-history-based routing     |
| `Routes`         | Contains route definitions                |
| `Route`          | Defines a URL pattern and its UI          |
| `Link`           | Navigates without a full page reload      |
| `NavLink`        | Navigation link with active-state support |
| `Navigate`       | Declarative navigation or redirect        |
| `Outlet`         | Renders matched child routes              |
| `RouterProvider` | Provides a configured data router         |

## **3. Nested routes**

Nested routing allows one route to contain multiple child routes.

This is especially useful when multiple pages share the same layout.

### **Real-world banking example**

Suppose the banking application has:

```text
/dashboard
/accounts
/accounts/101
/accounts/102
/transactions
/transactions/5001
/payments
```

All these pages share:

- Header
- Sidebar
- Navigation menu
- Footer
- User profile

Instead of repeating the layout in every page, create a parent route.

### **Parent layout component**

```jsx
import { Outlet } from "react-router";

function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <header>
        Banking Application
      </header>

      <aside>
        Sidebar Navigation
      </aside>

      <main>
        <Outlet />
      </main>

      <footer>
        Copyright 2026
      </footer>
    </div>
  );
}
```

### **Nested route configuration**

```jsx
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<DashboardLayout />}>
          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

          <Route
            path="/accounts"
            element={<AccountsPage />}
          />

          <Route
            path="/accounts/:accountId"
            element={<AccountDetailsPage />}
          />

          <Route
            path="/transactions"
            element={<TransactionsPage />}
          />

          <Route
            path="/payments"
            element={<PaymentsPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

### **How Outlet works**

`Outlet` renders the matched child route.

For example:

```text
/dashboard
     |
     v
DashboardLayout
     |
     v
Outlet
     |
     v
DashboardPage
```

For `/accounts/101`:

```text
/accounts/101
       |
       v
DashboardLayout
       |
       v
Outlet
       |
       v
AccountDetailsPage
```

The parent layout stays in place while the child page changes.

[Programming Blog & Tutorials - Unwired Learning](https://images.openai.com/static-rsc-4/kkpQGY9dpXpzuwZYUYVjJnHlXXXMiMye7AMXsEPwEy2J3CmhAUEZlqPYzJGgpdUgl8StQ-k0FRPskP9GRkKVwaBlP2crgVLYZo3QiT_DtXUzlpccrTzPtr2NkVh0qzQlXWV8XKl8zBxUeKiUYNfzteVyFyeR_H3VPgU1oZ94Qis?purpose=inline)

[unwiredlearning.com](https://unwiredlearning.com/blog/react-router-layouts?utm_source=chatgpt.com)

**Interview point:** Nested routes are useful for shared layouts, shared navigation, and hierarchical page structures.

## **4. Dynamic routes and URL parameters**

Dynamic routes allow route paths to accept variable values.

Example:

```text
/accounts/101
/accounts/102
/accounts/103
```

Instead of defining separate routes, define:

```jsx
<Route
  path="/accounts/:accountId"
  element={<AccountDetailsPage />}
/>
```

### **Accessing route parameters**

Use `useParams()`.

```js
import { useParams } from "react-router";

function AccountDetailsPage() {
  const { accountId } = useParams();

  return (
    <div>
      <h2>Account Details</h2>
      <p>Account ID: {accountId}</p>
    </div>
  );
}
```

For `/accounts/101`, `accountId` will be `"101"`.

Remember that route parameters are strings. Validate and convert them if the application needs another type.

### **Multiple dynamic parameters**

```jsx
<Route
  path="/customers/:customerId/accounts/:accountId"
  element={<AccountDetailsPage />}
/>
```

```text
const { customerId, accountId } = useParams();
```

Example URL:

```text
/customers/C101/accounts/A501
```

### **Optional parameters**

React Router versions have different route-pattern capabilities. In current versions, optional segments can be represented with `?`, but avoid making important business routes unnecessarily ambiguous.

### **Catch-all routes**

Use a wildcard route for unknown URLs:

```jsx
<Route path="*" element={<NotFoundPage />} />
```

In nested route configurations, make sure the wildcard is placed at the appropriate level so that expected child routes are not accidentally intercepted.

## **5. Index routes and layout routes**

Two routing concepts are particularly useful in enterprise applications.

### **A. Index routes**

An index route renders the default child component at the parent's URL.

```js
const router = createBrowserRouter([
  {
    path: "/dashboard",
    Component: DashboardLayout,
    children: [
      {
        index: true,
        Component: DashboardHome
      },
      {
        path: "accounts",
        Component: AccountsPage
      },
      {
        path: "settings",
        Component: SettingsPage
      }
    ]
  }
]);
```

Result:

| URL                   | Component     |
| --------------------- | ------------- |
| `/dashboard`          | DashboardHome |
| `/dashboard/accounts` | AccountsPage  |
| `/dashboard/settings` | SettingsPage  |

An index route cannot have children. 

[image](https://www.google.com/s2/favicons?domain=https://reactrouter.com\&sz=32)

React Router

### **B. Layout routes**

A layout route creates a parent-child relationship without adding a URL segment.

```js
const router = createBrowserRouter([
  {
    Component: AuthLayout,
    children: [
      {
        path: "/login",
        Component: LoginPage
      },
      {
        path: "/register",
        Component: RegisterPage
      }
    ]
  }
]);
```

Both pages share `AuthLayout`, but the URL does not contain an additional layout segment.

**Real-world use cases:**

- Authentication layout: login, registration, forgot password.
- Customer layout: accounts, payments, investments.
- Admin layout: users, roles, system configuration.
- Reports layout: transaction reports, investment reports.

## **6. Navigation in React Router**

React Router provides multiple navigation approaches.

### **A. Link component**

Use `Link` for navigation without a full browser page reload.

```jsx
import { Link } from "react-router";

function Sidebar() {
  return (
    <nav>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/accounts">Accounts</Link>
      <Link to="/payments">Payments</Link>
    </nav>
  );
}
```

### **B. NavLink component**

`NavLink` provides active-state information, which is useful for navigation menus.

```jsx
import { NavLink } from "react-router";

function Sidebar() {
  return (
    <nav>
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          isActive ? "active-link" : "nav-link"
        }
      >
        Dashboard
      </NavLink>

      <NavLink
        to="/accounts"
        className={({ isActive }) =>
          isActive ? "active-link" : "nav-link"
        }
      >
        Accounts
      </NavLink>
    </nav>
  );
}
```

You can also use `end` when a link should be active only for an exact route match.

```jsx
<NavLink to="/accounts" end>
  Accounts
</NavLink>
```

Without `end`, a link can also be active for matching descendant routes, such as `/accounts/101`.

### **C. useNavigate hook**

Use `useNavigate()` for programmatic navigation.

Example: After a successful payment, redirect the user to the payment confirmation page.

```jsx
import { useNavigate } from "react-router";

function PaymentForm() {
  const navigate = useNavigate();

  async function handlePayment() {
    const response = await paymentService.createPayment();

    navigate(`/payments/${response.paymentId}/confirmation`);
  }

  return (
    <button onClick={handlePayment}>
      Make Payment
    </button>
  );
}
```

Other useful navigation operations:

```text
navigate("/dashboard");

navigate(-1); // Go back

navigate(1); // Go forward

navigate("/login", { replace: true });
```

`replace: true` replaces the current history entry rather than adding another one.

### **D. Passing navigation state**

You can pass temporary state during navigation.

```text
navigate("/payment-success", {
  state: {
    paymentId: "PAY1001"
  }
});
```

Read it in the destination:

```js
import { useLocation } from "react-router";

function PaymentSuccess() {
  const location = useLocation();

  const paymentId = location.state?.paymentId;

  return <h2>Payment: {paymentId}</h2>;
}
```

**Important:** Navigation state is not a reliable persistence mechanism. It may be unavailable after a direct URL visit or when the page is opened in a new tab. For important business information, use a URL parameter or fetch the data from the backend.

## **7. Query parameters and search filters**

Path parameters and query parameters serve different purposes.

**Path parameters** identify a resource.

```text
/accounts/101
```

**Query parameters** represent filtering, sorting, searching, or pagination.

```text
/accounts?type=savings&page=2&status=active
```

Use `useSearchParams()`.

```jsx
import { useSearchParams } from "react-router";

function AccountsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const type = searchParams.get("type") || "all";
  const page = Number(searchParams.get("page") || 1);

  function handleFilterChange(event) {
    setSearchParams({
      type: event.target.value,
      page: "1"
    });
  }

  return (
    <div>
      <select value={type} onChange={handleFilterChange}>
        <option value="all">All Accounts</option>
        <option value="savings">Savings</option>
        <option value="current">Current</option>
      </select>

      <p>Current page: {page}</p>
    </div>
  );
}
```

### **Why keep filters in the URL?**

- Users can bookmark filtered results.
- Browser back/forward navigation works naturally.
- Users can share search URLs.
- Refreshing the browser preserves filters.
- Application state becomes easier to reproduce.

For complex filters, update only the relevant search parameters rather than unintentionally deleting other parameters.

## **8. Protected routes and route guards**

Route guards control access to pages based on authentication or permissions.

Consider a banking application:

| Route          | Access                                |
| -------------- | ------------------------------------- |
| `/login`       | Public                                |
| `/dashboard`   | Authenticated users                   |
| `/accounts`    | Authenticated users                   |
| `/payments`    | Users with payment permission         |
| `/admin/users` | Users with user-management permission |

### **A. Authentication guard**

```jsx
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "./AuthContext";

function RequireAuth() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p>Checking session...</p>;
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}
```

### **B. Permission guard**

```jsx
import { Navigate, Outlet } from "react-router";
import { useAuth } from "./AuthContext";

function RequirePermission({ permission }) {
  const { user } = useAuth();

  const allowed = user?.permissions?.includes(permission);

  if (!allowed) {
    return <Navigate to="/forbidden" replace />;
  }

  return <Outlet />;
}
```

### **C. Combining route guards**

```js
const router = createBrowserRouter([
  {
    path: "/login",
    Component: LoginPage
  },
  {
    Component: RequireAuth,
    children: [
      {
        path: "/dashboard",
        Component: DashboardLayout,
        children: [
          {
            index: true,
            Component: DashboardHome
          },
          {
            path: "accounts",
            Component: AccountsPage
          },
          {
            Component: RequirePermission,
            // In a real route configuration, supply
            // the required permission through a wrapper.
            children: []
          }
        ]
      }
    ]
  },
  {
    path: "/forbidden",
    Component: ForbiddenPage
  }
]);
```

For readability, I generally prefer a reusable wrapper per permission rather than trying to pass permission props directly through every route object.

For example:

```jsx
function RequirePaymentPermission() {
  return (
    <RequirePermission permission="payments:create" />
  );
}
```

A route can then use a dedicated guard component.

**Security reminder:** These are frontend navigation guards, not security boundaries. The backend must authorize every API request and resource access independently.

## **9. Data routers and loaders**

One of the most useful React Router features is the Data Router architecture.

Traditionally, developers fetch data inside `useEffect()`.

```jsx
function AccountDetailsPage() {
  const { accountId } = useParams();

  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAccount(accountId)
      .then(setAccount)
      .finally(() => setLoading(false));
  }, [accountId]);

  if (loading) return <p>Loading...</p>;

  return <div>{account.name}</div>;
}
```

This works, but the component owns fetching, loading, and error handling.

React Router loaders provide a route-level data-fetching mechanism.

### **A. What is a loader?**

A loader is a function that runs when a route is matched for navigation and provides data to the route component.

Example:

```js
import {
  createBrowserRouter,
  useLoaderData
} from "react-router";

async function accountLoader({ params, request }) {
  const response = await fetch(
    `/api/accounts/${params.accountId}`,
    {
      signal: request.signal,
      credentials: "include"
    }
  );

  if (!response.ok) {
    throw new Response("Unable to load account", {
      status: response.status
    });
  }

  return response.json();
}

function AccountDetailsPage() {
  const account = useLoaderData();

  return (
    <div>
      <h2>{account.name}</h2>
      <p>{account.balance}</p>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: "/accounts/:accountId",
    loader: accountLoader,
    Component: AccountDetailsPage
  }
]);
```

The route component receives the loader data through `useLoaderData()`.

### **B. Why use loaders?**

- Centralize route-level data fetching.
- Access route parameters before rendering the component.
- Use navigation cancellation through the request signal.
- Coordinate data loading with route transitions.
- Redirect or throw responses from the loader.
- Handle route-specific errors.

### **C. Load multiple nested route datasets**

Suppose the user opens:

```text
/customers/101/accounts/501
```

The application may need:

- Customer profile.
- Account details.
- Account permissions.

Nested route loaders can allow matched route data dependencies to load in parallel rather than requiring every child to wait for the parent component's `useEffect()` request.

[image](https://www.google.com/s2/favicons?domain=https://reactrouter.com\&sz=32)

React Router+1

### **Important distinction**

A React Router loader in a browser-based SPA is not automatically a secure server-side operation.

If it calls a backend API from the browser, the backend must still authenticate and authorize the request.

## **10. Actions and form submissions**

React Router also provides actions for route-level data mutations.

Example: Creating a beneficiary.

```jsx
import {
  createBrowserRouter,
  Form,
  redirect,
  useActionData
} from "react-router";

async function beneficiaryAction({ request }) {
  const formData = await request.formData();

  const name = formData.get("name");
  const accountNumber = formData.get("accountNumber");

  const response = await fetch("/api/beneficiaries", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name,
      accountNumber
    })
  });

  if (!response.ok) {
    return {
      error: "Unable to add beneficiary"
    };
  }

  return redirect("/beneficiaries");
}

function AddBeneficiaryPage() {
  const actionData = useActionData();

  return (
    <Form method="post">
      <input name="name" placeholder="Beneficiary name" />

      <input
        name="accountNumber"
        placeholder="Account number"
      />

      {actionData?.error && (
        <p>{actionData.error}</p>
      )}

      <button type="submit">Add Beneficiary</button>
    </Form>
  );
}
```

Register the action:

```js
const router = createBrowserRouter([
  {
    path: "/beneficiaries/new",
    Component: AddBeneficiaryPage,
    action: beneficiaryAction
  }
]);
```

### **Loader vs Action**

| Feature                | Loader                             | Action                                                     |
| ---------------------- | ---------------------------------- | ---------------------------------------------------------- |
| Purpose                | Retrieve route data                | Perform a mutation                                         |
| Typical HTTP operation | GET                                | POST, PUT, PATCH, DELETE                                   |
| Example                | Load account details               | Create beneficiary                                         |
| Main hook              | `useLoaderData()`                  | `useActionData()`                                          |
| Revalidation           | Route data loads during navigation | Router can revalidate affected loader data after mutations |

React Router actions work with its `<Form>`, `useSubmit`, and `useFetcher` APIs. In a client-side SPA, the action can still make browser-side API calls; it does not automatically become a backend endpoint. 

[image](https://www.google.com/s2/favicons?domain=https://reactrouter.com\&sz=32)

React Router

## **11. Lazy loading and code splitting**

In a large enterprise application, loading every page and feature in the initial JavaScript bundle can negatively affect performance.

For example, a banking application may have:

- Dashboard.
- Payments.
- Investments.
- Insurance.
- Reports.
- Administration.
- Document management.

A customer may only use the dashboard and accounts. There is no need to load the administration and reporting modules immediately.

Lazy loading loads a feature when it is needed.

### **A. React.lazy and Suspense**

```jsx
import { lazy, Suspense } from "react";

const DashboardPage = lazy(
  () => import("./pages/DashboardPage")
);

const AccountsPage = lazy(
  () => import("./pages/AccountsPage")
);

function App() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Routes>
        <Route
          path="/dashboard"
          element={<DashboardPage />}
        />

        <Route
          path="/accounts"
          element={<AccountsPage />}
        />
      </Routes>
    </Suspense>
  );
}
```

React downloads the relevant module when the lazy component is first rendered.

### **B. React Router route.lazy**

Data routers provide route-level lazy loading.

```js
import {
  createBrowserRouter
} from "react-router";

const router = createBrowserRouter([
  {
    path: "/dashboard",
    Component: DashboardLayout,
    children: [
      {
        index: true,
        lazy: async () => {
          const module = await import(
            "./pages/DashboardPage"
          );

          return {
            Component: module.default
          };
        }
      },
      {
        path: "accounts",
        lazy: async () => {
          const module = await import(
            "./pages/AccountsPage"
          );

          return {
            Component: module.default,
            loader: module.loader
          };
        }
      }
    ]
  }
]);
```

The dynamically imported module can export a component and loader.

For example:

```js
export async function loader({ request }) {
  const response = await fetch("/api/accounts", {
    signal: request.signal
  });

  if (!response.ok) {
    throw new Response("Unable to load accounts", {
      status: response.status
    });
  }

  return response.json();
}

export default function AccountsPage() {
  const accounts = useLoaderData();

  return (
    <div>
      {accounts.map((account) => (
        <p key={account.id}>{account.name}</p>
      ))}
    </div>
  );
}
```

Route-level lazy loading is useful because React Router already knows the route-matching information, while the heavier implementation can be downloaded when needed. 

[image](https://www.google.com/s2/favicons?domain=https://api.reactrouter.com\&sz=32)

React Router API Reference+1

### **Lazy loading comparison**

| Approach           | Purpose                                          |
| ------------------ | ------------------------------------------------ |
| `React.lazy()`     | Lazy-load React components                       |
| `Suspense`         | Display fallback UI while a lazy component loads |
| Route `lazy`       | Lazy-load route implementation in a data router  |
| Dynamic `import()` | Split JavaScript into separate modules           |

**Recommendation:** Use route-level code splitting for major application features, and component-level lazy loading for especially large components within those features.

## **12. Pending navigation and loading UI**

When users navigate between pages, data fetching or lazy loading can take time.

The application should provide feedback rather than appearing frozen.

React Router provides `useNavigation()` for navigation state.

```jsx
import {
  Outlet,
  useNavigation
} from "react-router";

function DashboardLayout() {
  const navigation = useNavigation();

  const isNavigating =
    navigation.state === "loading";

  return (
    <div>
      {isNavigating && (
        <div className="page-loader">
          Loading page...
        </div>
      )}

      <header>Banking Application</header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
```

Navigation states include:

| State        | Meaning                                |
| ------------ | -------------------------------------- |
| `idle`       | No navigation in progress              |
| `loading`    | Loading route data                     |
| `submitting` | Submitting a navigation form or action |

### **Example: Pending submit button**

```jsx
import { Form, useNavigation } from "react-router";

function BeneficiaryForm() {
  const navigation = useNavigation();

  const isSubmitting =
    navigation.state === "submitting";

  return (
    <Form method="post">
      <input name="name" placeholder="Name" />

      <button disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Save Beneficiary"}
      </button>
    </Form>
  );
}
```

This improves user experience and reduces accidental repeated submissions.

For financial operations, backend idempotency is still necessary; disabling the button is not sufficient.

## **13. Route-level error handling**

A production application must handle errors at the routing level.

Examples:

- Account not found.
- Unauthorized access.
- API unavailable.
- Invalid route parameter.
- Lazy module failed to load.
- Backend returned an error.

React Router supports route error boundaries through `ErrorBoundary` or `errorElement`.

### **Example**

```js
import {
  isRouteErrorResponse,
  useRouteError
} from "react-router";

function RouteErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      return <h2>Account not found</h2>;
    }

    if (error.status === 403) {
      return <h2>Access denied</h2>;
    }

    return (
      <h2>
        Request failed: {error.status}
      </h2>
    );
  }

  return (
    <h2>Something went wrong. Please try again.</h2>
  );
}
```

Configure it:

```js
const router = createBrowserRouter([
  {
    path: "/accounts/:accountId",
    loader: accountLoader,
    Component: AccountDetailsPage,
    ErrorBoundary: RouteErrorBoundary
  }
]);
```

### **Why use route error boundaries?**

Instead of displaying a blank page when an account request fails, the application can show a meaningful error state.

Nested routes can have their own error boundaries, allowing an error in one feature to be isolated from the rest of the application.

For example:

- Dashboard shell remains visible.
- Accounts section displays an account-specific error.
- Other application sections continue to work.

Route error boundaries handle route errors. React component error boundaries and API error handling still have their own responsibilities.

## **14. Authentication checks inside loaders**

Route guards can also be implemented using loader functions.

This is useful when you want to check session status before displaying route data.

Example:

```js
import {
  redirect
} from "react-router";

async function protectedLoader({ request }) {
  const response = await fetch("/api/session", {
    credentials: "include",
    signal: request.signal
  });

  if (response.status === 401) {
    const url = new URL(request.url);

    return redirect(
      `/login?returnTo=${encodeURIComponent(
        url.pathname + url.search
      )}`
    );
  }

  if (!response.ok) {
    throw new Response("Unable to verify session", {
      status: response.status
    });
  }

  return null;
}
```

Configure the protected route:

```js
const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        path: "login",
        Component: LoginPage
      },
      {
        loader: protectedLoader,
        Component: DashboardLayout,
        children: [
          {
            path: "dashboard",
            Component: DashboardPage
          },
          {
            path: "accounts",
            Component: AccountsPage
          }
        ]
      }
    ]
  }
]);
```

This provides a route-level authentication check.

**Important considerations:**

- Validate `returnTo` against allowed internal destinations to prevent open redirects.
- A browser loader still runs in the browser in a client-side data-router application.
- The backend must enforce authorization.
- Avoid repeating unnecessary session checks in every child loader when a shared authentication architecture can handle them appropriately.
- Handle session initialization and transient network errors separately from an unauthenticated response.

For an application with a BFF, the session endpoint can validate the HttpOnly session cookie without exposing OAuth tokens to React.

## **15. Breadcrumb navigation**

Enterprise applications often have deeply nested routes.

Example:

```text
Dashboard > Accounts > Account Details > Transactions
```

React Router supports route metadata using the `handle` property. You can combine it with `useMatches()` to build breadcrumbs.

### **Route configuration**

```js
const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    handle: {
      breadcrumb: "Home"
    },
    children: [
      {
        path: "accounts",
        Component: AccountsLayout,
        handle: {
          breadcrumb: "Accounts"
        },
        children: [
          {
            path: ":accountId",
            Component: AccountDetailsPage,
            handle: {
              breadcrumb: "Account Details"
            }
          }
        ]
      }
    ]
  }
]);
```

### **Breadcrumb component**

```jsx
import {
  Link,
  useMatches
} from "react-router";

function Breadcrumbs() {
  const matches = useMatches();

  const breadcrumbs = matches
    .filter((match) => match.handle?.breadcrumb)
    .map((match) => ({
      label: match.handle.breadcrumb,
      pathname: match.pathname
    }));

  return (
    <nav aria-label="Breadcrumb">
      {breadcrumbs.map((item, index) => (
        <span key={item.pathname}>
          {index > 0 && " / "}

          {index === breadcrumbs.length - 1 ? (
            item.label
          ) : (
            <Link to={item.pathname}>
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
```

In a production implementation, dynamic breadcrumb labels can be derived from loader data, such as an account name rather than a generic "Account Details" label.

## **16. Scalable routing architecture for enterprise applications**

As an application grows, keeping every route in one large component becomes difficult.

A feature-based architecture makes routes easier to maintain.

### **Suggested folder structure**

```text
src/
│
├── app/
│   ├── App.jsx
│   ├── router.jsx
│   └── providers/
│       └── AppProviders.jsx
│
├── layouts/
│   ├── RootLayout.jsx
│   ├── AuthLayout.jsx
│   ├── DashboardLayout.jsx
│   └── AdminLayout.jsx
│
├── routes/
│   ├── ProtectedRoute.jsx
│   ├── PermissionRoute.jsx
│   ├── NotFoundPage.jsx
│   └── ForbiddenPage.jsx
│
├── features/
│   │
│   ├── auth/
│   │   ├── pages/
│   │   ├── services/
│   │   └── routes.jsx
│   │
│   ├── accounts/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── loaders/
│   │   └── routes.jsx
│   │
│   ├── payments/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── loaders/
│   │   └── routes.jsx
│   │
│   ├── investments/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── routes.jsx
│   │
│   └── administration/
│       ├── components/
│       ├── pages/
│       └── routes.jsx
│
└── shared/
    ├── components/
    ├── hooks/
    ├── utils/
    └── services/
```

### **Central router configuration**

```js
import {
  createBrowserRouter
} from "react-router";

import RootLayout from "../layouts/RootLayout";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import LoginPage from "../features/auth/pages/LoginPage";
import DashboardPage from "../features/dashboard/pages/DashboardPage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        Component: AuthLayout,
        children: [
          {
            path: "login",
            Component: LoginPage
          }
        ]
      },
      {
        Component: ProtectedRoute,
        children: [
          {
            Component: DashboardLayout,
            children: [
              {
                path: "dashboard",
                Component: DashboardPage
              },
              ...accountRoutes,
              ...paymentRoutes,
              ...investmentRoutes
            ]
          }
        ]
      }
    ]
  },
  {
    path: "*",
    Component: NotFoundPage
  }
]);

export default router;
```

Feature route files export their own route objects.

Example:

```js
// features/accounts/routes.jsx

export const accountRoutes = [
  {
    path: "accounts",
    lazy: async () => {
      const module = await import("./pages/AccountsPage");

      return {
        Component: module.default
      };
    }
  },
  {
    path: "accounts/:accountId",
    lazy: async () => {
      const module = await import("./pages/AccountDetailsPage");

      return {
        Component: module.default,
        loader: module.loader,
        ErrorBoundary: module.ErrorBoundary
      };
    }
  }
];
```

This separates feature routing from the central router.

For very large applications, route definitions can also be generated from file conventions or discovered dynamically. React Router Framework mode supports route configuration through `app/routes.ts`. 

[image](https://www.google.com/s2/favicons?domain=https://reactrouter.com\&sz=32)

React Router+1

## **17. React Router architecture modes**

React Router offers three major approaches.

| Mode        | Main purpose                                                                     | Suitable for                   |
| ----------- | -------------------------------------------------------------------------------- | ------------------------------ |
| Declarative | Define routes using components                                                   | Small and medium SPAs          |
| Data        | Route loaders, actions, pending states, error boundaries                         | Data-intensive enterprise SPAs |
| Framework   | File-based/configured routes, server rendering, route modules and code splitting | Full-stack React applications  |

### **Declarative mode**

```jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/accounts" element={<Accounts />} />
  </Routes>
</BrowserRouter>
```

### **Data mode**

```jsx
const router = createBrowserRouter([
  {
    path: "/accounts",
    loader: accountsLoader,
    Component: AccountsPage
  }
]);

<RouterProvider router={router} />;
```

### **Framework mode**

Framework mode uses route modules and supports features such as automatic route code splitting, loaders, actions, and error boundaries.

Example route configuration:

```js
import {
  type RouteConfig,
  route,
  index
} from "@react-router/dev/routes";

export default [
  index("./routes/home.tsx"),

  route("login", "./routes/login.tsx"),

  route("dashboard", "./routes/dashboard.tsx", [
    index("./routes/dashboard-home.tsx"),
    route("accounts", "./routes/accounts.tsx"),
    route("payments", "./routes/payments.tsx")
  ])
] satisfies RouteConfig;
```

**Which should you choose?**

For an existing React SPA, Data mode is a strong choice when you need centralized route loading, actions, and error handling.

For a new full-stack React application, consider Framework mode.

For a small application with simple navigation, Declarative mode is sufficient.

## **18. Microfrontend routing**

Large enterprise applications sometimes use microfrontends.

For example:

```text
Banking Application
       |
       |
       +--- Accounts Module
       |
       +--- Payments Module
       |
       +--- Investments Module
       |
       +--- Insurance Module
       |
       +--- Administration Module
```

Each module may be independently developed and deployed.

There are two common routing approaches.

**Approach A: Centralized routing**

The shell application owns the main route configuration and loads feature modules.

```text
/accounts/*
/payments/*
/investments/*
```

**Approach B: Distributed routing**

The shell owns top-level routes, while individual microfrontends manage their internal navigation.

Example:

```text
/payments
    |
    +--- /payments/history
    |
    +--- /payments/create
    |
    +--- /payments/beneficiaries
```

### **Microfrontend routing considerations**

- Avoid route ownership conflicts.
- Define clear URL conventions.
- Keep navigation contracts consistent.
- Handle browser back and forward navigation.
- Share authentication context carefully.
- Avoid multiple incompatible router instances controlling the same browser history.
- Define fallback behavior when a microfrontend fails to load.

For a large application, centralized top-level routing with feature-owned nested routes is often a practical balance.

## **19. Testing React Router**

Routing needs unit, integration, and end-to-end tests.

Popular tools:

- Vitest or Jest.
- React Testing Library.
- Playwright or Cypress.

### **Testing navigation**

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  MemoryRouter,
  Routes,
  Route,
  Link
} from "react-router";

function TestApp() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>Home Page</h1>
              <Link to="/accounts">Accounts</Link>
            </>
          }
        />

        <Route
          path="/accounts"
          element={<h1>Accounts Page</h1>}
        />
      </Routes>
    </MemoryRouter>
  );
}

test("navigates to accounts page", async () => {
  const user = userEvent.setup();

  render(<TestApp />);

  await user.click(
    screen.getByRole("link", { name: "Accounts" })
  );

  expect(
    screen.getByRole("heading", {
      name: "Accounts Page"
    })
  ).toBeInTheDocument();
});
```

### **Important routing test cases**

| Scenario                           | Expected behavior             |
| ---------------------------------- | ----------------------------- |
| Visit `/login`                     | Login page renders            |
| Visit `/dashboard` without session | Redirect to login             |
| Visit `/accounts/101`              | Account 101 details render    |
| Visit invalid account              | Not-found UI                  |
| Visit admin page as customer       | Access denied                 |
| Click sidebar link                 | Correct page renders          |
| Refresh nested URL                 | Correct page loads            |
| Navigate backward                  | Previous route restored       |
| API loader fails                   | Route error boundary renders  |
| Lazy module fails                  | Appropriate fallback/error UI |

Also verify that the production web server serves the SPA entry point for valid client-side routes. Otherwise, refreshing `/accounts/101` may produce a server-level 404 even though the React route itself is correct.

## **20. Common React routing mistakes**

| Mistake                                              | Better approach                      |
| ---------------------------------------------------- | ------------------------------------ |
| Repeating layouts on every page                      | Use nested routes and Outlet         |
| Fetching all route data in `useEffect`               | Consider route loaders               |
| Keeping every route in one giant file                | Split routes by feature              |
| Using `window.location.href` for internal navigation | Use Link or navigate                 |
| Loading every feature immediately                    | Apply route-level lazy loading       |
| Forgetting loading UI                                | Use navigation state and fallbacks   |
| No route error boundaries                            | Add route-specific error handling    |
| Treating protected routes as API security            | Enforce authorization on the backend |
| Storing complex filters only in component state      | Consider URL search parameters       |
| Using navigation state for permanent data            | Use route params or backend data     |
| Not handling direct URL refresh                      | Configure server fallback routing    |
| Creating ambiguous route patterns                    | Design consistent URL conventions    |

## **21. Senior React developer interview questions**

| Interview question                          | Key answer                                                                                            |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| What is React Router?                       | A routing library for mapping URLs to React UI.                                                       |
| What are nested routes?                     | Routes organized in a parent-child hierarchy.                                                         |
| What is Outlet?                             | Renders the matched child route inside its parent.                                                    |
| What is an index route?                     | Default child route rendered at the parent's URL.                                                     |
| What are dynamic routes?                    | Routes that accept parameters such as `:accountId`.                                                   |
| `useParams` vs `useSearchParams`?           | Path parameters vs URL query parameters.                                                              |
| Link vs NavLink?                            | NavLink additionally exposes active navigation state.                                                 |
| Link vs useNavigate?                        | Link is for declarative navigation; useNavigate is for programmatic navigation.                       |
| What is a layout route?                     | A route that provides a shared layout without necessarily adding a URL segment.                       |
| What is a protected route?                  | A frontend route that checks authentication or permissions before displaying a page.                  |
| How do you implement role-based routing?    | Use reusable permission guards and backend authorization.                                             |
| What is a loader?                           | A route-level function that retrieves data before rendering the route.                                |
| What is an action?                          | A route-level function that processes mutations.                                                      |
| Loader vs useEffect?                        | Loaders integrate data fetching with navigation; useEffect is general component-side synchronization. |
| What is route.lazy?                         | Dynamically loads route implementation code.                                                          |
| What is Suspense?                           | Displays fallback UI while supported components or resources are pending.                             |
| What is useNavigation?                      | Exposes the current router navigation/submission state.                                               |
| What is useMatches?                         | Provides the currently matched route hierarchy and route metadata.                                    |
| What is a route error boundary?             | Handles errors associated with a route branch.                                                        |
| How do you implement breadcrumbs?           | Use route metadata and matched routes.                                                                |
| How do you handle unknown routes?           | Add a catch-all route and render a not-found page.                                                    |
| How do you handle refresh on nested routes? | Configure the hosting server to serve the SPA entry point.                                            |
| How do you implement microfrontend routing? | Centralize top-level route ownership and define feature routing contracts.                            |

## **22. Real-world banking application architecture**

Let's combine these concepts.

## **Banking application route hierarchy**

**RootLayout**

Global providers, error handling

**AuthLayout**

/login

/register

/forgot-password

**ProtectedLayout**

Authentication guard

Permission guard

**DashboardLayout**

**Dashboard**

Overview and balances

**Accounts**

List and details

**Payments**

Create and history

**Investments**

Portfolio and holdings

**Reports**

Statements and analytics

**Administration**

User and role management

### **Recommended route design**

| URL                    | Feature         | Access                 |
| ---------------------- | --------------- | ---------------------- |
| `/login`               | Authentication  | Public                 |
| `/dashboard`           | Overview        | Authenticated          |
| `/accounts`            | Account list    | Accounts read          |
| `/accounts/:accountId` | Account details | Resource authorization |
| `/payments/create`     | Create payment  | Payments create        |
| `/payments/:paymentId` | Payment details | Resource authorization |
| `/investments`         | Portfolio       | Investments read       |
| `/reports`             | Reports         | Reports read           |
| `/admin/users`         | User management | Users manage           |

### **Example request lifecycle**

When a customer visits `/accounts/101`:

1. Router matches the account route.
2. Authentication guard checks the current session.
3. Route loader requests account data.
4. Backend validates the session or token.
5. Backend checks whether the customer owns or can access account 101.
6. Loader returns the account data.
7. Account details component renders.
8. If loading fails, the route error boundary displays the appropriate fallback.

This is a scalable routing approach because each layer has a clear responsibility.

## **23. Recommended enterprise routing stack**

| Requirement            | Recommended approach                                  |
| ---------------------- | ----------------------------------------------------- |
| Routing                | React Router Data mode                                |
| Route hierarchy        | Nested routes and layouts                             |
| Navigation             | Link, NavLink, useNavigate                            |
| Dynamic URLs           | useParams                                             |
| Filters and pagination | useSearchParams                                       |
| Route data             | Loaders                                               |
| Mutations              | Actions or feature services                           |
| Authentication         | Reusable route guards / session checks                |
| Authorization          | Permission-based route policies + backend enforcement |
| Code splitting         | Route.lazy                                            |
| Pending UI             | useNavigation and Suspense                            |
| Error handling         | Route ErrorBoundary                                   |
| Breadcrumbs            | useMatches and route handle                           |
| Testing                | Vitest, RTL, Playwright                               |
| Large application      | Feature-based route modules                           |

## **24. Final revision checklist**

**React Routing preparation**

0/18

React Router setup and routing modes

Nested routes and Outlet

Index routes and layout routes

Dynamic routes and useParams

Query parameters and useSearchParams

Link, NavLink and useNavigate

Protected routes and route guards

RBAC and permission-based routes

Loaders and useLoaderData

Actions and useActionData

Lazy loading and route.lazy

Suspense and pending navigation

Route error boundaries

Authentication checks in loaders

Breadcrumbs and useMatches

Feature-based routing architecture

Microfrontend routing

Routing tests and production deployment

Reset checklist

**Senior developer takeaway:** Routing is not just mapping URLs to components. It is an application architecture layer that coordinates layouts, navigation, authentication, authorization, data loading, code splitting, error handling, and feature boundaries.

**Next recommended topic:** React Internationalization (i18n) and Localization Architecture — react-i18next, language switching, translation files, pluralization, date/currency formatting, RTL support, lazy-loaded translations, and enterprise localization strategies.

### **Official documentation**

- [React Router Data Mode — Routing](https://reactrouter.com/start/data/routing?utm_source=chatgpt.com)
- [React Router — Route Objects](https://reactrouter.com/start/data/route-object?utm_source=chatgpt.com)
- [React Router — createBrowserRouter](https://api.reactrouter.com/v7/functions/react-router.createBrowserRouter.html?utm_source=chatgpt.com)
- [React Router — Route Modules](https://reactrouter.com/start/framework/route-module?utm_source=chatgpt.com)
- [React Router Framework Mode](https://reactrouter.com/start/framework/routing?utm_source=chatgpt.com)

