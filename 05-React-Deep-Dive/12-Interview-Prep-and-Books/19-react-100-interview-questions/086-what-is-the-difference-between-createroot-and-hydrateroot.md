# Question 86: What is the difference between createRoot and hydrateRoot?

### Question 86: What is the difference between `createRoot` and `hydrateRoot`?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** `createRoot(domNode)` clears the container and renders a brand-new client-side React tree from scratch, whereas `hydrateRoot(domNode, reactNode)` preserves existing **server-rendered HTML** and attaches event listeners and React state to it.
- **Detailed Comparison:**

| Concern               | `createRoot`                      | `hydrateRoot`                                |
| --------------------- | --------------------------------- | -------------------------------------------- |
| **Initial DOM State** | Empty container (or replaced)     | Pre-populated with SSR HTML                  |
| **Primary Purpose**   | Client-Side Rendering (CSR / SPA) | Server-Side Rendering (SSR) hydration        |
| **Markup Contract**   | None                              | Initial client render must match server HTML |

- **Example:**

```js
// Hydrating SSR HTML on the client:
hydrateRoot(document.getElementById("root"), <App />);
```

- **Important Rule:** Calling `createRoot` on SSR markup destroys the server-rendered DOM and forces a slow full client re-render.

---
