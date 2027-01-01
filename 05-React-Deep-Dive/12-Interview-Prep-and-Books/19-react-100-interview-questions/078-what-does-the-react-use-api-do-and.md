# Question 78: What does the React use API do, and how is it different from ordinary Hooks?

### Question 78: What does the React `use` API do, and how is it different from ordinary Hooks?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** `use(resource)` (introduced in React 19) reads the value of a **Promise** (suspending the component until resolved) or a **Context**, and unlike ordinary Hooks, `use()` **can be called conditionally** inside `if` blocks and `for` loops.
- **Detailed Explanation:**
- Must still be called inside a React component or custom Hook, but does not require fixed top-level call ordering.
- Enables streaming Promises created in Server Components directly into Client Components.

- **Example:**

```js
import { use } from "react";

function Comments({ commentsPromise, show }) {
  if (!show) return null; // Valid! `use()` can appear after early returns
  const comments = use(commentsPromise);
  return comments.map((c) => <p key={c.id}>{c.text}</p>);
}
```

- **Important Distinction:** `use` is an API/operator rather than a traditional Hook—do not apply the rigid top-level-only rule to `use()`.

---
