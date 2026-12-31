# **5. React Architecture & Application Design**

## **17. How would you structure a large-scale React application?**

I prefer a feature-based architecture because it keeps related components, hooks, API services and business logic together.

### **Example folder structure**

```plaintext
src/
│
├── app/
│   ├── App.jsx
│   ├── router.jsx
│   ├── providers/
│   └── store/
│
├── components/
│   ├── Button/
│   ├── Modal/
│   ├── DataTable/
│   └── Form/
│
├── features/
│   ├── authentication/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── pages/
│   │
│   ├── dashboard/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── pages/
│   │
│   ├── transactions/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── pages/
│   │
│   └── investments/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       └── pages/
│
├── hooks/
├── services/
├── utils/
├── types/
└── styles/
```

### **Architectural responsibilities**

| Layer      | Responsibility                    |
| ---------- | --------------------------------- |
| Components | Reusable presentation             |
| Features   | Business functionality            |
| Hooks      | Reusable React behavior           |
| Services   | API communication                 |
| Store      | Shared client state               |
| Utils      | Generic helper functions          |
| App        | Routing and application providers |

### **Architecture principles**

- Separate business logic from presentation.
- Avoid circular dependencies.
- Keep feature ownership clear.
- Reuse components where behavior is genuinely shared.
- Centralize API configuration.
- Use TypeScript for reliable contracts.
- Add tests at appropriate boundaries.
- Avoid creating abstractions without a real need.

**Senior-level point:** A folder structure alone doesn't create good architecture. Enforce clear dependency boundaries and keep business logic independent of UI implementation where practical.

## **18. What are Error Boundaries, and what limitations do they have?**

Error Boundaries are React components that catch rendering errors in their descendant component tree and display a fallback UI.

### **Example**

```javascript
import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Component error:", error);
    console.error("Component stack:", errorInfo.componentStack);

    // Send diagnostic information to monitoring.
  }

  render() {
    if (this.state.hasError) {
      return <div role="alert">Something went wrong.</div>;
    }

    return this.props.children;
  }
}
```

Usage:

```javascript
<ErrorBoundary>
  <Dashboard />
</ErrorBoundary>
```

### **What can Error Boundaries catch?**

- Errors during descendant rendering.
- Errors in descendant lifecycle methods.
- Errors in descendant constructors.

### **What do they not catch?**

- Event handler errors.
- Errors in asynchronous callbacks or timers.
- Errors in server-side rendering.
- Errors thrown by the boundary itself.

Modern React also supports error handling with `try`/`catch` around ordinary JavaScript logic, but that does not replace Error Boundaries for render-tree failures.

### **Senior-level architecture**

Use boundaries at meaningful feature boundaries:

```plaintext
Application
  |
  +-- Global Error Boundary
  |
  +-- Dashboard Boundary
  |      |
  |      +-- Portfolio Widget
  |      +-- Transaction Widget
  |
  +-- Reports Boundary
         |
         +-- Reports Page
```

This allows one failing dashboard widget or feature to have an isolated fallback rather than taking down the entire application.

## **19. How would you implement authentication and protected routes?**

I separate authentication from authorization.

- Authentication: Who is the user?
- Authorization: What is the user allowed to access?

### **Typical flow**

```plaintext
User Login
    |
    v
Backend validates credentials
    |
    v
Backend issues session / tokens
    |
    v
Frontend obtains authenticated state
    |
    v
Protected route checks access
    |
    v
Authorized page
```

### **React Router example**

```javascript
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Checking authentication...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
```

Router:

```javascript
const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/transactions",
        element: <Transactions />,
      },
    ],
  },
]);
```

### **Production security considerations**

- The backend must authorize every protected API request.
- A hidden frontend route is not a security boundary.
- Prefer secure, HttpOnly, appropriately configured cookies for refresh/session credentials where suitable.
- Protect cookie-based state-changing requests against CSRF.
- Validate access tokens on the server.
- Handle expiration and refresh races.
- Avoid exposing sensitive tokens in logs or URLs.
- Enforce permissions at the resource level.

**Senior-level question: What happens if a user changes their role in the backend while their frontend session is active?**

The backend must enforce the latest authorization policy. The frontend should refresh or invalidate its displayed permissions as appropriate, but it must never be trusted as the authorization authority.

## **20. What is Microfrontend architecture, and how can React support it?**

Microfrontends apply the idea of microservices to frontend development.

Instead of one large frontend application, the UI is divided into independently developed and potentially independently deployed frontend applications.

### **Example**

**Shell / Host Application**

Navigation · Authentication · Shared layout

**Dashboard App**

React

**Portfolio App**

React

**Transactions App**

React

**Reports App**

React

### **How can React implement microfrontends?**

Common approaches:

1. Module Federation.
2. Independent applications integrated through routing.
3. Web Components.
4. Build-time package composition.
5. iframe-based isolation for specific use cases.

### **Module Federation example**

A simplified conceptual configuration:

```javascript
// Host application
new ModuleFederationPlugin({
  name: "host",
  remotes: {
    portfolio: "portfolio@http://localhost:3001/remoteEntry.js",
  },
  shared: ["react", "react-dom"],
});
```

The host can load a remote module:

```javascript
const Portfolio = React.lazy(() => import("portfolio/Portfolio"));
```

The exact configuration depends on the bundler and Module Federation implementation.

### **Advantages**

- Independent team ownership.
- Independent deployment.
- Separate feature development.
- Potentially independent scaling of development teams.

### **Challenges**

- Shared dependency/version management.
- Authentication consistency.
- Cross-application communication.
- Routing coordination.
- Styling conflicts.
- Performance and duplicated JavaScript.
- Testing and deployment complexity.

**When would you choose it?**

When multiple teams own clearly separated frontend domains and independent deployment provides meaningful value.

I wouldn't introduce microfrontends into a small application just to make its architecture appear more advanced.

