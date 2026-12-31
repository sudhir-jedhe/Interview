# 3. Bundle Optimisation, Code Splitting & Lazy Loading

---

## Problem

Single bundle:

```text
bundle.js

3 MB
```

User downloads everything.

```text
Dashboard
Admin
Reports
Settings
```

Even if not used.

---

## Code Splitting

Split code into smaller chunks.

```text
main.js

dashboard.js

admin.js

settings.js
```

---

## React.lazy()

```jsx
import React, { Suspense, lazy } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

export default function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Dashboard />
    </Suspense>
  );
}
```

Bundle loads only when required.

---

## Route Based Splitting

```jsx
const Home = lazy(() => import("./pages/Home"));

const Products = lazy(() => import("./pages/Products"));
```

---

## Dynamic Import

```js
const module = await import("./utils");
```

---

## Benefits

```text
✅ Smaller Initial Bundle

✅ Faster LCP

✅ Faster TTI

✅ Better Core Web Vitals
```

---

