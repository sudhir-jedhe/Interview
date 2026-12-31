In React, the **render phase must always be a pure calculation**.

A component is pure when it acts like a mathematical function: given the exact same inputs (props, state, and context), it will **always return the exact same JSX**, without modifying any pre-existing variables or objects outside its own scope.

---

### The Core Rule of React Rendering

> **Components must be idempotent:** Rendering can be called multiple times, aborted midway, or executed in parallel (Concurrent Mode) without changing the state of the system or producing observable side effects.

```
Props + State + Context ──▶ [ Pure Calculation ] ──▶ Returns JSX Elements

```

---

### The Rules of Pure Rendering

#### 1. Mind Your Own Business (No External Mutations)

A component should never mutate variables, objects, or arrays that existed before the render call started.

```tsx
// ❌ IMPURE: Mutates a variable outside the component
let renderCount = 0;
function Header({ title }: { title: string }) {
  renderCount++; // Side effect!
  return <h1>{title} (Rendered {renderCount} times)</h1>;
}

// ❌ IMPURE: Mutates incoming props
function UserList({ users }: { users: User[] }) {
  users.push({ id: 'guest', name: 'Guest' }); // Mutates parent's array!
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}

// ✅ PURE: Local mutations created WITHIN the render are completely fine
function UserListPure({ users }: { users: User[] }) {
  const localUsers = [...users, { id: 'guest', name: 'Guest' }]; // Fresh array
  return <ul>{localUsers.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}

```

#### 2. Same Inputs, Same Output (Deterministic Calculation)

Given identical props, state, and context, the component must render identical JSX.

* **Never generate random values in render:** Calling `Math.random()`, `crypto.randomUUID()`, or `Date.now()` during render produces hydration mismatches and non-deterministic trees. Use `useId()` for stable IDs or pass timestamps as props.
* **Never read non-reactive browser state during render:** Reading `window.innerWidth`, `document.cookie`, or `localStorage` during render breaks determinism across environments (SSR vs Client).

#### 3. No Side Effects in the Component Body

The body of your component function should only calculate JSX. Side effects belong strictly in **Event Handlers** (e.g., `onClick`, `onSubmit`) or **Effects** (`useEffect`).

```tsx
function BadProfile({ userId }: { userId: string }) {
  // ❌ IMPURE: Network requests and DOM writes directly in render body
  fetch(`/api/user/${userId}`);
  document.title = 'Profile Page';

  return <div>Profile</div>;
}

function GoodProfile({ userId }: { userId: string }) {
  // ✅ PURE: Side effects delegated to useEffect
  useEffect(() => {
    document.title = 'Profile Page';
  }, []);

  return <div>Profile</div>;
}

```

---

### Pure Components vs. Memoization (`React.memo`)

In React, the term **Pure Component** refers to both the mathematical purity of the render function and the performance optimization technique of skipping renders when props have not changed.

* **Class Components:** `React.PureComponent` implemented a shallow comparison of `props` and `state` inside `shouldComponentUpdate`.
* **Functional Components:** `React.memo(Component)` performs a shallow comparison of current vs. previous props:

```tsx
import React, { memo } from 'react';

interface CardProps {
  title: string;
  count: number;
}

export const MetricCard = memo(function MetricCard({ title, count }: CardProps) {
  return (
    <div className="metric-box">
      <h3>{title}</h3>
      <p>{count}</p>
    </div>
  );
});

```

* If `props.title === prevProps.title` and `props.count === prevProps.count`, React skips executing `MetricCard` entirely and reuses the previous rendered output.
* *Note:* `React.memo` only works reliably if the component adheres to the **pure rendering rules** above.

---

### Summary: What Belongs Where

| Code Action                                  | Render Body          | Event Handler (`onClick`) | `useEffect` |
| -------------------------------------------- | -------------------- | ------------------------- | ----------- |
| **Calculate JSX markup**                     | ✅ Yes                | ❌ No                      | ❌ No        |
| **Transform / Filter data**                  | ✅ Yes                | ❌ No                      | ❌ No        |
| **Mutate local variables created in render** | ✅ Yes                | ✅ Yes                     | ✅ Yes       |
| **Mutate external / global variables**       | ❌ **Forbidden**      | ✅ Yes                     | ✅ Yes       |
| **Update React State (`setState`)**          | ⚠️ *Conditional only* | ✅ Yes                     | ✅ Yes       |
| **Fetch data / Network calls**               | ❌ **Forbidden**      | ✅ Yes                     | ✅ Yes       |
| **Attach DOM / Browser listeners**           | ❌ **Forbidden**      | ❌ No                      | ✅ Yes       |

This is a very important React concept for a **Senior React Developer interview**. Your explanation is mostly correct. Let's go deeper into render purity, why React requires it, and some tricky interview scenarios.

# **1. Why must React rendering be pure?**

React rendering is the process of calculating what the UI should look like based on the current props, state, and context.

```plaintext
Props + State + Context
          |
          v
    React Component
          |
          v
     JSX Output
          |
          v
       Commit
          |
          v
     Update DOM
```

React may execute a component multiple times before committing the result.

For example:

* A parent component re-renders.
* State changes.
* Context changes.
* React Strict Mode checks component behavior.
* Concurrent rendering may be interrupted and restarted.

If rendering contains side effects, repeated execution can cause unexpected behavior.

**Interview answer:**

"React requires rendering to be pure because it may render components multiple times, restart rendering, or discard an unfinished render. Pure rendering ensures that the same inputs produce the same UI without modifying external state."

# **2. What happens if we update state during rendering?**

Consider this example:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  setCount(count + 1);

  return <h1>{count}</h1>;
}
```

Incorrect

Why?

1. Component renders with count = 0.
2. During rendering, `setCount(1)` is called.
3. React schedules another render.
4. The component renders again and calls `setCount(2)`.
5. This continues and can result in an infinite render loop.

Correct implementation:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>{count}</h1>

      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
    </>
  );
}
```

**Important exception:** React allows a conditional update to the component's own state during rendering in specific cases, such as adjusting state based on previous props. This is an advanced pattern and should generally be avoided when derived values can be calculated directly.

# **3. Can we perform array operations during rendering?**

Yes. But distinguish between mutation of a newly created local value and mutation of existing data.

Correct

```javascript
function ProductList({ products }) {
  const sortedProducts = [...products].sort(
    (a, b) => a.price - b.price
  );

  return (
    <ul>
      {sortedProducts.map(product => (
        <li key={product.id}>
          {product.name}
        </li>
      ))}
    </ul>
  );
}
```

Incorrect

```javascript
function ProductList({ products }) {
  products.sort((a, b) => a.price - b.price);

  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>
          {product.name}
        </li>
      ))}
    </ul>
  );
}
```

Why is the second example incorrect?

Because `sort()` mutates the original array received through props.

Other mutating methods to watch out for:

| Mutating method | Immutable alternative               |
| --------------- | ----------------------------------- |
| `push()`        | `[...array, item]`                  |
| `pop()`         | `array.slice(0, -1)`                |
| `splice()`      | `filter()` or `toSpliced()`         |
| `sort()`        | `[...array].sort()` or `toSorted()` |
| `reverse()`     | `[...array].reverse()`              |

# **4. What is the difference between render phase and commit phase?**

This is a common senior-level interview question.

| Render phase                    | Commit phase                  |
| ------------------------------- | ----------------------------- |
| Calculates the next UI          | Applies changes to the DOM    |
| Calls component functions       | Updates DOM nodes             |
| Should be pure                  | Performs committed UI changes |
| Can be interrupted or discarded | Applies the selected changes  |

Example:

```javascript
function Profile() {
  console.log("Render phase");

  useEffect(() => {
    console.log("Effect after commit");
  }, []);

  return <h1>My Profile</h1>;
}
```

The render log happens when React executes the component. The effect runs after the relevant commit and generally after the browser has had an opportunity to paint.

`useLayoutEffect` runs after DOM mutations but before the browser repaints.

# **5. Why does React Strict Mode render components twice?**

In development, Strict Mode intentionally performs additional checks to help identify impure rendering and unsafe effect behavior.

```javascript
import { StrictMode } from "react";

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

For example:

```javascript
function UserProfile() {
  console.log("Component rendered");

  return <h1>User Profile</h1>;
}
```

You may see the render log twice during initial mounting in development.

**Important:**

* This is a development-only check.
* It does not mean React always renders twice in production.
* Effects also receive an additional setup/cleanup cycle during the relevant Strict Mode development checks.

A good interview answer:

"Strict Mode helps identify impure rendering and missing effect cleanup by intentionally invoking component rendering and effect setup/cleanup additional times in development."

# **6. Is React.memo the same as pure rendering?**

No. This is an important distinction in your notes.

| Pure rendering                             | React.memo                                  |
| ------------------------------------------ | ------------------------------------------- |
| A correctness principle                    | Performance optimization                    |
| Same inputs should produce the same output | Can skip rendering when props compare equal |
| Prevents render-time side effects          | Reduces unnecessary component renders       |
| Applies to all components                  | Optional optimization                       |

Example:

```javascript
import React, { memo } from "react";

const UserCard = memo(function UserCard({ user }) {
  console.log("UserCard rendered");

  return <h2>{user.name}</h2>;
});
```

React.memo uses shallow prop comparison by default.

If the parent passes a newly created object on every render, the reference changes:

```javascript
<UserCard user={{ name: "John" }} />
```

Even though the object contents are identical, React.memo may render the component again because the object reference is different.

You can stabilize the object with `useMemo` when there is a demonstrated performance benefit.

# **7. Real-world scenario: Why should API calls not happen during rendering?**

Imagine a banking dashboard.

```javascript
function AccountDetails({ accountId }) {
  fetch(`/api/accounts/${accountId}`);

  return <h2>Account Details</h2>;
}
```

This is incorrect because every render can initiate another API request.

Instead:

```javascript
function AccountDetails({ accountId }) {
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchAccount() {
      try {
        setLoading(true);

        const response = await fetch(
          `/api/accounts/${accountId}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to load account");
        }

        const data = await response.json();
        setAccount(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchAccount();

    return () => controller.abort();
  }, [accountId]);

  if (loading) return <p>Loading...</p>;

  return <h2>{account?.accountNumber}</h2>;
}
```

Now the API request runs in an effect when `accountId` changes rather than during rendering.

For production applications, a data-fetching library such as TanStack Query can additionally handle caching, deduplication, retries, and request lifecycle management.

# **8. Senior React interview questions**

**Test your understanding**

8/8 completed

**1. Can we use map(), filter(), and reduce() during rendering?**

Yes. These operations are appropriate when they don't mutate existing data. They calculate derived UI values.

**2. Can we use Date.now() inside a component?**

Technically yes, but it produces a different value on separate renders. For deterministic rendering, pass a timestamp as a prop or calculate it in an appropriate event/effect.

**3. Can we update a ref during rendering?**

Avoid reading or writing refs during rendering except for initialization. Ref mutations are generally appropriate in event handlers and effects.

**4. Why can React interrupt rendering?**

Concurrent rendering allows React to prioritize updates and work on rendering without blocking the main thread for too long. An unfinished render can be restarted or discarded.

**5. Can we call setState inside useEffect?**

Yes. Effects are designed for synchronization with external systems, and state updates can be appropriate there. Avoid unnecessary effects for values that can be derived during rendering.

**6. Is console.log() during rendering a side effect?**

Yes, logging is an observable side effect, although it is commonly used for debugging. Never rely on render logs executing a specific number of times.

**7. Does React.memo make a component pure?**

No. React.memo optimizes rendering using prop comparison. The component must still follow render purity rules.

**8. Can a component generate a random number during rendering?**

Avoid it when the value must remain stable. Generate it in an event handler or initialize state appropriately. For stable React-generated IDs, use useId().

Reset answers

## **Final interview summary**

Remember these five rules:

1. Rendering should calculate JSX, not perform side effects.
2. Never mutate props, state, or external objects during rendering.
3. Use event handlers for user-triggered actions.
4. Use effects to synchronize with external systems.
5. `React.memo` is a performance optimization, not a replacement for pure rendering.

**One important senior-level distinction:** Pure rendering does not mean React must return the exact same JSX object reference. It means the rendered result should be equivalent for the same inputs, without observable side effects.
