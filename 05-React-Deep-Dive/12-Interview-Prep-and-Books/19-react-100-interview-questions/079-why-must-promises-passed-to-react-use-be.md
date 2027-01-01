# Question 79: Why must Promises passed to React use be cached or reused across renders?

### Question 79: Why must Promises passed to React `use` be cached or reused across renders?

- **Category:** Scenario | **Level:** Advanced
- **Direct Answer:** Calling `use(fetch(...))` directly inside a Client Component creates a brand-new pending Promise on every render retry, causing an infinite suspension loop; Promises must come from a cached data source, `React.cache`, or a parent Server Component.
- **Detailed Explanation:**
- When a Promise suspends, React retries rendering the component once that Promise settles. If render instantiates a fresh `fetch()`, React encounters a new unresolved Promise every single time.

- **Example:**

```js
// Server Component creates stable Promise once and passes it down
export default function Page() {
  const albumsPromise = db.albums.findAll();
  return (
    <Suspense fallback={<Spinner />}>
      <Albums albumsPromise={albumsPromise} />
    </Suspense>
  );
}
```

- **Common Mistake:** Never pass an uncached inline `fetch()` call directly into `use()` inside a Client Component render body.

---
