# Approach 3: Invoking Actions Programmatically (e.g., onClick or startTransition)

### Approach 3: Invoking Actions Programmatically (e.g., `onClick` or `startTransition`)

Server Actions are standard async JavaScript functions. You can trigger them outside forms inside event handlers using `useTransition`:

```js
// LikeButton.tsx (Client Component)
'use client';

import { useTransition } from 'react';
import { toggleLike } from '@/app/actions';

export function LikeButton({ postId }: { postId: string }) {
  const [isPending, startTransition] = useTransition();

  const handleLike = () => {
    // Wrap non-form invocation in startTransition
    startTransition(async () => {
      await toggleLike(postId);
    });
  };

  return (
    <button onClick={handleLike} disabled={isPending}>
      {isPending ? 'Liking...' : '❤️ Like'}
    </button>
  );
}

```

---

## 4. Key Security Rules for Server Actions

Because Server Actions expose public HTTP endpoints under the hood, security must be handled carefully:

1. **Always Validate Inputs:** Never trust client-provided parameters. Validate incoming `FormData` or arguments using libraries like Zod inside the action.
2. **Check Authentication & Authorization:** Ensure the active user session is authorized to perform the action _inside_ the Server Action body:

```typescript
"use server";

export async function deletePost(postId: string) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  // Verify ownership
  const post = await db.post.findUnique({ where: { id: postId } });
  if (post.userId !== session.user.id) throw new Error("Forbidden");

  await db.post.delete({ where: { id: postId } });
}
```

1. **Arguments Must Be Serializable:** Because arguments travel over HTTP, you can pass primitives, plain objects, arrays, `FormData`, or `Date` objects—but **not** non-serializable values like JavaScript functions or complex class instances.

---

## Summary

| Aspect                      | Traditional API Route (`fetch`)                                                         | React 19 Server Actions                                                     |
| --------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **Boilerplate**             | Create API file (`/api/items`), write `fetch()`, manually serialize/parse JSON.         | Export function with `'use server'` and call it directly.                   |
| **Progressive Enhancement** | Fails completely if JavaScript hasn't loaded yet in the browser.                        | Forms work natively before client JS hydrates.                              |
| **Type Safety**             | Requires manual TypeScript types for request/response payloads.                         | Automatic end-to-end type safety between client caller and server function. |
| **Cache Integration**       | Requires manual cache invalidation on client (e.g., `queryClient.invalidateQueries()`). | Direct integration with framework server cache (e.g., `revalidatePath()`).  |
