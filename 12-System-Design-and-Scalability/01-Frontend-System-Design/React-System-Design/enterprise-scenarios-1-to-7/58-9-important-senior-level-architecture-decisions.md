# **9. Important Senior-Level Architecture Decisions**

Interviewers often give you a problem and ask which architecture you would choose.

Here are some important decision-making scenarios.

### **Scenario A: Should you use Redux for everything?**

**No.**

Choose state management according to ownership and lifecycle.

- Local component state: `useState`.
- Complex local transitions: `useReducer`.
- Shared client state: Redux Toolkit or Zustand.
- Server state: TanStack Query or RTK Query.
- URL filters: Router search parameters.

### **Scenario B: Should you use micro frontends for a large React application?**

Not necessarily.

Start with a modular monolith if teams can work effectively within one application.

Introduce micro frontends when independent deployment, domain ownership, and team autonomy justify their operational complexity.

### **Scenario C: Should you use SSR for a banking dashboard?**

Not automatically.

A highly interactive authenticated dashboard may work very well with CSR.

Use SSR when it provides a meaningful benefit, such as initial HTML delivery or server-side data requirements.

### **Scenario D: Should you download 100,000 records and filter them in React?**

Generally, no.

Use backend filtering, sorting, and pagination. Use virtualization for rendering large available result sets.

### **Scenario E: Should you share authentication tokens between micro frontends?**

Avoid arbitrary token sharing.

Prefer a centralized identity and session architecture with well-defined authentication contracts and backend authorization.

### **Scenario F: Should all applications share the same design system?**

Usually, yes, when consistency and reuse are important.

However, components should support controlled customization through variants, themes, and documented extension points.

