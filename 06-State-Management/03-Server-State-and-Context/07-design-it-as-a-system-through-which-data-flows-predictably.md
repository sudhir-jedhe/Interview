This is one of the most important principles in senior React architecture:

**Don't design your application as a collection of components. Design it as a system through which data flows predictably.**

Components are only the presentation layer. Good architecture defines:

- Where data originates.
- Who owns the data.
- How business rules are executed.
- How data changes.
- How changes reach the UI.
- How errors and asynchronous operations are handled.

Let's examine this from a senior React developer perspective.

# **1. The four architectural layers**

I would use these four layers as a starting point, with one important refinement: server-state caching should have a clearly defined owner rather than being duplicated across Redux, Context and API services.

**1. UI Layer**

Presentation

React components, screens, forms, tables and user interactions.

Example: CheckoutPage, ProductList, OrderCard

**2. State / Application Layer**

Orchestration

Custom hooks, feature workflows and client-state management.

Example: useCheckout, Redux, Zustand, TanStack Query

**3. Data / Service Layer**

Business operations

API clients, repositories, validation and domain operations.

Example: checkoutService, paymentService, userRepository

**4. Storage / Infrastructure Layer**

Backend database, browser storage, native storage and caches.

Example: PostgreSQL, IndexedDB, SecureStore, localStorage

Conceptual dependency flow: upper layers use lower-level capabilities through defined interfaces.

One important detail: the response travels back upward. The UI doesn't need to know how the database stores the information.

# **2. Real-world example: E-commerce checkout**

Let's implement a simplified checkout flow.

**User journey:**

1. User clicks Place Order.
2. UI invokes a checkout hook.
3. Hook calls the checkout service.
4. Service communicates with the backend.
5. Backend validates and creates the order.
6. Query cache is updated or invalidated.
7. UI displays the result.

User clicks Place OrderCheckoutPageuseCheckout HookCheckout ServiceHTTP API ClientBackend APIDatabaseOrder ResponseUpdate / Invalidate QueryCacheReact UI Re-render

# **3. Recommended feature-based folder structure**

Avoid organizing a large application only by technical file type.

For example, putting every component in `components/`, every hook in `hooks/`, and every service in `services/` makes feature ownership difficult to understand.

A feature-based structure is more cohesive.

```plaintext
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── providers/
│       ├── QueryProvider.tsx
│       └── StoreProvider.tsx
│
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   └── api/
│       └── httpClient.ts
│
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── store/
│   │   └── types/
│   │
│   ├── products/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── queries/
│   │   └── types/
│   │
│   └── checkout/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── queries/
│       └── types/
│
└── main.tsx
```

Benefits:

- Features have clear ownership.
- Teams can work independently.
- Feature-specific logic stays together.
- Shared code is extracted intentionally.
- Easier to test and maintain.

# **4. Practical React implementation**

Let's see how the layers communicate.

### **A. HTTP client**

```typescript
// shared/api/httpClient.ts

export async function apiRequest<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}
```

A production client should also handle authentication, request IDs, response parsing, timeouts and structured error information.

### **B. Service layer**

```typescript
// features/checkout/services/checkoutService.ts

import { apiRequest } from "@/shared/api/httpClient";

export async function createOrder(payload: CheckoutPayload) {
  return apiRequest<Order>("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}
```

The service owns the API operation, not the UI component.

### **C. Application hook**

```typescript
// features/checkout/hooks/useCheckout.ts

function useCheckout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOrder,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });
    },
  });
}
```

The hook integrates the service with React and manages mutation lifecycle.

### **D. UI component**

```typescript
function CheckoutPage() {
  const checkout = useCheckout();

  const handleCheckout = () => {
    checkout.mutate({
      productId: "P101",
      quantity: 2
    });
  };

  return (
    <section>
      <button
        disabled={checkout.isPending}
        onClick={handleCheckout}
      >
        {checkout.isPending
          ? "Processing..."
          : "Place Order"}
      </button>

      {checkout.isError && (
        <p>Unable to place order.</p>
      )}

      {checkout.isSuccess && (
        <p>Order placed successfully!</p>
      )}
    </section>
  );
}
```

Notice what the component doesn't do:

- It doesn't know the API endpoint.
- It doesn't construct HTTP requests.
- It doesn't manage cache invalidation.
- It doesn't contain checkout business rules.

It focuses on presentation and user interaction.

_Production note:_ Payment and order creation need server-side validation, idempotency keys and appropriate duplicate-submission protection. A button's disabled state alone is not sufficient.

# **5. Five common architecture mistakes — and how to fix them**

| Mistake                                               | Better architecture                   |
| ----------------------------------------------------- | ------------------------------------- |
| Business logic inside components                      | Extract domain/application operations |
| Multiple components fetch the same data independently | Shared server-state cache             |
| Redux and TanStack Query hold duplicate API data      | Establish one source of truth         |
| Components directly access localStorage everywhere    | Encapsulate storage behind a service  |
| Giant custom hooks contain everything                 | Split by cohesive responsibility      |

# **6. Important senior-level architecture decisions**

These are distinctions interviewers often expect senior developers to understand.

**1. Does every custom hook belong in the state layer?**

No. Hooks can encapsulate UI behavior, browser subscriptions, reusable stateful logic or server-state access. A custom hook is a React abstraction, not automatically an architectural layer.

**2. Should API calls always be inside Redux or Zustand?**

No. API transport belongs in a service/client. Server-state libraries such as TanStack Query manage caching, fetching and synchronization.

**3. Should components never contain business logic?**

Not exactly. Components can contain small presentation decisions and event handling. Complex domain rules, workflows and reusable business operations should be extracted.

**4. Does unidirectional data flow mean data only travels downward?**

No. State and props flow downward, while events and callbacks communicate user intent upward. Async results update state, triggering another render.

**5. Should localStorage be treated as the database?**

No. It is browser persistence, not a reliable source of truth for server-owned business data. It is also not appropriate for storing sensitive credentials.

# **7. Advanced scenarios for senior React interviews**

Try answering these without looking at the explanations.

**Senior React architecture assessment**

5/5 reviewed

**1. Three unrelated features independently fetch and update the same customer profile. What architectural problem exists?**

Hide explanation

Potential duplicated server-state ownership, requests and inconsistent cache data. Establish a shared query key and one server-state owner.

**2. A component contains validation, API calls, transformations, permission checks and rendering. How would you refactor it?**

Hide explanation

Separate presentation, form validation, domain rules, API services and application orchestration. Preserve behavior with tests and refactor incrementally.

**3. A background refetch updates the profile while a user is editing an unsaved form. What should happen?**

Hide explanation

Keep the form draft separate from server state. Define a conflict policy so background data doesn't silently overwrite dirty user input.

**4. Two API requests return in the wrong order. How do you prevent stale data from replacing newer data?**

Hide explanation

Use cancellation where appropriate, request identity or version checks, and a server-state library. Ensure only the current relevant result updates the UI.

**5. Your application has 50 features and five frontend teams. How do you prevent architecture from becoming tightly coupled?**

Hide explanation

Use feature ownership, explicit module boundaries, shared contracts, dependency rules, and documented public interfaces. Avoid unrestricted cross-feature imports.

## **Final takeaway**

A strong React architecture has clear ownership and predictable dependencies.

- **UI:** Displays data and captures interactions.
- **Application/state:** Coordinates workflows and state transitions.
- **Services/domain:** Implements API access and business operations.
- **Storage/infrastructure:** Persists and retrieves data.

One refinement to remember: these are conceptual boundaries, not mandatory folders or a rigid four-layer framework. The architecture should solve actual complexity without introducing unnecessary abstraction.

**Interview-ready statement:**

"I design React applications around data ownership and unidirectional data flow. Components handle presentation, application hooks coordinate workflows, services encapsulate external operations, and server-state libraries manage caching and synchronization. I enforce clear feature boundaries, avoid duplicated sources of truth, and keep dependencies explicit so the application remains testable and scalable."
