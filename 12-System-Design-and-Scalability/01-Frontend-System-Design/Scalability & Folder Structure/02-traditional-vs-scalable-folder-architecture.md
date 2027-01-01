# Traditional vs. Scalable Folder Architecture

In front-end system design, scalability is defined by **how gracefully an application codebase handles growth in three dimensions**:

1. **Feature Scale:** Adding new features without causing regression bugs or cognitive overload.
2. **Team Scale:** Enabling 10+ engineers to work in the same repository without merge conflicts or overlapping file ownership.
3. **Domain Scale:** Refactoring, replacing, or decoupling domains without destroying shared UI dependencies.

---

## 1. Traditional vs. Scalable Folder Architecture

### The Anti-Pattern: Technical Type Grouping (By Layer)

In early-stage projects, developers organize files by file type (`/components`, `/hooks`, `/pages`). This works for small apps but breaks down rapidly as teams grow.

```text
/src  ❌ DO NOT DO THIS FOR LARGE APPS
  /components
    Header.tsx
    UserAvatar.tsx
    CartModal.tsx
    CheckoutForm.tsx
  /hooks
    useUser.ts
    useCart.ts
  /services
    userService.ts
    cartService.ts

```

* **The Problem:** High coupling, poor discoverability, and high cognitive overhead. To change a single feature (e.g., "Shopping Cart"), an engineer must navigate 5 distant folders. Deleting a feature requires manually hunting down abandoned files scattered across the codebase.

---

### The Modern Standard: Domain-Driven (Feature-Based) Architecture

Modular, domain-driven design co-locates everything a feature needs—UI, hooks, state, types, and tests—within an isolated domain directory.

```js
/src
  /app                     --> Global Routing, Providers, Entry Layouts
  /assets                  --> Static media, global fonts
  /components              --> Pure Design System (Shared UI Atoms: Button, Modal)
  /config                  --> Global Constants, Environment Enums
  /features                --> DOMAIN MODULES (Enclosed Business Logic)
    /auth                  --> Feature Domain 1: Authentication
    /checkout              --> Feature Domain 2: Checkout System
      /api                 --> API endpoints & TanStack Query hooks
      /components          --> UI components exclusive to Checkout
      /hooks               --> Domain hooks (e.g., useCheckoutCalculator)
      /types               --> TypeScript interfaces for Checkout
      /utils               --> Math/Format helpers exclusive to Checkout
      index.ts             --> Public API Gateway (Barrel Export)
  /hooks                   --> Truly global hooks (e.g., useMediaQuery, useWindowSize)
  /lib                     --> Initialized 3rd-party clients (Axios, Supabase, Firebase)
  /stores                  --> Global State Stores (Zustand/Redux)
  /types                   --> Cross-cutting global TypeScript declarations
  /utils                   --> Pure global utility functions (formatting, validation)

```

---

## 2. Enforcement Rules for Feature Isolation

To prevent feature folders from becoming an unmaintainable "spaghetti dependency web", enforce strict encapsulation rules:

### Rule 1: The Public API Gateway (`index.ts`)

Each feature module must expose a strict public API surface via an `index.ts` file. External files **must never reach inside a feature's internal folders**.

```typescript
// /features/checkout/index.ts (The Gateway)

// ✅ Explicitly export ONLY what other features are allowed to use
export { CheckoutButton } from './components/CheckoutButton';
export { useCartStore } from './stores/useCartStore';
export type { CartItem } from './types';

// Do NOT export internal helpers, low-level modal UI, or private hooks!

```

```typescript
// In /features/user-profile/UserProfile.tsx:

// ❌ BAD: Reaching deep into internal implementation details
import { PrivateCartMath } from '../checkout/utils/PrivateCartMath';

// ✅ GOOD: Importing strictly from the public feature interface
import { CheckoutButton } from '@/features/checkout';

```

### Rule 2: Strict Dependency Hierarchy Direction

State and components can only flow **downward** or **sideways through gateways**. Circular feature imports are strictly forbidden.

$$\text{Global Shared Layer (/components, /lib)} \longrightarrow \text{Domain Feature (/features/auth)} \longrightarrow \text{App Page (/app)}$$

* `components/` (Design System) cannot import from `features/`.
* `features/auth` cannot directly import internal private components from `features/checkout`.

---

## 3. Scaling Monorepos (Turborepo / Nx)

When a single application grows into multiple front-end products (e.g., Customer Web App, Admin Dashboard, Mobile Web, Marketing Site), transition from a single-app feature structure to a **Monorepo Strategy**.

```text
/my-company-monorepo
  /apps
    /web-client            --> Main Customer App (Next.js / Vite)
    /admin-portal          --> Internal Admin Tool
    /marketing             --> Public SEO Site
  /packages
    /ui                    --> Shared Design System Component Library
    /tsconfig              --> Shared TypeScript Configurations
    /eslint-config         --> Enforced Linter Standards across all apps
    /api-client            --> Shared Auto-generated API SDK / Types

```

### Advantages of a Monorepo Architecture

1. **Single Source of Truth for Design System:** Editing `<Button/>` in `/packages/ui` updates both the Customer Web App and Admin Portal simultaneously.
2. **Unified Dependency Versions:** Guarantees all apps use the exact same versions of React, TypeScript, and core libraries.
3. **Code Sharing without NPM Publishing:** No need to publish private packages to npm; packages are consumed directly via local workspace symlinks (`workspace:*`).

---

## 4. Architectural Summary Checklist for Interviews

When asked how to structure a large-scale front-end app in a system design interview:

1. **State Purpose First:** Propose **Feature-Based (Domain-Driven) Co-location** over layer-based grouping to reduce cognitive load and simplify deletion/refactoring.
2. **Define Boundaries:** Mention the **Public API Gateway pattern (`index.ts`)** to encapsulate feature internals and prevent circular dependencies.
3. **Separate UI from Business Logic:** Keep base Atoms/Molecules in a global Design System folder (`/components`) devoid of business logic, while placing domain-heavy organisms inside `/features`.
4. **Plan for Monorepos:** Introduce Turborepo/Nx workspace packaging as the logical next step when scaling across multiple front-end applications.
