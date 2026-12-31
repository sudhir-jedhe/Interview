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
