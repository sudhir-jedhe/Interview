# 3. Code Splitting

## Purpose

Break large bundles into smaller chunks.

Loaded on demand.

Improves:

✅ Initial load time

✅ Time to Interactive

✅ FCP + LCP

---

## Example

Using React lazy:

```jsx
const Profile = React.lazy(() => import("./Profile"));

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Profile />
    </Suspense>
  );
}
```

Bundler splits chunk automatically.

---

## Types

- **Route-based** (Next.js pages)
- **Component-based** (React.lazy)
- **Vendor-based** (`vendor.js`)
- **Modular splitting** for micro-frontends

---

## Real-World Impact

- Amazon reduced initial JS by 60%
- Netflix uses route-based splitting
- LinkedIn uses component-level splitting

---

