# Question 92: What are React Server Functions, and what does 'use server' mean?

### Question 92: What are React Server Functions, and what does `'use server'` mean?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** Server Functions (often called Server Actions when passed to `action` props) are `async` functions marked with `'use server'` that execute securely on the server while allowing Client Components to invoke them like normal functions over an automatically generated HTTP RPC endpoint.
- **Detailed Explanation:**
- `'use server'` can be placed at the top of an `async` function inside a Server Component or at the top of a dedicated actions module.

- **Example:**

```js
// actions.js
"use server";

export async function updateProfile(formData) {
  const name = formData.get("name");
  await db.profile.update({ name });
}
```

- **Terminology:** `'use server'` marks **Server Functions** callable from the client—it is _not_ used to mark Server Components (which are the default).

---
