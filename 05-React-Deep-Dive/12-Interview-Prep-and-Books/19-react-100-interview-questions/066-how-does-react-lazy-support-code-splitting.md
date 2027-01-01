# Question 66: How does React.lazy support code splitting?

### Question 66: How does `React.lazy` support code splitting?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** `React.lazy(() => import('./Comp'))` defers loading a component's JavaScript bundle chunk until React renders it for the first time, suspending rendering so a parent `<Suspense>` boundary can display fallback UI while the chunk downloads.
- **Detailed Explanation:**
- Reduces initial bundle size and speeds up First Contentful Paint (FCP) for heavy routes, modals, or rich text editors.
- The dynamically imported module must export the component as its `default` export.

- **Example:**

```js
const MarkdownPreview = lazy(() => import("./MarkdownPreview.jsx"));

function Editor() {
  return (
    <Suspense fallback={<Spinner />}>
      <MarkdownPreview />
    </Suspense>
  );
}
```

- **Common Mistake:** Always declare `lazy(...)` at **module top level**—calling `lazy()` inside a component body recreates the component type on every render and wipes state.

---
