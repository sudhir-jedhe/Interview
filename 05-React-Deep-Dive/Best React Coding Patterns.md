# **Best React Coding Patterns (Senior Developer Interview)**

For a senior React developer, the best approach is to write code that is **reusable, maintainable, testable, scalable, and easy to understand**.

Here are 12 important React coding patterns with practical examples.

## **1. Component Composition Pattern**

Build complex UI using smaller reusable components instead of creating one large component.

```javascript
function Dashboard() {
  return (
    <DashboardLayout>
      <Header />
      <Sidebar />
      <MainContent />
    </DashboardLayout>
  );
}
```

**Use case:** Banking dashboard, admin portal, wealth management application.

## **2. Custom Hooks Pattern**

Extract reusable business logic from components.

```javascript
function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);

      try {
        const response = await fetch("/api/users");
        if (!response.ok) throw new Error("Failed to fetch users");

        setUsers(await response.json());
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  return { users, loading };
}
```

Usage:

```javascript
function UserList() {
  const { users, loading } = useUsers();

  if (loading) return <p>Loading...</p>;

  return users.map(user => (
    <p key={user.id}>{user.name}</p>
  ));
}
```

**Use case:** Reusing API logic across multiple components.

*Production consideration:* Also handle errors and cancel requests when the component unmounts.

## **3. Container and Presentational Pattern**

Separate business logic from UI rendering.

```javascript
// Container
function UserContainer() {
  const users = useUsers();

  return <UserList users={users} />;
}

// Presentational
function UserList({ users }) {
  return users.map(user => (
    <p key={user.id}>{user.name}</p>
  ));
}
```

**Use case:** Large applications where UI and business logic need independent testing.

## **4. Compound Components Pattern**

Multiple components work together through shared context.

```javascript
const TabsContext = createContext(null);

function Tabs({ children }) {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </TabsContext.Provider>
  );
}

function Tab({ id, children }) {
  const { setActiveTab } = useContext(TabsContext);

  return (
    <button onClick={() => setActiveTab(id)}>
      {children}
    </button>
  );
}

function TabPanel({ id, children }) {
  const { activeTab } = useContext(TabsContext);

  return activeTab === id ? children : null;
}
```

Usage:

```javascript
<Tabs>
  <Tab id="profile">Profile</Tab>
  <Tab id="settings">Settings</Tab>

  <TabPanel id="profile">Profile details</TabPanel>
  <TabPanel id="settings">Settings details</TabPanel>
</Tabs>
```

**Use case:** Tabs, dropdowns, accordions, menus.

## **5. Higher-Order Component (HOC) Pattern**

A function that takes a component and returns an enhanced component.

```javascript
function withPermission(Component) {
  return function ProtectedComponent({ hasAccess, ...props }) {
    if (!hasAccess) {
      return <p>Access denied</p>;
    }

    return <Component {...props} />;
  };
}

const ProtectedDashboard = withPermission(Dashboard);
```

**Use case:** Cross-cutting UI behavior such as permission checks or legacy component enhancement.

Note: Backend authorization is still required.

## **6. Render Props Pattern**

Pass a function as a prop to control what a component renders.

```javascript
function DataProvider({ render }) {
  const [count, setCount] = useState(0);

  return render(count, () => setCount(c => c + 1));
}
```

Usage:

```javascript
<DataProvider
  render={(count, increment) => (
    <button onClick={increment}>
      Count: {count}
    </button>
  )}
/>
```

**Use case:** Sharing reusable behavior with customizable rendering.

## **7. Provider Pattern**

Share application-wide data using Context.

```javascript
const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
```

Usage:

```javascript
function Profile() {
  const { user } = useContext(AuthContext);

  return <h2>{user?.name}</h2>;
}
```

**Use case:** Authentication, theme, language, application preferences.

## **8. State Reducer Pattern**

Centralize complex state transitions using `useReducer`.

```javascript
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];

    case "REMOVE":
      return state.filter(item => item.id !== action.payload);

    case "CLEAR":
      return [];

    default:
      return state;
  }
}

function Cart() {
  const [cart, dispatch] = useReducer(cartReducer, []);

  return (
    <button onClick={() =>
      dispatch({ type: "ADD", payload: { id: 1, name: "Laptop" } })
    }>
      Add to cart
    </button>
  );
}
```

**Use case:** Shopping carts, multi-step forms, complex workflows.

## **9. Controlled Component Pattern**

React controls the input value through state.

```javascript
function Login() {
  const [email, setEmail] = useState("");

  return (
    <input
      value={email}
      onChange={e => setEmail(e.target.value)}
      placeholder="Enter email"
    />
  );
}
```

**Use case:** Login forms, validation, dependent dropdowns.

## **10. Configuration-Driven UI Pattern**

Render components dynamically based on JSON configuration.

```javascript
const fields = [
  { type: "text", name: "firstName" },
  { type: "email", name: "email" },
  { type: "checkbox", name: "terms" }
];

const registry = {
  text: TextField,
  email: EmailField,
  checkbox: CheckboxField
};

function DynamicForm() {
  return fields.map(field => {
    const Component = registry[field.type];

    return Component
      ? <Component key={field.name} name={field.name} />
      : null;
  });
}
```

**Use case:** Dynamic forms, insurance applications, banking onboarding.

## **11. Error Boundary Pattern**

Catch rendering errors in child components and display fallback UI.

```javascript
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <h2>Something went wrong.</h2>;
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

**Use case:** Prevent an error in one dashboard section from crashing the entire application.

## **12. Lazy Loading Pattern**

Load components only when required.

```javascript
const Reports = React.lazy(
  () => import("./Reports")
);

function App() {
  return (
    <Suspense fallback={<p>Loading reports...</p>}>
      <Reports />
    </Suspense>
  );
}
```

**Use case:** Large applications with multiple routes and modules.

## **Which patterns should a senior React developer know best?**

| Pattern                 | Importance | Practical application  |
| ----------------------- | ---------- | ---------------------- |
| Component Composition   | Very high  | Reusable UI            |
| Custom Hooks            | Very high  | Reusable logic         |
| Provider                | Very high  | Global context         |
| Compound Components     | High       | Design systems         |
| Configuration-Driven UI | Very high  | Dynamic forms          |
| State Reducer           | Very high  | Complex workflows      |
| HOC                     | High       | Cross-cutting behavior |
| Render Props            | Medium     | Flexible components    |
| Error Boundary          | High       | Error handling         |
| Lazy Loading            | Very high  | Performance            |

## **Senior-level interview challenge**

Imagine you are developing a banking application with:

- Login and authentication.
- Role-based dashboard.
- Customer onboarding forms.
- Dynamic fields based on customer type.
- Dependent country, state and city dropdowns.
- Investment charts.
- API-driven data.
- Error handling and lazy-loaded modules.

**Question:** Which React coding patterns would you use, and why?

My recommendation: Master **Component Composition, Custom Hooks, Context/Provider, Compound Components, Reducer, Configuration-Driven UI, and Error Boundaries** first. These are particularly useful for senior-level React architecture discussions.
