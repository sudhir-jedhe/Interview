### **Approach 3: Monitor by device and network**

I would segment performance data by:

- Mobile vs desktop.
- Browser.
- Geography.
- Network conditions.
- Application route.
- Application version.

For example, our dashboard might load quickly on desktop but slowly on mobile devices.

Segmented monitoring helps identify the actual bottleneck.

**Senior-level interview answer:**

"I would integrate the web-vitals library into the production application and send LCP, INP and CLS measurements to our monitoring backend. I would track the 75th percentile, segment results by device and route, and use Lighthouse and Chrome DevTools to investigate problematic pages. I would also establish performance budgets in CI/CD to prevent regressions."

## **8. How would you investigate a React application that works fast locally but loads slowly in production?**

This is an important senior-level troubleshooting scenario.

**Scenario:**

Our React application works perfectly on a developer's machine, but production users report that the dashboard takes 8–10 seconds to load.

I would not immediately assume React rendering is the problem. I would investigate the entire request and rendering lifecycle.

### **Step 1: Reproduce the production issue**

Test with:

- Production build.
- Production-like server.
- Mobile network throttling.
- CPU throttling.
- Different browsers and devices.

Compare the same route and data conditions.

### **Step 2: Check the Network tab**

Open Chrome DevTools → Network.

Investigate:

- JavaScript download time.
- CSS download time.
- API response time.
- Image loading time.
- Font loading time.
- Cache status.
- Network request waterfall.

Example:

| Resource     | Issue             | Possible solution                |
| ------------ | ----------------- | -------------------------------- |
| main.js      | Large bundle      | Code splitting                   |
| dashboard.js | Slow download     | Compression and CDN              |
| products API | Slow response     | Backend optimization and caching |
| hero image   | Large file        | Image optimization               |
| fonts        | Delayed rendering | WOFF2 and preload                |

### **Step 3: Analyze bundle size**

Generate the production build and inspect the bundle.

```bash
npm run build
```

Check for:

- Large dependencies.
- Duplicate packages.
- Missing tree shaking.
- Unnecessary imports.
- Excessive third-party libraries.

### **Step 4: Check Core Web Vitals**

Investigate:

- LCP: Is the largest visible content loading slowly?
- INP: Are interactions delayed?
- CLS: Is the page shifting while resources load?

### **Step 5: Investigate API performance**

Check:

- Slow backend endpoints.
- Sequential API calls that could run in parallel.
- Duplicate requests.
- Large API responses.
- Missing caching.
- Unnecessary repeated data fetching.

Example: Avoid sequential requests when the operations are independent.

Instead of:

```javascript
const users = await fetchUsers();
const products = await fetchProducts();
const reports = await fetchReports();
```

Use:

```javascript
const [users, products, reports] = await Promise.all([
  fetchUsers(),
  fetchProducts(),
  fetchReports(),
]);
```

Use this only when the requests are independent and parallel execution is appropriate.

### **Step 6: Investigate JavaScript execution**

A large bundle may download quickly but take a long time to parse, compile and execute.

Use Chrome Performance to identify:

- Long tasks.
- Heavy JavaScript execution.
- Excessive event handlers.
- Expensive rendering.
- Large DOM trees.
- Unnecessary component updates.

### **Step 7: Check server and CDN configuration**

Verify:

- Gzip/Brotli compression.
- CDN cache hit ratio.
- Browser caching headers.
- Server response time.
- TLS and connection overhead.
- Static asset delivery regions.

### **Step 8: Compare local and production environments**

Common differences:

| Local environment        | Production environment  |
| ------------------------ | ----------------------- |
| Development server       | Production server/CDN   |
| Fast local network       | Real user network       |
| Small test data          | Large production data   |
| No real CDN latency      | CDN and origin requests |
| Development dependencies | Production dependencies |
| Local API                | Remote backend          |
| Limited concurrent users | Real traffic            |

### **Production debugging workflow**

**User reports slow application**

**Network investigation**

API · JavaScript · CSS · Images

**Bundle analysis**

Code size and execution

**API analysis**

Latency and caching

**Rendering analysis**

React and browser profiling

**Infrastructure**

CDN and server

**Identify root cause → Optimize → Measure again**

**Senior-level interview answer:**

"First, I would reproduce the issue using the production build and production-like network conditions. I would inspect the Network tab to identify slow assets and APIs, analyze the bundle size, and measure Core Web Vitals.

Then I would use Chrome Performance and React Profiler to distinguish network bottlenecks from JavaScript execution and rendering problems. I would also investigate CDN caching, compression and backend response times.

After identifying the root cause, I would implement targeted optimizations and compare real-user performance before and after deployment."

## **Final quick revision**

| Question                       | Key concept                                         |
| ------------------------------ | --------------------------------------------------- |
| Development vs production      | Debugging vs optimized build                        |
| Tree shaking                   | Remove unused exports                               |
| Code splitting vs lazy loading | Divide bundles vs load when needed                  |
| Reduce JavaScript bundle       | Analyze, split, tree shake, optimize                |
| Gzip vs Brotli                 | HTTP compression                                    |
| Static asset caching           | Content hashes + cache headers + CDN                |
| Core Web Vitals                | LCP, INP, CLS                                       |
| Slow production application    | Network + bundle + API + rendering + infrastructure |

## **Additional senior-level scenario questions**

1. Your application has a good Lighthouse score but users still report slow performance. How would you investigate?
2. After deploying a new React version, users continue seeing the old application. How would you troubleshoot browser and CDN caching?
3. How would you establish a JavaScript bundle-size budget in CI/CD?
4. How would you optimize a dashboard containing 20 API-dependent widgets?
5. How would you prevent performance regressions across multiple independently deployed React micro-frontends?

**Key takeaway for senior interviews:** Production performance is not just about React rendering. It involves the complete delivery pipeline: build optimization, network transfer, caching, JavaScript execution, browser rendering, backend APIs and real-user monitoring.

# **Senior React Interview – Advanced Production Performance Scenarios**

These five scenarios test whether you can diagnose real production problems, design performance controls and establish standards across multiple React teams.

## **1. Your application has a good Lighthouse score but users still report slow performance. How would you investigate?**

**Scenario:**

Our React banking application gets a Lighthouse performance score of 95, but customers report that the dashboard takes several seconds to become usable.

I would explain that Lighthouse is not the complete picture of real-user performance.

### **Step 1: Understand lab data vs real-user data**

| Lighthouse                    | Real User Monitoring (RUM)             |
| ----------------------------- | -------------------------------------- |
| Simulated test                | Actual user experience                 |
| Controlled environment        | Real devices and networks              |
| Specific test conditions      | Different browsers and geographies     |
| Useful for identifying issues | Useful for understanding actual impact |

A high Lighthouse score does not guarantee that every user experiences fast performance.

### **Step 2: Collect real-user metrics**

I would collect:

- LCP – Largest Contentful Paint.
- INP – Interaction to Next Paint.
- CLS – Cumulative Layout Shift.
- API response time.
- JavaScript errors.
- Page load and route transition timings.

Example:

```javascript
import { onLCP, onINP, onCLS } from "web-vitals";

function reportMetric(metric) {
  fetch("/api/rum", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      route: location.pathname,
    }),
    keepalive: true,
  });
}

onLCP(reportMetric);
onINP(reportMetric);
onCLS(reportMetric);
```

In production, I would use sampling, privacy controls and a reliable analytics ingestion strategy.

### **Step 3: Segment the performance data**

I would investigate whether the issue affects:

- Mobile or desktop users.
- Specific browsers.
- Specific geographical regions.
- Particular application routes.
- Users on slower networks.
- Specific application versions.

For example, desktop users might experience an LCP of 1.8 seconds, while mobile users experience 5 seconds.

This points towards a device, network or resource-loading issue.

### **Step 4: Investigate JavaScript execution**

A page can download quickly but still feel slow because of heavy JavaScript execution.

I would inspect Chrome Performance for:

- Long-running JavaScript tasks.
- Main-thread blocking.
- Expensive calculations.
- Large component trees.
- Excessive rendering.
- Third-party scripts.

### **Step 5: Investigate API performance**

Check whether the dashboard waits for multiple APIs before becoming usable.

I would examine:

- API latency.
- Waterfall dependencies.
- Duplicate requests.
- Large response payloads.
- Backend bottlenecks.

### **Step 6: Check production infrastructure**

Investigate CDN performance, cache hit ratio, server response time, compression and geographic distribution.

**Senior-level interview answer:**

"I would not rely only on Lighthouse. I would compare lab results with real-user monitoring data. I would segment users by device, browser, geography and route, then investigate Core Web Vitals, API latency, JavaScript execution and CDN performance. My goal would be to identify the actual bottleneck experienced by users rather than optimize a score that may not represent their experience."

## **2. After deploying a new React version, users continue seeing the old application. How would you troubleshoot browser and CDN caching?**

**Scenario:**

We deployed version 2.0 of our React application, but some customers still see version 1.0. Other customers see a blank screen because the old HTML references JavaScript files that are no longer available.

This is commonly related to incorrect cache configuration, CDN invalidation or deployment sequencing.

### **Step 1: Inspect browser caching**

Open Chrome DevTools → Network and check:

- Is the HTML document served from memory cache or disk cache?
- Are JavaScript and CSS files returning `304 Not Modified`?
- Are old hashed filenames being requested?
- Are the response headers correct?

Check the `Cache-Control` header.

### **Step 2: Use different caching policies**

I would configure different caching policies for HTML and fingerprinted assets.

| Resource                   | Recommended caching                  |
| -------------------------- | ------------------------------------ |
| `index.html`               | `no-cache` or short revalidation     |
| Hashed JavaScript          | One year, immutable                  |
| Hashed CSS                 | One year, immutable                  |
| Images with content hashes | One year, immutable                  |
| API responses              | Based on data freshness requirements |
| Service worker             | Carefully controlled update strategy |

Example:

```http
# index.html
Cache-Control: no-cache
```

```http
# main-a83f91.js
Cache-Control: public, max-age=31536000, immutable
```

The important point is that HTML must discover the latest asset references, while fingerprinted assets can safely be cached for a long time.

### **Step 3: Investigate CDN caching**

I would inspect:

- CDN cache hit and miss ratios.
- CDN cache keys.
- Cache TTL.
- Origin response headers.
- Whether the correct deployment is available at every edge location.
- Whether the CDN is caching HTML longer than intended.

If necessary, invalidate the HTML entry point and other non-fingerprinted assets.

I would avoid unnecessarily invalidating every hashed JavaScript and CSS file.

### **Step 4: Check deployment sequencing**

A common production issue occurs when old JavaScript files are deleted before all users have received the new HTML.

A safer deployment process is:

1. Upload the new hashed JavaScript and CSS files.
2. Verify that the new assets are accessible.
3. Deploy the new HTML referencing those assets.
4. Invalidate or revalidate the HTML cache.
5. Keep old hashed assets available for a suitable retention period.
6. Monitor errors and deployment health.

### **Step 5: Check service workers**

A service worker can continue serving an older cached application shell.

I would investigate:

- Service worker registration.
- Cache versioning.
- `install` and `activate` events.
- Old cache deletion.
- Update notification behavior.
- Whether a new worker is waiting to activate.

Example cache versioning:

```javascript
const CACHE_NAME = "banking-app-v2";

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      ),
  );
});
```

This is a simplified example; production service-worker updates must also account for existing tabs and safe activation.

### **Step 6: Handle deployment version visibility**

I would expose an application version through a build-time environment variable.

```javascript
console.log("App version:", import.meta.env.VITE_APP_VERSION);
```

We can also expose the version in an application diagnostics endpoint or monitoring dashboard.

This helps identify which version users are actually running.

**Senior-level interview answer:**

"I would inspect browser cache headers, CDN cache behavior and service-worker updates. My preferred approach is content-hashed assets with long-term immutable caching and HTML with revalidation. I would also use safe deployment sequencing, retain previous assets temporarily and monitor application versions so users don't experience stale releases or missing chunk errors."

## **3. How would you establish a JavaScript bundle-size budget in CI/CD?**

**Scenario:**

We have eight React development teams. Every team introduces new dependencies and features. Over time, the initial JavaScript bundle grows from 400 KB to 2 MB.

I would establish performance budgets and enforce them automatically through CI/CD.

### **Step 1: Establish a baseline**

First, analyze the production build.

Identify:

- Initial JavaScript size.
- Initial CSS size.
- Individual route chunk sizes.
- Largest dependencies.
- Compressed transfer sizes.
- Shared vendor chunks.

Example baseline:

| Asset           | Current size | Proposed budget |
| --------------- | ------------ | --------------- |
| Initial JS      | 400 KB       | 350 KB          |
| Initial CSS     | 100 KB       | 80 KB           |
| Dashboard chunk | 250 KB       | 200 KB          |
| Payments chunk  | 180 KB       | 180 KB          |

These are illustrative budgets. Actual thresholds should be based on application requirements and measured user performance.

### **Step 2: Choose the right measurement**

I would track two different measurements:

1. **Raw or minified asset size:** Useful for detecting bundle growth.
2. **Compressed transfer size:** Useful for understanding network cost.

For example, a 500 KB JavaScript file might transfer as a significantly smaller Brotli-compressed file.

I would not compare a compressed size against a raw-size budget.

### **Step 3: Configure bundle analysis**

For a Vite application, we can use Rollup Visualizer.

Install:

```bash
npm install -D rollup-plugin-visualizer
```

Example:

```javascript
// vite.config.js

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: "dist/stats.html",
      gzipSize: true,
      brotliSize: true,
      open: false,
    }),
  ],
});
```

This generates a report that helps identify large dependencies and chunks.

### **Step 4: Enforce budgets in CI/CD**

A simple CI workflow could be:

```plaintext
Developer creates Pull Request
          |
          v
Install dependencies
          |
          v
Run tests and lint
          |
          v
Generate production build
          |
          v
Analyze bundle sizes
          |
          v
Compare against budget
          |
     +----+----+
     |         |
   Within    Exceeds
   budget    budget
     |         |
     v         v
  Continue   Fail CI
     |
     v
  Deploy
```

Example GitHub Actions workflow:

```yaml
name: React Performance Check

on:
  pull_request:

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22

      - run: npm ci

      - run: npm run build

      - name: Check bundle budget
        run: npm run check:bundle
```

The `check:bundle` script would run a custom size-checking script or a bundle-budget tool that compares the generated production assets against configured limits.

### **Step 5: Define team-level rules**

I would introduce the following standards:

- No unexpected increase in initial JavaScript size.
- Large dependencies require justification.
- New routes should use appropriate code splitting.
- Unused dependencies must be removed.
- Bundle reports should be reviewed during pull requests.
- Performance regressions require approval or remediation.

### **Step 6: Monitor after deployment**

Passing CI does not guarantee good real-user performance.

I would also monitor:

- LCP and INP.
- Initial JavaScript transfer size.
- Route-specific chunk downloads.
- JavaScript errors.
- Real-user performance by application version.

**Senior-level interview answer:**

"I would establish baseline budgets for initial JavaScript, CSS and route-specific chunks. I would generate production builds in CI, analyze raw and compressed asset sizes, and fail pull requests when agreed thresholds are exceeded. I would also publish bundle reports for developers and track real-user performance after deployment."

## **4. How would you optimize a dashboard containing 20 API-dependent widgets?**

**Scenario:**

Our React financial dashboard contains 20 widgets:

- Account balance.
- Investment summary.
- Transaction history.
- Portfolio performance.
- Insurance details.
- Loan summary.
- Tax information.
- Retirement projection.
- And other widgets.

Currently, all 20 APIs are called when the dashboard loads. The page takes several seconds to become usable.

I would optimize API execution, rendering, loading priorities and caching.

### **Step 1: Prioritize widgets**

Not every widget is equally important.

I would categorize them:

| Priority | Widgets                            | Loading strategy                |
| -------- | ---------------------------------- | ------------------------------- |
| High     | Account balance, portfolio summary | Load immediately                |
| Medium   | Recent transactions, loan summary  | Load in parallel                |
| Low      | Historical reports, tax analysis   | Load on demand or near viewport |

This ensures that the most important content appears first.

### **Step 2: Execute independent API requests in parallel**

Avoid unnecessary sequential API calls.

```javascript
const results = await Promise.all([
  fetchAccountBalance(),
  fetchPortfolio(),
  fetchTransactions(),
  fetchLoanDetails(),
]);
```

However, I would not necessarily call all 20 APIs at once.

I would use priority-based concurrency, backend aggregation where appropriate, and lazy loading for noncritical widgets.

### **Step 3: Use TanStack Query for API management**

TanStack Query helps with caching, request deduplication, background refetching and request lifecycle management.

Example:

```javascript
import { useQuery } from "@tanstack/react-query";

function AccountBalance() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["account-balance"],
    queryFn: fetchAccountBalance,
    staleTime: 60_000,
  });

  if (isLoading) return <p>Loading balance...</p>;

  if (isError) return <p>Unable to load balance</p>;

  return <h2>{data.balance}</h2>;
}
```

Each widget can manage its own API state without requiring the entire dashboard to wait for every request.

The `staleTime` should be selected according to the data's freshness requirements. Financial balances and transaction information may need stricter freshness rules than historical charts.

### **Step 4: Implement independent loading and error states**

One failed widget should not break the entire dashboard.

```js
function DashboardWidget({ loading, error, children }) {
  if (loading) {
    return <div className="skeleton">Loading...</div>;
  }

  if (error) {
    return <div>Unable to load this widget.</div>;
  }

  return <section>{children}</section>;
}
```

Use appropriate error boundaries for rendering errors as well.

### **Step 5: Lazy-load noncritical widgets**

```javascript
import { lazy, Suspense } from "react";

const TaxReport = lazy(() => import("./widgets/TaxReport"));

function Dashboard() {
  return (
    <>
      <AccountBalance />
      <PortfolioSummary />

      <Suspense fallback={<p>Loading tax report...</p>}>
        <TaxReport />
      </Suspense>
    </>
  );
}
```

For below-the-fold widgets, I would also consider triggering their API requests only when they approach the viewport.

### **Step 6: Use skeleton loading**

Instead of displaying a blank page, show placeholders matching the expected layout.

**Dashboard loading example**

Illustrative skeleton layout while independent widgets load.

### **Step 7: Prevent unnecessary rendering**

I would:

- Keep widget state local.
- Use `React.memo` where profiling shows a benefit.
- Avoid recreating expensive objects unnecessarily.
- Virtualize long transaction lists.
- Avoid recalculating large financial projections on every render.
- Use `useMemo` for genuinely expensive calculations.

### **Step 8: Consider backend aggregation**

If 20 independent APIs cause excessive network overhead, I would discuss a dashboard aggregation endpoint with the backend team.

For example:

```http
GET /api/dashboard/summary
```

The backend could aggregate independent services and return a structured response.

However, I would ensure that one slow downstream service does not unnecessarily delay every dashboard widget. The aggregation API should support partial results or separate critical and noncritical data where appropriate.

### **Recommended architecture**

**React Dashboard**

**Critical widgets**

Immediate API requests

**Deferred widgets**

Lazy loading

**TanStack Query**

Caching · Deduplication · Refetching

**Backend APIs / Dashboard Aggregation**

**Senior-level interview answer:**

"I would first classify the 20 widgets based on business priority. Critical widgets would load immediately, preferably in parallel, while noncritical widgets would load on demand or near the viewport. I would use TanStack Query for caching and request deduplication, independent skeleton and error states for each widget, and virtualization for large lists. If API overhead becomes significant, I would evaluate backend aggregation with partial-result support."

## **5. How would you prevent performance regressions across multiple independently deployed React micro-frontends?**

**Scenario:**

Our enterprise banking application has five micro-frontends:

- Customer Dashboard.
- Payments.
- Investments.
- Insurance.
- Reports.

Each micro-frontend has a separate development team, repository and deployment pipeline.

One team introduces a large dependency, another introduces excessive API calls, and another causes CSS or rendering performance issues.

As a senior developer, I would establish centralized performance governance while allowing teams to deploy independently.

### **Step 1: Establish performance standards**

Define common performance targets for every micro-frontend.

For example:

| Metric             | Target                   |
| ------------------ | ------------------------ |
| Initial JavaScript | Team-defined budget      |
| LCP                | ≤ 2.5 seconds            |
| INP                | ≤ 200 ms                 |
| CLS                | ≤ 0.1                    |
| API response time  | Application-specific SLO |
| JavaScript errors  | Monitored and alerted    |

I would establish separate budgets for:

- Each micro-frontend.
- The overall application shell.
- Shared dependencies.
- Initial route loading.

This prevents one team from consuming the entire performance budget.

### **Step 2: Implement independent CI/CD performance checks**

Each micro-frontend should generate a production build and validate its own bundle size.

Example:

```plaintext
Payments MFE Pull Request
          |
          v
       Run Tests
          |
          v
    Production Build
          |
          v
     Bundle Analysis
          |
          v
    Performance Budget
          |
     +----+----+
     |         |
    Pass      Fail
     |         |
     v         v
  Deploy    Block PR
```

I would also run integration-level performance tests against the host application because individually optimized micro-frontends can still create a slow combined application.

### **Step 3: Manage shared dependencies**

A common problem is that multiple micro-frontends bundle their own copies of React or other large libraries.

For example:

```plaintext
Host Application
  |
  |-- React
  |
  |-- Payments MFE
  |      |-- React copy
  |
  |-- Investments MFE
  |      |-- React copy
  |
  |-- Reports MFE
         |-- React copy
```

This can increase download size and introduce runtime compatibility problems.

Where appropriate, I would use Module Federation shared dependencies.

Conceptual Webpack configuration:

```javascript
new ModuleFederationPlugin({
  name: "payments",

  shared: {
    react: {
      singleton: true,
      requiredVersion: "^18.0.0",
    },

    "react-dom": {
      singleton: true,
      requiredVersion: "^18.0.0",
    },
  },
});
```

The exact configuration depends on the React versions and bundler architecture.

**Important:** Sharing every dependency is not automatically beneficial. I would share stable, frequently reused dependencies and evaluate version compatibility, caching and deployment coupling.

### **Step 4: Standardize performance monitoring**

Every micro-frontend should report performance metrics with identifying metadata.

For example:

```javascript
{
  application: "payments",
  version: "2.4.1",
  route: "/payments/history",
  metric: "LCP",
  value: 2100,
  environment: "production"
}
```

This helps identify which micro-frontend introduced a regression.

I would create a centralized dashboard showing:

- Performance by micro-frontend.
- Performance by version.
- Core Web Vitals.
- API latency.
- JavaScript errors.
- Bundle-size trends.
- Deployment-related regressions.

### **Step 5: Establish shared architectural standards**

I would create common guidelines for:

| Area           | Standard                                     |
| -------------- | -------------------------------------------- |
| UI components  | Shared design system                         |
| CSS            | CSS Modules or namespaced styles             |
| Dependencies   | Approved versions and upgrade policy         |
| API management | Common caching and error-handling guidelines |
| Lazy loading   | Route-based loading                          |
| Monitoring     | Shared RUM instrumentation                   |
| Build          | Production optimization standards            |
| Accessibility  | Common accessibility guidelines              |

This reduces duplicated effort and inconsistent implementation.

### **Step 6: Use canary deployments and rollback**

Suppose the Payments micro-frontend introduces a performance regression.

Instead of immediately exposing the new version to all users, I would:

1. Deploy to a limited percentage of traffic.
2. Monitor performance and error metrics.
3. Compare the new version against the previous version.
4. Increase rollout if metrics remain healthy.
5. Roll back if predefined thresholds are breached.

Each micro-frontend should be independently rollback-capable.

### **Step 7: Run end-to-end performance testing**

Independent CI pipelines are not enough.

I would also test the complete host application with all micro-frontends integrated.

For example:

```plaintext
Host Application
   |
   |-- Dashboard MFE
   |-- Payments MFE
   |-- Investments MFE
   |-- Insurance MFE
   |-- Reports MFE
   |
   v
Integrated Performance Test
   |
   |-- Initial loading
   |-- Route navigation
   |-- API requests
   |-- JavaScript execution
   |-- Core Web Vitals
   |
   v
Performance Report
```

Tools could include Lighthouse CI, Playwright, Web Vitals, Sentry and bundle analyzers.

**Senior-level interview answer:**

"In a micro-frontend architecture, I would establish centralized performance standards while keeping ownership decentralized. Every team would have independent bundle-size budgets, CI/CD performance checks and production monitoring. I would standardize shared dependencies, use Module Federation carefully, track real-user metrics by micro-frontend and version, and introduce canary deployments with rollback. I would also run integration-level performance tests because individual micro-frontends may perform well independently but become slow when combined."

## **Final senior-level revision – Five scenarios**

| Scenario                         | What the interviewer expects                                                       |
| -------------------------------- | ---------------------------------------------------------------------------------- |
| Good Lighthouse, slow users      | Lab vs RUM, device segmentation, API and main-thread analysis                      |
| Old application after deployment | Browser caching, CDN invalidation, hashed assets, service workers                  |
| Bundle-size budget               | Baseline, analyzer, CI enforcement, compressed size                                |
| Dashboard with 20 APIs           | Prioritization, parallel requests, caching, lazy loading, partial failures         |
| Multiple micro-frontends         | Shared standards, independent budgets, RUM, integration testing, canary deployment |

## **What makes your answer senior-level?**

Don't simply say "I will use React.memo, lazy loading and caching."

Explain these four things in every production scenario:

1. **Diagnosis:** How will you identify the actual root cause?
2. **Architecture:** What solution will you implement and why?
3. **Trade-offs:** What problems could your solution introduce?
4. **Measurement:** How will you prove that performance improved?

This demonstrates production ownership, architectural thinking and the ability to lead performance improvements across development teams.
