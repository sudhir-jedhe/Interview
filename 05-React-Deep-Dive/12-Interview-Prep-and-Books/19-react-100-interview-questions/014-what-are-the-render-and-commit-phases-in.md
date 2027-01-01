# Question 14: What are the render and commit phases in React?

### Question 14: What are the render and commit phases in React?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** During the **render phase**, React calls components to calculate the updated UI tree; during the **commit phase**, React applies the minimal necessary changes to the DOM and attaches refs.
- **Detailed Comparison:**

| Phase             | What React Does                                 | Side Effects Allowed?                                              |
| ----------------- | ----------------------------------------------- | ------------------------------------------------------------------ |
| **Render**        | Invokes components and diffs returned JSX       | No — rendering must stay pure                                      |
| **Commit**        | Applies DOM mutations and updates `ref.current` | Yes — DOM is synchronized (`useLayoutEffect` / `useEffect` follow) |
| **Browser Paint** | Browser rasterizes and displays updated pixels  | Handled natively by the browser                                    |

- **Example:**

```js
function Label({ text }) {
  // Render phase: pure calculation only
  const upper = text.toUpperCase();
  return <span>{upper}</span>; // Commit phase updates text node only if `upper` changed
}
```

- **Common Mistake:** Do not equate "React rendered" with "React updated the DOM"—a render with identical output results in zero DOM mutations during commit.

---
