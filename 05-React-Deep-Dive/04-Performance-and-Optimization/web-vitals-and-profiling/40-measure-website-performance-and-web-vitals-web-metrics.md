As a Senior React Developer, I measure website performance using **Real User Monitoring (RUM), synthetic testing, browser developer tools, and Core Web Vitals**.

I follow this approach:

**Measure → Identify bottlenecks → Optimize → Verify → Monitor in production.**

## **1. Tools I use to measure website performance**

| Tool                    | Purpose                                                         |
| ----------------------- | --------------------------------------------------------------- |
| Chrome DevTools         | Network requests, loading time, JavaScript execution, rendering |
| Lighthouse              | Performance audit and recommendations                           |
| PageSpeed Insights      | Lab data and real-user field data                               |
| React DevTools Profiler | Component rendering and unnecessary re-renders                  |
| Web Vitals library      | Collect Core Web Vitals in the application                      |
| GTmetrix / WebPageTest  | Page-loading and waterfall analysis                             |
| Sentry / Datadog        | Production performance monitoring                               |

## **2. Core Web Vitals**

These are the three most important Google Core Web Vitals.

**LCP – Largest Contentful Paint**

Good: ≤ 2.5s

Measures how quickly the largest visible content element loads, such as a banner, heading or main image.\
**Example:** A banking dashboard's main account summary should appear quickly.

**INP – Interaction to Next Paint**

Good: ≤ 200ms

Measures how quickly the page responds visually after user interactions.\
**Example:** When a user clicks a transaction filter, the updated results should appear without noticeable delay.

**CLS – Cumulative Layout Shift**

Good: ≤ 0.1

Measures unexpected layout movement while the page is loading or being used.\
**Example:** A notification banner should not suddenly push the account details down the page.

These thresholds are Google's recommended good-performance thresholds, assessed at the 75th percentile (p75) of real-user visits.

## **3. Other important Web Performance Metrics**

| Metric                       | What it measures                                                                   |
| ---------------------------- | ---------------------------------------------------------------------------------- |
| FCP – First Contentful Paint | Time until the first text or image appears                                         |
| TTFB – Time to First Byte    | Time until the browser receives the first byte from the server                     |
| TBT – Total Blocking Time    | Total time that long tasks block the main thread during Lighthouse lab testing     |
| SI – Speed Index             | How quickly visible content is populated                                           |
| DOM Content Loaded           | When the initial HTML document has been parsed                                     |
| Load Time                    | When the page and its dependent resources finish loading                           |
| JavaScript Bundle Size       | Amount of JavaScript downloaded by the browser                                     |
| API Response Time            | Time taken by backend APIs to respond                                              |
| Long Tasks                   | Main-thread tasks that block responsiveness; traditionally, tasks longer than 50ms |

**Important interview point:**

- LCP, INP and CLS are Core Web Vitals.
- FCP, TTFB, TBT and Speed Index are useful supporting metrics.
- TBT is a lab diagnostic metric, not a Core Web Vital.
- FID (First Input Delay) was a previous Core Web Vital and has been replaced by INP.

## **4. How do you measure these metrics in a React application?**

I can use Google's `web-vitals` package.

Install:

```bash
npm install web-vitals
```

Example:

```javascript
import {
  onLCP,
  onINP,
  onCLS,
  onFCP,
  onTTFB
} from "web-vitals";

function sendToAnalytics(metric) {
  console.log({
    name: metric.name,
    value: metric.value,
    rating: metric.rating,
    id: metric.id
  });

  // Send metrics to an analytics endpoint
}

onLCP(sendToAnalytics);
onINP(sendToAnalytics);
onCLS(sendToAnalytics);
onFCP(sendToAnalytics);
onTTFB(sendToAnalytics);
```

This helps collect performance metrics from actual users. In production, I would send the measurements to a monitoring platform rather than relying on console logs.

## **5. How do you monitor performance in production?**

For a banking dashboard, I would:

1. Collect Core Web Vitals from real users.
2. Monitor API response times and failures.
3. Track JavaScript errors and long tasks.
4. Compare mobile and desktop performance.
5. Monitor p75 values rather than relying only on averages.
6. Set performance budgets in CI/CD.
7. Investigate regressions after every major release.

## **6. Interview-ready answer**

I measure website performance using Chrome DevTools, Lighthouse, PageSpeed Insights, React DevTools Profiler and Real User Monitoring tools such as Sentry or Datadog.

The three main Core Web Vitals I monitor are:

1. **LCP:** Measures loading performance. The good threshold is 2.5 seconds or less.
2. **INP:** Measures interaction responsiveness. The good threshold is 200 milliseconds or less.
3. **CLS:** Measures visual stability. The good threshold is 0.1 or less.

Apart from these, I also monitor FCP, TTFB, TBT, Speed Index, API response time, JavaScript bundle size and long tasks.

In a React application, I use the Web Vitals library to collect real-user metrics and React DevTools Profiler to identify unnecessary component renders.

Finally, I compare production metrics against performance budgets and investigate any regression after deployment.

My approach is to measure first, identify the bottleneck, optimize the relevant area and verify the improvement.

**Senior-level follow-up question:** What is the difference between Lab Data and Field Data, and why can Lighthouse show a good performance score while real users experience a slow website?

As a senior React architect, measuring website performance requires combining **field data** (real user monitoring / RUM across real devices and networks) with **lab data** (synthetic, reproducible testing during development and CI). Neither replaces the other: lab tools catch regressions before merge, while field data reflects actual user experience at the **75th percentile (p75)**.

---

## 1. How to Measure Website Performance

### A. Field Data (Real User Monitoring — RUM)

- **Chrome User Experience Report (CrUX):** Public dataset of anonymized real-user metrics collected from Chrome visitors, surfaced via **PageSpeed Insights**, **Google Search Console**, and **CrUX Vis**.
- **First-party RUM (`web-vitals` library):** Instrument your React app directly using `onCLS`, `onINP`, and `onLCP` from Google's `web-vitals` package and flush metrics via `navigator.sendBeacon()` to your telemetry pipeline (e.g., Datadog, Sentry, PostHog, or custom endpoint).

```ts
import { onCLS, onINP, onLCP } from 'web-vitals';

function reportVital(metric: { name: string; value: number; id: string }) {
  const body = JSON.stringify({
    name: metric.name,
    value: metric.value,
    id: metric.id,
    route: window.location.pathname,
  });

  if (navigator.sendBeacon) {
    navigator.sendBeacon('/api/rum/vitals', body);
  } else {
    fetch('/api/rum/vitals', { method: 'POST', body, keepalive: true });
  }
}

onLCP(reportVital);
onINP(reportVital);
onCLS(reportVital);

```

### B. Lab Data (Synthetic Testing)

- **Lighthouse & Chrome DevTools Performance Panel:** Simulate mobile/desktop CPU and network throttling to inspect flame charts, long tasks, render-blocking resources, and LCP subparts.
- **CI Performance Budgets:** Run Lighthouse CI or Playwright traces on PRs to block regressions in bundle size, Total Blocking Time (TBT), or LCP before production deploys.

---

## 2. Core Web Vitals (Stable Metrics)

To pass Core Web Vitals, Google recommends hitting the **Good** threshold at the **75th percentile (p75)** of page loads across both mobile and desktop:

| Metric                              | What It Measures                                            | Good Target (p75) | Key React / Frontend Bottlenecks                                                        |
| ----------------------------------- | ----------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------- |
| **LCP** (Largest Contentful Paint)  | Loading performance of the largest visible content element  | **≤ 2.5 s**       | Slow TTFB, client-side data waterfalls, unoptimized hero images, render-blocking CSS/JS |
| **INP** (Interaction to Next Paint) | Overall responsiveness across clicks, taps, and key presses | **≤ 200 ms**      | Long main-thread JS tasks, heavy synchronous React re-renders, unvirtualized lists      |
| **CLS** (Cumulative Layout Shift)   | Visual stability (unexpected content movement)              | **≤ 0.1**         | Images/ads/embeds without reserved dimensions, web-font swaps, late-injected banners    |

*(Note: **FID** — First Input Delay — was retired and replaced by **INP** as the stable interactivity Core Web Vital in 2024.)*

---

## 3. Other Essential Web Vitals & Diagnostic Metrics

Beyond the three Core Web Vitals, these metrics help isolate *where* time is spent:

- **TTFB (Time to First Byte):** How quickly the server/CDN begins responding after a navigation request (critical upstream driver of LCP and FCP).
- **FCP (First Contentful Paint):** Time until the browser renders the first text, image, SVG, or non-white canvas.
- **FP (First Paint):** Time until the browser renders the first non-default pixel/background paint after navigation.
- **TBT (Total Blocking Time):** **Lab-only proxy for INP**. Measures total time the main thread was blocked by long tasks (> 50 ms) between FCP and Time to Interactive. Because Lighthouse has no real user clicks, it uses TBT to catch responsiveness problems before release.
- **DOMContentLoaded (DCL):** Time when the initial HTML document is parsed, without waiting for stylesheets, images, or subframes.
- **LCP Subparts:** Diagnostic breakdown of LCP into *TTFB*, *Resource Load Delay*, *Resource Load Duration*, and *Element Render Delay*—essential for pinpointing whether a slow hero image is a backend problem, network problem, or React hydration/render problem.

This is an important Senior React Developer interview question because **Lighthouse measures performance in a controlled environment, whereas Field Data measures the actual experience of real users.**

## **1. Lab Data vs Field Data**

| Comparison  | Lab Data                                         | Field Data                               |
| ----------- | ------------------------------------------------ | ---------------------------------------- |
| Meaning     | Performance measured in a controlled environment | Performance measured from actual users   |
| Environment | Simulated browser/device/network                 | Real devices, browsers and networks      |
| Users       | No actual user population required               | Actual website visitors                  |
| Testing     | Controlled conditions                            | Real-world conditions                    |
| Results     | Repeatable and useful for debugging              | Reflect actual user experience           |
| Tools       | Lighthouse, Chrome DevTools, WebPageTest         | CrUX, PageSpeed Insights, Web Vitals RUM |

**Example:**

Suppose I test a banking dashboard using Lighthouse on my development laptop.

- Lighthouse reports LCP = 1.8 seconds.
- But actual users accessing the application on low-end mobile devices with slow networks experience LCP = 4.5 seconds.

This means the lab result is good, but the real-user experience is poor.

## **2. Why can Lighthouse show good performance while real users experience a slow website?**

There are several reasons:

**1. Different network conditions**

- Lighthouse may use a controlled network profile.
- Real users may have slow mobile networks, high latency or unstable connections.

**2. Different device capabilities**

- My development machine may have a powerful CPU.
- Users may access the application using low-end mobile devices.
- JavaScript execution and React rendering may take longer on slower CPUs.

**3. Different geographic locations**

- Users may access the application from different countries or regions.
- API servers or CDN locations may be far away, increasing latency.

**4. Different user interactions**

- Lighthouse may measure initial page loading.
- Real users may experience slow filtering, searching, sorting, dropdowns or dashboard interactions.
- INP may be poor even when initial page loading is fast.

**5. Third-party scripts**

- Analytics, advertisements, chat widgets and external libraries may affect real-user performance.
- Their execution or network availability can vary.

**6. Different application states**

- Lighthouse may test a fresh page load.
- Real users may have large datasets, authenticated sessions, populated dashboards or cached data.
- These differences can affect rendering and API performance.

## **3. Practical React banking dashboard example**

Imagine a dashboard containing:

- Account summary
- Transaction history
- Investment portfolio
- Charts
- Search and filters

**Illustrative performance comparison**

Lighthouse Lab

# **1.8s**

LCP

Real Users

# **4.5s**

LCP

**Possible investigation:**

- Check mobile network performance.
- Analyze JavaScript bundle size.
- Check API latency by region.
- Profile React rendering on slower devices.
- Investigate third-party scripts.
- Optimize images and initial dashboard data.

These numbers are illustrative, not actual test results.

## **4. How do you measure Field Data in production?**

I would use:

- **Google CrUX:** Real-user Chrome UX data.
- **PageSpeed Insights:** Shows both lab results and available field data.
- **Web Vitals library:** Collects LCP, INP, CLS from actual visitors.
- **Sentry / Datadog:** Monitors real-user performance and errors.

Example:

```javascript
import { onLCP, onINP, onCLS } from "web-vitals";

function reportMetric(metric) {
  fetch("/api/performance", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      id: metric.id
    }),
    keepalive: true
  });
}

onLCP(reportMetric);
onINP(reportMetric);
onCLS(reportMetric);
```

In production, I would also associate metrics with non-sensitive context such as device category, browser, application route and network type where available. I would avoid collecting account details or other sensitive banking information.

## **5. Interview-ready answer**

Lab Data is performance data collected in a controlled environment using tools like Lighthouse. It helps developers identify performance bottlenecks and reproduce issues.

Field Data is collected from actual users accessing the website on different devices, browsers and network conditions. Tools like Google CrUX, PageSpeed Insights and the Web Vitals library help us analyze real-user performance.

Lighthouse can show good performance while users experience a slow website because Lighthouse may run on a powerful machine and controlled network, whereas actual users may have low-end devices, slower networks, geographical latency, large datasets or expensive JavaScript execution.

For example, Lighthouse might report an LCP of 1.8 seconds, but real users might experience 4.5 seconds.

As a Senior React Developer, I would use Lighthouse for debugging and optimization, and Real User Monitoring for production validation. I would monitor p75 Core Web Vitals separately for mobile and desktop, identify the affected routes and user segments, and optimize based on actual performance data.

## **6. Important senior-level points**

Remember these three distinctions:

- **Lighthouse:** Helps identify and debug performance problems.
- **CrUX:** Provides aggregated real-user Chrome experience data.
- **RUM:** Allows us to monitor our own application's real users and investigate specific routes or user segments.

**Next interview question:** How would you investigate a website where Lighthouse performance score is 95, but real-user INP is 500ms?

This is a very good Senior React Developer scenario.

**My first observation:** Lighthouse score 95 does not guarantee good interaction performance for real users. If real-user INP is 500ms, users are experiencing slow responses after interactions.

INP: 500ms – Poor

The good INP threshold is 200ms or less. Above 500ms is classified as poor.

## **1. First, understand where the problem occurs**

I would investigate:

- Which page or route has poor INP?
- Which user interaction causes the delay?
- Is it happening on mobile, desktop or both?
- Which browsers and devices are affected?
- Does it happen for all users or only specific user segments?

For example, consider a banking dashboard with:

- Transaction search
- Date-range filters
- Account dropdown
- Investment charts
- Transaction tables

Perhaps the initial dashboard loads quickly, but clicking the transaction filter takes 500ms to update the screen.

## **2. Identify the three parts of INP**

INP is influenced by three stages:

**1. Input delay**

Time between user interaction and event-handler execution.

Example: The browser main thread is busy executing JavaScript.

**2. Processing time**

Time taken to execute event handlers and related JavaScript.

Example: Filtering 50,000 transactions synchronously.

**3. Presentation delay**

Time taken to render the next frame after processing.

Example: React renders a large table and updates thousands of DOM elements.

I would identify which stage contributes most to the delay before optimizing.

## **3. Investigate using Chrome DevTools**

I would use:

| Tool                    | What I investigate                               |
| ----------------------- | ------------------------------------------------ |
| Chrome Performance      | Long tasks, event handlers, main-thread blocking |
| React DevTools Profiler | Slow components and unnecessary renders          |
| Network tab             | Slow API requests and large responses            |
| Web Vitals RUM          | Which real-user interactions have poor INP       |
| Performance Monitor     | CPU usage, DOM nodes and event listener count    |

I would also reproduce the issue using CPU throttling to simulate slower devices.

## **4. Identify and fix React performance problems**

Consider this example:

A user searches transactions in a large table.

**Problematic implementation:**

```javascript
function TransactionList({ transactions }) {
  const [search, setSearch] = useState("");

  const filteredTransactions = transactions.filter(tx =>
    tx.description
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {filteredTransactions.map(tx => (
        <div key={tx.id}>
          {tx.description}
        </div>
      ))}
    </>
  );
}
```

Potential problems:

- Filtering runs on every render.
- Large lists create many DOM elements.
- Expensive child components may render repeatedly.

**Possible optimizations:**

**A. Memoize expensive filtering**

```javascript
const filteredTransactions = useMemo(() => {
  return transactions.filter(tx =>
    tx.description
      .toLowerCase()
      .includes(search.toLowerCase())
  );
}, [transactions, search]);
```

**B. Debounce search input**

Avoid performing expensive filtering on every keystroke when immediate results are not required.

**C. Use virtualization**

Use libraries such as TanStack Virtual to render only visible rows instead of thousands of DOM elements.

**D. Use useDeferredValue**

```javascript
const [search, setSearch] = useState("");

const deferredSearch = useDeferredValue(search);

const filteredTransactions = useMemo(() => {
  return transactions.filter(tx =>
    tx.description
      .toLowerCase()
      .includes(deferredSearch.toLowerCase())
  );
}, [transactions, deferredSearch]);
```

This allows React to prioritize urgent updates, such as typing, over expensive result rendering. It does not make the filtering computation itself faster.

**E. Use Web Workers**

If filtering or calculations are CPU-intensive, move the computation off the main thread.

## **5. Investigate backend and API delays**

Sometimes the problem is not React rendering.

For example:

- Clicking Apply Filter triggers an API request.
- Backend query takes too long.
- Response contains thousands of records.

Possible solutions:

- Server-side filtering and pagination.
- Database indexing.
- API response optimization.
- Cache appropriate responses.
- Avoid unnecessary repeated API requests.
- Display loading feedback while data is being fetched.

For financial data, ensure cached responses are correctly scoped to the authenticated user and do not expose stale or unauthorized information.

## **6. Verify the optimization**

After implementing fixes, I would:

1. Reproduce the same interaction.
2. Record a new Chrome Performance trace.
3. Compare React Profiler results.
4. Compare real-user INP before and after deployment.
5. Monitor p75 INP separately for mobile and desktop.
6. Check that functionality and accessibility have not regressed.

**Illustrative improvement target**

Before optimization

# **500ms**

After optimization

# **150ms**

Example target, not measured production data.

## **7. Interview-ready answer**

If Lighthouse shows a performance score of 95 but real-user INP is 500 milliseconds, I would focus on interaction performance rather than initial page loading.

First, I would identify which route, interaction, browser and device are contributing to poor INP using Real User Monitoring.

Next, I would investigate the three INP phases: input delay, processing time and presentation delay.

I would use Chrome DevTools Performance to identify long-running JavaScript tasks and React DevTools Profiler to identify expensive component renders.

For example, in a banking dashboard, filtering thousands of transactions might block the main thread. I would consider memoization, debouncing, virtualization, useDeferredValue or Web Workers depending on the bottleneck.

If the delay comes from APIs, I would investigate backend response times, database queries and payload sizes.

Finally, I would compare real-user p75 INP before and after optimization and monitor the results in production.

My approach is to optimize based on actual user interactions, not just the Lighthouse score.

## **8. Follow-up questions an interviewer may ask**

1. What is a Long Task in JavaScript, and how does it affect INP?
2. What is the difference between `useDeferredValue` and `useTransition`?
3. How would you handle 100,000 records without blocking the browser?
4. How do you identify unnecessary React re-renders?
5. Can a slow API response directly affect INP?

**Senior-level tip:** A high Lighthouse score tells you that the tested page performed well under that lab configuration. It does not prove that every real-user interaction is fast.

  These are five important Senior React performance interview questions. I'll explain each with a practical banking dashboard example, implementation and an interview-ready answer.

# **1. What is a Long Task in JavaScript, and how does it affect INP?**

<details><summary>Show Answer</summary>


A Long Task is a JavaScript task that occupies the browser's main thread for more than **50 milliseconds** without yielding.

JavaScript execution, event handling, DOM updates and rendering can compete for the main thread.

If a long task is running, the browser cannot promptly respond to user interactions.

**Real-world example:**

Imagine a banking dashboard displaying 50,000 transactions.

When a user clicks the Search button:

- JavaScript starts filtering 50,000 records.
- The main thread becomes busy.
- The user clicks another button.
- The browser cannot process that interaction immediately.
- The interface appears frozen.

This increases INP.

**Problematic code:**

```javascript
function handleSearch() {
  const result = transactions.filter(transaction =>
    transaction.amount > 10000
  );

  setFilteredTransactions(result);
}
```

If the filtering operation takes too long, it blocks the main thread.

**Possible solutions:**

- Reduce the amount of data processed.
- Use pagination and virtualization.
- Move CPU-intensive calculations to Web Workers.
- Break large computations into smaller tasks.
- Use `useDeferredValue` or `useTransition` for React rendering prioritization where appropriate.

**Interview answer:**

A Long Task is a JavaScript task that blocks the browser's main thread for more than 50 milliseconds.

It affects INP because the browser cannot respond quickly to user interactions while the main thread is busy.

For example, filtering 50,000 transactions synchronously in a banking dashboard can block the UI.

I would identify long tasks using Chrome DevTools Performance, then optimize the computation using pagination, virtualization, Web Workers or smaller tasks depending on the bottleneck.


</details>

# **2. What is the difference between useDeferredValue and useTransition?**

Both are React performance optimization hooks that help keep the interface responsive during expensive rendering.

However, their usage is different.

| Comparison      | useDeferredValue                        | useTransition                                 |
| --------------- | --------------------------------------- | --------------------------------------------- |
| Purpose         | Defers updating a value                 | Marks state updates as non-urgent             |
| Input           | A value                                 | No input                                      |
| Returns         | Deferred value                          | `isPending` and `startTransition`             |
| Best use        | Search input and expensive result lists | Expensive state updates triggered by an event |
| Controls update | React defers the value automatically    | Developer wraps the update                    |

### **A. useDeferredValue example**

Scenario: User searches transactions.

The input should respond immediately, but the large transaction list can update later.

```javascript
import {
  useState,
  useDeferredValue,
  useMemo
} from "react";

function TransactionSearch({ transactions }) {
  const [search, setSearch] = useState("");

  const deferredSearch = useDeferredValue(search);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx =>
      tx.description
        .toLowerCase()
        .includes(deferredSearch.toLowerCase())
    );
  }, [transactions, deferredSearch]);

  return (
    <>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search transactions"
      />

      <TransactionList
        transactions={filteredTransactions}
      />
    </>
  );
}
```

**What happens?**

1. User types a character.
2. Input updates immediately.
3. React can defer the expensive list update.
4. The latest search results appear when React has time to render them.

### **B. useTransition example**

Scenario: User clicks a button to display a large transaction report.

```javascript
import {
  useState,
  useTransition
} from "react";

function TransactionReport() {
  const [reportType, setReportType] = useState("monthly");

  const [isPending, startTransition] = useTransition();

  function handleReportChange(type) {
    startTransition(() => {
      setReportType(type);
    });
  }

  return (
    <>
      <button
        onClick={() => handleReportChange("monthly")}
      >
        Monthly
      </button>

      <button
        onClick={() => handleReportChange("yearly")}
      >
        Yearly
      </button>

      {isPending && <p>Updating report...</p>}

      <ReportChart type={reportType} />
    </>
  );
}
```

**Important points:**

- `useDeferredValue` defers a value.
- `useTransition` marks state updates as non-urgent.
- Neither makes expensive synchronous JavaScript calculations execute faster.
- Neither should be used to control a text input's own state.
- For asynchronous API requests, these hooks do not automatically cancel requests or solve network latency.

**Interview answer:**

useDeferredValue is useful when I have a value, such as a search input, and want to defer updating an expensive component based on that value.

useTransition is useful when I want to mark a particular state update as non-urgent and get an isPending indicator.

For example, in a banking dashboard, I would use useDeferredValue for transaction searching and useTransition when switching between expensive report views.

Both help prioritize rendering, but they do not make CPU-intensive JavaScript calculations faster.

# **3. How would you handle 100,000 records without blocking the browser?**

**Scenario:** A banking application receives 100,000 transaction records and needs to display them in a table.

I would not render all 100,000 records directly in the DOM.

I would use a combination of techniques.

## **Recommended architecture**

**Backend API**

100,000 transaction records

**Server-side filtering and pagination**

Fetch only the requested records

**React application**

Manage visible page and user interactions

**Virtualized table**

Render only visible rows plus a small buffer

### **Technique 1: Server-side pagination**

Instead of downloading all 100,000 records, request only 50 or 100 records at a time.

```javascript
const response = await fetch(
  `/api/transactions?page=1&limit=100`
);

const data = await response.json();

setTransactions(data.items);
```

Benefits:

- Smaller API responses.
- Faster initial loading.
- Less memory usage.
- Less frontend processing.

### **Technique 2: Server-side filtering and sorting**

```javascript
const response = await fetch(
  `/api/transactions?search=salary&sortBy=date&order=desc&page=1&limit=100`
);
```

The backend should perform filtering and sorting, with appropriate database indexes and authorization.

### **Technique 3: Virtualization**

If the user needs to scroll through a large dataset, use virtualization.

Libraries:

- TanStack Virtual
- React Window

Example using TanStack Virtual:

```javascript
import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

function TransactionTable({ transactions }) {
  const parentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: transactions.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 45,
    overscan: 5
  });

  return (
    <div
      ref={parentRef}
      style={{
        height: "500px",
        overflow: "auto"
      }}
    >
      <div
        style={{
          height: virtualizer.getTotalSize(),
          position: "relative"
        }}
      >
        {virtualizer.getVirtualItems().map(item => {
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
                transform: `translateY(${item.start}px)`
              }}
            >
              {transaction.description}
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

**Important distinction:**

| Pagination                         | Virtualization                     |
| ---------------------------------- | ---------------------------------- |
| Limits records fetched from server | Limits DOM elements rendered       |
| Reduces network and memory usage   | Reduces rendering and DOM overhead |
| Useful for large API datasets      | Useful for large scrollable lists  |

For 100,000 records, I would generally combine server-side pagination/filtering with virtualization where continuous scrolling is required.

### **Technique 4: Web Workers**

If the browser must perform heavy calculations on all 100,000 records, use a Web Worker to move that CPU-intensive work off the main thread.

```javascript
// worker.js
self.onmessage = (event) => {
  const { transactions, minimumAmount } = event.data;

  const result = transactions.filter(
    tx => tx.amount >= minimumAmount
  );

  self.postMessage(result);
};
```

React can communicate with the worker using `postMessage`.

**Interview answer:**

For 100,000 records, I would avoid rendering all records directly in the browser.

First, I would implement server-side pagination, filtering and sorting to reduce the amount of data transferred.

If the requirement involves continuous scrolling, I would use virtualization with TanStack Virtual so only visible rows are rendered.

For CPU-intensive calculations, I would consider Web Workers to avoid blocking the main thread.

I would also use stable keys, optimize expensive components and measure the result using Chrome DevTools and React Profiler.

# **4. How do you identify unnecessary React re-renders?**

<details><summary>Show Answer</summary>


I use React DevTools Profiler to identify components that render frequently or take too long to render.

A re-render is not necessarily a performance problem. I investigate whether it causes measurable unnecessary work.


</details>

### **Common causes**

| Cause                   | Example                           | Possible solution                      |
| ----------------------- | --------------------------------- | -------------------------------------- |
| Parent re-render        | Parent updates and child renders  | React.memo when beneficial             |
| New object references   | Passing `{}` on every render      | useMemo                                |
| New function references | Passing a new callback            | useCallback                            |
| Context changes         | Large context value updates       | Split context or separate state        |
| Local state updates     | Component state changes           | Keep state close to where it is needed |
| Effect loops            | Effect updates its own dependency | Fix effect logic and dependencies      |

### **Example of unnecessary re-render**

```javascript
function Dashboard() {
  const [count, setCount] = useState(0);

  const account = {
    name: "Savings Account"
  };

  const handleClick = () => {
    console.log("Account clicked");
  };

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Update Counter
      </button>

      <AccountCard
        account={account}
        onClick={handleClick}
      />
    </>
  );
}
```

Every time the counter changes, a new object and function are created.

Even if the account details have not changed, a memoized `AccountCard` would see different prop references.

### **Optimized example**

```javascript
import {
  useState,
  useMemo,
  useCallback,
  memo
} from "react";

const AccountCard = memo(function AccountCard({
  account,
  onClick
}) {
  console.log("AccountCard rendered");

  return (
    <button onClick={onClick}>
      {account.name}
    </button>
  );
});

function Dashboard() {
  const [count, setCount] = useState(0);

  const account = useMemo(() => ({
    name: "Savings Account"
  }), []);

  const handleClick = useCallback(() => {
    console.log("Account clicked");
  }, []);

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Update Counter
      </button>

      <AccountCard
        account={account}
        onClick={handleClick}
      />
    </>
  );
}
```

Now the `AccountCard` can skip rendering when its props remain unchanged.

**How I investigate:**

1. Open React DevTools Profiler.
2. Record the interaction.
3. Identify components that rendered.
4. Inspect why they rendered.
5. Check props, state and Context changes.
6. Apply optimization only when necessary.
7. Profile again and compare.

**Interview answer:**

I use React DevTools Profiler to identify unnecessary re-renders.

I check whether renders are caused by parent updates, changing object or function references, Context updates, local state changes or incorrect useEffect logic.

Depending on the issue, I use React.memo, useMemo, useCallback, state colocation or Context splitting.

I don't apply memoization everywhere. I first measure the performance impact, optimize the actual bottleneck and profile again to verify the improvement.

# **5. Can a slow API response directly affect INP?**

<details><summary>Show Answer</summary>


Yes, but there is an important distinction.

A slow API response does not automatically increase INP by the same amount because INP measures the time from user interaction until the next visual presentation.

However, an API request triggered by an interaction can indirectly affect the user experience and sometimes INP.


</details>

### **Scenario: Banking transaction filter**

User clicks the Apply Filter button.

1. **User clicks Apply Filter**

   Browser receives the interaction.
2. **React event handler executes**

   Starts an API request.
3. **API takes 4 seconds**

   Browser can remain responsive if the request is asynchronous and the main thread is free.
4. **Response arrives**

   React updates the transaction table.
5. **Browser renders updated results**

   Expensive rendering may contribute to INP.

### **Case A: Slow API, good INP**

```javascript
async function handleFilter() {
  setLoading(true);

  const response = await fetch("/api/transactions");

  const data = await response.json();

  setTransactions(data);
  setLoading(false);
}
```

The asynchronous request does not block the JavaScript main thread while waiting for the server.

The API could take 4 seconds, but the browser can still respond to other interactions during that time.

The user experiences slow data loading, but the API waiting time itself is not necessarily counted in INP.

### **Case B: Slow processing after API response**

Suppose the API returns 50,000 records and React performs expensive synchronous processing and rendering.

```javascript
const result = data.filter(tx =>
  tx.amount > 10000
);

setTransactions(result);
```

If processing and subsequent rendering block the main thread, INP can become poor.

### **How I would fix it**

- Optimize backend queries and database indexes.
- Use server-side pagination and filtering.
- Reduce API payload size.
- Avoid unnecessary API calls.
- Use loading indicators or skeleton screens.
- Virtualize large tables.
- Move expensive computations to Web Workers.
- Profile React rendering.

**Interview answer:**

A slow API response does not automatically increase INP because INP measures the time from user interaction until the next visual presentation, not the complete API response duration.

For example, if a user clicks a filter button and the API takes four seconds, the browser can still remain responsive while waiting for the asynchronous API response.

However, if the response contains a large dataset and React performs expensive synchronous processing or rendering, it can block the main thread and increase INP.

I would investigate API latency separately from frontend interaction latency, optimize backend queries and payloads, and use pagination, virtualization or Web Workers where necessary.

## **Quick revision – all five questions**

| Question                          | Key interview point                                          |
| --------------------------------- | ------------------------------------------------------------ |
| Long Task                         | Main-thread task longer than 50ms                            |
| useDeferredValue vs useTransition | Deferred value vs non-urgent state update                    |
| 100,000 records                   | Server pagination + virtualization + Web Workers when needed |
| Unnecessary re-renders            | React DevTools Profiler, then optimize                       |
| Slow API vs INP                   | API waiting time is not automatically INP                    |

**My recommendation for your senior React interview:** Be especially clear about the distinction between API latency, JavaScript execution time and React rendering time. They are three different performance problems, and a senior developer should know how to investigate each separately.

This is a very important concept for a Senior React Developer interview. You should be able to identify whether an application is slow because of the **backend, JavaScript execution, or React rendering**.

Let's understand all three using one banking dashboard example.

# **1. Understand the three types of performance problems**

**1. API Latency – Backend problem**

How much time does the server take to respond to an API request?

Example: `/api/transactions` takes 4 seconds to return data.

Network / Backend

**2. JavaScript Execution Time – Main-thread problem**

How much time does the browser spend executing JavaScript?

Example: Filtering 100,000 transactions takes 800ms and blocks the browser.

JavaScript / Main thread

**3. React Rendering Time – UI problem**

How much time does React spend rendering and committing component updates?

Example: Updating a transaction table causes hundreds of expensive components to render.

React / UI

# **2. Practical example: User clicks Apply Filter**

Imagine a banking dashboard displaying 100,000 transactions.

The user selects a date range and clicks Apply Filter.

The application performs these operations:

**Step 1: API request**

React calls `/api/transactions`.

# **4 seconds**

Illustrative API response time

**Step 2: JavaScript processing**

Browser filters and sorts 100,000 records.

# **800ms**

Illustrative CPU processing time

**Step 3: React rendering**

React updates the transaction table.

# **300ms**

Illustrative rendering and commit time

These are separate measurements, not necessarily additive or a complete INP calculation. The actual INP depends on the interaction and when the next frame is presented.

# **3. How do you identify each problem?**

| Problem         | Tool                    | What to check                                      |
| --------------- | ----------------------- | -------------------------------------------------- |
| API latency     | Chrome Network tab      | Waiting (TTFB), response time, payload size        |
| JS execution    | Chrome Performance      | Long tasks, scripting, CPU usage                   |
| React rendering | React DevTools Profiler | Slow components, render frequency, commit duration |

### **A. How to identify API latency**

Open Chrome DevTools → Network → Fetch/XHR.

Click the API request and inspect its Timing tab.

[How to reduce TTFB | Sentry](https://images.openai.com/static-rsc-4/Q6KnlHFR8dpYlNnDuOz3wVoQtAH3cjrj7JeTMJkQXNcoSJ2TfshfYc-afcJfbW_CTzK8HcBeI6tLUUTp7cCt1kESXtXpH5v47l01sfy9ebdP6v1K-JrYkMyJ3846PU0jZwxiHhzD1D0xqWGWc_y9H77uKoRsdVm7GLjGtf5dkcw?purpose=inline)

[blog.sentry.io](https://blog.sentry.io/how-to-reduce-ttfb/?utm_source=chatgpt.com)

Look for:

- Queueing and connection time.
- Waiting / TTFB.
- Content download time.
- Response size.

Example: If the API takes four seconds and most of that time is spent waiting for the response, investigate backend processing, database queries and network latency.

### **B. How to identify JavaScript execution time**

Open Chrome DevTools → Performance → Record.

Perform the transaction filter interaction.

[Measure And Optimize Lighthouse Total Blocking Time (TBT) | DebugBear](https://images.openai.com/static-rsc-4/RTFQY5bBIcW_kFxcr7LuET_ykZ-7EWipc9H5fy1Ng8JYAEbERswFrWPrjAV_Ip7NTDEhX9goXAZ64zr2Y1fByU5KIGZYqX2bhgi3-Aw4Dgk16n7HXAMiNkttQPaxaCfBfzxq_uafQuma4-PNFzqkBPFOiAPfKK6f94z_rsPF7fQ?purpose=inline)

[debugbear.com](https://www.debugbear.com/docs/metrics/total-blocking-time?utm_source=chatgpt.com)

Look for:

- Long Tasks (over 50ms).
- Scripting activity.
- Expensive event handlers.
- Repeated calculations.
- Forced synchronous layouts.

Example: If filtering 100,000 records takes 800ms, optimize the algorithm, use server-side filtering or move CPU-intensive work into a Web Worker.

### **C. How to identify React rendering time**

Open React DevTools → Profiler → Record.

Perform the same interaction.

[How to Measure and Optimize React Performance | DebugBear](https://images.openai.com/static-rsc-4/c1VMypRKof5CXRJ9ifr70nXTP1qGPpcS3pJe7zanSpT6ifXDEQ1FXRWdnsB6ijxZN41eoJHNB8GHw5SE-0g_NSnR1wkCdIUSKjjawG-aXSychzjgiTOYnBh9ZvO4my-lI9c1roUL0Wes6OT9qAPXBqZPBwHa--rX4iaGWMNZV7s?purpose=inline)

[debugbear.com](https://www.debugbear.com/blog/measuring-react-app-performance?utm_source=chatgpt.com)

Look for:

- Components rendering unnecessarily.
- Components taking too long to render.
- Large component trees.
- Expensive child components.
- Frequent commits.

Example: If updating a filter causes 500 transaction row components to render unnecessarily, investigate state placement, memoization and virtualization.

Note: React Profiler measures React rendering and commit activity, not the entire browser paint pipeline.

# **4. How would you fix each problem?**

| Performance issue    | Recommended solution                                             |
| -------------------- | ---------------------------------------------------------------- |
| Slow API             | Database indexing, API optimization, caching, pagination         |
| Slow JavaScript      | Better algorithms, Web Workers, break up long tasks              |
| Slow React rendering | React.memo, useMemo, useCallback where justified, virtualization |
| Large payload        | Server-side filtering, pagination, response compression          |
| Large DOM            | Virtualized lists and tables                                     |

# **5. Important interview scenario**

**Interviewer:** Your API takes 4 seconds, JavaScript execution takes 800ms, and React rendering takes 300ms. How would you optimize this application?

**My approach:**

1. First, investigate API latency with Network DevTools and backend tracing.
2. Optimize database queries, API payloads and server-side pagination.
3. Investigate JavaScript execution using Chrome Performance.
4. Move expensive calculations to Web Workers or optimize the processing algorithm.
5. Use React Profiler to identify expensive components.
6. Apply virtualization and targeted memoization.
7. Measure again and validate using real-user monitoring.

# **6. Test your understanding**

**Senior React performance quiz**

0/4 answered

**1. An API takes 5 seconds to respond, but the browser remains responsive while waiting. Which problem is this?**

React rendering

API latency

JavaScript execution

**2. A JavaScript filter function blocks the browser for 700ms. What is the problem?**

API latency

React rendering

JavaScript execution

**3. An update causes hundreds of unnecessary React components to render. What should you investigate?**

React rendering

Database indexing

DNS lookup

**4. An API responds in 100ms, but the screen takes another 2 seconds to update. What should you investigate?**

Only API latency

JavaScript processing and React/browser rendering

DNS only

Check answers

**Remember this distinction for interviews:**

- API latency = How long the server takes to respond.
- JavaScript execution = How long the browser takes to execute your code.
- React rendering = How long React takes to calculate and commit UI updates.

A senior developer should measure all three independently rather than blindly applying React optimizations.
