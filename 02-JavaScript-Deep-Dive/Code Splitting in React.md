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

### **Solution 1: Add a default export**

```typescript
export default function Reports() {
  return <h1>Reports</h1>;
}
```

### **Solution 2: Map the named export to default**

```typescript
const Reports = lazy(() =>
  import("./Reports").then((module) => ({
    default: module.Reports,
  })),
);
```

This is useful when you don't want to change an existing component's export structure.

## **9. Dynamic import and error handling**

What happens if the chunk fails to load?

Possible reasons:

- Network failure.
- Server unavailable.
- Chunk file missing after deployment.
- Browser goes offline.
- CDN returns an error.
- Old application code requests a chunk that no longer exists.

`Suspense` handles the loading state, but it is not an error boundary.

Use an Error Boundary around lazy-loaded components.

### **Error Boundary**

```typescript
import React from "react";

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
};

export class ChunkErrorBoundary extends React.Component<
  Props,
  State
> {
  state: State = {
    hasError: false
  };

  static getDerivedStateFromError() {
    return {
      hasError: true
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <p>Unable to load this section.</p>
          <button onClick={() => window.location.reload()}>
            Reload application
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
```

Usage:

```typescript
<ChunkErrorBoundary>
  <Suspense fallback={<p>Loading reports...</p>}>
    <Reports />
  </Suspense>
</ChunkErrorBoundary>
```

**Suspense vs Error Boundary**

**Suspense**

Handles pending loading.

**Error Boundary**

Handles rendering errors.

A production implementation should also provide a retry strategy where appropriate. Simply resetting an Error Boundary may not retry a failed cached module import; a full reload or a controlled retry mechanism may be necessary.

## **10. Advanced: prevent stale results during dynamic imports**

Let's revisit the password-strength example.

Suppose the user types:

```plaintext
r → re → rea → react
```

Multiple asynchronous operations might be started.

A possible sequence:

```plaintext
Request 1: password = "r"
Request 2: password = "re"
Request 3: password = "rea"
Request 4: password = "react"

Completion:
Request 4 → score 4
Request 2 → score 2
Request 3 → score 3
Request 1 → score 1
```

If every result updates state, the final displayed score could be stale.

### **Solution: request ID**

```typescript
import { useRef, useState } from "react";

export function PasswordChecker() {
  const requestId = useRef(0);

  const [password, setPassword] = useState("");
  const [score, setScore] = useState<number | null>(null);

  async function handleChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const value = event.target.value;

    setPassword(value);

    const currentRequest = ++requestId.current;

    if (!value) {
      setScore(null);
      return;
    }

    const { default: zxcvbn } =
      await import("zxcvbn");

    const result = zxcvbn(value);

    if (currentRequest !== requestId.current) {
      return;
    }

    setScore(result.score);
  }

  return (
    <div>
      <input
        type="password"
        value={password}
        onChange={handleChange}
      />

      <p>Strength: {score ?? "Not checked"}</p>
    </div>
  );
}
```

This protects against stale results.

However, note that JavaScript module loading is cached by the module system. The dynamic import does not normally download the same module again for every keypress. The calculation can still run on every keypress.

For a large calculation, you might also debounce the input or use a Web Worker.

## **11. Preloading and prefetching chunks**

Lazy loading can introduce a delay when a user first opens a feature.

For example:

1. User clicks Reports.
2. Browser requests the Reports chunk.
3. Browser downloads it.
4. React renders the Reports page.

We can sometimes improve the experience by fetching the chunk before the user needs it.

There are two useful concepts:

| Technique | Purpose                                                    |
| --------- | ---------------------------------------------------------- |
| Preload   | Fetch a resource needed soon for the current page          |
| Prefetch  | Fetch a resource that may be needed in a future navigation |

### **Example: preload on user intent**

Suppose the user hovers over the Reports navigation item.

```typescript
import { useState } from "react";

const loadReports = () => import("./pages/Reports");

export function ReportsLink() {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);

    try {
      await loadReports();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onMouseEnter={() => {
        void loadReports();
      }}
      onFocus={() => {
        void loadReports();
      }}
      onClick={handleClick}
    >
      {loading ? "Loading..." : "Reports"}
    </button>
  );
}
```

The hover/focus triggers an early import. When the route later renders its lazy component, the module can be reused.

**Important:** `import()` is not exactly the same as an HTML `rel="preload"` or `rel="prefetch"` hint. It starts loading and evaluates the module. Use it thoughtfully, especially on mobile networks.

### **When is preloading useful?**

- Navigation menus.
- Commonly used dashboard sections.
- Multi-step workflows.
- Features that users are very likely to open next.

Avoid preloading every route. That defeats the purpose of reducing initial downloads.

## **12. How many chunks should we create?**

This is a common senior-level architecture question.

A mistake is splitting every tiny component into a separate chunk.

Imagine:

```plaintext
button.js
input.js
label.js
icon.js
card.js
heading.js
```

If each file is only a few hundred bytes, creating separate asynchronous chunks may introduce unnecessary request and scheduling overhead.

A good rule:

**Split by meaningful features, routes, and expensive dependencies—not by every component.**

### **Good candidates**

| Component or feature      | Code splitting |
| ------------------------- | -------------- |
| Dashboard page            | Yes            |
| Reports page              | Yes            |
| Large chart library       | Usually        |
| PDF export                | Yes            |
| Rich text editor          | Usually        |
| Small Button component    | Usually no     |
| Small Label component     | Usually no     |
| Shared application layout | Usually no     |

### **HTTP/2 and HTTP/3 consideration**

HTTP/2 and HTTP/3 support multiplexing, which reduces some of the overhead associated with multiple requests compared with HTTP/1.1.

But this does not mean unlimited chunks are free.

Too many chunks can still create:

- Request scheduling overhead.
- Dependency waterfalls.
- Additional JavaScript module evaluation.
- More complicated caching.
- More network coordination.

The goal is a sensible chunk structure.

## **13. Shared dependencies and vendor chunks**

Suppose several routes use React, React Router, and a charting library.

```plaintext
Home
 ├── React
 └── React Router

Dashboard
 ├── React
 ├── React Router
 └── Chart Library

Reports
 ├── React
 ├── React Router
 └── Chart Library
```

A bundler can extract common dependencies into shared chunks.

Conceptually:

```plaintext
Initial application
│
├── shared.js
│   ├── React
│   └── React Router
│
└── home.js

Dashboard navigation
│
└── dashboard.js
    └── Chart Library

Reports navigation
│
└── reports.js
    └── Shared dependencies reused where applicable
```

This can reduce duplication and improve caching.

However, shared chunk extraction is a bundler decision. Don't assume every dependency automatically goes into one `vendor.js` file.

### **Vite example**

Vite uses Rollup-based production bundling in its standard build pipeline.

For current Vite configurations, use the documented build customization options for your installed version rather than copying older `manualChunks` examples blindly.

Documentation: [Vite build options](https://vite.dev/config/build-options?utm_source=chatgpt.com).

## **14. Code splitting and React Server-Side Rendering**

The article was published in February 2022, so its discussion of Suspense and SSR reflects the React ecosystem at that time.

Its statement that Suspense cannot be used for SSR is outdated.

Modern React supports Suspense with streaming server rendering through APIs such as:

```javascript
renderToPipeableStream();
```

For example:

```typescript
import { Suspense } from "react";

function App() {
  return (
    <main>
      <h1>Financial Dashboard</h1>

      <Suspense fallback={<p>Loading reports...</p>}>
        <Reports />
      </Suspense>
    </main>
  );
}
```

React's streaming SSR APIs can render the available content while handling suspended sections separately.

### **Important distinction**

| Rendering approach    | Suspense behavior                                                |
| --------------------- | ---------------------------------------------------------------- |
| Client-side rendering | Supports lazy components                                         |
| React streaming SSR   | Supports Suspense boundaries                                     |
| Framework-based SSR   | Depends on framework integration                                 |
| Static HTML rendering | Does not automatically provide client-side lazy-loading behavior |

For a production Next.js or other framework application, follow that framework's supported dynamic-import and SSR conventions.

Useful reference: [React Suspense documentation](https://react.dev/reference/react/Suspense?utm_source=chatgpt.com).

## **15. Important: code splitting is not authorization**

The article mentions that restricted admin bundles should only load for authorized users.

There is an important security distinction here.

**Not downloading the admin chunk is a performance optimization, not an access-control mechanism.**

A user may inspect JavaScript chunks, discover endpoints, or attempt to call APIs directly.

Never rely on hidden routes or lazy-loaded chunks to protect sensitive functionality.

### **Correct implementation**

```typescript
import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

const Admin = lazy(() => import("./pages/Admin"));

function AdminRoute() {
  const user = useAuthUser();

  if (!user) {
    return <p>Please log in.</p>;
  }

  if (!user.roles.includes("admin")) {
    return <p>Access denied.</p>;
  }

  return (
    <Suspense fallback={<p>Loading admin...</p>}>
      <Admin />
    </Suspense>
  );
}
```

And on the backend:

```javascript
app.get(
  "/api/admin/users",
  authenticate,
  authorize("admin"),
  async (req, res) => {
    const users = await getAdminUsers();

    res.json(users);
  },
);
```

The backend must enforce authorization on every protected operation.

## **16. Code splitting and deployment caching**

Imagine you deploy a new version of your application.

Old application:

```plaintext
app.abc123.js
reports.def456.js
```

New application:

```plaintext
app.xyz789.js
reports.ghi012.js
```

Content-hashed filenames make long-term caching practical.

Example HTTP header:

```http
Cache-Control: public, max-age=31536000, immutable
```

This is appropriate for immutable, content-hashed static assets.

The HTML entry point generally needs a shorter cache lifetime or revalidation strategy so users discover the latest application version.

### **What happens if a user has an old application open?**

A common production issue:

1. User opens version 1.
2. Deployment publishes version 2.
3. Version 1 references a chunk that has been removed.
4. User navigates to a route.
5. The old application requests the missing chunk.
6. The chunk request fails.

This is often called a stale-chunk or deployment-version mismatch problem.

### **Prevention**

- Keep old hashed assets available for an appropriate retention period.
- Use atomic deployments where possible.
- Configure CDN cache behavior correctly.
- Handle lazy chunk loading errors.
- Offer a controlled reload when a deployment mismatch is detected.

This is especially important for applications that remain open for long periods.

## **17. Measure the real performance improvement**

Never optimize only by looking at file sizes.

Measure both bundle size and user experience.

### **Important metrics**

| Metric | What it measures                                   |
| ------ | -------------------------------------------------- |
| LCP    | Loading performance of the largest content element |
| INP    | Responsiveness to user interactions                |
| CLS    | Visual layout stability                            |
| TBT    | Main-thread blocking during a lab test             |
| FCP    | Time until the first content appears               |

The article references FID. Note that **FID was replaced by INP as a Core Web Vital in March 2024**.

Code splitting may improve loading and responsiveness, but it can also introduce delays when a user first opens a lazy-loaded feature.

### **Example measurement process**

Before optimization:

```plaintext
Initial JavaScript:
  app.js       900 KB

Initial route:
  Home
```

After optimization:

```plaintext
Initial JavaScript:
  shared.js    180 KB
  home.js       35 KB

On Reports navigation:
  reports.js   250 KB
```

These are illustrative figures, not expected results.

Measure:

- Initial transferred JavaScript.
- Initial decompressed JavaScript.
- Time to load the first route.
- Time to open the Reports route.
- Main-thread long tasks.
- Interaction responsiveness.

## **18. Complete React + TypeScript project structure**

For a senior-level implementation, I'd organize a financial dashboard like this:

```plaintext
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── ErrorBoundary.tsx
│
├── components/
│   ├── Layout.tsx
│   ├── PageSkeleton.tsx
│   └── Navigation.tsx
│
├── features/
│   ├── dashboard/
│   │   ├── Dashboard.tsx
│   │   └── DashboardChart.tsx
│   │
│   ├── transactions/
│   │   └── Transactions.tsx
│   │
│   ├── reports/
│   │   ├── Reports.tsx
│   │   └── PdfExporter.ts
│   │
│   └── investments/
│       └── Investments.tsx
│
└── main.tsx
```

### **Step 1: Create lazy-loaded routes**

`app/router.tsx`

```typescript
import { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  Outlet
} from "react-router-dom";

import Layout from "../components/Layout";
import PageSkeleton from "../components/PageSkeleton";

const Dashboard = lazy(
  () => import("../features/dashboard/Dashboard")
);

const Transactions = lazy(
  () => import("../features/transactions/Transactions")
);

const Reports = lazy(
  () => import("../features/reports/Reports")
);

const Investments = lazy(
  () => import("../features/investments/Investments")
);

function LazyPageLayout() {
  return (
    <Layout>
      <Suspense fallback={<PageSkeleton />}>
        <Outlet />
      </Suspense>
    </Layout>
  );
}

export const router = createBrowserRouter([
  {
    element: <LazyPageLayout />,
    children: [
      {
        path: "/",
        element: <Dashboard />
      },
      {
        path: "/transactions",
        element: <Transactions />
      },
      {
        path: "/reports",
        element: <Reports />
      },
      {
        path: "/investments",
        element: <Investments />
      }
    ]
  }
]);
```

### **Step 2: Configure the application**

`App.tsx`

```typescript
import { RouterProvider } from "react-router-dom";
import { router } from "./router";

export default function App() {
  return <RouterProvider router={router} />;
}
```

### **Step 3: Dynamically import PDF functionality**

`features/reports/Reports.tsx`

```typescript
import { useState } from "react";

export default function Reports() {
  const [exporting, setExporting] = useState(false);

  async function handleExport() {
    setExporting(true);

    try {
      const { generatePDF } =
        await import("./PdfExporter");

      await generatePDF();
    } catch (error) {
      console.error("PDF export failed", error);
    } finally {
      setExporting(false);
    }
  }

  return (
    <section>
      <h1>Reports</h1>

      <button
        onClick={handleExport}
        disabled={exporting}
      >
        {exporting ? "Exporting..." : "Export PDF"}
      </button>
    </section>
  );
}
```

### **Step 4: Implement PDF export**

`features/reports/PdfExporter.ts`

```typescript
export async function generatePDF() {
  const { jsPDF } = await import("jspdf");

  const pdf = new jsPDF();

  pdf.text("Financial Report", 20, 20);

  pdf.save("financial-report.pdf");
}
```

The PDF library is not required just to display the Reports page. It is loaded when the user requests an export.

## **19. Common mistakes in code splitting**

| Mistake                                    | Better approach                          |
| ------------------------------------------ | ---------------------------------------- |
| Lazy-loading every component               | Split meaningful features                |
| One giant Suspense boundary                | Use boundaries based on UI sections      |
| No loading fallback                        | Use skeletons or meaningful placeholders |
| No error boundary                          | Handle chunk loading failures            |
| Lazy-loading tiny utilities                | Evaluate whether splitting is worthwhile |
| Loading every route upfront                | Use route-level lazy loading             |
| Ignoring shared dependencies               | Inspect common chunks                    |
| No performance measurements                | Compare before and after                 |
| Assuming hidden chunks are secure          | Enforce authorization on the backend     |
| Removing old deployment assets immediately | Retain hashed assets appropriately       |

## **20. Performance budgets in CI/CD**

You can establish a bundle-size budget to prevent new features from unexpectedly increasing the initial JavaScript payload.

Example:

```json
{
  "budgets": {
    "initialJavaScript": "200 KB",
    "routeJavaScript": "300 KB"
  }
}
```

These are illustrative project limits, not universal recommendations.

A CI pipeline can:

1. Build the application.
2. Generate bundle statistics.
3. Compare against the previous build.
4. Check initial and route-level bundle sizes.
5. Fail or warn when budgets are exceeded.
6. Publish a bundle report for pull-request reviews.

Useful tools:

- [Size Limit](https://github.com/ai/size-limit?utm_source=chatgpt.com)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci?utm_source=chatgpt.com)
- [Webpack Bundle Analyzer](https://github.com/webpack-contrib/webpack-bundle-analyzer?utm_source=chatgpt.com)
- [Web Vitals](https://web.dev/articles/vitals?utm_source=chatgpt.com)

## **21. Senior React interview questions**

**Q1. What is code splitting?**

Dividing an application bundle into smaller chunks that can be loaded independently when required.

**Q2. What is the difference between&#x20;**`React.lazy`**&#x20;and dynamic import?**

Dynamic import is a JavaScript feature that asynchronously loads a module. `React.lazy` uses a dynamic import-like loader to load a React component and integrate its pending state with Suspense.

**Q3. Why do we need Suspense?**

It provides a fallback UI while a supported dependency, such as a lazy-loaded component, is pending.

**Q4. Does Suspense handle network errors?**

No. Use an Error Boundary to handle errors thrown during component rendering or lazy module loading.

**Q5. Can we lazy-load a named export?**

Yes. Map the named export to the `default` property returned by the dynamic import.

**Q6. Should every React component be lazy-loaded?**

No. Very small components usually aren't worth splitting. Focus on routes, large features, and expensive dependencies.

**Q7. How do you avoid loading a large library on the initial page?**

Use dynamic imports when the relevant feature is requested.

**Q8. How do you prevent a lazy-loaded component from displaying stale API results?**

Use request IDs, cancellation where supported, or query-library mechanisms to reject outdated results. Chunk loading and API request cancellation are separate concerns.

**Q9. What happens when a lazy-loaded chunk fails after deployment?**

The lazy import rejects. An Error Boundary can display an error UI. A deployment-version mismatch may require a controlled application reload.

**Q10. Does code splitting improve SEO?**

Not automatically. It can reduce initial JavaScript, but SEO also depends on rendered HTML, metadata, content availability, and rendering strategy.

**Q11. What is the difference between prefetching and lazy loading?**

Lazy loading delays a request until the code is needed. Prefetching requests a resource in advance because it may be needed soon.

**Q12. How do you protect an admin page when it is lazy-loaded?**

Use frontend route guards for user experience and enforce authorization on every protected backend API. A JavaScript chunk is never an authorization boundary.

**Q13. Can code splitting make an application slower?**

Yes. Too many chunks, request waterfalls, and delayed feature loading can hurt user experience.

**Q14. What is the difference between tree shaking and code splitting?**

Tree shaking removes unused code. Code splitting separates required code into chunks.

**Q15. How do you decide whether to split a component?**

Consider its size, initial loading impact, frequency of use, loading delay, dependency graph, and measured performance improvement.

## **22. Practical implementation exercises**

Here is a checklist for implementing these concepts in one React + TypeScript project.

**Code splitting implementation tracker**

# **0/20**

Create a React application with six pages.

Convert all page imports to React.lazy.

Add a shared Suspense boundary.

Create a page-level loading skeleton.

Lazy-load a calendar component.

Lazy-load a charting library when Analytics opens.

Dynamic-import a password-strength library.

Dynamic-import a PDF export library.

Handle named exports with React.lazy.

Add an Error Boundary for lazy-loaded pages.

Prevent stale asynchronous password results.

Implement hover/focus preloading for Reports.

Create separate loading boundaries for dashboard widgets.

Analyze initial and route-specific bundles.

Configure performance budgets in CI.

Test lazy-loaded chunks under slow network conditions.

Test a failed chunk request.

Test an old application version after a new deployment.

Add backend authorization for restricted routes.

Measure performance before and after optimization.

Reset checklist

## **Final revision: Tree shaking vs code splitting vs lazy loading**

| Technique      | Main objective                 |
| -------------- | ------------------------------ |
| Tree shaking   | Remove unused code             |
| Code splitting | Divide code into chunks        |
| Lazy loading   | Load chunks when needed        |
| Preloading     | Load important resources early |
| Prefetching    | Fetch likely future resources  |
| Minification   | Reduce code representation     |
| Compression    | Reduce network transfer size   |

**Senior developer takeaway:**

For a large React application, I would combine tree shaking, route-level code splitting, feature-level lazy loading, sensible Suspense boundaries, error handling, and bundle analysis.

The objective isn't to create the maximum number of chunks. It is to deliver the minimum necessary JavaScript for the current user experience without making subsequent interactions slower.
