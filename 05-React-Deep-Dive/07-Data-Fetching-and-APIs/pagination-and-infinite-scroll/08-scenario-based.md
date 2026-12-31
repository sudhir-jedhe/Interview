# **15 Senior Frontend Scenario-Based Interview Questions — Detailed Answers**

These are good senior React interview questions because interviewers are looking beyond definitions. They want to understand how you diagnose problems, choose trade-offs, design scalable solutions, and handle production failures.

I'll expand each answer using this structure:

- **Problem analysis:** What would you investigate?
- **Solution:** What would you implement?
- **Code / architecture:** How would you demonstrate it?
- **Senior-level considerations:** What edge cases and trade-offs should you mention?

# **1. How would you optimize a React application rendering 100K+ items in a list?**

High-priority interview topic

### **Problem**

Imagine a financial dashboard displaying 100,000 transactions.

Each transaction contains:

```javascript
{
  id: 101,
  date: "2026-12-31",
  description: "Online transaction",
  amount: 2500,
  status: "Completed"
}
```

Rendering all 100,000 rows simultaneously causes:

- Large DOM size.
- Slow initial rendering.
- High memory consumption.
- Expensive reconciliation.
- Slow scrolling.
- Unnecessary component updates.

### **Solution 1: Virtualization**

Use a library such as `react-window` or TanStack Virtual.

Only visible rows and a small overscan buffer are rendered.

[Programming Blog & Tutorials - Unwired Learning](https://images.openai.com/static-rsc-4/F-z8GGWncU9Ej-A1z6zLX_vdApGixsHH-9niVkZ9TPNyvHzdGD0xUPeV9OSNUYGwLQ_VLZB7ke8aklvm4S9nRWJ9IEe5S9v065PKQc400jqzGHXO-YZEqY5CB8N00BbWc5F9Hv2I5zFNobO7yBa6rqoiDshElprlJXfpRkVvI4U?purpose=inline)

[unwiredlearning.com](https://unwiredlearning.com/blog/react-virtualized-lists?utm_source=chatgpt.com)

Example using `react-window` v1:

```javascript
import { FixedSizeList } from "react-window";

function TransactionRow({ index, style, data }) {
  const transaction = data[index];

  return (
    <div style={style}>
      {transaction.description}
      {" - "}
      {transaction.amount}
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
      overscanCount={5}
    >
      {TransactionRow}
    </FixedSizeList>
  );
}
```

The exact API depends on the installed library version.

### **Solution 2: Pagination or infinite scrolling**

Use server-side pagination when the entire dataset doesn't need to be loaded.

```javascript
async function fetchTransactions(page) {
  const response = await fetch(`/api/transactions?page=${page}&limit=50`);

  if (!response.ok) {
    throw new Error("Failed to fetch transactions");
  }

  return response.json();
}
```

### **Solution 3: Avoid unnecessary recalculation**

```javascript
const filteredTransactions = useMemo(() => {
  return transactions.filter((transaction) =>
    transaction.description.toLowerCase().includes(search.toLowerCase()),
  );
}, [transactions, search]);
```

Use stable row keys:

```javascript
key={transaction.id}
```

### **Senior-level considerations**

| Technique             | When to use                               |
| --------------------- | ----------------------------------------- |
| Virtualization        | Large visible datasets                    |
| Pagination            | Server-side data retrieval                |
| Infinite scrolling    | Continuous browsing                       |
| `useMemo`             | Expensive calculations                    |
| React.memo            | Expensive components with stable props    |
| Web Worker            | CPU-intensive filtering or transformation |
| Server-side filtering | Very large datasets                       |

**Interview point:** Virtualization reduces DOM rendering. It does not reduce the cost of downloading, storing, or sorting 100,000 records. Those need separate solutions.

# **2. What strategies would you use to improve page load time for a global audience?**

### **Problem**

Your React application serves users in India, Europe, and the United States.

A user in Europe experiences slow loading because your application server is located in India.

### **Solution 1: CDN**

Use a Content Delivery Network to distribute static assets closer to users.

[MaxiDica – MaxiDica, a dica que você procura.](https://images.openai.com/static-rsc-4/XsBwRpaVUN7cwPBi92QRcX7TR6eNlcn4I54ZcbEVxQyUyr7fBvOESrvgM6_pyyojLnXdtRA6gpOy3M5qwWHBwiel3nSAbDTMaivQTOKD8T2hRa134qd5XCqyZGf5Hyx54_COylwvCK-5cmV0RXJxam8yQsArJP9mt0p7QRjA_Lo?purpose=inline)

[maxidica.com.br](https://maxidica.com.br/?utm_source=chatgpt.com)

Example architecture:

```plaintext
       User India
           |
       CDN Edge
           |
           v
       Origin Server

       User Europe
           |
       CDN Edge
           |
           v
       Origin Server

       User USA
           |
       CDN Edge
           |
           v
       Origin Server
```

Examples include CloudFront, Cloudflare, and Fastly.

### **Solution 2: Code splitting**

Instead of loading the entire application immediately:

```javascript
import { lazy, Suspense } from "react";

const Reports = lazy(() => import("./Reports"));

function App() {
  return (
    <Suspense fallback={<p>Loading reports...</p>}>
      <Reports />
    </Suspense>
  );
}
```

### **Solution 3: Image optimization**

- Use WebP or AVIF where appropriate.
- Generate responsive image sizes.
- Lazy-load below-the-fold images.
- Avoid unnecessarily large images.
- Reserve image dimensions to reduce layout shifts.

### **Solution 4: Caching**

Configure appropriate caching for:

- Static JavaScript.
- CSS.
- Images.
- API responses where safe.

For versioned assets:

```http
Cache-Control: public, max-age=31536000, immutable
```

For sensitive or user-specific API responses, choose caching policies carefully; don't accidentally cache private data in shared CDN caches.

### **Solution 5: Measure Core Web Vitals**

| Metric | What it measures           |
| ------ | -------------------------- |
| LCP    | Loading performance        |
| INP    | Interaction responsiveness |
| CLS    | Visual stability           |

### **Senior-level considerations**

Don't optimize only the JavaScript bundle.

Investigate:

- DNS lookup.
- TLS connection.
- TTFB.
- CDN cache hit ratio.
- API latency.
- JavaScript execution.
- Image loading.
- Third-party scripts.

**Interview point:** Optimize based on real-user monitoring (RUM), not just local Lighthouse results.

# **3. How do you identify and fix a memory leak in a production SPA?**

### **Problem**

Users report that a React dashboard becomes slower after remaining open for several hours.

Possible reasons:

- Event listeners aren't removed.
- Timers continue running.
- WebSocket connections remain active.
- Subscriptions aren't cleaned up.
- Large objects remain referenced.
- Detached DOM nodes remain in memory.

### **Step 1: Inspect Chrome DevTools**

Use:

- Memory tab.
- Heap snapshots.
- Allocation instrumentation.
- Performance monitor.
- Performance recordings.

Look for memory growth after repeating the same interaction.

### **Step 2: Find common React problems**

Incorrect:

```javascript
useEffect(() => {
  window.addEventListener("resize", handleResize);
}, []);
```

The event listener isn't removed.

Correct:

```javascript
useEffect(() => {
  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);
```

### **Step 3: Clean up timers**

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    console.log("Polling");
  }, 5000);

  return () => {
    clearInterval(timer);
  };
}, []);
```

### **Step 4: Cancel API requests**

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function loadUsers() {
    try {
      const response = await fetch("/api/users", {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }

  loadUsers();

  return () => {
    controller.abort();
  };
}, []);
```

### **Senior-level considerations**

A memory increase doesn't automatically mean a leak. Browsers may retain memory for reuse.

Look for:

- Repeated heap growth after garbage collection.
- Objects that remain reachable unexpectedly.
- Detached DOM nodes.
- Unreleased subscriptions.
- Unbounded caches.
- Long-lived closures retaining large data.

**Interview point:** A cleanup function is important, but it doesn't automatically fix every memory leak. Find the retained reference and understand why it remains reachable.

# **4. A component breaks when upgrading a library version. How do you manage dependencies?**

### **Problem**

You upgrade a UI library from version 4 to version 5.

A modal, dropdown, or date picker stops working.

### **Step 1: Inspect changes**

Check:

- Release notes.
- Breaking changes.
- Migration guide.
- Peer dependencies.
- React compatibility.
- Removed APIs.
- Changed component props.

### **Step 2: Upgrade incrementally**

Don't upgrade multiple unrelated libraries simultaneously.

```bash
npm outdated
npm ls
npm install package-name@latest
```

Check the dependency tree:

```bash
npm ls react
```

### **Step 3: Add regression tests**

```javascript
test("opens modal when button is clicked", async () => {
  render(<MyModal />);

  await user.click(screen.getByRole("button", { name: /open/i }));

  expect(screen.getByRole("dialog")).toBeInTheDocument();
});
```

### **Step 4: Use a rollback strategy**

- Keep lockfiles committed.
- Use version control.
- Test in a staging environment.
- Deploy incrementally.
- Use feature flags for risky changes.
- Maintain a known-good release.

### **Senior-level considerations**

Understand semantic versioning:

| Version change | Typical meaning              |
| -------------- | ---------------------------- |
| Major          | Breaking changes possible    |
| Minor          | Backward-compatible features |
| Patch          | Backward-compatible fixes    |

**Interview point:** A dependency upgrade is not complete merely because the build passes. Check runtime behavior, accessibility, bundle size, and integration compatibility.

# **5. How would you debug a performance bottleneck in React using DevTools?**

### **Problem**

A dashboard becomes slow when users:

- Change filters.
- Open a modal.
- Navigate between tabs.
- Update transaction data.

You need to identify whether the problem is React rendering, JavaScript execution, network latency, or browser rendering.

### **Step 1: React DevTools Profiler**

Record an interaction and inspect:

- Which components rendered?
- How many times did they render?
- How long did rendering take?
- Which components caused cascading updates?
- Were expensive child components rendered unnecessarily?

Example:

```javascript
function TransactionDashboard({ transactions }) {
  console.log("Dashboard rendered");

  return <TransactionList transactions={transactions} />;
}
```

For actual profiling, use React DevTools Profiler rather than relying only on console logs.

### **Step 2: Chrome Performance tab**

Look for:

| Problem    | What to investigate          |
| ---------- | ---------------------------- |
| Long tasks | Expensive JavaScript         |
| Layout     | Repeated layout calculations |
| Paint      | Expensive visual updates     |
| Scripting  | Main-thread JavaScript       |
| Network    | Slow API requests            |

### **Step 3: Optimize based on evidence**

Example:

```javascript
const TransactionRow = React.memo(function TransactionRow({ transaction }) {
  return <div>{transaction.description}</div>;
});
```

Avoid creating unnecessary object/function props:

```javascript
// Can cause unnecessary child updates
<Child config={{ theme: "dark" }} />
```

Instead, consider stable references when they actually improve a measured problem.

```javascript
const config = useMemo(() => ({ theme: "dark" }), []);

<Child config={config} />;
```

### **Senior-level debugging workflow**

```plaintext
User reports slow interaction
          |
          v
Reproduce issue
          |
          v
React Profiler
          |
          v
Identify expensive components
          |
          v
Chrome Performance
          |
          v
Check scripting / layout / paint
          |
          v
Network tab
          |
          v
Fix actual bottleneck
          |
          v
Measure again
```

**Interview point:** Don't blindly add `React.memo`, `useMemo`, and `useCallback`. First identify the expensive work and verify that the optimization helps.

# **6. How would you migrate a legacy frontend codebase to a modern framework?**

### **Problem**

You inherit a legacy application:

- jQuery.
- Older React components.
- Class components.
- Global CSS.
- Direct DOM manipulation.
- No automated tests.
- Tightly coupled API calls.

A complete rewrite is risky.

### **Solution: Incremental migration**

Use a strangler-style migration approach: gradually replace old functionality while keeping the existing application operational.

### **Step 1: Audit the existing application**

Identify:

- Routes.
- Components.
- Dependencies.
- API integrations.
- Authentication.
- Shared state.
- Testing coverage.
- Critical user workflows.

### **Step 2: Establish boundaries**

Separate:

```plaintext
src/
  app/
  features/
    dashboard/
    transactions/
    profile/
  components/
    common/
  services/
  hooks/
  store/
  utils/
```

### **Step 3: Migrate one feature at a time**

For example:

```plaintext
Legacy Application
       |
       v
Dashboard
       |
       v
New React Dashboard
       |
       v
Existing API Services
```

Keep the old and new systems integrated through stable contracts.

### **Step 4: Introduce testing**

Use:

- Unit tests.
- Component tests.
- Integration tests.
- End-to-end tests.
- Visual regression tests for critical screens.

### **Step 5: Monitor migration**

Measure:

- Runtime errors.
- User journeys.
- Performance.
- Bundle size.
- API compatibility.

### **Senior-level considerations**

- Avoid a big-bang rewrite.
- Maintain backward compatibility.
- Establish design-system standards.
- Control migration scope.
- Document architectural decisions.
- Have rollback options.

**Interview point:** Modernization is a business-risk reduction exercise, not simply converting old components into new syntax.

# **7. How do you ensure secure handling of sensitive user data on the client side?**

Critical security topic

### **Problem**

A banking application handles:

- User profiles.
- Account information.
- Transaction history.
- Authentication credentials.
- Payment requests.

You must prevent unauthorized access and accidental data exposure.

### **Step 1: Never expose secrets in frontend code**

Incorrect:

```javascript
const API_SECRET = "secret-value";
```

Anything included in a browser-delivered bundle can be inspected.

Frontend environment variables are not secret merely because they are stored in `.env` files.

### **Step 2: Secure authentication**

A reasonable architecture:

```plaintext
React Application
       |
       | Access token in memory
       |
       v
Node.js API
       |
       | Refresh token in HttpOnly cookie
       |
       v
Authentication Service
```

Use:

- HTTPS.
- Short-lived access tokens.
- HttpOnly, Secure cookies where appropriate.
- CSRF protection for cookie-authenticated requests.
- Refresh-token rotation.

### **Step 3: Prevent XSS**

Avoid:

```javascript
<div dangerouslySetInnerHTML={{ __html: userInput }} />
```

Prefer:

```javascript
<div>{userInput}</div>
```

If rendering HTML is necessary, use a trusted sanitization approach and an appropriate Content Security Policy.

### **Step 4: Prevent CSRF**

For cookie-based authentication:

- Configure SameSite appropriately.
- Validate CSRF tokens or use another robust CSRF defense.
- Validate request origin where appropriate.
- Protect state-changing operations.

### **Step 5: Apply authorization on the backend**

Never trust the frontend to enforce permissions.

```javascript
app.get(
  "/api/accounts/:accountId",
  authenticate,
  authorizeAccountOwner,
  getAccount,
);
```

The server must verify that the authenticated user is permitted to access the requested account.

### **Senior-level considerations**

- Don't put sensitive data in URLs.
- Don't log access tokens or passwords.
- Avoid storing sensitive data in localStorage.
- Clear user-specific cached data on logout.
- Don't trust client-side validation alone.
- Minimize the sensitive information returned by APIs.

**Interview point:** Frontend security is a defense-in-depth approach. The browser is not a trusted security boundary.

# **8. Users report intermittent UI glitches in different browsers. How would you troubleshoot?**

### **Problem**

A date picker works in Chrome but breaks in Safari.

A dropdown sometimes appears behind a modal.

A layout breaks on mobile Firefox.

### **Step 1: Reproduce the issue**

Collect:

- Browser and version.
- Operating system.
- Device type.
- Viewport size.
- User steps.
- Console errors.
- Network failures.

### **Step 2: Inspect browser compatibility**

Check:

- CSS support.
- JavaScript API support.
- Polyfill requirements.
- Font rendering.
- Native input differences.
- Browser-specific behavior.

### **Step 3: Inspect CSS**

Example problem:

```css
.dropdown {
  position: absolute;
  z-index: 10;
}
```

The dropdown might still appear behind a modal because of stacking contexts.

Possible correction:

```css
.modal {
  position: fixed;
  z-index: 1000;
}

.dropdown {
  position: absolute;
  z-index: 1100;
}
```

However, if the dropdown is inside a different stacking context, simply increasing `z-index` may not work. A portal can be a better solution.

### **Step 4: Use cross-browser testing**

Test:

- Chrome.
- Firefox.
- Safari.
- Edge.
- Mobile browsers.

Tools include BrowserStack and Playwright.

### **Step 5: Automate regression testing**

Example using Playwright:

```javascript
import { test, expect } from "@playwright/test";

test("dropdown opens correctly", async ({ page }) => {
  await page.goto("/dashboard");

  await page
    .getByRole("button", {
      name: "Open menu",
    })
    .click();

  await expect(page.getByRole("menu")).toBeVisible();
});
```

### **Senior-level considerations**

Don't assume every glitch is a CSS issue. Investigate:

- Race conditions.
- Hydration errors.
- Browser event differences.
- Focus management.
- Network timing.
- Third-party scripts.

**Interview point:** Reproducibility is critical. Capture enough environmental information to distinguish a browser-specific issue from an application bug.

# **9. A critical UI feature is failing during peak traffic. How do you mitigate the issue?**

Production incident scenario

### **Problem**

A banking dashboard's transaction history stops loading during peak traffic.

Users are reporting failures.

Your priority is not immediately rewriting the component. Your priority is minimizing user impact.

### **Step 1: Assess the impact**

Determine:

- How many users are affected?
- Is the entire application affected?
- Is only one feature failing?
- Are transactions affected or only their display?
- Is the problem frontend, API, database, or infrastructure?

### **Step 2: Inspect monitoring**

Check:

- Error rate.
- API latency.
- HTTP 5xx responses.
- Browser exceptions.
- Database latency.
- Memory and CPU.
- CDN status.

### **Step 3: Mitigate using feature flags**

```javascript
function TransactionPage({ flags }) {
  if (!flags.transactionHistoryEnabled) {
    return <p>Transaction history is temporarily unavailable.</p>;
  }

  return <TransactionHistory />;
}
```

A feature flag can disable a problematic non-critical UI capability without deploying new code.

For a critical banking operation, provide a safe fallback rather than silently hiding the feature.

### **Step 4: Roll back if necessary**

If a recent deployment caused the issue:

- Roll back the release.
- Disable the affected feature.
- Restore the previous known-good version.
- Verify recovery.

### **Step 5: Perform root-cause analysis**

After mitigation, investigate:

- What changed?
- Why did monitoring not catch it?
- Why did tests not catch it?
- How can recurrence be prevented?

### **Senior-level considerations**

Separate read-only functionality from financial transaction functionality.

If the transaction display is failing, don't automatically disable transaction processing unless that processing itself is unsafe.

**Interview point:** Incident response has three stages: mitigate, diagnose, prevent recurrence.

# **10. How do you manage state in a complex application to avoid unnecessary re-renders?**

### **Problem**

Imagine a financial dashboard with:

- User profile.
- Account balances.
- Transactions.
- Notifications.
- Filters.
- Modal state.
- Theme preferences.

Putting everything into one large Context can cause unnecessary component updates.

### **Solution 1: Separate state by responsibility**

| State type          | Recommended approach            |
| ------------------- | ------------------------------- |
| Input state         | `useState`                      |
| Complex local state | `useReducer`                    |
| Shared client state | Context, Redux Toolkit, Zustand |
| Server data         | TanStack Query or RTK Query     |
| URL state           | React Router search parameters  |
| Form state          | React state or a form library   |

### **Solution 2: Split Contexts**

Instead of one large context:

```javascript
<AppContext.Provider value={{
  user,
  transactions,
  theme,
  notifications
}}>
```

Separate contexts:

```javascript
<UserContext.Provider value={user}>
  <ThemeContext.Provider value={theme}>
    <TransactionContext.Provider value={transactions}>
      <App />
    </TransactionContext.Provider>
  </ThemeContext.Provider>
</UserContext.Provider>
```

This reduces unrelated context updates, though components consuming multiple contexts can still render when any consumed value changes.

### **Solution 3: Use selectors**

With Redux Toolkit:

```javascript
const balance = useSelector((state) => state.accounts.selectedAccount.balance);
```

A component subscribed to a particular selected value can avoid updates when unrelated store fields change, provided the selector result remains equal.

### **Solution 4: Normalize large data**

Instead of deeply nested state:

```javascript
const transactions = {
  byId: {
    101: { id: "101", amount: 1000 },
    102: { id: "102", amount: 2000 },
  },
  allIds: ["101", "102"],
};
```

This makes targeted updates easier.

### **Senior-level considerations**

- Don't put server data into global state unnecessarily.
- Avoid overly broad Context values.
- Keep selectors efficient.
- Use stable component boundaries.
- Profile before introducing memoization.
- Avoid duplicated sources of truth.

**Interview point:** Good state architecture reduces coupling and unnecessary subscriptions. Choosing Redux, Zustand, or Context is less important than defining clear ownership and update boundaries.

# **11. How would you implement frontend monitoring and logging?**

### **Problem**

Users report that the dashboard sometimes fails, but developers cannot reproduce the issue locally.

You need production visibility.

### **Solution 1: Error monitoring**

Integrate tools such as:

- Sentry.
- Datadog.
- New Relic.

Capture:

- JavaScript exceptions.
- Unhandled Promise rejections.
- React rendering errors.
- API failures.
- Release information.
- Browser and device information.

### **React Error Boundary example**

```javascript
import React from "react";

class ErrorBoundary extends React.Component {
  state = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("React error:", error);

    // Send to monitoring service.
    reportError(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <h2>Something went wrong.</h2>;
    }

    return this.props.children;
  }
}
```

### **Solution 2: Track Core Web Vitals**

```javascript
import { onLCP, onINP, onCLS } from "web-vitals";

onLCP((metric) => sendMetric(metric));
onINP((metric) => sendMetric(metric));
onCLS((metric) => sendMetric(metric));
```

### **Solution 3: Monitor API failures**

```javascript
async function apiRequest(url) {
  const start = performance.now();

  try {
    const response = await fetch(url);

    sendMetric({
      endpoint: url,
      status: response.status,
      duration: performance.now() - start,
    });

    return response;
  } catch (error) {
    reportError(error);
    throw error;
  }
}
```

### **What should you monitor?**

| Category        | Metrics                      |
| --------------- | ---------------------------- |
| JavaScript      | Error rate                   |
| API             | Latency, failure rate        |
| Performance     | LCP, INP, CLS                |
| Application     | Route failures               |
| User experience | Failed interactions          |
| Releases        | Errors by deployment version |

### **Senior-level considerations**

- Use source maps for production debugging.
- Add release and environment identifiers.
- Use sampling to control telemetry volume.
- Avoid logging passwords, tokens, account details, or sensitive personal information.
- Use correlation IDs to connect frontend and backend traces.

**Interview point:** Monitoring should help answer not only what failed, but which users were affected, when it started, and which release introduced the problem.

# **12. How do you render large datasets without blocking the main thread?**

### **Problem**

Your application receives 100,000 transaction records and needs to:

- Sort them.
- Filter them.
- Group them.
- Calculate totals.
- Export reports.

Performing all expensive calculations on the main thread can freeze the UI.

### **Solution 1: Web Workers**

Web Workers execute JavaScript in a separate worker thread.

[Boosting React App Performance with Web Workers and Offloading Tasks | by Abhishek Pragada | Medium](https://images.openai.com/static-rsc-4/2aS-hKKZscvcFxVLFZbfysZrLtVwvSGBXPJmSqWRDV_txPdjRVuSxZVVatVXSW_F8yk_3oKQT_FH7mmfFf6wCC0E5OnB0jTyz3dD_Gq8XOwu8MC3NGwtpRqI6G23vrx0nNNosfn_mRLxE_5-lC1-gxCtuu0mbdpESVEnuSWrHSs?purpose=inline)

[medium.com](https://medium.com/%40abhi.venkata54/boosting-react-app-performance-with-web-workers-and-offloading-tasks-c45de476b707?utm_source=chatgpt.com)

Main thread:

```javascript
const worker = new Worker(new URL("./worker.js", import.meta.url), {
  type: "module",
});

worker.postMessage({
  type: "FILTER",
  transactions,
  query: "payment",
});

worker.onmessage = (event) => {
  console.log("Filtered data:", event.data);
};
```

Worker:

```javascript
self.onmessage = (event) => {
  const { type, transactions, query } = event.data;

  if (type === "FILTER") {
    const result = transactions.filter((transaction) =>
      transaction.description.toLowerCase().includes(query.toLowerCase()),
    );

    self.postMessage(result);
  }
};
```

### **Solution 2: Use virtualization**

Even if filtering happens in a worker, don't render all resulting records.

Combine:

- Web Workers.
- Virtualization.
- Pagination.
- Server-side filtering.

### **Solution 3: Process in chunks**

For operations that don't require a worker, process work in smaller chunks using scheduling techniques such as `scheduler.yield()` where supported, or `requestIdleCallback` with a fallback.

### **Important edge cases**

1. Worker errors.
2. Worker cleanup.
3. Large message serialization costs.
4. Stale results when users change filters rapidly.
5. Cancellation of previous computations.
6. Memory usage when transferring large datasets.

### **Senior-level optimization: Transferable objects**

For binary data, transferable objects can avoid copying large buffers.

```javascript
worker.postMessage({ buffer }, [buffer]);
```

The transferred buffer becomes detached from the sender, so use this only when ownership transfer is appropriate.

**Interview point:** Web Workers move CPU-intensive computation away from the UI thread. They do not automatically improve rendering or reduce the amount of data downloaded.

# **13. How would you implement A/B testing without affecting existing users?**

### **Problem**

Your company wants to test two dashboard layouts.

- Group A: Existing dashboard.
- Group B: New dashboard.

You want to release the new version to a controlled percentage of users.

### **Solution 1: Feature flags**

```javascript
const flags = {
  newDashboard: true,
};
```

React:

```javascript
function Dashboard() {
  return flags.newDashboard ? <NewDashboard /> : <OldDashboard />;
}
```

For a real experiment, use a feature-flag service or backend assignment rather than hardcoding the flag.

### **Solution 2: Stable user assignment**

Users should remain in the same experiment group during the experiment.

One approach is deterministic hashing:

```javascript
function assignVariant(userId, experimentId) {
  const hash = stableHash(`${experimentId}:${userId}`);

  return hash % 2 === 0 ? "A" : "B";
}
```

Use a consistent hash function with well-defined output. Avoid `Math.random()` on every render, which can cause users to switch variants.

### **Solution 3: Rollout percentage**

Example:

```plaintext
0%    → Internal testing
5%    → Initial rollout
20%   → Expanded rollout
50%   → Experiment
100%  → Full rollout
```

### **Solution 4: Track metrics**

Measure:

- Conversion rate.
- Task completion.
- Error rate.
- Page load time.
- User engagement.

### **Senior-level considerations**

- Keep assignment stable.
- Avoid exposing sensitive experiment attributes.
- Don't run overlapping experiments that contaminate results.
- Define success metrics before starting.
- Check sample size and statistical significance.
- Provide a kill switch.
- Consider accessibility and performance as guardrail metrics.

**Interview point:** Feature flags control delivery; A/B testing measures the impact of variations. They are related but not the same thing.

# **14. A CSS animation is janky on mobile devices. How would you fix it?**

### **Problem**

An animated dashboard panel looks smooth on desktop but stutters on mobile.

Potential causes:

- Expensive layout recalculation.
- Repeated paint operations.
- Large images.
- JavaScript blocking the main thread.
- Too many simultaneous animations.

### **Solution 1: Prefer transform and opacity**

Less desirable:

```css
.card {
  transition: width 300ms;
}

.card:hover {
  width: 400px;
}
```

This may trigger layout recalculation.

Prefer:

```css
.card {
  transition:
    transform 300ms ease,
    opacity 300ms ease;
}

.card:hover {
  transform: translateY(-5px);
  opacity: 0.9;
}
```

### **Solution 2: Use CSS animations**

```css
@keyframes slideIn {
  from {
    transform: translateX(30px);
    opacity: 0;
  }

  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.panel {
  animation: slideIn 300ms ease-out;
}
```

### **Solution 3: Respect reduced motion**

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### **Solution 4: Inspect DevTools**

Use Chrome Performance to investigate:

- Frame drops.
- Long tasks.
- Layout events.
- Paint events.
- Composite layers.

### **Senior-level considerations**

- Avoid animating layout-heavy properties unnecessarily.
- Don't use `will-change` everywhere.
- Reduce unnecessary simultaneous animations.
- Optimize large images and shadows.
- Test on actual lower-powered devices.

**Interview point:** `transform` and `opacity` are often more efficient because they can be handled by compositing, but they aren't guaranteed to be free of performance costs.

# **15. How do you handle real-time updates in a React application efficiently?**

High-priority architecture topic

### **Problem**

Imagine a financial dashboard receiving 100 WebSocket updates per second.

Each update might contain:

```javascript
{
  transactionId: "TX1001",
  status: "Completed",
  amount: 5000,
  version: 4
}
```

If every update causes a large component tree to render, performance will suffer.

### **Solution 1: Choose the right communication mechanism**

| Technology         | Suitable for                                |
| ------------------ | ------------------------------------------- |
| WebSocket          | Two-way real-time communication             |
| Server-Sent Events | Server-to-client streaming                  |
| Polling            | Simpler periodic updates                    |
| Long polling       | Server response when data becomes available |

For a live trading or financial dashboard, WebSockets may be suitable when bidirectional communication is required.

### **Solution 2: Normalize state**

Store transactions by ID:

```javascript
const state = {
  transactionsById: {
    TX1001: {
      transactionId: "TX1001",
      status: "Pending",
      version: 3,
    },
  },
};
```

Update only the affected transaction.

### **Solution 3: Handle out-of-order messages**

Imagine receiving:

```plaintext
Message 1: version 3
Message 2: version 5
Message 3: version 4
```

If version 4 arrives last, don't overwrite version 5.

```javascript
function applyUpdate(current, incoming) {
  if (incoming.version <= current.version) {
    return current;
  }

  return incoming;
}
```

The server should provide a meaningful, monotonically increasing version per entity or another reliable ordering mechanism.

### **Solution 4: Batch frequent updates**

Instead of updating React state for every message:

```javascript
const pendingUpdates = new Map();

socket.onmessage = (event) => {
  const update = JSON.parse(event.data);

  pendingUpdates.set(update.transactionId, update);
};
```

Flush the collected updates periodically:

```javascript
setInterval(() => {
  if (pendingUpdates.size === 0) return;

  const updates = Array.from(pendingUpdates.values());

  pendingUpdates.clear();

  setTransactions((previous) => {
    const next = { ...previous };

    for (const update of updates) {
      const current = next[update.transactionId];

      if (!current || update.version > current.version) {
        next[update.transactionId] = update;
      }
    }

    return next;
  });
}, 100);
```

This is a simplified illustration. In production, use a managed scheduling mechanism and clean up timers and socket listeners. Also consider backpressure and queue limits.

### **Solution 5: Handle reconnects**

A real-time connection can disconnect.

Implement:

- Reconnection with exponential backoff.
- Jitter to avoid synchronized reconnect storms.
- Connection status indicators.
- Authentication renewal.
- Subscription restoration.
- Missed-event recovery.

### **Solution 6: Avoid unnecessary re-renders**

- Subscribe only to required data.
- Normalize state.
- Use selectors.
- Virtualize large lists.
- Batch updates.
- Keep derived calculations efficient.

### **Senior-level considerations**

A robust real-time system also needs:

1. Event deduplication.
2. Ordering guarantees.
3. Reconnect recovery.
4. Snapshot synchronization.
5. Backpressure handling.
6. Authentication expiry handling.
7. Multi-tab connection strategy.
8. Server-side authorization for subscriptions.

**Interview point:** A WebSocket connection alone does not guarantee reliable real-time state. You need a strategy for missed, duplicated, delayed, and out-of-order events.

# **Final revision: All 15 scenarios**

| #   | Scenario                    | Main concept                      |
| --- | --------------------------- | --------------------------------- |
| 1   | Render 100K items           | Virtualization                    |
| 2   | Global page performance     | CDN, caching, Core Web Vitals     |
| 3   | Memory leak                 | Heap snapshots, cleanup           |
| 4   | Dependency upgrade          | Versioning, migration, regression |
| 5   | React performance debugging | Profiler, Chrome DevTools         |
| 6   | Legacy migration            | Incremental modernization         |
| 7   | Sensitive data              | XSS, CSRF, secure authentication  |
| 8   | Browser glitches            | Cross-browser testing             |
| 9   | Peak traffic failure        | Incident response, feature flags  |
| 10  | Complex state management    | State ownership, selectors        |
| 11  | Frontend monitoring         | Sentry, RUM, Web Vitals           |
| 12  | Large dataset computation   | Web Workers                       |
| 13  | A/B testing                 | Feature flags, experimentation    |
| 14  | Janky animation             | Compositing, transform, opacity   |
| 15  | Real-time updates           | WebSockets, batching, ordering    |

## **5 additional challenging follow-up scenarios**

These are particularly useful for senior-level interviews because they combine multiple concepts.

1A dashboard receives 100 WebSocket updates per second while a user is typing in a search box. How do you prevent typing lag?INTERVIEW HINTConsider update batching, transition priority, normalized state, deferred rendering, and separating urgent input state from background updates.2Your React app has 50,000 transactions. Filtering is fast initially but becomes slow after multiple filters are applied. How would you investigate?INTERVIEW HINTConsider algorithmic complexity, repeated filtering, indexing, Web Workers, server-side filtering, and profiling.3A user clicks Submit twice because the first API response is slow. How do you prevent duplicate operations?INTERVIEW HINTConsider UI request locks, disabled submit buttons, idempotency keys, and backend uniqueness constraints.4A new release increases LCP and INP for users in one geographic region. How would you identify the cause?INTERVIEW HINTCompare RUM by region, CDN cache behavior, TTFB, bundle loading, JavaScript execution, and third-party dependencies.5Two browser tabs modify the same user settings simultaneously. How do you prevent one tab from silently overwriting the other?INTERVIEW HINTConsider optimistic concurrency, version numbers, ETags, conditional updates, and cross-tab notifications.

**My recommendation:** Practice explaining each scenario in this sequence: identify the bottleneck → explain the trade-offs → implement the solution → cover edge cases → describe how you would measure success. That is what separates a senior-level answer from a list of frontend technologies.
