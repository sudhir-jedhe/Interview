# Question 44: How does the dependency array of useEffect actually work?

### Question 44: How does the dependency array of `useEffect` actually work?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** After every render, React compares each element of the dependency array against its previous render value using **`Object.is()`**; if any dependency changed, React runs the previous cleanup and re-executes the Effect.
- **Detailed Explanation:**
- Every **reactive value** (props, state, and functions/objects derived from them inside the component) read inside the Effect must be listed in the dependency array.
- Omitting a dependency array runs the Effect after every render; passing `[]` indicates the Effect reads zero reactive values.

- **Example:**

```js
function Search({ query, page }) {
  useEffect(() => {
    fetchResults(query, page);
  }, [query, page]); // Re-runs only when `Object.is` detects a change in query or page
}
```

- **Do Not Fight the Linter:** Never suppress `react-hooks/exhaustive-deps` to "make an Effect run once"—instead, move static objects outside the component or use updater functions / Effect Events.

---
