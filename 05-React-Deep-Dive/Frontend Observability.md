# **Frontend Observability — Senior-Level Explanation**

**Core idea:** Frontend observability is not just about detecting JavaScript errors or measuring API response times. It is about understanding whether users can successfully complete their tasks.

A backend can return `200 OK`, all APIs can be healthy, and the React application can still be unusable.

For example:

- The dashboard API succeeds, but React crashes while rendering the response.
- The page loads, but a JavaScript error prevents the Submit button from working.
- The user clicks Pay, but the UI remains stuck in loading.
- Authentication expires, but the application fails to recover.
- A feature flag accidentally hides an important CTA.

The shift is from **monitoring technical availability** to **measuring user outcomes**.

## **1. Monitoring vs observability**

| Monitoring                       | Observability                       |
| -------------------------------- | ----------------------------------- |
| Is the API available?            | Can the user complete the task?     |
| Is CPU utilization high?         | Is the page responsive?             |
| Are requests returning 200?      | Did the requested action succeed?   |
| Are JavaScript errors occurring? | Which user journey was affected?    |
| Is the server healthy?           | Is the complete experience healthy? |

Monitoring tells you that something may be wrong. Observability helps you investigate why and understand its impact.

## **2. Two categories of frontend signals**

**Technical signals**

System behavior

- API latency and failed requests
- JavaScript exceptions
- Route loading performance
- LCP, INP and CLS
- Failed JavaScript, CSS and image resources
- Authentication and network failures

**User outcome signals**

User experience

- Did the page load successfully?
- Could the user interact with it?
- Did the action produce the expected result?
- Could the user recover from an error?
- Did the user complete the intended workflow?

Technical signals help explain user outcomes. Neither category is sufficient by itself.

## **3. Think in user journeys, not individual requests**

Consider a financial dashboard:

1. **LAND ON SITE**

   Page renders, assets load, no fatal JavaScript error.

2. **LOGIN**

   Authentication succeeds and session is established.

3. **DASHBOARD LOADS**

   Required widgets become visible and usable.

4. **FIND ITEM**

   Search returns relevant results and the user can select one.

5. **TAKE ACTION**

   The action is submitted and its result is handled correctly.

6. **SUCCESS**

   The expected business outcome is confirmed.

At every step, measure:

| Check          | Example                                    |
| -------------- | ------------------------------------------ |
| Loaded?        | Dashboard rendered                         |
| Interactive?   | Search accepts input                       |
| Action worked? | Search returned results                    |
| Recoverable?   | Retry works after failure                  |
| Completed?     | User successfully opened the selected item |

A page view is not equivalent to task completion.

## **4. Example: API healthy, user journey broken**

Suppose a dashboard API has a 99.9% success rate.

However, users report that the dashboard sometimes never becomes usable.

**Backend API**

Healthy

# **99.9%**

Successful API responses

**Dashboard experience**

Degraded

# **Broken**

Some users cannot interact with the dashboard because a client-side exception prevents widget rendering.

**Investigation:**

1. API monitoring shows successful responses.
2. Frontend error monitoring reveals a JavaScript exception.
3. Session replay shows the dashboard never becomes interactive.
4. Performance data identifies the affected route and release.
5. Deployment comparison reveals the regression.

The important insight: the API was healthy, but the user's task was blocked.

## **5. Build journey-level observability**

A useful approach is to instrument important business actions, not every individual click.

For example, a checkout workflow could emit these events:

```typescript
type JourneyEvent =
  | "checkout_started"
  | "address_submitted"
  | "payment_submitted"
  | "payment_failed"
  | "payment_recovered"
  | "checkout_completed";

function trackJourney(
  event: JourneyEvent,
  properties: Record<string, unknown> = {},
) {
  analytics.track(event, {
    ...properties,
    timestamp: Date.now(),
    route: window.location.pathname,
  });
}
```

Usage:

```typescript
trackJourney("checkout_started");

trackJourney("payment_submitted", {
  paymentMethod: "card",
});

trackJourney("checkout_completed");
```

In a real application, the analytics client should be initialized centrally and events should be sent asynchronously.

**Important distinction:** A frontend event such as `payment_submitted` means the user initiated the operation. It does not prove payment succeeded. Confirm business success using the trusted backend response or authoritative order state.

### **Correlate events across the stack**

A useful event or trace can carry:

- `traceId` — connects related frontend and backend operations.
- `sessionId` — groups events within a session.
- `route` — identifies the affected page.
- `release` — identifies the deployed application version.
- `journeyId` — groups events within a particular workflow.
- `operation` — identifies the business action.

Avoid sending passwords, access tokens, payment details, personal information or sensitive form values to telemetry systems.

## **6. Important frontend metrics**

| Metric                  | What it tells you                       | Good experience target                 |
| ----------------------- | --------------------------------------- | -------------------------------------- |
| LCP                     | When the main content appears           | ≤ 2.5 seconds                          |
| INP                     | How responsive interactions are         | ≤ 200 ms                               |
| CLS                     | How much the layout unexpectedly shifts | ≤ 0.1                                  |
| JS error rate           | Frequency of frontend exceptions        | Track by release and affected users    |
| API failure rate        | Frequency of failed requests            | Segment by endpoint                    |
| Journey completion rate | How often users complete a workflow     | Establish a business-specific baseline |

The Core Web Vitals targets above are Google's recommended thresholds for a good experience, assessed at the 75th percentile.

**Senior-level detail:** Don't rely only on averages. Averages can hide a poor experience for a smaller group of users. Analyze p75/p95 latency, device type, browser, route, release and network conditions.

## **7. How the tools fit together**

| Tool            | Primary perspective                                                           |
| --------------- | ----------------------------------------------------------------------------- |
| Sentry          | JavaScript errors, stack traces, release regressions and frontend performance |
| Datadog         | Infrastructure, logs, metrics, traces and application monitoring              |
| New Relic       | APM, distributed tracing and browser monitoring                               |
| PostHog         | Events, funnels, feature flags and product behavior                           |
| LogRocket       | Session replay and interaction debugging                                      |
| Bug0 / Passmark | Evaluate its documented browser testing and journey verification capabilities |

These tools overlap in some areas. You don't necessarily need all of them. Choose based on the observability gaps you need to solve, integration cost, privacy requirements and existing infrastructure.

## **8. Reference architecture**

A practical frontend observability architecture looks like this:

**React application**

User interactions, routes, errors, Web Vitals and business events

**RUM**

Browser performance and user experience

**Error tracking**

Exceptions and stack traces

**Product analytics**

Events and journey funnels

**Distributed tracing**

Frontend-to-backend request correlation

**Observability platform**

Dashboards, alerts, investigation and release comparison

**Engineering action**

Identify impact → investigate → fix → verify

### **Example: Capture Core Web Vitals**

Using the `web-vitals` package:

```typescript
import { onLCP, onINP, onCLS } from "web-vitals";

function reportMetric(metric: { name: string; value: number; id: string }) {
  navigator.sendBeacon(
    "/api/rum",
    JSON.stringify({
      name: metric.name,
      value: metric.value,
      id: metric.id,
      route: location.pathname,
    }),
  );
}

onLCP(reportMetric);
onINP(reportMetric);
onCLS(reportMetric);
```

This is a simplified example. A production implementation should include appropriate batching, endpoint security, sampling, privacy controls and handling for page lifecycle events.

## **9. What should you alert on?**

Avoid creating alerts for every JavaScript error or failed request. Alert on signals that indicate meaningful user impact.

| Alert                  | Example condition                                    |
| ---------------------- | ---------------------------------------------------- |
| Frontend crash         | Sudden increase in uncaught exceptions               |
| Checkout failure       | Completion rate drops below baseline                 |
| Login degradation      | Authentication success rate decreases                |
| Performance regression | p75 INP or LCP degrades                              |
| API failure            | Critical endpoint error rate increases               |
| Journey abandonment    | Unusual increase in users leaving at a workflow step |

A particularly useful alert is:

**Checkout completion rate has dropped significantly compared with the normal baseline, following the latest deployment.**

That is more actionable than simply saying there are 500 JavaScript errors.

## **10. Senior-level interview scenarios**

1. Backend APIs are healthy, but users cannot complete checkout. How do you investigate?
2. How would you measure the percentage of users who successfully complete a login journey?
3. How do you correlate a React exception with a backend API failure?
4. Why can average page-load time hide performance problems?
5. How would you identify a frontend regression introduced by the latest deployment?
6. How would you monitor feature flags that accidentally hide important functionality?
7. How would you distinguish a failed payment from a payment request that timed out?
8. How do you monitor users on slow networks and low-powered devices?
9. How would you avoid collecting sensitive information through session replay?
10. What alerts would you configure for a financial dashboard?

## **11. A practical implementation roadmap**

For a React application, I would introduce observability in this order:

1. **Error monitoring:** Capture JavaScript exceptions, unhandled promise rejections and React rendering failures.
2. **Performance monitoring:** Capture LCP, INP, CLS and route-level performance.
3. **API monitoring:** Record endpoint latency, status codes and request failures.
4. **Journey instrumentation:** Track login, search, checkout and other important business workflows.
5. **Correlation:** Connect frontend events with backend traces and deployment versions.
6. **Dashboards and alerts:** Measure technical health and user outcomes together.
7. **Production verification:** Compare user experience before and after each release.

## **Final interview takeaway**

> Frontend observability should measure more than whether the application is running. It should tell us whether users can complete their intended tasks. I combine real-user monitoring, JavaScript error tracking, distributed tracing, product analytics and journey-level metrics. When an issue occurs, I correlate the affected journey, browser, route, network request and release to identify the root cause. I then verify that the fix improves the actual user outcome.

**The most important distinction:**

- Logs tell us what happened.
- Metrics tell us how often it happened.
- Traces help us understand where it happened.
- User journey metrics tell us whether it affected task completion.

**Healthy backend ≠ Healthy frontend ≠ Successful user journey.**

# **Frontend Observability — 10 Senior-Level Interview Answers**

These questions test whether you can investigate production problems across React, browser behavior, APIs, authentication, monitoring and business workflows.

A strong senior-level answer should cover four things:

1. **Detection:** How do you know something is wrong?
2. **Investigation:** How do you find the root cause?
3. **Recovery:** How do you prevent or recover from failure?
4. **Verification:** How do you prove the user experience is fixed?

## **1. Backend APIs are healthy, but users cannot complete checkout. How do you investigate?**

**Scenario:** Backend monitoring shows 99.9% API success, but customers report that checkout is not completing.

I would investigate the complete checkout journey rather than looking only at API availability.

### **Step 1: Check the user journey**

Break checkout into individual stages:

```plaintext
Cart
  ↓
Address Validation
  ↓
Payment Submission
  ↓
Payment Processing
  ↓
Order Confirmation
```

Identify exactly where users are getting stuck.

### **Step 2: Check frontend signals**

- JavaScript exceptions.
- React rendering errors.
- Failed resource loading.
- Incorrect client-side validation.
- Disabled or missing CTA.
- Loading indicators that never disappear.
- Stale cart or payment state.

### **Step 3: Correlate API and frontend events**

For example:

| Signal         | Observation         |
| -------------- | ------------------- |
| Payment API    | 200 OK              |
| React UI       | Rendering exception |
| Checkout state | Still processing    |
| User journey   | Incomplete          |

The backend succeeded, but the frontend failed to process the response correctly.

### **Step 4: Investigate other possibilities**

- Payment provider returned a pending state.
- Session expired during checkout.
- Feature flag hid the confirmation component.
- Duplicate submission caused inconsistent UI state.
- Network response arrived after the component unmounted.

### **Step 5: Fix and verify**

Use Playwright to test:

- Successful payment.
- Payment failure.
- API timeout.
- Session expiration.
- Browser refresh.
- Duplicate submission.

**Senior-level takeaway:** API availability is not the same as business transaction success. Measure checkout completion rate, not just payment API success rate.

## **2. How would you measure the percentage of users who successfully complete a login journey?**

I would use funnel analytics with clearly defined start and success events.

### **Step 1: Define the events**

```plaintext
login_started
    ↓
credentials_submitted
    ↓
authentication_succeeded
    ↓
dashboard_loaded
    ↓
login_completed
```

Define `login_completed` carefully. For example, it could mean the user is authenticated and the dashboard is usable.

### **Step 2: Calculate the completion rate**

\\[ \text{Login Completion Rate} = \frac{\text{Completed Login Journeys}} {\text{Started Login Journeys}} \times 100 \\]

Example:

- Login journeys started: 1,000
- Login journeys completed: 850

Illustrative login funnel

**Started**\
**1,000**

**Completed**

# **850**

# **85%**

**Login completion rate**

### **Step 3: Identify where users drop off**

Track failures separately:

| Stage                 | Failure reason           |
| --------------------- | ------------------------ |
| Credentials submitted | Invalid credentials      |
| Authentication        | Server unavailable       |
| Session creation      | Cookie rejected          |
| Dashboard loading     | API or rendering failure |
| Dashboard interaction | JavaScript error         |

### **Step 4: Segment the results**

Analyze by:

- Browser and device.
- Application version.
- Network quality.
- Authentication method.
- Region.
- Error category.

**Important:** Use a defined journey window and deduplicate events. A user retrying login five times should not accidentally count as five independent successful journeys.

**Senior-level takeaway:** Measure the complete login outcome, not merely the login API response.

## **3. How do you correlate a React exception with a backend API failure?**

I would use distributed tracing and a shared correlation ID.

### **Architecture**

**React application**

Browser error and user action

traceparent / request ID

**API Gateway / Node.js**

Request logs and distributed trace

**Database / Downstream service**

Database and dependency spans

### **Step 1: Generate or propagate a trace ID**

Use W3C Trace Context where possible. A distributed tracing SDK can propagate the trace context automatically.

```typescript
async function getOrders() {
  const response = await fetch("/api/orders");

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}
```

With OpenTelemetry browser instrumentation, configure supported fetch/XHR instrumentation to propagate trace context to approved backend origins.

### **Step 2: Capture React errors**

Use an Error Boundary for rendering errors:

```typescript
class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    errorTracker.captureException(error, {
      componentStack: info.componentStack
    });
  }

  render() {
    if (this.state.hasError) {
      return <p>Something went wrong.</p>;
    }

    return this.props.children;
  }
}
```

Note that Error Boundaries do not catch every asynchronous error or event-handler exception. Those need explicit error handling.

### **Step 3: Connect the events**

Capture:

- Trace ID.
- Request ID.
- Route.
- Release version.
- Error type.
- API endpoint.
- HTTP status.
- Timestamp.

Then investigate using the trace ID.

**Senior-level takeaway:** Distributed tracing connects browser activity to backend operations. Do not rely on timestamps alone because multiple users and requests can overlap.

## **4. Why can average page-load time hide performance problems?**

Because averages hide outliers and differences between user groups.

Consider these page-load measurements:

```plaintext
User 1:  1 second
User 2:  1 second
User 3:  1 second
User 4:  1 second
User 5: 10 seconds
```

Average:

\\[ \frac{1+1+1+1+10}{5}=2.8\text{ seconds} \\]

The average is 2.8 seconds, but one user experienced a 10-second load.

### **Better approach: Percentiles**

| Metric | Meaning                                        |
| ------ | ---------------------------------------------- |
| p50    | Median experience                              |
| p75    | 75% of observations are at or below this value |
| p95    | 95% are at or below this value                 |
| p99    | Helps identify extreme slow experiences        |

Illustrative page-load time distribution, in seconds.

0 s3 s6 s9 s12 sp50p75p95p99

### **Also segment performance by:**

- Mobile vs desktop.
- Chrome vs Safari.
- Fast vs slow network.
- Low-powered vs high-powered devices.
- Route and application release.
- Geographic region.

### **Which metrics should you track?**

For user experience, track Core Web Vitals:

- **LCP:** Loading performance.
- **INP:** Interaction responsiveness.
- **CLS:** Visual stability.

Use real-user monitoring (RUM), not only Lighthouse lab scores.

**Senior-level takeaway:** Optimize the experience of the slowest meaningful user segments, not just the average.

## **5. How would you identify a frontend regression introduced by the latest deployment?**

I would combine release tracking, real-user metrics, error monitoring and deployment comparison.

### **Step 1: Establish a baseline**

Capture before deployment:

- JavaScript error rate.
- API failure rate.
- LCP, INP and CLS.
- Login completion rate.
- Checkout completion rate.
- Route-level performance.

### **Step 2: Compare after deployment**

Example:

| Metric              | Before | After  |
| ------------------- | ------ | ------ |
| JS error rate       | 0.5%   | 4.2%   |
| p75 INP             | 160 ms | 450 ms |
| Checkout completion | 92%    | 71%    |
| API success         | 99.8%  | 99.8%  |

The API remains healthy, but frontend errors, responsiveness and checkout completion have deteriorated.

### **Step 3: Identify the affected release**

Include release metadata in monitoring:

```typescript
const telemetryContext = {
  release: import.meta.env.VITE_APP_VERSION,
  environment: import.meta.env.MODE,
};
```

In a production build, inject a unique release identifier from CI/CD rather than relying on a generic environment name.

### **Step 4: Investigate**

- Compare source maps and stack traces.
- Check changed components and dependencies.
- Review feature flag changes.
- Compare affected routes.
- Inspect browser session replays where permitted.
- Reproduce the issue using the affected release.

### **Step 5: Mitigate**

Depending on the failure:

- Disable a problematic feature flag.
- Roll back the release.
- Deploy a targeted fix.
- Keep monitoring until user outcomes recover.

**Senior-level takeaway:** A deployment is not successful merely because it completed. Compare technical health and business outcomes before and after the release.

## **6. How would you monitor feature flags that accidentally hide important functionality?**

Feature flags create runtime variations in the application. I would monitor both flag evaluation and the business impact of the resulting UI.

### **Step 1: Track flag evaluations**

```typescript
interface FlagEvaluation {
  flagKey: string;
  enabled: boolean;
  environment: string;
  variation?: string;
}

function trackFlagEvaluation(result: FlagEvaluation) {
  analytics.track("feature_flag_evaluated", result);
}
```

Avoid sending personally identifiable targeting attributes.

### **Step 2: Monitor important UI elements**

For example:

```plaintext
checkout_enabled = false
        ↓
Pay button not rendered
        ↓
Checkout journey cannot complete
```

Track relevant events:

- `checkout_viewed`
- `payment_cta_visible`
- `payment_cta_clicked`
- `checkout_completed`

### **Step 3: Compare outcomes by flag variation**

| Flag variation | Checkout completion |
| -------------- | ------------------- |
| Enabled        | 91%                 |
| Disabled       | 0%                  |

The disabled variation may be intentional for some users, but it should not accidentally affect the intended audience.

### **Step 4: Add safeguards**

- Define a safe default value.
- Validate flag configuration.
- Separate Dev, QA and Production.
- Monitor unexpected flag changes.
- Define owners and expiry dates.
- Keep critical functionality independent of unrelated flags.
- Add automated tests for both enabled and disabled states.

**Senior-level takeaway:** A feature flag is not just configuration. It changes application behavior at runtime, so monitor its effect on real user journeys.

## **7. How would you distinguish a failed payment from a payment request that timed out?**

This is one of the most important financial application scenarios.

**A timeout does not mean payment failed.**

The backend may have processed the payment successfully, but the response may have been lost.

### **Example**

```plaintext
React UI
   |
   | POST /payments
   |
Backend
   |
   | Payment provider processes payment
   |
Payment successful
   |
   X Network timeout
   |
React UI receives no response
```

The user sees a timeout, but the payment may already have succeeded.

### **Step 1: Model payment states**

**PENDING**

**SUCCESS**

**FAILED**

**UNKNOWN / RECONCILIATION REQUIRED**

Response was lost or outcome cannot yet be confirmed

### **Step 2: Use an idempotency key**

```typescript
await fetch("/api/payments", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Idempotency-Key": paymentOperationId,
  },
  body: JSON.stringify({
    orderId,
  }),
});
```

The backend must persist the key and operation outcome so retries with the same key do not create duplicate payments.

The same logical payment operation must reuse its key.

### **Step 3: Handle the timeout**

```typescript
try {
  const result = await submitPayment();

  if (result.status === "SUCCESS") {
    showConfirmation();
  } else {
    showPendingStatus();
  }
} catch (error) {
  showMessage("We could not confirm your payment. Checking its status.");

  await checkPaymentStatus();
}
```

### **Step 4: Resolve the authoritative outcome**

Use:

1. Backend payment status endpoint.
2. Payment provider confirmation.
3. Verified provider webhooks.
4. Reconciliation jobs for unresolved transactions.

Do not let the browser independently declare a payment successful.

**Senior-level takeaway:** Distinguish `FAILED` from `UNKNOWN`. Preserve the transaction identity, prevent duplicate charges and reconcile uncertain outcomes.

## **8. How do you monitor users on slow networks and low-powered devices?**

I would use Real User Monitoring (RUM) and segment performance by device and network characteristics.

### **Step 1: Capture browser information**

```typescript
const connection = (navigator as any).connection;

const deviceContext = {
  deviceMemory: (navigator as any).deviceMemory ?? "unknown",

  hardwareConcurrency: navigator.hardwareConcurrency ?? "unknown",

  effectiveType: connection?.effectiveType ?? "unknown",

  saveData: connection?.saveData ?? false,
};
```

These browser APIs are not supported everywhere, so treat the values as optional signals, not definitive hardware measurements.

### **Step 2: Capture real-user performance**

Measure:

- LCP, INP and CLS.
- Route transition time.
- API latency.
- JavaScript execution time.
- Long tasks.
- Resource loading failures.

### **Step 3: Segment the data**

| Segment           | What to investigate             |
| ----------------- | ------------------------------- |
| Slow network      | Large API payloads and assets   |
| Low-memory device | Excessive memory usage          |
| Low CPU capacity  | Expensive JavaScript operations |
| Mobile browser    | Layout and interaction issues   |
| Older browser     | Compatibility and polyfills     |

### **Step 4: Optimize based on evidence**

- Code splitting and lazy loading.
- Image optimization.
- API pagination.
- Virtualized lists.
- Debounced search.
- Web Workers for CPU-heavy processing.
- Smaller JavaScript bundles.
- Avoid unnecessary React renders.

**Important:** `useTransition` can improve scheduling and perceived responsiveness, but it does not make expensive computation inherently faster.

**Senior-level takeaway:** A performance issue may affect only a particular device or network segment. Global averages can hide it.

## **9. How would you avoid collecting sensitive information through session replay?**

Session replay is useful for debugging user behavior, but financial applications require strict privacy controls.

### **Step 1: Mask sensitive fields**

For example:

```html
<input type="text" autocomplete="off" data-private />

<div data-private>Account balance</div>
```

The exact masking attributes depend on the session replay provider.

### **Step 2: Exclude sensitive areas**

Do not record:

- Passwords.
- Authentication tokens.
- Payment card details.
- Bank account information.
- Personal identity information.
- Sensitive form contents.

### **Step 3: Configure privacy controls**

- Mask sensitive DOM elements.
- Block recording on payment and authentication screens where necessary.
- Disable unnecessary network-body capture.
- Restrict session replay access.
- Apply retention policies.
- Obtain appropriate consent where required.
- Review vendor data processing and privacy controls.

### **Step 4: Validate the configuration**

Before production:

1. Enter test data into sensitive fields.
2. Generate a session recording.
3. Inspect the recording and captured network data.
4. Confirm sensitive information is masked or excluded.
5. Repeat after SDK upgrades and UI changes.

**Senior-level takeaway:** Never assume a replay tool automatically protects sensitive data. Privacy must be designed, configured and tested.

## **10. What alerts would you configure for a financial dashboard?**

I would prioritize alerts based on business impact rather than simply creating alerts for every technical metric.

### **Recommended alert categories**

| Category         | Alert condition                            | Priority    |
| ---------------- | ------------------------------------------ | ----------- |
| Authentication   | Login success rate drops                   | High        |
| Dashboard        | Critical dashboard fails to load           | High        |
| Transactions     | Transaction completion rate drops          | Critical    |
| Payments         | Payment outcomes remain unresolved         | Critical    |
| API              | Critical endpoint error rate increases     | High        |
| Performance      | p75 INP or LCP degrades                    | Medium/High |
| JavaScript       | Sudden production exception spike          | High        |
| Feature flags    | Critical CTA unexpectedly disappears       | Critical    |
| Security         | Unusual authentication failures            | High        |
| Data consistency | UI and backend transaction states disagree | Critical    |

### **Example monitoring dashboard**

**Financial dashboard — illustrative metrics**

Login success

# **98.9%**

Transaction success

# **97.5%**

p75 INP

# **180 ms**

JS error rate

# **0.3%**

**Unresolved payment outcomes**

Investigate

# **12**

Illustrative count requiring reconciliation, not necessarily failed payments.

These are example values, not recommended production thresholds. Establish alert thresholds using business SLAs, historical baselines, traffic volume and acceptable error budgets.

### **How I would design alerting**

Use three levels:

**Level 1 — Business-critical alerts**

- Payment confirmation failures.
- Transaction completion drops.
- Authentication outage.
- Data consistency issues.

**Level 2 — Application alerts**

- JavaScript exception spikes.
- API latency increases.
- Dashboard rendering failures.
- Feature flag configuration errors.

**Level 3 — Performance warnings**

- LCP degradation.
- INP degradation.
- Large bundle size.
- Resource loading failures.

Also include:

- Alert deduplication.
- Appropriate ownership and escalation.
- Release and route information.
- Runbooks for common failures.
- Recovery verification.

# **Final senior-level revision sheet**

| Question                   | Key concept to remember         |
| -------------------------- | ------------------------------- |
| 1. Checkout broken         | User journey observability      |
| 2. Login completion        | Funnel analytics                |
| 3. React + API correlation | Distributed tracing             |
| 4. Average hides problems  | Percentiles and segmentation    |
| 5. Deployment regression   | Release tracking and comparison |
| 6. Feature flags           | Runtime variation monitoring    |
| 7. Payment timeout         | Idempotency and reconciliation  |
| 8. Slow devices            | Real User Monitoring            |
| 9. Session replay privacy  | Masking and data minimization   |
| 10. Financial dashboard    | Business-impact-driven alerting |

## **One architecture principle to remember**

**Frontend technical signals**

Errors · Performance · API requests · Browser behavior

**Business journey signals**

Login · Search · Checkout · Transaction completion

**Actionable observability**

Detect · Correlate · Investigate · Recover · Verify

**The strongest senior developer mindset:**

Don't stop at finding out why an API failed. Find out which users were affected, which business journeys were blocked, whether they recovered, and whether the fix restored successful task completion.
