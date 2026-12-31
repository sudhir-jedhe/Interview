# **5. Performance Measurement: Web Vitals and Network Waterfall**

High priority

This is one of the strongest ways to demonstrate senior-level thinking.

The interviewer may ask:

"You introduced micro-frontends. How will you prove performance improved?"

Your answer must be based on measurable evidence.

## **5.1 Core Web Vitals**

These metrics measure real user experience.

| Metric | Measures                  | Good threshold |
| ------ | ------------------------- | -------------- |
| LCP    | Largest Contentful Paint  | ≤ 2.5 sec      |
| INP    | Interaction to Next Paint | ≤ 200 ms       |
| CLS    | Cumulative Layout Shift   | ≤ 0.1          |

These are assessed at the 75th percentile of page visits.

### **LCP**

Measures how quickly the largest visible content element appears.

For a banking dashboard, this could be the main account summary panel.

Improve it through:

- Optimizing the LCP image or content.
- Prioritizing critical API requests.
- Reducing render-blocking resources.
- Reducing initial JavaScript.
- Avoiding unnecessary remote loading before first paint.

### **INP**

Measures responsiveness to user interactions.

For example, clicking the Payments menu should not freeze the browser.

Improve it through:

- Reducing long JavaScript tasks.
- Avoiding unnecessary re-renders.
- Virtualizing large lists.
- Deferring non-critical computation.
- Splitting heavy feature bundles.

### **CLS**

Measures unexpected layout movement.

For example, when the Payments remote loads, it should not suddenly push the entire dashboard down.

Improve it through:

- Reserving space for remote containers.
- Setting image dimensions.
- Using skeletons with predictable dimensions.
- Avoiding late insertion of large UI sections.

## **5.2 What is Network Waterfall?**

Network Waterfall is a Chrome DevTools visualization that shows the timing and sequence of network requests.

[Network issues guide - Microsoft Edge Developer documentation | Microsoft Learn](https://images.openai.com/static-rsc-4/NaA-KR5yheNgUremW8D1-Te3-DzFdOELEZhAJZS_tD-SuwPHNQ9820n6WtzEIzpaK5IrwScjHspKC5UGpO-awNzbqEKsrSUGeOm6SrGu9SKfqwFYtJwoc7nQbFJZEJ-yQp4tyc90i6IuGKkX9Cg09pIKmN4iGqh35rTQnbpR0aA?purpose=inline)

[learn.microsoft.com](https://learn.microsoft.com/en-us/microsoft-edge/devtools/network/issues?utm_source=chatgpt.com)

For micro-frontends, I would inspect:

1. Shell JavaScript loading.
2. Remote entry download.
3. Remote chunk downloads.
4. Duplicate React dependencies.
5. API requests triggered by remotes.
6. Requests waiting in queue.
7. Cache hits and revalidation.

### **Example performance investigation**

Imagine the Accounts remote takes 3 seconds to appear.

Network Waterfall shows:

| Resource              | Duration |
| --------------------- | -------- |
| Shell bundle          | 400 ms   |
| Accounts remote entry | 200 ms   |
| Accounts main chunk   | 900 ms   |
| Duplicate React chunk | 500 ms   |
| Accounts API          | 1,000 ms |

The problem is not necessarily Module Federation itself.

Possible improvements:

- Eliminate duplicate React dependencies.
- Reduce Accounts bundle size.
- Lazy-load non-critical components.
- Cache immutable remote chunks.
- Optimize Accounts API response time.
- Avoid serial requests where independent requests can run in parallel.

## **5.3 How do you reduce initial JavaScript?**

Use route-based lazy loading:

```typescript
const AccountsApp = React.lazy(
  () => import("accounts/AccountsApp")
);

const PaymentsApp = React.lazy(
  () => import("payments/PaymentsApp")
);
```

Other techniques:

- Tree shaking.
- Dynamic imports.
- Bundle analysis.
- Remove unused dependencies.
- Brotli compression.
- Long-term caching.
- Preload only critical resources.
- Avoid downloading all remotes on initial page load.

## **5.4 How do you measure performance before and after?**

Use an illustrative comparison:

**Performance comparison**

Illustrative measurements, not actual production results.

**Initial JavaScript**

Before: 2.5 MB

After: 1.4 MB

**Initial loading**

Before: 4.5 sec

After: 2.8 sec

**LCP**

Before: 3.5 sec

After: 2.3 sec

Before

After

I would also verify:

- Remote loading success rate.
- Route navigation latency.
- API error rate.
- JavaScript error rate.
- INP and CLS.
- Performance on slower devices and networks.

**Interview answer:**

"I would establish a baseline using Lighthouse, Chrome DevTools and Real User Monitoring. After introducing micro-frontends, I would compare initial JavaScript size, LCP, INP, CLS, route transition time and remote loading failures. I would inspect Network Waterfall for duplicate dependencies, excessive requests and slow remote chunks. I would consider the architecture successful only if it improves team autonomy without degrading the customer experience."

