# Question 89: What is the difference between React Server Components and traditional server

### Question 89: What is the difference between React Server Components and traditional server-side rendering?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** Traditional **SSR** renders components into initial HTML strings on the server and still ships their JavaScript bundles to the client for hydration; **React Server Components (RSC)** execute exclusively on the server, never ship their component code or dependencies to the browser, and stream serialized UI descriptions (`RSC Payload`) that merge with Client Components.
- **Detailed Comparison:**

| Concern                 | Traditional SSR                       | React Server Components (RSC)                               |
| ----------------------- | ------------------------------------- | ----------------------------------------------------------- |
| **Output Format**       | HTML string for initial paint         | Serialized RSC tree payload (can also be SSR'd to HTML)     |
| **Client JS Bundle**    | Component code still ships & hydrates | Zero client JS for Server Components & their server imports |
| **Refetch / Re-render** | Full page reload or client API fetch  | Can re-render on server and merge into live client state    |

- **Example:**

```js
// Server Component: `marked` markdown parser stays 100% on the server (0 KB client bundle)
import { marked } from "marked";
export default async function BlogPost({ slug }) {
  const md = await db.posts.getMarkdown(slug);
  return <article dangerouslySetInnerHTML={{ __html: marked(md) }} />;
}
```

- **Common Trap:** RSC and SSR are complementary—frameworks like Next.js run Server Components _and_ SSR them into HTML on initial load.

---
