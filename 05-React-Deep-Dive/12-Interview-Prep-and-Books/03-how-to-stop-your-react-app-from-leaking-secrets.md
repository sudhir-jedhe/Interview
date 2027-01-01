# Send Only What the Browser Needs (_Pass the field, not the record_)

**Title:** How to Stop Your React App From Leaking Secrets (With Real-World Scenarios & Code)

**Core Rule:** _"If it reaches the browser, a user can read it."_ Anything passed into Client Component props, bundled into client-side JavaScript, or returned in a Server Action / API payload is visible in DevTools, React Flight payloads, or the Network tab—even if you never render it on screen.

---

### 1. Send Only What the Browser Needs (_Pass the field, not the record_)

- **The Scenario:** You fetch a full `user` object from your database in a React Server Component (`page.jsx`) and pass `<Profile user="{user}"/>` to a Client Component (`'use client'`). Even though `Profile` only displays `user.name`, Next.js serializes the **entire** `user` prop—including `passwordHash`, `stripeCustomerId`, `internalNotes`, or `twoFactorSecret`—into the HTML script payload where anyone can inspect it in DevTools.
- **The Fix:** Extract and pass only the specific primitive fields the UI actually renders.

```js
// ❌ BAD: Serializes the entire database record into the client HTML payload
export default async function DashboardPage() {
  const user = await db.users.findUnique({ where: { id: session.userId } });
  return <Profile user={user} />;
}

// ✅ GOOD: Passes only the exact string field the client needs
export default async function DashboardPage() {
  const user = await db.users.findUnique({ where: { id: session.userId } });
  return <Profile name={user.name} />;
}

```

---

### 2. Keep Secrets Out of Browser Code (_No `NEXT_PUBLIC_` on anything secret_)

- **The Scenario:** A developer needs a Stripe or payment gateway key, adds `NEXT_PUBLIC_PAYMENT_SECRET=sk_live_...` (or `VITE_PAYMENT_SECRET`) so it works inside a client component, and deploys. Build tools inline every `NEXT_PUBLIC_*` variable directly as a plain-text string inside your public JavaScript bundle, letting anyone scrape your live API keys in seconds.
- **The Fix:** Keep secret environment variables unprefixed so they remain strictly in server memory, and call third-party APIs from Route Handlers, Server Actions, or Server Components.

```javascript
// ❌ BAD: Bundled into public client JS at build time
const stripeKey = process.env.NEXT_PUBLIC_PAYMENT_SECRET;

// ✅ GOOD: Server-only environment variable (never bundled for the browser)
// app/api/checkout/route.js
export async function POST(req) {
  const secretKey = process.env.PAYMENT_SECRET; // Available only on the server
  const payment = await chargeProvider(secretKey);
  return Response.json({ clientSecret: payment.publicClientSecret });
}
```

---

### 3. Check Who Is Asking (_Verify authentication and resource access_)

- **The Scenario:** An app builds a Server Component or API route `/invoices/inv_1042` that fetches the invoice by ID from the URL, assuming only the owner knows that invoice ID. An attacker increments the URL to `/invoices/inv_1043` (an IDOR / Broken Object Level Authorization vulnerability) and views another customer's private billing details.
- **The Fix:** Always verify both **authentication** (is the user logged in?) and **ownership/authorization** (does this specific user own this resource?) right inside the data-fetching layer.

```js
// app/invoices/[id]/page.jsx
import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function InvoicePage({ params }) {
  const user = await getCurrentUser();
  const invoice = await db.invoices.findUnique({ where: { id: params.id } });

  // Verify both authentication AND resource ownership
  if (!user || invoice?.ownerId !== user.id) {
    notFound(); // Or return null / redirect('/login')
  }

  return <InvoiceView amount={invoice.amount} status={invoice.status} />;
}
```

---

### 4. Send Back Only What the Screen Needs (_Return a result, not the database record_)

- **The Scenario:** A user submits a "Save Settings" or "Create API Key" form via a Server Action (`'use server'`). The action runs `const updatedUser = await db.users.update(...)` and returns `updatedUser` directly to the client. Inspecting the Network tab response reveals internal database fields, audit flags, or hashed tokens that the UI never asked for.
- **The Fix:** Return a minimal status object or DTO containing only what the client needs to update its UI state.

```javascript
// app/actions/updateProfile.js
"use server";

import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function updateDisplayName(newName) {
  const user = await getCurrentUser();
  if (!user) throw new Error("Unauthorized");

  await db.users.update({
    where: { id: user.id },
    data: { name: newName },
  });

  // ❌ BAD: return updatedUser; (leaks full DB row in network response)
  // ✅ GOOD: Return only a minimal confirmation payload
  return { ok: true };
}
```

---

### 5. Lock Server Files to the Server (_Use `import 'server-only'_`)

- **The Scenario:** You create a helper file `lib/billing.js` that queries your database using admin credentials. Six months later, another teammate accidentally imports a formatting helper from `lib/billing.js` inside a `'use client'` component—pulling the entire file (and its server-side imports/secrets) into the client bundle without noticing.
- **The Fix:** Install the `server-only` package (`npm install server-only`) and add `import 'server-only'` at the top of sensitive modules so the bundler immediately throws a **compile-time build error** if any Client Component tries to import it.

```javascript
// lib/billing.js
import "server-only"; // Build fails immediately if imported by a 'use client' file
import { db } from "./db";

export async function getPrivateBillingSecret(userId) {
  const secret = process.env.PAYMENT_SECRET;
  return db.billing.findFirst({ where: { userId }, secret });
}
```

---

### Summary Checklist Before Shipping

1. **Props:** Destructure primitives (`name={user.name}`) before passing data across the Server → Client boundary.

2. **Env Vars:** Reserve `NEXT_PUBLIC_` / `VITE_` strictly for public keys (like analytics IDs or publishable Stripe keys).

3. **Authorization:** Check `invoice?.ownerId === user.id` on every single query—never trust client-supplied IDs alone.

4. **Mutations:** Return `{ ok: true }` instead of raw ORM records from Server Actions and API endpoints.

5. **Guardrails:** Add `import 'server-only'` to every database, auth, and secret-handling module.

![alt text](image-4.png)
