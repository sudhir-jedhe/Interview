# **Part 8: Frontend system design and architecture (91–100)**

## **91. Design frontend architecture for a scalable eCommerce homepage.**

Imagine building a homepage similar to a large online shopping platform.

Requirements:

- Header and navigation.
- Product categories.
- Search and autocomplete.
- Promotional banners.
- Product recommendations.
- Personalized offers.
- Cart.
- Authentication.
- Responsive design.

**Suggested architecture:**

```plaintext

src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── providers.tsx
├── components/
│   ├── common/
│   ├── layout/
│   └── ui/
├── features/
│   ├── auth/
│   ├── search/
│   ├── cart/
│   ├── products/
│   ├── categories/
│   ├── recommendations/
│   └── promotions/
├── hooks/
├── services/
├── store/
├── utils/
└── types/

```

**State management:**

| State          | Recommended solution     |
| -------------- | ------------------------ |
| Products       | TanStack Query           |
| Cart           | Redux Toolkit or Zustand |
| Authentication | Auth provider/store      |
| Search input   | Local component state    |
| Filters        | URL search parameters    |
| UI preferences | Local state or Context   |

**Performance:**

- Route-level code splitting.
- Lazy-load below-the-fold sections.
- CDN for images and static assets.
- Responsive image delivery.
- Cache product data.
- Virtualize large lists.
- Prioritize the hero image.
- Avoid unnecessary global Context updates.

**Senior-level consideration:** The server must remain authoritative for inventory, prices, discounts and checkout calculations. Never trust client-side cart totals for financial operations.

## **92. How would you build a frontend capable of rendering 100k rows smoothly?**

Rendering 100,000 DOM rows directly is usually a poor approach.

The browser must maintain, style and potentially paint a huge number of elements.

Use virtualization.

[Supercharge the Way You Render Large Lists in React](https://images.openai.com/static-rsc-4/Og-Bt_DRS0UyMWM3lkHxHLQD9Ph5HwGq08VHxMhud-iPtrGsTpAt5TZ_FEYkT9ZQvbd_Wyn7bxOi8PDOrw2qVIxnpIIM7MjBvXHoJ-QbN7DjM1JD-nMGxVhzsSTAEvMBU4yfdvijIsbc9TwNTX0qkHimSH-o0EgPmBwjMvSiCxU?purpose=inline)

[uber.com](https://www.uber.com/au/en/blog/supercharge-the-way-you-render-large-lists-in-react/?utm_source=chatgpt.com)

**Architecture:**

```plaintext
100,000 records
       |
       v
Data storage
       |
       v
Search / Filter / Sort
       |
       v
Virtualization engine
       |
       v
Visible rows + overscan
       |
       v
DOM
```

Example with TanStack Virtual:

```javascript
import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

function TransactionList({ transactions }) {
  const parentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: transactions.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 40,
    overscan: 10,
  });

  return (
    <div
      ref={parentRef}
      style={{
        height: 500,
        overflow: "auto",
      }}
    >
      <div
        style={{
          height: virtualizer.getTotalSize(),
          position: "relative",
        }}
      >
        {virtualizer.getVirtualItems().map((row) => {
          const transaction = transactions[row.index];

          return (
            <div
              key={transaction.id}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: row.size,
                transform: `translateY(${row.start}px)`,
              }}
            >
              {transaction.description}
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

**Other optimizations:**

- Server-side filtering.
- Cursor pagination.
- Debounced search.
- Worker-based expensive calculations.
- Stable keys.
- Avoid rendering unnecessary columns.
- Avoid expensive cell components.

**Interview takeaway:** Virtualization reduces DOM nodes, but it doesn't automatically optimize data processing, filtering or sorting.

## **93. Design notification architecture for millions of users.**

Consider a notification system supporting millions of users.

Requirements:

- Real-time notifications.
- Read/unread status.
- Notification history.
- Delivery guarantees.
- Multiple browser tabs.
- Offline users.
- Push notifications.

**Architecture:**

```plaintext

Notification Producer
        |
        v
      Kafka
        |
        v
Notification Service
        |
        +----> Database
        |
        +----> Push Notification Provider
        |
        +----> WebSocket Gateway
                       |
                 Connected Users
                       |
                    Browser
                       |
                 Notification UI

```

**Frontend responsibilities:**

1. Establish WebSocket connection.
2. Authenticate connection.
3. Receive notification events.
4. Deduplicate by notification ID.
5. Update unread count.
6. Persist read status through API.
7. Reconnect after network interruption.
8. Fetch missed notifications after reconnect.

Example:

```javascript
function handleNotification(event) {
  setNotifications((previous) => {
    if (previous.some((item) => item.id === event.id)) {
      return previous;
    }

    return [event, ...previous];
  });
}
```

**Production concerns:**

- At-least-once message delivery.
- Idempotent processing.
- Reconnection backoff.
- Multi-tab coordination.
- Connection limits.
- Rate limiting.
- Event ordering.
- Notification retention.

For millions of users, don't assume one WebSocket server can handle every connection. Use horizontally scalable gateways and a distributed messaging architecture.

## **94. How would you prevent unnecessary re-renders in a trading dashboard?**

A trading dashboard may receive hundreds of updates per second.

Imagine:

- 10,000 stocks.
- Multiple price widgets.
- Portfolio summaries.
- Charts.
- Order books.
- Watchlists.

A naive Context update for every price can cause extensive rerendering.

**Architecture:**

```plaintext
WebSocket
   |
   v
Market Data Processor
   |
   +----> Price Store
   |
   +----> Order Book Store
   |
   +----> Portfolio Store
                |
                v
         Selector Subscriptions
                |
         +------+------+
         |             |
      Price Row     Chart Widget
```

**Optimization techniques:**

1. Normalize data by instrument ID.
2. Use selector-based subscriptions.
3. Batch high-frequency updates.
4. Update only affected rows.
5. Virtualize large watchlists.
6. Use `requestAnimationFrame` for visual update batching where appropriate.
7. Move expensive calculations to Workers.
8. Separate urgent user interactions from non-urgent updates.
9. Avoid one massive Context provider.
10. Measure React commits and browser rendering separately.

Example:

```javascript
const selectedPrice = useSelector((state) => state.prices[instrumentId]);
```

A price component should subscribe only to its instrument's price.

**Important:** For financial interfaces, batching must not silently discard important events. Preserve event ordering, sequence numbers and authoritative data semantics.

## **95. Explain frontend architecture for offline-first applications.**

An offline-first application should remain useful when the network is unavailable.

Architecture:

```plaintext

React Application
       |
       +----> IndexedDB
       |
       +----> Service Worker
       |
       +----> Network API
                    |
                 Server
                    |
              Synchronization

```

**Main components:**

1. Service Worker for network interception and caching.
2. IndexedDB for structured local data.
3. Cache Storage for static resources and selected responses.
4. Background synchronization where supported.
5. Conflict resolution.
6. Retry and synchronization queues.
7. Online/offline status handling.

Example:

```javascript
async function saveDraft(draft) {
  const db = await openDatabase();

  await db.put("drafts", {
    ...draft,
    syncStatus: "pending",
  });
}
```

When connectivity returns:

```plaintext
Read pending records
       |
       v
Send changes to server
       |
       v
Resolve conflicts
       |
       v
Mark records synchronized
```

**Senior-level challenges:**

- Two devices editing the same record.
- Duplicate submissions.
- Server-side validation failures.
- Data versioning.
- Storage limits.
- Sensitive data protection.

Offline-first does not mean treating local data as permanently authoritative.

## **96. How would you design a reusable design system at scale?**

A design system should provide consistent visual language and reusable components across multiple applications.

**Architecture:**

```plaintext

Design System
     |
     +---- Design Tokens
     |
     +---- Typography
     |
     +---- Colors
     |
     +---- Spacing
     |
     +---- Components
     |       |
     |       +---- Button
     |       +---- Input
     |       +---- Modal
     |       +---- Table
     |
     +---- Documentation
     |
     +---- Accessibility
     |
     +---- Testing

```

**Example Button API:**

```typescript
type ButtonProps = {
  variant?: "primary" | "secondary" | "danger";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
};

function Button({
  variant = "primary",
  size = "medium",
  disabled,
  children,
  onClick
}: ButtonProps) {
  return (
    <button
      className={`button button-${variant} button-${size}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

**Scale considerations:**

- Semantic versioning.
- Backward compatibility.
- Accessibility.
- Theme support.
- Visual regression tests.
- Storybook documentation.
- Component ownership.
- Migration guides.
- Tree-shakeable packages.

Avoid building a design system that forces every component into one complicated API.

## **97. How would you optimize bundle delivery globally?**

For users across different countries, bundle delivery needs to account for latency, caching and network conditions.

**Architecture:**

```plaintext
User
  |
  v
CDN Edge Location
  |
  +----> HTML
  |
  +----> JS Chunks
  |
  +----> CSS
  |
  +----> Images
  |
  v
Origin Server
```

**Optimization:**

- Global CDN.
- Brotli or gzip compression.
- Long-lived immutable asset caching.
- Content-hashed filenames.
- Route-level splitting.
- Image optimization.
- Responsive image formats.
- Minification.
- Dependency reduction.
- HTTP/2 or HTTP/3.
- Preload critical resources selectively.

Example:

```http
Cache-Control: public, max-age=31536000, immutable
```

This is appropriate for versioned static assets with content hashes.

HTML generally needs a shorter or revalidation-based caching strategy so users receive current asset references.

## **98. Design frontend caching strategy for slow networks.**

Different types of data need different caching policies.

| Data            | Suggested strategy           |
| --------------- | ---------------------------- |
| Static JS/CSS   | Long-lived immutable cache   |
| Product catalog | Stale-while-revalidate       |
| User profile    | Short-lived cache            |
| Search results  | Query-keyed cache            |
| Payment status  | Authoritative server refresh |
| Images          | CDN + browser cache          |

**Example using TanStack Query:**

```javascript
const query = useQuery({
  queryKey: ["products", category],
  queryFn: () => fetchProducts(category),
  staleTime: 60_000,
  gcTime: 5 * 60_000,
});
```

`staleTime` determines how long data is considered fresh. `gcTime` controls how long inactive cached data remains before garbage collection.

**Slow-network optimizations:**

- Render cached content early.
- Retry transient failures carefully.
- Avoid duplicate requests.
- Use pagination.
- Use optimistic UI where safe.
- Show loading skeletons only when useful.
- Support cancellation.
- Handle partial failure.

**Important:** Cache policy must reflect data consistency requirements, especially for inventory, prices and financial information.

## **99. How would you architect micro-frontends without performance degradation?**

Micro-frontends split a large frontend into independently developed or deployed application areas.

Example:

```plaintext
Shell Application
      |
      +----> Header
      |
      +----> Product Microfrontend
      |
      +----> Cart Microfrontend
      |
      +----> Checkout Microfrontend
```

**Architecture choices:**

- Module Federation.
- Web Components.
- Iframes.
- Build-time integration.
- Runtime composition.

**Performance challenges:**

- Duplicate React versions.
- Duplicate dependencies.
- Multiple runtimes.
- Multiple network waterfalls.
- CSS conflicts.
- Shared state complexity.
- Independent deployment incompatibilities.

**Optimization:**

- Share compatible dependencies.
- Define clear ownership.
- Establish a shared design system.
- Avoid multiple independent copies of the same large library.
- Coordinate preloading.
- Keep the shell lightweight.
- Monitor each microfrontend independently.

**Senior takeaway:** Micro-frontends are an organizational and deployment strategy, not an automatic performance optimization. A modular monolith is often simpler when team boundaries don't justify the extra complexity.

## **100. Explain frontend monitoring architecture in production.**

Production monitoring should tell you whether users are experiencing problems and where those problems originate.

**Architecture:**

```plaintext

Browser Application
       |
       +----> Web Vitals
       |
       +----> JavaScript Errors
       |
       +----> API Latency
       |
       +----> User Interactions
       |
       +----> Resource Timing
                    |
                    v
             Telemetry SDK
                    |
                    v
              Collector
                    |
             +------+------+
             |             |
          Metrics        Traces
             |             |
             +------+------+
                    |
                    v
               Dashboard
                    |
                    v
                  Alerts

```

**Important metrics:**

| Metric            | Purpose                    |
| ----------------- | -------------------------- |
| LCP               | Loading experience         |
| INP               | Interaction responsiveness |
| CLS               | Visual stability           |
| JavaScript errors | Runtime reliability        |
| API p95/p99       | Backend latency            |
| Long tasks        | Main-thread blocking       |
| Route load time   | Navigation experience      |
| Memory trend      | Potential leaks            |

Use:

- Real User Monitoring (RUM).
- Error tracking.
- Distributed tracing.
- Release markers.
- Source maps with controlled access.
- Session-level correlation IDs.

Avoid capturing passwords, tokens, payment data or unnecessary personal information.

