# **Part 4 — React interview questions and answers**

This section covers React fundamentals through senior-level topics, with practical examples using modern function components and Hooks.

## **1. What is React?**

React is a JavaScript library for building user interfaces using reusable components.

Key concepts:

- Component-based architecture.
- Declarative UI.
- One-way data flow.
- State and props.
- Reconciliation.
- Hooks.
- Virtual DOM representation.

Example:

```javascript
function Welcome() {
  return <h1>Hello React!</h1>;
}

function App() {
  return (
    <div>
      <Welcome />
    </div>
  );
}

export default App;
```

## **2. What is a component?**

A component is a reusable piece of UI.

Two common categories:

**Function component:**

```javascript
function User() {
  return <h2>User Profile</h2>;
}
```

**Class component:**

```javascript
import React from "react";

class User extends React.Component {
  render() {
    return <h2>User Profile</h2>;
  }
}
```

Function components with Hooks are the standard approach for new React applications.

## **3. Difference between props and state**

| Props                            | State                       |
| -------------------------------- | --------------------------- |
| Passed by parent                 | Managed by component        |
| Read-only to receiving component | Updated using state setters |
| Used for configuration/data flow | Used for changing UI data   |
| Parent controls passed value     | Component owns its state    |

Example:

```javascript
function User({ name }) {
  const [age, setAge] = React.useState(20);

  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>

      <button onClick={() => setAge((a) => a + 1)}>Increase age</button>
    </div>
  );
}

function App() {
  return <User name="Alex" />;
}
```

## **4. What is JSX?**

JSX is a syntax extension that allows JavaScript code to describe UI.

```javascript
const name = "Alex";

const element = <h1>Hello {name}</h1>;
```

JSX is transformed into JavaScript calls that create React elements.

Important rules:

- Return one parent element or a Fragment.
- Use `className` instead of `class`.
- Use `{}` for JavaScript expressions.
- Use camelCase for most DOM event properties.
- Close JSX elements.

## **5. What is the Virtual DOM?**

The Virtual DOM is a commonly used term for React's in-memory representation of UI.

When state or props change:

1. React renders the component.
2. React creates the next element tree.
3. Reconciliation compares the new tree with the previous tree.
4. React determines the necessary host environment updates.
5. The commit phase applies those updates.

Important: React does not simply compare two HTML strings or always update the entire DOM.

## **6. What is reconciliation?**

Reconciliation is React's process of determining how the UI should change when a new render result is produced.

React uses heuristics, element types, positions, and keys to match elements between renders.

Example:

```javascript
function App({ show }) {
  return <div>{show ? <User /> : <Admin />}</div>;
}
```

Changing the component type at that position causes React to replace the previous component subtree.

## **7. What are keys in React?**

Keys help React identify items across renders in lists.

```javascript
function UserList({ users }) {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

Avoid array indexes when list items can be inserted, deleted, or reordered.

**Why?** Incorrect keys can cause state to be associated with the wrong list item.

Keys are not passed as normal props. Pass the ID separately if the child needs it.

## **8. What is conditional rendering?**

Conditional rendering means showing UI based on a condition.

```javascript
function Dashboard({ isLoggedIn }) {
  if (!isLoggedIn) {
    return <p>Please log in</p>;
  }

  return <h1>Welcome to Dashboard</h1>;
}
```

Other approaches:

```javascript
{
  isLoggedIn && <Dashboard />;
}

{
  isLoggedIn ? <Dashboard /> : <Login />;
}
```

Be careful with `&&`:

```javascript
{
  count && <p>{count}</p>;
}
```

If `count` is `0`, React renders the zero. A safer expression is:

```javascript
{
  count > 0 && <p>{count}</p>;
}
```

## **9. What is prop drilling?**

Prop drilling occurs when data is passed through multiple intermediate components that don't need it themselves.

```javascript
function App() {
  const user = { name: "Alex" };

  return <Parent user={user} />;
}

function Parent({ user }) {
  return <Child user={user} />;
}

function Child({ user }) {
  return <h2>{user.name}</h2>;
}
```

Possible solutions:

- Component composition.
- Context API.
- Redux Toolkit.
- Zustand.
- Other state-management libraries.

Don't introduce global state just because a component passes one or two props.

## **10. What is Context API?**

Context allows a component to provide a value to descendants without explicitly passing it through every intermediate component.

```javascript
import { createContext, useContext } from "react";

const ThemeContext = createContext("light");

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Dashboard />
    </ThemeContext.Provider>
  );
}

function Dashboard() {
  const theme = useContext(ThemeContext);

  return <h1>Theme: {theme}</h1>;
}
```

In React 19, Context can also be rendered directly as a provider:

```javascript
<ThemeContext value="dark">
  <Dashboard />
</ThemeContext>
```

For older versions, use `.Provider`.

**Senior consideration:** A Context value change can cause components consuming that context to render again. Split unrelated contexts and profile before optimizing.

## **11. What is **`useState()`**?**

`useState` is a Hook for storing component state.

```javascript
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>{count}</p>

      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

Functional update:

```javascript
setCount((previous) => previous + 1);
```

Prefer functional updates when the next state depends on the previous state.

## **12. What is **`useEffect()`**?**

`useEffect` synchronizes a component with external systems.

Examples:

- Fetching data.
- Subscribing to events.
- Managing timers.
- Connecting to external APIs.
- Integrating third-party systems.

```javascript
import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await fetch("/api/users", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data = await response.json();
        setUsers(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, []);

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

## **13. Explain the dependency array in **`useEffect`

| Dependency          | Behavior                                  |
| ------------------- | ----------------------------------------- |
| No dependency array | Runs after every committed render         |
| `[]`                | Runs after initial mount                  |
| `[value]`           | Runs after mount and when `value` changes |

Example:

```javascript
useEffect(() => {
  console.log("Count changed:", count);
}, [count]);
```

Effects also run cleanup before re-synchronizing when dependencies change, and on unmount.

## **14. Difference between **`useEffect()`** and **`useLayoutEffect()`

| `useEffect`                                    | `useLayoutEffect`                                          |
| ---------------------------------------------- | ---------------------------------------------------------- |
| Passive effect                                 | Layout effect                                              |
| Generally runs after paint                     | Runs after DOM commit before paint                         |
| Suitable for subscriptions and synchronization | Suitable for measuring and synchronously correcting layout |
| Doesn't normally block painting                | Can block painting                                         |

Example:

```javascript
import { useLayoutEffect, useRef, useState } from "react";

function Tooltip() {
  const ref = useRef(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    setHeight(ref.current.getBoundingClientRect().height);
  }, []);

  return <div ref={ref}>Tooltip height: {height}</div>;
}
```

Don't use `useLayoutEffect` by default. Use it when a visual measurement or adjustment must happen before the browser paints.

## **15. What is **`useRef()`**?**

`useRef` stores a mutable value that persists across renders without causing a render when changed.

DOM example:

```javascript
import { useRef } from "react";

function Search() {
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current.focus();
  }

  return (
    <>
      <input ref={inputRef} />
      <button onClick={focusInput}>Focus</button>
    </>
  );
}
```

Store mutable values:

```javascript
const timerRef = useRef(null);

function startTimer() {
  timerRef.current = setTimeout(() => {
    console.log("Completed");
  }, 1000);
}
```

## **16. Difference between **`useState`** and **`useRef`

| `useState`                 | `useRef`                                                 |
| -------------------------- | -------------------------------------------------------- |
| Stores state for rendering | Stores mutable values                                    |
| Update schedules a render  | Update doesn't schedule a render                         |
| State setter               | Mutate `.current`                                        |
| Used for visible UI        | Used for DOM references, timers, and mutable bookkeeping |

Example:

```javascript
const [count, setCount] = useState(0);
const renderCount = useRef(0);

renderCount.current++;

console.log(renderCount.current);
```

Avoid using a ref as a replacement for state when the value must update the visible UI.

## **17. What is **`useMemo()`**?**

`useMemo` caches the result of a calculation between renders while its dependencies remain unchanged.

```javascript
import { useMemo, useState } from "react";

function Products({ products }) {
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [products, search]);

  return (
    <>
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {filteredProducts.map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}
    </>
  );
}
```

Use it when the calculation is expensive or stable identity is useful to a memoized child. It is not required for every calculation.

## **18. What is **`useCallback()`**?**

`useCallback` caches a function definition between renders while its dependencies remain unchanged.

```javascript
import { useCallback, useState } from "react";

function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Clicked");
  }, []);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <Child onClick={handleClick} />
    </>
  );
}

function Child({ onClick }) {
  return <button onClick={onClick}>Child</button>;
}
```

It is particularly useful when stable function identity helps a memoized child or a dependency-sensitive Hook.

## **19. Difference between **`useMemo()`** and **`useCallback()`

| `useMemo`                         | `useCallback`                       |
| --------------------------------- | ----------------------------------- |
| Caches a calculated value         | Caches a function definition        |
| Returns calculation result        | Returns function                    |
| Useful for expensive calculations | Useful for stable callback identity |

Conceptually:

```javascript
const value = useMemo(() => calculate(a, b), [a, b]);

const callback = useCallback(() => doSomething(a), [a]);
```

## **20. What is **`React.memo()`**?**

`React.memo` can skip rendering a component when its props are unchanged according to its comparison.

```javascript
import React from "react";

const User = React.memo(function User({ name }) {
  console.log("User rendered");

  return <h2>{name}</h2>;
});
```

By default, React compares each prop using `Object.is`.

Important:

- It doesn't prevent renders caused by the component's own state.
- Context changes can still cause renders.
- New object and function references can defeat shallow prop equality.
- It is a performance optimization, not a correctness mechanism.

## **21. What is **`useReducer()`**?**

`useReducer` manages complex state using a reducer function.

```javascript
import { useReducer } from "react";

const initialState = {
  count: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { ...state, count: state.count + 1 };

    case "decrement":
      return { ...state, count: state.count - 1 };

    case "reset":
      return initialState;

    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <h2>{state.count}</h2>

      <button onClick={() => dispatch({ type: "increment" })}>+</button>

      <button onClick={() => dispatch({ type: "decrement" })}>-</button>

      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </>
  );
}
```

Use it when:

- State has multiple related values.
- Many actions update the same state.
- State transitions need to be centralized.
- Reducer logic should be independently testable.

## **22. Difference between **`useState()`** and **`useReducer()`

| `useState`                  | `useReducer`                  |
| --------------------------- | ----------------------------- |
| Simple state management     | Complex state transitions     |
| Direct setter               | Dispatch actions              |
| Less boilerplate            | Centralized reducer           |
| Good for independent values | Good for related state values |

Both are valid for complex applications. Choose based on clarity, not a rule that every complex component must use `useReducer`.

## **23. What are controlled and uncontrolled components?**

**Controlled component:** React state controls the input value.

```javascript
function Login() {
  const [email, setEmail] = useState("");

  return (
    <input value={email} onChange={(event) => setEmail(event.target.value)} />
  );
}
```

**Uncontrolled component:** The DOM manages the current value, accessed through a ref or form APIs.

```javascript
function Login() {
  const emailRef = useRef(null);

  function submit() {
    console.log(emailRef.current.value);
  }

  return (
    <>
      <input ref={emailRef} defaultValue="" />
      <button onClick={submit}>Submit</button>
    </>
  );
}
```

Controlled inputs are useful for live validation and conditional UI. Uncontrolled inputs can be simpler for basic forms and integrations.

## **24. What are React Fragments?**

Fragments group elements without adding an extra DOM element.

```javascript
function App() {
  return (
    <>
      <h1>Title</h1>
      <p>Description</p>
    </>
  );
}
```

Keyed Fragment:

```javascript
import { Fragment } from "react";

function List({ items }) {
  return items.map((item) => (
    <Fragment key={item.id}>
      <h2>{item.name}</h2>
      <hr />
    </Fragment>
  ));
}
```

## **25. What are React portals?**

Portals render children into a different DOM node while preserving their place in the React component tree.

```javascript
import { createPortal } from "react-dom";

function Modal() {
  return createPortal(
    <div className="modal">Modal content</div>,
    document.getElementById("modal-root"),
  );
}
```

Common use cases:

- Modals.
- Tooltips.
- Dropdown overlays.
- Notifications.

Events from portals propagate according to the React tree, not only the DOM tree.

## **26. What are Error Boundaries?**

Error Boundaries catch errors in descendant components during rendering and certain lifecycle operations.

```javascript
import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Component error:", error, info);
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

Important: Error Boundaries don't automatically catch every error, such as errors in event handlers, arbitrary asynchronous callbacks, or the boundary itself.

## **27. What is lazy loading in React?**

Lazy loading downloads a component when it is needed.

```javascript
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  return (
    <Suspense fallback={<p>Loading dashboard...</p>}>
      <Dashboard />
    </Suspense>
  );
}
```

Benefits:

- Smaller initial JavaScript bundle.
- Route-based code splitting.
- Faster initial loading for large applications.

## **28. What is Suspense?**

Suspense displays fallback UI while a supported child operation is waiting.

```javascript
<Suspense fallback={<p>Loading...</p>}>
  <Dashboard />
</Suspense>
```

Common uses:

- Lazy-loaded components.
- Framework-integrated data loading.
- Suspense-enabled resources.

Important: Wrapping an arbitrary `fetch()` inside an ordinary `useEffect()` does not automatically make it Suspense-enabled.

## **29. What is React Router?**

React Router manages navigation and routing in React applications.

Example with modern data-router APIs:

```javascript
import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/users",
    element: <Users />,
  },
  {
    path: "/users/:userId",
    element: <UserDetails />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}
```

Depending on the project setup and React Router version, browser applications may import APIs from `react-router-dom`.

Dynamic route:

```javascript
import { useParams } from "react-router";

function UserDetails() {
  const { userId } = useParams();

  return <h2>User ID: {userId}</h2>;
}
```

## **30. Difference between **`Link`** and **`useNavigate()`

`Link` is used for declarative navigation.

```javascript
<Link to="/dashboard">Dashboard</Link>
```

`useNavigate()` performs programmatic navigation.

```javascript
const navigate = useNavigate();

function handleLogin() {
  navigate("/dashboard");
}
```

Use links for navigation controls and `navigate()` when navigation follows an application event or action.

## **31. What is **`useContext()`**?**

`useContext` reads a context value from the nearest matching provider above the component.

```javascript
const AuthContext = createContext(null);

function Profile() {
  const auth = useContext(AuthContext);

  return <p>{auth.user.name}</p>;
}
```

It avoids passing props through every intermediate component.

## **32. What is a custom Hook?**

A custom Hook is a reusable function that uses React Hooks to share stateful logic between components.

Example: `useDebounce`.

```javascript
import { useEffect, useState } from "react";

function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
```

Usage:

```javascript
function Search() {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (!debouncedSearch) return;

    console.log("Search API:", debouncedSearch);
  }, [debouncedSearch]);

  return (
    <input value={search} onChange={(event) => setSearch(event.target.value)} />
  );
}
```

## **33. What are the Rules of Hooks?**

1. Call Hooks at the top level of React function components or custom Hooks.
2. Don't call Hooks inside conditions, loops, or nested functions.
3. Call Hooks only from React function components or custom Hooks.

Incorrect:

```javascript
function App({ enabled }) {
  if (enabled) {
    const [count, setCount] = useState(0);
  }

  return null;
}
```

Correct:

```javascript
function App({ enabled }) {
  const [count, setCount] = useState(0);

  if (!enabled) return null;

  return <p>{count}</p>;
}
```

## **34. What is **`useId()`**?**

`useId` generates stable IDs for accessibility relationships.

```javascript
function EmailField() {
  const id = useId();

  return (
    <>
      <label htmlFor={id}>Email</label>
      <input id={id} type="email" />
    </>
  );
}
```

Do not use `useId()` to generate list keys. Keys should come from the data.

## **35. What is **`useTransition()`**?**

`useTransition` marks certain state updates as non-urgent.

```javascript
import { useState, useTransition } from "react";

function Search() {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  const [isPending, startTransition] = useTransition();

  function handleChange(event) {
    const value = event.target.value;

    setSearch(value);

    startTransition(() => {
      setQuery(value);
    });
  }

  return (
    <>
      <input value={search} onChange={handleChange} />

      {isPending && <p>Updating...</p>}

      <SearchResults query={query} />
    </>
  );
}
```

The input update remains urgent, while rendering the results can be interruptible.

## **36. What is **`useDeferredValue()`**?**

`useDeferredValue` allows a less urgent part of the UI to lag behind a rapidly changing value.

```javascript
import { useDeferredValue, useState } from "react";

function Search({ products }) {
  const [search, setSearch] = useState("");

  const deferredSearch = useDeferredValue(search);

  const filtered = products.filter((product) =>
    product.name.toLowerCase().includes(deferredSearch.toLowerCase()),
  );

  return (
    <>
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <ProductList products={filtered} />
    </>
  );
}
```

It is not a replacement for debouncing API calls. It prioritizes rendering work.

## **37. What is **`useImperativeHandle()`**?**

It customizes the value exposed through a ref.

```javascript
import { useImperativeHandle, useRef } from "react";

function SearchInput({ ref }) {
  const inputRef = useRef(null);

  useImperativeHandle(
    ref,
    () => ({
      focus() {
        inputRef.current.focus();
      },

      clear() {
        inputRef.current.value = "";
      },
    }),
    [],
  );

  return <input ref={inputRef} />;
}
```

In React 19, `ref` can be received as a prop by function components. In earlier React versions, `forwardRef` is commonly used to pass refs to function components.

Use imperative handles sparingly. Prefer declarative props when possible.

## **38. What are React Server Components?**

React Server Components (RSC) allow components to render on the server without sending their component implementation to the browser as client-side JavaScript.

Benefits:

- Reduced client JavaScript.
- Server-side access to data sources.
- Improved separation between server and client responsibilities.

Important distinctions:

| SSR                               | Server Components                               |
| --------------------------------- | ----------------------------------------------- |
| Generates HTML on server          | Renders components in a server environment      |
| Client hydrates interactive UI    | Client and server components can be composed    |
| Can include client component code | Server component implementation stays on server |

They can be used together. RSC support depends on the framework or bundler integration.

## **39. What is hydration?**

Hydration attaches React's client-side behavior to server-rendered HTML.

Typical flow:

1. Server renders HTML.
2. Browser displays HTML.
3. JavaScript loads.
4. React hydrates the application.
5. Event handlers and interactive behavior become available.

Example:

```javascript
import { hydrateRoot } from "react-dom/client";

hydrateRoot(document.getElementById("root"), <App />);
```

Hydration mismatches can occur when server and client render different initial output, for example due to browser-only APIs, random values, or inconsistent dates.

## **40. How do you optimize a React application?**

Use a measurement-first approach:

1. Profile component rendering with React DevTools.
2. Inspect long tasks with Chrome Performance.
3. Reduce unnecessary state updates.
4. Keep state close to where it is needed.
5. Use pagination or virtualization for large lists.
6. Lazy-load routes and heavy components.
7. Optimize network requests and caching.
8. Move CPU-intensive work to a Worker or backend when appropriate.
9. Use memoization when profiling proves it helps.
10. Measure again after each change.

Example list virtualization with `react-window`:

```javascript
import { FixedSizeList } from "react-window";

function TransactionList({ transactions }) {
  return (
    <FixedSizeList
      height={500}
      width="100%"
      itemCount={transactions.length}
      itemSize={50}
      itemData={transactions}
    >
      {({ index, style, data }) => (
        <div style={style}>{data[index].description}</div>
      )}
    </FixedSizeList>
  );
}
```

This example uses the `react-window` v1 API. Check the installed version before using it.

