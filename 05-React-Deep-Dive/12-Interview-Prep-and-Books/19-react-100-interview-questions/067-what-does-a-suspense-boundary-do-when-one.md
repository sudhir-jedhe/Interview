# Question 67: What does a Suspense boundary do when one of its children suspends?

### Question 67: What does a `Suspense` boundary do when one of its children suspends?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** `<Suspense fallback="{...}">` catches suspended promises thrown by descendant components (via `lazy()`, `use()`, or Suspense-enabled frameworks), hides the unfinished subtree, and displays `fallback` until all children inside that boundary resolve.
- **Detailed Explanation:**
- Acts as an atomic loading boundary: everything inside a single `<Suspense>` reveals together once ready, preventing jarring pop-in waterfalls.

- **Example:**

```js
function ProfilePage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProfileHeader />
      <Suspense fallback={<PostsSpinner />}>
        <ProfilePosts />
      </Suspense>
    </Suspense>
  );
}
```

- **Interview Trap:** `<Suspense>` does **not** automatically detect standard `fetch()` calls inside `useEffect`—the data source must integrate with React's Suspense protocol (`use()`, Next.js, TanStack Query, Relay).

---
