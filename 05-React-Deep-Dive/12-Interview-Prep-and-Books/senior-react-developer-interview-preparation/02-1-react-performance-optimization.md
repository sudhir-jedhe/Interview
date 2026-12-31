# **1. React Performance & Optimization**

## **1.1 How do you identify and eliminate unnecessary component re-renders?**

First, I identify whether the re-render is actually causing a performance problem. A component re-render is not automatically bad.

**Debugging tools:**

- React DevTools Profiler: identify frequently rendered components and their render duration.
- React Developer Tools: inspect component props and state.
- Browser Performance panel: identify scripting, layout and rendering bottlenecks.
- Production metrics: Core Web Vitals, interaction latency and long tasks.

### **Example: Unnecessary child re-render**

```javascript
import React, { useState, memo } from "react";

const UserProfile = memo(function UserProfile({ user }) {
  console.log("UserProfile rendered");

  return <h2>{user.name}</h2>;
});

function Dashboard() {
  const [count, setCount] = useState(0);

  const user = {
    name: "John",
  };

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>

      <UserProfile user={user} />
    </>
  );
}
```

Even though `UserProfile` is wrapped in `React.memo`, it renders again because `user` is a new object on every parent render.

### **Solution**

```javascript
function Dashboard() {
  const [count, setCount] = useState(0);

  const user = React.useMemo(
    () => ({
      name: "John",
    }),
    [],
  );

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>

      <UserProfile user={user} />
    </>
  );
}
```

Now the object reference remains stable.

### **Other optimization strategies**

| Problem                          | Solution                                           |
| -------------------------------- | -------------------------------------------------- |
| Unstable object props            | `useMemo` when worthwhile                          |
| Unstable callback props          | `useCallback` when worthwhile                      |
| Expensive child rendering        | `React.memo`                                       |
| Large context updates            | Split contexts or use selector-based subscriptions |
| Large lists                      | Virtualization                                     |
| Unnecessary state updates        | Avoid setting unchanged state                      |
| Expensive calculations           | Profile, then memoize                              |
| State too high in component tree | Move state closer to consumers                     |

**Senior-level point:** Before adding memoization, check whether state can be localized, component boundaries improved, or expensive work removed. Memoization has its own comparison and maintenance costs.

## **1.2 What strategies help reduce JavaScript bundle size?**

The goal is to reduce the JavaScript that users must download, parse, compile and execute.

### **Main strategies**

1. Tree shaking: remove unused exports.
2. Code splitting: divide the application into smaller chunks.
3. Lazy loading: load features when needed.
4. Replace unnecessarily large dependencies.
5. Import only required library modules.
6. Avoid duplicate dependencies.
7. Compress assets using Brotli or gzip.
8. Analyze production bundles.
9. Remove development-only code from production.
10. Use server rendering or static rendering where appropriate to improve initial content delivery.

### **Example: Avoid importing an entire library**

Potentially expensive:

```javascript
import * as lodash from "lodash";
```

More targeted:

```javascript
import debounce from "lodash/debounce";
```

The actual result depends on the library's module format and bundler configuration, so verify the output rather than assuming tree shaking worked.

### **Bundle analysis**

For Vite:

```bash
npm install -D rollup-plugin-visualizer
```

```javascript
// vite.config.js
import { defineConfig } from "vite";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    visualizer({
      open: true,
      gzipSize: true,
      brotliSize: true,
    }),
  ],
});
```

This helps identify large dependencies and unexpectedly large chunks.

## **1.3 How do you improve the overall performance of a React application?**

I approach performance systematically rather than applying memoization everywhere.

| Area        | Optimization                                                |
| ----------- | ----------------------------------------------------------- |
| Rendering   | Reduce unnecessary re-renders                               |
| JavaScript  | Code splitting and tree shaking                             |
| Lists       | Virtualization                                              |
| API         | Caching, pagination and request deduplication               |
| Images      | Responsive images and modern formats                        |
| Network     | Compression and CDN                                         |
| State       | Normalize data and localize state                           |
| Interaction | Debounce expensive search and use transitions appropriately |
| CSS         | Avoid expensive layout and paint patterns                   |
| Monitoring  | Track Web Vitals and real-user performance                  |

### **Example: Large transaction table**

Suppose a financial dashboard displays 50,000 transactions.

Rendering all 50,000 rows creates unnecessary DOM nodes.

Instead, use virtualization:

```bash
npm install @tanstack/react-virtual
```

Conceptually:

```javascript
const rowVirtualizer = useVirtualizer({
  count: transactions.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 48,
  overscan: 5,
});
```

Only visible rows plus a small buffer are rendered.

This reduces DOM work and improves scrolling responsiveness.

### **Web Vitals**

| Metric | What it measures           |
| ------ | -------------------------- |
| LCP    | Loading performance        |
| INP    | Interaction responsiveness |
| CLS    | Visual stability           |

I monitor these metrics in real-user conditions and use browser profiling to investigate the underlying cause.

## **1.4 How do lazy loading and code splitting improve application efficiency?**

**Code splitting** separates the application into multiple JavaScript chunks.

**Lazy loading** delays loading a component or module until it is needed.

Example:

```javascript
import { lazy, Suspense } from "react";

const Reports = lazy(() => import("./Reports"));
const Settings = lazy(() => import("./Settings"));

function App() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Reports />
    </Suspense>
  );
}
```

A more realistic route-level example:

```javascript
import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Reports = lazy(() => import("./pages/Reports"));
const Settings = lazy(() => import("./pages/Settings"));

const router = createBrowserRouter([
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/reports",
    element: <Reports />,
  },
  {
    path: "/settings",
    element: <Settings />,
  },
]);

function App() {
  return (
    <Suspense fallback={<div>Loading page...</div>}>
      <RouterProvider router={router} />
    </Suspense>
  );
}
```

This example uses React Router's data router with lazy React components. For route-level splitting, React Router also supports its own route `lazy` property.

**Benefits:**

- Smaller initial JavaScript payload.
- Faster initial loading for users who don't visit every feature.
- Better separation of feature bundles.
- Less JavaScript to parse and execute initially.

**Trade-off:** Too many small chunks can increase network overhead. Group related features and measure real-world loading performance.

