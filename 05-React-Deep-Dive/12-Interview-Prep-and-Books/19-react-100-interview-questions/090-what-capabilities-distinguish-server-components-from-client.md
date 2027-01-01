# Question 90: What capabilities distinguish Server Components from Client Components?

### Question 90: What capabilities distinguish Server Components from Client Components?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** **Server Components** can be `async` and directly access databases, file systems, and secrets with zero client JS cost, whereas **Client Components** (`"use client"`) run in the browser and can use `useState`, `useEffect`, event listeners, and browser APIs (`window`).
- **Detailed Comparison:**

| Capability                                  | Server Component              | Client Component                       |
| ------------------------------------------- | ----------------------------- | -------------------------------------- |
| **Direct DB / File / Secret Access**        | Yes                           | No                                     |
| **`async` Component Function**              | Yes (`async function Page()`) | Not standard (use `use()` / libraries) |
| **`useState` / `useEffect` / Context**      | No                            | Yes                                    |
| **Event Handlers (`onClick`, `onChange`)**  | No                            | Yes                                    |
| **Browser APIs (`window`, `localStorage`)** | No                            | Yes                                    |
| **Shipped in Client JS Bundle?**            | No                            | Yes                                    |

- **Example:**

```js
// Compose Client interactive islands inside Server data wrappers:
export default async function ProductPage({ id }) {
  const product = await db.products.find(id); // Server
  return <AddToCartButton productId={product.id} />; // Client Island
}
```

- **Design Heuristic:** Keep data-fetching and static layout components as Server Components, pushing `"use client"` down to the smallest interactive leaf components.

---
