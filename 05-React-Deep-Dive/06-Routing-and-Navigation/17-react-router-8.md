# **React Router – Latest Version and Senior Interview Guide**

**React Router** is a routing library for React applications. It allows you to navigate between pages, handle URL parameters, create nested routes, protect routes, and load data without refreshing the entire page.

The key concepts to understand are:

1. Declarative routing
2. Dynamic route parameters
3. Nested routes and layouts
4. Protected routes
5. Programmatic navigation
6. Loaders and actions
7. Error boundaries
8. Lazy loading and code splitting

## **1. Latest React Router version**

# **v8.5.5**

Latest stable

As of December 26, 2026, the latest stable release listed on npm is **React Router 8.5.5**, released December 16, 2026. 

[image](https://www.google.com/s2/favicons?domain=https://reactrouter.com\&sz=32)

React Router+1

Important version differences:

| Version | Status                           |
| ------- | -------------------------------- |
| v5      | Older generation                 |
| v6      | Widely used in existing projects |
| v7      | Stable, major modernization      |
| v8      | Latest major version             |

**Important v8 change:** `react-router-dom` has been removed. Use `react-router` for most APIs and `react-router/dom` for DOM-specific APIs. 

[image](https://www.google.com/s2/favicons?domain=https://reactrouter.com\&sz=32)

React Router+1

Install:

```bash
npm uninstall react-router-dom
npm install react-router
```

Official documentation: [React Router docs](https://reactrouter.com/guides/home?utm_source=chatgpt.com) · [Release notes](https://reactrouter.com/changelog?utm_source=chatgpt.com).

## **2. Basic routing – v8**

Example application with Home, About and Contact pages.

```javascript
// main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router/dom";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

```javascript
// App.jsx
import {
  Routes,
  Route,
  Link
} from "react-router";

function Home() {
  return <h2>Home Page</h2>;
}

function About() {
  return <h2>About Page</h2>;
}

function Contact() {
  return <h2>Contact Page</h2>;
}

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}
```

**Interview point:** `Link` provides client-side navigation without a full page reload.

## **3. Dynamic route parameters**

Use `useParams()` to access values from the URL.

```javascript
import { useParams } from "react-router";

function UserProfile() {
  const { userId } = useParams();

  return <h2>User ID: {userId}</h2>;
}

// Route
<Route path="/users/:userId" element={<UserProfile />} />
```

Example URL:

```plaintext
/users/101
```

Output: `User ID: 101`

## **4. Nested routing with Outlet**

Useful when multiple pages share the same layout.

```javascript
import { Outlet, Link } from "react-router";

function DashboardLayout() {
  return (
    <>
      <h1>Banking Dashboard</h1>

      <nav>
        <Link to="profile">Profile</Link>
        <Link to="transactions">Transactions</Link>
      </nav>

      <Outlet />
    </>
  );
}
```

Route configuration:

```javascript
<Routes>
  <Route path="/dashboard" element={<DashboardLayout />}>
    <Route path="profile" element={<Profile />} />
    <Route path="transactions" element={<Transactions />} />
  </Route>
</Routes>
```

`Outlet` renders the matching child route.

## **5. Programmatic navigation – useNavigate()**

Navigate after completing an operation, such as login or booking.

```javascript
import { useNavigate } from "react-router";

function Login() {
  const navigate = useNavigate();

  const handleLogin = async () => {
    // Perform login API request
    const success = true;

    if (success) {
      navigate("/dashboard", { replace: true });
    }
  };

  return (
    <button onClick={handleLogin}>
      Login
    </button>
  );
}
```

Pass data through navigation state:

```javascript
navigate("/confirmation", {
  state: { bookingId: 101 }
});
```

Read it using `useLocation()`:

```javascript
const location = useLocation();
const bookingId = location.state?.bookingId;
```

## **6. Protected routes**

Example: Only authenticated users can access the dashboard.

```javascript
function ProtectedRoute({ children }) {
  const isAuthenticated = Boolean(
    localStorage.getItem("token")
  );

  return isAuthenticated
    ? children
    : <Navigate to="/login" replace />;
}
```

Usage:

```javascript
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

**Senior-level security point:** This protects the frontend experience, not the API. Always enforce authentication and authorization on the backend.

## **7. Data loading with loaders**

React Router Data Mode supports loading data before rendering a route.

```javascript
import {
  createBrowserRouter,
  useLoaderData
} from "react-router";

async function userLoader({ params }) {
  const response = await fetch(
    `/api/users/${params.userId}`
  );

  if (!response.ok) {
    throw new Response("User not found", {
      status: response.status
    });
  }

  return response.json();
}

function UserDetails() {
  const user = useLoaderData();

  return <h2>{user.name}</h2>;
}

const router = createBrowserRouter([
  {
    path: "/users/:userId",
    loader: userLoader,
    Component: UserDetails
  }
]);
```

Render the data router:

```javascript
import { RouterProvider } from "react-router/dom";

<RouterProvider router={router} />;
```

This is useful for applications where route-level data loading, navigation states and error handling are important.

## **8. Important React Router hooks**

| Hook                | Purpose                                 |
| ------------------- | --------------------------------------- |
| `useNavigate()`     | Navigate programmatically               |
| `useParams()`       | Read dynamic URL parameters             |
| `useLocation()`     | Access current URL and navigation state |
| `useSearchParams()` | Read and update query parameters        |
| `useNavigation()`   | Track pending navigation                |
| `useLoaderData()`   | Access loader response                  |
| `useActionData()`   | Access action response                  |
| `useRouteError()`   | Access route errors                     |
| `useMatches()`      | Access matched route information        |

See the official [React Router API reference](https://reactrouter.com/guides/home?utm_source=chatgpt.com).

## **9. React Router modes – important for senior interviews**

The latest React Router supports three primary modes. 

[image](https://www.google.com/s2/favicons?domain=https://reactrouter.com\&sz=32)

React Router+1

| Mode        | Purpose                                                                                   |
| ----------- | ----------------------------------------------------------------------------------------- |
| Declarative | Basic routing using `BrowserRouter`, `Routes`, `Route`                                    |
| Data        | Routing with loaders, actions and data APIs                                               |
| Framework   | Full framework capabilities, including route modules, server rendering and code splitting |

**My recommendation:** Learn Declarative Mode first, then Data Mode. Understand Framework Mode when discussing larger applications and server-rendered React architecture.

## **10. Top senior React Router interview questions**

1. What is the difference between `BrowserRouter` and `HashRouter`?
2. What is the difference between `Link` and `useNavigate`?
3. How do nested routes work?
4. What is the purpose of `Outlet`?
5. How do you implement protected routes?
6. How do you implement role-based routing?
7. What is the difference between `useParams` and `useSearchParams`?
8. How do loaders and actions work?
9. How do you handle route-level errors?
10. How do you implement lazy loading?
11. How do you prevent unnecessary API calls during navigation?
12. How do you handle navigation blocking?
13. How do you pass data between routes?
14. How do you implement a 404 page?
15. How would you design routing for a large banking application?

**Important interview takeaway:** React Router v8 is the latest stable major version. For new projects, learn its `react-router` imports and understand Declarative, Data and Framework modes. Don't confuse older v6 examples using `react-router-dom` with the current v8 package structure. 

[image](https://www.google.com/s2/favicons?domain=https://reactrouter.com\&sz=32)

React Router+2

# **React Router – 15 Senior-Level Interview Questions and Answers**

These answers use modern React Router concepts and practical banking application scenarios.

## **1. What is the difference between BrowserRouter and HashRouter?**

Both provide client-side routing, but they handle URLs differently.

**BrowserRouter**

Uses the HTML5 History API (`pushState`, `replaceState`).

Example:

```plaintext
https://bank.com/dashboard
https://bank.com/profile
```

```javascript
import { BrowserRouter } from "react-router/dom";

<BrowserRouter>
  <App />
</BrowserRouter>
```

**HashRouter**

Uses the URL hash (`#`) to manage navigation.

Example:

```plaintext
https://bank.com/#/dashboard
https://bank.com/#/profile
```

```javascript
import { HashRouter } from "react-router/dom";

<HashRouter>
  <App />
</HashRouter>
```

| BrowserRouter                                   | HashRouter                                                  |
| ----------------------------------------------- | ----------------------------------------------------------- |
| Clean URLs                                      | URLs contain `#`                                            |
| Uses History API                                | Uses URL hash                                               |
| Server fallback configuration required          | Usually no route fallback configuration needed              |
| Better for conventional production applications | Useful for static hosting with limited server configuration |

**Real-world scenario:** For a banking application, I would generally choose BrowserRouter because it provides clean URLs and conventional navigation.

## **2. What is the difference between Link and useNavigate?**

Both are used for navigation.

### **Link**

Used for navigation through a clickable UI element.

```javascript
import { Link } from "react-router";

function Navbar() {
  return (
    <nav>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/profile">Profile</Link>
    </nav>
  );
}
```

### **useNavigate**

Used for programmatic navigation based on application logic.

```javascript
import { useNavigate } from "react-router";

function Login() {
  const navigate = useNavigate();

  const handleLogin = async () => {
    const success = await loginAPI();

    if (success) {
      navigate("/dashboard", { replace: true });
    }
  };

  return <button onClick={handleLogin}>Login</button>;
}
```

| Link                                | useNavigate                           |
| ----------------------------------- | ------------------------------------- |
| Declarative navigation              | Programmatic navigation               |
| Used in JSX                         | Used inside event handlers or effects |
| Good for menus and navigation links | Good for login, logout and workflows  |
| Supports browser link behavior      | Supports navigation options           |

**Interview tip:** Prefer `Link` for normal navigation and `useNavigate` when navigation depends on application logic.

## **3. How do nested routes work?**

Nested routes allow multiple pages to share a common parent layout.

Example: Banking dashboard with profile, transactions and settings.

```javascript
import { Routes, Route } from "react-router";

function App() {
  return (
    <Routes>
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route path="profile" element={<Profile />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
```

Parent component:

```javascript
import { Outlet, Link } from "react-router";

function DashboardLayout() {
  return (
    <>
      <h1>Bank Dashboard</h1>

      <nav>
        <Link to="profile">Profile</Link>
        <Link to="transactions">Transactions</Link>
        <Link to="settings">Settings</Link>
      </nav>

      <Outlet />
    </>
  );
}
```

**How it works:**

1. User opens `/dashboard/profile`.
2. React Router matches the parent route.
3. `DashboardLayout` renders.
4. `Outlet` renders the matching child component.
5. Shared layout remains mounted while switching between child routes.

## **4. What is the purpose of Outlet?**

`Outlet` is a placeholder where React Router renders the matched child route.

```javascript
function AdminLayout() {
  return (
    <div>
      <Sidebar />
      <Header />

      <main>
        <Outlet />
      </main>
    </div>
  );
}
```

For example:

```javascript
<Route path="/admin" element={<AdminLayout />}>
  <Route path="users" element={<Users />} />
  <Route path="reports" element={<Reports />} />
</Route>
```

| URL              | Component rendered inside Outlet |
| ---------------- | -------------------------------- |
| `/admin/users`   | Users                            |
| `/admin/reports` | Reports                          |

**Advanced point:** `Outlet` also accepts a `context` prop to pass values to child routes, which can be accessed using `useOutletContext()`.

```javascript
<Outlet context={{ user, permissions }} />
```

## **5. How do you implement protected routes?**

Protected routes restrict access to pages based on authentication status.

Example:

```javascript
import { Navigate, Outlet } from "react-router";

function ProtectedRoute() {
  const isAuthenticated = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
```

Route configuration:

```javascript
<Routes>
  <Route path="/login" element={<Login />} />

  <Route element={<ProtectedRoute />}>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/profile" element={<Profile />} />
  </Route>
</Routes>
```

**Real-world flow:**

```plaintext
User opens /dashboard
        |
        v
Check authentication
        |
   +----+----+
   |         |
 Valid     Invalid
   |         |
Dashboard   Login
```

**Senior-level consideration:**

- Store authentication state securely.
- Handle expired sessions and token refresh.
- Avoid relying on local storage alone for security.
- Validate authorization on the backend.
- Preserve the originally requested URL when redirecting to login.

Frontend protection is not a substitute for backend security.

## **6. How do you implement role-based routing?**

Role-based routing restricts access based on the user's role.

Example roles:

- ADMIN
- MANAGER
- CUSTOMER

```javascript
import { Navigate, Outlet } from "react-router";

function RoleRoute({ allowedRoles }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
```

Route configuration:

```javascript
<Routes>
  <Route element={<RoleRoute allowedRoles={["ADMIN"]} />}>
    <Route path="/admin" element={<AdminDashboard />} />
  </Route>

  <Route element={<RoleRoute allowedRoles={["MANAGER"]} />}>
    <Route path="/manager" element={<ManagerDashboard />} />
  </Route>

  <Route element={<RoleRoute allowedRoles={["CUSTOMER"]} />}>
    <Route path="/customer" element={<CustomerDashboard />} />
  </Route>
</Routes>
```

**Senior-level improvement:** For complex applications, use permissions instead of hardcoding roles everywhere.

For example:

```javascript
const permissions = {
  ADMIN: ["VIEW_USERS", "EDIT_USERS", "VIEW_REPORTS"],
  MANAGER: ["VIEW_USERS", "VIEW_REPORTS"],
  CUSTOMER: ["VIEW_PROFILE"]
};
```

This makes access control more flexible.

## **7. What is the difference between useParams and useSearchParams?**

Both retrieve information from the URL.

### **useParams()**

Reads dynamic route parameters.

```javascript
<Route path="/users/:userId" element={<UserProfile />} />
```

URL:

```plaintext
/users/101
```

Component:

```javascript
import { useParams } from "react-router";

function UserProfile() {
  const { userId } = useParams();

  return <h2>User ID: {userId}</h2>;
}
```

### **useSearchParams()**

Reads and updates query parameters.

URL:

```plaintext
/users?status=active&page=2
```

Component:

```javascript
import { useSearchParams } from "react-router";

function Users() {
  const [searchParams, setSearchParams] = useSearchParams();

  const status = searchParams.get("status");
  const page = searchParams.get("page");

  return (
    <button onClick={() => {
      setSearchParams({
        status: "inactive",
        page: "1"
      });
    }}>
      Update Filter
    </button>
  );
}
```

| useParams                     | useSearchParams                            |
| ----------------------------- | ------------------------------------------ |
| Reads path parameters         | Reads query parameters                     |
| `/users/101`                  | `/users?page=2`                            |
| Identifies a resource         | Represents filters, sorting and pagination |
| Usually defined in route path | Defined in URL query string                |

**Real-world scenario:** In a banking transaction page, use `useParams` for the account ID and `useSearchParams` for transaction date filters and pagination.

## **8. How do loaders and actions work?**

Loaders and actions belong to React Router's Data Mode and Framework Mode.

**Loader:** Fetches data before the route renders.

**Action:** Handles mutations such as creating, updating or deleting data.

### **Loader example**

```javascript
import {
  createBrowserRouter,
  useLoaderData
} from "react-router";

async function transactionLoader({ params, request }) {
  const response = await fetch(
    `/api/accounts/${params.accountId}/transactions`,
    { signal: request.signal }
  );

  if (!response.ok) {
    throw new Response("Failed to load transactions", {
      status: response.status
    });
  }

  return response.json();
}

function Transactions() {
  const transactions = useLoaderData();

  return transactions.map(transaction => (
    <p key={transaction.id}>
      {transaction.description}
    </p>
  ));
}
```

### **Action example**

```javascript
async function updateProfileAction({ request }) {
  const formData = await request.formData();

  const response = await fetch("/api/profile", {
    method: "POST",
    body: formData
  });

  if (!response.ok) {
    throw new Response("Profile update failed", {
      status: response.status
    });
  }

  return response.json();
}
```

Router configuration:

```javascript
const router = createBrowserRouter([
  {
    path: "/transactions/:accountId",
    loader: transactionLoader,
    Component: Transactions
  },
  {
    path: "/profile",
    action: updateProfileAction,
    Component: Profile
  }
]);
```

Use `RouterProvider` to render this router.

**Interview difference:**

| Loader                      | Action                                            |
| --------------------------- | ------------------------------------------------- |
| Reads data                  | Changes data                                      |
| GET-like operation          | POST/PUT/PATCH/DELETE-like operation              |
| Runs for route data loading | Runs on form submissions or `fetcher` submissions |

Loaders and actions are not a replacement for backend APIs; they coordinate data operations within routing.

## **9. How do you handle route-level errors?**

Use `errorElement` or the route's `ErrorBoundary` to handle errors for a particular route branch.

```javascript
import {
  useRouteError,
  isRouteErrorResponse
} from "react-router";

function RouteError() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <h2>
        {error.status}: {error.statusText}
      </h2>
    );
  }

  return <h2>Something went wrong.</h2>;
}
```

Route configuration:

```javascript
const router = createBrowserRouter([
  {
    path: "/dashboard",
    Component: Dashboard,
    ErrorBoundary: RouteError
  }
]);
```

**Real-world scenario:** If the transaction API fails, display an error page or fallback for that route instead of breaking the whole application.

You can also provide an error boundary at the root level and more specific boundaries for individual route branches.

## **10. How do you implement lazy loading?**

Lazy loading loads a component only when required.

Use `React.lazy()` and `Suspense`.

```javascript
import React, { Suspense } from "react";

const Reports = React.lazy(
  () => import("./pages/Reports")
);

function App() {
  return (
    <Suspense fallback={<p>Loading reports...</p>}>
      <Reports />
    </Suspense>
  );
}
```

For React Router Data Mode, you can also use route-level lazy loading:

```javascript
const router = createBrowserRouter([
  {
    path: "/reports",
    lazy: async () => {
      const module = await import("./pages/Reports");

      return {
        Component: module.default
      };
    }
  }
]);
```

**Benefits:**

- Reduces initial JavaScript bundle size.
- Improves initial loading performance.
- Loads large modules only when needed.

**Real-world scenario:** Load investment reports, tax reports and transaction analytics only when users navigate to those sections.

## **11. How do you prevent unnecessary API calls during navigation?**

This is an important senior-level question.

Common approaches:

1. Use route loaders to centralize route-level data fetching.
2. Use caching libraries such as TanStack Query.
3. Use request cancellation with AbortController.
4. Avoid fetching the same data in multiple components.
5. Use `shouldRevalidate` when you can safely determine that route data remains valid.
6. Keep API state separate from local UI state.

Example using TanStack Query:

```javascript
import { useQuery } from "@tanstack/react-query";

function useTransactions(accountId) {
  return useQuery({
    queryKey: ["transactions", accountId],
    queryFn: async ({ signal }) => {
      const response = await fetch(
        `/api/accounts/${accountId}/transactions`,
        { signal }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch transactions");
      }

      return response.json();
    },
    staleTime: 60_000
  });
}
```

**How does this help?**

- Cached data can be reused.
- Duplicate requests can be deduplicated.
- Stale data can be refreshed based on policy.
- In-flight requests can be cancelled.

Note: `staleTime` controls freshness; it does not mean the data is guaranteed to remain current.

## **12. How do you handle navigation blocking?**

Suppose a user is editing a banking application form and accidentally navigates away without saving.

You can use `useBlocker()` in Data or Framework Mode.

```javascript
import { useBlocker } from "react-router";

function EditProfile() {
  const [isDirty, setIsDirty] = useState(false);

  const blocker = useBlocker(isDirty);

  return (
    <>
      <input
        onChange={() => setIsDirty(true)}
        placeholder="Enter name"
      />

      {blocker.state === "blocked" && (
        <div>
          <p>You have unsaved changes.</p>

          <button onClick={() => blocker.proceed()}>
            Leave page
          </button>

          <button onClick={() => blocker.reset()}>
            Stay here
          </button>
        </div>
      )}
    </>
  );
}
```

| Method              | Purpose                      |
| ------------------- | ---------------------------- |
| `blocker.state`     | Checks navigation status     |
| `blocker.proceed()` | Continues blocked navigation |
| `blocker.reset()`   | Cancels blocked navigation   |

**Interview point:** `useBlocker` handles client-side navigation. It does not automatically prevent browser tab closure or refresh. For that, consider `beforeunload` with appropriate browser limitations.

## **13. How do you pass data between routes?**

There are several ways.

**A. URL parameters**

```javascript
navigate("/users/101");
```

Read:

```javascript
const { userId } = useParams();
```

**B. Query parameters**

```javascript
navigate("/users?status=active");
```

Read:

```javascript
const [params] = useSearchParams();
const status = params.get("status");
```

**C. Navigation state**

```javascript
navigate("/confirmation", {
  state: {
    bookingId: 101
  }
});
```

Read:

```javascript
const location = useLocation();
const bookingId = location.state?.bookingId;
```

**D. Context or global state**

Use Context, Redux Toolkit or Zustand for shared application state.

| Method                | Best use case                |
| --------------------- | ---------------------------- |
| URL params            | Resource identifiers         |
| Query params          | Filters and pagination       |
| Navigation state      | Temporary navigation context |
| Context/Redux/Zustand | Shared application state     |
| Loader data           | Route-specific server data   |

**Senior-level point:** Do not pass sensitive information, such as authentication tokens or financial secrets, through URLs or navigation state.

## **14. How do you implement a 404 page?**

Use a wildcard route (`*`) to catch unmatched URLs.

```javascript
import { Routes, Route } from "react-router";

function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>The requested page does not exist.</p>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
```

For Data Mode:

```javascript
const router = createBrowserRouter([
  {
    path: "/",
    Component: Home
  },
  {
    path: "*",
    Component: NotFound
  }
]);
```

**Real-world consideration:** Configure the web server to serve the React application's entry HTML for valid client-side routes. For server-rendered applications, return an actual HTTP 404 status where appropriate.

## **15. How would you design routing for a large banking application?**

This is the most important architecture question for a senior React interview.

### **Suggested architecture**

```plaintext
src/
│
├── app/
│   ├── router.jsx
│   ├── providers/
│   │   ├── AuthProvider.jsx
│   │   └── QueryProvider.jsx
│   │
│   └── layouts/
│       ├── PublicLayout.jsx
│       ├── DashboardLayout.jsx
│       └── AdminLayout.jsx
│
├── features/
│   ├── auth/
│   │   ├── Login.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── accounts/
│   │   ├── AccountList.jsx
│   │   └── AccountDetails.jsx
│   │
│   ├── transactions/
│   │   ├── TransactionList.jsx
│   │   └── TransactionDetails.jsx
│   │
│   ├── investments/
│   │   ├── Portfolio.jsx
│   │   └── InvestmentReports.jsx
│   │
│   └── admin/
│       └── AdminDashboard.jsx
│
├── services/
│   └── apiClient.js
│
└── shared/
    ├── components/
    └── hooks/
```

### **Route configuration example**

```javascript
import {
  createBrowserRouter,
  Navigate
} from "react-router";

const router = createBrowserRouter([
  {
    path: "/login",
    lazy: () => import("../features/auth/Login")
  },
  {
    path: "/",
    Component: ProtectedLayout,
    children: [
      {
        Component: DashboardLayout,
        children: [
          {
            index: true,
            lazy: () => import("../features/dashboard/Home")
          },
          {
            path: "accounts",
            lazy: () => import("../features/accounts/AccountList")
          },
          {
            path: "accounts/:accountId",
            lazy: () => import("../features/accounts/AccountDetails")
          },
          {
            path: "transactions",
            lazy: () => import("../features/transactions/TransactionList")
          },
          {
            path: "investments",
            lazy: () => import("../features/investments/Portfolio")
          }
        ]
      },
      {
        path: "admin",
        Component: AdminRoute,
        children: [
          {
            index: true,
            lazy: () => import("../features/admin/AdminDashboard")
          }
        ]
      }
    ]
  },
  {
    path: "*",
    lazy: () => import("../shared/NotFound")
  }
]);
```

This illustrates a route structure; in a production implementation, each lazy-loaded module must export the expected route properties, and authentication and authorization must be fully implemented.

### **Senior-level architecture decisions**

| Requirement       | Solution                                |
| ----------------- | --------------------------------------- |
| Authentication    | Auth provider and protected layouts     |
| Role-based access | Permission-based route guards           |
| Shared layout     | Nested routes and Outlet                |
| Large modules     | Lazy loading                            |
| API caching       | TanStack Query                          |
| Route data        | Loaders and actions                     |
| Error handling    | Route error boundaries                  |
| Unsaved changes   | useBlocker                              |
| Deep linking      | BrowserRouter and server fallback       |
| Monitoring        | Error tracking and navigation analytics |

# **Final interview revision**

These are the most important concepts to remember:

| Question                    | Key answer                   |
| --------------------------- | ---------------------------- |
| BrowserRouter vs HashRouter | History API vs URL hash      |
| Link vs useNavigate         | Declarative vs programmatic  |
| Nested routes               | Parent-child route structure |
| Outlet                      | Renders child route          |
| Protected routes            | Authentication check         |
| Role-based routing          | Permission check             |
| useParams                   | Dynamic path values          |
| useSearchParams             | Query string values          |
| Loader                      | Fetch route data             |
| Action                      | Handle mutations             |
| Error boundary              | Handle route errors          |
| Lazy loading                | Load components on demand    |
| API optimization            | Caching and cancellation     |
| Navigation blocking         | useBlocker                   |
| 404                         | Wildcard route               |
| Enterprise routing          | Feature-based architecture   |

## **Test your senior-level understanding**

**React Router quiz**

0/4 answered

**1. A user opens /accounts/101?status=active. Which hooks would you use?**

useParams only

useSearchParams only

Both useParams and useSearchParams

**2. A user edits a form and tries to navigate away. Which API helps block internal navigation?**

useNavigate

useBlocker

useParams

**3. You want to reuse transaction data when navigating back to a page. What is a good approach?**

Fetch in every component

Use a caching solution such as TanStack Query

Use navigation state for all API data

**4. Where should banking API permissions be enforced?**

Only in React route guards

Only by hiding buttons

On the backend, with frontend checks for UX

Submit answers

# **30 Real-World React Router Scenario-Based Interview Questions**

These are designed for **senior React developer interviews (8+ years experience)**. They focus on practical problems you may face in banking, insurance, e-commerce and enterprise applications.

## **1. Authentication and authorization scenarios**

**1. Login redirect**

A user opens `/dashboard/transactions` without logging in. Your application redirects them to `/login`. After successful login, how do you redirect them to their originally requested page instead of the dashboard?

*Expected concepts:* `Navigate`, `useLocation`, `useNavigate`, navigation state, redirect validation.

**2. Session expiration**

A user is working on a banking dashboard. Their session expires while they are viewing transactions. How do you automatically redirect them to login and preserve the intended destination?

*Expected concepts:* API interceptors, authentication context, session management, route protection.

**3. Role-based access**

Your application has ADMIN, MANAGER and CUSTOMER roles. All three use `/dashboard`, but each should see different pages and features. How would you design the routing?

*Expected concepts:* Nested routes, permission-based routing, reusable guards.

**4. Permission changes**

An administrator removes a user's permission while the user is already logged in. How do you prevent access to previously available routes?

*Expected concepts:* Permission refresh, authorization checks, backend enforcement.

**5. Multiple authentication layouts**

Your application has public pages, customer pages and admin pages. Each has a different header and sidebar. How would you organize routes without duplicating layouts?

*Expected concepts:* Nested routes, layout components, `Outlet`.

## **2. Navigation and URL scenarios**

**6. Dynamic account details**

You have URLs such as `/accounts/101`, `/accounts/102` and `/accounts/103`. How do you reuse one component to display different account details?

*Expected concepts:* `useParams`, loaders, reusable components.

**7. Search filters in URL**

A transaction page has filters for date, transaction type, amount and status. How do you keep filters in the URL so users can share or bookmark the filtered page?

*Expected concepts:* `useSearchParams`, URL serialization, state synchronization.

**8. Browser back navigation**

A user applies multiple filters and navigates through pages. When they press the browser Back button, the previous filter and pagination state should be restored. How would you implement this?

*Expected concepts:* History API, query parameters, navigation history.

**9. Prevent duplicate navigation**

A user clicks the payment confirmation button multiple times. How would you prevent duplicate submissions and accidental repeated navigation?

*Expected concepts:* Pending state, disabled buttons, idempotency keys, navigation control.

**10. Open external and internal routes**

Your application has internal routes and external payment gateway URLs. How would you handle both correctly?

*Expected concepts:* `Link`, `useNavigate`, regular external anchors, security validation.

## **3. Nested routes and layout scenarios**

**11. Persistent sidebar**

Your banking dashboard contains Accounts, Transactions, Investments and Reports. The sidebar should remain visible while users switch between these pages. How would you implement it?

*Expected concepts:* Nested routes, `Outlet`, shared layout.

**12. Multi-step onboarding**

A customer onboarding process has these steps:

- Personal details
- Employment details
- Address
- Document upload
- Review and submit

How would you design routing so users can navigate between steps while preserving their form data?

*Expected concepts:* Nested routes, shared state, Context or form state, validation, navigation guards.

**13. Conditional nested routes**

An insurance application displays additional routes based on the selected insurance product. How would you dynamically configure the available route structure?

*Expected concepts:* Route configuration, feature flags, permission checks.

**14. Breadcrumb navigation**

Your application has nested routes:

```plaintext
/dashboard
/dashboard/accounts
/dashboard/accounts/101
/dashboard/accounts/101/transactions
```

How would you generate breadcrumbs dynamically?

*Expected concepts:* `useMatches`, route handles, nested route metadata.

**15. Layout-specific error handling**

If the Reports section crashes, you want to display an error message inside the Reports layout without crashing the entire application. How would you implement this?

*Expected concepts:* Route error boundaries, nested error handling, fallback UI.

## **4. Loaders, actions and API scenarios**

**16. Avoid duplicate API requests**

The dashboard and account summary components both need account information. How would you prevent unnecessary repeated API calls?

*Expected concepts:* TanStack Query, caching, shared data fetching, route loaders.

**17. Cancel API requests**

A user navigates from `/accounts/101` to `/accounts/102` before the first API request completes. How would you prevent the old response from updating the wrong page?

*Expected concepts:* `request.signal`, AbortController, request cancellation.

**18. Parallel API calls**

A dashboard needs customer details, account balances, recent transactions and investment information. How would you fetch all these efficiently?

*Expected concepts:* `Promise.all`, parallel loaders, query caching, partial error handling.

**19. Dependent API requests**

You need to fetch account details first and then transaction history based on the returned account ID. How would you structure this flow?

*Expected concepts:* Loader orchestration, dependent queries, error handling.

**20. Data revalidation**

A user updates their profile. The profile page and dashboard header should display the latest information. How would you update the data without refreshing the entire application?

*Expected concepts:* Actions, loader revalidation, `useRevalidator`, query cache invalidation.

## **5. Advanced routing and performance scenarios**

**21. Lazy-loaded modules**

Your application has 50 modules. The initial JavaScript bundle is too large. How would you implement route-based code splitting?

*Expected concepts:* Dynamic imports, route lazy loading, React.lazy, Suspense.

**22. Unsaved form changes**

A user modifies an insurance application and clicks another menu item without saving. How do you show a confirmation dialog before navigation?

*Expected concepts:* `useBlocker`, dirty state, proceed/reset.

**23. 404 versus unauthorized**

A user opens `/admin/reports`, but they do not have admin permission. Another user opens `/unknown-page`. How would you distinguish these cases?

*Expected concepts:* 401/403 handling, 404 routes, authorization guards.

**24. Multiple browser tabs**

A user logs out in one browser tab. How would you synchronize the logout across other tabs?

*Expected concepts:* `BroadcastChannel`, storage events, shared authentication state, backend session invalidation.

**25. Slow navigation**

Your transaction page takes several seconds to load. How would you provide a better user experience during navigation?

*Expected concepts:* `useNavigation`, pending UI, skeleton loading, deferred or streaming data where supported.

## **6. Enterprise-level architecture scenarios**

**26. Micro-frontend routing**

Your banking application has separate teams managing Accounts, Investments and Payments. Each module is independently deployed. How would you manage routing across these modules?

*Expected concepts:* Micro-frontends, route ownership, Module Federation, shared authentication.

**27. Feature flags**

You want to release a new investment module only to selected customers. How would you control route availability?

*Expected concepts:* Feature flags, route guards, configuration-driven routing, backend permissions.

**28. Deep linking**

A customer receives an email containing a link to a particular transaction. How do you ensure the application opens that exact transaction after login?

*Expected concepts:* Dynamic routes, authentication redirect, URL preservation.

**29. Payment workflow**

A user initiates a payment, moves to an external payment gateway and returns to your application. How would you handle success, failure, cancellation and refresh scenarios?

*Expected concepts:* Route state, backend payment verification, transaction IDs, idempotency, secure callback handling.

**30. Large-scale route management**

Your application has 100+ routes across 10 business modules. How would you organize route configuration to avoid one huge router file?

*Expected concepts:* Feature-based route modules, lazy loading, route metadata, shared layouts, centralized permission utilities.

## **Practical coding challenges**

These five scenarios are particularly useful for coding-round preparation.

**Challenge 1 – Preserve requested URL**

Senior

**Problem:** User opens `/accounts/101/transactions?page=2`. They are redirected to login. After login, redirect them to the exact original URL.

<details><summary>Show Expected Output</summary>


```plaintext
/login
   ↓
Successful login
   ↓
/accounts/101/transactions?page=2
```

Topics: useLocation, useNavigate, Navigate, URL validation.

**Challenge 2 – Multi-step form routing**

Create a four-step onboarding flow. Users should not access Step 3 until Step 2 is completed. Preserve entered data when navigating backward.

Topics: Nested routes, Context, form state, navigation guards.

**Challenge 3 – Permission-based dynamic menu**

Build a sidebar where ADMIN sees all menus, MANAGER sees Accounts and Reports, and CUSTOMER sees Accounts only.

Topics: Route configuration, permission mapping, reusable components.

**Challenge 4 – Transaction search**

Implement search, date filters, sorting and pagination. Every filter must be reflected in the URL and survive page refresh.

Topics: useSearchParams, API integration, query caching.

**Challenge 5 – Payment navigation**

Implement a payment flow with loading, success, failure and cancellation pages. Prevent duplicate payment submissions and verify final payment status with the backend.

Topics: Actions, loaders, navigation, idempotency, error handling.


</details>

## **Let's practise: Senior React Router interview**

I'll give you one real-world scenario at a time. You answer as you would in an interview, and I'll review your solution, identify missing concepts and provide an improved senior-level answer.

Scenario 1 · Authentication

**A user opens a protected URL:**

```plaintext
/dashboard/accounts/101/transactions?page=3
```

The user is not authenticated.

After successful login, they must return to the exact same URL, including query parameters.

**How would you implement this in React Router?**

Submit answerShow hint
