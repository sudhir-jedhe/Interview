# Four Subtle Bugs in the Current Snippet

This `useAsync.md` pattern is a classic interview staple—having a single `{ status, value, error }` state object prevents impossible UI states (like `isLoading: true` and `error !== null` at the same time), and pairing `useCallback` with `immediate` gives callers clean control over both mount-time and manual execution.

Before dropping it into your repository or using it in a live coding round, here is a focused review of the **subtle bugs hiding in this snippet**:

---

### **1. Four Subtle Bugs in the Current Snippet**

- **Race conditions & unmounted state updates:**
  If `refetch()` is called twice in quick succession (or the component unmounts while `asyncFn()` is still pending), the older, slower promise can resolve _after_ the newer one and overwrite fresh `value`/`error` state.
- **Fix:** Track a monotonic `callIdRef` (and an `isMountedRef` cleared on unmount) so only the **latest active call** is allowed to commit state.

- **Infinite loop with inline `asyncFn`:**
  Because `refetch` lists `[asyncFn]` in its dependencies and `useEffect` lists `[refetch, immediate]`, passing an inline arrow function like `useAsync(() => fetch('/api'), true)` recreates `refetch` on every render and triggers an **infinite fetch loop**.
- **Fix:** Store the latest `asyncFn` in a `useRef` (the exact pattern used in `react-use-kit`'s `useInterval` and `useEventListener`) so `refetch` has a permanently stable reference.

- **`refetch()` cannot forward arguments:**
  Currently `refetch` calls `asyncFn()` with no arguments, so callers can't reuse it for parameterized calls like `refetch(userId)`. Forwarding `...args: Args` makes it far more versatile.
- **Swallowed rejections / non-returning `value`:**
  `asyncFn().then(...).catch(...)` catches errors internally so callers doing `await refetch()` can't easily tell if it succeeded or threw. Returning `response` (or resolving cleanly) keeps programmatic usage predictable.

---

### **2. Quick UX Enhancement**

- Add `isIdle`, `isPending`, `isSuccess`, and `isError` convenience booleans derived from `status` so consumers don't repeat `status === 'pending'` everywhere.

Compare useAsync, useFetch, and React 19's useActionState showing when to choose each for async operations in React 18/19.

**`useFetch`**, **`useAsync`**, and React 19's **`useActionState`** all handle asynchronous state in React, but they are designed around three distinct triggers: **declarative URL reads**, **imperative or arbitrary async functions**, and **form/user-action mutations**.

---

### **1. Side-by-Side Comparison**

| Feature                            | `useFetch(url, options)`                          | `useAsync(asyncFn, immediate)`                                                     | `useActionState(action, initialState)`                                                |
| ---------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| **Package / Origin**               | Custom hook (`react-use-kit`)                     | Custom hook (`useAsync.md`)                                                        | Built-in (`react` 19)                                                                 |
| **Primary Job**                    | Declarative HTTP `GET` reads tied to a URL        | Wrapping _any_ Promise-returning function (SDK calls, `Promise.all`, auth, timers) | Managing form submissions and action mutations with built-in pending state            |
| **Trigger Model**                  | Automatic on mount or when `url`/`options` change | Manual (`refetch(...args)`) or on mount (`immediate = true`)                       | Triggered by `<form action={formAction}>` or `startTransition(() => formAction(...))` |
| **Cancellation / Race Safety**     | Built-in `AbortController` + `response.ok` check  | Needs a `callIdRef` + `isMountedRef` guard                                         | Handled by React's Transition / Action queue                                          |
| **State Shape**                    | `{ data, error, loading }`                        | `{ status, value, error, refetch }`                                                | `[state, formAction, isPending]`                                                      |
| **Form / Progressive Enhancement** | No                                                | No                                                                                 | Yes (works cleanly with `FormData` and `useFormStatus`)                               |

---

### **2. When to Choose Each (with Examples)**

#### **Choose `useFetch` for simple, URL-driven data reads**

Best when you just need to fetch JSON from an endpoint whenever a URL or query parameter changes, and you want automatic cancellation on unmount or rapid URL changes.

```js
function UserProfile({ userId }: { userId: string }) {
  const { data, loading, error } = useFetch<{ name: string }>(
    `/api/users/${userId}`
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  return <h2>{data?.name}</h2>;
}

```

#### **Choose `useAsync` for arbitrary or imperative async workflows**

Best when the async work isn't a plain `fetch(url)`—for example, calling a third-party SDK (Stripe, Firebase, IndexedDB), composing multiple API calls with `Promise.all`, or letting the user manually click a **Retry / Export / Generate** button.

```js
function ReportExporter({ userId }: { userId: string }) {
  const { status, value, error, refetch } = useAsync(
    () => generatePdfReport(userId),
    false // Do not run on mount; wait for button click
  );

  return (
    <div>
      <button onClick={() => refetch()} disabled={status === 'pending'}>
        {status === 'pending' ? 'Generating...' : 'Export PDF'}
      </button>
      {status === 'success' && <a href={value}>Download Report</a>}
      {status === 'error' && <p>{String(error)}</p>}
    </div>
  );
}

```

#### **Choose `useActionState` (React 19) for form submissions and mutations**

Best when handling `POST`/`PUT`/`DELETE` mutations tied to a `<form>` or user action where you want React to manage `isPending`, receive `prevState` + `FormData`, and integrate seamlessly with `useFormStatus` and `useOptimistic`.

```js
import { useActionState } from 'react';

async function updateEmail(prevState: { error: string | null; email: string }, formData: FormData) {
  const email = formData.get('email')?.toString().trim() ?? '';
  if (!email.includes('@')) {
    return { error: 'Enter a valid email.', email: prevState.email };
  }

  const res = await fetch('/api/email', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });

  if (!res.ok) return { error: 'Save failed.', email: prevState.email };
  return { error: null, email };
}

function EmailSettings({ currentEmail }: { currentEmail: string }) {
  const [state, formAction, isPending] = useActionState(updateEmail, {
    error: null,
    email: currentEmail,
  });

  return (
    <form action={formAction}>
      <input name="email" defaultValue={state.email} />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Saving...' : 'Save'}
      </button>
      {state.error && <p>{state.error}</p>}
    </form>
  );
}

```

---

### **3. Quick Decision Guide**

- Fetching JSON from a URL on render/change? → **`useFetch`** (or TanStack Query / SWR when you need caching, retries, and deduplication).
- Running a non-`fetch` Promise or needing explicit manual `refetch()` control? → **`useAsync`**.
- Submitting a `<form>` or running a React 19 mutation with `prevState` + `isPending`? → **`useActionState`**.
