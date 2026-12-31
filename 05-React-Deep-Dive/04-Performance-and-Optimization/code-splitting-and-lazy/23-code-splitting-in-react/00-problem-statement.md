# **Code Splitting in React — Complete Senior Developer Guide**

The main idea of the Smashing Magazine article is:

**Don't make users download JavaScript for features they haven't opened or pages they haven't visited.**

Code splitting divides a large JavaScript application into smaller chunks and loads those chunks when needed.

It is one of the most important React performance optimization techniques, especially for large dashboards, financial applications, admin portals, and e-commerce applications.

Let's cover the concepts, implementation, real-world architecture, trade-offs, and interview scenarios.

## **1. Why do we need code splitting?**

Imagine a React application with six pages:

```plaintext
My Application
│
├── Home
├── Login
├── Register
├── Profile
├── Dashboard
└── Admin
```

Suppose the entire application is bundled into one JavaScript file:

```plaintext
app.js
├── React
├── Home
├── Login
├── Register
├── Profile
├── Dashboard
└── Admin
```

A user visits the homepage.

But the browser downloads JavaScript for:

- Login
- Register
- Profile
- Dashboard
- Admin

Even though the user only needs the homepage.

This creates unnecessary work.

### **Problems with a large JavaScript bundle**

1. More bytes to download.
2. More JavaScript to decompress.
3. More code to parse and compile.
4. More code that might need execution.
5. Increased main-thread work.
6. Delayed interactivity, especially on slower devices.

Remember that minification and tree shaking do not automatically solve this problem.

Tree shaking removes unused code. Code splitting separates the code that is needed into independently loadable chunks.

## **2. How code splitting works**

Without code splitting:

**Single application bundle**

**app.js**

Large bundle

Home

Login

Register

Profile

Dashboard

Admin

All page code is included in the initial bundle.

With code splitting:

**Multiple application chunks**

**Initial bundle**

Shared dependencies + Home

Login

Loaded when needed

Register

Loaded when needed

Profile

Loaded when needed

Dashboard

Loaded when needed

Admin

Loaded when needed

Each feature can be downloaded independently when required.

For example:

- Homepage visit → load homepage code.
- Open registration modal → load registration-related code.
- Navigate to dashboard → load dashboard code.
- Open admin section → load admin code after authorization.

This is called **on-demand loading**.

## **3. Three important concepts**

| Concept        | Meaning                       |
| -------------- | ----------------------------- |
| Dynamic import | Loads a module asynchronously |
| Code splitting | Creates separate chunks       |
| Lazy loading   | Delays loading until required |

These concepts work together, but they are not exactly the same.

### **Static import**

```javascript
import Dashboard from "./Dashboard";
```

The dependency is included in the statically analyzed module graph.

### **Dynamic import**

```javascript
const dashboardModule = await import("./Dashboard");
```

The bundler can create a separate chunk for this module.

When the import executes, the browser loads the required chunk if it isn't already available.

**Important:** Dynamic import is a JavaScript language feature. The bundler determines how it becomes separate output files.

## **4. Dynamic import of a JavaScript function**

Code splitting is not limited to React components.

Consider a password-strength calculator that uses a large third-party library.

You don't need that library when the user initially opens the page.

You need it only when the user starts entering a password.

### **Before optimization**

```javascript
import zxcvbn from "zxcvbn";

function checkPassword(password) {
  return zxcvbn(password);
}
```

The library becomes part of the initial dependency graph.

### **After optimization**

```javascript
async function checkPassword(password) {
  const { default: zxcvbn } = await import("zxcvbn");

  return zxcvbn(password);
}
```

Now the library can be placed in a separate chunk.

The initial page doesn't need to download it until `checkPassword()` executes.

### **React implementation**

```typescript
import { useState } from "react";

export function PasswordChecker() {
  const [password, setPassword] = useState("");
  const [score, setScore] = useState<number | null>(null);

  async function handleChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const value = event.target.value;

    setPassword(value);

    if (!value) {
      setScore(null);
      return;
    }

    const { default: zxcvbn } =
      await import("zxcvbn");

    setScore(zxcvbn(value).score);
  }

  return (
    <div>
      <input
        type="password"
        value={password}
        onChange={handleChange}
      />

      <p>
        Password strength: {score ?? "Not checked"}
      </p>
    </div>
  );
}
```

One important improvement is needed for production: users can type multiple characters quickly, causing asynchronous results to arrive out of order.

We'll fix this in the advanced section.

## **5. React.lazy and Suspense**

React provides two APIs that make component-level code splitting straightforward:

- `React.lazy()`
- `Suspense`

### **Normal component import**

```typescript
import Calendar from "react-calendar";

function DatePicker() {
  return <Calendar />;
}
```

The Calendar dependency is part of the initial static dependency graph.

### **Lazy-loaded component**

```typescript
import { lazy, Suspense } from "react";

const Calendar = lazy(
  () => import("react-calendar")
);

function DatePicker() {
  return (
    <Suspense fallback={<p>Loading calendar...</p>}>
      <Calendar />
    </Suspense>
  );
}
```

What happens?

1. React renders `DatePicker`.
2. React encounters the lazy component.
3. The dynamic import starts.
4. The browser downloads the required chunk.
5. React waits for the module.
6. The fallback is displayed while it loads.
7. React renders Calendar after loading succeeds.

**Lazy component loading lifecycle**

1. React renders the parent component.
2. Lazy component is encountered.
3. Dynamic import requests the chunk.
4. Suspense displays the fallback.
5. Module download completes.
6. React renders the actual component.

### **What can we use as a fallback?**

```typescript
<Suspense fallback={null}>
  <Calendar />
</Suspense>
```

Or:

```typescript
<Suspense fallback={<p>Loading...</p>}>
  <Calendar />
</Suspense>
```

Or a skeleton:

```typescript
function CalendarSkeleton() {
  return (
    <div className="calendar-skeleton">
      <div className="skeleton-header" />
      <div className="skeleton-grid" />
    </div>
  );
}
```

```typescript
<Suspense fallback={<CalendarSkeleton />}>
  <Calendar />
</Suspense>
```

**Senior-level point:** Choose a fallback that preserves layout and communicates loading. A blank screen for an entire page may create a poor experience.

## **6. Conditional component loading**

Suppose a dashboard has a large chart component.

Users don't need the chart until they click the Analytics tab.

Instead of loading it immediately, load it when the user selects that tab.

```typescript
import { lazy, Suspense, useState } from "react";

const AnalyticsChart = lazy(
  () => import("./AnalyticsChart")
);

export function Dashboard() {
  const [showAnalytics, setShowAnalytics] = useState(false);

  return (
    <div>
      <h1>Dashboard</h1>

      <button onClick={() => setShowAnalytics(true)}>
        View Analytics
      </button>

      {showAnalytics && (
        <Suspense fallback={<p>Loading chart...</p>}>
          <AnalyticsChart />
        </Suspense>
      )}
    </div>
  );
}
```

Here:

- The dashboard can render without the chart.
- The chart is requested when the user opens Analytics.
- The browser can reuse the loaded module on later renders.

### **When is this useful?**

- Rich text editors.
- Charts and visualization libraries.
- PDF viewers.
- Maps.
- Complex data tables.
- Advanced filters.
- Large modals.
- Admin-only feature interfaces.

## **7. Route-level code splitting**

This is one of the most useful techniques for large React applications.

Imagine a financial application:

```plaintext
Financial Dashboard
│
├── Home
├── Login
├── Transactions
├── Investments
├── Reports
└── Admin
```

You don't want every page's JavaScript loaded when the user visits Home.

### **Before code splitting**

```typescript
import Home from "./pages/Home";
import Transactions from "./pages/Transactions";
import Investments from "./pages/Investments";
import Reports from "./pages/Reports";
import Admin from "./pages/Admin";

import {
  Routes,
  Route
} from "react-router-dom";

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/transactions" element={<Transactions />} />
      <Route path="/investments" element={<Investments />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}
```

All these pages are in the static dependency graph of App.

### **After code splitting**

```typescript
import { lazy, Suspense } from "react";

import {
  Routes,
  Route
} from "react-router-dom";

const Home = lazy(() => import("./pages/Home"));

const Transactions = lazy(
  () => import("./pages/Transactions")
);

const Investments = lazy(
  () => import("./pages/Investments")
);

const Reports = lazy(
  () => import("./pages/Reports")
);

const Admin = lazy(
  () => import("./pages/Admin")
);

export function App() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/transactions"
          element={<Transactions />}
        />

        <Route
          path="/investments"
          element={<Investments />}
        />

        <Route
          path="/reports"
          element={<Reports />}
        />

        <Route
          path="/admin"
          element={<Admin />}
        />
      </Routes>
    </Suspense>
  );
}
```

Now each route can have its own asynchronous chunk.

### **What happens during navigation?**

| User action                  | Expected loading behavior                   |
| ---------------------------- | ------------------------------------------- |
| Opens `/`                    | Home chunk loads                            |
| Navigates to `/transactions` | Transactions chunk loads                    |
| Navigates to `/reports`      | Reports chunk loads                         |
| Returns to `/`               | Previously loaded Home module can be reused |

Actual chunk boundaries depend on the bundler and shared dependencies.

### **Senior-level improvement: route-specific loading UI**

Instead of one fallback for all routes:

```typescript
<Suspense fallback={<PageSkeleton />}>
  <Routes>
    {/* Routes */}
  </Routes>
</Suspense>
```

You can organize different Suspense boundaries around independent areas.

This gives you control over which part of the interface displays a fallback when a particular lazy dependency suspends.

## **8. Named exports with React.lazy**

`React.lazy()` expects the dynamically imported module to resolve to an object with a `default` export.

Suppose your component uses a named export:

```typescript
// Reports.tsx

export function Reports() {
  return <h1>Reports</h1>;
}
```

This won't work directly:

```typescript
const Reports = lazy(() => import("./Reports"));
```

Because `Reports.tsx` doesn't have a default export.

