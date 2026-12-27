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

### **Solution 1: Server-side pagination**

Instead of fetching all records:

```http
GET /api/transactions?page=1&limit=50
```

Fetch records page by page.

### **Solution 2: Virtualization**

Virtualization renders only the rows visible in the viewport, plus a small buffer.

[@tanstack/react-virtual examples - CodeSandbox](https://images.openai.com/static-rsc-4/YXHYb52tiHr8mu17wmpxeslu8dCtPDeTj_0wYCPpRfGxGjTnxq1Z23eJqVUl2iO2fulOdcPsr1OjB-CuqR22JWZ7QM_9-hxpFFcS1FPjU0S2x9GaeHz_K6bFVaNZmv8KSua-Nym77_enIpKQcyixnBMd3_DkCINcx4m0cEl9XBU?purpose=inline)

[codesandbox.io](https://codesandbox.io/examples/package/%40tanstack/react-virtual?utm_source=chatgpt.com)

For example, although the dataset contains 50,000 records, the application might render only 20–40 rows at a time.

### **Example using TanStack Virtual**

```bash
npm install @tanstack/react-virtual
```

```typescript
import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

function TransactionList({ transactions }) {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: transactions.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 45,
    overscan: 5,
  });

  return (
    <div
      ref={parentRef}
      style={{
        height: 500,
        overflow: "auto",
      }}
    >
      <div
        style={{
          height: virtualizer.getTotalSize(),
          position: "relative",
        }}
      >
        {virtualizer.getVirtualItems().map((item) => {
          const transaction = transactions[item.index];

          return (
            <div
              key={transaction.id}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: item.size,
                transform: `translateY(${item.start}px)`,
              }}
            >
              {transaction.description} - {transaction.amount}
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

This is a simplified virtualized list. A production table also needs accessible table semantics, keyboard navigation, sorting, selection and suitable column sizing.

### **Which approach should I choose?**

| Requirement               | Approach                       |
| ------------------------- | ------------------------------ |
| Large backend dataset     | Server-side pagination         |
| Smooth scrolling          | Virtualization                 |
| Large dataset with search | Server-side filtering          |
| Frequently changing data  | Controlled caching and updates |
| Very large export         | Backend-generated file         |

**Senior-level point:** Pagination reduces the amount of data fetched. Virtualization reduces the amount of DOM rendered. They solve different problems and can be combined.

## **6. Your LCP is 5 seconds, but API response times are good. What would you investigate?**

Core Web Vitals – LCP

LCP measures how quickly the largest visible content element is rendered.

If APIs are fast but LCP is five seconds, I investigate the browser rendering pipeline.

### **Possible causes**

1. Large hero image.
2. Render-blocking CSS.
3. Too much JavaScript before rendering.
4. Slow font loading.
5. Client-side rendering delays.
6. Main-thread blocking.
7. Poor server response time for HTML.
8. Incorrect resource prioritization.

### **How I investigate**

Open Chrome DevTools → Performance and identify the LCP element.

Then use the Network waterfall to check whether its resource was discovered and downloaded late.

### **Example: Optimize an important image**

```javascript
<img
  src="/images/dashboard-banner.webp"
  alt="Banking dashboard"
  width="1200"
  height="400"
  fetchPriority="high"
/>
```

For an important above-the-fold image, prioritize loading it. Avoid lazy-loading the LCP image.

Other fixes:

- Inline critical CSS when appropriate.
- Defer non-critical JavaScript.
- Use optimized fonts and appropriate font-display settings.
- Reduce JavaScript execution before the main content renders.
- Preload critical resources only when justified.
- Use server-side rendering or prerendering where it benefits initial content delivery.

### **LCP breakdown**

**Four stages of LCP**

1. **Time to First Byte (TTFB)**

   Browser receives the first byte of the document.
2. **Resource Load Delay**

   Time before the LCP resource begins loading, if it needs a resource.
3. **Resource Load Duration**

   Time spent downloading that resource.
4. **Element Render Delay**

   Time between resource availability and the element being rendered.

**Interview answer:** If APIs are responding quickly, I would investigate the LCP element, image priority, CSS, JavaScript execution, font loading and browser rendering delays using Chrome Performance and Network tools.

## **7. Your INP is poor when users click a filter button. How would you troubleshoot it?**

Core Web Vitals – INP

**Scenario:** A user clicks a transaction filter button. The application freezes for a moment before updating the list.

INP measures responsiveness across user interactions.

### **Step 1: Identify the slow interaction**

Use:

- Chrome DevTools Performance.
- React DevTools Profiler.
- Real User Monitoring.
- Long-task analysis.

Check whether the delay comes from:

- JavaScript event handling.
- Expensive filtering.
- React re-rendering.
- Large DOM updates.
- Main-thread blocking.

### **Step 2: Optimize expensive filtering**

Suppose there are thousands of transactions.

```typescript
const filteredTransactions = useMemo(() => {
  return transactions.filter(
    (item) => item.status === selectedStatus
  );
}, [transactions, selectedStatus]);
```

This avoids recalculating the filtered list when unrelated state changes. It does not eliminate the cost of filtering when dependencies change.

### **Step 3: Use useTransition for non-urgent UI updates**

```typescript
import { useState, useTransition } from "react";

function TransactionFilter({ transactions }) {
  const [status, setStatus] = useState("ALL");
  const [isPending, startTransition] = useTransition();

  const [filteredStatus, setFilteredStatus] = useState("ALL");

  function handleFilter(value: string) {
    setStatus(value);

    startTransition(() => {
      setFilteredStatus(value);
    });
  }

  const filtered = transactions.filter((item) =>
    filteredStatus === "ALL"
      ? true
      : item.status === filteredStatus
  );

  return (
    <>
      <select
        value={status}
        onChange={(event) => handleFilter(event.target.value)}
      >
        <option value="ALL">All</option>
        <option value="SUCCESS">Success</option>
        <option value="FAILED">Failed</option>
      </select>

      {isPending && <p>Updating results...</p>}

      <TransactionTable transactions={filtered} />
    </>
  );
}
```

Other techniques:

- Use virtualization for large lists.
- Move CPU-heavy calculations to Web Workers.
- Break large tasks into smaller tasks.
- Avoid unnecessary component renders.
- Use `useDeferredValue` for suitable expensive search/filter interfaces.

**Important:** `useTransition` improves scheduling of non-urgent React updates. It does not make synchronous CPU-heavy JavaScript calculations run faster. Those calculations may need algorithmic optimization or a Web Worker.

## **8. Your page has a high CLS score. How would you identify the layout shifts?**

Core Web Vitals – CLS

CLS measures unexpected movement of visible elements while a page loads or during its lifecycle.

### **Real-world example**

A user opens the banking dashboard:

- Account balance appears.
- A promotional banner loads afterward.
- The transaction table moves down.
- The user accidentally clicks the wrong button.

This is a layout shift.

[Lighthouse score – use it to improve your app performance](https://images.openai.com/static-rsc-4/MnA0Wsv9VmvXvs-yUxFmDvsG9wt1oINtOezRxJpTfyKKn9houNigZsE5TRIIqm4063Dg0Wnq4rgT4A34RCLKj1jqC7hoJjyozzX4GBf-0mp8uwSYpk-3VQtpntueDDXN7yMLBVbjHTzmCED8oWyJ2Eqg4qgKqtpEMEeXy9oNa2U?purpose=inline)

[tsh.io](https://tsh.io/blog/how-to-keep-your-lighthouse-score-high-in-next-js-applications-a-checklist?utm_source=chatgpt.com)

### **Common causes**

| Cause                               | Solution                             |
| ----------------------------------- | ------------------------------------ |
| Images without dimensions           | Set width and height or aspect ratio |
| Ads or banners inserted dynamically | Reserve their space                  |
| Web fonts causing text reflow       | Optimize font loading                |
| Dynamic content                     | Reserve appropriate space            |
| Late-loading components             | Use stable layout placeholders       |
| Animations changing layout          | Prefer transform and opacity         |

### **Example: Incorrect image**

```javascript
<img src="/banner.webp" alt="Promotion" />
```

The browser may not know how much space to reserve before the image loads.

### **Correct approach**

```javascript
<img
  src="/banner.webp"
  alt="Promotion"
  width="1200"
  height="300"
/>
```

Or:

```css
.banner {
  aspect-ratio: 4 / 1;
  width: 100%;
  object-fit: cover;
}
```

### **How to investigate**

1. Open Chrome DevTools.
2. Select Performance.
3. Record page loading.
4. Enable layout shift visualization where available.
5. Inspect layout shift events and affected elements.
6. Identify which component caused the shift.
7. Fix the layout and test again.

**Important:** CLS measures unexpected layout shifts during the page lifecycle, not simply initial page loading.

## **9. After implementing React.memo, performance becomes worse. Why could that happen?**

React optimization

This is a very good senior-level interview question.

`React.memo` prevents some unnecessary component renders by comparing props. However, it can introduce additional work.

### **Possible reasons**

**1. Expensive prop comparison**

When a component receives many complex props, comparison can add overhead.

**2. New object references**

```typescript
<AccountCard
  account={{ id: 1, name: "Savings" }}
/>
```

The object is recreated every render, so the memoized component may still render.

**3. Custom comparison function**

A complicated custom comparison can cost more than rendering the component itself.

**4. Component is already cheap**

If a component renders very quickly, memoization overhead may not be worthwhile.

**5. Context or local state changes**

`React.memo` does not prevent a component from rendering when its own state or consumed context changes.

### **Example of unnecessary memoization**

```typescript
const SmallLabel = React.memo(({ text }) => {
  return <span>{text}</span>;
});
```

For a very small component, the memoization may provide little or no benefit.

### **How would I fix it?**

- Profile before optimizing.
- Memoize expensive components where appropriate.
- Keep props stable when beneficial.
- Avoid passing unnecessary objects and functions.
- Avoid complex custom comparison functions.
- Remove memoization when it does not improve performance.

**Interview answer:**

I would compare the component's render time before and after implementing React.memo using React Profiler. Memoization itself has a comparison cost, and if the component is inexpensive or its props change frequently, it may make performance worse. I would keep it only when profiling demonstrates a measurable improvement.

## **10. How would you establish performance monitoring and regression checks in Jenkins?**

Production engineering

This is where a senior developer demonstrates ownership beyond writing React components.

I would establish performance monitoring at three levels:

1. Build-time performance.
2. Pre-production performance.
3. Production real-user monitoring.

### **A. Build-time checks**

Measure:

- JavaScript bundle size.
- CSS bundle size.
- Duplicate dependencies.
- Route chunk sizes.
- Build time.

Set performance budgets so unexpected increases are detected.

### **B. Pre-production testing**

Use Lighthouse CI and Playwright to test important pages such as:

- Login.
- Dashboard.
- Transactions.
- Investments.
- Transfer form.

Install Lighthouse CI:

```bash
npm install -D @lhci/cli
```

Example Lighthouse CI configuration:

```javascript
// lighthouserc.cjs
module.exports = {
  ci: {
    collect: {
      url: [
        "http://localhost:4173/login",
        "http://localhost:4173/dashboard",
        "http://localhost:4173/transactions"
      ],
      startServerCommand: "npm run preview",
      numberOfRuns: 3
    },
    assert: {
      assertions: {
        "categories:performance": [
          "warn",
          { minScore: 0.85 }
        ],
        "first-contentful-paint": [
          "warn",
          { maxNumericValue: 2500 }
        ]
      }
    },
    upload: {
      target: "temporary-public-storage"
    }
  }
};
```

These are illustrative budgets, not universal targets. Configure appropriate assertions and use a controlled test environment. Avoid publicly uploading reports that contain sensitive application information.

### **C. Jenkins pipeline**

```groovy
pipeline {
  agent any

  stages {
    stage('Install Dependencies') {
      steps {
        sh 'npm ci'
      }
    }

    stage('Unit Tests') {
      steps {
        sh 'npm test -- --run'
      }
    }

    stage('Build') {
      steps {
        sh 'npm run build'
      }
    }

    stage('Bundle Analysis') {
      steps {
        sh 'npm run analyze'
      }
    }

    stage('Deploy to Staging') {
      steps {
        sh 'npm run deploy:staging'
      }
    }

    stage('Performance Testing') {
      steps {
        sh 'npm run test:performance'
      }
    }

    stage('Production Deployment') {
      steps {
        sh 'npm run deploy:production'
      }
    }
  }
}
```

In a real pipeline, I would also configure:

- Production-like staging infrastructure.
- Consistent browser and test conditions.
- Build artifact size checks.
- Lighthouse CI assertions.
- Playwright interaction performance tests.
- Approval or blocking rules for serious regressions.
- Report retention and trend comparison.

### **D. Production monitoring**

Use tools such as Sentry, Datadog or New Relic to monitor:

| Metric            | What I monitor                  |
| ----------------- | ------------------------------- |
| LCP               | Main content loading            |
| INP               | User interaction responsiveness |
| CLS               | Layout stability                |
| API latency       | Backend response time           |
| JavaScript errors | Runtime failures                |
| Long tasks        | Main-thread blocking            |
| Bundle size       | Download and execution cost     |

For Core Web Vitals, I monitor the 75th percentile separately for mobile and desktop.

**Interview answer:**

I would introduce performance monitoring at build time, staging and production levels.

At build time, I would monitor bundle size and dependency changes. In staging, I would integrate Lighthouse CI and Playwright to test important application pages against agreed performance budgets.

In Jenkins, I would configure performance checks and establish thresholds to detect regressions before production deployment.

After deployment, I would use Real User Monitoring tools such as Sentry or Datadog to track Core Web Vitals, API latency, JavaScript errors and user experience.

This helps us identify performance degradation early and maintain consistent application performance as the application grows.

## **Quick revision: Which tool would you use for each problem?**

| Interview problem          | First tool / technique                 |
| -------------------------- | -------------------------------------- |
| Dashboard takes 8 seconds  | Chrome Network + Performance           |
| Component renders 20 times | React DevTools Profiler                |
| Bundle is 5 MB             | Bundle Analyzer                        |
| API takes 4 seconds        | Network waterfall + backend tracing    |
| 50,000 table rows          | TanStack Virtual                       |
| LCP is 5 seconds           | Chrome Performance + LCP breakdown     |
| Poor INP                   | Interaction trace + long-task analysis |
| High CLS                   | Layout Shift visualization             |
| React.memo makes it slower | React Profiler comparison              |
| Performance regressions    | Lighthouse CI + Jenkins + RUM          |

## **The senior developer's approach**

**1. Measure**

Lighthouse · DevTools · React Profiler

**2. Identify**

Rendering · API · Network · JavaScript

**3. Optimize**

Code splitting · Caching · Virtualization · Memoization

**4. Verify and Monitor**

Performance budgets · Jenkins · Production RUM

**One important interview tip:** Don't say "I will use useMemo and React.memo to improve performance" as your first answer. A senior developer first identifies the bottleneck using profiling tools, then chooses the optimization based on evidence.

These are important website performance metrics used to measure loading speed, interactivity and visual stability.

For a Senior React Developer interview, you should understand **what each metric measures, why it matters, its threshold (where applicable), and how to improve it.**

# **1. Web performance metrics explained**

**1. CLS – Cumulative Layout Shift**

Good ≤ 0.1

VISUAL STABILITY

Measures unexpected movement of elements on a webpage while the page is displayed.

**Example:** A user is about to click the Login button, but an advertisement loads above it and pushes the button down.

**How to improve:**

- Set image width and height.
- Reserve space for advertisements and banners.
- Avoid inserting content above existing content.
- Use stable layouts and fonts.

**2. FID – First Input Delay**

Deprecated metric

INTERACTIVITY

Measures the delay between a user's first interaction (click, tap or key press) and when the browser begins processing its event handler.

**Example:** A user clicks Login, but the browser is busy executing JavaScript and takes 300ms to begin processing the click.

**How to improve:**

- Reduce JavaScript execution.
- Split large JavaScript bundles.
- Break up long tasks.
- Defer non-critical JavaScript.

**Important:** FID was replaced by INP as a Core Web Vital in March 2024. INP measures interaction responsiveness throughout the page visit, not just the first interaction.

**3. LCP – Largest Contentful Paint**

Good ≤ 2.5s

LOADING PERFORMANCE

Measures how quickly the largest eligible content element becomes visible within the viewport.

**Example:** The main banking dashboard account summary or large banner image appears on the screen.

**How to improve:**

- Optimize images using WebP or AVIF.
- Improve server response time.
- Prioritize the LCP image.
- Reduce render-blocking CSS and JavaScript.
- Use CDN and caching where appropriate.

**4. FCP – First Contentful Paint**

Good ≤ 1.8s

LOADING PERFORMANCE

Measures how quickly the browser displays the first piece of content, such as text, an image or SVG.

**Example:** The banking dashboard heading or logo first appears.

**How to improve:**

- Reduce server response time.
- Minimize render-blocking resources.
- Optimize critical CSS.
- Reduce unnecessary JavaScript.

**5. FMP – First Meaningful Paint**

Deprecated / non-standard

PERCEIVED LOADING

Historically intended to measure when the page's primary content became visible and meaningful to the user.

**Example:** The main dashboard content becomes visible instead of just the header or loading spinner.

**Important:** FMP was an experimental Lighthouse metric and is no longer a recommended standard metric. Use LCP and other current metrics instead.

**6. TTFB – Time to First Byte**

Good ≤ 0.8s

SERVER RESPONSE

Measures how long it takes from the browser requesting a resource until it receives the first byte of the response.

**Example:** The browser requests the banking dashboard HTML, and the server takes 1.2 seconds to start responding.

**How to improve:**

- Optimize backend processing.
- Improve database queries.
- Use CDN and edge caching.
- Reduce network latency.
- Optimize redirects.

**7. TBT – Total Blocking Time**

Lab target: ≤ 200ms

MAIN-THREAD BLOCKING

Measures the total time that long tasks block the main thread during the period between FCP and Time to Interactive in Lighthouse.

Only the portion of each task exceeding 50ms is counted.

**Example:** A JavaScript task takes 300ms.

TBT contribution = 300 − 50 = 250ms.

**How to improve:**

- Split long JavaScript tasks.
- Use code splitting.
- Reduce unnecessary JavaScript.
- Use Web Workers for heavy computations.
- Optimize third-party scripts.

# **2. Quick comparison table**

| Metric | Measures                      | Good threshold      |
| ------ | ----------------------------- | ------------------- |
| CLS    | Visual stability              | ≤ 0.1               |
| FID    | First interaction delay       | Legacy: ≤ 100ms     |
| LCP    | Largest content loading       | ≤ 2.5s              |
| FCP    | First content appearance      | ≤ 1.8s              |
| FMP    | Meaningful content appearance | No current standard |
| TTFB   | Server response start         | ≤ 0.8s              |
| TBT    | Main-thread blocking          | Lab target ≤ 200ms  |

Note: The good thresholds above are commonly used Google performance guidance where applicable. TBT is a Lighthouse lab diagnostic target, not a Core Web Vital. FID and FMP are legacy metrics.

# **3. Understand the loading sequence**

Consider a user opening a React banking dashboard.

1. **TTFB**

   Browser receives the first response byte from the server.
2. **FCP**

   First visible content appears, such as a heading or logo.
3. **LCP**

   Largest eligible visible content appears, such as the account summary.
4. **FID / INP**

   User interacts with the page and the browser responds.
5. **CLS**

   Measures unexpected layout shifts throughout the page lifecycle.

Conceptual sequence only. These metrics have different measurement windows and do not all occur strictly one after another.

TBT is measured separately during a Lighthouse lab test; it is not another step in this loading sequence.

# **4. Which metrics are Core Web Vitals?**

This is a common interview question.

## **Current Core Web Vitals**

# **LCP**

Loading

# **INP**

Interactivity

# **CLS**

Stability

**Other supporting metrics**

- FCP
- TTFB
- TBT
- Speed Index

# **5. How to measure these in a React application**

Use Google's `web-vitals` package.

```bash
npm install web-vitals
```

Example:

```javascript
import {
  onCLS,
  onINP,
  onLCP,
  onFCP,
  onTTFB
} from "web-vitals";

function reportMetric(metric) {
  console.log({
    name: metric.name,
    value: metric.value,
    rating: metric.rating
  });
}

onCLS(reportMetric);
onINP(reportMetric);
onLCP(reportMetric);
onFCP(reportMetric);
onTTFB(reportMetric);
```

For TBT, use Lighthouse or Chrome DevTools Performance rather than the `web-vitals` library.

# **6. Interview-ready answer**

These are website performance metrics used to measure loading performance, responsiveness and visual stability.

- CLS measures unexpected layout shifts.
- FID measures the delay before the browser starts processing the first user interaction. It is now replaced by INP.
- LCP measures how quickly the largest visible content element loads.
- FCP measures when the first visible content appears.
- FMP historically measured when meaningful page content appeared, but it is deprecated.
- TTFB measures how quickly the server starts sending a response.
- TBT measures how long JavaScript long tasks block the main thread during a Lighthouse lab test.

Among these, the current Core Web Vitals are LCP, INP and CLS.

In React applications, I use Lighthouse, Chrome DevTools, PageSpeed Insights and the Web Vitals library to measure performance and identify bottlenecks.

**Senior-level interview tip:** Remember the distinction:

- TTFB → Server response.
- FCP → First content.
- LCP → Main visible content.
- TBT → Main-thread blocking in lab tests.
- INP → Real interaction responsiveness.
- CLS → Visual stability.

Official reference: [Google Web Vitals documentation](https://web.dev/articles/vitals?utm_source=chatgpt.com).
