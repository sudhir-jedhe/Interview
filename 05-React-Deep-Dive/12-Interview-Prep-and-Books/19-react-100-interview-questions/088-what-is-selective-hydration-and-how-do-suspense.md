# Question 88: What is selective hydration, and how do Suspense boundaries help?

### Question 88: What is selective hydration, and how do `Suspense` boundaries help?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** Selective hydration (React 18+) breaks server-rendered HTML into independent `<Suspense>` chunks so React can stream HTML as data resolves and prioritize hydrating whichever boundary the user clicks or interacts with first—even before heavier components finish downloading.
- **Detailed Explanation:**
- Eliminates the legacy SSR waterfall where the entire page had to fetch all data, load all JS, and hydrate all at once before any button became clickable.
- If a user clicks inside a heavy unhydrated `<Suspense>` boundary, React synchronously prioritizes hydrating that subtree and replays the click event.

- **Example:**

```js
<Layout>
  <NavBar /> {/* Hydrates immediately */}
  <Suspense fallback={<CommentsSkeleton />}>
    <HeavyComments />{" "}
    {/* Streams & hydrates independently without blocking NavBar */}
  </Suspense>
</Layout>
```

- **Senior-Level Point:** Strategic `<Suspense>` placement governs both progressive loading UX and interactive hydration priority.

---
