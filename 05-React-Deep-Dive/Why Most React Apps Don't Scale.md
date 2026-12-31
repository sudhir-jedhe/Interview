Feature-based architecture is one of the most useful approaches for scaling a React application, especially when multiple developers and teams work on the same codebase.

However, one important senior-level clarification:

**Organizing code by feature reduces coupling only when you also enforce module boundaries and ownership.** Simply moving files into feature folders doesn't automatically create good architecture.

Let's understand how to design this for a production React application.

# **1. Traditional vs feature-based architecture**

**Type-based structure**

Organized by technical responsibility

```plaintext
src/
├── components/
├── hooks/
├── services/
├── utils/
└── screens/
```

Can become scattered

**Feature-based structure**

Organized by business capability

```plaintext
src/
├── features/
│   ├── auth/
│   ├── users/
│   └── orders/
└── shared/
```

Feature cohesion

In a type-based structure, finding everything related to checkout might require navigating five different folders.

In a feature-based structure, checkout-related code is grouped together.

# **2. Recommended production folder structure**

For a larger React + TypeScript application, I would use:

```plaintext
src/
│
├── app/
│   ├── providers/
│   ├── router/
│   ├── store/
│   └── config/
│
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── queries/
│   │   ├── store/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── tests/
│   │   └── index.ts
│   │
│   ├── users/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── queries/
│   │   ├── types/
│   │   └── index.ts
│   │
│   ├── payments/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── queries/
│   │   ├── types/
│   │   └── index.ts
│   │
│   └── notifications/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── queries/
│       └── index.ts
│
├── shared/
│   ├── ui/
│   ├── hooks/
│   ├── api/
│   ├── utils/
│   ├── types/
│   └── constants/
│
└── main.tsx
```

**Important:** Don't create every possible folder inside every feature. Create `queries`, `store`, `tests`, etc. only when the feature actually needs them.

# **3. Most important: Define dependency rules**

This is where feature-based architecture becomes a real architecture rather than just a folder structure.

Recommended dependency direction:

App / Composition RootAuth FeatureUsers FeaturePayments FeatureNotifications FeatureShared Modules

Rules:

1. Features can use shared utilities and UI components.
2. Features should not directly access another feature's internal files.
3. Cross-feature communication should happen through explicit public APIs or application-level orchestration.
4. Shared modules should not import feature-specific modules.
5. Avoid circular dependencies.

For example:

**Allowed**

```typescript
import { Button } from "@/shared/ui/Button";
import { useAuth } from "@/features/auth";
```

**Avoid**

```typescript
import { LoginForm } from "@/features/auth/components/internal/LoginForm";
```

Other features should use the public interface exposed by the auth feature.

# **4. Practical example: Payments feature**

Imagine you are building an application with authentication, users, payments and notifications.

The payments feature could look like this:

```plaintext
features/
└── payments/
    ├── components/
    │   ├── PaymentForm.tsx
    │   ├── PaymentHistory.tsx
    │   └── PaymentStatus.tsx
    │
    ├── hooks/
    │   └── usePayment.ts
    │
    ├── services/
    │   └── paymentService.ts
    │
    ├── queries/
    │   └── paymentQueries.ts
    │
    ├── types/
    │   └── payment.types.ts
    │
    ├── utils/
    │   └── paymentValidation.ts
    │
    └── index.ts
```

### **A. Types**

```typescript
// types/payment.types.ts

export interface PaymentPayload {
  amount: number;
  currency: string;
  orderId: string;
}

export interface Payment {
  id: string;
  amount: number;
  status: "pending" | "success" | "failed";
}
```

### **B. Service**

```typescript
// services/paymentService.ts

export async function createPayment(payload: PaymentPayload): Promise<Payment> {
  return api.post("/payments", payload);
}
```

### **C. Hook**

```typescript
// hooks/usePayment.ts

export function usePayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPayment,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["payments"],
      });
    },
  });
}
```

### **D. Component**

```typescript
// components/PaymentForm.tsx

export function PaymentForm() {
  const payment = usePayment();

  const handleSubmit = (payload: PaymentPayload) => {
    payment.mutate(payload);
  };

  return (
    <form>
      {/* Form fields */}

      <button disabled={payment.isPending}>
        Pay Now
      </button>
    </form>
  );
}
```

### **E. Public API**

```typescript
// features/payments/index.ts

export { PaymentForm } from "./components/PaymentForm";

export { usePayment } from "./hooks/usePayment";

export type { Payment, PaymentPayload } from "./types/payment.types";
```

Other features can now consume the supported payment functionality without depending on its internal file structure.

# **5. How should different features communicate?**

This is a common senior-level architecture question.

Consider this workflow:

**User completes a payment → Order is updated → Notification is generated.**

There are multiple ways to coordinate this.

| Approach                        | When to use                                             |
| ------------------------------- | ------------------------------------------------------- |
| Shared query cache              | Multiple features need the same server data             |
| Application-level orchestration | One user workflow coordinates multiple features         |
| Backend events                  | Server-side processes react to domain events            |
| Event bus                       | Decoupled client-side communication is genuinely needed |
| Public feature API              | One feature exposes reusable functionality              |

For example, don't let the payment component directly modify internal notification state.

Instead, let an application-level workflow coordinate the operations:

```typescript
async function completeCheckout(payload) {
  const payment = await paymentService.create(payload);

  await orderService.confirm(payment.id);

  return payment;
}
```

The backend should remain responsible for authoritative payment processing and order confirmation. In a real payment system, these operations need appropriate transaction, idempotency and failure-handling guarantees.

# **6. Five mistakes that still make feature-based apps difficult to scale**

| Mistake                                              | Better solution                           |
| ---------------------------------------------------- | ----------------------------------------- |
| Every feature imports everything from other features | Enforce public APIs                       |
| Shared folder becomes a dumping ground               | Promote code only when genuinely reusable |
| Huge feature folders                                 | Split by business subdomain or capability |
| Circular imports                                     | Define dependency direction               |
| One giant global store                               | Keep state with its actual owner          |

Another important point: avoid creating a separate abstraction for every API request. Architecture should reduce complexity, not multiply files without a meaningful benefit.

# **7. How to migrate an existing application**

Don't rewrite the entire application just to introduce feature-based architecture.

Use incremental migration.

1. **Identify business domains**

   List the application's main capabilities: authentication, users, payments, orders and notifications.

2. **Choose one feature**

   Start with a relatively isolated feature such as notifications.

3. **Move related code together**

   Move its components, hooks, services, types and tests.

4. **Define public exports**

   Create an index file and replace external imports with supported public APIs.

5. **Add dependency rules**

   Prevent internal cross-feature imports and circular dependencies.

6. **Test and repeat**

   Run existing tests, integration tests and type checks before migrating the next feature.

# **8. Senior-level interview scenarios**

These are useful questions to practise.

**Architecture interview practice**

**1. Feature A directly imports five internal files from Feature B. What problem does this create?**

Hide answer

Tight coupling. Changes to B's internal implementation can break A. Expose a small public API and make A depend on that contract.

**2. Two features need the same date-formatting utility. Where should it live?**

Hide answer

In shared utilities, provided it is genuinely generic and independent of either feature.

**3. Your shared folder contains 200 files. What would you investigate?**

Hide answer

Whether feature-specific code was incorrectly promoted to shared, whether shared modules have clear ownership, and whether domain boundaries need refinement.

**4. Can two features share a TanStack Query cache?**

Hide answer

Yes. They can consume the same server resource through a shared QueryClient and consistent query keys, without copying the data into separate stores.

**5. How do you prevent a feature from importing another feature's internal implementation?**

Hide answer

Use public entry points, TypeScript path conventions and automated dependency-boundary rules in linting or architecture tests.

# **9. Production architecture checklist**

- Business-feature-based organization.
- Clear ownership of each feature.
- Public APIs for cross-feature usage.
- No circular dependencies.
- Shared components are genuinely reusable.
- Server state has a clear source of truth.
- Business logic is separated from presentation.
- Unit and integration tests are colocated or clearly discoverable.
- Feature-level code can be changed independently.
- Automated dependency-boundary checks.

## **Final senior React interview answer**

"I prefer feature-based architecture because it groups code around business capabilities rather than technical file types. Each feature owns its components, hooks, services, types and tests. I establish explicit public interfaces between features, keep genuinely reusable functionality in shared modules, and enforce dependency boundaries to prevent circular dependencies and tight coupling. This improves code ownership, testability, parallel development and long-term maintainability."

**The most important distinction:**

- Folder structure tells you where code lives.
- Feature architecture tells you who owns the code.
- Dependency rules tell you how different parts of the application are allowed to communicate.

That third point is what makes the architecture scalable.
