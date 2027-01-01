# Question 68: What is the difference between Suspense and an Error Boundary?

### Question 68: What is the difference between `Suspense` and an Error Boundary?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** `Suspense` handles **pending/loading** states while asynchronous code or data is not yet ready, whereas an **Error Boundary** catches **uncaught rendering exceptions** and displays fallback error UI.
- **Detailed Comparison:**

| Concern               | `Suspense`                       | Error Boundary                                                     |
| --------------------- | -------------------------------- | ------------------------------------------------------------------ |
| **Trigger Condition** | Child suspends (Promise pending) | Child throws an error during render/lifecycle                      |
| **Fallback Meaning**  | Loading skeleton / spinner       | Error alert / retry UI                                             |
| **Implementation**    | Built-in `<Suspense>` component  | Class component (`getDerivedStateFromError` / `componentDidCatch`) |

- **Example:**

```js
<ErrorBoundary fallback={<ErrorBanner />}>
  <Suspense fallback={<Spinner />}>
    <LazyDashboard />
  </Suspense>
</ErrorBoundary>
```

- **Interview Nuance:** Compose both boundaries together in production: `Suspense` handles the happy loading path, while `ErrorBoundary` catches rejected lazy imports or failed Suspense reads.

---
