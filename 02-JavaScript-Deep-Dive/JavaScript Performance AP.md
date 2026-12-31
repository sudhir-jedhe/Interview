# **JavaScript Performance API — Senior React Interview Guide**

The **Performance API** helps you measure how quickly a web application loads, renders, responds to user interactions, and downloads resources.

For a senior React developer, the important skill is not just collecting performance metrics. It is using those metrics to identify bottlenecks and deciding what to optimize.

The article covers several important APIs:

1. `Performance` — access performance measurements.
2. `PerformanceObserver` — receive performance entries as they become available.
3. `PerformanceEntry` — common structure for measurement data.
4. `PerformanceResourceTiming` — inspect resource/network timing.
5. `PerformanceNavigationTiming` — inspect document navigation.
6. `PerformancePaintTiming` — inspect paint milestones.
7. `PerformanceEventTiming` — measure interaction latency.
8. User Timing API — manually measure application operations.

Let's connect these concepts to practical React applications.

## **1. PerformanceEntry**

A `PerformanceEntry` represents one recorded performance measurement.

Common properties:

| Property    | Meaning                                             |
| ----------- | --------------------------------------------------- |
| `name`      | Name of the measured event                          |
| `entryType` | Type of performance entry                           |
| `startTime` | When the event started, relative to the time origin |
| `duration`  | How long the event took                             |

Example:

```javascript
const entries = performance.getEntries();

console.table(
  entries.map(({ name, entryType, startTime, duration }) => ({
    name,
    entryType,
    startTime,
    duration,
  })),
);
```

`performance.getEntries()` returns entries already recorded. It does not notify you when new entries arrive.

That's where `PerformanceObserver` is useful.

## **2. PerformanceObserver**

`PerformanceObserver` listens for performance entries and invokes a callback when matching entries become available.

### **Basic implementation**

```javascript
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log({
      name: entry.name,
      type: entry.entryType,
      startTime: entry.startTime,
      duration: entry.duration,
    });
  }
});

observer.observe({
  entryTypes: ["resource", "navigation", "paint", "longtask"],
});

// Stop observing when no longer needed
observer.disconnect();
```

Check which entry types the current browser supports:

```javascript
console.log(PerformanceObserver.supportedEntryTypes);
```

**Important details:**

- `getEntries()` returns entries already collected.
- `PerformanceObserver` receives new matching entries.
- `disconnect()` stops observing.
- `takeRecords()` retrieves queued entries and clears the observer's pending queue.
- `buffered: true` can retrieve previously buffered entries when observing a single type.

For example:

```javascript
const observer = new PerformanceObserver((list) => {
  console.log(list.getEntries());
});

observer.observe({
  type: "largest-contentful-paint",
  buffered: true,
});
```

Use either `entryTypes` or `type`, not both in the same `observe()` call.

## **3. Element Timing API**

Element Timing helps measure when selected images and text elements are rendered.

Example:

```html
<img src="/hero.webp" alt="Dashboard overview" elementtiming="hero-image" />
```

Observe it:

```javascript
const observer = new PerformanceObserver((list) => {
  list.getEntries().forEach((entry) => {
    console.log({
      identifier: entry.identifier,
      startTime: entry.startTime,
      renderTime: entry.renderTime,
      loadTime: entry.loadTime,
      element: entry.element,
    });
  });
});

observer.observe({
  type: "element",
  buffered: true,
});
```

**React use case:**

Suppose a dashboard contains:

- A hero image.
- A chart.
- A profile image.
- A large heading.

You can measure selected elements and investigate why important content appears late.

Note that Element Timing requires eligible elements and browser support; adding the attribute to every element does not guarantee an entry.

## **4. Event Timing API — interaction responsiveness**

This API measures the time associated with user interactions such as clicks, key presses, and other supported events.

For example, a button click triggers an expensive synchronous calculation:

```javascript
button.addEventListener("click", () => {
  const start = performance.now();

  let result = 0;

  for (let i = 0; i < 50_000_000; i++) {
    result += i;
  }

  console.log(result);
  console.log("Execution time:", performance.now() - start);
});
```

This blocks the main thread while the calculation runs.

Observe event timing:

```javascript
const observer = new PerformanceObserver((list) => {
  list.getEntries().forEach((entry) => {
    console.log({
      name: entry.name,
      duration: entry.duration,
      interactionId: entry.interactionId,
      startTime: entry.startTime,
    });
  });
});

observer.observe({
  type: "event",
  buffered: true,
  durationThreshold: 16,
});
```

`durationThreshold` controls the minimum event duration reported. Its default is 104 ms, and supported values are subject to browser rules.

### **First Input Delay vs Interaction to Next Paint**

An important interview correction:

- **FID (First Input Delay):** measured the delay from the first user interaction until the browser could begin processing its event handler.
- **INP (Interaction to Next Paint):** measures interaction responsiveness throughout the page visit, considering the delay until the next visual update.

INP replaced FID as a Core Web Vital in March 2024.

For modern applications, focus on INP rather than treating FID as the primary responsiveness metric.

**Senior-level takeaway**

If a React button feels slow, don't immediately add `React.memo`.

Investigate whether the problem is:

- Expensive synchronous JavaScript.
- Too many components rendering.
- Large state updates.
- Expensive DOM/layout work.
- Long tasks blocking the main thread.

## **5. Largest Contentful Paint (LCP)**

LCP measures when the largest eligible content element visible in the viewport is rendered.

Common candidates include:

- Large images.
- Background images.
- Large text blocks.

Observe LCP:

```javascript
const observer = new PerformanceObserver((list) => {
  const entries = list.getEntries();

  const latestEntry = entries[entries.length - 1];

  console.log("LCP:", latestEntry.startTime);
});

observer.observe({
  type: "largest-contentful-paint",
  buffered: true,
});
```

Core Web Vitals guidance:

| LCP                    | Assessment        |
| ---------------------- | ----------------- |
| 2.5 seconds or less    | Good              |
| Above 2.5 to 4 seconds | Needs improvement |
| Above 4 seconds        | Poor              |

### **How do you improve LCP in React?**

Suppose your landing page has a large hero image.

Potential improvements:

```javascript
<img
  src="/hero.webp"
  alt="Product dashboard"
  fetchPriority="high"
  loading="eager"
  width="1200"
  height="600"
/>
```

Other improvements:

- Optimize image size and format.
- Preload critical images when appropriate.
- Reduce server response time.
- Avoid blocking JavaScript and CSS.
- Render important content early.
- Use SSR or streaming where appropriate.

**Correction to the article:** blindly lazy-loading the LCP image can make LCP worse. Lazy loading is generally useful for below-the-fold images, not the image needed immediately for the largest visible content.

## **6. Layout Shift — Cumulative Layout Shift (CLS)**

CLS measures unexpected visual movement of page content.

Example:

```javascript
function ProductCard() {
  return (
    <div className="product">
      <h2>Product details</h2>

      <img src="/product.webp" alt="Product" width="400" height="300" />
    </div>
  );
}
```

Providing image dimensions reserves space and helps prevent layout shifts.

Observe layout shifts:

```javascript
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    if (!entry.hadRecentInput) {
      console.log("Layout shift:", entry.value);
    }
  }
});

observer.observe({
  type: "layout-shift",
  buffered: true,
});
```

The `value` property represents the individual layout-shift score.

For CLS, you should accumulate qualifying shifts into layout-shift sessions rather than simply adding every entry across the entire page lifetime.

Core Web Vitals guidance:

| CLS               | Assessment        |
| ----------------- | ----------------- |
| 0.1 or less       | Good              |
| Above 0.1 to 0.25 | Needs improvement |
| Above 0.25        | Poor              |

### **Common React causes**

- Images without reserved dimensions.
- API data inserted above existing content.
- Dynamically appearing banners.
- Fonts that change text layout.
- Components changing size after hydration.

Useful fixes:

- Reserve image and video dimensions.
- Use skeletons with dimensions matching the final content.
- Reserve space for advertisements and banners.
- Avoid inserting content above the current viewport unexpectedly.

## **7. Long Task API**

A long task is a task that blocks the main thread for more than 50 milliseconds.

Why does this matter?

JavaScript normally runs on the browser's main thread. While a long task is running, the browser may struggle to respond to user input and update the screen.

Observe long tasks:

```javascript
const observer = new PerformanceObserver((list) => {
  list.getEntries().forEach((entry) => {
    console.log({
      startTime: entry.startTime,
      duration: entry.duration,
    });
  });
});

observer.observe({
  type: "longtask",
  buffered: true,
});
```

### **React example**

Imagine a page with 50,000 transactions.

```javascript
function TransactionList({ transactions }) {
  const filtered = transactions.filter(
    (transaction) => transaction.status === "SUCCESS",
  );

  return (
    <div>
      {filtered.map((transaction) => (
        <div key={transaction.id}>{transaction.amount}</div>
      ))}
    </div>
  );
}
```

Potential problems:

- Filtering a large collection repeatedly.
- Rendering thousands of DOM nodes.
- Expensive calculations during rendering.
- Repeated state updates.

Possible improvements:

1. Virtualize the list.
2. Move expensive computations to a Web Worker when suitable.
3. Avoid unnecessary recalculation.
4. Batch frequent updates.
5. Use `useDeferredValue` or `useTransition` for suitable non-urgent UI updates.

Remember: `useTransition` changes the scheduling priority of React updates; it does not move CPU-heavy JavaScript to another thread.

## **8. User Timing API — mark and measure**

This is particularly useful for measuring custom React application operations.

You can manually create performance marks.

```javascript
performance.mark("api-start");

await fetch("/api/transactions");

performance.mark("api-end");

performance.measure("transaction-api-duration", "api-start", "api-end");

const measures = performance.getEntriesByName("transaction-api-duration");

console.log(measures[0].duration);
```

You can also clear old entries:

```javascript
performance.clearMarks();
performance.clearMeasures();
```

### **React example: measure dashboard loading**

```typescript
import { useEffect, useState } from "react";

type Transaction = {
  id: number;
  amount: number;
};

export function Dashboard() {
  const [transactions, setTransactions] =
    useState<Transaction[]>([]);

  useEffect(() => {
    let active = true;

    async function loadTransactions() {
      performance.mark("dashboard-fetch-start");

      try {
        const response = await fetch("/api/transactions");

        if (!response.ok) {
          throw new Error("Failed to fetch transactions");
        }

        const data: Transaction[] = await response.json();

        if (active) {
          setTransactions(data);
        }
      } finally {
        performance.mark("dashboard-fetch-end");

        performance.measure(
          "dashboard-fetch-duration",
          "dashboard-fetch-start",
          "dashboard-fetch-end"
        );
      }
    }

    loadTransactions();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <h1>Transactions</h1>

      {transactions.map((transaction) => (
        <p key={transaction.id}>
          {transaction.amount}
        </p>
      ))}
    </div>
  );
}
```

This measures the fetch and JSON-processing operation, not the time until React finishes committing the updated UI.

For a real application, use unique mark names or clear previous entries when measuring repeated operations.

## **9. Navigation Timing API**

Navigation Timing provides detailed information about how the browser loads a document.

For example:

```javascript
const navigation = performance.getEntriesByType("navigation")[0];

console.table({
  dns: navigation.domainLookupEnd - navigation.domainLookupStart,

  tcp: navigation.connectEnd - navigation.connectStart,

  request: navigation.responseStart - navigation.requestStart,

  response: navigation.responseEnd - navigation.responseStart,

  domProcessing: navigation.domComplete - navigation.responseEnd,

  pageLoad: navigation.loadEventEnd,
});
```

It helps investigate:

- DNS lookup time.
- TCP connection time.
- Server response time.
- Response download time.
- DOM processing.

**Interview scenario:** Your React application takes five seconds to load. How would you investigate?

First, separate the problem into categories:

| Problem                 | What to investigate                    |
| ----------------------- | -------------------------------------- |
| Slow DNS                | DNS lookup timing                      |
| Slow server             | TTFB / server response                 |
| Large JavaScript bundle | Resource timing and bundle analysis    |
| Slow rendering          | Main-thread activity and rendering     |
| Slow images             | Resource timing and image optimization |

Note that `loadEventEnd` can initially be zero if the load event has not completed.

## **10. Resource Timing API**

Resource Timing helps identify how long individual resources take to download.

Resources include:

- JavaScript files.
- CSS files.
- Images.
- Fonts.
- API requests.

Example:

```javascript
const resources = performance.getEntriesByType("resource");

console.table(
  resources.map((resource) => ({
    name: resource.name,
    duration: resource.duration,
    size: resource.transferSize,
    startTime: resource.startTime,
  })),
);
```

You can identify slow resources:

```javascript
const slowResources = resources.filter((resource) => resource.duration > 1000);

console.table(slowResources);
```

Observe new resources:

```javascript
const observer = new PerformanceObserver((list) => {
  list.getEntries().forEach((entry) => {
    console.log(entry.name, entry.duration);
  });
});

observer.observe({
  type: "resource",
  buffered: true,
});
```

### **Important: cross-origin resources**

Some detailed timing properties are restricted for cross-origin resources unless the remote server provides an appropriate `Timing-Allow-Origin` response header.

Therefore, a resource's detailed timing or size information may be unavailable even when the resource itself loaded successfully.

## **11. Paint Timing API — FCP**

Paint Timing provides important information about when content first appears.

Two important metrics:

**First Contentful Paint (FCP)**

The time when the browser first renders content such as text, images, or SVG.

**Largest Contentful Paint (LCP)**

The time when the largest eligible visible content element is rendered.

Observe FCP:

```javascript
const observer = new PerformanceObserver((list) => {
  list.getEntries().forEach((entry) => {
    console.log(entry.name, entry.startTime);
  });
});

observer.observe({
  type: "paint",
  buffered: true,
});
```

Typical paint entries include:

```plaintext
first-paint
first-contentful-paint
```

## **12. Complete React Performance Monitoring Hook**

Let's combine several concepts into one reusable TypeScript hook.

This is a useful starting point for an interview-ready performance monitoring dashboard.

```typescript
import { useEffect, useState } from "react";

type Metric = {
  type: string;
  name: string;
  startTime: number;
  duration: number;
};

export function usePerformanceMonitor() {
  const [metrics, setMetrics] = useState<Metric[]>([]);

  useEffect(() => {
    if (!("PerformanceObserver" in window)) {
      return;
    }

    const supported = PerformanceObserver.supportedEntryTypes;

    const types = [
      "resource",
      "navigation",
      "paint",
      "longtask",
      "layout-shift",
      "largest-contentful-paint",
      "event",
    ].filter((type) => supported.includes(type));

    const observers: PerformanceObserver[] = [];

    types.forEach((type) => {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();

        setMetrics((previous) => {
          const next = entries.map((entry) => ({
            type: entry.entryType,
            name: entry.name,
            startTime: entry.startTime,
            duration: entry.duration,
          }));

          return [...previous, ...next].slice(-200);
        });
      });

      try {
        observer.observe({
          type,
          buffered: true,
        });

        observers.push(observer);
      } catch (error) {
        console.warn(`Cannot observe ${type}`, error);
      }
    });

    return () => {
      observers.forEach((observer) => {
        observer.disconnect();
      });
    };
  }, []);

  return metrics;
}
```

Usage:

```typescript
function PerformanceDashboard() {
  const metrics = usePerformanceMonitor();

  return (
    <section>
      <h2>Performance Monitor</h2>

      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Name</th>
            <th>Duration</th>
          </tr>
        </thead>

        <tbody>
          {metrics.map((metric, index) => (
            <tr key={`${metric.type}-${index}`}>
              <td>{metric.type}</td>
              <td>{metric.name}</td>
              <td>{metric.duration.toFixed(2)} ms</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
```

**Production considerations:**

- Limit stored entries to prevent unbounded memory growth.
- Batch frequent state updates instead of updating React for every entry.
- Handle unsupported entry types.
- Disconnect observers when the component unmounts.
- Avoid collecting sensitive resource URLs or sending personal data to analytics.
- Implement proper LCP and CLS session calculations.
- Avoid relying on this dashboard alone for accurate Core Web Vitals reporting.

## **13. Performance API vs PerformanceObserver**

| Feature                    | Performance API                                | PerformanceObserver                          |
| -------------------------- | ---------------------------------------------- | -------------------------------------------- |
| Purpose                    | Access performance data                        | Observe performance entries                  |
| Retrieves existing entries | Yes                                            | Yes, with buffered observation               |
| Receives new entries       | No automatic callback                          | Yes                                          |
| Main methods               | `now()`, `mark()`, `measure()`, `getEntries()` | `observe()`, `disconnect()`, `takeRecords()` |
| Common use                 | Manual measurements                            | Continuous monitoring                        |

## **14. Senior React interview scenarios**

These are the situations where you should apply the concepts.

| Scenario                                | What would you investigate?        |
| --------------------------------------- | ---------------------------------- |
| Dashboard takes too long to display     | Navigation Timing, FCP, LCP        |
| API request takes 3 seconds             | Resource Timing                    |
| Button click freezes UI                 | Event Timing, Long Tasks           |
| Content jumps after loading             | Layout Shift                       |
| Large image appears late                | Element Timing, LCP                |
| Search input feels slow                 | Event Timing, React Profiler       |
| Initial page load is slow               | Navigation Timing, Resource Timing |
| A component takes too long to calculate | User Timing API                    |

## **15. Interview questions with answers**

**Q1. What is the difference between&#x20;**`performance.now()`**&#x20;and&#x20;**`Date.now()`**?**

`performance.now()` provides a high-resolution timestamp relative to the performance time origin. `Date.now()` provides a Unix epoch timestamp in milliseconds.

Use `performance.now()` for measuring execution duration.

**Q2. Why use PerformanceObserver instead of&#x20;**`performance.getEntries()`**?**

`getEntries()` retrieves recorded entries when called. PerformanceObserver provides asynchronous notifications when new matching entries become available.

**Q3. What is the difference between FCP and LCP?**

FCP measures when the first content appears. LCP measures when the largest eligible content element appears.

**Q4. What is a long task?**

A main-thread task that runs for more than 50 milliseconds. It can delay interactions and rendering.

**Q5. How would you identify a slow API request?**

Use Resource Timing to inspect its duration and timing phases. Also inspect server-side logs and network traces to distinguish server processing from network delays.

**Q6. Does React Profiler replace the Performance API?**

No.

- React Profiler measures React rendering and commit activity.
- Performance API measures browser-level activities such as navigation, network resources, paint, and interactions.

Use both to understand the complete performance picture.

**Q7. Can PerformanceObserver measure Core Web Vitals?**

It provides the underlying browser entries needed to calculate metrics such as LCP, CLS, and INP. Correct reporting requires implementing the metric-specific calculation rules.

## **16. Practical implementation roadmap**

Build one React + TypeScript project with these six features:

## **Performance Monitoring Dashboard**

Suggested implementation sequence

1. **Navigation and resource monitor**

   Display navigation timing, API request duration, and slow resources.

2. **Paint monitor**

   Track FCP and LCP.

3. **Layout shift monitor**

   Calculate CLS using layout-shift session windows.

4. **Interaction monitor**

   Track event duration and INP.

5. **Long task monitor**

   Detect main-thread tasks exceeding 50 ms.

6. **Custom React measurements**

   Use `performance.mark()` and `performance.measure()` to measure dashboard operations.

**The key senior-level concept:** React performance is not just about reducing component re-renders. It is about measuring the complete user experience across network loading, JavaScript execution, rendering, and interaction responsiveness.

A strong next step is to implement this complete Performance Monitoring Dashboard with live metrics, charts, slow-resource detection, and a React Profiler comparison.
