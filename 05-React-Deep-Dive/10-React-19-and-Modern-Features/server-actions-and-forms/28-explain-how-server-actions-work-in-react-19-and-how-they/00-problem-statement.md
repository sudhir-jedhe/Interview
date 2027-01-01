# How Server Actions Work Under the Hood

**Server Actions** in React 19 are asynchronous functions that run exclusively on the server, but can be imported and invoked directly from Client Components (or HTML forms).

They eliminate the need to manually write API routes (`/api/items`), write fetch calls (`fetch('/api/items', { method: 'POST' })`), or manage HTTP status codes for simple data mutations.

---

## 1. How Server Actions Work Under the Hood

When you define a Server Action using the `'use server'` directive, React and your framework (like Next.js) create an optimized RPC (Remote Procedure Call) endpoint behind the scenes.

```text
[ Client Component ]  ─── Invokes serverAction(data) ───►  [ Server Endpoint ]
        ▲                                                          │
        │                                                    Executes Mutation
        │                                                    (Database / API)
        │                                                          │
        └────── Returns updated result / revalidated UI ───────────┘

```

1. **Build Step:** React detects `'use server'` and replaces the function on the client bundle with a lightweight reference ID.
2. **Execution:** When called from the browser, React automatically dispatches a POST request carrying serialized arguments to the server.
3. **Response:** The server executes the function (with full access to databases or secrets), updates server state, and sends the result back to the client.

---

## 2. Defining a Server Action

Server Actions can be declared in two ways:

### Option A: Separate Action File (Shared between Server & Client)

By placing `'use server'` at the top of a file, **every function exported from that file becomes a Server Action**:

```typescript
// app/actions.ts
"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function addBookmark(formData: FormData) {
  const url = formData.get("url") as string;
  const title = formData.get("title") as string;

  // 1. Direct database mutation on the server
  await db.bookmark.create({
    data: { url, title },
  });

  // 2. Revalidate cached UI data (if using a framework cache)
  revalidatePath("/bookmarks");
}
```

### Option B: Inline inside a Server Component

You can also define Server Actions directly inside a Server Component body:

```js
// BookmarkPage.tsx (Server Component)
import { db } from '@/lib/db';

export default async function BookmarkPage() {
  // Inline Server Action
  async function deleteBookmark(formData: FormData) {
    'use server';
    const id = formData.get('id') as string;
    await db.bookmark.delete({ where: { id } });
  }

  return <form action={deleteBookmark}>...</form>;
}

```

---

## 3. Connecting Client Components to Server Actions

Client Components (`'use client'`) cannot execute server code directly, but they can **import and call Server Actions** seamlessly.

React 19 provides multiple ways to invoke Server Actions from Client Components depending on the required level of interactivity:
