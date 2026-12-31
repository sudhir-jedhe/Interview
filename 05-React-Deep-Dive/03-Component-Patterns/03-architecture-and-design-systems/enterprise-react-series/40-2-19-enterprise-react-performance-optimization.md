# **2.19 – Enterprise React Performance Optimization**

**React.memo, useMemo, useCallback, Code Splitting, Lazy Loading, Virtualization, Bundle Optimization, and Core Web Vitals**

Performance optimization in React means improving the application's responsiveness, rendering efficiency, loading speed, and overall user experience.

In an enterprise application, performance problems can occur because of:

- Unnecessary component re-renders.
- Expensive calculations during rendering.
- Large JavaScript bundles.
- Too many API requests.
- Rendering thousands of DOM elements.
- Unoptimized images and assets.
- Slow API responses.
- Poor browser rendering and layout shifts.

Let's use a real-world **financial planning dashboard** as an example. It displays customer portfolios, investment transactions, financial charts, and large data tables.

## **1. Understanding React Rendering**

Before optimizing React, understand when and why components render.

A React component can render when:

1. Its state changes.
2. Its parent renders.
3. Its consumed Context value changes.
4. An external store subscription notifies it of an update.

A render means React calls the component to calculate its next UI. It does not necessarily mean the browser DOM will be updated.

### **Example: Unnecessary child rendering**

```jsx
import { useState } from "react";

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <Child />
    </div>
  );
}

function Child() {
  console.log("Child rendered");

  return <h2>Investment Dashboard</h2>;
}
```

**Problem:** Every time `count` changes, `Parent` renders again, so `Child` is also called again.

If `Child` is expensive to render, this may affect performance.

### **Solution: React.memo**

```jsx
import React, { useState } from "react";

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <Child />
    </div>
  );
}

const Child = React.memo(function Child() {
  console.log("Child rendered");

  return <h2>Investment Dashboard</h2>;
});
```

Now React can skip rendering `Child` when its props have not changed, even if its parent renders.

Key concept

`React.memo` performs a shallow comparison of props by default. It is a performance optimization, not a guarantee that the component will never render.

## **2. React.memo**

`React.memo` is a higher-order component that memoizes a component's rendered result based on its props.

It can prevent unnecessary re-renders when:

- The parent renders frequently.
- The child receives the same props.
- Rendering the child is relatively expensive.

### **Example: Investment card**

```js
import React from "react";

const InvestmentCard = React.memo(function InvestmentCard({
  investment
}) {
  console.log("InvestmentCard rendered");

  return (
    <div>
      <h3>{investment.name}</h3>
      <p>Value: {investment.value}</p>
    </div>
  );
});

export default InvestmentCard;
```

Parent:

```jsx
function InvestmentDashboard() {
  const [count, setCount] = useState(0);

  const investment = {
    id: 1,
    name: "Mutual Fund",
    value: 50000
  };

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Update: {count}
      </button>

      <InvestmentCard investment={investment} />
    </>
  );
}
```

### **Important problem: Object reference changes**

Although the investment values are unchanged, the object is recreated on every parent render.

React.memo compares object references, so it sees a changed prop and renders the child again.

### **Solution: useMemo**

```jsx
function InvestmentDashboard() {
  const [count, setCount] = useState(0);

  const investment = useMemo(() => ({
    id: 1,
    name: "Mutual Fund",
    value: 50000
  }), []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Update: {count}
      </button>

      <InvestmentCard investment={investment} />
    </>
  );
}
```

Now the object reference remains stable between renders.

### **When should you use React.memo?**

| Scenario                                | Recommendation                            |
| --------------------------------------- | ----------------------------------------- |
| Expensive child component               | Consider `React.memo`                     |
| Parent renders frequently               | Consider `React.memo`                     |
| Child receives stable props             | Good candidate                            |
| Very small component                    | Usually unnecessary                       |
| Child receives new objects every render | Stabilize props or reconsider memoization |
| Component updates from its own state    | Memo does not prevent its own updates     |

**Senior-level point:** React.memo does not prevent re-renders caused by the component's own state or by Context values it consumes.

## **3. useMemo**

`useMemo` is a React hook that caches the result of a calculation between renders.

It is useful when:

- A calculation is expensive.
- The calculation does not need to run on every render.
- A derived object or array needs a stable reference for a memoized child or dependency.

### **Example: Expensive investment calculation**

Suppose a dashboard contains thousands of investment records, and we need to calculate the total portfolio value.

**Without useMemo:**

```jsx
function InvestmentDashboard({ investments }) {
  const [count, setCount] = useState(0);

  const totalInvestment = investments.reduce(
    (total, investment) => total + investment.amount,
    0
  );

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <h2>Total: {totalInvestment}</h2>
    </>
  );
}
```

Every time the component renders, the calculation runs again.

**With useMemo:**

```jsx
import { useMemo, useState } from "react";

function InvestmentDashboard({ investments }) {
  const [count, setCount] = useState(0);

  const totalInvestment = useMemo(() => {
    console.log("Calculating portfolio value");

    return investments.reduce(
      (total, investment) => total + investment.amount,
      0
    );
  }, [investments]);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <h2>Total: {totalInvestment}</h2>
    </>
  );
}
```

Now React can reuse the previous calculation result when `investments` has not changed.

### **Important: useMemo dependency behavior**

```js
const result = useMemo(() => {
  return calculateTotal(investments, taxRate);
}, [investments, taxRate]);
```

The calculation is repeated when either dependency changes.

An empty dependency array:

```js
const value = useMemo(() => expensiveCalculation(), []);
```

means the cached value can be reused across renders of that component instance, subject to React's development and lifecycle behavior.

### **When should you avoid useMemo?**

```js
const fullName = useMemo(
  () => firstName + " " + lastName,
  [firstName, lastName]
);
```

This is generally unnecessary because simple string concatenation is inexpensive.

Instead:

```js
const fullName = `${firstName} ${lastName}`;
```

**Senior-level point:** `useMemo` is a performance optimization, not a correctness mechanism. React may discard its cached value in certain circumstances. Your application must work correctly without depending on that cache.

## **4. useCallback**

`useCallback` memoizes a function reference between renders until its dependencies change.

It is especially useful when passing callbacks to memoized child components or using functions as dependencies in other hooks.

### **Problem: Function reference changes**

```jsx
function InvestmentDashboard() {
  const [count, setCount] = useState(0);

  const handleInvestmentClick = () => {
    console.log("Investment selected");
  };

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <InvestmentButton onClick={handleInvestmentClick} />
    </>
  );
}
```

Even if the function performs the same operation, a new function object is created during each render.

If `InvestmentButton` is wrapped in `React.memo`, its props still appear changed.

### **Solution: useCallback**

```jsx
import React, { useCallback, useState } from "react";

const InvestmentButton = React.memo(function InvestmentButton({
  onClick
}) {
  console.log("InvestmentButton rendered");

  return (
    <button onClick={onClick}>
      View Investment
    </button>
  );
});

function InvestmentDashboard() {
  const [count, setCount] = useState(0);

  const handleInvestmentClick = useCallback(() => {
    console.log("Investment selected");
  }, []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <InvestmentButton onClick={handleInvestmentClick} />
    </>
  );
}
```

Now the callback reference remains stable while its dependencies remain unchanged.

### **Handling dependencies correctly**

Consider:

```js
const [amount, setAmount] = useState(1000);

const handleUpdate = useCallback(() => {
  console.log(amount);
}, []);
```

This is incorrect if the callback is expected to read the latest `amount`. It captures the value from the render when it was created.

Correct:

```js
const handleUpdate = useCallback(() => {
  console.log(amount);
}, [amount]);
```

Or use a functional state update when calculating the next state:

```js
const increment = useCallback(() => {
  setAmount(previous => previous + 1000);
}, []);
```

### **useMemo vs useCallback vs React.memo**

| Feature       | Purpose                          | What it memoizes                   |
| ------------- | -------------------------------- | ---------------------------------- |
| `React.memo`  | Skip eligible child renders      | Component rendering based on props |
| `useMemo`     | Avoid repeated calculations      | A calculated value                 |
| `useCallback` | Keep a function reference stable | A function                         |

A useful relationship:

```js
const total = useMemo(() => calculateTotal(data), [data]);

const handleSave = useCallback(() => {
  saveInvestment(total);
}, [total]);
```

**Interview tip:** `useCallback(fn, dependencies)` is conceptually similar to `useMemo(() => fn, dependencies)`, but useCallback communicates that the cached result is a function.

## **5. Code Splitting**

Code splitting means dividing a large JavaScript bundle into smaller chunks that can be loaded when needed.

Without code splitting, a user may need to download JavaScript for every feature before using the application.

Imagine an enterprise financial application with:

- Dashboard.
- Investment management.
- Tax planning.
- Reports.
- Customer management.
- Admin settings.

A user visiting the dashboard may not need the tax-planning or admin modules immediately.

Code splitting helps reduce the amount of JavaScript required for the initial page.

### **Without code splitting**

```js
import Dashboard from "./Dashboard";
import InvestmentPage from "./InvestmentPage";
import TaxPlanningPage from "./TaxPlanningPage";
import ReportsPage from "./ReportsPage";
import AdminPage from "./AdminPage";
```

Static imports make these modules part of the application's initial dependency graph, unless the build tool can otherwise split them.

### **With code splitting**

Use dynamic `import()`:

```js
const TaxPlanningPage = import("./TaxPlanningPage");
```

In React, combine dynamic imports with `React.lazy` and `Suspense` to load a component when it is first rendered.

```jsx
import React, { lazy, Suspense } from "react";

const TaxPlanningPage = lazy(
  () => import("./TaxPlanningPage")
);

function App() {
  return (
    <Suspense fallback={<p>Loading tax planning...</p>}>
      <TaxPlanningPage />
    </Suspense>
  );
}
```

When the lazy component is rendered for the first time, React waits for its module to load and displays the fallback meanwhile.

### **Advantages**

- Smaller initial JavaScript payload.
- Faster initial loading in many applications.
- Features can load on demand.
- Less JavaScript may need to be parsed and executed upfront.

### **Important consideration**

Code splitting does not automatically improve every performance metric. Too many tiny chunks can create additional network requests and overhead. Choose meaningful boundaries and measure the results.

## **6. Lazy Loading**

Lazy loading means delaying the loading of a resource until it is needed.

In React, lazy loading is commonly used with `React.lazy()` for components.

### **Example: Lazy-load a reports page**

```jsx
import React, { lazy, Suspense } from "react";

const ReportsPage = lazy(
  () => import("./features/reports/ReportsPage")
);

function App() {
  return (
    <Suspense fallback={<div>Loading reports...</div>}>
      <ReportsPage />
    </Suspense>
  );
}
```

### **Lazy loading with React Router**

```jsx
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Investments = lazy(() => import("./pages/Investments"));
const Reports = lazy(() => import("./pages/Reports"));

function AppRoutes() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/investments" element={<Investments />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </Suspense>
  );
}
```

### **Lazy loading images**

Native HTML supports image lazy loading:

```html
<img
  src="/images/investment-report.png"
  alt="Investment report"
  loading="lazy"
/>
```

Use this for images that are below the initial viewport.

Do not lazy-load the main Largest Contentful Paint image when doing so would delay its appearance. Important above-the-fold images should generally be loaded eagerly, and may benefit from appropriate preload or priority hints.

### **Code splitting vs lazy loading**

| Code splitting                                                  | Lazy loading                            |
| --------------------------------------------------------------- | --------------------------------------- |
| Splits code into separate chunks                                | Delays loading until needed             |
| Usually enabled through dynamic imports and build configuration | Controls when a resource is requested   |
| Creates smaller downloadable modules                            | Avoids loading unused resources upfront |
| Can be used without waiting until user interaction              | Often loads on demand                   |

They are related but not identical. Code splitting creates separate chunks; lazy loading determines when a resource or component is loaded.

## **7. List Virtualization (Windowing)**

Virtualization is a technique for rendering only the visible portion of a large list instead of rendering every item at once.

### **Real-world scenario**

Suppose an investment transaction page has 20,000 transactions.

Without virtualization:

```js
function TransactionList({ transactions }) {
  return (
    <div>
      {transactions.map(transaction => (
        <div key={transaction.id}>
          {transaction.description}
        </div>
      ))}
    </div>
  );
}
```

React creates elements for all 20,000 records. The browser also has to manage a large DOM tree.

This can cause:

- Slow initial rendering.
- High memory consumption.
- Slow scrolling.
- Expensive layout and painting.
- Unresponsive user interactions.

### **Solution: Virtualization**

Libraries such as `react-window` and TanStack Virtual can render only the visible items and a small buffer around them.

[Supercharge the Way You Render Large Lists in React](https://images.openai.com/static-rsc-4/Og-Bt_DRS0UyMWM3lkHxHLQD9Ph5HwGq08VHxMhud-iPtrGsTpAt5TZ_FEYkT9ZQvbd_Wyn7bxOi8PDOrw2qVIxnpIIM7MjBvXHoJ-QbN7DjM1JD-nMGxVhzsSTAEvMBU4yfdvijIsbc9TwNTX0qkHimSH-o0EgPmBwjMvSiCxU?purpose=inline)

[uber.com](https://www.uber.com/au/en/blog/supercharge-the-way-you-render-large-lists-in-react/?utm_source=chatgpt.com)

### **Example using react-window**

For the following example, use the `FixedSizeList` API from `react-window` v1.

```jsx
import { FixedSizeList } from "react-window";

function TransactionRow({ index, style, data }) {
  const transaction = data[index];

  return (
    <div style={style}>
      {transaction.description} - {transaction.amount}
    </div>
  );
}

function TransactionList({ transactions }) {
  return (
    <FixedSizeList
      height={500}
      width="100%"
      itemCount={transactions.length}
      itemSize={50}
      itemData={transactions}
    >
      {TransactionRow}
    </FixedSizeList>
  );
}
```

### **How virtualization works**

Suppose:

- Total records = 20,000.
- Visible records = 10.
- Overscan records = 4 above and below.

Instead of rendering 20,000 rows, the virtualizer renders approximately 18 rows at a time.

As the user scrolls, it updates the visible range.

### **Types of virtualization**

| Type                 | Use case                                  |
| -------------------- | ----------------------------------------- |
| Fixed-size list      | Every row has the same height             |
| Variable-size list   | Rows have different heights               |
| Grid virtualization  | Large two-dimensional data                |
| Table virtualization | Large data tables                         |
| Infinite scrolling   | Load additional pages as the user scrolls |

### **Virtualization vs pagination**

| Virtualization                       | Pagination                                   |
| ------------------------------------ | -------------------------------------------- |
| Limits DOM elements rendered         | Limits records displayed or fetched per page |
| Supports continuous scrolling        | Displays separate pages                      |
| Useful for very long lists           | Useful for structured navigation             |
| May still hold all records in memory | Can fetch only one page from the server      |

**Senior-level point:** Virtualization does not automatically reduce API response size. If the backend returns 100,000 records, virtualization may reduce DOM work but the browser still holds the response data. Combine virtualization with server-side pagination or infinite querying when appropriate.

## **8. Bundle Optimization**

A JavaScript bundle is the compiled and packaged code that the browser downloads and executes.

A large bundle can increase:

- Download time.
- JavaScript parsing and compilation time.
- Execution time.
- Memory usage.
- Initial page loading time.

### **Example: Importing an entire library**

```js
import _ from "lodash";

const result = _.debounce(handleSearch, 300);
```

If the build tool cannot eliminate unused library code, this may include more code than required.

Prefer a targeted import when supported by the library and build tool:

```js
import debounce from "lodash/debounce";

const handleSearchDebounced = debounce(handleSearch, 300);
```

### **Common bundle optimization techniques**

| Technique                     | Purpose                                          |
| ----------------------------- | ------------------------------------------------ |
| Tree shaking                  | Remove unused exports from the production bundle |
| Code splitting                | Separate code into chunks                        |
| Dynamic imports               | Load modules on demand                           |
| Minification                  | Reduce JavaScript file size                      |
| Compression                   | Reduce network transfer size                     |
| Dependency optimization       | Avoid unnecessary or oversized libraries         |
| Asset optimization            | Compress images, fonts, and other assets         |
| Remove duplicate dependencies | Reduce repeated code in the bundle               |

### **Tree shaking example**

Suppose a module exports multiple functions:

```js
export function calculateTax(amount) {
  return amount * 0.18;
}

export function calculateInvestment(amount) {
  return amount * 0.12;
}

export function calculateLoan(amount) {
  return amount * 0.10;
}
```

If an application imports only:

```js
import { calculateTax } from "./calculations.js";
```

A production bundler may remove unused exports if the module and build configuration support tree shaking.

Tree shaking works best with static ES module imports and exports. It is not guaranteed for every library or code pattern.

### **Analyze bundle size**

For example, in a Vite project:

```bash
npm run build
```

You can use tools such as:

- `rollup-plugin-visualizer`
- `source-map-explorer`
- Webpack Bundle Analyzer

A bundle analyzer helps identify oversized dependencies, duplicated packages, and large application chunks.

### **Other optimization considerations**

**1. Avoid unnecessary dependencies**

Before installing a library, evaluate whether a small utility or existing browser API can meet the requirement.

**2. Optimize images**

- Use modern formats such as WebP or AVIF when appropriate.
- Serve responsive image sizes.
- Specify width and height.
- Compress images.
- Lazy-load below-the-fold images.

**3. Use compression**

Brotli or gzip can reduce transferred asset sizes when correctly configured on the server or CDN.

**4. Avoid unnecessary polyfills**

Use only the compatibility support required by your target browsers.

**5. Optimize fonts**

Use appropriate font subsets, limit font weights, and avoid loading unnecessary font files.

## **9. Core Web Vitals**

Core Web Vitals are Google's user-experience metrics for measuring real-world page performance.

The three Core Web Vitals are:

1. LCP – Largest Contentful Paint.
2. INP – Interaction to Next Paint.
3. CLS – Cumulative Layout Shift.

## **Core Web Vitals reference**

**LCP – Loading performance**

# **≤ 2.5 s**

Good

Good: ≤ 2.5 s

Poor: > 4 s

**INP – Interaction responsiveness**

# **≤ 200 ms**

Good

Good: ≤ 200 ms

Poor: > 500 ms

**CLS – Visual stability**

