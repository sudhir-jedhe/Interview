## **What is Tree Shaking in React?**

**Tree Shaking is a JavaScript bundling optimization technique that removes unused code (dead code) from the final production bundle.**

It helps reduce JavaScript bundle size, improve download time, and improve application loading performance.

### **1. Real-world example**

Suppose you have a utility file:

```javascript
// utils.js

export function formatCurrency(amount) {
  return `₹${amount}`;
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString();
}

export function calculateTax(amount) {
  return amount * 0.18;
}
```

Your React component uses only `formatCurrency`:

```javascript
import { formatCurrency } from "./utils";

function AccountBalance() {
  return <h2>{formatCurrency(50000)}</h2>;
}

export default AccountBalance;
```

**What happens during tree shaking?**

- `formatCurrency()` is included because it is used.
- `formatDate()` is removed because it is unused.
- `calculateTax()` is removed because it is unused.

The bundler generates a smaller production bundle.

### **2. How does Tree Shaking work?**

**Before Tree Shaking**

utils.js

formatCurrency()

formatDate()

calculateTax()

**After Tree Shaking**

formatCurrency()

Unused functions removed

### **3. How do we enable Tree Shaking in React?**

Modern bundlers such as Vite and Webpack support tree shaking.

Best practices:

1. Prefer ES modules (`import` and `export`).
2. Use named imports when possible.
3. Remove unused dependencies and imports.
4. Avoid dynamic patterns that prevent static analysis.
5. Configure production builds correctly.
6. Check bundle size using bundle analyzers.

Example:

```javascript
// Good: ES module
import { formatCurrency } from "./utils";

// Avoid relying on CommonJS for tree shaking
const utils = require("./utils");
```

**Important:** Tree shaking is most effective with ES module syntax because imports and exports can be analyzed statically. CommonJS modules are generally harder to tree-shake.

### **4. How do you verify Tree Shaking?**

For a React + Vite application:

```bash
npm run build
```

Install a bundle visualizer:

```bash
npm install -D rollup-plugin-visualizer
```

Configure it in `vite.config.js`:

```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      open: true,
      filename: "stats.html"
    })
  ]
});
```

Analyze the generated report to identify large dependencies and included modules.

### **5. Tree Shaking vs Code Splitting**

| Tree Shaking                               | Code Splitting                         |
| ------------------------------------------ | -------------------------------------- |
| Removes unused code                        | Divides code into smaller bundles      |
| Reduces unnecessary JavaScript             | Loads code when needed                 |
| Usually performed during build             | Often uses dynamic imports             |
| Example: removing unused utility functions | Example: lazy-loading dashboard routes |

### **6. Senior React interview answer**

Tree shaking is a build-time optimization technique that removes unused JavaScript code from the production bundle.

In React applications, tools like Vite and Webpack support tree shaking. I use ES module imports and exports, remove unused dependencies, and analyze production bundles to identify unnecessary code.

For example, if a utility module exports five functions but my component uses only two, the bundler can eliminate the unused functions from the final bundle.

This reduces bundle size, improves JavaScript download and parsing time, and helps improve application performance.

**Senior-level follow-up question:** What is the difference between Tree Shaking and Minification?

## **Difference between Tree Shaking and Minification**

Both are JavaScript build optimizations, but they solve different problems.

- **Tree Shaking:** Removes unused JavaScript code.
- **Minification:** Makes the remaining JavaScript code smaller by optimizing its representation.

### **1. Practical example**

Suppose you have this JavaScript code:

```javascript
function formatCurrency(amount) {
    return "₹" + amount;
}

function formatDate(date) {
    return new Date(date).toLocaleDateString();
}

function calculateTax(amount) {
    return amount * 0.18;
}

console.log(formatCurrency(5000));
```

**Step 1: Tree Shaking**

Removes unused functions such as `formatDate()` and `calculateTax()`.

```javascript
function formatCurrency(amount) {
    return "₹" + amount;
}

console.log(formatCurrency(5000));
```

**Step 2: Minification**

Shortens and compresses the remaining code:

```javascript
function a(b){return"₹"+b}console.log(a(5000));
```

### **2. Comparison table**

| Feature                  | Tree Shaking          | Minification            |
| ------------------------ | --------------------- | ----------------------- |
| Purpose                  | Remove unused code    | Reduce code size        |
| Operation                | Dead-code elimination | Code transformation     |
| Removes unused functions | Yes                   | Not its primary purpose |
| Removes comments         | No, not its purpose   | Yes                     |
| Shortens variable names  | No                    | Often                   |
| Removes whitespace       | No                    | Yes                     |
| Improves bundle size     | Yes                   | Yes                     |
| Build stage              | Production build      | Production build        |

### **3. React + Vite example**

When you execute:

```bash
npm run build
```

Vite uses Rollup for production bundling.

The production build typically performs optimizations such as:

1. Tree shaking.
2. Minification.
3. Code splitting.
4. Asset optimization.

### **4. Senior React interview answer**

Tree shaking and minification are two different JavaScript optimization techniques.

Tree shaking removes unused code from the production bundle. For example, if I import a utility module but use only two functions, unused exports can be eliminated.

Minification reduces the size of the remaining code by removing whitespace and comments, shortening variable names where possible, and simplifying expressions.

In a React application using Vite or Webpack, both techniques help reduce the production bundle size and improve loading performance.

In short, tree shaking removes unnecessary code, whereas minification optimizes the code that remains.

**Next senior-level interview question:** What is the difference between Tree Shaking, Code Splitting, and Lazy Loading?

## **Difference between Tree Shaking, Code Splitting, and Lazy Loading**

All three are JavaScript performance optimization techniques, but each solves a different problem.

- **Tree Shaking:** Removes unused code.
- **Code Splitting:** Divides a large JavaScript bundle into smaller chunks.
- **Lazy Loading:** Loads a component or resource only when it is needed.

Let's understand with a real-world banking dashboard example.

## **1. Tree Shaking – Remove unused code**

Suppose you have a utility file containing three functions:

```javascript
// utils.js

export const formatCurrency = (amount) => `₹${amount}`;

export const formatDate = (date) => new Date(date).toLocaleDateString();

export const calculateTax = (amount) => amount * 0.18;
```

Your component uses only `formatCurrency`.

```javascript
import { formatCurrency } from "./utils";
```

The bundler can remove the unused `formatDate` and `calculateTax` exports.

Result

&#x20;Smaller production bundle by eliminating unused code.

## **2. Code Splitting – Divide the bundle**

Imagine your banking application has these modules:

- Dashboard
- Accounts
- Transactions
- Investments
- Reports

Without code splitting, the application might load JavaScript for all these features upfront.

With code splitting, we divide the application into separate chunks.

**Without code splitting**

**One large JavaScript bundle**

Dashboard + Accounts + Transactions + Investments + Reports

**With code splitting**

Dashboard chunk

Accounts chunk

Transactions chunk

Investments chunk

Reports chunk

Example using dynamic imports:

```javascript
const Reports = import("./Reports");
```

The bundler can create a separate chunk for `Reports`.

Result

&#x20;Smaller initial JavaScript bundle.

## **3. Lazy Loading – Load when required**

Now suppose the user opens the banking dashboard.

Initially, load only the Dashboard component. Load Reports only when the user navigates to the Reports page.

React example:

```javascript
import React, { Suspense, lazy } from "react";

const Dashboard = lazy(() => import("./Dashboard"));
const Reports = lazy(() => import("./Reports"));

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Dashboard />
    </Suspense>
  );
}
```

For route-based lazy loading:

```javascript
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

const Dashboard = lazy(() => import("./Dashboard"));
const Reports = lazy(() => import("./Reports"));

function App() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </Suspense>
  );
}
```

When the user visits `/reports`, React loads the Reports component's JavaScript chunk.

Result

&#x20;Reports JavaScript is downloaded when needed instead of being required for the initial dashboard load.

## **4. Comparison table**

| Feature      | Tree Shaking            | Code Splitting         | Lazy Loading                        |
| ------------ | ----------------------- | ---------------------- | ----------------------------------- |
| Purpose      | Remove unused code      | Split code into chunks | Load when needed                    |
| Main benefit | Smaller bundle          | Smaller initial bundle | Avoid unnecessary initial downloads |
| When         | Build time              | Build time             | Runtime                             |
| Example      | Remove unused functions | Separate Reports chunk | Load Reports on navigation          |
| React API    | Bundler optimization    | Dynamic `import()`     | `React.lazy()`                      |

## **5. How all three work together**

Step 1

**Tree Shaking**

Remove unused functions and exports

Step 2

**Code Splitting**

Create separate JavaScript chunks

Step 3

**Lazy Loading**

Download chunks when required

**Optimized initial application loading**

*Note: This is a conceptual sequence. In practice, bundlers perform tree shaking and chunk generation during the same build process.*

## **6. Senior React interview answer**

Tree shaking, code splitting, and lazy loading are three different performance optimization techniques.

1. Tree shaking removes unused JavaScript code from the production bundle.
2. Code splitting divides a large JavaScript bundle into smaller chunks, usually based on application features or routes.
3. Lazy loading downloads a component or module only when it is required.

For example, in a banking dashboard, I can use tree shaking to remove unused utility functions, code splitting to create separate chunks for Dashboard, Transactions and Reports, and React.lazy with Suspense to load the Reports component only when the user navigates to that route.

Together, these techniques reduce the initial JavaScript payload and help improve application loading performance.

## **7. Senior-level scenario-based interview questions**

Try answering these:

1. Your React application has a 5 MB initial JavaScript bundle. How would you reduce it?
2. You implemented React.lazy, but your initial bundle size has not reduced. How would you investigate?
3. A user opens the Reports page and sees a blank screen while the chunk downloads. How would you improve the experience?
4. Your application works locally, but lazy-loaded components fail after deployment. How would you debug chunk loading errors?
5. Would you lazy-load every component in a React application? Why or why not?

These are common areas where interviewers expect practical understanding rather than just definitions.

# **Senior React Developer – 5 Performance Scenarios**

For these questions, interviewers expect you to explain **how you investigate, identify the root cause, implement the fix, and verify the improvement**.

Let's use a banking dashboard with Dashboard, Accounts, Transactions, Investments and Reports modules.

## **1. Your React application has a 5 MB initial JavaScript bundle. How would you reduce it?**

Interview approach

&#x20;Measure → Analyze → Optimize → Verify.

### **Step 1: Analyze the bundle**

First, I would identify which dependencies and modules contribute most to the 5 MB bundle.

For a Vite application:

```bash
npm run build
```

Install bundle visualizer:

```bash
npm install -D rollup-plugin-visualizer
```

Configure `vite.config.js`:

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

I would inspect:

- Large third-party libraries.
- Duplicate dependencies.
- Unused JavaScript.
- Large charting libraries.
- Large date and utility libraries.
- Modules included in the initial bundle unnecessarily.

### **Step 2: Apply optimizations**

| Problem                | Solution                        |
| ---------------------- | ------------------------------- |
| Large initial bundle   | Route-based code splitting      |
| Unused functions       | Tree shaking                    |
| Large chart library    | Lazy-load charts                |
| Duplicate dependencies | Dependency optimization         |
| Large images           | WebP/AVIF                       |
| Unused packages        | Remove dependencies             |
| Large API responses    | Pagination and selective fields |

### **Step 3: Implement route-based splitting**

```javascript
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));
const Transactions = lazy(() => import("./Transactions"));
const Reports = lazy(() => import("./Reports"));
const Investments = lazy(() => import("./Investments"));
```

Load individual modules when the corresponding route is visited.

### **Step 4: Verify**

I would compare:

- Initial JavaScript size before and after.
- Gzipped and Brotli transfer sizes.
- Number of JavaScript requests.
- Lighthouse performance.
- LCP and INP from real-user monitoring.

**Important senior-level point:** A 5 MB build output does not necessarily mean 5 MB is downloaded on initial page load. I would distinguish total build output, initial JavaScript payload and compressed transfer size.

## **2. You implemented React.lazy, but your initial bundle size has not reduced. How would you investigate?**

This is a common senior-level debugging scenario.

First, I would not assume that using `React.lazy()` automatically reduces the initial bundle. I would verify whether the bundler has actually created separate chunks and whether the browser is still downloading them initially.

### **Step 1: Check the implementation**

Correct implementation:

```javascript
import { lazy, Suspense } from "react";

const Reports = lazy(() => import("./Reports"));

function App() {
  return (
    <Suspense fallback={<p>Loading reports...</p>}>
      <Reports />
    </Suspense>
  );
}
```

Incorrect implementation:

```javascript
import Reports from "./Reports";

const LazyReports = lazy(() => Promise.resolve({
  default: Reports
}));
```

In the incorrect example, `Reports` is already statically imported, so its code may remain in the initial bundle.

### **Step 2: Investigate the bundle**

I would check:

1. Vite/Rollup bundle visualization.
2. Whether a separate Reports chunk was generated.
3. Whether Reports is imported elsewhere using a static import.
4. Whether a shared dependency is still included in the initial bundle.
5. Whether the browser downloads the chunk immediately through preload or another import.

### **Step 3: Check Chrome DevTools**

Open DevTools → Network → JS.

Check:

- Which JavaScript files load on initial page load?
- Is `Reports` downloaded before navigation?
- Does the Reports chunk have a separate filename?
- Is a large shared dependency still included in the main bundle?

### **Step 4: Verify the result**

I would compare the initial JavaScript payload before and after optimization, rather than comparing only the total size of the `dist` folder.

**Interview answer:**

If React.lazy does not reduce my initial bundle size, I would first inspect the production bundle using a bundle analyzer.

I would verify whether separate chunks are generated and check for accidental static imports of lazy-loaded components.

I would also inspect shared dependencies, preload behavior and the browser Network tab to confirm which JavaScript files are actually downloaded during initial loading.

Finally, I would compare the initial JavaScript transfer size before and after the changes and verify the improvement using Lighthouse and real-user performance metrics.

## **3. A user opens the Reports page and sees a blank screen while the chunk downloads. How would you improve the experience?**

Main solution

&#x20;Suspense fallback + Error Boundary.

A blank screen usually indicates that the application does not provide appropriate loading UI while the lazy component is being downloaded, or that a loading failure is not handled.

### **Step 1: Show a loading indicator**

Instead of showing a blank screen, display a skeleton or loading component.

```javascript
import { lazy, Suspense } from "react";

const Reports = lazy(() => import("./Reports"));

function ReportsPage() {
  return (
    <Suspense fallback={<ReportsSkeleton />}>
      <Reports />
    </Suspense>
  );
}

function ReportsSkeleton() {
  return (
    <div className="reports-skeleton">
      <h2>Loading Reports...</h2>
      <div className="skeleton-card" />
      <div className="skeleton-card" />
    </div>
  );
}
```

### **Step 2: Add an Error Boundary**

What happens if the chunk download fails because of a network problem?

`Suspense` handles the loading state, but it does not handle rejected lazy imports. An Error Boundary can catch the resulting rendering error.

```javascript
import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h3>Unable to load Reports</h3>
          <button onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
```

Combine both:

```javascript
function ReportsPage() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<ReportsSkeleton />}>
        <Reports />
      </Suspense>
    </ErrorBoundary>
  );
}
```

### **Step 3: Improve user experience further**

For a banking Reports page, I would:

- Display skeleton cards and chart placeholders.
- Preserve the page layout to avoid CLS.
- Show a meaningful retry message if loading fails.
- Avoid blocking the entire dashboard while Reports loads.
- Consider prefetching Reports when the user hovers over its navigation link, if appropriate.

**Interview answer:**

I would improve this using React Suspense with a meaningful fallback UI, such as skeleton loaders instead of a blank screen.

I would also add an Error Boundary to handle lazy chunk loading failures and display a retry option.

For a banking dashboard, I would use independent Suspense boundaries so that loading the Reports module does not block other dashboard sections.

I would also monitor chunk loading failures and verify that the page maintains a stable layout during loading.

## **4. Your application works locally, but lazy-loaded components fail after deployment. How would you debug chunk loading errors?**

This is an important production troubleshooting scenario.

First, I would investigate whether the issue is caused by incorrect asset paths, deployment configuration, caching or network failures.

### **Step 1: Check Chrome DevTools**

Open DevTools → Network → JS.

Look for errors such as:

```plaintext
Failed to fetch dynamically imported module
```

Or:

```plaintext
GET /assets/Reports-abc123.js 404
```

Investigate:

| Possible issue       | What I would check                                  |
| -------------------- | --------------------------------------------------- |
| 404 error            | Is the JavaScript chunk present on the server?      |
| Incorrect asset path | Is Vite `base` configured correctly?                |
| CDN caching          | Is the CDN serving outdated files?                  |
| Deployment issue     | Were all generated assets uploaded?                 |
| MIME type            | Is JavaScript served with the correct content type? |
| Service Worker       | Is an outdated application shell being served?      |
| CSP                  | Is the script blocked by Content Security Policy?   |

### **Step 2: Check Vite deployment configuration**

Suppose the application is deployed under:

```plaintext
https://example.com/banking/
```

The Vite configuration should account for the deployment base path:

```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/banking/"
});
```

If the base path is incorrect, dynamically imported chunks may be requested from the wrong location.

### **Step 3: Investigate stale browser cache**

Consider this production scenario:

1. User opens the old application.
2. A new deployment happens.
3. New deployment generates different hashed JavaScript files.
4. User's browser still has the old HTML.
5. Old HTML requests an old chunk that has been deleted.
6. The request returns 404.

This is a common deployment-related chunk failure.

**Solutions:**

- Use hashed filenames for assets.
- Serve HTML with an appropriate revalidation/no-cache policy.
- Use long-lived immutable caching for content-hashed assets.
- Retain previous hashed assets during deployment and rollout.
- Avoid deleting old assets before existing clients have transitioned.
- Configure CDN invalidation appropriately.
- Review Service Worker cache updates.

### **Step 4: Check CI/CD deployment**

For a Vite application:

```bash
npm ci
npm run build
```

Verify that the complete generated `dist` directory, including all JavaScript chunks, is deployed.

I would also validate the deployed application in staging before production release.

### **Step 5: Monitor production**

Monitor:

- Failed dynamic imports.
- JavaScript 404 responses.
- Chunk loading errors.
- Browser and deployment versions.
- CDN and server logs.

**Interview answer:**

If lazy-loaded components work locally but fail after deployment, I would first inspect the browser Network tab and Console to identify the exact chunk loading error.

I would check whether the chunk returns 404, whether the Vite base path is correct, whether all generated assets were deployed, and whether CDN or browser caching is serving outdated files.

One common issue is stale HTML referencing an old hashed JavaScript chunk after a new deployment.

To prevent this, I would configure proper cache headers, retain old hashed assets during deployment, verify the deployment base path, and test lazy-loaded routes in staging.

I would also monitor chunk loading failures in production and provide a recovery mechanism for users.

## **5. Would you lazy-load every component in a React application? Why or why not?**

**No. I would not lazy-load every component because excessive lazy loading can introduce unnecessary network requests, loading delays and a poor user experience.**

I would decide based on component size, importance and when the component is needed.

### **Components I would lazy-load**

In a banking application:

| Component           | Lazy loading? | Reason                    |
| ------------------- | ------------- | ------------------------- |
| Dashboard           | Usually no    | Important initial screen  |
| Transactions page   | Yes           | Separate route            |
| Reports page        | Yes           | Not always needed         |
| Investment charts   | Yes, if large | Heavy charting dependency |
| Admin module        | Yes           | Only admins need it       |
| Modal               | Depends       | If large or rarely used   |
| Button              | No            | Small, frequently used    |
| Input field         | No            | Small, frequently used    |
| Header / Navigation | Usually no    | Needed immediately        |

### **Example: Lazy-load a heavy chart**

```javascript
import { lazy, Suspense } from "react";

const InvestmentChart = lazy(
  () => import("./InvestmentChart")
);

function InvestmentPage() {
  return (
    <div>
      <h2>Investment Portfolio</h2>

      <Suspense fallback={<p>Loading chart...</p>}>
        <InvestmentChart />
      </Suspense>
    </div>
  );
}
```

Here, the charting module is loaded when the Investment page renders.

### **What are the disadvantages of excessive lazy loading?**

1. Too many small chunks can increase network overhead.
2. Users may experience loading delays when navigating.
3. Poorly designed loading boundaries can cause layout shifts.
4. More complex error handling and deployment troubleshooting.
5. Excessive splitting can create unnecessary network waterfalls.

### **My optimization strategy**

- Keep critical components in the initial bundle.
- Lazy-load large and non-critical modules.
- Prefer route-based code splitting.
- Use component-level splitting for heavy widgets.
- Prefetch frequently accessed routes when appropriate.
- Measure performance before and after implementation.

**Senior React interview answer:**

No, I would not lazy-load every component in a React application.

I would identify components based on their size, usage frequency and business importance.

For example, in a banking dashboard, I would keep the header, navigation and initial dashboard content readily available, while lazy-loading modules such as Reports, Admin and heavy investment charts.

If we lazy-load every small component, it can introduce unnecessary network requests and loading delays.

My approach is to use route-based code splitting as the primary strategy and component-level lazy loading for large, non-critical components. I would validate the results using bundle analysis, Lighthouse and real-user monitoring.

## **Quick revision – all five scenarios**

| Interview scenario                     | Key technical solution                                  |
| -------------------------------------- | ------------------------------------------------------- |
| 5 MB initial bundle                    | Bundle analyzer, tree shaking, code splitting           |
| React.lazy doesn't reduce bundle       | Inspect static imports, chunks and Network              |
| Blank screen during loading            | Suspense, skeleton, Error Boundary                      |
| Lazy chunks fail in production         | Cache, CDN, base path, deployment assets                |
| Should every component be lazy-loaded? | No, selectively lazy-load large/non-critical components |

## **Additional senior-level follow-up questions**

1. What is the difference between prefetching and preloading in React?
2. How do you handle lazy-loaded component errors without refreshing the entire application?
3. How does React Suspense work internally with lazy loading?
4. How would you implement route-based code splitting with React Router?
5. How would you measure whether code splitting actually improved LCP?

These five follow-ups are useful next steps for mastering production-level React performance.&#x20;

# **Senior React Developer – Advanced Code Splitting & Lazy Loading**

Let's use a real-world banking application with Dashboard, Accounts, Transactions, Investments and Reports modules.

## **1. What is the difference between Prefetching and Preloading in React?**

Both techniques download resources before they are needed, but their priorities and timing are different.

- **Preloading:** Loads a resource that the current page will need soon, with high priority.
- **Prefetching:** Downloads a resource that might be needed in a future navigation, generally with lower priority.

### **Practical example**

Imagine a banking dashboard.

- Dashboard needs a chart library immediately → Preload.
- User is viewing Dashboard and may visit Reports next → Prefetch Reports.

### **Preloading example**

```javascript
import { lazy, Suspense } from "react";

const InvestmentChart = lazy(
  () => import("./InvestmentChart")
);

function InvestmentPage() {
  return (
    <Suspense fallback={<p>Loading chart...</p>}>
      <InvestmentChart />
    </Suspense>
  );
}
```

For a resource that the current page will definitely need, you can also use browser resource hints:

```html
<link
  rel="preload"
  href="/assets/critical-font.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>
```

### **Prefetching example**

Suppose the user is on the Dashboard and hovers over the Reports link.

```javascript
const loadReports = () => import("./Reports");

function ReportsLink() {
  return (
    <a
      href="/reports"
      onMouseEnter={loadReports}
      onFocus={loadReports}
    >
      Reports
    </a>
  );
}
```

The dynamic import starts downloading the Reports chunk before navigation.

### **Comparison**

| Feature  | Preloading                          | Prefetching                   |
| -------- | ----------------------------------- | ----------------------------- |
| Purpose  | Resource needed soon                | Resource may be needed later  |
| Priority | High                                | Generally low                 |
| Timing   | Current page loading                | Future navigation anticipated |
| Example  | Critical font or script             | Reports page chunk            |
| Risk     | Can compete with critical resources | Can waste bandwidth           |

**Senior-level point:** `React.lazy()` does not automatically mean prefetching. It loads the module when React first attempts to render that lazy component. A dynamic import can be called earlier to warm the module cache.

**Interview answer:**

Preloading is used for resources that the current page needs immediately or very soon, whereas prefetching is used for resources that may be needed during future navigation.

For example, in a banking application, I would prioritize loading critical dashboard resources and consider prefetching the Reports module when the user shows navigation intent, such as hovering over the Reports link.

I would use these techniques carefully because unnecessary preloading can compete with critical resources, while prefetching can consume bandwidth without being used.

## **2. How do you handle lazy-loaded component errors without refreshing the entire application?**

A lazy-loaded component can fail because of:

- Network failure.
- JavaScript chunk returning 404.
- CDN or deployment problems.
- Browser cache containing an outdated application version.
- Module evaluation errors.

`Suspense` handles loading, but it does not catch rejected lazy imports. We need an **Error Boundary**.

### **Step 1: Create an Error Boundary**

```javascript
import React from "react";

class LazyErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}
```

### **Step 2: Add retry functionality**

One important detail: simply resetting the Error Boundary may not retry the failed lazy import because React caches the lazy component's rejected promise.

For a retryable feature, we can create a lazy component factory and use a new component identity for each retry.

```javascript
import React, { lazy, Suspense, useState } from "react";

const createReportsComponent = () =>
  lazy(() => import("./Reports"));

function ReportsFeature() {
  const [attempt, setAttempt] = useState(0);

  const Reports = React.useMemo(
    () => createReportsComponent(),
    [attempt]
  );

  return (
    <LazyErrorBoundary
      key={attempt}
      fallback={
        <div>
          <p>Unable to load Reports.</p>
          <button onClick={() => setAttempt(v => v + 1)}>
            Retry
          </button>
        </div>
      }
    >
      <Suspense fallback={<p>Loading Reports...</p>}>
        <Reports />
      </Suspense>
    </LazyErrorBoundary>
  );
}
```

This creates a new lazy component identity on retry. It is useful for retrying transient failures, although the browser or bundler may still have cached a failed module request. Production retry logic should also account for network conditions and deployment errors.

### **Step 3: Keep the rest of the application working**

**Banking dashboard**

**Accounts**

Working normally

**Transactions**

Working normally

**Reports failed to load**

Show a local error message and retry without replacing the entire dashboard.

**Important:** Place Error Boundaries around independent features, not only around the entire application.

**Interview answer:**

I would handle lazy-loaded component failures using Error Boundaries around individual routes or features.

Suspense handles the loading state, whereas Error Boundaries catch rendering errors, including rejected lazy imports.

I would show a feature-specific error message with a retry option instead of crashing the entire application.

For retry functionality, I would handle the lazy import promise carefully because React caches the lazy component's promise. I would also investigate whether the failure is caused by network issues, stale assets or deployment problems.

## **3. How does React Suspense work internally with lazy loading?**

This is a good question for testing deeper React knowledge.

### **Step 1: Understand React.lazy()**

When we write:

```javascript
const Reports = React.lazy(
  () => import("./Reports")
);
```

React does not immediately download the Reports module.

It waits until the component is rendered for the first time.

### **Step 2: What happens internally?**

Consider this sequence:

1. **React starts rendering Reports**

   React encounters the lazy component.
2. **Module is not loaded yet**

   React.lazy starts the dynamic import and its promise is pending.
3. **React suspends rendering**

   The lazy component communicates the pending promise (a thenable) to React.
4. **Suspense displays fallback**

   React renders the nearest Suspense fallback, such as a skeleton loader.
5. **Module download completes**

   The import promise resolves, and React schedules the suspended rendering work again.
6. **Reports component renders**

   React uses the loaded module and displays the actual component.

### **Step 3: Code example**

```javascript
import React, { Suspense, lazy } from "react";

const Reports = lazy(() => import("./Reports"));

function App() {
  return (
    <div>
      <h1>Banking Dashboard</h1>

      <Suspense fallback={<p>Loading Reports...</p>}>
        <Reports />
      </Suspense>
    </div>
  );
}
```

### **Step 4: What if the import fails?**

There are two different outcomes:

| Promise status | React behavior                   |
| -------------- | -------------------------------- |
| Pending        | Suspense displays fallback       |
| Resolved       | React renders the component      |
| Rejected       | Error Boundary handles the error |

**Important senior-level concepts:**

- Suspense is not a general-purpose loading detector for every API call.
- It handles supported Suspense-enabled data sources, lazy component imports and other supported Suspense integrations.
- A normal `useEffect` API request does not automatically activate Suspense.
- Suspense boundaries can be nested to control loading independently.
- React controls when suspended work is retried and committed.

**Interview answer:**

React Suspense works with React.lazy by allowing React to handle components whose JavaScript modules are not yet available.

When React first renders a lazy component, the dynamic import starts. If the module is still loading, React suspends that rendering work and displays the fallback from the nearest Suspense boundary.

Once the import promise resolves, React retries the suspended rendering work and displays the component.

If the import promise rejects, the error is handled by an Error Boundary rather than the Suspense fallback.

This allows us to manage loading and error states independently for different application features.

## **4. How would you implement route-based code splitting with React Router?**

For a banking application, I would split major routes so users download only the JavaScript needed for the page they visit.

There are two common approaches:

- `React.lazy()` with `Suspense`.
- React Router's route-level `lazy` API (available in data routers).

### **Approach A: React.lazy with BrowserRouter**

This approach works with the familiar React Router configuration.

**Project structure:**

```plaintext
src/
 ├── components/
 │    └── PageLoader.jsx
 ├── pages/
 │    ├── Dashboard.jsx
 │    ├── Accounts.jsx
 │    ├── Transactions.jsx
 │    └── Reports.jsx
 ├── App.jsx
 └── main.jsx
```

**App.jsx**

```javascript
import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Accounts = lazy(() => import("./pages/Accounts"));
const Transactions = lazy(() => import("./pages/Transactions"));
const Reports = lazy(() => import("./pages/Reports"));

function PageLoader() {
  return <div>Loading page...</div>;
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
```

**What happens?**

- User visits `/` → Dashboard chunk loads.
- User visits `/accounts` → Accounts chunk loads.
- User visits `/transactions` → Transactions chunk loads.
- User visits `/reports` → Reports chunk loads.

Each route can have a separate JavaScript chunk, although bundlers may also create shared chunks.

### **Approach B: React Router route-level lazy API**

For an application using React Router's data router APIs, we can use its `lazy` route property.

```javascript
import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    lazy: () => import("./pages/Dashboard")
  },
  {
    path: "/accounts",
    lazy: () => import("./pages/Accounts")
  },
  {
    path: "/transactions",
    lazy: () => import("./pages/Transactions")
  },
  {
    path: "/reports",
    lazy: () => import("./pages/Reports")
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
```

Each lazy route module must export the route properties React Router expects, such as `Component`.

For example:

```javascript
// pages/Reports.jsx

export function Component() {
  return <h2>Reports Page</h2>;
}
```

React Router's `lazy` route API is different from `React.lazy`: it resolves route properties such as `Component`, `loader` and `ErrorBoundary`. It is designed for data routers.

### **Approach comparison**

| Feature        | React.lazy                          | React Router lazy                  |
| -------------- | ----------------------------------- | ---------------------------------- |
| API            | React API                           | React Router API                   |
| Works with     | Component rendering                 | Data router routes                 |
| Suspense       | Required for lazy component loading | Router manages route lazy loading  |
| Loading UI     | Suspense fallback                   | Router navigation state / fallback |
| Error handling | React Error Boundary                | Route Error Boundary               |

### **Senior-level improvements**

For a production banking application, I would also:

1. Add independent loading boundaries for major routes.
2. Use route-level error handling.
3. Keep common layout and navigation available.
4. Prefetch frequently accessed routes when appropriate.
5. Protect routes with authentication and authorization checks on the backend.
6. Test direct URL access and refresh on nested routes.

**Interview answer:**

I would implement route-based code splitting by using React.lazy with dynamic imports and Suspense, or React Router's route-level lazy API when using a data router.

For example, I would separate Dashboard, Accounts, Transactions and Reports into individual route modules.

When a user navigates to a particular route, the corresponding JavaScript chunk is downloaded instead of loading all application modules upfront.

I would also provide loading indicators, route-level error handling and verify the generated chunks using a bundle analyzer and the browser Network tab.

## **5. How would you measure whether code splitting actually improved LCP?**

**LCP (Largest Contentful Paint)** measures how long it takes for the largest visible content element to render.

Good LCP target:

Good LCP

&#x20;≤ 2.5 seconds at the 75th percentile.

### **Step 1: Measure before optimization**

Before implementing code splitting, I would collect:

- Lighthouse performance report.
- Chrome DevTools Performance trace.
- Initial JavaScript transfer size.
- LCP value.
- LCP element (hero image, heading, dashboard card, etc.).
- JavaScript execution and main-thread blocking time.

Example baseline:

**Before code splitting**

# **4.2s**

LCP

# **5 MB**

Initial JS (illustrative)

Illustrative baseline, not actual measurement.

### **Step 2: Implement code splitting**

```javascript
import { lazy, Suspense } from "react";

const Reports = lazy(() => import("./Reports"));
const Investments = lazy(() => import("./Investments"));

function Dashboard() {
  return (
    <>
      <h1>My Banking Dashboard</h1>

      <AccountSummary />

      <Suspense fallback={<p>Loading reports...</p>}>
        <Reports />
      </Suspense>

      <Suspense fallback={<p>Loading investments...</p>}>
        <Investments />
      </Suspense>
    </>
  );
}
```

Now the initial page does not need to download all Reports and Investments JavaScript upfront.

### **Step 3: Measure after optimization**

Repeat the same Lighthouse test under comparable conditions.

**Illustrative performance comparison**

BEFORE

# **4.2s**

LCP

AFTER

# **2.3s**

LCP

45.2% illustrative LCP improvement

The improvement must be measured; code splitting does not guarantee this result.

### **Step 4: Verify using Web Vitals**

I would use the `web-vitals` library to collect real-user LCP:

```bash
npm install web-vitals
```

```javascript
import { onLCP } from "web-vitals";

onLCP((metric) => {
  console.log("LCP:", metric.value);

  // Send metric to your monitoring endpoint.
});
```

I would monitor:

- LCP at p75.
- Initial JavaScript transfer size.
- JavaScript execution time.
- Long tasks.
- Route-level loading performance.
- Mobile and desktop separately.

### **Step 5: Important senior-level consideration**

Code splitting does not automatically improve LCP.

Consider this situation:

- Dashboard heading is the LCP element.
- Dashboard JavaScript is required to render the heading.
- You split Dashboard into a separate chunk.
- The browser now needs an additional request before rendering the heading.

In this case, code splitting could actually delay LCP.

Therefore, I would:

- Keep critical above-the-fold content available quickly.
- Lazy-load non-critical modules.
- Avoid unnecessary loading waterfalls.
- Prioritize the LCP image or resource.
- Measure actual rendering performance, not just bundle size.

**Interview answer:**

To measure whether code splitting improved LCP, I would first establish a baseline using Lighthouse and real-user monitoring.

I would record the initial JavaScript payload, LCP value, LCP element and JavaScript execution time.

After implementing route-based code splitting, I would repeat the tests under comparable conditions and compare the results.

I would also monitor real-user LCP at the 75th percentile separately for mobile and desktop using the web-vitals library or a RUM platform.

One important point is that reducing bundle size does not automatically improve LCP. I would ensure that critical above-the-fold content is not delayed by additional JavaScript requests.

## **Final revision: Five concepts to remember**

| Concept         | Key interview point                                       |
| --------------- | --------------------------------------------------------- |
| Prefetching     | Download resources for possible future navigation         |
| Preloading      | Prioritize resources needed by the current page           |
| Error Boundary  | Handle lazy component loading failures                    |
| Suspense        | Show fallback while supported rendering work is suspended |
| Route splitting | Download route-specific JavaScript when needed            |
| LCP measurement | Compare lab and real-user performance before and after    |

**My recommendation for your senior React interview:** Be ready to explain not only how you implement code splitting, but also how you prove that it improved initial loading without making navigation slower.

To prove that **code splitting improved initial loading without making navigation slower**, I would perform a before-and-after performance comparison and measure both initial page loading and subsequent route navigation.

I would use a banking dashboard with Dashboard, Accounts, Transactions and Reports routes as an example.

## **1. Establish baseline performance (before code splitting)**

First, measure the application without code splitting.

Use:

- Chrome DevTools → Network
- Chrome DevTools → Performance
- Lighthouse
- React DevTools Profiler
- Web Vitals

Record these metrics:

| Metric                   | Before (example) |
| ------------------------ | ---------------- |
| Initial JS transfer size | 5 MB             |
| LCP                      | 4.2 sec          |
| Dashboard loading        | 4.5 sec          |
| Reports navigation       | 0.5 sec          |

These are illustrative values, not actual benchmark results.

## **2. Implement code splitting**

```javascript
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));
const Reports = lazy(() => import("./Reports"));
const Transactions = lazy(() => import("./Transactions"));

function App() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/transactions" element={<Transactions />} />
      </Routes>
    </Suspense>
  );
}
```

Now the application can download route-specific JavaScript only when required.

## **3. Measure initial loading after code splitting**

Repeat the same tests under the same conditions.

| Metric                   | Before  | After (example) |
| ------------------------ | ------- | --------------- |
| Initial JS transfer size | 5 MB    | 1.8 MB          |
| LCP                      | 4.2 sec | 2.4 sec         |
| Dashboard loading        | 4.5 sec | 2.6 sec         |
| Reports navigation       | 0.5 sec | 0.9 sec         |

Initial loading improved

Initial JavaScript decreased from 5 MB to 1.8 MB, and LCP improved from 4.2 seconds to 2.4 seconds.

But navigation became slower

Reports navigation increased from 0.5 seconds to 0.9 seconds because its JavaScript must now be downloaded when the user visits the route.

This is the trade-off we need to optimize.

## **4. How would you improve navigation speed?**

I would use these techniques:

### **A. Prefetch frequently accessed routes**

Download the Reports module when the user shows navigation intent.

```javascript
const loadReports = () => import("./Reports");

function ReportsLink() {
  return (
    <Link
      to="/reports"
      onMouseEnter={loadReports}
      onFocus={loadReports}
    >
      Reports
    </Link>
  );
}
```

The module can be fetched before the user navigates.

### **B. Use skeleton loading**

```javascript
<Suspense fallback={<ReportsSkeleton />}>
  <Reports />
</Suspense>
```

This avoids showing a blank screen.

### **C. Avoid unnecessary chunk splitting**

Do not split every small component.

Keep commonly used components and shared dependencies efficiently bundled.

### **D. Cache static assets**

Use content-hashed filenames and appropriate CDN/browser caching headers.

This helps returning users avoid downloading unchanged chunks again.

### **E. Optimize expensive rendering**

Use React Profiler to identify unnecessary renders and optimize expensive components where measurements justify it.

## **5. How would you prove the improvement in production?**

I would use three levels of measurement.

| Level      | What I measure                           | Tool                          |
| ---------- | ---------------------------------------- | ----------------------------- |
| Build      | Initial bundle and chunk sizes           | Vite Bundle Visualizer        |
| Lab        | LCP, navigation timing, loading behavior | Lighthouse, Playwright        |
| Production | Real-user LCP and route navigation       | Web Vitals, Sentry or Datadog |

For Core Web Vitals, I would monitor p75 separately for mobile and desktop:

- LCP: ≤ 2.5 seconds.
- INP: ≤ 200 milliseconds.
- CLS: ≤ 0.1.

I would also measure route navigation performance independently because LCP is primarily a page-loading metric, not a complete measure of SPA navigation responsiveness.

## **6. Automate performance testing in Jenkins**

My CI/CD pipeline would look like this:

1. Build React application
2. Analyze initial JavaScript bundle size
3. Deploy to staging
4. Run Lighthouse performance tests
5. Run Playwright route navigation tests
6. Compare against performance budgets
7. Fail the build if agreed regression thresholds are exceeded

Example Playwright navigation test:

```javascript
import { test, expect } from "@playwright/test";

test("Reports navigation works", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("link", {
    name: "Reports"
  }).click();

  await expect(
    page.getByRole("heading", {
      name: "Reports"
    })
  ).toBeVisible();
});
```

I would collect navigation timings and chunk request timings as well, rather than relying only on the visibility assertion.

## **7. Senior React Developer – Interview answer**

I would prove the improvement using a before-and-after performance comparison.

First, I would measure the initial JavaScript payload, LCP, and initial page loading time before implementing code splitting.

After implementing route-based code splitting, I would repeat the measurements under the same network and device conditions.

However, code splitting can improve initial loading while making subsequent navigation slower because the route-specific JavaScript needs to be downloaded.

To address that, I would use prefetching for frequently accessed routes, appropriate caching, skeleton loaders and avoid unnecessary chunk splitting.

I would measure initial page performance separately from SPA route navigation performance.

Finally, I would validate the improvements using Lighthouse, Playwright and real-user monitoring, and introduce performance budgets in Jenkins to prevent future regressions.

My objective is not just to reduce bundle size, but to improve the complete user experience without introducing navigation delays.

**One important senior-level takeaway:** Never claim success just because the initial bundle decreased. Prove that initial loading improved, route navigation remains responsive, and real-user performance metrics did not regress.

# **How to prove code splitting improved performance in a real React application**

In a senior React interview, I would explain this using **three measurable outcomes**:

1. Initial page loading improved.
2. Route navigation remains fast.
3. Real-user performance metrics do not regress.

Let's take a banking dashboard with Dashboard, Accounts, Transactions and Reports.

## **1. Prove initial loading improved**

First, establish a baseline before implementing code splitting.

### **Before vs after measurements**

The following is an illustrative performance report:

| Metric              | Before  | After   |
| ------------------- | ------- | ------- |
| Initial JS transfer | 5 MB    | 1.8 MB  |
| LCP                 | 4.2 sec | 2.4 sec |
| FCP                 | 2.5 sec | 1.5 sec |
| Initial page load   | 4.5 sec | 2.6 sec |

**Initial JavaScript transfer size**

Before

**5 MB**

After

**1.8 MB**

64% reduction in initial JavaScript transfer

Illustrative values only.

### **How to collect the evidence**

**Chrome DevTools → Network → JS**

- Enable Disable cache for a cold-load test.
- Use the same network throttling profile.
- Reload the application.
- Record transferred JavaScript bytes.
- Identify which chunks load initially.

**Lighthouse**

Run the same URL with the same device settings before and after.

Record LCP, FCP, TBT and other diagnostics.

Important: Compare multiple runs using the same test environment. Don't rely on one Lighthouse score.

## **2. Prove route navigation remains responsive**

Reducing initial bundle size is not enough. We must prove that Reports and Transactions still open quickly.

For example, after code splitting:

| Route navigation         | Before | After  |
| ------------------------ | ------ | ------ |
| Dashboard → Accounts     | 300 ms | 350 ms |
| Dashboard → Transactions | 400 ms | 450 ms |
| Dashboard → Reports      | 500 ms | 900 ms |

The Reports route has become slower because its JavaScript is downloaded on demand.

### **Step A: Measure route navigation**

Use Chrome DevTools Performance and Network tabs.

Measure:

- Navigation click to route content visible.
- JavaScript chunk download duration.
- React rendering and commit time.
- API response duration.
- Time until the page becomes usable.

For a single-page React application, `performance.mark()` can help measure navigation:

```javascript
function handleReportsClick() {
  performance.mark("reports-navigation-start");

  navigate("/reports");
}
```

Inside the Reports page:

```javascript
import { useEffect } from "react";

function Reports() {
  useEffect(() => {
    performance.mark("reports-navigation-ready");

    performance.measure(
      "reports-navigation",
      "reports-navigation-start",
      "reports-navigation-ready"
    );

    const measurement = performance.getEntriesByName(
      "reports-navigation"
    ).at(-1);

    console.log(
      "Reports navigation:",
      measurement?.duration
    );
  }, []);

  return <h1>Reports</h1>;
}
```

This is a simplified measurement of when the component mounts, not necessarily when the page is fully usable. For production, I would define a meaningful readiness point, such as the report heading and primary data being available.

### **Step B: Improve slow navigation**

If Reports navigation increases from 500 ms to 900 ms, I would investigate:

1. Can we prefetch the Reports chunk when the user hovers over the Reports link?
2. Can we cache the chunk using content-hashed filenames?
3. Can we optimize large charting dependencies?
4. Can we show a skeleton while loading?
5. Can we avoid unnecessary API requests during route transitions?

Example prefetch:

```javascript
const loadReports = () => import("./Reports");

<Link
  to="/reports"
  onMouseEnter={loadReports}
  onFocus={loadReports}
>
  Reports
</Link>
```

Then repeat the same navigation tests.

**Example navigation improvement**

Before prefetching

# **900 ms**

After prefetching

# **450 ms**

Illustrative navigation timings.

The objective is to reduce the initial payload without introducing noticeable delays when users move between important routes.

## **3. Prove real-user performance metrics did not regress**

This is where senior developers should go beyond Lighthouse.

Lighthouse runs in a controlled environment. Real users have different devices, browsers, network speeds and usage patterns.

I would integrate the `web-vitals` library.

### **Step A: Collect Core Web Vitals**

Install:

```bash
npm install web-vitals
```

Create `performanceMonitoring.js`:

```javascript
import {
  onLCP,
  onINP,
  onCLS
} from "web-vitals";

function sendMetric(metric) {
  fetch("/api/performance-metrics", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      id: metric.id,
      page: window.location.pathname
    }),
    keepalive: true
  });
}

onLCP(sendMetric);
onINP(sendMetric);
onCLS(sendMetric);
```

Initialize this once in your application entry point:

```javascript
import "./performanceMonitoring";
```

In production, I would also:

- Include device category and application version.
- Use an appropriate authenticated telemetry endpoint.
- Avoid sending account details, tokens or sensitive banking information.
- Batch or sample telemetry to control overhead.

### **Step B: Compare p75 metrics**

Core Web Vitals should be evaluated at the 75th percentile, separately for mobile and desktop.

| Metric | Good threshold | What it measures           |
| ------ | -------------- | -------------------------- |
| LCP    | ≤ 2.5 sec      | Largest content rendering  |
| INP    | ≤ 200 ms       | Interaction responsiveness |
| CLS    | ≤ 0.1          | Visual stability           |

Example production comparison:

| Metric          | Before  | After   | Result                    |
| --------------- | ------- | ------- | ------------------------- |
| Mobile LCP p75  | 3.8 sec | 2.4 sec | Improved                  |
| Mobile INP p75  | 180 ms  | 175 ms  | No regression             |
| Mobile CLS p75  | 0.05    | 0.06    | No significant regression |
| Desktop LCP p75 | 2.8 sec | 2.0 sec | Improved                  |
| Desktop INP p75 | 120 ms  | 125 ms  | No significant regression |

All values are illustrative, not actual production measurements.

### **Step C: Compare the correct user groups**

I would compare:

- Mobile versus desktop.
- New versus returning users.
- Different application routes.
- Different browser types.
- Different application versions.
- Users on slower network connections.

I would also investigate whether a performance improvement on Dashboard caused a regression on Reports.

## **4. Introduce performance regression checks in Jenkins**

I would automate these checks so that performance does not deteriorate in future releases.

**Jenkins performance pipeline**

1. Checkout code and install dependencies.
2. Run unit and integration tests.
3. Build production React application.
4. Analyze initial bundle size and chunk sizes.
5. Deploy to staging.
6. Run Lighthouse CI against critical routes.
7. Run Playwright navigation performance tests.
8. Compare results against agreed performance budgets.
9. Approve deployment if performance checks pass.

Example performance budgets:

```javascript
const performanceBudget = {
  initialJsTransfer: 2000, // KB
  lcp: 2500,                // ms
  inp: 200,                 // ms
  cls: 0.1
};
```

These are example targets. The actual budgets should be established using the application's baseline and business requirements.

**Important distinction:** Jenkins can check lab performance and bundle budgets before deployment. It cannot prove future real-user p75 performance. For that, I would monitor production RUM after release and use alerts and rollback criteria.

## **5. Final proof: What evidence would I present to my manager?**

I would prepare a before-and-after performance report.

**Performance acceptance report**

**Initial loading**

Improved

- Initial JS: 5 MB → 1.8 MB
- LCP: 4.2 sec → 2.4 sec

**Route navigation**

Validated

- Dashboard, Accounts, Transactions and Reports tested.
- Chunk download and route readiness measured.
- Prefetching applied where beneficial.

**Real-user performance**

No regression

- Mobile and desktop p75 metrics compared.
- LCP, INP and CLS monitored.
- No significant regression against agreed thresholds.

**CI/CD**

Automated

- Bundle size budget.
- Lighthouse CI.
- Playwright navigation checks.
- Production monitoring.

## **6. Senior React Developer interview answer**

I would prove the improvement through three levels of measurement.

First, for initial loading, I would compare the initial JavaScript transfer size, LCP and FCP before and after code splitting using Chrome DevTools and Lighthouse.

Second, for navigation performance, I would measure the time from clicking a route until its important content becomes usable. I would inspect chunk download time, API latency and React rendering. If a route becomes slower, I would consider prefetching, caching and optimizing its dependencies.

Third, I would monitor real-user performance using the web-vitals library or a RUM platform. I would compare p75 LCP, INP and CLS separately for mobile and desktop.

Finally, I would introduce performance budgets and automated Lighthouse and Playwright checks in Jenkins, while continuing to monitor production metrics after deployment.

My goal is to reduce initial loading time without negatively affecting navigation or the overall user experience.

**One key point to remember for your interview:** A smaller bundle is not proof of a faster application. The proof is improved initial loading, acceptable route navigation and stable real-user performance after deployment.
