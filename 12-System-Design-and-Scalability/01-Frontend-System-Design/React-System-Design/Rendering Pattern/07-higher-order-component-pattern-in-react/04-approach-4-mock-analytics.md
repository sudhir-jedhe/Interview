### Approach 4: Mock analytics

```jsx
jest.mock("./analytics", () => ({
  track: jest.fn()
}));

...

fireEvent.click(
  screen.getByRole("button")
);

expect(analytics.track)
  .toHaveBeenCalledWith(
    "PRODUCT_VIEW"
  );
```

---

## Testing Best Practices

✅ Test HOC behavior via wrapped component

✅ Mock dependencies used inside HOCs (auth, analytics, API)

✅ Prefer testing the presentational component directly

✅ Avoid testing implementation details

✅ Use `displayName` to identify enhanced components in DevTools

Example:

```jsx
EnhancedProduct.displayName = "withAuth(ProductPage)";
```

---

## Custom Render Utility

For consistent test setup:

```jsx
function renderWithProviders(ui, { user = mockUser, isLoading = false } = {}) {
  return render(<AuthContext.Provider value={user}>{ui}</AuthContext.Provider>);
}
```

Improves consistency.

---

# 3. HOC vs Hooks — Complete Comparison

Both solve the same problem: **reusing logic**.

But the approach is fundamentally different.

---

## When to Use HOCs

✅ Wrapping legacy class components

✅ Cross-cutting concerns (auth, logging)

✅ Adding wrappers at tree level

✅ Composition-first architecture

✅ Enterprise patterns (Redux, Router)

✅ Feature flags, permissions

✅ Rendering conditions (e.g., withLoading)

✅ Encapsulating rendering rules

---

## When to Use Hooks

✅ Sharing state logic

✅ Encapsulating side effects

✅ Data fetching (`useQuery`, `useSWR`)

✅ Custom UI logic (`useModal`, `useTheme`)

✅ Sharing lifecycle behavior

✅ Cleaner API

✅ Avoiding wrapper hell

✅ Preferred in modern React

---

## Detailed Comparison

| Feature                | HOC                 | Hook    |
| ---------------------- | ------------------- | ------- |
| Reuse logic            | ✅                  | ✅      |
| Access lifecycle       | ✅                  | ✅      |
| Wrap components        | ✅                  | ❌      |
| Component tree nesting | ❌                  | ✅      |
| Rendering rules        | ✅                  | Limited |
| Type safety            | Moderate            | ✅      |
| Ref forwarding         | Requires forwardRef | ✅      |
| Complexity             | Higher              | Lower   |
| DevTools cleanliness   | Nested wrappers     | Cleaner |
| Composition            | ✅                  | ✅      |
| Prop conflicts         | Yes                 | No      |
| Enterprise usage       | ✅                  | ✅      |

Hooks are usually cleaner.

But some patterns still need HOCs.

---

## Example: Both Solutions for Same Problem

### Using HOC (Old)

```jsx
function withUser(Wrapped) {
  return function (props) {
    const user = fetchUser();

    return <Wrapped {...props} user={user} />;
  };
}
```

Usage:

```jsx
const Profile = withUser(ProfilePage);
```

---

### Using Hook (Modern)

```jsx
function ProfilePage() {
  const user = useUser();

  return <p>Hello {user.name}</p>;
}
```

Cleaner and simpler.

---

## When Hooks Cannot Replace HOCs

Hooks can’t:

❌ Wrap components at tree level

❌ Add lifecycle behavior around a component

❌ Conditionally render component like withLoading

❌ Provide wrapper-level architecture

❌ Compose declaratively at build time

Example:

```jsx
withPermission("admin")(Component);
```

Not easily doable with hooks.

---

## Real-World Enterprise Usage

- **Redux** — `connect()`
- **React Router v5** — `withRouter()`
- **MobX** — `observer()`
- **Formik** — `withFormik()`
- **Analytics libraries** — `withTracking()`
- **Feature toggles** — `withFeatureFlag(name)`

Hooks and HOCs coexist in production.

---

# 4. Data Flow Diagram

```txt
Component A (Presentational)
       │
       ▼
Wrapped by withAuth
       │
       ▼
Wrapped by withData
       │
       ▼
Wrapped by withAnalytics
       │
       ▼
Enhanced Component
       │
       ▼
User Interacts
       │
       ▼
Logic Flows Bottom → Up (Props)
       │
       ▼
Rendered Output
```

---

# 5. Senior React Interview Answer

> HOCs allow us to compose cross-cutting concerns like authentication, loading, analytics, and data fetching around any component. Composition helpers like `compose` clean up nested wrappers, similar to how Redux and Express organize middleware. Testing HOC-wrapped components is best done by mocking their dependencies (like `useUser` or `analytics`) and asserting behavior rather than internal structure. In modern React, hooks solve many of the same problems more elegantly and result in cleaner trees, so I use hooks for stateful and side-effect logic, and use HOCs for architectural or rendering-layer concerns like feature flags, permissions, wrappers around legacy components, and composing behaviors declaratively. This mirrors how enterprise systems like Redux, React Router, Formik, and MobX combine both patterns to build scalable, maintainable applications.
