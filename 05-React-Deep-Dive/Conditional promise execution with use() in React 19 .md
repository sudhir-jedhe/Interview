Unlike standard React hooks (`useState`, `useEffect`, `useMemo`), the **`use()` API is not bound by the traditional Rules of Hooks**. You can call `use()` conditionally inside **`if` statements, ternary operators, `switch` blocks, loops, and after early returns**.

This allows you to defer suspending a component and reading a Promise until specific conditions (such as user interactions, role checks, or prop flags) are met.

---

### 1. Conditional Unwrapping of Optional Streams

When data is only needed under specific conditions (e.g., when a user expands an accordion, opens a tab, or toggles comments), place `use()` inside an `if` statement:

```tsx
'use client';

import { use } from 'react';

interface CommentsProps {
  isOpen: boolean;
  commentsPromise?: Promise<Array<{ id: string; text: string }>>;
}

export function PostComments({ isOpen, commentsPromise }: CommentsProps) {
  // 1. Guard clause: Do not suspend if comments are collapsed
  if (!isOpen || !commentsPromise) {
    return <p className="text-gray-500 text-sm">Comments are hidden.</p>;
  }

  // 2. Conditional suspension: Suspends ONLY when `isOpen` is true
  const comments = use(commentsPromise);

  return (
    <ul className="space-y-2 mt-2">
      {comments.map((comment) => (
        <li key={comment.id} className="p-2 border rounded bg-gray-50">
          {comment.text}
        </li>
      ))}
    </ul>
  );
}

```

* **When `isOpen === false`:** The component renders immediately without suspending or touching the pending promise.
* **When `isOpen` changes to `true`:** React executes `use(commentsPromise)`, suspends the component to the nearest `<Suspense>` boundary, and renders the comment list once resolved.

---

### 2. Branching Between Multiple Promises (Role / Tab Switching)

You can conditionally select and unwrap different promise streams using standard JavaScript branching:

```tsx
'use client';

import { use } from 'react';

interface MetricsProps {
  role: 'admin' | 'viewer';
  adminPromise: Promise<{ revenue: number; serverHealth: string }>;
  viewerPromise: Promise<{ publicViews: number }>;
}

export function DashboardMetrics({ role, adminPromise, viewerPromise }: MetricsProps) {
  if (role === 'admin') {
    // Unwraps admin data; suspends strictly on adminPromise
    const data = use(adminPromise);
    return (
      <div className="p-4 bg-purple-50 border border-purple-200 rounded">
        <h3>Admin Analytics</h3>
        <p>Revenue: ${data.revenue.toLocaleString()}</p>
        <p>Health: {data.serverHealth}</p>
      </div>
    );
  }

  // Unwraps viewer data; suspends strictly on viewerPromise
  const publicData = use(viewerPromise);
  return (
    <div className="p-4 bg-gray-50 border border-gray-200 rounded">
      <h3>Public Views</h3>
      <p>Total Views: {publicData.publicViews.toLocaleString()}</p>
    </div>
  );
}

```

---

### 3. Early Return Guards Before `use()`

`use()` can be placed after early return statements without violating React lifecycle constraints:

```tsx
'use client';

import { use } from 'react';

interface OrderProps {
  orderId?: string | null;
  orderPromise?: Promise<{ id: string; total: number; status: string }>;
}

export function OrderSummary({ orderId, orderPromise }: OrderProps) {
  // Early return if missing inputs
  if (!orderId) {
    return <div className="text-gray-400">Please select an order.</div>;
  }

  if (!orderPromise) {
    return <div className="text-amber-500">Order stream not initialized.</div>;
  }

  // Safely executed only when inputs are valid
  const order = use(orderPromise);

  return (
    <div className="p-3 border rounded">
      <h4>Order #{order.id}</h4>
      <p>Status: {order.status}</p>
      <p>Total: ${order.total.toFixed(2)}</p>
    </div>
  );
}

```

---

### The #1 Anti-Pattern: Creating Promises in the Render Body

While **unwrapping** with `use()` can be conditional, **instantiating a Promise directly inside the render pass is strictly forbidden**:

```tsx
// ❌ WRONG: Creates a new Promise instance on EVERY render pass
function BadComponent({ id, shouldFetch }) {
  if (shouldFetch) {
    // ⚠️ Causes an infinite Suspense loop / memory leak!
    const data = use(fetch(`/api/data/${id}`).then((res) => res.json()));
    return <div>{data.title}</div>;
  }
  return null;
}

```

#### Where to Create the Promise Safely

1. **Server Components:** Initiate the fetch in a Server Component without `await` and stream it down as a prop.
2. **Event Handlers / Actions:** Create the Promise inside an event callback (`onClick`, `startTransition`) and store its reference in state (`useState(promise)`).
3. **Server Cache:** Wrap server-side data fetchers with `React.cache()` to ensure stable reference equality across renders.

---

### Rules of Hooks Comparison

| Hook / API                   | Allowed in `if` / `switch` | Allowed in Loops | Allowed After Early Return | Suspends on Pending Promise     |
| ---------------------------- | -------------------------- | ---------------- | -------------------------- | ------------------------------- |
| **`useState` / `useEffect**` | ❌ No                       | ❌ No             | ❌ No                       | ❌ No                            |
| **`useContext(Context)`**    | ❌ No                       | ❌ No             | ❌ No                       | ❌ No                            |
| **`use(Context)`**           | ✅ **Yes**                  | ✅ **Yes**        | ✅ **Yes**                  | ❌ No                            |
| **`use(Promise)`**           | ✅ **Yes**                  | ✅ **Yes**        | ✅ **Yes**                  | ✅ **Yes** (inside `<Suspense>`) |

Your notes explain an important React 19 feature correctly: the use() API is an exception to the traditional Rules of Hooks. It can be called conditionally, inside loops, and after early returns.

However, there are a few important corrections and senior-level nuances to make this interview-ready.

1. What is use() in React 19?
React's use() API reads a resource during rendering.

It supports two important use cases:

1. use(promise) — reads the result of a Promise.
2. use(context) — reads a Context value.
When reading a Promise:

- If it is fulfilled, use() returns its resolved value.
* If it is pending, React suspends rendering and the nearest Suspense boundary can display its fallback.
* If it is rejected, the error is propagated to the nearest Error Boundary.
Unlike ordinary Hooks, use() can be called conditionally.

2. Your examples: what is correct?
Example Valid? Explanation
use(promise) inside if Yes Conditional Promise reading is supported.
use(promise) inside switch Yes Normal JavaScript branching is allowed.
use(promise) inside a loop Yes Unlike ordinary Hooks, use can be called in loops.
use(promise) after an early return Yes It does not need to be called on every render.
useState() inside if No Ordinary Hooks must follow the Rules of Hooks.
Your first three examples are valid patterns, assuming the Promise is stable and the component is rendered under an appropriate Suspense boundary.
2. Important missing restriction: use() cannot be inside try/catch
Although use() can be conditional, it cannot be wrapped in a try/catch block.

Incorrect:
function UserProfile({ userPromise }) {
  try {
    const user = use(userPromise);
    return <h2>{user.name}</h2>;
  } catch (error) {
    return <p>Something went wrong</p>;
  }
}

Correct:
function UserProfile({ userPromise }) {
  const user = use(userPromise);

  return <h2>{user.name}</h2>;
}

Handle pending and rejected Promises using the appropriate boundaries:
<ErrorBoundary fallback={<p>Unable to load user.</p>}>
  <Suspense fallback={<p>Loading user...</p>}>
    <UserProfile userPromise={userPromise} />
  </Suspense>
</ErrorBoundary>

* Suspense handles the pending state.
* Error Boundary handles the rejected state.

4. Promise creation: an important distinction
Your anti-pattern is correct in principle, but the explanation needs a little precision.

Consider:
function BadComponent({ id }) {
  const data = use(
    fetch(`/api/users/${id}`).then(res => res.json())
  );

  return <h2>{data.name}</h2>;
}

Every render creates a new Promise. If React retries rendering because the Promise is pending, it can encounter another Promise instead of the original one.

This can lead to repeated suspension and prevent the component from resolving correctly.

The rule is: keep the Promise reference stable across renders.
Option A: Create the Promise in a Server Component
// Server Component
export default function Page() {
  const userPromise = fetchUser();

  return <UserProfile userPromise={userPromise} />;
}

// Client Component
'use client';

import { use } from 'react';

function UserProfile({ userPromise }) {
  const user = use(userPromise);

  return <h2>{user.name}</h2>;
}

This is a useful React Server Components pattern: start the request on the server and pass the Promise to a Client Component.
Option B: Create the Promise in an event handler
'use client';

import { use, useState, Suspense } from 'react';

function Comments() {
  const [commentsPromise, setCommentsPromise] = useState(null);

  function handleOpen() {
    setCommentsPromise(fetchComments());
  }

  return (
    <>
      <button onClick={handleOpen}>
        Load comments
      </button>

      {commentsPromise && (
        <Suspense fallback={<p>Loading comments...</p>}>
          <CommentsList promise={commentsPromise} />
        </Suspense>
      )}
    </>
  );
}

function CommentsList({ promise }) {
  const comments = use(promise);

  return comments.map(comment => (
    <p key={comment.id}>{comment.text}</p>
  ));
}

Here, the Promise is created in the event handler and stored in state. Its reference remains stable across subsequent renders.
Option C: Use a server-side cache
React.cache() can memoize data-fetching functions in Server Components.

Important: React.cache() is intended for server-side use. For client-side applications, use an appropriate caching solution, such as TanStack Query or a framework-provided data cache.
5. Corrected Rules of Hooks comparison
API Conditional calls Loops After early return Can suspend?
useState No No No No
useEffect No No No No
useMemo No No No No
useContext No No No No
use(Context) Yes Yes Yes No
use(Promise) Yes Yes Yes Yes
Remember that use() must still be called from a React component or custom Hook, and not inside a try/catch.
6. Senior React interview questions
These are useful scenarios to understand beyond the basic definition.

Q1. What happens if a Promise passed to use() is pending?

React suspends rendering of that component and shows the nearest Suspense fallback.

Q2. What happens if the Promise rejects?

The rejection is propagated to the nearest Error Boundary.

Q3. Can we call use() inside a loop?

Yes. Unlike traditional Hooks, use() can be called inside loops and conditional branches.

Q4. Does use() automatically make an API request?

No. It reads a Promise. The application or framework is responsible for creating and managing that Promise.

Q5. Can we use use() with Context?

Yes.
const theme = use(ThemeContext);

It can also be called conditionally, unlike useContext().

Q6. Why shouldn't we create a Promise directly during every render?

Because React may retry rendering, and each render could create a different Promise. The Promise should be cached or otherwise kept stable.

Q7. Can use() replace useEffect for every API call?

No. They solve different problems. use() reads a Promise during rendering; useEffect synchronizes a component with external systems after rendering.
Final interview takeaway
React 19 introduced the use() API, which is a special exception to the Rules of Hooks. Unlike traditional Hooks, it can be called conditionally, inside loops, and after early returns.

When used with a Promise, it returns the resolved value, suspends rendering while the Promise is pending, and propagates rejected Promises to an Error Boundary.

The Promise must have a stable reference across renders. We should avoid creating a new Promise during every render.

It can also read Context values conditionally, making it more flexible than useContext().

Most important distinction: use() is not simply another version of useEffect or useState. It is a React API for reading resources during rendering.
