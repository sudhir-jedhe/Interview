# 10. Dynamic Import

## Purpose

Load a module on demand.

```js
const module = await import("./chart.js");
```

Or with React:

```jsx
const Chart = React.lazy(() => import("./Chart"));
```

Enables:

✅ Code splitting

✅ Lazy features

✅ Route-based splitting

---

