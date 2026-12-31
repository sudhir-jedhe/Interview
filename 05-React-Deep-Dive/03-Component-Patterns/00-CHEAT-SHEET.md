# React Component Patterns & Architecture — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Pattern Picker
| Pattern | Best For | Example |
| :--- | :--- | :--- |
| **Compound Components** | Implicit shared state across siblings | `<Tabs><Tabs.List /><Tabs.Panel /></Tabs>` |
| **Custom Hooks** | Reusing stateful logic without DOM wrapper | `useDebounce`, `usePagination` |
| **Render Props / Slots** | Letting parent customize rendering | `<DataTable renderRow={...} />` |
| **Error Boundary** | Catching render errors in subtrees | Class component with `getDerivedStateFromError` |
| **Portal (`createPortal`)** | Escaping `overflow: hidden` / z-index | Modals, tooltips, toasts |

## 2. Self-Check
### Q1. Do Error Boundaries catch errors inside event handlers or `async` callbacks?
<details><summary>Show Answer</summary>
**No.** They only catch errors during rendering, lifecycle methods, and constructors of child components. Handle event/async errors with `try`/`catch`.
</details>
