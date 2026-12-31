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

*******************

Your 12 patterns cover a strong foundation for a Senior React Developer interview. However, I would make a few improvements to distinguish knowing React patterns from designing production-ready React architecture.

I'll review your examples, identify important corrections, and answer the banking application challenge.

1. Review of the 12 React patterns
Pattern Assessment Senior-level improvement
Component Composition Good Use composition instead of deeply nested conditional components.
Custom Hooks Improve Add error handling, cancellation and race-condition protection.
Container / Presentational Good Useful, but not mandatory for every component.
Compound Components Improve Add accessibility, validation and shared context safeguards.
HOC Good Preserve component names and static properties where needed.
Render Props Good Useful, although custom hooks often replace this pattern.
Provider Improve Avoid unnecessary context-wide re-renders.
State Reducer Good Use immutable updates and explicit action types.
Controlled Components Good Consider form libraries for large forms.
Configuration-Driven UI Improve Validate configuration and use a safe component registry.
Error Boundary Improve Add logging and recovery mechanisms.
Lazy Loading Good Apply at route and feature boundaries where appropriate.
2. Important corrections with code
A. Custom Hooks: handle errors and request cancellation
Your useUsers example does not handle API errors or prevent an outdated request from updating state.

A stronger implementation:
import { useEffect, useState } from "react";

function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/users", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        setUsers(data);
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

    fetchUsers();

    return () => controller.abort();
  }, []);

  return { users, loading, error };
}

Senior interview point: Request cancellation helps prevent outdated responses from affecting the UI. For complex applications, consider React Query (TanStack Query) or another server-state library for caching, retries, deduplication and request lifecycle management.
B. Provider Pattern: prevent unnecessary re-renders
Your original example:
<AuthContext.Provider value={{ user, setUser }}>
  {children}
</AuthContext.Provider>

Creates a new object every time the provider renders.

You can stabilize the value:
const value = useMemo(
  () => ({ user, setUser }),
  [user]
);

return (
  <AuthContext.Provider value={value}>
    {children}
  </AuthContext.Provider>
);

For larger applications, consider separating frequently changing state from less frequently changing actions or using a dedicated state-management solution.

Remember: React.memo does not prevent a component from re-rendering when its consumed context value changes.
C. Compound Components: validate context usage
Your tabs example works conceptually, but it lacks accessibility and protection against using Tab outside Tabs.

A context helper is useful:
const TabsContext = createContext(null);

function useTabs() {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error("Tabs must be used inside Tabs");
  }

  return context;
}

A production tabs implementation should also support:

- role="tablist", role="tab" and role="tabpanel".
- aria-selected and aria-controls.
- Arrow-key navigation.
- Focus management.
D. Configuration-Driven UI: add validation
Your component registry is a good approach.

However, never allow arbitrary JSON input to determine which React component can be rendered.

Use an explicit allowlisted registry:
const componentRegistry = {
  text: TextField,
  email: EmailField,
  checkbox: CheckboxField
};

function DynamicField({ field }) {
  const Component = componentRegistry[field.type];

  if (!Component) {
    return null;
  }

  return (
    <Component
      name={field.name}
      label={field.label}
    />
  );
}

For enterprise onboarding forms, also validate the configuration schema, required fields, field dependencies and authorization rules on the backend.
E. Error Boundary: understand its limitations
Your example is correct as a basic implementation.

However, Error Boundaries do not generally catch:

- Event handler errors.
- Asynchronous errors from setTimeout or promises.
- Server-side rendering errors in the same way as client-side boundaries.
- Errors thrown inside the boundary itself.
Use componentDidCatch for error reporting:
componentDidCatch(error, errorInfo) {
  console.error("Component error:", error, errorInfo);

  // Send sanitized error details to monitoring service.
}

For production applications, consider separate boundaries around independent dashboard modules rather than one global boundary alone.
3. Banking application: which patterns would I use?
This is the most important interview scenario.

I would not select just one pattern. I would combine patterns based on the responsibility of each module.
Banking application architecture
Application Shell

Routing · Authentication · Theme · Navigation

Authentication

Provider + Custom Hooks

Role-based Dashboard

Composition + Authorization

Customer Onboarding

Configuration-driven UI

Dependent Dropdowns

Custom Hooks + Reducer

Investment Charts

Composition + Lazy Loading

API Data

Custom Hooks + Server State

Shared Design System

Buttons · Inputs · Modals · Tables · Error Boundaries

Pattern selection by feature
Banking feature Pattern Reason
Login and authentication Provider + Custom Hooks Share authentication state and logic
Role-based dashboard Composition + HOC where useful Control UI visibility and compose modules
Customer onboarding Configuration-driven UI Render fields based on customer type
Country/state/city dropdowns Custom Hooks + Reducer Manage dependent asynchronous data
Investment charts Lazy Loading + Composition Load heavy chart modules when needed
API-driven data Custom Hooks + Server State Reuse data-fetching behavior
Global error handling Error Boundaries Isolate rendering failures
Multi-step application Reducer Manage complex transitions
Reusable tabs and accordions Compound Components Provide flexible component APIs
4. Deep dive: real-world dependent dropdown example
Suppose a banking application has:

- Country dropdown.
- State dropdown.
- City dropdown.
When the country changes, the state and city must reset. When the state changes, the city must reset.

This is a good example of combining a reducer and custom hooks.
import { useReducer, useEffect } from "react";

const initialState = {
  country: "",
  state: "",
  city: "",
  states: [],
  cities: [],
  loadingStates: false,
  loadingCities: false
};

function reducer(state, action) {
  switch (action.type) {
    case "COUNTRY_CHANGED":
      return {
        ...state,
        country: action.value,
        state: "",
        city: "",
        states: [],
        cities: []
      };

    case "STATES_LOADED":
      return {
        ...state,
        states: action.value,
        loadingStates: false
      };

    case "STATE_CHANGED":
      return {
        ...state,
        state: action.value,
        city: "",
        cities: []
      };

    case "CITIES_LOADED":
      return {
        ...state,
        cities: action.value,
        loadingCities: false
      };

    default:
      return state;
  }
}

Usage:
function LocationForm() {
  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  // Fetch states when country changes.
  useEffect(() => {
    if (!state.country) return;

    const controller = new AbortController();

    async function loadStates() {
      dispatch({ type: "STATES_LOADING" });

      try {
        const response = await fetch(
          `/api/states?country=${state.country}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to load states");
        }

        const data = await response.json();

        dispatch({
          type: "STATES_LOADED",
          value: data
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          dispatch({ type: "STATES_FAILED" });
        }
      }
    }

    loadStates();

    return () => controller.abort();
  }, [state.country]);

  return (
    <select
      value={state.country}
      onChange={e =>
        dispatch({
          type: "COUNTRY_CHANGED",
          value: e.target.value
        })
      }
    >
      <option value="">Select country</option>
      <option value="IN">India</option>
      <option value="US">USA</option>
    </select>
  );
}

This is an architectural illustration rather than a complete working form: the reducer still needs loading and failure cases, and the state and city dropdowns need to be rendered. A production implementation should also ensure that responses cannot overwrite newer selections.

Interview insight: The reducer owns state transitions; the effect manages the external API interaction. Keeping those responsibilities separate makes the workflow easier to test.
5. Five additional React patterns you should know
Your list is strong, but these are also important for senior interviews.
Pattern Purpose Real-world example
State Colocation Keep state close to where it is used Search input state
Provider Composition Split providers by responsibility Auth, theme, locale
Adapter Pattern Hide external library implementation API response transformation
Facade Pattern Simplify complex subsystems Centralized API service
Optimistic UI Update UI before server confirmation Favorite or bookmark action
One additional distinction: optimistic UI is a UI update strategy, not exclusively a React pattern. It requires rollback or reconciliation when the server operation fails.
6. Senior React interview challenge
Try these five questions without looking up the answers.
Test your senior-level understanding
5/5 revealed

Q1. A custom hook is used by 20 components. Each component makes the same API request. How would you prevent unnecessary duplicate requests?
Use a shared server-state cache such as TanStack Query with query keys, caching, request deduplication and suitable stale-time policies.

Q2. A Context provider updates frequently, and 100 consumers re-render. What architecture changes would you consider?
Split contexts by responsibility and update frequency, stabilize provider values, colocate state, and consider selector-based state management where appropriate.

Q3. Your dynamic form has 100 fields, each with conditional visibility and validation. Would you use useState or useReducer?
I would evaluate the complexity. A reducer or form library may be appropriate for coordinated transitions and validation. I would also avoid rerendering every field on every keystroke.

Q4. A dashboard contains 10 heavy chart components. How would you optimize initial loading?
Use route or feature-level code splitting, lazy-load charts when needed, and consider virtualization or deferred rendering for large visualizations.

Q5. A user changes the country twice quickly, and the first API request returns last. How would you prevent stale data?
Use AbortController to cancel obsolete requests and validate the current request identity before committing results. Server-state libraries can also help manage query identity.

Reset answers
Final recommendation
For a senior React developer, prioritize these concepts:

1. Component Composition and Custom Hooks.
2. Context and state-management architecture.
3. Compound Components and Configuration-Driven UI.
4. Reducer and complex state transitions.
5. Error Boundaries and fault isolation.
6. Lazy Loading and performance optimization.
7. Adapter, Facade and State Colocation patterns.
Remember: A senior developer should be able to explain not only how to implement a pattern, but also when not to use it, what problems it solves, and what trade-offs it introduces.
