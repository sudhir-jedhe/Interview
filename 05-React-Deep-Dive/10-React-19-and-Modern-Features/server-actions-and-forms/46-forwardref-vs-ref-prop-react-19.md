# forwardRef vs a ref Prop (React 19+)

### 1. `forwardRef` vs a `ref` Prop (React 19+)

| Dimension                | `forwardRef` (Legacy / React 16.8–18)                                                                  | `ref` as a Standard Prop (React 19)                                                |
| ------------------------ | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| **API Pattern**          | Requires wrapping components in an HOC: `forwardRef<HTMLElement, Props>((props, ref) => ...)`.         | Accepted directly in the component signature: `function Input({ ref, ...props })`. |
| **Generics & Typing**    | Notoriously difficult TypeScript ergonomics when paired with generic component props (`<T,>`).         | Standard prop interface typing without wrapper generics (`ref?: React.Ref<T>`).    |
| **DevTools & Debugging** | Obscures component names in stack traces and React DevTools unless an explicit `displayName` is added. | Retains standard function names natively in traces and DevTools.                   |
| **Future Direction**     | Deprecated in React 19; retained only for backwards compatibility.                                     | The canonical pattern for forwarding DOM and component refs moving forward.        |

---

### 2. Manual Pending State vs `useActionState`

| Dimension            | Manual Pending State (`useState` + `useTransition`)                                                                   | `useActionState` (React 19)                                                                                                                         |
| -------------------- | --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mechanics**        | Requires manual orchestration across state setters: `setIsPending(true)`, `try/catch/finally`, and `startTransition`. | Bundles data, action dispatcher, and transition lifecycle into a single hook: `const [state, formAction, isPending] = useActionState(fn, initial)`. |
| **Form Integration** | Imperative `onSubmit` handler calling `e.preventDefault()` and coordinating local state.                              | Declarative `<form action={formAction}>` support; progressive enhancement capable (can submit before JS hydrates in SSR setups).                    |
| **Reset & Rollback** | Requires manually preserving the previous successful state to revert on caught errors.                                | Actions naturally accept `(previousState, formData)` to derive state transitions cleanly.                                                           |
| **Boilerplate**      | High: 3 separate states/refs (`data`, `error`, `isPending`) plus wrapped transition callers.                          | Low: single hook manages returned data/error state alongside `isPending`.                                                                           |

---

### 3. Manual Optimistic State vs `useOptimistic`

| Dimension               | Manual Optimistic State (`useState` + rollback)                                                                | `useOptimistic`                                                                                                                                                |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **State Sync**          | Two distinct `useState` calls (e.g., `optimisticList` vs `serverList`) or complex manual reconciliation logic. | Derives directly from actual state/props: `const [optimisticState, setOptimistic] = useOptimistic(state, updateFn)`.                                           |
| **Rollback Execution**  | Imperative: must store previous snapshot, capture errors in `catch`, and reset local state explicitly.         | **Automatic**: React automatically reverts `optimisticState` back to base `state` when the associated async Action / Transition finishes (success or failure). |
| **Transition Coupling** | Works anywhere, but prone to stale closures and out-of-order race conditions during rapid actions.             | Strictly tied to `startTransition` or `useActionState`; only persists while the pending transition is unresolved.                                              |

---

### 4. `useContext` vs `use(Context)`

| Dimension                  | `useContext`                                                                                                                 | `use(Context)` (React 19)                                                                                         |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Call Rules**             | Strictly bound by standard Rules of Hooks: must be at the top level, never inside loops, conditions, or after early returns. | **Usable conditionally**: Can be called inside `if` statements, ternary branches, and loops.                      |
| **Capability Scope**       | Exclusively reads React Context objects (`useContext(MyContext)`).                                                           | General-purpose unwrapping primitive: unwraps both React Context **and** Promises (`use(promise)` with Suspense). |
| **Performance Ergonomics** | Context consumption cannot be deferred past conditional early returns, triggering unneeded subscriptions.                    | Allows avoiding context subscriptions entirely if an earlier conditional branch returns before reading it.        |

---

### 5. `useRef` Workaround vs `useEffectEvent`

When an effect needs to read a rapidly changing value/callback without declaring it as a dependency (to prevent re-running the effect):

#### The Legacy `useRef` Workaround

```typescript
function useChatRoom({ roomId, onReceiveMessage }) {
  const onReceiveRef = useRef(onReceiveMessage);

  // Synchronize ref on every render
  useEffect(() => {
    onReceiveRef.current = onReceiveMessage;
  });

  useEffect(() => {
    const connection = createConnection(roomId);
    connection.on("message", (msg) => onReceiveRef.current(msg));
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]); // onReceiveMessage omitted via ref mutation
}
```

- **Drawbacks**: Verbose boilerplate; reading mutable refs during rendering violates concurrent rendering safety; manual sync effects introduce subtle phase timing issues in Strict Mode.

#### The `useEffectEvent` Pattern

```typescript
import { useEffect, useEffectEvent } from "react";

function useChatRoom({ roomId, onReceiveMessage }) {
  // Stable function reference that always sees the latest render's closure
  const onMessage = useEffectEvent((msg) => {
    onReceiveMessage(msg);
  });

  useEffect(() => {
    const connection = createConnection(roomId);
    connection.on("message", (msg) => onMessage(msg));
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]); // onMessage is an Effect Event: strictly omitted from deps
}
```

- **Core Distinction**: `useEffectEvent` creates a non-reactive function. React guarantees it has access to the latest props/state at call time, but **forbids** it from being added to dependency arrays. Unlike `useRef`, the compiler and linter enforce that effect events can only be called from inside Effects, preserving concurrent safety.

### 1. `forwardRef` vs `ref` as a Prop

#### Example 1A: Wrapped Custom Input Field

Before React 19, passing a ref into a custom design-system input required wrapping the component in `forwardRef`.

```js
// Legacy Pattern (React 18 & below)
import React, { forwardRef } from 'react';

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ label, ...props }, ref) => {
    return (
      <label className="field">
        <span>{label}</span>
        <input ref={ref} {...props} />
      </label>
    );
  }
);
TextInput.displayName = 'TextInput'; // Required for clear DevTools debugging

```

In React 19, `ref` is a standard prop. You write ordinary functions without HOC wrappers or manual display name assignments.

```js
// Modern Pattern (React 19)
import React from 'react';

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  ref?: React.Ref<HTMLInputElement>;
}

export function TextInput({ label, ref, ...props }: TextInputProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <input ref={ref} {...props} />
    </label>
  );
}

```

#### Example 1B: Generic Dropdown or List Component

TypeScript generic typing with `forwardRef` required awkward function assertions or double-casting.

```js
// Modern Pattern: Straightforward TypeScript Generics
interface SelectOption<T> {
  label: string;
  value: T;
}

interface SelectProps<T> {
  options: SelectOption<T>[];
  onSelect: (val: T) => void;
  ref?: React.Ref<HTMLUListElement>;
}

export function CustomSelect<T>({ options, onSelect, ref }: SelectProps<T>) {
  return (
    <ul ref={ref} role="listbox">
      {options.map((opt) => (
        <li key={String(opt.value)} onClick={() => onSelect(opt.value)}>
          {opt.label}
        </li>
      ))}
    </ul>
  );
}

```

---

### 2. Manual Pending State vs `useActionState`

#### Example 2A: Profile Update Form

Comparing manual async state orchestration with the declarative `useActionState` action handler.

```js
// Manual Pattern: 3 state variables + try/finally
import { useState, useTransition } from 'react';

export function ProfileFormManual({ user, updateNameApi }) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newName = formData.get('name') as string;

    startTransition(async () => {
      try {
        setError(null);
        await updateNameApi(newName);
      } catch (err: any) {
        setError(err.message);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" defaultValue={user.name} />
      <button type="submit" disabled={isPending}>Save</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

```

With `useActionState`, React natively tracks the async action lifecycle, passes previous state, and binds directly to native `<form action>` attributes.

```js
// Modern Pattern: useActionState
import { useActionState } from 'react';

interface State {
  error: string | null;
  success: boolean;
}

export function ProfileFormModern({ user, updateNameApi }) {
  const [state, formAction, isPending] = useActionState(
    async (prevState: State, formData: FormData): Promise<State> => {
      try {
        await updateNameApi(formData.get('name') as string);
        return { error: null, success: true };
      } catch (err: any) {
        return { error: err.message, success: false };
      }
    },
    { error: null, success: false }
  );

  return (
    <form action={formAction}>
      <input name="name" defaultValue={user.name} />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Saving...' : 'Save'}
      </button>
      {state.error && <p className="error">{state.error}</p>}
      {state.success && <p className="success">Profile saved!</p>}
    </form>
  );
}

```

#### Example 2B: Quantity Increment / Shopping Cart Line Item

```js
import { useActionState } from 'react';

async function updateCartQuantity(prevQuantity: number, formData: FormData) {
  const delta = Number(formData.get('delta'));
  const nextQuantity = Math.max(1, prevQuantity + delta);
  await fetch('/api/cart/item', {
    method: 'PATCH',
    body: JSON.stringify({ quantity: nextQuantity }),
  });
  return nextQuantity;
}

export function CartItemCounter({ initialQty }: { initialQty: number }) {
  const [qty, formAction, isPending] = useActionState(updateCartQuantity, initialQty);

  return (
    <form action={formAction} style={{ display: 'flex', gap: 8 }}>
      <button name="delta" value="-1" disabled={isPending}>-</button>
      <span>{qty}</span>
      <button name="delta" value="1" disabled={isPending}>+</button>
    </form>
  );
}

```

---

### 3. Manual Optimistic State vs `useOptimistic`

#### Example 3A: Instant Message Feed

Manual optimistic updates force you to cache snapshot copies and write rollbacks in `catch` blocks. `useOptimistic` resets automatically once the async operation completes.

```js
// Modern Pattern: useOptimistic
import { useOptimistic, useTransition, useState } from 'react';

interface Message {
  id: string;
  text: string;
  sending?: boolean;
}

export function ChatRoom({ initialMessages, sendMessageApi }) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [, startTransition] = useTransition();

  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (currentMessages, newMessageText: string) => [
      ...currentMessages,
      { id: 'temp-' + Date.now(), text: newMessageText, sending: true },
    ]
  );

  const handleSend = (formData: FormData) => {
    const text = formData.get('message') as string;

    startTransition(async () => {
      // 1. Immediately renders temporary pending item in the UI
      addOptimisticMessage(text);

      // 2. Network call executes
      const savedMessage = await sendMessageApi(text);

      // 3. Update real state (optimistic overlay clears automatically)
      setMessages((prev) => [...prev, savedMessage]);
    });
  };

  return (
    <div>
      <ul>
        {optimisticMessages.map((m) => (
          <li key={m.id} style={{ opacity: m.sending ? 0.5 : 1 }}>
            {m.text} {m.sending && '(sending...)'}
          </li>
        ))}
      </ul>
      <form action={handleSend}>
        <input name="message" required />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

```

#### Example 3B: Optimistic Like Button

```js
import { useOptimistic, useTransition, useState } from 'react';

export function LikeButton({ initialLikes, postId }: { initialLikes: number; postId: string }) {
  const [likes, setLikes] = useState(initialLikes);
  const [, startTransition] = useTransition();

  const [optimisticLikes, setOptimisticLikes] = useOptimistic(
    likes,
    (state, delta: number) => state + delta
  );

  const handleLike = () => {
    startTransition(async () => {
      setOptimisticLikes(1);
      const res = await fetch(`/api/posts/${postId}/like`, { method: 'POST' });
      const data = await res.json();
      setLikes(data.updatedCount);
    });
  };

  return (
    <button onClick={handleLike}>
      👍 {optimisticLikes}
    </button>
  );
}

```

---

### 4. `useContext` vs `use(Context)`

#### Example 4A: Conditional Theme Reading

`useContext` cannot be placed inside conditions or after early returns. `use(Context)` removes this constraint.

```js
// Using use(Context) conditionally
import { use, createContext } from 'react';

const ThemeContext = createContext<'light' | 'dark'>('light');

interface CardProps {
  useSystemDefault: boolean;
}

export function ThemedCard({ useSystemDefault }: CardProps) {
  // Safe in React 19: use() can run conditionally inside branches
  if (useSystemDefault) {
    return <div className="card-system">System Preset</div>;
  }

  const theme = use(ThemeContext);
  return <div className={`card-${theme}`}>Context Theme: {theme}</div>;
}

```

#### Example 4B: Unwrapping a Data Promise Alongside Context

The `use()` API handles both React contexts and data promises using the same interface.

```js
import { use, createContext, Suspense } from 'react';

const AuthContext = createContext<{ role: string }>({ role: 'guest' });

function AdminDashboard({ dataPromise }: { dataPromise: Promise<{ stats: string }> }) {
  const auth = use(AuthContext);

  if (auth.role !== 'admin') {
    return <p>Access Denied</p>;
  }

  // Promise is suspended only if the user passed the auth check
  const data = use(dataPromise);

  return <div>Admin Statistics: {data.stats}</div>;
}

export function AppContainer({ promise }) {
  return (
    <Suspense fallback={<p>Loading dashboard...</p>}>
      <AdminDashboard dataPromise={promise} />
    </Suspense>
  );
}

```

---

### 5. `useRef` Workaround vs `useEffectEvent`

#### Example 5A: Event Tracking Inside an Effect

When an analytics ping needs the latest state/props upon route or room change, but changing the callback itself must **not** re-trigger the effect.

```js
// Legacy Pattern: Manual ref synchronization
import { useEffect, useRef } from "react";

export function ChatAnalyticsWorkaround({ roomId, analyticsPayload }) {
  const savedPayloadRef = useRef(analyticsPayload);

  // Sync ref on every render cycle
  useEffect(() => {
    savedPayloadRef.current = analyticsPayload;
  });

  useEffect(() => {
    const socket = connectSocket(roomId);

    socket.on("connected", () => {
      // Must read from .current to get latest payload without re-running socket setup
      sendTrackingPing("/chat/join", savedPayloadRef.current);
    });

    return () => socket.disconnect();
  }, [roomId]); // Omitting analyticsPayload avoids disconnecting/reconnecting sockets
}
```

With `useEffectEvent`, React extracts the function from reactivity cleanly without ref mutation boilerplate:

```js
// Modern Pattern: useEffectEvent
import { useEffect, useEffectEvent } from "react";

export function ChatAnalyticsModern({ roomId, analyticsPayload }) {
  // onConnected is non-reactive: always reads fresh values, excluded from deps
  const onConnected = useEffectEvent(() => {
    sendTrackingPing("/chat/join", analyticsPayload);
  });

  useEffect(() => {
    const socket = connectSocket(roomId);

    socket.on("connected", () => {
      onConnected();
    });

    return () => socket.disconnect();
  }, [roomId]); // Only re-runs when roomId actually changes
}
```

#### Example 5B: Timer / Polling with Changing Interval Handler

```js
import { useEffect, useEffectEvent } from 'react';

export function LiveTicker({ onTick, intervalMs }: { onTick: () => void; intervalMs: number }) {
  // Bound to the latest closure of onTick
  const onTickEvent = useEffectEvent(() => {
    onTick();
  });

  useEffect(() => {
    const timer = setInterval(() => {
      onTickEvent();
    }, intervalMs);

    return () => clearInterval(timer);
  }, [intervalMs]); // Changing onTick callback will never reset the running timer
}

```
