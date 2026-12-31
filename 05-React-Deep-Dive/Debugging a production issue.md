***Debugging a production issue.md***

Debugging a production issue requires a systematic, step-by-step approach because production environments differ from local development—code is minified, sourcemaps may be hidden, and live user data is involved.

Here is how to effectively leverage each tool throughout the production debugging lifecycle:

---

### Step-by-Step Production Debugging Workflow

```text
┌─────────────────────────────────────────────────────────┐
│ 1. TRIAGE & DETECTION                                   │
│    Sentry / Datadog / Server Logs (Identify the error)  │
└────────────────────────────┬────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────┐
│ 2. REPRODUCTION & LOCALIZATION                          │
│    Network Tab / Console Log / DevTools (Trace API/State│
└────────────────────────────┬────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────┐
│ 3. DEEP DIAGNOSIS & PROFILING                           │
│    React DevTools Profile / Sources Tab / Sourcemaps   │
└─────────────────────────────────────────────────────────┘

```

---

### 1. Error Monitoring Tools (Sentry, Datadog, LogRocket)

* **When to use:** **First line of defense.** When a bug happens in the wild, you usually learn about it here before a user reports it.
* **How to use it:**
* **Stack Traces:** Inspect the exact line of code that threw the unhandled exception.
* **Breadcrumbs:** Look at user actions leading up to the error (clicks, console logs, network requests).
* **Replays (Session Replay):** Watch a video-like recording of the user's screen during the crash.
* **Tags & Environment:** Filter by browser version, OS, user ID, and release commit hash.

---

### 2. Server Logs (Winston, Morgan, AWS CloudWatch, Datadog Logs)

* **When to use:** When the client receives HTTP `5xx` errors, unexpected `4xx` responses, or API requests time out.
* **How to use it:**
* **Trace Correlation IDs:** Search logs using a unique `x-request-id` passed from the frontend to trace the exact lifecycle of a failing request.
* **Uncaught Exceptions / Rejections:** Identify crashes on the backend, database connection drops, or第三方 third-party API rate limits.

---

### 3. Network Tab (Browser DevTools)

* **When to use:** For bugs related to missing data, failed API calls, slow response times, or authentication issues.
* **How to use it:**
* **Status Codes:** Check for `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, or `500 Internal Server Error`.
* **Payload & Response:** Verify if the frontend sent correct payload params and if the backend payload matches expected TypeScript interfaces/contracts.
* **Headers:** Inspect CORS headers, authorization bearer tokens, and cookie headers (`Set-Cookie`).
* **Copy as cURL:** Right-click a failing request $\rightarrow$ **Copy as cURL** to reproduce and test the endpoint locally or via Postman.

---

### 4. Console Logs & Browser DevTools (Sources / Application Tabs)

* **When to use:** Debugging state anomalies, local browser storage issues, or runtime errors directly on a user's machine/reproduced environment.
* **How to use it:**
* **Sourcemaps:** Un-minify production code in the **Sources Tab** by enabling production sourcemaps (or uploading private sourcemaps to Sentry/Datadog so production bundles map back to original TypeScript/JSX files).
* **Conditional Breakpoints:** Right-click line numbers in Sources $\rightarrow$ **Add Conditional Breakpoint** (e.g., `userId === '123'`) to pause execution without freezing production for all paths.
* **Logpoints:** Add non-intrusive `console.log` statements directly inside the browser Sources tab without altering or redeploying build artifacts.
* **Storage Checks:** Inspect `Cookies`, `localStorage`, and `sessionStorage` in the **Application Tab** for stale cached states or invalid auth tokens.

---

### 5. React DevTools Profiler

* **When to use:** When production complaints are about **sluggish UI, laggy input fields, frame drops, or frozen screens** rather than outright crashes.
* **How to use it:**
* **Flamegraph Chart:** Identify which specific components re-rendered and how long they took.
* **Ranked Chart:** Quickly see the most expensive components on the screen.
* **"Why did this render?":** Enable "Record why each component rendered" in React DevTools settings to detect unnecessary re-renders caused by unstable prop references.

---

### Best Practices Summary Matrix

| Scenario                                           | Primary Debugging Tool                                            |
| -------------------------------------------------- | ----------------------------------------------------------------- |
| **User reports "App crashed with a blank screen"** | **Sentry** (Find unhandled exception stack trace)                 |
| **API call fails with 500 Internal Server Error**  | **Server Logs** (CloudWatch/Datadog) via `x-request-id`           |
| **Incorrect data displayed on UI**                 | **Network Tab** (Check payload) + **React DevTools**              |
| **UI feels sluggish or freezes during typing**     | **React DevTools Profiler**                                       |
| **Auth token missing on request**                  | **Network Tab** (Headers) + **Application Tab** (Cookies/Storage) |

# **Debugging a Production Issue — Senior React Developer Review**

Your notes provide a good production-debugging workflow. For a senior React interview, I would extend them with incident management, root-cause analysis, performance diagnosis, safe production debugging, and rollback strategies.

The most important principle is:

**Don't immediately fix the symptom. First identify the impact, collect evidence, isolate the root cause, and then apply a safe fix.**

## **1. Recommended production debugging workflow**

1. **Triage and impact assessment**

   Identify affected users, browsers, routes, releases, and business functionality.
2. **Collect evidence**

   Check Sentry, Datadog, server logs, request IDs, and error timestamps.
3. **Reproduce the issue**

   Use browser DevTools, Network tab, production-like data, and environment settings.
4. **Identify root cause**

   Inspect React components, API responses, state updates, and performance profiles.
5. **Implement a fix**

   Add regression tests and validate the fix in staging.
6. **Deploy and monitor**

   Use a controlled rollout, monitor error rates, and roll back if necessary.
7. **Post-incident review**

   Document root cause, impact, corrective actions, and prevention measures.

## **2. Important technical improvements to your notes**

### **A. Error monitoring — Sentry and Datadog**

[SaaS Strats | Discover 100+ Winning SaaS & AI Growth Strategies](https://images.openai.com/static-rsc-4/ky7VYoEZ1QZtEeLDLYsoee70DR7fZ1nEik1Yw0OjM_Fe9pld2ymSChS7-8LjENU0SeqBO7iJSwWYamwRSk7sVr08WWrzX8SegydfBo-7l6eD13YeaMOpkHMoZ3gWDTAIjtTPQwJ_dcsSgnOVYiNDJ0hJwhr3lr6tY1SlIFET1OQ?purpose=inline)

**Sentry**

Frontend errors, stack traces, releases, breadcrumbs, performance monitoring.

[Official website](https://sentry.io/?utm_source=chatgpt.com)

[Logos & Press Kit | Datadog](https://images.openai.com/static-rsc-4/v-DwskQ6tKFhPD-XS_tJdhFvKtGYQnlSbPgn95XDaMQW4-f2ScvLSYh1PjxJYhDEiGRAAaYmJnr0rNmWzCcWiVHH_eLh3taY_RaMAd5S464xXuDAX4acL5tmiYVmSbxifQvCYhSkbDTzQ2QBHiO6iDd29I_4mL_IzsBPW2zgTs4?purpose=inline)

**Datadog**

Logs, metrics, distributed tracing, infrastructure monitoring.

[Official website](https://www.datadoghq.com/?utm_source=chatgpt.com)

Example React error monitoring:

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE,
  tracesSampleRate: 0.1,
});
```

For production, also configure release identifiers and source-map uploads.

**Important:** Do not send passwords, authentication tokens, sensitive form values, or unnecessary personal information to monitoring platforms.

### **B. Correlation IDs — tracing frontend to backend**

This is particularly important in distributed applications.

Example:

```javascript
async function fetchUser(userId) {
  const requestId = crypto.randomUUID();

  try {
    const response = await fetch(
      `/api/users/${userId}`,
      {
        headers: {
          "x-request-id": requestId,
        },
      }
    );

    if (!response.ok) {
      throw new Error(
        `HTTP Error: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error("Request failed", {
      requestId,
      error,
    });

    throw error;
  }
}
```

The backend should propagate or generate a trusted correlation ID and include it in its structured logs and response headers.

This helps trace:

```plaintext
React Application
       |
       | x-request-id
       v
API Gateway
       |
       v
Backend Service
       |
       v
Database
       |
       v
Third-party API
```

Note: A request ID is for observability, not authentication or authorization.

### **C. Production source maps**

Production JavaScript is usually minified.

Original code:

```javascript
function UserProfile() {
  const user = null;

  return <h1>{user.name}</h1>;
}
```

Production code may look like:

```javascript
function a(){let b=null;return b.name}
```

Without source maps, identifying the original source location is harder.

Recommended approach:

* Generate production source maps.
* Upload them to Sentry or your monitoring provider.
* Keep source maps private where appropriate.
* Associate source maps with the exact release and bundle.
* Avoid exposing source maps publicly unless intended.

**Senior-level point:** Source maps must match the deployed JavaScript bundle exactly. A mismatched source map can produce misleading stack traces.

### **D. React DevTools Profiler**

[Discover practical tips for enhancing React app performance on TV platforms using memoization, CSS techniques and React DevTools.](https://images.openai.com/static-rsc-4/bRO6fP40rXqlVp0yxTrK5rxmEZSgboAczuy7RjgQf7iNMiDghz_tCszISiL9b9xcUiZTAUQpCWKp0VwtFJ_OQDbf93UvvK5olrj6rneL-uYNRn92PrOdH2gaLnbUGv7OAVkagzyhLxNjI_HpMceH8DEQvQMgwo4Qt0AAyQcD_hs?purpose=inline)

[theodo.com](https://www.theodo.com/en-fr/blog/fine-tuning-react-performance-a-subtle-insider-tip-from-a-tv-app?utm_source=chatgpt.com)

Use the Profiler when the issue is related to slow rendering.

Example:

```javascript
import { Profiler } from "react";

function onRender(
  id,
  phase,
  actualDuration,
  baseDuration
) {
  console.log({
    id,
    phase,
    actualDuration,
    baseDuration,
  });
}

function App() {
  return (
    <Profiler
      id="UserDashboard"
      onRender={onRender}
    >
      <UserDashboard />
    </Profiler>
  );
}
```

* `actualDuration`: Time spent rendering the committed update.
* `baseDuration`: Estimated rendering cost without memoization optimizations.

Note: React DevTools profiling capabilities and profiling overhead vary by build. Use appropriate profiling builds or tools for production investigations.

## **3. Real-world production debugging scenarios**

These are especially useful for senior React interviews.

### **Scenario 1: Application displays a blank screen after deployment**

**Possible causes:**

* JavaScript runtime exception.
* Incorrect environment variables.
* Failed lazy-loaded chunk.
* API initialization failure.
* Missing route configuration.

**Debugging approach:**

1. Check Sentry for uncaught exceptions.
2. Check browser Console.
3. Inspect Network tab for failed JS chunks.
4. Verify environment configuration.
5. Check deployment release and recent code changes.
6. Use an Error Boundary to isolate component failures.

Example:

```javascript
import {
  Component,
} from "react";

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info);
  }

  render() {
    if (this.state.hasError) {
      return <h2>Something went wrong.</h2>;
    }

    return this.props.children;
  }
}
```

**Senior-level consideration:** An Error Boundary does not catch every error, such as errors inside event handlers, asynchronous callbacks, or server-side rendering.

### **Scenario 2: API works locally but fails in production**

Possible reasons:

* Incorrect API base URL.
* CORS configuration.
* Expired authentication.
* Missing environment variables.
* Backend deployment mismatch.
* Production network restrictions.

Debugging:

```javascript
console.log({
  apiUrl: import.meta.env.VITE_API_URL,
});
```

Then inspect:

* Request URL.
* HTTP method.
* Request headers.
* Request payload.
* Response status.
* Response body.
* CORS-related browser errors.

Avoid logging sensitive request headers or tokens.

### **Scenario 3: Search API displays old results**

**Problem:** A user searches for React, quickly changes the search to Angular, but the older React response arrives last.

This is a race condition.

Solution: Abort the previous request.

```javascript
import { useEffect, useState } from "react";

function Search({ query }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    async function search() {
      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();

        setResults(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    search();

    return () => controller.abort();
  }, [query]);

  return (
    <ul>
      {results.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}
```

### **Scenario 4: Application becomes slow after loading thousands of records**

Possible causes:

* Rendering too many DOM nodes.
* Expensive filtering and sorting.
* Unnecessary component re-renders.
* Large API payloads.
* Expensive calculations.

Solutions:

| Problem                   | Solution                          |
| ------------------------- | --------------------------------- |
| Too many DOM nodes        | Virtualization                    |
| Repeated calculations     | `useMemo` when beneficial         |
| Unnecessary child renders | `React.memo` when beneficial      |
| Unstable callbacks        | `useCallback` when beneficial     |
| Large API response        | Pagination                        |
| Repeated API requests     | Caching and request deduplication |

Example virtualization libraries: TanStack Virtual.

### **Scenario 5: Users report that login randomly fails**

Debugging approach:

1. Inspect the login API response.
2. Check whether cookies are being set.
3. Verify cookie attributes such as `Secure`, `HttpOnly`, and `SameSite`.
4. Inspect authentication expiration.
5. Check CORS and credential configuration.
6. Verify backend session and authorization logs.

Do not expose authentication tokens in console logs or monitoring breadcrumbs.

## **4. Production debugging best practices**

| Practice               | Why it matters                    |
| ---------------------- | --------------------------------- |
| Structured logging     | Easier error investigation        |
| Correlation IDs        | Trace requests across services    |
| Source maps            | Read original stack traces        |
| Error boundaries       | Isolate UI rendering failures     |
| Performance monitoring | Identify slow components and APIs |
| Regression tests       | Prevent recurring issues          |
| Feature flags          | Control feature rollout           |
| Rollback strategy      | Reduce impact of bad releases     |
| Privacy-safe logging   | Protect user information          |

## **5. Senior React interview questions**

Here are 20 practical questions to prepare next.

1. How would you debug a blank screen that occurs only in production?
2. How would you debug an issue that you cannot reproduce locally?
3. How do source maps work, and how would you configure them securely?
4. How would you identify which deployment introduced a production bug?
5. How would you debug an API that works in development but fails in production?
6. How would you investigate a React component that renders repeatedly?
7. How would you debug memory leaks in a React application?
8. How would you investigate a slow page containing thousands of records?
9. How would you identify and resolve API race conditions?
10. How would you trace one failed frontend request through multiple backend services?
11. What is the difference between logging, monitoring, and distributed tracing?
12. How would you debug an issue affecting only Safari or Firefox?
13. How would you investigate a failed lazy-loaded React component?
14. How would you debug an authentication issue involving cookies?
15. How would you investigate a production hydration mismatch?
16. How would you handle errors in React Error Boundaries?
17. How would you debug a production issue caused by stale browser caches?
18. How would you deploy a fix without affecting all users immediately?
19. When would you roll back a production release instead of fixing forward?
20. What information should be included in a production incident report?

**My recommendation:** For a senior React developer interview, focus especially on source maps, API race conditions, React Profiler, memory leaks, distributed tracing, production rollback, and root-cause analysis. These demonstrate that you can investigate and resolve issues beyond simply fixing component-level bugs.

# **Senior React Interview: 20 Production Debugging Scenarios and Answers**

These questions test how you investigate real production issues, identify root causes, and deploy fixes safely.

For senior-level interviews, structure your answers around:

1. **Identify:** Understand the problem and its impact.
2. **Investigate:** Collect logs, traces, and browser evidence.
3. **Diagnose:** Find the root cause.
4. **Fix:** Implement the smallest safe solution.
5. **Verify:** Test, deploy, and monitor.

## **1. How would you debug a blank screen that occurs only in production?**

**Real-world scenario:**

Your React application works perfectly in development, but after deployment, some users see a completely blank screen.

**Possible causes:**

* JavaScript runtime exceptions.
* Incorrect production environment variables.
* Failed JavaScript bundle loading.
* Incorrect API URLs.
* Lazy-loaded component failures.
* Incorrect base URL or routing configuration.

**Debugging approach:**

Step 1: Check browser Console.

```javascript
Uncaught TypeError: Cannot read properties of undefined
```

Step 2: Check Network tab.

Look for:

* JavaScript files returning 404.
* API requests returning 500.
* Incorrect bundle paths.
* CORS errors.

Step 3: Check Sentry for production exceptions.

Step 4: Verify environment variables.

```javascript
console.log(import.meta.env.VITE_API_URL);
```

Never log sensitive environment values.

Step 5: Check the latest deployment and compare it with the previous release.

Step 6: Implement an Error Boundary to prevent an entire application section from disappearing.

```javascript
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info);
  }

  render() {
    if (this.state.hasError) {
      return <h2>Application error occurred.</h2>;
    }

    return this.props.children;
  }
}
```

**Senior-level answer:** I would first determine whether the blank screen is caused by a JavaScript exception, failed asset loading, routing, or API initialization. I would correlate the error with the deployment release and use monitoring tools to identify affected users.

## **2. How would you debug an issue that you cannot reproduce locally?**

**Real-world scenario:**

A customer reports that clicking the Save button sometimes fails, but you cannot reproduce the issue on your development machine.

Possible causes:

* Browser-specific behavior.
* Production-only configuration.
* Different user permissions.
* Network latency.
* Race conditions.
* Browser cache.
* Real-world data differences.

**Approach:**

1. Ask for the approximate occurrence time and affected workflow.
2. Check Sentry events and breadcrumbs.
3. Identify browser, OS, and application release.
4. Check API request and response details.
5. Compare the affected user's permissions and application state.
6. Reproduce using equivalent test data and browser settings.
7. Add targeted logging if necessary.

Example structured logging:

```javascript
console.error("Save operation failed", {
  operation: "saveProfile",
  requestId,
  release: import.meta.env.VITE_APP_VERSION,
  timestamp: new Date().toISOString(),
});
```

Avoid logging sensitive user data.

**Senior-level answer:** I would use production telemetry to understand the environment and sequence of events, rather than randomly changing code. If necessary, I would reproduce the same browser, permissions, data conditions, and network characteristics in a controlled test environment.

## **3. How do source maps work, and how would you configure them securely?**

Production JavaScript is often minified to reduce bundle size.

Original code:

```javascript
function UserProfile() {
  const user = null;

  return <h1>{user.name}</h1>;
}
```

Minified code:

```javascript
function a(){let b=null;return b.name}
```

A source map maps generated JavaScript back to its original source files and locations.

**How it works:**

```plaintext
Original React / TypeScript code
             |
             v
       Build process
             |
             v
    Minified JavaScript
             |
             +---- Source map
                       |
                       v
             Original source location
```

Vite configuration:

```javascript
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    sourcemap: "hidden",
  },
});
```

The hidden option generates source maps without adding a sourceMappingURL comment to the generated bundle.

For secure production debugging:

* Upload source maps privately to Sentry.
* Associate them with the exact release and bundle.
* Do not publicly expose source maps unless intended.
* Restrict access to uploaded maps.
* Remove source maps from public deployment artifacts if private hosting is intended.

**Interview answer:** Source maps help translate minified production stack traces into original source locations. I prefer uploading them privately to an error-monitoring platform and keeping them out of public static assets.

## **4. How would you identify which deployment introduced a production bug?**

**Real-world scenario:**

The application was working yesterday. After today's deployment, the checkout page started failing.

**Approach:**

1. Check when the error first appeared.
2. Identify the application release associated with the error.
3. Compare error rates across releases.
4. Review recent pull requests and commits.
5. Check deployment logs.
6. Reproduce the issue using the suspected release.
7. Roll back if the impact is significant.

Example:

```plaintext
Release       Error Rate

v1.0.0        0.2%
v1.0.1        0.3%
v1.0.2        8.5%  <-- Investigate
v1.0.3        0.1%
```

Useful tools:

* Git history.
* CI/CD deployment logs.
* Sentry releases.
* Datadog dashboards.

Git commands:

```bash
git log --oneline
```

Compare two releases:

```bash
git diff v1.0.1 v1.0.2
```

**Senior-level answer:** I would correlate the error's first occurrence with release identifiers, inspect changes introduced by that release, and use a controlled rollback or forward fix depending on the impact.

## **5. How would you debug an API that works in development but fails in production?**

**Possible causes:**

| Cause             | What to investigate                |
| ----------------- | ---------------------------------- |
| Incorrect API URL | Production environment variables   |
| CORS              | Backend allowed origins            |
| Authentication    | Cookies and token expiration       |
| HTTPS             | Mixed-content restrictions         |
| Network           | Firewall, proxy, gateway           |
| Backend           | Production logs and service health |
| Payload           | Production data and API contract   |

Example Vite configuration:

```javascript
const API_URL = import.meta.env.VITE_API_URL;

async function getUsers() {
  const response = await fetch(
    `${API_URL}/users`
  );

  if (!response.ok) {
    throw new Error(
      `API failed: ${response.status}`
    );
  }

  return response.json();
}
```

Production debugging:

* Check the actual request URL.
* Check HTTP method and payload.
* Inspect request and response headers.
* Verify CORS configuration.
* Check backend logs using the request ID.
* Compare development and production environment configurations.

**Important:** Vite environment variables prefixed with `VITE_` are exposed to client-side code. Never store secrets in them.

## **6. How would you investigate a React component that renders repeatedly?**

**Real-world scenario:**

A dashboard becomes sluggish because a component renders more often than expected.

First, distinguish between a component rendering and a DOM commit. A render does not necessarily mean the browser DOM changes.

Common reasons:

* Parent component renders.
* State changes.
* Context value changes.
* Props contain new object or function references.
* External store updates.
* Development Strict Mode behavior.

Example:

```javascript
function Parent() {
  const [count, setCount] = React.useState(0);

  const user = {
    name: "Alex",
  };

  return (
    <Child user={user} />
  );
}
```

The `user` object is recreated on each Parent render.

Possible optimization:

```javascript
const user = React.useMemo(
  () => ({ name: "Alex" }),
  []
);
```

Then:

```javascript
const Child = React.memo(function Child({ user }) {
  console.log("Child rendered");

  return <h2>{user.name}</h2>;
});
```

Use React DevTools Profiler to identify actual performance problems before optimizing.

**Senior-level answer:** I would inspect component render reasons, parent updates, context subscriptions, and unstable props. I would use memoization only when profiling shows a meaningful benefit.

## **7. How would you debug memory leaks in a React application?**

A memory leak occurs when memory remains retained even though the application no longer needs it.

Common React causes:

* Unremoved event listeners.
* Uncleaned timers.
* Unclosed WebSocket connections.
* Unsubscribed external subscriptions.
* Large objects retained by closures or caches.
* Detached DOM nodes.

Example of a problematic effect:

```javascript
useEffect(() => {
  window.addEventListener(
    "resize",
    handleResize
  );
}, []);
```

The listener is never removed.

Correct implementation:

```javascript
useEffect(() => {
  window.addEventListener(
    "resize",
    handleResize
  );

  return () => {
    window.removeEventListener(
      "resize",
      handleResize
    );
  };
}, []);
```

For intervals:

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    console.log("Running");
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

**Debugging tools:**

* Chrome DevTools Memory tab.
* Heap snapshots.
* Allocation timeline.
* Performance Monitor.

**Investigation approach:**

1. Open the application.
2. Perform the same workflow multiple times.
3. Take heap snapshots.
4. Compare memory retention.
5. Identify detached DOM nodes and retained references.
6. Fix missing cleanup.
7. Repeat the test to verify that memory stabilizes.

Important: A growing heap alone does not prove a memory leak. Garbage collection and browser caching can cause temporary memory growth.

## **8. How would you investigate a slow page containing thousands of records?**

**Real-world scenario:**

A financial dashboard loads 10,000 transaction records into a React table, and scrolling becomes slow.

Possible causes:

* Too many DOM nodes.
* Expensive sorting and filtering.
* Repeated rendering.
* Large API responses.
* Expensive formatting operations.

**Solution 1: Server-side pagination**

```javascript
const [page, setPage] = useState(1);

useEffect(() => {
  fetch(`/api/transactions?page=${page}`)
    .then((response) => response.json())
    .then(setTransactions);
}, [page]);
```

**Solution 2: Virtualization**

Use TanStack Virtual to render only visible rows.

[Supercharge the Way You Render Large Lists in React](https://images.openai.com/static-rsc-4/Og-Bt_DRS0UyMWM3lkHxHLQD9Ph5HwGq08VHxMhud-iPtrGsTpAt5TZ_FEYkT9ZQvbd_Wyn7bxOi8PDOrw2qVIxnpIIM7MjBvXHoJ-QbN7DjM1JD-nMGxVhzsSTAEvMBU4yfdvijIsbc9TwNTX0qkHimSH-o0EgPmBwjMvSiCxU?purpose=inline)

[uber.com](https://www.uber.com/au/en/blog/supercharge-the-way-you-render-large-lists-in-react/?utm_source=chatgpt.com)

**Solution 3: Memoization**

```javascript
const filteredTransactions = useMemo(() => {
  return transactions.filter((transaction) =>
    transaction.status === selectedStatus
  );
}, [transactions, selectedStatus]);
```

**Solution 4: Backend optimization**

* Pagination.
* Filtering.
* Sorting.
* Smaller payloads.
* Appropriate database indexes.

**Senior-level answer:** I would measure the bottleneck first. If DOM rendering is expensive, I would introduce virtualization. If API payloads are too large, I would implement server-side pagination and filtering.

## **9. How would you identify and resolve API race conditions?**

**Real-world scenario:**

A user searches for different products quickly.

```plaintext
Request 1: Search "React"
Request 2: Search "Angular"

Response 2 arrives first.
Response 1 arrives later.
```

The older React results might overwrite the newer Angular results.

Solution: AbortController.

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function fetchProducts() {
    try {
      const response = await fetch(
        `/api/products?q=${encodeURIComponent(query)}`,
        {
          signal: controller.signal,
        }
      );

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const data = await response.json();

      setProducts(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }

  if (query) {
    fetchProducts();
  } else {
    setProducts([]);
  }

  return () => controller.abort();
}, [query]);
```

Another approach is a request ID:

```javascript
const latestRequest = useRef(0);

async function fetchProducts(query) {
  const requestId = ++latestRequest.current;

  const response = await fetch(
    `/api/products?q=${encodeURIComponent(query)}`
  );

  const data = await response.json();

  if (requestId === latestRequest.current) {
    setProducts(data);
  }
}
```

**Senior-level answer:** I would cancel obsolete requests using AbortController or ignore stale responses using request identifiers. For production server state, I would also consider TanStack Query.

## **10. How would you trace one failed frontend request through multiple backend services?**

Use distributed tracing.

Example:

```plaintext
React Application
       |
       v
API Gateway
       |
       v
User Service
       |
       v
Payment Service
       |
       v
Database
```

Each service should propagate trace context.

A trace contains multiple spans:

```plaintext
Trace ID: abc123

Frontend request       1200 ms
  API Gateway            50 ms
  User Service          100 ms
  Payment Service       900 ms
    Database Query      800 ms
```

The database query is the likely bottleneck.

Useful technologies:

* OpenTelemetry.
* Jaeger.
* Datadog APM.

**Senior-level answer:** I would use trace IDs and distributed tracing to follow a request across service boundaries, inspect span durations, and identify which service introduces latency or failure.

## **11. What is the difference between logging, monitoring, and distributed tracing?**

| Concept             | Purpose                             | Example                     |
| ------------------- | ----------------------------------- | --------------------------- |
| Logging             | Records individual events           | API request failed          |
| Monitoring          | Tracks application health over time | Error rate increased        |
| Distributed tracing | Follows requests across services    | Payment service took 900 ms |

Example:

**Logging:**

```javascript
console.error("Payment API failed");
```

**Monitoring:**

```plaintext
API Error Rate: 12%
API Availability: 98.5%
Average Response Time: 2 seconds
```

**Distributed tracing:**

```plaintext
Frontend → Gateway → Payment Service → Database
```

Interview answer: Logging tells me what happened, monitoring tells me whether the system is healthy, and tracing tells me where a request spent its time or failed.

## **12. How would you debug an issue affecting only Safari or Firefox?**

**Real-world scenario:**

A date picker works in Chrome but fails in Safari.

Possible causes:

* Browser API compatibility.
* JavaScript feature support.
* CSS differences.
* Date parsing differences.
* Third-party library compatibility.
* Cookie behavior differences.

Approach:

1. Reproduce using the affected browser.
2. Check the browser console.
3. Inspect Network requests.
4. Check browser compatibility for the failing API.
5. Test CSS and layout differences.
6. Check polyfills and dependencies.
7. Add browser-specific automated tests where appropriate.

Example:

```javascript
if (!("IntersectionObserver" in window)) {
  console.warn(
    "IntersectionObserver is unavailable"
  );
}
```

For date handling, avoid relying on ambiguous date strings:

```javascript
// Ambiguous or environment-sensitive input
new Date("01/02/2026");

// Prefer standardized ISO date-time strings
new Date("2026-02-01T00:00:00Z");
```

Also remember that date-only strings and local date-time strings have different parsing and timezone implications.

Useful tools:

* BrowserStack.
* Playwright.
* Browser developer tools.
* MDN browser compatibility documentation.

## **13. How would you investigate a failed lazy-loaded React component?**

**Real-world scenario:**

A user navigates to the Reports page, but the page displays an error because its JavaScript chunk cannot load.

Example:

```javascript
const Reports = React.lazy(
  () => import("./Reports")
);
```

Possible causes:

* Chunk file returns 404.
* Deployment removed an old chunk.
* Browser cache contains an outdated HTML file.
* Network failure.
* Incorrect asset base path.

Correct rendering:

```javascript
<Suspense fallback={<p>Loading reports...</p>}>
  <ErrorBoundary>
    <Reports />
  </ErrorBoundary>
</Suspense>
```

The Error Boundary catches rendering errors from the lazy component, while Suspense handles its loading state.

Debugging:

1. Inspect the Network tab.
2. Find the failed JavaScript chunk.
3. Check its URL and response status.
4. Compare the URL against deployed assets.
5. Check deployment and cache configuration.
6. Verify that old HTML and new assets are not being mixed.

**Important:** A failed lazy import may require a page reload after the deployment is corrected. Avoid infinite automatic reload loops.

## **14. How would you debug an authentication issue involving cookies?**

**Real-world scenario:**

Login succeeds, but subsequent API requests return `401 Unauthorized`.

Possible causes:

* Cookie was not set.
* Cookie domain mismatch.
* Incorrect SameSite configuration.
* Secure cookie sent over an unsuitable connection.
* Cookie expired.
* Cross-origin credentials not enabled.

Example cookie configuration:

```http
Set-Cookie: session=abc;
HttpOnly;
Secure;
SameSite=Lax;
Path=/
```

For a cross-origin frontend request:

```javascript
fetch("https://api.example.com/profile", {
  credentials: "include",
});
```

The backend must also configure the appropriate CORS response headers, including:

```http
Access-Control-Allow-Credentials: true
Access-Control-Allow-Origin: https://app.example.com
```

A wildcard origin cannot be used with credentialed CORS requests.

Debugging checklist:

* Inspect Application → Cookies.
* Verify cookie domain and path.
* Check expiry.
* Check `SameSite` and `Secure`.
* Inspect request headers.
* Check CORS response headers.
* Verify backend session state.

**Security note:** `HttpOnly` prevents JavaScript from reading the cookie, but it does not by itself prevent CSRF. Use an appropriate CSRF defense.

## **15. How would you investigate a production hydration mismatch?**

Hydration occurs when React attaches client-side behavior to HTML generated on the server.

A hydration mismatch occurs when the server-rendered HTML differs from what the client initially renders.

Example of problematic code:

```javascript
function App() {
  return (
    <h1>{Math.random()}</h1>
  );
}
```

The server and browser generate different values.

Other common causes:

* Using `Date.now()` during rendering.
* Reading `window` or `localStorage` during server rendering.
* Different locale or timezone formatting.
* Invalid HTML nesting.
* Data changing between server render and hydration.
* Browser extensions modifying HTML.

Better approach:

```javascript
function App() {
  const [time, setTime] = React.useState("");

  React.useEffect(() => {
    setTime(new Date().toLocaleTimeString());
  }, []);

  return <h1>{time || "Loading..."}</h1>;
}
```

Now the initial render is deterministic.

**Senior-level answer:** I would inspect hydration warnings, identify values that differ between server and client, and ensure the initial render produces matching output. I would avoid using `suppressHydrationWarning` as a general fix.

## **16. How would you handle errors in React Error Boundaries?**

Error Boundaries catch errors during rendering and lifecycle methods of descendant components.

Example:

```javascript
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Report to monitoring service
    console.error(error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Something went wrong.</h2>
          <button
            onClick={() =>
              this.setState({ hasError: false })
            }
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
```

Production recommendations:

* Use boundaries around important application sections.
* Report errors to Sentry.
* Display a meaningful fallback.
* Provide a recovery mechanism.
* Reset the boundary when appropriate.

**Important:** Error Boundaries do not catch:

* Event-handler errors.
* Errors in ordinary asynchronous callbacks.
* Errors in server-side rendering.
* Errors thrown by the boundary itself.

Use `try/catch` for asynchronous operations and event handlers.

## **17. How would you debug a production issue caused by stale browser caches?**

**Real-world scenario:**

You deploy a new application version, but some users continue loading old JavaScript files.

Possible causes:

* Browser cache.
* CDN cache.
* Service worker cache.
* Incorrect cache headers.
* Old HTML referencing deleted assets.

Recommended caching strategy:

| Asset                 | Suggested caching         |
| --------------------- | ------------------------- |
| Hashed JS bundles     | Long-lived, immutable     |
| Hashed CSS bundles    | Long-lived, immutable     |
| HTML document         | Revalidate or short-lived |
| Service worker script | Revalidate frequently     |

Example:

```http
Cache-Control: public, max-age=31536000, immutable
```

This is suitable for content-hashed assets, not normally for the main HTML document.

For HTML:

```http
Cache-Control: no-cache
```

This allows caching but requires revalidation before reuse.

Debugging steps:

1. Check the loaded JavaScript bundle version.
2. Inspect response cache headers.
3. Check CDN cache status.
4. Inspect service worker registration and caches.
5. Compare loaded assets with the latest deployment.
6. Verify that old assets remain available during deployment transitions.

## **18. How would you deploy a fix without affecting all users immediately?**

Use progressive deployment.

Common strategies:

* Feature flags.
* Canary releases.
* Percentage-based rollouts.
* Blue-green deployments.
* A/B testing, when experimentation is the goal.

Example rollout:

## **Progressive deployment**

**Stage 1**

**5% of users**

**Stage 2**

**25% of users**

**Stage 3**

**50% of users**

**Stage 4**

**100% of users**

Advance only after checking errors, latency, and business metrics.

Example feature flag:

```javascript
function Checkout({ flags }) {
  if (flags.newCheckout) {
    return <NewCheckout />;
  }

  return <OldCheckout />;
}
```

Monitor:

* JavaScript error rate.
* API failure rate.
* Response latency.
* Conversion or completion rate.
* User complaints.

**Senior-level answer:** I would use a feature flag or canary deployment, monitor key metrics, and gradually increase exposure. If the metrics deteriorate, I would disable the feature or roll back.

## **19. When would you roll back a production release instead of fixing forward?**

**Roll back when:**

* A critical user workflow is broken.
* A security vulnerability is introduced.
* Error rates increase significantly.
* A deployment causes widespread API failures.
* Data integrity is at risk.
* The root cause is not immediately understood and the impact is high.

**Fix forward when:**

* The issue has a clear and low-risk fix.
* The current release is mostly stable.
* Rollback would create additional compatibility problems.
* A database migration cannot safely be reversed.

Example decision:

| Situation                        | Decision                              |
| -------------------------------- | ------------------------------------- |
| Login unavailable for most users | Roll back                             |
| Minor UI alignment issue         | Fix forward                           |
| Critical payment workflow broken | Roll back or disable affected feature |
| Reversible feature-flagged issue | Disable feature                       |
| Irreversible database migration  | Carefully plan forward recovery       |

**Important:** Database migrations require special care. A frontend rollback alone might not work if the backend schema has already changed.

**Interview answer:** My decision depends on severity, blast radius, reversibility, and the availability of a safe fix. Restoring service takes priority over immediately delivering a code correction.

## **20. What information should be included in a production incident report?**

A production incident report should document what happened, its impact, root cause, and prevention measures.

Example:

## **Production incident report**

Example incident

**Incident:** Checkout API failure

**1. Incident summary**

Checkout requests failed following a frontend/backend deployment.

**2. Impact**

* Affected functionality: Checkout.
* Affected users: Users attempting checkout during the incident.
* Business impact: Checkout completion was disrupted.

**3. Timeline**

* Detection time.
* Investigation started.
* Root cause identified.
* Mitigation deployed.
* Service restored.

**4. Root cause**

An API contract change was not handled by the deployed frontend version.

**5. Resolution**

Rolled back the incompatible release and restored the previous API contract.

**6. Preventive actions**

* Add API contract tests.
* Introduce backward-compatible API changes.
* Improve canary monitoring.
* Add automated deployment checks.

**7. Lessons learned**

Improve deployment coordination and release compatibility checks.

A good incident report should be blameless and focus on system improvements rather than individual mistakes.

# **Final senior-level revision table**

| #   | Topic                  | Key concept                               |
| --- | ---------------------- | ----------------------------------------- |
| 1   | Blank screen           | Runtime errors, bundles, Error Boundaries |
| 2   | Cannot reproduce       | Production telemetry                      |
| 3   | Source maps            | Minified-to-original mapping              |
| 4   | Deployment bug         | Release correlation, Git history          |
| 5   | API failure            | Environment, CORS, authentication         |
| 6   | Repeated renders       | Profiler, props, state, Context           |
| 7   | Memory leaks           | Cleanup, heap snapshots                   |
| 8   | Slow large table       | Virtualization, pagination                |
| 9   | Race conditions        | AbortController, request IDs              |
| 10  | Distributed debugging  | Trace IDs, spans                          |
| 11  | Observability          | Logs, metrics, traces                     |
| 12  | Browser-specific bug   | Compatibility testing                     |
| 13  | Lazy loading           | Chunk failures, Suspense                  |
| 14  | Cookie authentication  | SameSite, Secure, CORS                    |
| 15  | Hydration mismatch     | Server/client consistency                 |
| 16  | Error Boundaries       | Component-level error recovery            |
| 17  | Stale cache            | Cache headers, CDN, service workers       |
| 18  | Progressive deployment | Canary, feature flags                     |
| 19  | Rollback               | Severity and reversibility                |
| 20  | Incident report        | Root cause and prevention                 |

## **Five questions I would prioritize in a senior React interview**

1. **Production blank screen:** Can you systematically identify the cause?
2. **Memory leaks:** Do you understand React lifecycle cleanup and browser memory profiling?
3. **API race conditions:** Can you handle asynchronous state correctly?
4. **Hydration mismatch:** Do you understand server-side rendering and client-side rendering?
5. **Production deployment:** Can you reduce risk through feature flags, canary releases, and rollback strategies?

**Strong interview closing statement:**

"As a senior React developer, I don't rely only on console logs to debug production issues. I use monitoring, structured logging, source maps, browser DevTools, and distributed tracing to identify the root cause. After implementing a fix, I add regression tests, deploy progressively, monitor the release, and document preventive actions."
