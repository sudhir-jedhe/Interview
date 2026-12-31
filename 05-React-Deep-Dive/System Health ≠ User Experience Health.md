# **System Health ≠ User Experience Health**

The central idea is:

**A backend can be healthy while users are experiencing a broken application.**

For senior frontend engineers, this is an important shift: don't monitor only whether the system works. Monitor whether users can successfully complete their tasks.

## **1. System health vs user experience health**

Consider an e-commerce checkout.

The backend reports:

- API uptime: 99.99%
- HTTP 200 responses: 99%
- Average API latency: 150 ms
- Database: healthy

But users report:

- Checkout button is hidden behind a mobile footer.
- Clicking Pay does nothing.
- Payment confirmation never appears.
- Users abandon checkout.

The backend is healthy, but the experience is broken.

| System health         | User experience health                      |
| --------------------- | ------------------------------------------- |
| API availability      | Can the user complete the task?             |
| Server latency        | Is the page interactive quickly?            |
| HTTP error rate       | Do users see meaningful errors?             |
| Database availability | Does the workflow complete?                 |
| Throughput            | Are interactions responsive?                |
| Infrastructure CPU    | Are users affected by performance problems? |

These metrics complement each other; neither replaces the other.

## **2. Build an end-to-end observability model**

Connect backend signals to actual user outcomes.

**1. Technical signals**

Logs · Traces · Metrics · Alerts

**2. Frontend signals**

JavaScript errors · Route performance · Failed requests

**3. User behavior**

Clicks · Navigation · Rage clicks · Abandonment

**4. User outcomes**

Completed · Failed · Recovered

The important part is correlation: you should be able to connect a failed user journey to the frontend error, backend request, and deployment that caused it.

## **3. What should you measure in React?**

### **A. Route performance**

Measure how quickly a route becomes useful.

Useful metrics:

- LCP: when the main content becomes visible.
- INP: how responsive the page is to user interactions.
- CLS: how much the layout unexpectedly shifts.
- Route transition duration.
- Time until critical data is available.

Example using the `web-vitals` package:

```typescript
import { onLCP, onINP, onCLS } from "web-vitals";

onLCP((metric) => {
  reportMetric({
    name: "LCP",
    value: metric.value,
    route: window.location.pathname,
  });
});

onINP((metric) => {
  reportMetric({
    name: "INP",
    value: metric.value,
    route: window.location.pathname,
  });
});

onCLS((metric) => {
  reportMetric({
    name: "CLS",
    value: metric.value,
    route: window.location.pathname,
  });
});
```

Note: These are real-user performance measurements, not proof that the entire route or workflow is usable.

### **B. Client-side errors**

Backend monitoring cannot automatically detect errors occurring inside the browser.

Examples:

- React rendering errors.
- Unhandled promise rejections.
- Failed dynamic imports.
- Third-party script failures.
- API failures.
- Browser-specific JavaScript errors.

Example:

```typescript
window.addEventListener("error", (event) => {
  reportError({
    type: "javascript_error",
    message: event.message,
    route: location.pathname,
  });
});

window.addEventListener("unhandledrejection", (event) => {
  reportError({
    type: "unhandled_rejection",
    message: String(event.reason),
    route: location.pathname,
  });
});
```

Production implementation should also capture useful stack traces, release/version information and sanitized context. Avoid collecting tokens, passwords, personal information or sensitive form contents.

### **C. Failed interactions**

A page can load successfully while its controls are broken.

For example:

```typescript
function PaymentButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handlePayment() {
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      await createPayment();
      reportEvent("payment_completed");
    } catch {
      setError("Payment could not be completed.");
      reportEvent("payment_failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        disabled={loading}
        onClick={handlePayment}
      >
        {loading ? "Processing..." : "Pay now"}
      </button>

      {error && <p role="alert">{error}</p>}
    </>
  );
}
```

Measure the entire interaction lifecycle, not just the button click.

### **D. Rage clicks and abandonment**

Rage clicks are repeated clicks in a short period, often suggesting that an interaction isn't responding as expected.

Possible causes:

- Button is not responding.
- Loading state is unclear.
- Overlay blocks the control.
- Request is taking too long.
- User doesn't understand the next step.

Rage clicks are diagnostic signals, not definitive proof of a bug. A user may click repeatedly for other reasons.

### **E. Task completion**

This is often the most meaningful metric.

For example:

```plaintext
Checkout started:       1,000
Address completed:       900
Payment attempted:       800
Payment successful:      720
Checkout completed:      700
```

You can investigate where users drop out and whether the failure is technical, usability-related or caused by an external dependency.

## **4. Connect frontend and backend using correlation IDs**

A senior engineer should be able to trace one user action across the system.

Example:

```plaintext
User clicks "Place Order"
        |
        v
React generates interaction ID
        |
        v
POST /api/orders
        |
        v
Node.js API receives request
        |
        v
Database transaction
        |
        v
Response returned
        |
        v
React updates order status
        |
        v
Order completion event
```

Example request:

```typescript
const interactionId = crypto.randomUUID();

await fetch("/api/orders", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-Interaction-ID": interactionId,
  },
  body: JSON.stringify(order),
});
```

Backend logging:

```typescript
app.post("/api/orders", async (req, res, next) => {
  const interactionId = req.get("X-Interaction-ID");

  try {
    logger.info({
      event: "order_started",
      interactionId,
    });

    const order = await orderService.create(req.body);

    logger.info({
      event: "order_created",
      interactionId,
      orderId: order.id,
    });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
});
```

In a real distributed system, propagate trace context using OpenTelemetry and W3C Trace Context where appropriate. Validate externally supplied identifiers, and distinguish an interaction ID from a trace ID and a payment idempotency key.

## **5. Tools and their responsibilities**

| Category          | Tools                           | What they help answer                 |
| ----------------- | ------------------------------- | ------------------------------------- |
| Observability     | OpenTelemetry, Datadog, Grafana | What happened in the system?          |
| Error monitoring  | Sentry, Rollbar                 | What failed in the browser?           |
| Product analytics | PostHog, Mixpanel, Amplitude    | What are users doing?                 |
| Session replay    | LogRocket, Clarity              | What did the interaction look like?   |
| E2E testing       | Playwright, Cypress             | Can the workflow still complete?      |
| Device testing    | BrowserStack, Sauce Labs        | Does it work across browsers/devices? |

You don't need every tool. Select tools based on the questions your team needs to answer, privacy requirements, budget and existing infrastructure.

## **6. Senior-level production scenario**

**Scenario:** Your latest deployment has healthy APIs, but checkout completion drops significantly.

How would you investigate?

1. **Identify the impact**

   Compare checkout completion before and after deployment. Segment by release, route, browser and device.

2. **Inspect frontend signals**

   Check JavaScript errors, failed requests, INP, route transitions and interaction failures.

3. **Inspect user behavior**

   Find where users abandon the checkout journey. Investigate repeated clicks and inaccessible controls.

4. **Correlate backend traces**

   Follow affected interactions through API calls, database operations and external payment dependencies.

5. **Reproduce the problem**

   Use Playwright to reproduce the journey on affected viewport sizes and browser configurations.

6. **Mitigate and verify**

   Roll back or disable the affected feature if appropriate. Verify that completion rates recover, not just that API metrics return to normal.

## **7. Senior interview questions**

1. Why can an API return HTTP 200 while the user experiences a failure?
2. How would you measure whether a React route is actually usable?
3. How do you correlate frontend errors with backend distributed traces?
4. How would you detect a broken CTA that doesn't throw a JavaScript error?
5. What is the difference between rage clicks and failed interactions?
6. How would you measure checkout completion across multiple routes?
7. How do you distinguish a frontend regression from a backend regression?
8. How would you detect a mobile-only usability issue?
9. How do you prevent analytics events from collecting sensitive user data?
10. What metrics would you monitor immediately after a production deployment?

## **8. Practical architecture to implement**

For a production React application, I would organize observability around four layers:

```plaintext
src/
├── observability/
│   ├── errors.ts
│   ├── performance.ts
│   ├── analytics.ts
│   ├── tracing.ts
│   └── privacy.ts
│
├── services/
│   └── apiClient.ts
│
├── features/
│   └── checkout/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       └── analytics.ts
│
└── app/
    ├── ErrorBoundary.tsx
    └── App.tsx
```

Keep responsibilities separate:

- `errors.ts`: capture and report browser errors.
- `performance.ts`: collect Web Vitals and route timings.
- `analytics.ts`: record meaningful product events.
- `tracing.ts`: propagate trace context.
- `privacy.ts`: sanitize or exclude sensitive data.
- Feature analytics: define business events such as `checkout_started` and `checkout_completed`.

**Important:** Don't track every click by default. Track meaningful events that help answer a product or operational question.

## **Final takeaway**

A mature engineering team monitors three different levels:

1. **System:** Is the infrastructure working?
2. **Experience:** Can users interact with the application?
3. **Outcome:** Can users successfully complete their tasks?

The strongest production signal is not simply that the API returned 200. It is that the user successfully completed the intended workflow.

**Senior engineer mindset: Monitor the system, observe the interface, and measure the outcome.**
