# Question 94: Why do values crossing a Server Component to Client Component boundary need t

### Question 94: Why do values crossing a Server Component to Client Component boundary need to be serializable?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** React serializes props passed from Server Components to Client Components into the streamed RSC wire payload over the network—meaning values must be serializable (primitives, plain objects/arrays, `Date`, `Map`, `Set`, Promises, Server Functions) and cannot be arbitrary local functions, class instances, or DOM nodes.
- **Detailed Explanation:**
- Enforces a clean Data Transfer Object (DTO) boundary so ORM models, database connections, and server-only methods cannot accidentally leak into the browser bundle.

- **Example:**

```js
// Server Component
export default async function Page() {
  const rawUser = await db.user.findFirst(); // Might contain class methods/secrets
  // Pass only plain serializable DTO fields across the boundary:
  return <ClientProfile user={{ id: rawUser.id, name: rawUser.name }} />;
}
```

- **Common Trap:** Passing an inline callback `<ClientBtn onClick="{()"> console.log("hi")} />` from a Server Component fails because plain functions are not serializable (only `'use server'` functions are).

---
