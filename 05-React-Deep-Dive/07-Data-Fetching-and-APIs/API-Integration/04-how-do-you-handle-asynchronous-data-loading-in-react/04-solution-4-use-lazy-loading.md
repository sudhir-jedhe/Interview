# Solution 4: Use lazy loading

### **Solution 4: Use lazy loading**

Load important dashboard widgets first and defer less important widgets.

```javascript
import React, { lazy, Suspense } from "react";

const PortfolioWidget = lazy(
  () => import("./PortfolioWidget")
);

const TaxWidget = lazy(
  () => import("./TaxWidget")
);

function Dashboard() {
  return (
    <div>
      <PortfolioWidget />

      <Suspense fallback={<p>Loading tax widget...</p>}>
        <TaxWidget />
      </Suspense>
    </div>
  );
}
```

For actual on-demand loading, combine lazy imports with visibility-based rendering or route-based loading.

