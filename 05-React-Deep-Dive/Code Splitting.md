# **Code Splitting in React – Senior Developer Interview Guide**

## **1. What is code splitting?**

**Code splitting** is a technique that divides a large JavaScript bundle into smaller chunks and loads them only when required.

Instead of downloading the entire application when a user opens the website, React loads the essential code first and downloads additional modules when needed.

**Main objective:**

- Reduce initial bundle size.
- Improve initial page loading.
- Reduce JavaScript execution time.
- Improve user experience.
- Load features on demand.

### **Without code splitting vs with code splitting**

**Without code splitting**

## **One large bundle**

Dashboard + Reports + Payments + Investments

All application code downloaded upfront.

**With code splitting**

## **Initial bundle**

App shell + shared components

ReportsOn demand

PaymentsOn demand

InvestmentsOn demand

## **2. How to implement code splitting in React?**

There are three common approaches.

### **A. React.lazy() and Suspense**

React provides `lazy()` to dynamically import a component.

Example:

```javascript
import React, { Suspense } from "react";

const Dashboard = React.lazy(
  () => import("./Dashboard")
);

const Reports = React.lazy(
  () => import("./Reports")
);

function App() {
  return (
    <Suspense fallback={<h2>Loading...</h2>}>
      <Dashboard />
      <Reports />
    </Suspense>
  );
}
```

**Important:** Both components above are rendered immediately, so both lazy imports may be requested. For route-level loading, render only the component belonging to the active route.

### **B. Route-based code splitting**

This is one of the most useful approaches for enterprise applications.

```javascript
import React, { Suspense } from "react";
import { Routes, Route } from "react-router";

const Dashboard = React.lazy(
  () => import("./pages/Dashboard")
);

const Reports = React.lazy(
  () => import("./pages/Reports")
);

const Payments = React.lazy(
  () => import("./pages/Payments")
);

function App() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/payments" element={<Payments />} />
      </Routes>
    </Suspense>
  );
}
```

**How it works:**

1. User opens `/dashboard`.
2. Dashboard chunk is downloaded.
3. User navigates to `/reports`.
4. Reports chunk is downloaded when needed.
5. Previously downloaded chunks can be reused from cache.

### **C. React Router lazy loading**

With React Router Data Mode, you can use route-level `lazy`.

```javascript
import {
  createBrowserRouter
} from "react-router";

const router = createBrowserRouter([
  {
    path: "/dashboard",
    lazy: async () => {
      const module = await import("./pages/Dashboard");

      return {
        Component: module.default
      };
    }
  },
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

This allows route modules to be loaded when their routes are needed.

Note: React Router's route `lazy` is different from `React.lazy`. Route-level `lazy` loads route properties, while `React.lazy` loads a React component.

## **3. Different types of code splitting**

| Type            | Description                 | Example               |
| --------------- | --------------------------- | --------------------- |
| Route-based     | Split by application routes | Dashboard, Reports    |
| Component-based | Load components on demand   | Modal, Chart          |
| Feature-based   | Split by business modules   | Payments, Investments |
| Library-based   | Separate large dependencies | Rich text editor      |
| Dynamic imports | Load JavaScript dynamically | `import()`            |

## **4. Real-world banking application example**

Imagine a banking application with these modules:

**Banking application**

**Common application shell**

Header, sidebar, authentication and shared UI.

**Accounts**

Account balances and details

**Transactions**

Transaction history

**Investments**

Portfolio charts

**Reports**

Financial reports

Each business module can be downloaded independently.

Example folder structure:

```plaintext
src/
├── app/
│   ├── App.jsx
│   └── router.jsx
│
├── components/
│   ├── Header.jsx
│   └── Sidebar.jsx
│
├── features/
│   ├── accounts/
│   │   └── Accounts.jsx
│   ├── transactions/
│   │   └── Transactions.jsx
│   ├── investments/
│   │   └── Investments.jsx
│   └── reports/
│       └── Reports.jsx
│
└── services/
    └── api.js
```

This architecture allows each feature to be loaded independently.

## **5. Component-level lazy loading**

Sometimes a page is already loaded, but a particular component is expensive.

For example, load a large investment chart only when the user requests it.

```javascript
import React, { lazy, Suspense, useState } from "react";

const InvestmentChart = lazy(
  () => import("./InvestmentChart")
);

function Portfolio() {
  const [showChart, setShowChart] = useState(false);

  return (
    <>
      <h2>Investment Portfolio</h2>

      <button onClick={() => setShowChart(true)}>
        View Performance Chart
      </button>

      {showChart && (
        <Suspense fallback={<p>Loading chart...</p>}>
          <InvestmentChart />
        </Suspense>
      )}
    </>
  );
}
```

**Real-world use cases:**

- PDF viewers.
- Rich text editors.
- Large charts.
- Maps.
- Export functionality.
- Advanced filters.

## **6. What is dynamic import()?**

Dynamic import is a JavaScript feature that loads a module asynchronously.

```javascript
async function loadReports() {
  const module = await import("./Reports");

  return module.default;
}
```

Unlike static imports:

```javascript
import Reports from "./Reports";
```

Dynamic imports allow bundlers such as Vite and Webpack to create separate chunks.

**Important interview point:** `React.lazy()` uses dynamic imports internally for component loading.

## **7. How do you handle errors during lazy loading?**

What happens if a user navigates to Reports and the network fails while downloading the chunk?

Use an Error Boundary around the lazy-loaded component.

```javascript
import React from "react";

class ChunkErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <p>Unable to load this page.</p>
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

```javascript
<ChunkErrorBoundary>
  <Suspense fallback={<p>Loading Reports...</p>}>
    <Reports />
  </Suspense>
</ChunkErrorBoundary>
```

In production, distinguish chunk loading failures from errors inside the component, and provide a controlled retry strategy.

## **8. Code splitting vs lazy loading**

These terms are related but different.

| Code splitting                           | Lazy loading                       |
| ---------------------------------------- | ---------------------------------- |
| Divides application into chunks          | Loads a resource when needed       |
| Build-time bundling strategy             | Runtime loading strategy           |
| Can be implemented using dynamic imports | Often implemented using React.lazy |
| Reduces initial bundle size              | Avoids loading unused chunks       |

## **9. How do you verify code splitting?**

For Vite:

```bash
npm run build
```

Check the generated `dist/assets` folder.

You should see separate JavaScript chunks, for example:

```plaintext
dist/assets/
├── index-abc123.js
├── Dashboard-def456.js
├── Reports-ghi789.js
└── Payments-jkl012.js
```

You can also use:

- Chrome DevTools → Network → JS.
- Chrome DevTools → Coverage.
- Vite build output.
- Bundle visualizer tools.

## **10. Senior-level interview questions**

| Question                                      | Expected answer                                    |
| --------------------------------------------- | -------------------------------------------------- |
| What is code splitting?                       | Dividing bundles into smaller chunks               |
| How do you implement it?                      | Dynamic import, React.lazy                         |
| What is Suspense?                             | Displays fallback while supported content suspends |
| What is route-based splitting?                | Load route components on demand                    |
| What happens if chunk loading fails?          | Error Boundary and retry                           |
| Can we lazy-load a component conditionally?   | Yes                                                |
| Does lazy loading always improve performance? | No, it can add network latency                     |
| How do you reduce initial bundle size?        | Analyze dependencies and split appropriately       |
| What is preloading?                           | Fetch chunks before they are needed                |
| How do you avoid too many chunks?             | Choose sensible feature and route boundaries       |

## **11. Practical senior-level scenario**

**Interviewer:** Your banking application has an initial JavaScript bundle of 5 MB. Users complain that the dashboard takes too long to load. How would you optimize it?

**Expected answer:**

"I would first analyze the bundle using a bundle analyzer to identify large dependencies and unnecessary code. Then I would implement route-based code splitting using React.lazy or React Router lazy loading. I would separate large business modules like Investments, Reports and Payments into independent chunks. For expensive components such as charts and PDF viewers, I would use component-level lazy loading. I would also optimize dependencies, remove unused code, enable tree shaking and caching, and measure the improvements using Lighthouse and real-user Web Vitals."

## **12. Test your understanding**

**Code splitting quiz**

0/4 answered

**1. Which React API is commonly used to lazy-load a component?**

useMemo

React.lazy

useReducer

useRef

**2. What happens when a lazy-loaded component is first rendered?**

It is rendered synchronously

Its module is requested and Suspense can show a fallback

The entire application reloads

**3. A Reports page is rarely visited. What is the best approach?**

Import it eagerly in the app shell

Lazy-load it at the route level

Put all code into one bundle

**4. What should handle a failed JavaScript chunk download?**

Only Suspense

An Error Boundary with an appropriate retry strategy

useMemo

Check answers

**My senior-level recommendation:** Master route-based code splitting, component-level lazy loading, Suspense, Error Boundaries, bundle analysis and preloading. These are the concepts most useful when optimizing large enterprise React applications.

# **Master React Performance Optimization – Senior Developer Guide**

Let's understand these six concepts through one real-world banking application.

Imagine your React application has these modules:

- Dashboard
- Accounts
- Transactions
- Investments
- Reports
- Payments

The objective is to load only what users need, reduce initial JavaScript, handle loading failures and improve navigation performance.

# **1. Route-based code splitting**

**Definition:** Split your application based on routes so that each page's JavaScript is downloaded only when the user visits that page.

### **Step 1: Without code splitting**

```javascript
import Dashboard from "./Dashboard";
import Reports from "./Reports";
import Payments from "./Payments";
import Investments from "./Investments";

function App() {
  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/payments" element={<Payments />} />
      <Route path="/investments" element={<Investments />} />
    </Routes>
  );
}
```

Problem: All these modules are statically imported into the application entry dependency graph.

### **Step 2: With code splitting**

```javascript
import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";

const Dashboard = lazy(() => import("./Dashboard"));
const Reports = lazy(() => import("./Reports"));
const Payments = lazy(() => import("./Payments"));
const Investments = lazy(() => import("./Investments"));

function App() {
  return (
    <Suspense fallback={<h2>Loading page...</h2>}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/investments" element={<Investments />} />
      </Routes>
    </Suspense>
  );
}
```

### **What happens internally?**

## **Route loading lifecycle**

1. **User opens&#x20;**`/dashboard`

   Browser downloads the application shell and dashboard chunk.
2. **Dashboard renders**

   Other feature chunks are not required yet.
3. **User opens&#x20;**`/reports`

   Reports chunk is downloaded.
4. **Reports renders**

   Previously downloaded shared chunks can be reused.

**Senior interview point:** Code splitting reduces initial JavaScript download, but excessive splitting can create too many network requests. Choose meaningful boundaries.

# **2. Component-level lazy loading**

Route-based splitting loads entire pages. Component-level splitting loads expensive components within a page only when needed.

### **Real-world scenario**

Your investment dashboard contains:

- Portfolio summary
- Investment performance chart
- PDF report viewer
- Advanced analytics

The user initially needs only the portfolio summary.

```javascript
import React, { lazy, Suspense, useState } from "react";

const InvestmentChart = lazy(
  () => import("./InvestmentChart")
);

const PDFViewer = lazy(
  () => import("./PDFViewer")
);

function Portfolio() {
  const [showChart, setShowChart] = useState(false);
  const [showPDF, setShowPDF] = useState(false);

  return (
    <>
      <h1>Investment Portfolio</h1>

      <PortfolioSummary />

      <button onClick={() => setShowChart(true)}>
        View Chart
      </button>

      {showChart && (
        <Suspense fallback={<p>Loading chart...</p>}>
          <InvestmentChart />
        </Suspense>
      )}

      <button onClick={() => setShowPDF(true)}>
        View Report
      </button>

      {showPDF && (
        <Suspense fallback={<p>Loading PDF viewer...</p>}>
          <PDFViewer />
        </Suspense>
      )}
    </>
  );
}
```

**Benefits:**

- Heavy components load only when requested.
- Initial page becomes lighter.
- Unused functionality doesn't need to be downloaded immediately.

**Interview question:** Can we lazy-load a component based on a condition?

Yes. Use `React.lazy()` and render it conditionally. The component's module is requested when it is first rendered.

# **3. Suspense in React**

**Definition:** Suspense allows React to display fallback UI while a supported child is waiting for something to load.

Example:

```javascript
<Suspense fallback={<LoadingSpinner />}>
  <Reports />
</Suspense>
```

While Reports is loading, React displays `LoadingSpinner`.

### **Suspense with multiple components**

```javascript
<Suspense fallback={<PageLoader />}>
  <Dashboard />
  <Reports />
  <Payments />
</Suspense>
```

All three components are rendered as children, so their lazy imports may be requested together.

### **Independent loading boundaries**

```javascript
function Dashboard() {
  return (
    <>
      <Header />

      <Suspense fallback={<ChartSkeleton />}>
        <InvestmentChart />
      </Suspense>

      <Suspense fallback={<TableSkeleton />}>
        <TransactionTable />
      </Suspense>
    </>
  );
}
```

This allows the chart and transaction table to show independent loading states.

### **Suspense vs Error Boundary**

| Suspense                  | Error Boundary                   |
| ------------------------- | -------------------------------- |
| Handles pending loading   | Handles rendering errors         |
| Displays fallback UI      | Displays error fallback          |
| Used with lazy components | Handles rejected lazy imports    |
| Does not catch errors     | Catches descendant render errors |

**Important:** Suspense is not a general-purpose API loading indicator for every `fetch()` call. It works with supported Suspense-enabled data sources, lazy imports and certain React APIs.

# **4. Error Boundaries**

**Definition:** Error Boundaries catch rendering errors in their child component tree and display fallback UI instead of allowing the entire UI section to crash.

### **Real-world scenario**

Your Reports page downloads a chart library. The download fails.

You want to show:

```plaintext
Unable to load Reports.

[Try Again]
```

### **Implementation**

```javascript
import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Component error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Something went wrong.</h2>
          <button
            onClick={() =>
              this.setState({ hasError: false })
            }
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
```

### **Combine Error Boundary + Suspense + Lazy**

```javascript
const Reports = React.lazy(
  () => import("./Reports")
);

function ReportsPage() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<p>Loading Reports...</p>}>
        <Reports />
      </Suspense>
    </ErrorBoundary>
  );
}
```

**How these three work together**

**Lazy component requested**

**Loading**

Suspense displays loader.

**Failure**

Error Boundary displays fallback.

**Success → Component renders**

**Important senior-level details:**

- Error Boundaries do not automatically catch event-handler errors or arbitrary asynchronous callback errors.
- A React class Error Boundary can catch rejected `React.lazy()` imports.
- Resetting the boundary state alone might not retry a failed cached import. A proper retry strategy may need a fresh import attempt or page reload.
- In production, log errors using Sentry or another monitoring service.

# **5. Bundle analysis**

**Interview question:** How do you identify which JavaScript library is increasing your application bundle size?

You should analyze the production build rather than guessing.

### **Step 1: Build your application**

For Vite:

```bash
npm run build
```

### **Step 2: Install bundle visualizer**

```bash
npm install -D rollup-plugin-visualizer
```

### **Step 3: Configure Vite**

```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: "stats.html",
      open: true,
      gzipSize: true,
      brotliSize: true
    })
  ]
});
```

### **Step 4: Build again**

```bash
npm run build
```

The visualizer generates a report showing the size contribution of modules and dependencies.

### **Example analysis**

**Illustrative JavaScript bundle breakdown**

Chart library

38%

UI library

25%

Application code

20%

Other dependencies

17%

Illustrative distribution, not measured from an actual application.

### **How to optimize after analysis**

| Problem              | Solution                 |
| -------------------- | ------------------------ |
| Large chart library  | Lazy-load charts         |
| Unused dependencies  | Remove unused packages   |
| Duplicate libraries  | Deduplicate dependencies |
| Large icon packages  | Import individual icons  |
| Large images         | Use optimized formats    |
| Repeated shared code | Extract shared chunks    |
| Unused exports       | Enable tree shaking      |

**Senior interview point:** Always measure before and after optimization. Track initial bundle size, compressed transfer size, loading performance and real-user metrics.

# **6. Preloading and Prefetching**

These techniques help load resources before the user actually needs them.

**Preloading:** Fetch an important resource early because it is likely to be needed soon.

**Prefetching:** Fetch a resource that may be needed in a future navigation, usually during idle time.

### **Example: Preload a Reports module on hover**

```javascript
const loadReports = () => import("./Reports");

const Reports = React.lazy(loadReports);

function Navigation() {
  return (
    <Link
      to="/reports"
      onMouseEnter={() => loadReports()}
      onFocus={() => loadReports()}
    >
      Reports
    </Link>
  );
}
```

Here, hovering over or focusing the Reports link triggers the dynamic import before navigation.

The same import promise can be reused when `React.lazy` renders the component.

### **Example: Prefetch on idle**

```javascript
const loadInvestments = () =>
  import("./Investments");

if ("requestIdleCallback" in window) {
  window.requestIdleCallback(() => {
    loadInvestments();
  });
}
```

For broad browser compatibility, provide a fallback scheduling strategy where needed.

### **Preload vs Prefetch**

| Preload                             | Prefetch                           |
| ----------------------------------- | ---------------------------------- |
| High-priority resource              | Lower-priority future resource     |
| Needed soon for current page        | May be needed on future navigation |
| Example: critical font              | Example: next route chunk          |
| Can compete with critical resources | Can use idle network capacity      |

**Senior-level consideration:** Don't preload every module. Excessive preloading can increase bandwidth usage and delay critical resources.

# **7. Putting everything together – Enterprise React architecture**

For a banking application, I would combine these techniques as follows:

```plaintext
Application
│
├── Shared application shell
│   ├── Header
│   ├── Sidebar
│   └── Authentication
│
├── Route-based splitting
│   ├── Dashboard
│   ├── Accounts
│   ├── Transactions
│   ├── Investments
│   └── Reports
│
├── Component-level splitting
│   ├── Investment charts
│   ├── PDF viewer
│   └── Advanced analytics
│
├── Suspense boundaries
│   ├── Page loader
│   ├── Chart skeleton
│   └── Table skeleton
│
├── Error boundaries
│   ├── Application-level
│   └── Feature-level
│
└── Performance monitoring
    ├── Bundle analyzer
    ├── Lighthouse
    └── Web Vitals
```

## **8. Senior interview questions – Test your knowledge**

**Senior React performance quiz**

0/5 answered

**1. A user opens the Dashboard. Should the Reports module be downloaded immediately if it is route-lazy-loaded?**

Yes, all routes are downloaded

No, it is normally loaded when its route is needed

React always downloads every lazy component

**2. What happens when React.lazy() is waiting for its module?**

Error Boundary displays an error

Suspense displays its fallback

The browser refreshes

**3. A dynamic import fails. Which boundary can catch the rejected lazy import?**

Suspense

Error Boundary

React.memo

**4. What is the purpose of bundle analysis?**

Find large dependencies and chunks

Automatically fix all React re-renders

Validate API responses

**5. A user hovers over Reports. What can you do to make navigation faster?**

Preload the module using import()

Reload the entire application

Fetch all application modules

Submit answers

## **9. What to say in a senior React interview**

"I optimize React application loading using a combination of route-based and component-level code splitting. I use React.lazy and Suspense for on-demand component loading, and Error Boundaries to handle failed module loading. I analyze production bundles using tools like Rollup Visualizer to identify large dependencies and unnecessary code. I also use preloading or prefetching for high-probability navigation paths. Finally, I measure the results using Lighthouse, Chrome DevTools and real-user Web Vitals rather than relying only on assumptions."

**Recommended next practical exercise:** Build a banking dashboard with five lazy-loaded routes, a lazy-loaded investment chart, independent Suspense boundaries, feature-level Error Boundaries, and a Vite bundle visualization report.

I’ll build this as a **Vite + React banking dashboard project** with five independently lazy-loaded routes, a separately lazy-loaded investment chart, isolated Suspense fallbacks, feature-level error handling, and a Vite bundle analyzer that generates an HTML treemap report.

The five routes will be Dashboard, Accounts, Transactions, Investments, and Payments. I’ll use mock data so the project runs without a backend.&#x20;

# **Northstar Banking Dashboard**

Project created

React 18 · Vite 6 · React Router · Recharts

[Neobank Dashboard by Yana Perhurovich for The Department on Dribbble](https://images.openai.com/static-rsc-4/y_MBOwBw2nmRrvLoubsRGP-IEsBJ8o8LOvDilU-BiygpdwySgFE5lTbe0XD_Pj4eQ5-SCWm2ZtDDR7LgsXOb49jlSN7QqPmijfSx5eH2610E9NR3da1KXw2tkpWyvlNAPoZD9opkQKDTQjcL-5NquOVAPmraBTfPaizC6diCeNo?purpose=inline)

**Complete React project ZIP**

Ready

Download banking dashboard project

### **What's included**

| Feature          | Implementation                        |
| ---------------- | ------------------------------------- |
| Dashboard        | Lazy-loaded route                     |
| Accounts         | Lazy-loaded route                     |
| Transactions     | Lazy-loaded route with search         |
| Investments      | Lazy-loaded route                     |
| Payments         | Lazy-loaded route                     |
| Investment chart | Separate lazy-loaded Recharts chunk   |
| Suspense         | Independent route and chart fallbacks |
| Error Boundaries | Isolated route and chart failures     |
| Bundle analyzer  | Vite + Rollup visualizer              |

### **Run the project**

```bash
npm install
npm run dev
```

### **Generate the actual bundle visualization report**

```bash
npm run build:analyze
```

Then open:

```plaintext
dist/stats.html
```

[Rollup-plugin-bundle-analyzer VS Rollup-plugin-visualizer-CSDN博客](https://images.openai.com/static-rsc-4/D-OI6uY97ow4vCdVLpwVPcbWraEDTsiUhnDlQ46LLk8_Wcxmopr1NYp9hjnc5ViztRZVGwWZsosQokyVQrUDzTaksmU8vI_wL2CXW5CHrpkR7mDlvbiSgVvFUv5b6F7kvmvLWifM3aEX-Oso0PQ_WslHg4pWNCHg_yh97o1wcvs?purpose=inline)

[blog.csdn.net](https://blog.csdn.net/yxf15732625262/article/details/135489386?utm_source=chatgpt.com)

**Note:** The project includes the analyzer configuration and report instructions. The actual measured treemap is generated after you run the production analysis build; I haven't fabricated bundle-size measurements.

### **Important senior-level concepts demonstrated**

- Route-level code splitting reduces initial JavaScript loading.
- The investment chart loads independently of the Investments route.
- A chart failure does not crash the whole Investments page.
- A route failure does not crash the other banking features.
- Bundle analysis helps identify oversized dependencies and optimization opportunities.

The project uses mock banking data, not real financial accounts or transactions.
