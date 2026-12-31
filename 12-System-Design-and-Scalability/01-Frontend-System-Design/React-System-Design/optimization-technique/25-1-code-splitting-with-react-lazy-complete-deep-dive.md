# 1. Code Splitting with React.lazy — Complete Deep Dive

## What is Code Splitting?

Code splitting means:

```txt
Breaking one large JS bundle into smaller chunks
      ↓
Loading each chunk on demand
```

This solves the problem where React apps often ship massive bundles (2MB+) that slow down initial load.

Result:

- Faster first paint
- Faster Time to Interactive
- Improved Web Vitals
- Better mobile UX
- Smaller memory usage

Frameworks that support code splitting:

- Webpack
- Vite
- Rollup
- Next.js
- Remix
- CRA
- Parcel

---

## Types of Code Splitting

### 1. Route-based Code Splitting

Load only the chunk for the current route.

Great for:

- Multi-page React apps
- Dashboards

### 2. Component-based Code Splitting

Load individual components dynamically.

Great for:

- Modals
- Charts
- Editors
- Rich components

### 3. Vendor Code Splitting

Split React, Lodash, chart libraries etc.

Great for:

- Optimizing caching
- Long-term performance

---

## How React.lazy Works

`React.lazy()` allows importing a component asynchronously.

Bundler splits it into a separate JS chunk.

React downloads and mounts it only when needed.

Uses:

- Dynamic import
- Promises
- React Suspense
- Fallback UI

---

## Example — Basic React.lazy

```jsx
import React, { Suspense, lazy } from "react";

const Profile = lazy(() => import("./Profile"));

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Profile />
    </Suspense>
  );
}

export default App;
```

Result:

- `Profile.js` is split into its own chunk.
- Downloaded only when `App` renders.
- Displays fallback while loading.
- Great for slow networks.

---

## Example — Route-Based Splitting

```jsx
import React, { Suspense, lazy } from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";

const Home = lazy(() => import("./pages/Home"));

const Profile = lazy(() => import("./pages/Profile"));

const Settings = lazy(() => import("./pages/Settings"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p>Loading...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

Each route creates:

- home.chunk.js
- profile.chunk.js
- settings.chunk.js

Result:

- Amazing performance
- Load only what user needs
- Standard architecture in large apps

Used in Vercel dashboard, LinkedIn feed, Slack workspace.

---

## Advanced React.lazy Examples

### Example 1 — Delayed loading (chunk name)

```jsx
const Chart = lazy(
  () =>
    import(
      /* webpackChunkName: "chart" */
      "./Chart"
    ),
);
```

Improves debugging.

Bundlers name chunks for better dev experience.

---

### Example 2 — Multiple lazy components

```jsx
const Modal = lazy(() => import("./Modal"));

const Notifications = lazy(() => import("./Notifications"));

<Suspense fallback={<Skeleton />}>
  <Modal />
  <Notifications />
</Suspense>;
```

React Suspense wraps them together.

---

### Example 3 — Preload before user needs

```jsx
const Chart = lazy(() => import("./Chart"));

function preload() {
  import("./Chart");
}
```

Trigger `preload()` on hover:

```jsx
<button onMouseEnter={preload}>Show Chart</button>
```

Speeds up perceived performance.

---

## Suspense Fallback Considerations

Fallback should be:

✅ Small

✅ Consistent

✅ Skeleton

✅ Not intrusive

Bad fallback:

```jsx
<p>Loading everything...</p>
```

Great fallback:

```jsx
<Skeleton width={200} height={80} />
```

Reduces CLS.

---

## Code Splitting Benefits

✅ Faster initial load

✅ Small initial JS

✅ Reduced TTI

✅ Better mobile UX

✅ Better core web vitals

✅ Higher user engagement

✅ Higher conversion

---

## Common Mistakes

❌ Splitting too small components (chunk overhead)

❌ No Suspense fallback

❌ Splitting critical UI

❌ Not preloading commonly used routes

❌ Ignoring cache boundaries

---

## Real-World Examples

- **Amazon**: Uses code splitting on product pages
- **Netflix**: Route-based splitting
- **LinkedIn**: Component-level splitting
- **Slack**: Rare emoji picker loaded only on click
- **Vercel Dashboard**: Fully route-split

Result: sub-second interactions on large enterprise apps.

---

