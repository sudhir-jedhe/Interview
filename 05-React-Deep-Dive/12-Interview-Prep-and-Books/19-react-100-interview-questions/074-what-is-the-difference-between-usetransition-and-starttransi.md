# Question 74: What is the difference between useTransition and startTransition?

### Question 74: What is the difference between `useTransition` and `startTransition`?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** Both mark state updates as non-urgent Transitions, but `useTransition` is a Hook (usable only inside components/custom Hooks) that also provides an `isPending` boolean, whereas standalone `startTransition` can be imported and called anywhere (including external stores or utilities).
- **Detailed Comparison:**

| Concern                         | `useTransition`                         | `startTransition`                            |
| ------------------------------- | --------------------------------------- | -------------------------------------------- |
| **Where Allowed**               | Function components & custom Hooks only | Anywhere (components, event modules, stores) |
| **Pending Feedback**            | Provides `isPending` boolean            | No built-in pending indicator                |
| **Marks Updates as Transition** | Yes                                     | Yes                                          |

- **Example:**

```js
// Standalone `startTransition` inside a non-React router module:
import { startTransition } from "react";
export function navigate(url) {
  startTransition(() => routerStore.setUrl(url));
}
```

- **Interview Shortcut:** Same scheduling mechanism, different ergonomics—`useTransition` adds component-level `isPending` tracking.

---
