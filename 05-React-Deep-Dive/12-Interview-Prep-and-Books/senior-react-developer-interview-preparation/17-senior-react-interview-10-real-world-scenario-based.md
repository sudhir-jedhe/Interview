# **Senior React Interview — 10 Real-World Scenario-Based Questions**

These scenarios test React internals, debugging, performance, API management, architecture and production-level decision-making.

I'll explain the investigation process, practical implementation and what an interviewer expects from a senior developer.

## **1. A component renders repeatedly even though its visible data hasn't changed. How do you investigate?**

First, I don't assume every re-render is a performance issue. I identify what triggered the render and whether the render is expensive.

### **Step 1: Use React DevTools Profiler**

Check:

- Which component rendered?
- How many times did it render?
- What triggered the render?
- How long did rendering take?
- Did its props actually change?

### **Step 2: Check common causes**

| Cause                         | Example                         |
| ----------------------------- | ------------------------------- |
| Parent re-render              | Parent state changes            |
| New object reference          | `{ name: "John" }` recreated    |
| New function reference        | Inline callback                 |
| Context update                | Provider value changes          |
| Local state update            | `setState()`                    |
| External store update         | Redux subscription              |
| Incorrect effect dependencies | Effect updates state repeatedly |

### **Example: Unnecessary re-render**

```javascript
import React, { memo, useState } from "react";

const Child = memo(({ user }) => {
  console.log("Child rendered");

  return <h2>{user.name}</h2>;
});

function Parent() {
  const [count, setCount] = useState(0);

  const user = { name: "John" };

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <Child user={user} />
    </>
  );
}
```

Although `Child` is memoized, it renders again because `user` gets a new object reference.

### **Solution**

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const user = React.useMemo(() => ({ name: "John" }), []);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <Child user={user} />
    </>
  );
}
```

Now the reference remains stable.

**Senior-level considerations:**

- Move state closer to the components that use it.
- Split large components.
- Avoid unnecessary Context updates.
- Use memoization only when profiling justifies it.
- Avoid expensive calculations during rendering.

**Interview answer:** "I use React Profiler to identify the source and cost of renders. Then I inspect props, state, context and component boundaries. I optimize the actual cause rather than blindly adding memoization."

## **2. Two API requests finish out of order. How do you prevent stale data?**

This is a race condition.

Example:

```plaintext
User searches "React"
       |
       v
Request A starts
       |
User searches "Redux"
       |
       v
Request B starts
       |
Request B finishes first
       |
       v
Redux displayed
       |
Request A finishes later
       |
       v
React incorrectly overwrites Redux
```

### **Solution 1: AbortController**

Cancel the previous request when a new request starts.

```javascript
import { useEffect, useState } from "react";

function Search({ query }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function search() {
      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();
        setResults(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    search();

    return () => controller.abort();
  }, [query]);

  return <SearchResults results={results} />;
}
```

### **Solution 2: Request ID**

Useful when requests cannot be cancelled or when multiple asynchronous operations are involved.

```javascript
const requestId = useRef(0);

async function search(query) {
  const currentId = ++requestId.current;

  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);

  const data = await response.json();

  if (currentId !== requestId.current) {
    return;
  }

  setResults(data);
}
```

Only the latest request can update the state.

**Senior-level point:** Cancellation and stale-result protection solve related but different problems. Cancellation attempts to stop unnecessary work; request identity prevents obsolete results from being committed to the UI.

## **3. A Context provider contains 20 different values. How would you improve its design?**

A large Context provider often causes unnecessary re-renders and makes dependencies difficult to understand.

### **Problem**

```javascript
<AppContext.Provider
  value={{
    user,
    theme,
    language,
    notifications,
    cart,
    products,
    settings,
  }}
>
  {children}
</AppContext.Provider>
```

When the provider value changes, consumers of that Context are notified.

Even if a component only needs `theme`, it may re-render when another field changes.

### **Solution 1: Split Context by responsibility**

```plaintext
contexts/
  AuthContext.jsx
  ThemeContext.jsx
  CartContext.jsx
  NotificationContext.jsx
  SettingsContext.jsx
```

Example:

```javascript
const ThemeContext = createContext(null);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
```

### **Solution 2: Separate state and dispatch**

For reducer-based state:

```javascript
const StateContext = createContext(null);
const DispatchContext = createContext(null);

function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
}
```

Components that only consume dispatch don't need to subscribe to the changing state Context.

### **Solution 3: Use an appropriate state-management library**

Consider Redux Toolkit or a selector-based external store when you need:

- Fine-grained subscriptions.
- Complex shared state.
- Predictable update patterns.
- Middleware and debugging.
- Large numbers of consumers.

**Interview answer:** "I split Context based on responsibility and update frequency. For complex global state, I consider Redux Toolkit with selectors. I don't use Context as a replacement for every kind of state management."

## **4. A dashboard has 15 independent widgets. How do you isolate loading and rendering failures?**

The key is to prevent one widget's failure from taking down the entire dashboard.

I use:

1. Independent data fetching.
2. Separate loading states.
3. Error Boundaries.
4. Suspense boundaries where appropriate.
5. Retry mechanisms.
6. Lazy loading for expensive widgets.

### **Architecture**

**Dashboard**

**Portfolio**

Success

Independent widget boundary

**Transactions**

Loading

Independent widget boundary

**Investments**

Error

Independent widget boundary

**Notifications**

Success

Independent widget boundary

Illustrative dashboard with four of fifteen widgets.

### **Step 1: Create an Error Boundary**

Error Boundaries catch rendering errors in descendant components.

```javascript
import React from "react";

class WidgetErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          Unable to display this widget.
          <button onClick={() => this.setState({ hasError: false })}>
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
```

For a robust retry, reset the failed component's state or remount it using a retry key.

### **Step 2: Wrap widgets independently**

```javascript
function Dashboard() {
  return (
    <div className="dashboard">
      <WidgetErrorBoundary>
        <PortfolioWidget />
      </WidgetErrorBoundary>

      <WidgetErrorBoundary>
        <TransactionWidget />
      </WidgetErrorBoundary>

      <WidgetErrorBoundary>
        <InvestmentWidget />
      </WidgetErrorBoundary>

      <WidgetErrorBoundary>
        <NotificationWidget />
      </WidgetErrorBoundary>
    </div>
  );
}
```

### **Step 3: Handle loading independently**

```javascript
const PortfolioWidget = lazy(() => import("./PortfolioWidget"));

function Dashboard() {
  return (
    <WidgetErrorBoundary>
      <Suspense fallback={<WidgetSkeleton />}>
        <PortfolioWidget />
      </Suspense>
    </WidgetErrorBoundary>
  );
}
```

For API loading, each widget can use its own query state.

**Important:** Error Boundaries don't automatically catch errors inside event handlers, ordinary asynchronous callbacks or rejected promises. Handle those with explicit error handling.

**Senior-level answer:** "I isolate each widget's data and rendering lifecycle. A failed investment widget should not prevent the portfolio summary or transaction widget from rendering."

## **5. A React application has a large initial bundle. How do you identify the biggest contributors?**

I investigate the production build, not just the development bundle.

### **Step 1: Generate a bundle report**

For Vite:

```bash
npm install -D rollup-plugin-visualizer
```

```javascript
// vite.config.js
import { defineConfig } from "vite";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    visualizer({
      filename: "bundle-report.html",
      open: true,
      gzipSize: true,
      brotliSize: true,
    }),
  ],
});
```

Build:

```bash
npm run build
```

### **Step 2: Inspect the report**

Look for:

- Large third-party libraries.
- Duplicate dependencies.
- Large charting libraries.
- Unused code.
- Large date or utility libraries.
- Features included in the initial chunk unnecessarily.

### **Step 3: Apply optimizations**

| Problem             | Solution                           |
| ------------------- | ---------------------------------- |
| Large initial chunk | Route-level code splitting         |
| Heavy chart library | Lazy-load chart feature            |
| Unused exports      | Tree shaking                       |
| Duplicate packages  | Dependency analysis                |
| Large images        | WebP/AVIF and responsive images    |
| Large dependencies  | Replace or import targeted modules |
| Unused features     | Remove dead code                   |

### **Example: Lazy-load reports**

```javascript
const Reports = lazy(() => import("./pages/Reports"));
```

**Senior-level point:** Measure both transferred size and execution cost. A small compressed bundle can still contain expensive JavaScript that takes significant time to parse and execute.

## **6. A user submits a form twice because the first response is slow. How do you prevent duplicate business operations?**

Disabling the button improves the user experience, but it is not sufficient for business-level protection.

A duplicate can still happen because:

- The user submits from multiple tabs.
- The browser retries.
- The network response is lost.
- The request reaches multiple server instances.
- The user refreshes and submits again.

### **Frontend: Prevent repeated clicks**

```javascript
function PaymentForm() {
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    if (submitting) return;

    setSubmitting(true);

    try {
      await submitPayment();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <button disabled={submitting} onClick={handleSubmit}>
      {submitting ? "Processing..." : "Pay"}
    </button>
  );
}
```

For immediate protection against two events before React commits the state update, use a ref as a synchronous lock:

```javascript
const inFlight = useRef(false);

async function handleSubmit() {
  if (inFlight.current) return;

  inFlight.current = true;
  setSubmitting(true);

  try {
    await submitPayment();
  } finally {
    inFlight.current = false;
    setSubmitting(false);
  }
}
```

### **Backend: Use idempotency keys**

```http
POST /api/payments
Idempotency-Key: 7f2d-request-123
```

The backend stores the key and associates it with the operation result.

A simplified database structure:

```sql
CREATE TABLE idempotency_records (
  idempotency_key VARCHAR(150) PRIMARY KEY,
  status VARCHAR(30) NOT NULL,
  response JSONB
);
```

The backend must atomically claim the key and coordinate it with the business operation. A unique constraint alone is not the entire implementation.

For payments, use the same idempotency key when retrying the same logical operation.

**Interview answer:** "I prevent accidental repeated submissions in the UI, but enforce idempotency on the backend because only the backend can reliably protect the business operation across users, tabs, retries and server instances."

## **7. A page renders 50,000 records. What belongs on the server and what belongs in the browser?**

The first question is whether all 50,000 records need to be transferred to the browser.

Usually, they don't.

### **Recommended architecture**

**Database — 50,000+ records**

**Backend API**

Filtering · Sorting · Pagination · Authorization

**React Browser**

Visible rows · UI state · Selection · Interaction

### **Server responsibilities**

- Database filtering.
- Sorting large datasets.
- Pagination.
- Authorization and tenant isolation.
- Aggregations.
- Search queries.
- Data validation.
- Sensitive business calculations.

### **Browser responsibilities**

- Display current page.
- Sort a small already-loaded dataset when appropriate.
- Manage row selection.
- Manage temporary UI state.
- Render visible rows using virtualization.
- Handle keyboard navigation and accessibility.

### **API example**

```http
GET /api/transactions?page=1&limit=50&sortBy=date&order=desc
```

Response:

```json
{
  "data": [
    {
      "id": "TX101",
      "amount": 5000,
      "date": "2026-12-30"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 50000,
    "totalPages": 1000
  }
}
```

For large or frequently changing datasets, cursor pagination is often more efficient and stable than large offset-based pagination.

### **React virtualization**

Use `@tanstack/react-virtual` or another virtualization library.

Only visible rows are mounted, instead of all 50,000.

**Senior-level decision:** Server-side pagination and filtering reduce data transfer and database work. Browser virtualization reduces DOM and rendering work. They solve different bottlenecks and can be used together.

## **8. A component's effect works in production but behaves differently in StrictMode. How do you investigate?**

React StrictMode intentionally performs additional development-only checks.

In React 18 and later, under StrictMode, React can run an extra setup-and-cleanup cycle for effects during development.

Conceptually:

```plaintext
Component mounts
      |
Effect setup
      |
Effect cleanup
      |
Effect setup again
```

This helps identify effects that don't correctly clean up.

### **Common issue**

```javascript
useEffect(() => {
  fetch("/api/users")
    .then((res) => res.json())
    .then(setUsers);
}, []);
```

This effect doesn't cancel its request. In development, StrictMode may expose duplicate requests.

### **Better implementation**

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function loadUsers() {
    try {
      const response = await fetch("/api/users", {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Failed to load users");
      }

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }

  loadUsers();

  return () => controller.abort();
}, []);
```

### **What should I investigate?**

- Is the effect missing cleanup?
- Are event listeners removed?
- Are subscriptions unsubscribed?
- Are timers cleared?
- Can requests be cancelled?
- Does the effect incorrectly perform a business operation?
- Is the setup/cleanup cycle safe to repeat?

### **Important distinction**

A GET request being initiated twice in development doesn't necessarily mean the production application will make two requests.

However, a POST operation such as creating an order should not be triggered by an effect that assumes it will execute exactly once.

**Interview answer:** "I don't disable StrictMode to hide the problem. I make effects resilient to setup and cleanup, ensure subscriptions and requests are cleaned up, and move user-triggered business operations into event handlers or appropriate server actions."

## **9. A microfrontend uses a different React version from the host. What problems might occur?**

This depends on how the microfrontend is integrated.

### **Problem 1: Multiple React copies**

If host and remote each bundle their own React copy, problems can include:

- Increased bundle size.
- Invalid Hook Call errors in certain configurations.
- Incompatible React and React DOM combinations.
- Difficult debugging.
- Unexpected behavior around shared dependencies.

### **Problem 2: Shared dependency incompatibility**

Suppose:

```plaintext
Host:
React 19

Remote:
React 18
```

If both use separate React runtimes, isolation may be possible, but shared components and libraries need careful compatibility testing.

If they share a runtime, React and React DOM versions must be compatible and configured consistently.

### **Problem 3: Shared state and Context**

A Context created using one React instance may not behave as expected when consumers are rendered under a different React runtime or incompatible integration setup.

### **Solutions**

**Option A: Shared React dependencies**

With Module Federation, configure React and React DOM as shared singleton dependencies, using compatible versions.

**Option B: Isolated microfrontend**

Each microfrontend owns its runtime and mounts in its own root. Communicate through explicit contracts such as custom events or a shared messaging API.

**Option C: Standardize versions**

For a large application, align React versions across teams wherever practical.

### **Example architecture**

```plaintext
Host Application
   |
   +---- Header Microfrontend
   |
   +---- Dashboard Microfrontend
   |
   +---- Reports Microfrontend
```

Each microfrontend should have clear ownership of routing, styling, dependencies and communication.

**Senior-level answer:** "I first decide whether React is shared or isolated. If shared, I standardize compatible React and React DOM versions and configure singleton dependencies. If isolated, I avoid relying on cross-runtime Context and use explicit communication contracts."

## **10. A React 19 Server Component needs an interactive dropdown. How would you divide the component boundary?**

This is a key React Server Components concept.

Server Components can render content on the server and cannot directly use client-only interactive hooks such as `useState`, `useEffect` or browser event handlers.

The interactive dropdown should be a Client Component.

### **Recommended structure**

```plaintext
ProductPage (Server Component)
       |
       +---- ProductDetails (Server Component)
       |
       +---- ProductDropdown (Client Component)
                    |
                    +---- useState
                    +---- onChange
                    +---- Browser interactions
```

### **Server Component**

```javascript
// ProductPage.jsx
// Server Component

import ProductDropdown from "./ProductDropdown";

export default async function ProductPage() {
  const products = await getProducts();

  return (
    <main>
      <h1>Products</h1>

      <ProductDropdown products={products} />
    </main>
  );
}
```

### **Client Component**

```javascript
// ProductDropdown.jsx

"use client";

import { useState } from "react";

export default function ProductDropdown({ products }) {
  const [selected, setSelected] = useState("");

  return (
    <select
      value={selected}
      onChange={(event) => setSelected(event.target.value)}
    >
      <option value="">Select product</option>

      {products.map((product) => (
        <option key={product.id} value={product.id}>
          {product.name}
        </option>
      ))}
    </select>
  );
}
```

### **What happens?**

1. Server Component fetches product data.
2. Server renders the page.
3. Client Component receives serializable product data.
4. React hydrates the interactive component.
5. User can interact with the dropdown.

### **Important boundary rules**

| Server Component             | Client Component       |
| ---------------------------- | ---------------------- |
| Fetch server data            | Handle interactions    |
| Access server-only resources | Use React state        |
| Keep secrets on server       | Use browser APIs       |
| Render static content        | Handle event handlers  |
| Reduce client JavaScript     | Support interactive UI |

A Client Component can receive server-rendered content through `children`, which is useful for composing server and client UI.

**Important:** A Server Component is not simply a component that renders once in the browser. It is a component whose rendering happens on the server and whose implementation isn't shipped as client-side component JavaScript.

