# Question 59: When should you use Context instead of props or component composition?

### Question 59: When should you use Context instead of props or component composition?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** Use **props** for direct parent-child data flow, **component composition (`children`)** when intermediate layouts merely pass UI slots through, and **Context** when ambient data must reach many distant components at varying depths.
- **Detailed Comparison:**

| Technique                    | Best Fit                                           | Trade-Off                                            |
| ---------------------------- | -------------------------------------------------- | ---------------------------------------------------- |
| **Props**                    | Explicit local data flow (1–3 levels)              | Verbose across deep trees                            |
| **Composition (`children`)** | Layout wrappers passing slots through              | Keeps components decoupled without Context           |
| **Context**                  | Global/subtree ambient state (theme, auth, locale) | Implicit dependency; updates all consumers on change |

- **Example:**

```js
// Composition avoids prop drilling `user` through Layout and Sidebar:
<Layout sidebar={<UserSidebar user={user} />} />
```

- **Design Heuristic:** Try composition (`children` / slot props) before reaching for Context just to avoid passing a prop down two levels.

---
