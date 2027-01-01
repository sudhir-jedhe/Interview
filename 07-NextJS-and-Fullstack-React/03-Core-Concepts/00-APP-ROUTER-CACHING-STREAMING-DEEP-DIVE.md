# Next.js App Router: Rendering, Caching, Streaming & Server Actions Deep Dive

> **Track 07 Flagship Guide** · Complete architectural mental model for Senior Next.js & Fullstack React interviews.  
> **Back to Module:** [README.md](README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. The 4 App Router Caching Layers (Where Bugs Actually Hide!)

```text
Request Arrives
  1. Request Memoization   (per-render tree in React — dedupes identical GET `fetch` calls)
  2. Data Cache            (persistent server cache across requests/deploys)
  3. Full Route Cache      (pre-rendered HTML + RSC payload for static routes)
  4. Router Cache          (in-memory client-side cache during browser navigation)
```

| Layer | Where It Lives | Duration | How to Opt Out / Invalidate |
| :--- | :--- | :--- | :--- |
| **Request Memoization** | Server (single render) | Single HTTP request | Automatic; `AbortSignal` opts out |
| **Data Cache** | Server / CDN KV | Persistent until revalidated | `cache: 'no-store'`, `revalidatePath()`, `revalidateTag()` |
| **Full Route Cache** | Server build output | Persistent until rebuild/revalidate | Dynamic functions (`cookies()`, `headers()`) or `dynamic = 'force-dynamic'` |
| **Router Cache** | Browser memory | Navigation session | `router.refresh()` or Server Action revalidation |

---

## 2. Streaming SSR & `<Suspense>` Boundaries

Traditional SSR waits for the **slowest** database query before sending a single byte of HTML. **Streaming SSR** flushes the instant shell (header, nav, skeleton) immediately, then streams each slow section as it resolves:

```tsx
// app/product/[id]/page.tsx
import { Suspense } from "react";
import { ProductHero } from "./ProductHero";
import { Reviews } from "./Reviews";
import { Recommendations } from "./Recommendations";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main>
      <ProductHero id={id} />
      <Suspense fallback={<ReviewsSkeleton />}>
        <Reviews productId={id} />
      </Suspense>
      <Suspense fallback={<RecsSkeleton />}>
        <Recommendations productId={id} />
      </Suspense>
    </main>
  );
}
```

- Start independent fetches **in parallel** (avoid accidental request waterfalls!).
- `loading.tsx` automatically wraps the route segment's `page.tsx` in a `<Suspense>` boundary.

---

## 3. Server Actions (`"use server"`) — Production Security Pattern

Every exported Server Action compiles to a **public HTTP POST endpoint**. Treat it exactly like a REST controller:

```ts
"use server";

import { revalidateTag } from "next/cache";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

const UpdateTitleSchema = z.object({
  postId: z.string().uuid(),
  title: z.string().min(3).max(120),
});

export async function updatePostTitle(rawInput: unknown) {
  // 1. Authenticate
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  // 2. Validate input schema (never trust client shapes!)
  const parsed = UpdateTitleSchema.safeParse(rawInput);
  if (!parsed.success) return { ok: false, error: parsed.error.flatten() };

  // 3. Authorize ownership inside DB query
  const updated = await db.post.updateMany({
    where: { id: parsed.data.postId, authorId: session.user.id },
    data: { title: parsed.data.title },
  });
  if (updated.count === 0) return { ok: false, error: "Not found or forbidden" };

  // 4. Invalidate targeted cache tag
  revalidateTag(`post-${parsed.data.postId}`);
  return { ok: true };
}
```

---

## 4. Parallel Routes, Intercepting Routes & Error Handling

- **Parallel Routes (`@modal`, `@analytics`):** Render independent slots simultaneously inside one layout, each with its own loading/error boundary.
- **Intercepting Routes (`(.)photo/[id]`):** Open a photo in a modal on client-side click while preserving a full standalone shareable page on hard refresh!
- **`error.tsx` (Client Component):** Catches segment runtime errors without tearing down the root layout (`global-error.tsx` catches root layout errors).
- **`not-found.tsx`:** Triggered by calling `notFound()` in a Server Component.

---

## 5. High-Frequency Next.js Interview Q&A

1. **Why do you see stale data after mutating a record in Next.js App Router?**
   > **Answer:** One of the caching layers wasn't invalidated. Call **`revalidateTag('...')`** or **`revalidatePath('/...')`** inside the Server Action/Route Handler, or opt dynamic reads out with `cache: 'no-store'`.

2. **How do you fix Hydration Mismatch errors?**
   > **Answer:** Ensure server-rendered HTML matches the client's first render identically. Common culprits are `Date.now()`, `Math.random()`, `window`/`localStorage` reads during render, or invalid nested HTML (`<p><div>...</div></p>`). Defer client-only values into `useEffect`.

3. **When should you use Route Handlers (`app/api/.../route.ts`) instead of Server Actions?**
   > **Answer:** Use **Server Actions** for UI form mutations invoked from your React components. Use **Route Handlers** for webhooks, third-party public APIs, OAuth callbacks, streaming binary downloads, and non-React HTTP consumers.

4. **Why does moving `"use client"` down to the smallest leaf improve performance?**
   > **Answer:** Every module imported by a Client Component gets shipped & hydrated in the browser JS bundle. Keeping data-fetching layouts/wrappers as Server Components keeps bundle size near zero while retaining full interactivity on buttons, forms, and modals.
