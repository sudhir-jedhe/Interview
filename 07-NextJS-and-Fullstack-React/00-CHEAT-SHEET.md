# Next.js & Fullstack React — Quick Cheat Sheet

> **Back to Track:** [README.md](README.md) · **Searchable Index:** [INDEX.md](INDEX.md) · **Start Lesson 1 →** [01-NextJS-Interview-Mastery/](01-NextJS-Interview-Mastery/README.md)

---

## 1. Server vs. Client Components (App Router)

| Capability | Server Component (RSC) | Client Component (`"use client"`) |
| :--- | :---: | :---: |
| Default in `app/` | ✅ Yes | Opt-in |
| Access DB / secrets / `fs` | ✅ Yes | ❌ Never |
| Ship JS to browser bundle | **0 KB** | Yes (hydrated) |
| `useState`, `useEffect`, event handlers | ❌ No | ✅ Yes |
| Browser APIs (`window`, `localStorage`) | ❌ No | ✅ Yes |
| Can import a Client Component | ✅ Yes | ✅ Yes |
| Can import a Server Component | ✅ Yes | ❌ Only via `children` prop! |

---

## 2. Rendering Strategies Compared

| Strategy | Rendered When | Best For |
| :--- | :--- | :--- |
| **SSG** | Build time | Docs, blogs, marketing pages |
| **ISR** | Build time + periodic/on-demand revalidate | Product catalogs, news |
| **SSR** | Every request | Personalized dashboards, live auth pages |
| **Streaming SSR** | Request time, chunked via `<Suspense>` | Slow DB + fast shell |
| **CSR** | Browser after JS loads | Highly interactive private tools |

---

## 3. Caching & Revalidation Layers (App Router)

```text
Browser Router Cache (client nav)
  └── Full Route Cache (static HTML + RSC payload)
        └── Data Cache (`fetch` / `unstable_cache`)
              └── Request Memoization (dedupes identical GETs in one render pass)
```

---

## 4. Self-Check Quiz (Try Before Expanding!)

### Q1. How do you compose a Server Component inside a Client Component (e.g., modal or sidebar)?

> **Answer:**

Pass the Server Component as **`children`** (or another JSX prop) from a parent Server Component. You cannot directly `import` a Server Component inside a `"use client"` file.

### Q2. What security rule applies to every Server Action (`"use server"`)?

> **Answer:**

Treat every Server Action like a **public HTTP endpoint**: always re-verify authentication, authorization, and input schema (`zod`) inside the action—never trust client-passed IDs or roles.

### Q3. Why is `loading.tsx` so effective with slow data fetches?

> **Answer:**

Next.js automatically wraps the route segment in a React `<Suspense>` boundary, streaming the layout + fallback instantly while the async Server Component finishes on the server.

