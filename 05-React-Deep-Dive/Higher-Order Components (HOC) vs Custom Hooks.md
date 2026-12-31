# **Higher-Order Components (HOC) vs Custom Hooks – Which approach would you choose?**

**My preference is custom hooks for sharing reusable logic in modern React applications.** However, HOCs are still useful when we need to enhance or wrap components without changing their implementation.

Let's compare both from a senior React developer perspective.

## **1. What is a Higher-Order Component?**

A Higher-Order Component is a function that takes a component and returns an enhanced component.

```javascript
function withLoading(Component) {
  return function EnhancedComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <h2>Loading...</h2>;
    }

    return <Component {...props} />;
  };
}

// Normal component
function UserList({ users }) {
  return users.map((user) => <div key={user.id}>{user.name}</div>);
}

// Enhanced component
const UserListWithLoading = withLoading(UserList);
```

Usage:

```javascript
<UserListWithLoading isLoading={loading} users={users} />
```

The HOC adds functionality without modifying the original component.

## **2. What is a Custom Hook?**

A custom hook extracts reusable stateful logic into a function.

```javascript
function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then(setUsers)
      .finally(() => setLoading(false));
  }, []);

  return { users, loading };
}
```

Usage:

```javascript
function UserList() {
  const { users, loading } = useUsers();

  if (loading) return <h2>Loading...</h2>;

  return users.map((user) => <div key={user.id}>{user.name}</div>);
}
```

The hook shares logic, while the component controls rendering.

## **3. HOC vs Custom Hook**

| Feature                 | HOC                    | Custom Hook        |
| ----------------------- | ---------------------- | ------------------ |
| Purpose                 | Enhance components     | Reuse logic        |
| Returns                 | New component          | Values/functions   |
| Code reuse              | Yes                    | Yes                |
| Adds component nesting  | Yes                    | No                 |
| Lifecycle logic         | Possible               | Natural fit        |
| State sharing           | Through props/wrapping | Through hook logic |
| Composition             | Can become complex     | Usually simpler    |
| Debugging               | Wrapper hierarchy      | Easier to trace    |
| Props collision         | Possible               | Generally avoided  |
| Modern React preference | Less common            | Preferred          |

## **4. Real-world scenario: Authentication**

Suppose multiple components need authentication information.

### **Approach A: HOC**

```javascript
function withAuth(Component) {
  return function ProtectedComponent(props) {
    const isAuthenticated = useAuthStatus();

    if (!isAuthenticated) {
      return <Navigate to="/login" />;
    }

    return <Component {...props} />;
  };
}

export default withAuth(Dashboard);
```

### **Approach B: Custom Hook**

```javascript
function useAuth() {
  const { user, loading } = useAuthContext();

  return {
    user,
    loading,
    isAuthenticated: Boolean(user),
  };
}
```

Usage:

```javascript
function Dashboard() {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) return <p>Loading...</p>;

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return <h1>Welcome {user.name}</h1>;
}
```

For route-level protection, I would generally use a protected route component, with authentication logic exposed through a custom hook.

**Important:** Frontend authentication checks are for user experience. Backend APIs must independently enforce authorization.

## **5. When would you still use HOCs?**

HOCs remain useful when:

1. Integrating older React applications.
2. Enhancing third-party components.
3. Applying a common wrapper or rendering policy.
4. Working with libraries that expose HOC-based APIs.
5. Adding cross-cutting component behavior without modifying existing components.

For example:

```javascript
const EnhancedTable = withErrorBoundary(withLoading(Table));
```

However, excessive HOC composition can make debugging and prop tracing difficult.

## **6. Can we use both together?**

Absolutely.

A HOC can internally use a custom hook.

```javascript
function withUser(Component) {
  return function WrappedComponent(props) {
    const user = useUser();

    return <Component {...props} user={user} />;
  };
}
```

This combines reusable logic with component enhancement.

## **7. Senior-level interview answer**

If an interviewer asks, "Which approach would you follow?", I would answer:

> In modern React applications, I prefer custom hooks for sharing reusable stateful logic because they avoid unnecessary component nesting and make logic composition easier.
>
> For example, authentication, API fetching, WebSocket connections, and browser event handling are good candidates for custom hooks.
>
> I would still use HOCs when I need to enhance existing components, integrate legacy code, or work with libraries that follow the HOC pattern.
>
> I don't consider HOCs obsolete, but custom hooks are generally my first choice for reusable React logic.

## **8. Important follow-up interview questions**

1. Can custom hooks share state between components?
2. What is the difference between sharing logic and sharing state?
3. Can we use hooks inside HOCs?
4. What are wrapper hell and prop collision problems?
5. Can a custom hook return JSX?
6. Can HOCs access component lifecycle methods?
7. Can we replace every HOC with a custom hook?
8. How do you implement `withAuth` using a custom hook?
9. What is the difference between Context API and custom hooks?
10. How would you design a reusable permission-based component?

**Remember:** Custom hooks share logic, not automatically the same state instance. Each component calling a custom hook gets its own hook state unless the hook uses a shared store, Context, or another external state mechanism.

# **HOC vs Custom Hooks – 10 Senior React Interview Questions**

## **1. Can custom hooks share state between components?**

**No, not automatically. Custom hooks share logic, not state instances.**

Each component calling a custom hook gets its own independent state.

```javascript
function useCounter() {
  const [count, setCount] = useState(0);

  return { count, setCount };
}

function ComponentA() {
  const { count, setCount } = useCounter();

  return <button onClick={() => setCount((c) => c + 1)}>A: {count}</button>;
}

function ComponentB() {
  const { count, setCount } = useCounter();

  return <button onClick={() => setCount((c) => c + 1)}>B: {count}</button>;
}
```

Here:

- Component A has its own counter.
- Component B has its own counter.
- Updating A doesn't update B.

**How can we share state?**

Use Context API with a custom hook.

```javascript
const CounterContext = createContext(null);

function CounterProvider({ children }) {
  const [count, setCount] = useState(0);

  return (
    <CounterContext.Provider value={{ count, setCount }}>
      {children}
    </CounterContext.Provider>
  );
}

function useCounter() {
  return useContext(CounterContext);
}
```

Now all components under `CounterProvider` share the same state.

## **2. Difference between sharing logic and sharing state?**

| Sharing logic                             | Sharing state                              |
| ----------------------------------------- | ------------------------------------------ |
| Reuse implementation                      | Reuse the same data instance               |
| Custom hooks                              | Context, Redux, Zustand, external store    |
| Each component can have independent state | Multiple components observe the same state |
| Example: `useCounter()`                   | Example: shared shopping cart              |

Example:

**Sharing logic**

```javascript
const { count, increment } = useCounter();
```

Each component gets its own counter.

**Sharing state**

```javascript
const { cart, addToCart } = useCartContext();
```

Multiple components access the same cart.

Senior interview point: A custom hook can encapsulate access to shared state, but the shared state must live somewhere common.

## **3. Can we use hooks inside HOCs?**

**Yes.** An HOC returns a React component, and that component can use hooks.

```javascript
function withAuth(Component) {
  return function AuthenticatedComponent(props) {
    const { user, loading } = useAuth();

    if (loading) {
      return <p>Loading...</p>;
    }

    if (!user) {
      return <Navigate to="/login" />;
    }

    return <Component {...props} user={user} />;
  };
}
```

Important rules:

- Call hooks only inside React function components or custom hooks.
- Don't call hooks directly inside the HOC factory.
- Don't call hooks conditionally.
- Keep hooks at the top level of the returned component.

Incorrect:

```javascript
function withAuth(Component) {
  const user = useAuth(); // Incorrect

  return function Wrapped(props) {
    return <Component {...props} user={user} />;
  };
}
```

## **4. What are wrapper hell and prop collision problems?**

### **A. Wrapper hell**

When multiple HOCs wrap a component, the component tree becomes deeply nested.

```javascript
export default withAuth(withLoading(withTheme(withPermissions(Dashboard))));
```

Problems:

- Difficult debugging.
- Complex component hierarchy.
- Harder React DevTools inspection.
- Difficult prop tracing.

Custom hooks can reduce unnecessary wrapper components.

### **B. Prop collision**

Two HOCs may provide the same prop name.

```javascript
function withUser(Component) {
  return (props) => <Component {...props} user="Admin User" />;
}

function withTheme(Component) {
  return (props) => <Component {...props} user="Theme User" />;
}
```

Depending on composition order, one HOC can overwrite the other's `user` prop.

**Solutions:**

- Use distinct prop names.
- Define clear prop contracts.
- Prefer hooks when only logic reuse is required.

## **5. Can a custom hook return JSX?**

**Yes.** A custom hook can return JSX because JSX is simply a JavaScript expression.

```javascript
function useModal() {
  const [isOpen, setIsOpen] = useState(false);

  const Modal = () => {
    if (!isOpen) return null;

    return (
      <div className="modal">
        <h2>Modal Content</h2>
        <button onClick={() => setIsOpen(false)}>Close</button>
      </div>
    );
  };

  return {
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
    Modal,
  };
}
```

Usage:

```javascript
function App() {
  const { open, Modal } = useModal();

  return (
    <>
      <button onClick={open}>Open Modal</button>
      <Modal />
    </>
  );
}
```

However, generally prefer returning state, values, and functions from hooks rather than defining component types inside them.

A cleaner approach is:

```javascript
function useModal() {
  const [isOpen, setIsOpen] = useState(false);

  return {
    isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  };
}
```

Then keep the modal UI in a separate component.

## **6. Can HOCs access component lifecycle methods?**

HOCs cannot directly access the internal lifecycle methods of the component they wrap.

However, HOCs can:

1. Use their own lifecycle methods if implemented as class components.
2. Use hooks if implemented as function components.
3. Pass props and callbacks to the wrapped component.

Example:

```javascript
function withLogger(Component) {
  return function WrappedComponent(props) {
    useEffect(() => {
      console.log("Component mounted");

      return () => {
        console.log("Component unmounted");
      };
    }, []);

    return <Component {...props} />;
  };
}
```

The effect tracks the wrapper's lifecycle, not direct access to the wrapped component's internal lifecycle.

## **7. Can we replace every HOC with a custom hook?**

**No.**

Some HOCs enhance component rendering or control component composition. Custom hooks cannot directly replace every such use case.

| Requirement                      | Recommended approach        |
| -------------------------------- | --------------------------- |
| Reuse API fetching logic         | Custom hook                 |
| Reuse browser event listeners    | Custom hook                 |
| Reuse authentication logic       | Custom hook                 |
| Inject common component behavior | HOC or wrapper component    |
| Protect routes                   | Route wrapper + custom hook |
| Error boundary                   | Error Boundary component    |
| Share global state               | Context/store + custom hook |

For example, an Error Boundary is a React component-based mechanism. A custom hook cannot directly replace its error-catching behavior.

## **8. How do you implement&#x20;**`withAuth`**&#x20;using a custom hook?**

First create an authentication hook.

```javascript
function useAuth() {
  const { user, loading } = useAuthContext();

  return {
    user,
    loading,
    isAuthenticated: Boolean(user),
  };
}
```

Now create the HOC:

```javascript
function withAuth(Component) {
  return function ProtectedComponent(props) {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
      return <p>Checking authentication...</p>;
    }

    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }

    return <Component {...props} />;
  };
}
```

Usage:

```javascript
const ProtectedDashboard = withAuth(Dashboard);
```

For modern React Router applications, I would generally prefer a protected route using an `Outlet`.

```javascript
function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <p>Loading...</p>;

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
```

```javascript
const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
    ],
  },
]);
```

Remember: the backend must independently verify permissions. A protected React route is not a security boundary.

## **9. Difference between Context API and custom hooks?**

These concepts solve different problems.

| Context API                           | Custom Hook                                   |
| ------------------------------------- | --------------------------------------------- |
| Provides values to descendants        | Encapsulates reusable logic                   |
| Shares a common state instance        | Can have independent state per call           |
| Avoids prop drilling                  | Avoids duplicated logic                       |
| Uses Provider and Consumer/useContext | Uses React hooks                              |
| Can trigger consumer rerenders        | Rerender behavior depends on underlying state |

They work very well together.

Example:

```javascript
const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const value = {
    user,
    login: setUser,
    logout: () => setUser(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
```

Now any component can access shared authentication state through `useAuth()`.

**Senior-level consideration:** For frequently changing global state, consider splitting contexts or using a selector-based external store to avoid unnecessary rerenders.

## **10. How would you design a reusable permission-based component?**

Imagine a wealth-management application with permissions such as:

```javascript
const permissions = [
  "portfolio:read",
  "transfer:create",
  "transfer:approve",
  "customer:read",
  "document:download",
];
```

We want to conditionally render UI based on permissions.

### **Step 1: Create permission hook**

```javascript
function usePermission() {
  const { permissions } = useAuth();

  const hasPermission = (permission) => {
    return permissions.includes(permission);
  };

  const hasAnyPermission = (required) => {
    return required.some(hasPermission);
  };

  const hasAllPermissions = (required) => {
    return required.every(hasPermission);
  };

  return {
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
  };
}
```

### **Step 2: Create reusable component**

```javascript
function PermissionGuard({
  permission,
  anyOf,
  allOf,
  children,
  fallback = null,
}) {
  const { hasPermission, hasAnyPermission, hasAllPermissions } =
    usePermission();

  let allowed = true;

  if (permission) {
    allowed = hasPermission(permission);
  }

  if (anyOf) {
    allowed = allowed && hasAnyPermission(anyOf);
  }

  if (allOf) {
    allowed = allowed && hasAllPermissions(allOf);
  }

  return allowed ? children : fallback;
}
```

### **Step 3: Use it in the application**

```javascript
function TransferDashboard() {
  return (
    <>
      <h1>Transfer Dashboard</h1>

      <PermissionGuard permission="transfer:create">
        <button>Create Transfer</button>
      </PermissionGuard>

      <PermissionGuard permission="transfer:approve">
        <button>Approve Transfer</button>
      </PermissionGuard>

      <PermissionGuard allOf={["portfolio:read", "document:download"]}>
        <button>Download Portfolio Report</button>
      </PermissionGuard>
    </>
  );
}
```

For a multi-tenant financial application, the permission context must represent the currently selected, server-validated tenant membership. Refresh it when tenant membership or permissions change.

**Important:** This component controls visibility, not security. Every API operation must repeat authorization on the backend, including resource ownership and tenant checks.

## **Final interview revision**

| Question                      | Key takeaway                                                   |
| ----------------------------- | -------------------------------------------------------------- |
| Can custom hooks share state? | Not automatically; they share logic.                           |
| Logic vs state?               | Reuse implementation vs reuse one state instance.              |
| Hooks inside HOCs?            | Yes, inside the returned component.                            |
| Wrapper hell?                 | Excessive nested component wrappers.                           |
| Prop collision?               | Multiple HOCs overwrite the same prop.                         |
| Hook returns JSX?             | Yes, but usually return values and functions.                  |
| HOC lifecycle access?         | Only its own lifecycle, not the wrapped component's internals. |
| Replace every HOC?            | No.                                                            |
| `withAuth`?                   | HOC can consume an authentication hook.                        |
| Context vs hooks?             | Context shares values; hooks encapsulate logic.                |
| Permission component?         | Reusable UI guard plus backend authorization.                  |

## **My senior React design preference**

For a large financial dashboard, I would use:

- **Custom hooks:** `useAuth`, `usePermission`, `usePortfolio`, `useWebSocket`.
- **Context:** Shared authentication and tenant-selection state.
- **Reusable components:** `PermissionGuard`, `ProtectedRoute`, `Modal`, `DataTable`.
- **HOCs:** Primarily for legacy integrations or component enhancement.
- **Backend:** Authoritative authentication, tenant isolation, and permission enforcement.

The key distinction to remember in interviews: **Hooks reuse behavior, Context shares state, and components control rendering.**
