# **Universal Frontend Architecture (UFA) — Senior Developer Deep Dive**

UFA is a useful way to think about frontend architecture because it separates **business capabilities, user intentions, business rules, infrastructure and framework-specific code**.

However, there are some important architectural corrections before treating it as a production architecture.

The biggest one: **the seven-part anatomy is a classification model, not a mandatory dependency chain.**

For example, Rules should not necessarily depend on Gateway, and Gateway should not necessarily depend on Memory. In a well-separated architecture, business rules should generally be independent of APIs, browser storage and framework state.

Let's examine UFA using a realistic React + TypeScript application with authentication, dashboard, orders and payments.

## **1. First, evaluate the seven principles**

| UFA principle           | Assessment             | Practical interpretation                                                                |
| ----------------------- | ---------------------- | --------------------------------------------------------------------------------------- |
| Single Responsibility   | Good                   | Modules should have clear responsibilities, not necessarily one responsibility per file |
| Inward Dependencies     | Good, with correction  | High-level business policies should not depend on low-level frameworks                  |
| Capability First        | Excellent              | Organize around business features                                                       |
| Intent Driven           | Excellent              | Model what the user wants to accomplish                                                 |
| Decoupled Communication | Useful, not absolute   | Use contracts and events where independent communication is valuable                    |
| Technology Agnostic     | Good                   | Keep business logic independent of React, Vue or Angular                                |
| Consistent by Design    | Good, with flexibility | Use a common pattern without forcing empty folders into every feature                   |

### **Important correction: dependency flow**

Your proposed flow is:

```plaintext
Interface → Intent → Rules → Gateway → Memory
```

This is not a good universal dependency rule.

Consider this example:

```plaintext
Payment Rules
    |
    v
Payment Gateway
    |
    v
Payment API
```

If payment rules depend directly on an HTTP gateway, your business logic becomes coupled to infrastructure.

A better dependency arrangement is:

```plaintext
                 Application / Intent
                         |
              ---------------------
              |                   |
          Domain Rules       Gateway Port
                                  ^
                                  |
                         HTTP Gateway Adapter
                                  |
                              API Server
```

The application layer coordinates use cases. The domain layer contains business policies. Infrastructure implements interfaces defined by the application or domain boundaries.

This is closer to Clean Architecture, Hexagonal Architecture and Ports and Adapters.

## **2. A better interpretation of the seven-part anatomy**

**1. Interface**

React components, pages, forms, hooks

**2. Intent / Application**

Use cases, commands, orchestration

**3. Rules / Domain**

Policies, calculations, invariants, validation

**Ports / Contracts**

Interfaces describing required external capabilities

**HTTP Adapter**

REST / GraphQL

**Storage Adapter**

Local / IndexedDB

**Event Adapter**

Event bus

Infrastructure implements the ports; the core does not import infrastructure implementations.

Where do Memory, Events and Assets fit?

- **Memory:** State management and persistence adapters. Not all state belongs in the same place.
- **Events:** Communication mechanism for meaningful domain or application events.
- **Assets:** Resources consumed by the interface or other relevant modules.
- **Gateway:** External adapters such as REST, GraphQL, WebSocket and browser APIs.

These are architectural concerns that interact with the core. They are not necessarily sequential steps.

## **3. Recommended React + TypeScript project structure**

Instead of enforcing seven folders in every feature, use a consistent structure with folders only when necessary.

```plaintext
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   ├── providers/
│   └── composition/
│
├── features/
│   ├── authentication/
│   │   ├── ui/
│   │   ├── application/
│   │   ├── domain/
│   │   ├── infrastructure/
│   │   ├── contracts/
│   │   └── index.ts
│   │
│   ├── orders/
│   │   ├── ui/
│   │   ├── application/
│   │   ├── domain/
│   │   ├── infrastructure/
│   │   ├── contracts/
│   │   └── index.ts
│   │
│   ├── payments/
│   │   ├── ui/
│   │   ├── application/
│   │   ├── domain/
│   │   ├── infrastructure/
│   │   ├── contracts/
│   │   └── index.ts
│   │
│   └── dashboard/
│       ├── ui/
│       ├── application/
│       ├── infrastructure/
│       └── index.ts
│
├── shared/
│   ├── ui/
│   ├── contracts/
│   ├── utils/
│   └── types/
│
├── platform/
│   ├── http/
│   ├── storage/
│   ├── logging/
│   ├── analytics/
│   └── config/
│
└── main.tsx
```

The important distinction:

- `features`: business capabilities.
- `app`: composition and application startup.
- `shared`: generic reusable functionality.
- `platform`: technical infrastructure adapters.

A small feature does not need all these folders. Introduce structure when it provides a meaningful boundary.

## **4. Build a real capability: Orders**

Let's implement an order-loading use case.

The goal is to make the business logic testable without React, Axios, Fetch or a specific state-management library.

### **A. Domain — Business rules**

`features/orders/domain/order.ts`

```typescript
export type OrderStatus = "pending" | "confirmed" | "cancelled";

export interface Order {
  id: string;
  total: number;
  status: OrderStatus;
}

export function canCancelOrder(order: Order): boolean {
  return order.status === "pending" || order.status === "confirmed";
}
```

The domain knows nothing about React or HTTP.

### **B. Application — Intent / Use case**

`features/orders/application/get-orders.ts`

```typescript
import type { Order } from "../domain/order";

export interface OrderRepository {
  getOrders(): Promise<Order[]>;
}

export function createGetOrders(repository: OrderRepository) {
  return async function getOrders(): Promise<Order[]> {
    const orders = await repository.getOrders();

    return orders;
  };
}
```

The use case depends on an abstraction, not a concrete HTTP implementation.

### **C. Infrastructure — Gateway implementation**

`features/orders/infrastructure/http-order-repository.ts`

```typescript
import type { Order } from "../domain/order";
import type { OrderRepository } from "../application/get-orders";

export class HttpOrderRepository implements OrderRepository {
  constructor(private readonly baseUrl: string) {}

  async getOrders(): Promise<Order[]> {
    const response = await fetch(`${this.baseUrl}/orders`);

    if (!response.ok) {
      throw new Error(`Failed to load orders: ${response.status}`);
    }

    const result = await response.json();

    return result.data;
  }
}
```

In a production system, also validate the external response against a runtime schema. TypeScript types do not validate network responses.

### **D. Composition — Connect the implementation**

`app/composition/orders.ts`

```typescript
import { createGetOrders } from "../../features/orders/application/get-orders";

import { HttpOrderRepository } from "../../features/orders/infrastructure/http-order-repository";

const repository = new HttpOrderRepository("/api");

export const getOrders = createGetOrders(repository);
```

This is the composition root: it chooses which concrete implementations satisfy the application's dependencies.

### **E. Interface — React UI**

`features/orders/ui/OrdersPage.tsx`

```typescript
import { useEffect, useState } from "react";
import { getOrders } from "../../../app/composition/orders";
import type { Order } from "../domain/order";

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getOrders()
      .then(result => {
        if (active) setOrders(result);
      })
      .catch(() => {
        if (active) {
          setError("Unable to load orders.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) return <p>Loading orders...</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <ul>
      {orders.map(order => (
        <li key={order.id}>
          {order.id} — {order.status}
        </li>
      ))}
    </ul>
  );
}
```

This is a simplified example. For production, you might use TanStack Query for caching, cancellation, retries and request deduplication.

Also, avoid having feature UI import directly from the application's composition root if that creates a dependency cycle. A cleaner approach is to inject the use case through a provider or pass it into the feature at the application boundary.

## **5. How should capabilities communicate?**

Your UFA says:

> No direct imports between capabilities. Communicate through events and contracts.

This is a useful default for independent capabilities, but it is too strict as a universal rule.

Consider this business flow:

```plaintext
User places an order
        |
        v
Order capability
        |
        v
OrderCreated event
        |
        v
Event dispatcher
        |
        +--------------------+
        |                    |
        v                    v
Payment capability     Notification capability
        |                    |
        v                    v
Process payment         Send notification
```

Example event contract:

```typescript
export interface OrderCreated {
  type: "order.created";
  orderId: string;
  customerId: string;
  occurredAt: string;
}
```

Publisher:

```typescript
eventBus.publish({
  type: "order.created",
  orderId: "order-101",
  customerId: "user-123",
  occurredAt: new Date().toISOString(),
});
```

Subscriber:

```typescript
eventBus.subscribe("order.created", async (event) => {
  await processPayment(event.orderId);
});
```

### **When to use events versus direct calls**

| Situation                              | Better choice                         |
| -------------------------------------- | ------------------------------------- |
| One use case needs an immediate result | Direct application-service call       |
| Notify multiple independent consumers  | Event                                 |
| Background processing                  | Queue or event                        |
| Cross-feature read requirement         | Explicit query contract               |
| Microfrontend communication            | Versioned events or shared contracts  |
| Distributed services                   | Message broker and integration events |

**Important distinction:** An in-memory frontend event bus is not a reliable distributed message broker.

For a payment workflow, publishing an event before a database transaction commits can cause consistency problems. Backend systems commonly use a transactional outbox to reliably publish events after the relevant database changes commit.

Also, events should represent meaningful facts, such as `order.created`, not implementation details such as `button.clicked`.

## **6. Shared Kernel — What belongs in shared?**

Your rule says something becomes shared when two or more capabilities use it.

That's a useful starting point, but reuse alone is not sufficient.

For example, two features might both need different versions of an address form. Extracting them into one generic component too early can create a component with dozens of feature-specific props.

A better rule is:

**Share stable, generic concepts with a clear common contract.**

| Candidate                | Shared?                              | Reason                               |
| ------------------------ | ------------------------------------ | ------------------------------------ |
| Button                   | Usually                              | Generic design-system primitive      |
| Modal                    | Usually                              | Generic interaction pattern          |
| Date formatting utility  | Usually                              | Reusable technical behavior          |
| Order cancellation rules | No                                   | Belongs to orders domain             |
| Payment validation       | No                                   | Belongs to payments domain           |
| User profile DTO         | Maybe                                | Depends on ownership and contract    |
| API client               | Usually platform                     | Technical infrastructure             |
| Authentication session   | Usually platform/application service | Used across capabilities             |
| Feature-specific table   | Usually no                           | Its behavior belongs to that feature |

A useful warning:

```plaintext
Feature A ──┐
            ├── Shared component
Feature B ──┘
```

If the shared component starts containing conditions like:

```typescript
if (feature === "orders") { ... }
if (feature === "payments") { ... }
```

it may be absorbing business responsibilities that should remain inside the respective features.

## **7. Cross-cutting concerns**

Authentication, authorization, logging, analytics, error handling and internationalization should be available consistently across the application.

But they do not all belong in one giant `core` module.

| Concern                | Suggested location                         |
| ---------------------- | ------------------------------------------ |
| Authentication session | Platform/application service               |
| Authorization policies | Domain/application boundaries              |
| Logging                | Platform                                   |
| Analytics              | Platform adapter + feature-specific events |
| Internationalization   | Shared/platform                            |
| Error reporting        | Platform                                   |
| Theme                  | Application/platform                       |
| Feature flags          | Platform service + application policies    |

For example, the authentication platform can expose the current session, while the orders capability still decides what permissions are required to cancel an order.

The backend must independently enforce authorization.

## **8. How to enforce UFA in a real codebase**

Architecture diagrams are useful, but enforceable rules are better.

### **Dependency restrictions**

For example:

```plaintext
domain:
  Cannot import React
  Cannot import Axios
  Cannot import platform

application:
  Cannot import UI
  Cannot import concrete infrastructure

infrastructure:
  Can implement application/domain contracts

ui:
  Can call application use cases

features:
  Cannot access another feature's internal files

app:
  Can compose feature implementations
```

Use tools such as:

- ESLint import restrictions.
- TypeScript project references.
- Dependency-cruiser.
- Nx module boundaries.
- Package-level exports.

An example ESLint restriction:

```javascript
{
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: ["../../payments/**"],
            message:
              "Do not import another feature's internals."
          }
        ]
      }
    ]
  }
}
```

This is illustrative: actual restrictions should be configured per feature and folder rather than applying one broad relative-path rule everywhere.

### **Testing strategy**

| Layer          | Test type   | Example                                   |
| -------------- | ----------- | ----------------------------------------- |
| Domain         | Unit        | Can a pending order be cancelled?         |
| Application    | Unit        | Does getOrders call the repository?       |
| Infrastructure | Integration | Does the HTTP adapter handle 401 and 500? |
| Interface      | Component   | Does the loading indicator appear?        |
| Feature        | Integration | Does the order page display API data?     |
| Application    | E2E         | Can the user place and view an order?     |
| Architecture   | Static      | Does domain import React?                 |

The greatest benefit is that business rules can be tested without rendering the application or mocking a browser.

## **9. Does UFA really work with every framework?**

The architectural principles can transfer across frameworks, but implementation details cannot always be shared.

| Technology | What can be reused           | What changes              |
| ---------- | ---------------------------- | ------------------------- |
| React      | Domain, use cases, contracts | Components, hooks         |
| Vue        | Domain, use cases, contracts | Components, composables   |
| Angular    | Domain, use cases, contracts | Components, DI, services  |
| Svelte     | Domain, use cases, contracts | Components, stores        |
| Flutter    | Domain, use cases, contracts | Widgets, state management |
| SwiftUI    | Domain, use cases, contracts | Views, observable state   |
| Blazor     | Domain, use cases, contracts | Razor components, .NET DI |

For example, a payment calculation rule can be framework-independent:

```typescript
export function calculateTotal(amount: number, taxRate: number): number {
  if (amount < 0 || taxRate < 0) {
    throw new Error("Invalid amount or tax rate");
  }

  return amount + amount * taxRate;
}
```

React, Vue or Angular can consume the same business rule.

However, sharing TypeScript source code between SwiftUI and Flutter isn't automatically possible. You would need an appropriate cross-platform language, shared service/API contract or separate implementations.

So the more accurate claim is:

**UFA is framework-independent at the architectural level, not necessarily at the code or runtime level.**

## **10. When should you use UFA?**

UFA-style architecture is especially useful when:

- Multiple teams own different business capabilities.
- Business rules are complex.
- Several external APIs or services are involved.
- Features need independent testing.
- The application has multiple interfaces or platforms.
- The codebase is expected to evolve over many years.

But don't overengineer a small application.

| Application                               | Recommended approach                                  |
| ----------------------------------------- | ----------------------------------------------------- |
| Small application                         | Simple feature-based structure                        |
| Medium application                        | Feature-based architecture + service boundaries       |
| Large enterprise application              | Clean/Hexagonal Architecture within capabilities      |
| Multiple independently deployed frontends | Consider microfrontends where justified               |
| Multiple platforms                        | Shared domain/contracts where technically appropriate |

**UFA does not automatically mean microfrontends.**

A modular monolith can follow these principles perfectly well. You don't need independent deployment, an event bus or a microfrontend framework just to achieve modularity.

## **11. Common architectural mistakes**

| Mistake                                 | Why it's problematic                            | Better approach                               |
| --------------------------------------- | ----------------------------------------------- | --------------------------------------------- |
| Every feature must have seven folders   | Empty abstractions add complexity               | Create folders when needed                    |
| Rules depend on HTTP APIs               | Business logic becomes infrastructure-dependent | Depend on ports                               |
| Every communication uses events         | Makes simple flows unnecessarily asynchronous   | Use direct application calls when appropriate |
| Everything goes into shared             | Creates a common dependency bottleneck          | Share stable abstractions                     |
| One global event bus handles everything | Hidden dependencies and debugging difficulty    | Use scoped, typed events                      |
| UI contains business calculations       | Difficult to reuse and test                     | Move rules into domain                        |
| Global state contains all data          | Creates unnecessary coupling                    | Separate server, local and persistent state   |
| Platform code imports feature internals | Reverses dependency direction                   | Use composition and public contracts          |
| Architecture is only documented         | Developers can accidentally violate it          | Enforce boundaries automatically              |

## **12. UFA versus other architectural approaches**

UFA is best understood as a set of architectural principles rather than a completely new architectural pattern.

| Architecture               | Main focus                        | Relationship to UFA               |
| -------------------------- | --------------------------------- | --------------------------------- |
| Feature-based architecture | Organize by features              | Capability-first organization     |
| Clean Architecture         | Dependency direction              | Inward dependencies               |
| Hexagonal Architecture     | Ports and adapters                | Gateway abstraction               |
| Domain-Driven Design       | Business domains and boundaries   | Capability ownership              |
| Modular Monolith           | Independent internal modules      | Feature isolation                 |
| Microfrontends             | Independent frontend applications | Can use UFA principles internally |

The combination is useful:

```plaintext
Domain-Driven Design
        +
Feature-Based Organization
        +
Clean Architecture
        +
Hexagonal Architecture
        |
        v
Modular Frontend Architecture
```

## **13. Final recommended UFA constitution**

I would revise your original seven laws into these practical rules:

1. **Organize by business capability**, not by technical file type alone.
2. **Keep business rules independent** of frameworks and infrastructure.
3. **Represent user intentions as use cases** with clear inputs and outputs.
4. **Depend on abstractions**, not concrete infrastructure implementations.
5. **Communicate through explicit contracts**, using events when loose coupling is valuable.
6. **Share only stable, genuinely generic functionality.**
7. **Keep framework and environment code at the outer boundary.**
8. **Enforce architectural boundaries through automated tooling.**
9. **Avoid unnecessary abstractions and empty folders.**
10. **Make each capability independently testable.**

## **14. Senior React interview questions**

These are the scenarios I'd use to validate whether someone really understands this architecture.

1. A payment feature needs information from the orders feature. Would you use a direct import, an event or a shared contract?
2. Your domain logic imports Axios. How would you refactor it?
3. Two features use the same table, but their business behavior differs. Should you create one shared table?
4. How would you enforce dependency boundaries using ESLint?
5. Where should TanStack Query belong: interface, application, memory or platform?
6. Should authentication be a feature or a platform service?
7. How do you handle an event published before a database transaction commits?
8. How do you prevent circular dependencies between capabilities?
9. How would you migrate a large existing React application into UFA incrementally?
10. How would you share business rules between React and Flutter?
11. What happens if a shared contract changes and five capabilities consume it?
12. How do you decide whether a capability should become a separate microfrontend?

**My recommendation:** Use UFA as an architectural decision-making framework, not a rigid folder-creation convention. Its strongest ideas are capability ownership, dependency inversion, explicit contracts and framework-independent business logic.

The goal is not to create more folders. The goal is to make changes predictable, isolate failures and keep business logic maintainable as the application grows.

# **UFA – 12 Senior-Level Architecture Scenario Answers**

These questions test whether UFA can work in a real enterprise application rather than just look good as a folder structure.

First, one important architectural principle:

**UFA should enforce dependency direction and business ownership, not blindly prohibit every cross-feature interaction.**

Events are useful, but not every interaction should be event-driven. Direct communication through a stable public contract can be appropriate when an immediate response is required.

## **1. A payment feature needs information from the orders feature. Would you use a direct import, an event or a shared contract?**

**Recommended: Shared contract for synchronous queries; events for asynchronous communication.**

Suppose Payment needs to verify an order before processing payment.

Avoid:

```typescript
// ❌ Payment directly imports Orders internals
import { getOrder } from "@/capabilities/orders/gateway/orderRepository";
```

This couples Payment to the internal implementation of Orders.

Instead, expose a public contract:

```typescript
// shared/contracts/order.contract.ts

export interface OrderSummary {
  orderId: string;
  customerId: string;
  amount: number;
  currency: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
}

export interface OrderQuery {
  getOrder(orderId: string): Promise<OrderSummary | null>;
}
```

Payment depends on the contract:

```typescript
// payments/intent/create-payment.ts

export function createPayment(orderQuery: OrderQuery) {
  return async (orderId: string) => {
    const order = await orderQuery.getOrder(orderId);

    if (!order || order.status !== "CONFIRMED") {
      throw new Error("Order is not payable");
    }

    return processPayment(order);
  };
}
```

For asynchronous communication:

```typescript
type OrderConfirmed = {
  type: "order.confirmed";
  orderId: string;
  customerId: string;
  occurredAt: string;
};
```

Payment can subscribe to `order.confirmed` if it needs to react to that business event.

| Requirement                      | Communication         |
| -------------------------------- | --------------------- |
| Need immediate order information | Public query contract |
| React to order confirmation      | Event                 |
| Share a data structure           | Shared contract       |
| Access internal repository       | Avoid                 |

**Senior insight:** Don't use events when the caller requires an immediate answer. Events introduce eventual consistency.

## **2. Your domain logic imports Axios. How would you refactor it?**

**Recommended: Dependency inversion using a gateway interface.**

Problem:

```typescript
// ❌ Domain logic knows Axios
import axios from "axios";

export async function getCustomer(id: string) {
  const response = await axios.get(`/customers/${id}`);
  return response.data;
}
```

Now your business logic depends on an HTTP library.

Refactor into three parts.

**A. Define an abstraction**

```typescript
// rules/customer.repository.ts

export interface CustomerRepository {
  getById(id: string): Promise<Customer | null>;
}
```

**B. Implement the gateway**

```typescript
// gateway/http-customer.repository.ts

import axios from "axios";

export class HttpCustomerRepository implements CustomerRepository {
  async getById(id: string) {
    const response = await axios.get(`/customers/${id}`);

    return response.data;
  }
}
```

**C. Inject the implementation**

```typescript
// intent/get-customer.ts

export function getCustomer(repository: CustomerRepository) {
  return (id: string) => repository.getById(id);
}
```

Composition:

```typescript
const customerRepository = new HttpCustomerRepository();

const loadCustomer = getCustomer(customerRepository);
```

Now Axios can be replaced with Fetch, GraphQL or a mock without modifying the business use case.

**Senior insight:** The important improvement isn't moving Axios into another folder. It is reversing the dependency so business logic depends on an abstraction.

## **3. Two features use the same table, but their business behavior differs. Should you create one shared table?**

**Recommended: Share the visual primitive, not the business behavior.**

For example:

- Orders: sortable order table with order-specific actions.
- Payments: payment reconciliation table with payment-specific actions.

Create a generic UI component:

```typescript
<DataTable
  columns={columns}
  rows={rows}
  onRowClick={handleRowClick}
/>
```

Orders owns its behavior:

```typescript
function OrdersTable() {
  return (
    <DataTable
      columns={orderColumns}
      rows={orders}
      onRowClick={openOrder}
    />
  );
}
```

Payments owns its behavior:

```typescript
function PaymentsTable() {
  return (
    <DataTable
      columns={paymentColumns}
      rows={payments}
      onRowClick={openPayment}
    />
  );
}
```

Suggested ownership:

```plaintext
shared/
  ui/
    DataTable/

capabilities/
  orders/
    interface/
      OrdersTable/
    intent/
    rules/

  payments/
    interface/
      PaymentsTable/
    intent/
    rules/
```

**Rule:** Reuse presentation and generic interaction mechanics. Keep feature-specific decisions inside their capabilities.

Don't build a massive shared table with dozens of business-specific flags.

## **4. How would you enforce dependency boundaries using ESLint?**

**Recommended: ESLint boundaries plus TypeScript path conventions.**

For example, install and configure `eslint-plugin-boundaries`.

Example configuration:

```javascript
// eslint.config.js

import boundaries from "eslint-plugin-boundaries";

export default [
  {
    plugins: {
      boundaries,
    },

    settings: {
      "boundaries/elements": [
        {
          type: "capability",
          pattern: "src/app/capabilities/*",
        },
        {
          type: "shared",
          pattern: "src/shared/**",
        },
        {
          type: "platform",
          pattern: "src/platform/**",
        },
      ],
    },

    rules: {
      "boundaries/element-types": [
        "error",
        {
          default: "disallow",
          rules: [
            {
              from: "capability",
              allow: ["shared", "platform"],
            },
          ],
        },
      ],
    },
  },
];
```

This is a starting point, not a complete UFA enforcement policy. You should also define finer-grained rules for imports within each capability and its public API.

Example:

```typescript
// ❌ Internal feature import
import { orderRepository } from "../orders/gateway/orderRepository";

// ✅ Public API import, if explicitly permitted
import type { OrderSummary } from "@/shared/contracts/order.contract";
```

Additional enforcement:

- TypeScript project references.
- Restricted import paths.
- Dependency graph checks.
- CI architecture tests.
- Circular dependency detection.

Useful tools include `dependency-cruiser` and `madge`.

**Senior insight:** A folder convention is documentation. An automated architecture test makes it enforceable.

## **5. Where should TanStack Query belong: interface, application, memory or platform?**

**Recommended: Platform adapter, with application-level abstractions where useful.**

TanStack Query is a technology for managing server state.

It provides:

- Query caching.
- Request deduplication.
- Refetching.
- Mutations.
- Cache invalidation.
- Retry policies.

It should not become your business domain.

A possible structure:

```plaintext
platform/
  query/
    query-client.ts
    query-provider.ts

capabilities/
  orders/
    interface/
      use-orders.ts
    intent/
      get-orders.ts
    gateway/
      orders-api.ts
```

Example:

```typescript
// gateway/orders-api.ts

export async function getOrders() {
  const response = await fetch("/api/orders");

  if (!response.ok) {
    throw new Error("Unable to load orders");
  }

  return response.json();
}
```

```typescript
// interface/use-orders.ts

import { useQuery } from "@tanstack/react-query";

export function useOrders() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: getOrders,
  });
}
```

Here, the React hook is a framework-specific adapter.

A stricter architecture can introduce an application-facing query abstraction, but avoid building unnecessary wrappers around every TanStack Query feature.

**Important distinction:**

| Concern               | Location                        |
| --------------------- | ------------------------------- |
| Business entities     | Rules                           |
| Business use cases    | Intent                          |
| HTTP API              | Gateway                         |
| TanStack Query client | Platform                        |
| React query hook      | Interface adapter               |
| Server-state cache    | Managed by query infrastructure |

TanStack Query is not a replacement for all application state. It primarily manages server state.

## **6. Should authentication be a feature or a platform service?**

**Recommended: Both, with different responsibilities.**

Authentication is a business capability, but token handling and browser integration are infrastructure concerns.

Separate them:

```plaintext
capabilities/
  authentication/
    interface/
    intent/
    rules/
    gateway/
    memory/
    events/

platform/
  auth/
    token-storage.ts
    session-client.ts
    auth-interceptor.ts
```

Authentication capability owns:

- Login use case.
- Logout use case.
- Registration.
- Session-expiry behavior.
- Authentication policies.

Platform owns:

- Cookie integration.
- HTTP interceptors.
- Secure storage adapter.
- Framework-specific session integration.

Example:

```typescript
export interface AuthGateway {
  login(credentials: Credentials): Promise<Session>;
  logout(): Promise<void>;
  getSession(): Promise<Session | null>;
}
```

The authentication capability uses this contract without depending on browser-specific APIs.

**Security reminder:** Authentication determines identity; authorization must still be enforced by the backend for every protected operation. Frontend route guards are not security boundaries.

## **7. How do you handle an event published before a database transaction commits?**

**Recommended: Transactional Outbox Pattern.**

This is one of the most important senior-level questions.

Problem:

```plaintext
1. Create order in database
2. Publish order.created event
3. Database transaction fails
```

Now subscribers have received an event for an order that does not exist.

The opposite failure is also possible: the database commits, but publishing the event fails.

Solution: Store the business change and event in the same database transaction.

```sql
BEGIN;

INSERT INTO orders (
  id,
  customer_id,
  status
)
VALUES (
  'order-123',
  'customer-1',
  'CREATED'
);

INSERT INTO outbox_events (
  id,
  event_type,
  aggregate_id,
  payload,
  published
)
VALUES (
  'event-123',
  'order.created',
  'order-123',
  '{"orderId":"order-123"}',
  FALSE
);

COMMIT;
```

A background worker publishes pending outbox events:

```plaintext
Database Transaction
       |
       +---- Insert Order
       |
       +---- Insert Outbox Event
       |
       v
     COMMIT
       |
       v
  Outbox Worker
       |
       v
  Message Broker
       |
       v
  Subscribers
```

The worker marks an event as published after successful broker publication.

However, publishing and updating the outbox row are not generally one atomic operation. A crash between those actions can cause duplicate publication.

Therefore:

- Give every event a unique ID.
- Make consumers idempotent.
- Track processed event IDs.
- Retry failed publications.
- Monitor outbox backlog.

**Senior insight:** The transactional outbox provides reliable event publication with at-least-once delivery, not automatic exactly-once processing.

## **8. How do you prevent circular dependencies between capabilities?**

**Recommended: Public contracts, dependency inversion and architecture checks.**

Problem:

```plaintext
Orders → Payments
Payments → Orders
```

Both capabilities depend on each other.

Instead, identify the business interaction.

For example:

```plaintext
Orders
   |
   v
OrderConfirmed Event
   |
   v
Event Bus
   |
   v
Payments
```

Or introduce a coordinating use case:

```plaintext
application/
  workflows/
    checkout-workflow.ts
```

The workflow coordinates both capabilities through public contracts.

Example:

```typescript
export async function checkout(
  orderService: OrderService,
  paymentService: PaymentService,
) {
  const order = await orderService.confirm();

  return paymentService.create(order.id);
}
```

The workflow owns orchestration. Orders and Payments do not need to import each other's internals.

Also enforce rules such as:

```plaintext
Capability A cannot import Capability B internals.

Capability B cannot import Capability A internals.

Both can depend on approved contracts.
```

**Senior insight:** If two capabilities constantly need each other's internal details, their boundaries may be wrong. Reconsider whether they are actually one capability or whether an orchestration layer is missing.

## **9. How would you migrate a large existing React application into UFA incrementally?**

**Recommended: Strangler migration pattern. Never rewrite the entire application at once.**

Suppose the existing application looks like:

```plaintext
src/
  components/
  pages/
  hooks/
  services/
  redux/
  utils/
```

A safer migration:

1. **Audit the existing application**

   Identify business capabilities, shared dependencies, circular imports and ownership.

2. **Define architecture rules**

   Establish capability boundaries, public APIs and dependency direction.

3. **Choose one low-risk capability**

   For example, notification preferences or profile settings.

4. **Create the seven-part anatomy where useful**

   Move UI, use cases, business rules, gateways, state, events and assets into their new ownership areas.

5. **Introduce compatibility adapters**

   Existing Redux, services and components can temporarily delegate to the new capability.

6. **Add automated boundary tests**

   Prevent new cross-feature dependencies.

7. **Migrate feature by feature**

   Prioritize high-change or high-risk areas based on business value.

8. **Remove legacy abstractions**

   Delete duplicate services and obsolete shared utilities only after consumers have migrated.

Example migration:

```plaintext
Phase 1
Legacy React Application
  |
  +---- New Authentication Capability

Phase 2
Legacy React Application
  |
  +---- Authentication
  +---- New Orders Capability

Phase 3
Legacy React Application
  |
  +---- Authentication
  +---- Orders
  +---- Payments

Final
UFA-Based Application
```

Measure progress through:

- Number of cross-capability imports.
- Circular dependency count.
- Test coverage of business rules.
- Deployment regression rate.
- Change lead time.

**Senior insight:** Migration should reduce risk continuously. A large rewrite temporarily increases risk.

## **10. How would you share business rules between React and Flutter?**

**Recommended: Share domain logic and contracts, not UI components.**

React and Flutter have different rendering technologies.

```plaintext
              Shared Domain
                   |
          +--------+--------+
          |                 |
        React             Flutter
          |                 |
     React UI           Flutter UI
          |                 |
     React Adapter      Dart Adapter
```

There are three practical strategies:

**Option A — Backend-owned business rules**

Best when rules must be centrally enforced.

Both clients call the same backend API:

```plaintext
React  ─────┐
            ├── Backend Business Rules
Flutter ────┘
```

**Option B — Language-independent contracts**

Use OpenAPI, JSON Schema or Protocol Buffers to define shared data contracts.

Generate TypeScript and Dart types/clients.

**Option C — Shared domain package**

For rules that genuinely must execute locally in both clients, consider:

- A language-neutral specification with separate implementations.
- A shared service.
- A carefully designed cross-platform runtime, if the operational tradeoffs justify it.

Do not assume a TypeScript package can be imported directly into a native Flutter application.

Example:

```typescript
// TypeScript implementation
export function calculateOrderTotal(amount: number, taxRate: number) {
  return amount + amount * taxRate;
}
```

Equivalent Dart implementation:

```dart
double calculateOrderTotal(
  double amount,
  double taxRate,
) {
  return amount + amount * taxRate;
}
```

Both should pass the same domain test cases.

**Senior insight:** Share the business specification and behavior. Share executable code only when the technology and runtime genuinely support it.

## **11. What happens if a shared contract changes and five capabilities consume it?**

**Recommended: Backward-compatible contract evolution.**

Suppose the existing contract is:

```typescript
interface Order {
  id: string;
  amount: number;
}
```

You need to introduce currency.

Avoid immediately making a breaking change:

```typescript
// ❌ Existing consumers may break
interface Order {
  id: string;
  amount: number;
  currency: Currency; // Newly required
}
```

Instead:

```typescript
interface Order {
  id: string;
  amount: number;
  currency?: string;
}
```

Migration:

```plaintext
Contract v1
    |
    v
Introduce Optional Field
    |
    v
Update Five Consumers
    |
    v
Monitor Compatibility
    |
    v
Make Field Required in v2
    |
    v
Remove v1
```

Important practices:

- Semantic versioning.
- Deprecation notices.
- Contract tests.
- Consumer-driven contract testing where appropriate.
- CI compatibility checks.
- Release notes.
- Versioned APIs for externally consumed contracts.

**Important:** TypeScript interfaces disappear at runtime. They do not validate incoming API responses. Use runtime schema validation, such as Zod, at external boundaries when appropriate.

A contract change should not silently alter business meaning.

## **12. How do you decide whether a capability should become a separate microfrontend?**

**Recommended: Microfrontends only when independent ownership and delivery justify the additional complexity.**

A capability does not automatically deserve its own microfrontend.

Consider these factors:

| Factor                      | Modular capability      | Microfrontend              |
| --------------------------- | ----------------------- | -------------------------- |
| Independent team            | Not required            | Strong reason              |
| Independent deployment      | Not required            | Strong reason              |
| Separate release lifecycle  | Not required            | Useful                     |
| Shared runtime              | Usually                 | Composition required       |
| Operational complexity      | Lower                   | Higher                     |
| Cross-feature communication | Local contracts/events  | Runtime contracts/events   |
| Testing                     | Application integration | Shell + remote integration |

Example:

A small application with four features:

```plaintext
React Application
  ├── Authentication
  ├── Dashboard
  ├── Orders
  └── Payments
```

These should usually remain modular capabilities in one application.

A large enterprise platform with independent teams:

```plaintext
Shell Application
  |
  +---- Authentication Remote
  |
  +---- Orders Remote
  |
  +---- Payments Remote
  |
  +---- Reporting Remote
```

Microfrontends might be justified if each team owns its own release and operational lifecycle.

Before adopting them, consider:

- Shared authentication and session management.
- React version compatibility.
- Shared dependencies.
- Routing ownership.
- Design-system consistency.
- Runtime failure isolation.
- Cross-remote communication.
- End-to-end testing.
- Performance and bundle duplication.

**Senior insight:** Microfrontends solve organizational and deployment problems. They are not automatically a solution to poor component organization.

# **Final architecture decision matrix**

Use this as a quick reference during interviews.

| Scenario                                      | Recommended solution           |
| --------------------------------------------- | ------------------------------ |
| Feature needs another feature's data          | Public contract                |
| Feature reacts to another feature's change    | Event                          |
| Business logic imports Axios                  | Dependency inversion           |
| Two features share UI                         | Generic shared component       |
| Two features have different business behavior | Keep behavior feature-owned    |
| Dependency boundaries                         | ESLint + architecture tests    |
| Server-state caching                          | TanStack Query adapter         |
| Authentication                                | Capability + platform services |
| Event/database consistency                    | Transactional Outbox           |
| Circular dependencies                         | Contracts + orchestration      |
| Existing app migration                        | Strangler pattern              |
| React + Flutter rules                         | Shared specification/contracts |
| Breaking contract changes                     | Versioning + compatibility     |
| Independent feature deployment                | Consider microfrontends        |

## **Five architectural corrections to your UFA principles**

Your UFA concept is useful, but I would refine five statements before treating it as an enterprise architecture standard.

1. **Every file has exactly one responsibility:** A useful design goal, not a literal requirement. Some small modules can reasonably contain closely related declarations.
2. **Dependencies only flow inward:** Define the dependency direction precisely. Infrastructure implementations can implement interfaces owned by the application/domain. The composition root wires them together.
3. **No direct imports between capabilities:** Avoid importing another capability's internals. Approved public contracts and APIs are reasonable exceptions.
4. **Events and contracts:** Events are not the only communication mechanism. Synchronous queries, function calls through public interfaces and workflow orchestration are also valid.
5. **Every capability has seven folders:** The seven-part anatomy should describe architectural responsibilities, not force empty folders into every feature. A simple capability may not need its own event bus, persistence or assets.

**My recommended UFA principle:**

> Organize code around business capabilities. Keep business rules independent of frameworks. Make dependencies explicit. Use contracts for collaboration and events for asynchronous communication. Enforce boundaries automatically.

That gives you an architecture that can evolve with React, Vue, Angular, Flutter or future technologies without pretending every technology has identical runtime capabilities.
