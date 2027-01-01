# React Server Components (RSC) vs. Client Components

## 1. Quick Comparison Table

| Capability | Server Component (Default) | Client Component (`"use client"`) |
| :--- | :---: | :---: |
| Runs on server only? | **Yes** | Hydrated in browser (+ SSR HTML) |
| Ships JS to browser bundle? | **0 KB** | Yes |
| Direct DB / secrets / `fs` access? | **Yes** | Never |
| `useState` / `useEffect` / event handlers? | No | **Yes** |
| Browser APIs (`window`, `localStorage`)? | No | **Yes** |
| Can import a Client Component? | **Yes** | **Yes** |
| Can import a Server Component? | **Yes** | **No** (pass via `children` prop!) |

## 2. Composition Pattern (Keep Client Leaves Small!)

```jsx
// app/dashboard/page.jsx  (Server Component)
import { db } from "@/lib/db";
import { SidebarToggle } from "./SidebarToggle";
import { RevenueChart } from "./RevenueChart";

export default async function DashboardPage() {
  const stats = await db.stats.findMany(); // safe on server, 0 KB JS sent!
  return (
    <SidebarToggle>
      <RevenueChart stats={stats} /> {/* passed as children! */}
    </SidebarToggle>
  );
}
```

## 3. Interview Q&A

**Q1. Does adding `"use client"` mean the component stops rendering HTML on the server?**

> **Answer:** No. Client Components are **still pre-rendered to HTML** on the server for the initial load, then hydrated in the browser so hooks and click handlers attach.
