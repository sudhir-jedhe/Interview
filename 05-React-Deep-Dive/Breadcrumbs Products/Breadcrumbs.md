***Breadcrumbs.md***

Here is how you can update the **Breadcrumbs component** to dynamically resolve titles from an API or cache for dynamic routes like `/users/:id` or `/products/:id`.

We'll introduce an **async label resolver system** that matches route parameters, checks a local cache (to eliminate redundant network requests), and falls back to a skeleton/loading state while fetching.

---

### Extended `Breadcrumbs.jsx`

```jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Breadcrumbs.css';

export default function Breadcrumbs({ 
  customLabels = {}, 
  resolvers = {}, 
  maxItems = 4 
}) {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);
  const [asyncLabels, setAsyncLabels] = useState({});
  const [loadingSlugs, setLoadingSlugs] = useState({});

  // In-memory cache across re-renders
  const cache = useRef({});

  const pathnames = location.pathname.split('/').filter((x) => x);

  useEffect(() => {
    pathnames.forEach((slug, index) => {
      // Determine context (e.g. parent path segment name like "users" if slug is an ID)
      const parentSegment = index > 0 ? pathnames[index - 1] : null;
      
      // Match against resolver key (e.g. resolver for "users" or direct "users/:id")
      const resolver = resolvers[parentSegment] || resolvers[slug];

      if (resolver && !asyncLabels[slug] && !cache.current[slug]) {
        // Mark slug as loading
        setLoadingSlugs((prev) => ({ ...prev, [slug]: true }));

        // Trigger dynamic resolver fetch
        resolver(slug)
          .then((title) => {
            cache.current[slug] = title;
            setAsyncLabels((prev) => ({ ...prev, [slug]: title }));
          })
          .catch(() => {
            // Fallback gracefully on error
            setAsyncLabels((prev) => ({ ...prev, [slug]: slug }));
          })
          .finally(() => {
            setLoadingSlugs((prev) => ({ ...prev, [slug]: false }));
          });
      }
    });
  }, [location.pathname, resolvers]);

  if (pathnames.length === 0) return null;

  // Helper function to resolve crumb labels
  const formatCrumbName = (slug) => {
    if (loadingSlugs[slug]) return <span className="breadcrumbs-skeleton" aria-hidden="true" />;
    if (asyncLabels[slug]) return asyncLabels[slug];
    if (cache.current[slug]) return cache.current[slug];
    if (customLabels[slug]) return customLabels[slug];

    return decodeURIComponent(slug)
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (l) => l.toUpperCase());
  };

  const allCrumbs = pathnames.map((name, index) => {
    const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
    return {
      name,
      routeTo,
      label: formatCrumbName(name),
      isLast: index === pathnames.length - 1,
    };
  });

  let displayedCrumbs = allCrumbs;
  const shouldTruncate = allCrumbs.length > maxItems && !isExpanded;

  if (shouldTruncate) {
    const firstCrumb = allCrumbs[0];
    const tailCrumbs = allCrumbs.slice(allCrumbs.length - (maxItems - 2));
    displayedCrumbs = [firstCrumb, 'TRUNCATED', ...tailCrumbs];
  }

  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs-nav">
      <ol className="breadcrumbs-list">
        <li className="breadcrumbs-item">
          <Link to="/" className="breadcrumbs-link">Home</Link>
          <span className="breadcrumbs-separator" aria-hidden="true">/</span>
        </li>

        {displayedCrumbs.map((crumb) => {
          if (crumb === 'TRUNCATED') {
            return (
              <li key="truncated" className="breadcrumbs-item">
                <button 
                  onClick={() => setIsExpanded(true)} 
                  className="breadcrumbs-ellipsis"
                  aria-label="Show collapsed breadcrumbs"
                >
                  ...
                </button>
                <span className="breadcrumbs-separator" aria-hidden="true">/</span>
              </li>
            );
          }

          return (
            <li key={crumb.routeTo} className="breadcrumbs-item">
              {crumb.isLast ? (
                <span className="breadcrumbs-text current" aria-current="page">
                  {crumb.label}
                </span>
              ) : (
                <>
                  <Link to={crumb.routeTo} className="breadcrumbs-link">
                    {crumb.label}
                  </Link>
                  <span className="breadcrumbs-separator" aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

```

---

### `Breadcrumbs.css` Additions

Add a pulsing skeleton animation to handle the async resolution visual phase cleanly:

```css
.breadcrumbs-skeleton {
  display: inline-block;
  width: 60px;
  height: 14px;
  background-color: #e0e0e0;
  border-radius: 4px;
  animation: breadcrumb-pulse 1.2s infinite ease-in-out;
}

@keyframes breadcrumb-pulse {
  0% { opacity: 0.6; }
  50% { opacity: 1; }
  100% { opacity: 0.6; }
}

```

---

### How to Use the `resolvers` Prop

Pass a mapping object where keys represent parent routes (`users`, `products`, etc.) and values are async functions returning a string title:

```jsx
import React from 'react';
import Breadcrumbs from './Breadcrumbs';

// Example API fetch functions
const fetchUserName = async (userId) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
  const user = await res.json();
  return user.name; // e.g., "Leanne Graham"
};

const fetchProductName = async (productId) => {
  const res = await fetch(`/api/products/${productId}`);
  const product = await res.json();
  return product.title;
};

export default function AppLayout() {
  return (
    <Breadcrumbs
      customLabels={{
        users: "User Directory",
        products: "Product Catalog"
      }}
      resolvers={{
        // Key corresponds to parent path segment preceding dynamic :id
        users: fetchUserName,
        products: fetchProductName
      }}
    />
  );
}

```

*************************

# **Senior React Code Review: Dynamic Breadcrumbs with Async API Resolution**

Your implementation has a good foundation. It supports dynamic labels, custom labels, loading skeletons, and an in-memory cache.

However, I would **not use this exact implementation in production** without addressing several issues.

The biggest concern is that the current cache and asynchronous resolver logic can produce incorrect breadcrumb labels when users navigate quickly between routes.

## **1. What is good in your implementation?**

| Feature               | Review                              |
| --------------------- | ----------------------------------- |
| `useLocation()`       | Correct for detecting route changes |
| `useRef()` cache      | Good for avoiding re-renders        |
| Async resolvers       | Good extensibility                  |
| Loading skeleton      | Good user experience                |
| Custom labels         | Good configurability                |
| Breadcrumb truncation | Useful for deep routes              |
| Fallback labels       | Good error-handling intention       |

## **2. Critical issues to fix**

### **Issue 1: Cache key uses only the slug**

Current implementation:

```javascript
cache.current[slug] = title;
```

Consider:

```plaintext
/users/101
/users/102
```

Both routes contain the same slug key pattern, and the cache can return an incorrect title if it is not scoped properly.

Use a composite cache key:

```javascript
const cacheKey = `${parentSegment}:${slug}`;
```

For multi-tenant applications, include tenant identity as well.

### **Issue 2: Race condition during navigation**

Consider this sequence:

1. User opens `/users/101`.
2. API request for user 101 starts.
3. User navigates to `/users/102`.
4. API request for user 102 starts.
5. Response for user 102 arrives.
6. Response for user 101 arrives later.

The old response could update the wrong breadcrumb state.

Solutions:

- AbortController.
- Request identity.
- Route-specific cache keys.
- Ignore responses from obsolete requests.

### **Issue 3: Missing request deduplication**

If the same breadcrumb resolver executes repeatedly, multiple API requests may be triggered.

I would maintain an in-flight promise cache:

```javascript
const inFlight = new Map();
```

This allows multiple consumers to share the same request.

### **Issue 4: Missing TTL**

Your cache never expires.

For dynamic customer or product names, I would introduce a TTL:

```javascript
{
  value: "Leanne Graham",
  expiry: Date.now() + 5 * 60 * 1000
}
```

### **Issue 5: Stale loading state**

If an API request fails or a route changes, loading state must be managed carefully.

The current implementation also uses asynchronous state updates that may run after the component has unmounted.

### **Issue 6: Resolver lookup is too simplistic**

This line:

```javascript
const resolver = resolvers[parentSegment] || resolvers[slug];
```

Works for simple routes, but it becomes unreliable for nested routes.

For example:

```plaintext
/organizations/10/users/101
```

A route-aware resolver configuration is more scalable than guessing from the preceding URL segment.

## **3. Recommended architecture: Route-aware resolver + React Query**

For a large enterprise React application, I would prefer TanStack Query over manually managing `cache`, `loadingSlugs`, and `asyncLabels`.

Why?

- Built-in request deduplication.
- Cache expiration and garbage collection.
- Request cancellation support.
- Loading and error states.
- Shared cache across components.
- Query invalidation after entity updates.

### **Step 1: Define resolver configuration**

Keep resolver functions outside the component so their references remain stable.

```javascript
const breadcrumbResolvers = {
  users: async (id, { signal }) => {
    const response = await api.get(`/users/${id}`, { signal });
    return response.data.name;
  },

  products: async (id, { signal }) => {
    const response = await api.get(`/products/${id}`, { signal });
    return response.data.title;
  }
};
```

### **Step 2: Create a reusable async breadcrumb label**

```javascript
import { useQuery } from "@tanstack/react-query";

function AsyncBreadcrumbLabel({
  resource,
  id,
  resolver
}) {
  const { data, isPending, isError } = useQuery({
    queryKey: ["breadcrumb", resource, id],

    queryFn: ({ signal }) =>
      resolver(id, { signal }),

    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000
  });

  if (isPending) {
    return (
      <span
        className="breadcrumbs-skeleton"
        aria-hidden="true"
      />
    );
  }

  if (isError) {
    return id;
  }

  return data || id;
}
```

### **Step 3: Integrate with Breadcrumbs**

The important change is that only dynamic segments invoke resolvers.

```javascript
import React, { useState } from "react";
import {
  Link,
  useLocation
} from "react-router-dom";

function Breadcrumbs({
  customLabels = {},
  resolvers = {},
  maxItems = 4
}) {
  const location = useLocation();
  const [expanded, setExpanded] = useState(false);

  const pathnames = location.pathname
    .split("/")
    .filter(Boolean);

  if (!pathnames.length) return null;

  const allCrumbs = pathnames.map((slug, index) => {
    const parent = index > 0
      ? pathnames[index - 1]
      : null;

    const resolver = parent
      ? resolvers[parent]
      : null;

    const routeTo = "/" +
      pathnames.slice(0, index + 1).join("/");

    const customLabel = customLabels[slug];

    const label = resolver && index > 0
      ? (
          <AsyncBreadcrumbLabel
            resource={parent}
            id={slug}
            resolver={resolver}
          />
        )
      : customLabel || decodeURIComponent(slug)
          .replace(/-/g, " ")
          .replace(/\b\w/g, letter =>
            letter.toUpperCase()
          );

    return {
      routeTo,
      label,
      isLast: index === pathnames.length - 1
    };
  });

  const shouldTruncate =
    maxItems >= 3 &&
    allCrumbs.length > maxItems &&
    !expanded;

  const displayedCrumbs = shouldTruncate
    ? [
        allCrumbs[0],
        ...allCrumbs.slice(-(maxItems - 2))
      ]
    : allCrumbs;

  return (
    <nav aria-label="Breadcrumb">
      <ol className="breadcrumbs-list">
        <li>
          <Link to="/">Home</Link>
          <span aria-hidden="true"> / </span>
        </li>

        {displayedCrumbs.map((crumb, index) => (
          <li key={crumb.routeTo}>
            {crumb.isLast ? (
              <span aria-current="page">
                {crumb.label}
              </span>
            ) : (
              <>
                <Link to={crumb.routeTo}>
                  {crumb.label}
                </Link>
                <span aria-hidden="true"> / </span>
              </>
            )}
          </li>
        ))}

        {shouldTruncate && (
          <li>
            <button onClick={() => setExpanded(true)}>
              Show all
            </button>
          </li>
        )}
      </ol>
    </nav>
  );
}
```

This is a simplified integration for routes following the `parent/:id` pattern. For complex nested routes, I would use explicit route metadata rather than infer dynamic segments from URL positions.

Also, production code should safely handle malformed URL encoding and encode path segments when constructing links.

## **4. Important: Invalidate breadcrumb cache after updates**

Suppose a user changes their name from:

```plaintext
Leanne Graham
```

to:

```plaintext
Leanne Smith
```

The breadcrumb cache must be updated.

```javascript
queryClient.invalidateQueries({
  queryKey: ["breadcrumb", "users", "101"]
});
```

Or update it directly if the API returns the confirmed name:

```javascript
queryClient.setQueryData(
  ["breadcrumb", "users", "101"],
  "Leanne Smith"
);
```

This integrates breadcrumb labels with the same cache invalidation strategy used elsewhere in the application.

## **5. Senior-level interview observations**

| Topic              | Recommended solution                           |
| ------------------ | ---------------------------------------------- |
| Cache              | TanStack Query                                 |
| Cache identity     | Resource + entity ID + tenant where applicable |
| Expiration         | staleTime + gcTime                             |
| Duplicate requests | Query deduplication                            |
| Race conditions    | Query keys + cancellation                      |
| Loading UI         | Skeleton                                       |
| API failure        | Fallback to ID                                 |
| Entity update      | Targeted invalidation                          |
| Permissions        | Avoid displaying inaccessible entity names     |
| Complex routing    | Route metadata                                 |

**One additional banking consideration:** Breadcrumb labels can reveal customer names or other sensitive information. If permission to read that information is revoked, invalidate the corresponding query and ensure the resolver endpoint independently checks authorization.

## **Next senior React interview challenge**

**Scenario: Dynamic breadcrumbs in a Micro Frontend architecture**

Your banking application has three independently deployed micro frontends:

- Customer Management: `/customers/:customerId`
- Account Management: `/accounts/:accountId`
- Transaction Management: `/transactions/:transactionId`

The shell application owns the global breadcrumb component.

Each micro frontend owns its own routes and APIs.

**How would you design a centralized breadcrumb system that dynamically resolves labels without tightly coupling the shell to individual micro frontends?**

Consider route registration, metadata contracts, event communication, shared caching, lazy loading and handling a micro frontend being unavailable.

# **Senior React Interview: Centralized Breadcrumbs in Micro Frontend Architecture**

I would design a **Shell-owned Breadcrumb Service with a standardized metadata contract**.

The shell should own breadcrumb rendering, navigation, caching and error handling. Individual micro frontends should own route definitions and provide breadcrumb metadata and label-resolution capabilities.

The key principle is:

**The shell should know what a micro frontend exposes, not how that micro frontend implements it.**

## **1. High-level architecture**

**Application Shell**

Global routing · Breadcrumb UI · Breadcrumb service · Shared cache

Standardized breadcrumb contract

**Customer MFE**

Route metadata

Customer API

**Account MFE**

Route metadata

Account API

**Transaction MFE**

Route metadata

Transaction API

Each micro frontend independently owns its business logic and APIs.

The shell does not directly import internal components or API services from the micro frontends.

## **2. Define a standardized breadcrumb contract**

I would define a shared TypeScript interface.

```typescript
export interface BreadcrumbItem {
  id: string;
  label: string;
  href: string;
  resourceType?: string;
  resourceId?: string;
}

export interface BreadcrumbResolverContext {
  params: Record<string, string>;
  signal: AbortSignal;
}

export interface BreadcrumbRoute {
  id: string;
  pattern: string;
  resolve: (
    context: BreadcrumbResolverContext
  ) => Promise<BreadcrumbItem[]>;
}
```

Each micro frontend implements this contract.

The shell only consumes the returned breadcrumb items.

This avoids coupling the shell to individual business APIs.

## **3. Route registration**

Each micro frontend registers its breadcrumb capabilities with the shell.

For example, Customer Management:

```javascript
const customerBreadcrumbPlugin = {
  name: "customer-management",

  routes: [
    {
      id: "customer-detail",
      pattern: "/customers/:customerId",

      resolve: async ({ params, signal }) => {
        const response = await fetch(
          `/api/customers/${params.customerId}`,
          { signal }
        );

        if (!response.ok) {
          throw new Error("Customer unavailable");
        }

        const customer = await response.json();

        return [
          {
            id: "customers",
            label: "Customers",
            href: "/customers"
          },
          {
            id: `customer-${customer.id}`,
            label: customer.name,
            href: `/customers/${customer.id}`,
            resourceType: "customer",
            resourceId: customer.id
          }
        ];
      }
    }
  ]
};
```

Account and Transaction micro frontends implement the same contract.

The shell does not need to know whether a label comes from REST, GraphQL, local state or another internal service.

## **4. How should micro frontends register?**

There are two useful approaches.

**Approach A: Runtime registration**

When a micro frontend loads, it registers its breadcrumb plugin.

```javascript
const breadcrumbRegistry = new Map();

function registerBreadcrumbPlugin(plugin) {
  breadcrumbRegistry.set(
    plugin.name,
    plugin.routes
  );

  return () => {
    breadcrumbRegistry.delete(plugin.name);
  };
}
```

A micro frontend can register during initialization:

```javascript
registerBreadcrumbPlugin(
  customerBreadcrumbPlugin
);
```

Advantages:

- Independent deployment.
- Dynamic registration.
- Supports lazy-loaded micro frontends.
- Shell doesn't need internal implementation details.

**Approach B: Manifest-based registration**

Each micro frontend publishes a manifest:

```json
{
  "name": "customer-management",
  "version": "1.2.0",
  "routes": [
    {
      "id": "customer-detail",
      "pattern": "/customers/:customerId",
      "breadcrumbCapability": "customer-detail"
    }
  ]
}
```

The shell loads the manifest and discovers available route capabilities.

For a large enterprise application, I would combine both:

- Manifest for route discovery.
- Runtime registration for actual resolver implementation.

## **5. Event communication between shell and micro frontends**

I would use a small event contract instead of direct component communication.

For example:

```javascript
const breadcrumbEvents = new EventTarget();

export function publishBreadcrumbUpdate(detail) {
  breadcrumbEvents.dispatchEvent(
    new CustomEvent("breadcrumb:update", {
      detail
    })
  );
}
```

A micro frontend can notify the shell when its business data changes.

```javascript
publishBreadcrumbUpdate({
  resourceType: "customer",
  resourceId: "C101"
});
```

The shell listens:

```javascript
breadcrumbEvents.addEventListener(
  "breadcrumb:update",
  event => {
    const { resourceType, resourceId } =
      event.detail;

    queryClient.invalidateQueries({
      queryKey: [
        "breadcrumb",
        resourceType,
        resourceId
      ]
    });
  }
);
```

This allows independent micro frontends to notify the shell without knowing how its breadcrumb component works.

**Important:** An event is a notification mechanism, not a source of trusted authorization or business data. The shell should resolve or revalidate the label through an authorized source.

## **6. Shared caching strategy**

The shell owns a centralized TanStack Query cache.

I would use resource-specific keys:

```javascript
const breadcrumbKeys = {
  detail: (resourceType, resourceId, tenantId) => [
    "breadcrumb",
    tenantId,
    resourceType,
    resourceId
  ]
};
```

Example:

```javascript
useQuery({
  queryKey: breadcrumbKeys.detail(
    "customer",
    "C101",
    tenantId
  ),

  queryFn: ({ signal }) =>
    customerResolver("C101", { signal }),

  staleTime: 5 * 60 * 1000,
  gcTime: 10 * 60 * 1000
});
```

Benefits:

- Shared cache.
- Duplicate request prevention.
- TTL-like freshness control.
- Targeted invalidation.
- Request cancellation.
- Consistent labels across routes.

I would also clear or scope sensitive cached data by authenticated user and tenant.

## **7. Lazy loading**

A major requirement is that the shell should not load every micro frontend just to display breadcrumbs.

I would use lazy loading.

For example:

```javascript
const plugins = {
  customers: () =>
    import("customerMfe/breadcrumbPlugin"),

  accounts: () =>
    import("accountMfe/breadcrumbPlugin"),

  transactions: () =>
    import("transactionMfe/breadcrumbPlugin")
};
```

When the current route is:

```plaintext
/customers/C101
```

The shell loads only the customer breadcrumb capability.

It doesn't load the account or transaction resolver.

For large applications, the shell can discover which plugin owns a route from a manifest before loading its resolver.

## **8. What if a micro frontend is unavailable?**

This is an important resilience scenario.

Suppose the Customer MFE is unavailable.

The shell should not crash or block the entire page.

I would implement:

| Situation                | Behavior                                   |
| ------------------------ | ------------------------------------------ |
| MFE not loaded           | Use static route label                     |
| Resolver API unavailable | Show customer ID                           |
| Request loading          | Show skeleton                              |
| Permission denied        | Show safe fallback or hide sensitive label |
| Timeout                  | Show fallback and allow retry              |
| Invalid manifest         | Ignore plugin and report error             |

Example:

```javascript
async function resolveBreadcrumb(
  resolver,
  context,
  fallback
) {
  try {
    return await Promise.race([
      resolver(context),

      new Promise((_, reject) => {
        setTimeout(
          () => reject(new Error("Timeout")),
          3000
        );
      })
    ]);
  } catch {
    return fallback;
  }
}
```

For production, I would also clear the timeout when the resolver finishes and propagate cancellation using AbortController.

The fallback might be:

```plaintext
Home / Customers / C101
```

rather than a broken breadcrumb or blank page.

## **9. Recommended production architecture**

I would separate responsibilities into five modules:

| Module             | Responsibility                   |
| ------------------ | -------------------------------- |
| BreadcrumbRegistry | Register and discover MFE routes |
| BreadcrumbResolver | Resolve dynamic entity labels    |
| BreadcrumbCache    | Shared TanStack Query cache      |
| BreadcrumbEventBus | Cross-MFE notifications          |
| BreadcrumbRenderer | Global UI, loading and fallback  |

The shell owns these modules.

Each MFE provides:

- Route metadata.
- Resolver implementation.
- Resource update notifications.

### **End-to-end flow**

1. **User navigates to&#x20;**`/customers/C101`

   Shell identifies the route owner.
2. **Shell discovers Customer MFE**

   Uses registered route metadata or manifest.
3. **Customer resolver is loaded lazily**

   Only the required resolver is initialized.
4. **Shared cache is checked**

   Cache hit returns the existing label; cache miss triggers API resolution.
5. **Shell renders breadcrumbs**

   Displays loading, resolved label or fallback.
6. **MFE publishes data-change event**

   Shell invalidates only the affected breadcrumb cache entry.

## **10. Senior-level interview answer**

"I would build a shell-owned breadcrumb service using a standardized metadata contract. Each micro frontend would register its route patterns and asynchronous label resolver through a runtime registry, with manifests supporting route discovery.

The shell would own the global breadcrumb renderer, TanStack Query cache, error handling and fallback behavior. Micro frontends would own their business APIs and publish events when entity names or relevant metadata change.

I would lazy-load only the resolver required by the current route, use resource-specific cache keys, and invalidate affected entries through an event bus. If a micro frontend or API is unavailable, the shell would display a safe static fallback instead of failing the entire application.

This provides independent deployment, loose coupling, reusable caching and centralized navigation without making the shell dependent on individual micro frontend implementations."

## **Next senior-level challenge**

**Scenario: Two micro frontends update the same customer**

- Customer MFE updates the customer's name.
- Account MFE displays that customer's name in its account dashboard.
- Both use the shell's shared breadcrumb cache.
- Customer MFE successfully updates MongoDB.
- Its notification event is lost.
- Account MFE continues showing the old customer name.

**How would you guarantee eventual consistency across independently deployed micro frontends when events can be lost?**

Consider:

- Transactional outbox pattern.
- Event broker such as Kafka.
- Event versioning.
- Cache invalidation.
- Polling and reconciliation.
- Idempotent event consumers.

# **Senior React + Distributed Systems: Eventual Consistency Across Micro Frontends**

I would solve this using a **Transactional Outbox + Kafka + Versioned Cache + Reconciliation** architecture.

The most important principle is:

**Events should accelerate cache synchronization, but correctness must not depend on an event being delivered.**

Let's design it step by step.

## **1. Understand the problem**

Assume Customer MFE updates customer C101.

Initially:

```json
{
  "id": "C101",
  "name": "Rahul Sharma",
  "version": 10
}
```

Customer MFE updates the name:

```json
{
  "id": "C101",
  "name": "Rahul Mehta",
  "version": 11
}
```

MongoDB successfully commits the update, but the event notification is lost.

Now:

| Component              | Customer name | Version |
| ---------------------- | ------------- | ------- |
| MongoDB                | Rahul Mehta   | 11      |
| Customer MFE           | Rahul Mehta   | 11      |
| Account MFE cache      | Rahul Sharma  | 10      |
| Shell breadcrumb cache | Rahul Sharma  | 10      |

The database is correct, but other components have stale data.

We need a reliable mechanism to propagate changes.

## **2. Architecture**

**Customer MFE**

Update customer name

**Customer Service + MongoDB Transaction**

Update customer document and insert outbox event atomically

**Transactional Outbox**

Durable event waiting to be published

**Outbox Publisher → Kafka**

Retries publication until acknowledged

**Account MFE**

Invalidates customer cache

**Shell**

Invalidates breadcrumb cache

Periodic reconciliation repairs any missed or delayed updates.

## **3. Transactional Outbox Pattern**

This is the most important backend solution.

A common mistake is:

```javascript
await Customer.updateOne(
  { _id: customerId },
  { $set: { name: newName } }
);

await kafkaProducer.send({
  topic: "customer.updated",
  messages: [{ value: JSON.stringify(event) }]
});
```

What happens if MongoDB commits successfully but Kafka is unavailable?

The customer name changes, but the event is never published.

Instead, save the customer update and event in the same MongoDB transaction.

### **Customer update**

```javascript
await session.withTransaction(async () => {
  const customer = await Customer.findOneAndUpdate(
    {
      _id: customerId,
      version: expectedVersion
    },
    {
      $set: { name: newName },
      $inc: { version: 1 }
    },
    {
      new: true,
      session,
      runValidators: true
    }
  );

  if (!customer) {
    throw new Error("VERSION_CONFLICT");
  }

  await Outbox.create(
    [{
      eventId: crypto.randomUUID(),
      eventType: "CUSTOMER_UPDATED",
      aggregateId: customerId,
      aggregateVersion: customer.version,
      payload: {
        customerId,
        name: customer.name,
        version: customer.version
      },
      status: "PENDING"
    }],
    { session }
  );
});
```

Now both operations succeed or fail together:

- Customer update committed → outbox event committed.
- Customer update rolled back → outbox event rolled back.

The outbox publisher reads pending records and publishes them to Kafka.

**Important:** Kafka publication and MongoDB transaction are not one atomic transaction. The publisher may crash after publishing but before marking an event as published. Therefore, duplicate publication is expected and consumers must be idempotent.

## **4. Kafka event structure and versioning**

I would publish an event containing a unique event ID and aggregate version.

```json
{
  "eventId": "evt-1001",
  "eventType": "CUSTOMER_UPDATED",
  "aggregateId": "C101",
  "aggregateVersion": 11,
  "occurredAt": "2026-12-27T10:30:00Z",
  "payload": {
    "customerId": "C101",
    "name": "Rahul Mehta"
  }
}
```

Kafka topic:

```plaintext
customer.events
```

Kafka message key:

```plaintext
C101
```

Using the customer ID as the message key keeps events for that customer in the same partition, preserving partition order.

However, Kafka ordering alone does not guarantee that every consumer's cache is current. Consumers still need version checks and recovery.

## **5. Idempotent event consumers**

Kafka generally provides at-least-once delivery in common consumer configurations.

That means the same event can arrive multiple times.

For example:

```plaintext
Event 11 → delivered
Event 11 → delivered again
Event 12 → delivered
```

We must avoid applying duplicate updates.

Consumer logic:

```javascript
async function handleCustomerUpdated(event) {
  const current = await CustomerCache.findOne({
    customerId: event.aggregateId
  });

  if (
    current &&
    current.version >= event.aggregateVersion
  ) {
    return;
  }

  await CustomerCache.updateOne(
    {
      customerId: event.aggregateId,
      version: { $lt: event.aggregateVersion }
    },
    {
      $set: {
        name: event.payload.name,
        version: event.aggregateVersion
      }
    }
  );
}
```

For a real implementation, handle a missing cache entry separately with an atomic upsert or insert-if-absent operation.

For reliable processing, persist the consumer's processed event ID or version in the same transaction as its database projection update.

The consumer should be safe if an event is processed more than once.

## **6. Cache invalidation in React**

Now let's move to the frontend.

The shell owns the shared TanStack Query cache.

Both Customer MFE and Account MFE use the same query key convention.

```javascript
export const customerKeys = {
  detail: (tenantId, customerId) => [
    "customers",
    tenantId,
    "detail",
    customerId
  ]
};
```

When an event arrives, the shell invalidates the customer query.

```javascript
function handleCustomerUpdated(event) {
  queryClient.invalidateQueries({
    queryKey: customerKeys.detail(
      tenantId,
      event.aggregateId
    )
  });
}
```

Components using that query can refetch the latest customer data.

For the breadcrumb:

```javascript
queryClient.invalidateQueries({
  queryKey: [
    "breadcrumb",
    tenantId,
    "customer",
    event.aggregateId
  ]
});
```

This ensures both the account dashboard and breadcrumb can refresh.

### **Important architectural distinction**

A shared JavaScript query cache works only when the micro frontends actually share the same QueryClient instance and compatible query-key conventions.

If micro frontends run in separate JavaScript runtimes, browsers, or tabs, invalidation must be communicated across those boundaries using an event bridge, BroadcastChannel, or server-pushed notification.

## **7. What if the event is lost again?**

This is where many senior-level answers are incomplete.

Transactional Outbox protects against losing the event between the database commit and event publication.

However, other failure points remain:

- Kafka consumer is offline.
- Consumer crashes during processing.
- Consumer has a bug.
- Cache invalidation notification is missed.
- Browser tab remains disconnected.
- A micro frontend is temporarily unavailable.

I would introduce three recovery mechanisms.

### **A. Consumer retry**

Retry transient failures with bounded exponential backoff and jitter.

After repeated failures, route the event to a dead-letter topic for investigation and controlled replay.

Do not acknowledge the message as successfully processed before its durable processing completes.

### **B. Reconciliation job**

Periodically compare the cache projection version with the authoritative customer version.

For example:

```plaintext
MongoDB customer version: 11
Account projection version: 10
```

The reconciliation worker detects the mismatch and repairs the projection.

A useful strategy is to periodically scan records updated since a checkpoint, rather than scanning the entire customer collection every time.

### **C. Frontend revalidation**

The frontend should also revalidate data:

- When a tab becomes visible.
- When a user reconnects.
- When a dashboard is reopened.
- At an appropriate background refresh interval.

Example:

```javascript
useQuery({
  queryKey: customerKeys.detail(
    tenantId,
    customerId
  ),
  queryFn: fetchCustomer,

  refetchOnWindowFocus: true,
  refetchOnReconnect: true,

  staleTime: 30_000
});
```

This is a recovery mechanism, not a replacement for reliable event delivery.

## **8. Handle out-of-order events**

Suppose Kafka or a retry mechanism results in:

```plaintext
Version 11 → Rahul Mehta
Version 12 → Rahul Patil
Version 11 → Rahul Mehta (delayed duplicate)
```

The consumer must never overwrite version 12 with version 11.

Use monotonic version comparison:

```javascript
if (incoming.version > current.version) {
  updateCache(incoming);
}
```

The same principle applies in React:

```javascript
queryClient.setQueryData(
  customerKeys.detail(tenantId, customerId),
  current => {
    if (!current) return incoming;

    if (incoming.version <= current.version) {
      return current;
    }

    return incoming;
  }
);
```

For partial events, be careful: a newer event containing only one changed field must not replace an entire customer object with incomplete data. Either merge versioned patches correctly or refetch the authoritative entity.

## **9. Failure-handling matrix**

| Failure                            | Recovery                                |
| ---------------------------------- | --------------------------------------- |
| MongoDB commits, publisher crashes | Outbox retries                          |
| Kafka publishes duplicate          | Idempotent consumer                     |
| Consumer goes offline              | Kafka retains messages within retention |
| Consumer processing fails          | Retry / dead-letter topic               |
| Event arrives out of order         | Version comparison                      |
| Browser misses notification        | Focus/reconnect refetch                 |
| Cache remains stale                | Reconciliation job                      |
| MFE unavailable                    | Refetch when it becomes available       |

## **10. Final production architecture**

I would assign clear ownership:

| Component             | Responsibility                                 |
| --------------------- | ---------------------------------------------- |
| Customer Service      | Source of truth for customer data              |
| Transactional Outbox  | Durable event recording                        |
| Kafka                 | Event distribution                             |
| Account Service       | Account-specific read model                    |
| Shell                 | Shared breadcrumb cache and UI synchronization |
| Reconciliation Worker | Detect and repair inconsistencies              |
| React Query           | Frontend server-state cache                    |

One important distinction: **MongoDB remains the source of truth. Kafka and frontend caches are propagation mechanisms, not authoritative customer records.**

## **Interview-ready answer**

"I would use the transactional outbox pattern to guarantee that every committed customer update has a durable corresponding event. An outbox publisher would deliver these events to Kafka, using the customer ID as the partition key.

Each event would include a unique event ID and monotonically increasing aggregate version. Consumers would process events idempotently and reject older versions. Account MFE and the shell would invalidate their respective TanStack Query cache entries when customer updates arrive.

Because event delivery and browser notifications can still be delayed or missed, I would add consumer retries, dead-letter handling, periodic reconciliation and frontend revalidation on reconnect or tab focus.

This provides eventual consistency without tightly coupling micro frontends. It does not promise instantaneous consistency, so sensitive operations must always validate against authoritative backend data."

## **Next challenge: The harder distributed-systems problem**

**Scenario: Out-of-order customer updates with concurrent writes**

Two employees update the same customer:

1. Employee A changes the name.
2. Employee B changes the address.
3. Both updates commit successfully.
4. Kafka delivers the events out of order.
5. Account MFE receives version 12 before version 11.
6. Version 11 contains the name change, while version 12 contains the address change.

**How would you prevent losing the name update when version 12 arrives first?**

Consider:

- Optimistic concurrency control.
- Full snapshots vs partial domain events.
- Aggregate versioning.
- Event replay.
- Read-model reconstruction.
- MongoDB atomic updates.
