# Question 95: What does React cache do in Server Components, and how is it different from u

### Question 95: What does React `cache` do in Server Components, and how is it different from `useMemo`?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** `React.cache(fn)` memoizes async data fetches or computations **across multiple Server Components within a single server request**, whereas `useMemo` caches synchronous values **within a single component instance** across client re-renders.
- **Detailed Comparison:**

| Concern                 | `React.cache`                                       | `useMemo`                               |
| ----------------------- | --------------------------------------------------- | --------------------------------------- |
| **Environment**         | Server Components                                   | Client (and SSR) component renders      |
| **Sharing Scope**       | Shared across all components in one server request  | Isolated to one component instance      |
| **Async Data Fetching** | Yes (deduplicates identical fetches)                | No (synchronous calculations only)      |
| **Cache Lifetime**      | Automatically invalidated after each server request | Persists until dependency array changes |

- **Example:**

```js
import { cache } from "react";

const getUser = cache(async (id) => db.user.find(id));

// Both Server Components share ONE database query per request:
async function Avatar({ id }) {
  const u = await getUser(id);
  return <img src={u.img} />;
}
async function Header({ id }) {
  const u = await getUser(id);
  return <h1>{u.name}</h1>;
}
```

- **Common Trap:** Never use `React.cache` as a cross-user global cache—its scope is strictly per server request.

---
