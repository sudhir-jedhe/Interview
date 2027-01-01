# Question 93: Why must every Server Function perform its own validation and authorization?

### Question 93: Why must every Server Function perform its own validation and authorization?

- **Category:** Scenario | **Level:** Advanced
- **Direct Answer:** Under the hood, every `'use server'` function compiles into a **publicly reachable HTTP POST endpoint** accepting arbitrary client payloads—so you must authenticate the session, verify resource ownership, and validate input schemas at runtime on every call.
- **Detailed Explanation:**
- Hiding a button in the UI, relying on TypeScript types, or passing `userId` in a hidden `<input>` offers zero security against forged `curl` or `fetch` requests.

- **Example:**

```js
export async function deleteProject(projectId) {
  "use server";
  const user = await requireAuthenticatedUser();
  const project = await db.project.find(projectId);

  if (!project || project.ownerId !== user.id) {
    throw new Error("Unauthorized");
  }
  await db.project.delete(projectId);
}
```

- **Security Rule:** Treat every Server Function with the exact same zero-trust rigor as a public REST or GraphQL mutation endpoint.

---
