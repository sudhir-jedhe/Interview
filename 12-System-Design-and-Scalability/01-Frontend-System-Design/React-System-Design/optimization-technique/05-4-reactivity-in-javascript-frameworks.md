# 4. Reactivity in JavaScript Frameworks

Reactivity means:

```txt
State changes → UI updates automatically
```

Each framework does this differently.

---

## React

- Virtual DOM
- Reconciliation
- Re-renders components on state change

```jsx
setState(...);
```

Uses:

- Diffing
- Reconciler
- Fiber

---

## Vue

- Uses Proxies to detect state changes
- Fine-grained reactivity

---

## Solid

- Direct signal-based reactivity
- No virtual DOM
- Extremely fast

---

## Svelte

- Compile-time reactivity
- No virtual DOM
- Uses compiler-level updates

---

## Core Idea

Framework reactivity affects:

✅ Performance

✅ Bundle size

✅ Runtime cost

✅ Rerender cost

Modern reactivity trend: **fine-grained + compile-time**.

---

