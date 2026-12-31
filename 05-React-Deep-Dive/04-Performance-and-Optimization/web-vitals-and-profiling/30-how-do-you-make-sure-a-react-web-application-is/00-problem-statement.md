# **How do you make sure a React web application is performant and fast?**

For a Senior React Developer interview, the important point is that **performance is not just about React rendering faster.** It involves frontend architecture, JavaScript execution, API performance, network optimization, rendering, caching and infrastructure.

I follow a performance optimization lifecycle:

1. Measure current performance.
2. Identify bottlenecks.
3. Optimize the relevant layer.
4. Test the improvements.
5. Monitor performance in production.

Let's use a real-world example: a banking dashboard containing account balances, transaction history, investment charts and customer details.

## **1. Measure application performance**

Before optimizing, I identify where the application is slow.

### **Important tools**

| Tool                    | Purpose                                    |
| ----------------------- | ------------------------------------------ |
| Chrome DevTools         | Analyze CPU, memory, network and rendering |
| Lighthouse              | Measure page performance                   |
| PageSpeed Insights      | Analyze real-world and lab performance     |
| React DevTools Profiler | Identify unnecessary component renders     |
| Web Vitals              | Measure real user experience               |
| Webpack Bundle Analyzer | Identify large JavaScript bundles          |
| Vite Bundle Analyzer    | Analyze production bundle size             |
| Sentry                  | Monitor production errors and performance  |

### **Important Core Web Vitals**

**Core Web Vitals targets**

# **≤ 2.5s**

**LCP**

Largest Contentful Paint

# **< 200ms**

**INP**

Interaction to Next Paint

# **< 0.1**

**CLS**

Cumulative Layout Shift

Good thresholds at the 75th percentile of page visits, evaluated separately for mobile and desktop.

- **LCP:** How quickly the main content becomes visible.
- **INP:** How quickly the page responds to user interactions.
- **CLS:** How much unexpected layout movement occurs.

Example: If the banking dashboard takes five seconds to display the account balance, I investigate API response time, JavaScript execution, rendering and network requests.

Official reference: [Google Web Vitals](https://web.dev/articles/vitals?utm_source=chatgpt.com).

## **2. React rendering optimization**

This is one of the most important areas for a React developer.

### **A. Prevent unnecessary re-renders**

Use `React.memo` for components that can benefit from skipping renders when their props are unchanged.

```typescript
const AccountCard = React.memo(({ account }) => {
  return (
    <div>
      <h3>{account.name}</h3>
      <p>{account.balance}</p>
    </div>
  );
});
```

### **B. Use useMemo for expensive calculations**

```typescript
const filteredTransactions = useMemo(() => {
  return transactions.filter(
    (transaction) => transaction.status === "SUCCESS"
  );
}, [transactions]);
```

### **C. Use useCallback for stable function references**

```typescript
const handleAccountClick = useCallback((id: string) => {
  console.log("Selected account:", id);
}, []);
```

### **D. Avoid unnecessary state updates**

- Don't store values in state that can be calculated from existing state.
- Avoid duplicate state.
- Keep state close to the components that need it.
- Avoid updating state unnecessarily inside effects.

**Important senior-level point:** `React.memo`, `useMemo` and `useCallback` are not automatic performance improvements. Use React Profiler to identify measurable rendering problems before adding memoization.

## **3. Code splitting and lazy loading**

A common problem is downloading the entire application JavaScript bundle before displaying the first page.

For example, a banking dashboard may have:

- Dashboard
- Transactions
- Investments
- Loan Management
- Customer Profile

We don't need to load every route immediately.

Use `React.lazy()` and `Suspense` for route-level code splitting.

```typescript
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));
const Transactions = lazy(() => import("./Transactions"));
const Investments = lazy(() => import("./Investments"));

function App() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/investments" element={<Investments />} />
      </Routes>
    </Suspense>
  );
}
```

**Benefits:**

- Reduces initial JavaScript download.
- Loads features only when required.
- Improves initial page loading.
- Reduces unnecessary code execution.

Also consider component-level lazy loading for heavy charts, editors and reports.

## **4. Optimize JavaScript bundle size**

Large JavaScript bundles increase download, parsing, compilation and execution time.

**Steps:**

- Remove unused dependencies.
- Use tree-shaking with production builds.
- Avoid importing entire libraries when smaller imports are possible.
- Analyze bundle size.
- Avoid duplicate dependencies.
- Minify and compress production assets.
- Use dynamic imports for heavy features.

Example:

```typescript
// Instead of importing an entire utility library:
import _ from "lodash";

// Import only what is needed:
import debounce from "lodash/debounce";
```

For Vite, you can analyze the bundle using a visualizer plugin.

```bash
npm install -D rollup-plugin-visualizer
```

Then configure the plugin in `vite.config.ts` and generate a production build report.

**Interview point:** I check which dependencies and components contribute most to the bundle before deciding what to optimize.

## **5. Optimize API calls and network performance**

A React page can feel slow even when its rendering is efficient if APIs take too long or too many requests are made.

### **Common problems**

- Multiple unnecessary API calls.
- Duplicate requests.
- Fetching large amounts of data.
- Calling APIs on every render.
- No caching.
- Sequential API calls when independent requests could run in parallel.

### **A. Use parallel API calls**

```typescript
const [accounts, transactions, profile] = await Promise.all([
  getAccounts(),
  getTransactions(),
  getProfile(),
]);
```

Use this when the requests are independent.

### **B. Implement API caching**

Use tools such as:

- TanStack Query
- RTK Query
- SWR

They support caching, request deduplication, background refetching and stale-data management.

### **C. Implement pagination**

Instead of retrieving 10,000 transactions at once:

```http
GET /api/transactions?page=1&limit=20
```

Load the next page when required.

### **D. Use debouncing for search**

```typescript
const debouncedSearch = useMemo(
  () => debounce((value: string) => {
    searchTransactions(value);
  }, 300),
  []
);
```

In a production component, also cancel pending debounce work during cleanup and avoid stale requests overwriting newer results.

### **E. Optimize API payloads**

Ask the backend to return only the fields required by the screen.

For example, the transaction list may need transaction ID, date, description and amount, not the complete customer profile.

**Senior-level point:** Measure frontend and backend latency separately. A slow API should not automatically be treated as a React rendering problem.

## **6. Image and asset optimization**

Large images can significantly affect LCP and network performance.

**Steps:**

- Use WebP or AVIF where supported.
- Compress images.
- Serve responsive image sizes.
- Lazy-load below-the-fold images.
- Specify image dimensions to reduce layout shifts.
- Preload important above-the-fold images when appropriate.

Example:

```javascript
<img
  src="/images/profile.webp"
  alt="Customer profile"
  width="120"
  height="120"
  loading="lazy"
/>
```

For an important hero image visible immediately, don't blindly use `loading="lazy"`; consider eager loading and appropriate fetch priority.

## **7. Optimize large lists and tables**

Imagine a transaction table containing 20,000 records.

Rendering every row at once can create:

- Slow initial rendering.
- High memory usage.
- Excessive DOM nodes.
- Poor scrolling performance.

**Solutions:**

1. Server-side pagination.
2. Virtual scrolling.
3. Filtering and sorting on the server for large datasets.
4. Render only visible rows.
5. Avoid unnecessary updates to every row.

Popular libraries include TanStack Virtual and React Window.

[Income Dashboard | Humble Devs](https://images.openai.com/static-rsc-4/9DkfWFO543SqOIxaEXHKUEyx9tUrf0gaZcuLunb3Gowxf4gMoJh3dUZZ5j0IrHvNtoMUVqaijHnh1ebMCpJ3txMgEtpZZS1g3378gYicjLbnfQexPWJ_j3C0o-b29bhkw3q7MCEiKlNfd7FIOVxhquBhafMh0riwht170i4SYCs?purpose=inline)

[v1.humbledevs.com](https://v1.humbledevs.com/solutions/income-reporting-dashboard?utm_source=chatgpt.com)

## **8. CSS and browser rendering optimization**

Poor CSS and layout patterns can also affect performance.

**Steps:**

- Avoid unnecessary DOM nesting.
- Avoid expensive layout changes in frequently executed code.
- Prefer transform and opacity for suitable animations.
- Avoid forced synchronous layout caused by repeated DOM reads and writes.
- Remove unused CSS.
- Avoid excessive shadows, filters and complex animations.
- Use CSS containment selectively where appropriate.

Example:

```css
.card {
  transition: transform 0.2s ease;
}

.card:hover {
  transform: translateY(-2px);
}
```

For long pages, consider `content-visibility: auto` for suitable off-screen sections, after checking its layout and accessibility implications.

## **9. Caching and CDN optimization**

Caching helps reduce repeated downloads and server requests.

| Technique            | Benefit                                         |
| -------------------- | ----------------------------------------------- |
| Browser caching      | Reuses previously downloaded resources          |
| CDN                  | Serves static files closer to users             |
| Gzip / Brotli        | Reduces transfer size                           |
| HTTP caching headers | Controls resource reuse                         |
| Service Worker       | Enables selected offline and caching strategies |
| API caching          | Avoids repeated data retrieval                  |

Example for versioned static assets:

```http
Cache-Control: public, max-age=31536000, immutable
```

Use this only for fingerprinted assets whose filenames change when their contents change.

For HTML entry points and sensitive banking API responses, use appropriate shorter or private/no-store caching policies. Never publicly cache sensitive account information.

## **10. Backend and database optimization**

Performance is not only a frontend responsibility.

For a React + Node.js application, I also investigate backend performance.

**Backend optimization:**

- Use database indexes for frequently queried fields.
- Avoid N+1 database queries.
- Implement pagination.
- Optimize database queries.
- Use Redis caching where appropriate.
- Apply rate limiting.
- Compress HTTP responses.
- Avoid unnecessary API processing.

**Example:**

Suppose the banking dashboard fetches transactions using an account ID.

Instead of scanning the entire transactions collection, create an appropriate database index on `accountId` and other frequently queried fields.

This can reduce query execution time significantly, depending on the dataset and query.

## **11. Web Workers for heavy JavaScript processing**

If the main thread is busy processing large datasets, the user interface may become unresponsive.

Example:

- Calculating investment returns.
- Processing thousands of transaction records.
- Generating large reports.
- Performing complex data transformations.

A Web Worker can move suitable CPU-intensive work off the main thread.

```typescript
const worker = new Worker(
  new URL("./calculation.worker.ts", import.meta.url),
  { type: "module" }
);

worker.postMessage(transactions);

worker.onmessage = (event) => {
  console.log("Calculated result:", event.data);
};
```

**Benefit:** The browser's main thread remains more available for user interactions and rendering.

Remember to terminate the worker or otherwise manage its lifecycle when no longer required.

## **12. Monitor production performance**

Optimization should continue after deployment.

I monitor:

- LCP, INP and CLS.
- JavaScript errors.
- API response times.
- Failed network requests.
- Slow database queries.
- Bundle size changes.
- Memory usage and long-running tasks.

Useful tools include:

- Google PageSpeed Insights.
- Chrome User Experience Report.
- Sentry Performance.
- Datadog.
- New Relic.
- AWS CloudWatch.

Real User Monitoring (RUM) helps identify performance issues on actual user devices and network conditions.

## **13. Performance optimization in CI/CD**

I include performance checks in the deployment pipeline.

Example Jenkins pipeline:

```groovy
pipeline {
  stages {
    stage('Install') {
      steps {
        sh 'npm ci'
      }
    }

    stage('Unit Tests') {
      steps {
        sh 'npm test -- --run'
      }
    }

    stage('Production Build') {
      steps {
        sh 'npm run build'
      }
    }

    stage('Bundle Analysis') {
      steps {
        sh 'npm run analyze'
      }
    }

    stage('Performance Testing') {
      steps {
        sh 'npm run test:performance'
      }
    }

    stage('Deploy') {
      steps {
        sh 'npm run deploy'
      }
    }
  }
}
```

I would configure the performance test to run Lighthouse or another suitable tool against a deployed test environment, with agreed performance budgets.

For example:

- Initial JavaScript bundle should stay within the agreed size budget.
- Important pages should meet agreed Core Web Vitals targets.
- No unexpected major regression should pass unnoticed.

The exact thresholds should be based on the application baseline and business requirements.

## **14. Complete React performance optimization checklist**

| Area            | What I optimize                                     |
| --------------- | --------------------------------------------------- |
| React rendering | React.memo, useMemo, useCallback where justified    |
| Code splitting  | React.lazy, Suspense, dynamic imports               |
| JavaScript      | Tree-shaking, minification, dependency optimization |
| API             | Caching, pagination, debouncing, parallel requests  |
| Images          | Compression, WebP/AVIF, responsive images           |
| Lists           | Virtualization, pagination                          |
| CSS             | Reduce expensive layout and paint work              |
| Network         | CDN, Brotli, HTTP caching                           |
| Backend         | Database indexes, optimized queries, Redis          |
| Browser         | Web Workers, reduce main-thread work                |
| Monitoring      | Lighthouse, RUM, Sentry                             |
| CI/CD           | Performance budgets and regression checks           |

## **15. Interview-ready answer**

Here is a concise answer you can use in your senior developer interview.

To ensure that our React application is performant and fast, I follow a measure, identify, optimize and monitor approach.

First, I analyze application performance using Chrome DevTools, Lighthouse, React DevTools Profiler and Core Web Vitals.

At the React level, I prevent unnecessary re-renders, optimize component state management and use memoization where it provides measurable benefits.

I implement route-based code splitting using React.lazy and Suspense, optimize bundle size, remove unused dependencies and lazy-load heavy components.

For API performance, I use caching, pagination, debouncing and parallel API requests wherever appropriate. I also work with backend developers to optimize database queries and API response payloads.

For large transaction tables, I use pagination or virtualization. I optimize images, CSS, static assets and CDN caching to reduce network and rendering costs.

Finally, I monitor real-user performance in production and introduce performance budgets and automated performance checks into our CI/CD pipeline.

My objective is not just to improve initial page loading but also to ensure that the application remains responsive and performs consistently as the data and number of users grow.

## **16. Senior-level scenario-based interview questions**

Practice these because interviewers often ask follow-up questions after the general performance question.

1. Your React dashboard takes 8 seconds to load. How would you investigate?
2. A component renders 20 times unnecessarily. How would you identify the reason?
3. Your production JavaScript bundle is 5 MB. How would you reduce it?
4. An API takes 4 seconds to return transaction data. How would you improve the user experience?
5. A table contains 50,000 records and scrolling is slow. What would you implement?
6. Your LCP is 5 seconds, but API response times are good. What would you investigate?
7. Your INP is poor when users click a filter button. How would you troubleshoot it?
8. Your page has a high CLS score. How would you identify the layout shifts?
9. After implementing `React.memo`, performance becomes worse. Why could that happen?
10. How would you establish performance monitoring and regression checks in Jenkins?

**My recommendation:** Focus especially on Core Web Vitals, React Profiler, code splitting, API optimization and large-list virtualization. These are strong practical topics for a senior React developer interview.

# **Senior React Developer – 10 Real-World Performance Scenarios**

For every scenario, use this interview approach:

**Measure → Identify the bottleneck → Implement the fix → Verify the improvement → Prevent regression.**

I'll use a banking dashboard with account balances, transaction history, investment charts and customer information.

## **1. Your React dashboard takes 8 seconds to load. How would you investigate?**

Performance investigation

**Scenario:** The user logs in, but the banking dashboard takes 8 seconds before the account balance and transaction summary appear.

### **Step 1: Identify where the time is spent**

I open Chrome DevTools and investigate:

| DevTools tab   | What I investigate                                |
| -------------- | ------------------------------------------------- |
| Network        | API response times, bundle downloads, image sizes |
| Performance    | JavaScript execution, long tasks, rendering       |
| Lighthouse     | LCP, CLS, INP and opportunities                   |
| Console        | JavaScript errors and failed resources            |
| React Profiler | Slow components and unnecessary renders           |

### **Step 2: Identify the bottleneck**

Suppose the investigation shows:

| Activity                                 | Time        |
| ---------------------------------------- | ----------- |
| HTML download                            | 200 ms      |
| JavaScript download                      | 2 seconds   |
| JavaScript execution                     | 1.5 seconds |
| Dashboard API                            | 3 seconds   |
| React rendering                          | 1.3 seconds |
| Total (illustrative sequential timeline) | 8 seconds   |

The actual browser timeline may overlap network requests and execution, so I would verify the timings using a performance trace rather than simply adding them.

### **Step 3: Implement improvements**

- Split routes using `React.lazy`.
- Reduce unnecessary JavaScript dependencies.
- Load heavy charts only when required.
- Fetch independent APIs in parallel.
- Cache reusable API responses.
- Optimize images and static assets.
- Render important dashboard content first.
- Optimize expensive React components.

### **Step 4: Verify**

Compare Lighthouse reports, network waterfalls, React Profiler recordings and real-user metrics before and after the changes.

**Interview answer:**

First, I would not immediately start optimizing React components. I would identify whether the delay is coming from network requests, JavaScript bundle size, API response time or React rendering.

I would use Chrome DevTools Network and Performance tabs, Lighthouse and React DevTools Profiler.

Based on the findings, I would implement code splitting, reduce bundle size, optimize API calls, introduce caching and prevent unnecessary rendering.

Finally, I would compare performance measurements before and after optimization and monitor the improvements in production.

## **2. A component renders 20 times unnecessarily. How would you identify the reason?**

React rendering

### **Step 1: Use React DevTools Profiler**

Open React DevTools → Profiler → Record.

Check:

- Which component rendered?
- How many times did it render?
- What caused the render?
- How much time did rendering take?

### **Step 2: Check common causes**

| Cause                  | Example                                  | Solution                       |
| ---------------------- | ---------------------------------------- | ------------------------------ |
| Parent re-render       | Parent updates state                     | Optimize component boundaries  |
| New object reference   | `style={{ color: "red" }}`               | Stable references where needed |
| New function reference | Inline callback passed to memoized child | `useCallback` when beneficial  |
| Context update         | Large context changes                    | Split contexts                 |
| State update           | Updating state unnecessarily             | Avoid redundant updates        |
| Effect loop            | Effect updates its own dependency        | Correct effect logic           |

### **Example: Unnecessary child rendering**

```typescript
const AccountCard = React.memo(({ account, onSelect }) => {
  console.log("AccountCard rendered");

  return (
    <button onClick={() => onSelect(account.id)}>
      {account.name}
    </button>
  );
});
```

Parent:

```typescript
function Dashboard() {
  const [count, setCount] = useState(0);

  const account = {
    id: 1,
    name: "Savings Account",
  };

  const handleSelect = (id: number) => {
    console.log(id);
  };

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Update Count
      </button>

      <AccountCard
        account={account}
        onSelect={handleSelect}
      />
    </>
  );
}
```

**Problem:** Every parent render creates a new object and function. `React.memo` sees changed prop references and renders the child again.

### **Fix**

```typescript
function Dashboard() {
  const [count, setCount] = useState(0);

  const account = useMemo(() => ({
    id: 1,
    name: "Savings Account",
  }), []);

  const handleSelect = useCallback((id: number) => {
    console.log(id);
  }, []);

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Update Count
      </button>

      <AccountCard
        account={account}
        onSelect={handleSelect}
      />
    </>
  );
}
```

Now the memoized child can skip renders caused only by the parent's unrelated count update.

**Important:** React rendering is not automatically a performance problem. I optimize only when profiling demonstrates unnecessary or expensive work.

## **3. Your production JavaScript bundle is 5 MB. How would you reduce it?**

Bundle optimization

### **Step 1: Analyze the bundle**

Use:

- `rollup-plugin-visualizer` for Vite.
- Webpack Bundle Analyzer for Webpack.

Identify:

- Large third-party packages.
- Duplicate dependencies.
- Unused code.
- Large charting libraries.
- Unnecessary polyfills.
- Code included in the initial bundle but used only on specific routes.

### **Step 2: Apply optimizations**

**A. Route-based code splitting**

```typescript
const Reports = lazy(() => import("./Reports"));
```

**B. Dynamic imports**

```typescript
async function loadChart() {
  const chart = await import("./HeavyChart");
  return chart.default;
}
```

**C. Remove unused dependencies**

Replace unnecessary large libraries with smaller alternatives where suitable.

**D. Tree-shaking**

Use ES module imports and production builds so unused exports can be eliminated.

**E. Compress assets**

Enable Brotli or gzip at the hosting/CDN layer.

**F. Avoid duplicate libraries**

Check whether multiple versions of the same dependency are included.

### **Step 3: Establish performance budgets**

For example:

- Set an initial JavaScript transfer-size budget.
- Monitor total bundle size.
- Track the size of each route chunk.
- Fail or flag builds when agreed limits are exceeded.

**Senior-level point:** A 5 MB total build is not necessarily a 5 MB initial download. I distinguish raw build size, compressed transfer size and the JavaScript actually loaded for the first page.

## **4. An API takes 4 seconds to return transaction data. How would you improve the user experience?**

API performance

**Scenario:** The user opens transaction history. The API takes four seconds to return 10,000 transactions.

I would investigate both backend performance and frontend user experience.

### **Step 1: Investigate the API**

Check:

- Network request duration.
- Backend processing time.
- Database query execution time.
- Payload size.
- Database indexing.
- Whether unnecessary fields are returned.

### **Step 2: Optimize API and frontend**

| Technique             | Implementation                             |
| --------------------- | ------------------------------------------ |
| Pagination            | Fetch 20–50 transactions per request       |
| Caching               | TanStack Query or RTK Query                |
| Debouncing            | Avoid API calls on every search keystroke  |
| Parallel requests     | Fetch independent resources simultaneously |
| Server-side filtering | Filter transactions on backend             |
| Payload optimization  | Return only required fields                |
| Loading skeleton      | Display layout while data loads            |

### **React example using TanStack Query**

```typescript
import { useQuery } from "@tanstack/react-query";

function Transactions() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["transactions"],
    queryFn: async () => {
      const response = await fetch(
        "/api/transactions?page=1&limit=20"
      );

      if (!response.ok) {
        throw new Error("Failed to load transactions");
      }

      return response.json();
    },
    staleTime: 30000,
  });

  if (isLoading) return <p>Loading transactions...</p>;

  if (isError) return <p>Unable to load transactions.</p>;

  return (
    <TransactionTable transactions={data.items} />
  );
}
```

### **Step 3: Improve perceived performance**

Even if the backend takes time, I can:

- Show a skeleton loader.
- Display cached data while refreshing.
- Load the first page quickly.
- Keep other dashboard sections usable.
- Show a retry option if the request fails.

**Important:** For financial transactions, cached information must be clearly identified as potentially stale. Sensitive financial data must use appropriate authorization and cache-control policies.

**Interview answer:**

First, I would investigate whether the delay is caused by the backend, database query or network payload.

I would work with the backend team to optimize database queries, indexes and response payloads.

On the React side, I would introduce pagination, API caching, debouncing and request deduplication where appropriate.

I would also use loading skeletons and display data progressively so that the user does not have to wait for the entire transaction history before interacting with the application.

## **5. A table contains 50,000 records and scrolling is slow. What would you implement?**

Large data rendering

**Problem:** Rendering 50,000 transaction rows creates too many DOM elements and increases memory consumption and rendering work.

