# Architect-Level Best Practice

For enterprise micro-frontends:

```text
React
Angular
Vue
Web Components
```

Use:

```text
Input
  → Properties / Attributes

Output
  → Custom Events

Cross-App Communication
  → Event Bus (CustomEvent/EventTarget)
```

Avoid coupling Web Components to:

```text
React Context
Redux
Angular Services
Vuex / Pinia
```

This keeps the component reusable across all frameworks.

### Interview One-Liner

> In React, Web Components should communicate outward using `CustomEvent`, while React listens via `addEventListener` inside `useEffect` and cleans up the subscription on unmount. This keeps the Web Component completely framework-agnostic and enables reuse across React, Angular, Vue, and plain JavaScript applications.

## Accessibility & Enterprise UI

### 16

**How would you architect DOM updates for accessibility-first applications?**

**Expected Discussion**

- Focus Management
- ARIA Live Regions
- Keyboard Navigation
- WCAG

---

