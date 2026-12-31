# **React 18 vs React 19: Senior Interview Preparation**

Your notes cover the major changes, but a few answers need qualification to make them technically accurate in a senior-level interview.

The biggest distinction:

- **React 18:** Concurrent rendering capabilities, automatic batching, transitions, Suspense improvements, and modern SSR.
- **React 19:** Actions, form improvements, new hooks, `ref` as a prop, improved Server Component support, and new rendering APIs.

One important version distinction: `useEffectEvent` and `<Activity>` belong to **React 19.2**, not the original React 19.0 release.

# **Part 1: React 18 — Rendering and Performance**

## **1. React 18 vs React 19 in one line?**

**React 18:** Introduced concurrent rendering capabilities and improved application responsiveness.

**React 19:** Improved async actions, forms, Server Components integration, and developer ergonomics.

Interview tip: React 19 builds on React 18's rendering architecture; it doesn't replace concurrent rendering.

## **2. What is concurrent rendering?**

Concurrent rendering allows React to work on rendering updates without requiring every render to finish synchronously.

React can:

- Start rendering.
- Pause lower-priority rendering work.
- Process more urgent updates.
- Resume or discard previous rendering work.

### **Example**

Imagine a search screen with:

- A search input.
- A list containing thousands of records.

Without a transition, typing can compete with the expensive list update.

```javascript
import { useState, useTransition } from "react";

function Search() {
  const [query, setQuery] = useState("");
  const [filteredQuery, setFilteredQuery] = useState("");

  const [isPending, startTransition] = useTransition();

  function handleChange(event) {
    const value = event.target.value;

    // Urgent update
    setQuery(value);

    // Non-urgent update
    startTransition(() => {
      setFilteredQuery(value);
    });
  }

  return (
    <>
      <input value={query} onChange={handleChange} />

      {isPending && <p>Updating results...</p>}

      <ExpensiveList query={filteredQuery} />
    </>
  );
}
```

### **Important correction**

`createRoot()` enables the modern React root and concurrent features. It does not mean every update automatically becomes interruptible or asynchronous.

```javascript
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(<App />);
```

## **3. What changed with automatic batching?**

Before React 18, updates inside React event handlers were batched, but updates inside promises and timers generally were not.

React 18 expanded automatic batching to more update sources when using `createRoot`.

### **Before React 18**

```javascript
setTimeout(() => {
  setCount((count) => count + 1);
  setFlag((flag) => !flag);
}, 1000);
```

These updates could trigger separate renders.

### **React 18**

The updates are automatically batched in this scenario, typically producing one render.

### **Opt out using flushSync**

```javascript
import { flushSync } from "react-dom";

function handleClick() {
  flushSync(() => {
    setCount((count) => count + 1);
  });

  // The DOM has been updated by this point.
  console.log(document.querySelector("#count").textContent);
}
```

Use `flushSync` sparingly because it forces synchronous DOM work and can hurt performance.

## **4. useTransition vs useDeferredValue?**

Both help keep urgent interactions responsive, but their APIs and use cases differ.

| Feature           | useTransition              | useDeferredValue          |
| ----------------- | -------------------------- | ------------------------- |
| Input             | State setter/action        | A value                   |
| Purpose           | Mark updates as non-urgent | Defer using a value       |
| Pending indicator | `isPending`                | No built-in pending flag  |
| Typical use       | Expensive state update     | Expensive child rendering |

### **useTransition**

```javascript
const [isPending, startTransition] = useTransition();

function handleChange(value) {
  startTransition(() => {
    setSearchQuery(value);
  });
}
```

### **useDeferredValue**

```javascript
const deferredQuery = useDeferredValue(query);

return <SearchResults query={deferredQuery} />;
```

Use `useTransition` when you control the state update. Use `useDeferredValue` when you receive a value and want to defer how quickly a consumer renders with it.

Neither API automatically makes expensive JavaScript calculations faster.

## **5. Why useId instead of Math.random()?**

`useId` generates IDs designed to remain consistent between server rendering and client hydration.

```javascript
import { useId } from "react";

function EmailInput() {
  const id = useId();

  return (
    <>
      <label htmlFor={id}>Email</label>
      <input id={id} type="email" />
    </>
  );
}
```

Why not `Math.random()`?

- It can generate different values on server and client.
- It can cause hydration mismatches.
- It is not designed for stable accessibility relationships.

**Important:** Don't use `useId` for list keys. Use stable data IDs.

## **6. What does useSyncExternalStore solve?**

It provides a consistent way for React to subscribe to external stores.

Examples:

- Redux-like stores.
- Browser APIs.
- Custom state management libraries.

It helps prevent tearing: different components observing inconsistent external-store snapshots during concurrent rendering.

```javascript
import { useSyncExternalStore } from "react";

const store = {
  value: 0,
  listeners: new Set(),

  subscribe(listener) {
    this.listeners.add(listener);

    return () => this.listeners.delete(listener);
  },

  getSnapshot() {
    return this.value;
  },

  update(value) {
    this.value = value;
    this.listeners.forEach((listener) => listener());
  },
};

function Counter() {
  const count = useSyncExternalStore(
    store.subscribe.bind(store),
    store.getSnapshot.bind(store),
  );

  return <h2>{count}</h2>;
}
```

For SSR, also provide an appropriate `getServerSnapshot`.

## **7. Why do effects run twice in development StrictMode?**

React StrictMode performs an additional effect setup and cleanup cycle in development to expose effects that don't clean up correctly.

```javascript
useEffect(() => {
  const controller = new AbortController();

  fetch("/api/users", {
    signal: controller.signal,
  });

  return () => {
    controller.abort();
  };
}, []);
```

Expected development sequence:

```plaintext
Setup
  |
Cleanup
  |
Setup again
```

This helps identify:

- Missing event-listener cleanup.
- Uncancelled subscriptions.
- Timers that aren't cleared.
- Effects that aren't safe to restart.

**Senior interview point:** Don't disable StrictMode just to hide duplicate effects. Make the effect correctly reversible and safe to restart.

## **8. What's new in SSR?**

React 18 introduced important improvements to server-side rendering.

### **Streaming SSR**

Instead of waiting for the entire page to finish rendering, React can stream HTML progressively.

### **Suspense integration**

```javascript
import { Suspense } from "react";

function App() {
  return (
    <>
      <Header />

      <Suspense fallback={<p>Loading dashboard...</p>}>
        <Dashboard />
      </Suspense>
    </>
  );
}
```

### **Selective hydration**

React can prioritize hydration work so that interactive parts of the page can become usable without requiring every part of the page to hydrate first.

This is especially useful for large server-rendered applications.

# **Part 2: React 19 — Data, Forms and Server**

## **9. What is an Action in React 19?**

An Action is a function used to perform an operation, often asynchronously, as part of a React transition.

React integrates Actions with features such as:

- Pending states.
- Error handling.
- Optimistic updates.
- Form submissions.

### **Example**

```javascript
import { useState, useTransition } from "react";

function UpdateProfile() {
  const [name, setName] = useState("");
  const [isPending, startTransition] = useTransition();

  async function updateProfile(formData) {
    startTransition(async () => {
      await fetch("/api/profile", {
        method: "POST",
        body: formData,
      });

      setName("Updated");
    });
  }

  return (
    <form action={updateProfile}>
      <input name="name" required />

      <button disabled={isPending}>{isPending ? "Saving..." : "Save"}</button>

      <p>{name}</p>
    </form>
  );
}
```

An important distinction: an Action is not simply any async function. It is an async operation integrated with React's Action/transition behavior.

## **10. What is useActionState?**

`useActionState` manages the result of an Action and its pending state.

It returns:

```javascript
const [state, dispatchAction, isPending] = useActionState(action, initialState);
```

### **Example: Login form**

```javascript
import { useActionState } from "react";

async function loginAction(previousState, formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  const response = await fetch("/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    return {
      error: "Invalid credentials",
    };
  }

  return {
    success: true,
  };
}

function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, {});

  return (
    <form action={formAction}>
      <input name="email" type="email" required />
      <input name="password" type="password" required />

      <button disabled={isPending}>
        {isPending ? "Logging in..." : "Login"}
      </button>

      {state.error && <p>{state.error}</p>}
      {state.success && <p>Login successful</p>}
    </form>
  );
}
```

**Important:** This example demonstrates form state management, not a complete secure login implementation. A real authentication flow must also handle secure cookies, CSRF protections, and server-side credential verification.

Previously, this hook was known as `useFormState` in React's earlier Actions API.

## **11. What is the useFormStatus gotcha?**

`useFormStatus` reads the status of the nearest parent form.

It must be called inside a component rendered within that form.

### **Incorrect**

```javascript
function LoginForm() {
  const { pending } = useFormStatus();

  return (
    <form>
      <button disabled={pending}>Submit</button>
    </form>
  );
}
```

The hook is outside the form it is intended to monitor.

### **Correct**

```javascript
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button disabled={pending}>{pending ? "Submitting..." : "Submit"}</button>
  );
}

function LoginForm() {
  return (
    <form action={loginAction}>
      <input name="email" type="email" />

      <SubmitButton />
    </form>
  );
}
```

Useful returned properties include:

- `pending`
- `data`
- `method`
- `action`

**Interview takeaway:** `useFormStatus` doesn't track arbitrary requests. It tracks the status of the nearest parent form's submission.

## **12. What is useOptimistic? What happens if the request fails?**

`useOptimistic` allows the UI to show an expected result before the server confirms it.

### **Example: Adding a comment**

```javascript
import { useOptimistic, useState } from "react";

function Comments({ initialComments }) {
  const [comments, setComments] = useState(initialComments);

  const [optimisticComments, addOptimisticComment] = useOptimistic(
    comments,
    (currentComments, newComment) => [...currentComments, newComment],
  );

  async function addComment(formData) {
    const text = formData.get("comment");

    const newComment = {
      id: crypto.randomUUID(),
      text,
    };

    addOptimisticComment(newComment);

    const response = await fetch("/api/comments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newComment),
    });

    if (!response.ok) {
      throw new Error("Unable to save comment");
    }

    const savedComment = await response.json();

    setComments((current) => [...current, savedComment]);
  }

  return (
    <>
      <ul>
        {optimisticComments.map((comment) => (
          <li key={comment.id}>{comment.text}</li>
        ))}
      </ul>

      <form action={addComment}>
        <input name="comment" required />
        <button>Add comment</button>
      </form>
    </>
  );
}
```

### **What happens when the request fails?**

The optimistic update is temporary. When the Action finishes without updating the real state, React returns the optimistic view to the underlying state.

For robust applications, also display an error and allow the user to retry.

**Senior takeaway:** Optimistic UI does not guarantee server success. It improves perceived responsiveness while the actual operation remains authoritative on the server.

## **13. use() vs useContext?**

The `use()` API can read a Promise or a Context.

Unlike ordinary Hooks, `use()` can be called conditionally and inside loops, subject to its other restrictions.

### **useContext**

```javascript
const theme = useContext(ThemeContext);
```

It reads a Context value.

### **use()**

```javascript
const theme = use(ThemeContext);
```

It can also read a Promise:

```javascript
import { use, Suspense } from "react";

function UserProfile({ userPromise }) {
  const user = use(userPromise);

  return <h2>{user.name}</h2>;
}

function App({ userPromise }) {
  return (
    <Suspense fallback={<p>Loading user...</p>}>
      <UserProfile userPromise={userPromise} />
    </Suspense>
  );
}
```

If the Promise is pending, React can suspend rendering and show the nearest Suspense fallback. If it rejects, the nearest appropriate Error Boundary handles the error.

## **14. Can I create a Promise inside the component passed to use()?**

Generally, no.

Creating a new Promise on every render can repeatedly suspend rendering.

### **Incorrect**

```javascript
function UserProfile() {
  const user = use(fetch("/api/user").then((response) => response.json()));

  return <h2>{user.name}</h2>;
}
```

Every render can create a different Promise.

### **Better: Create the Promise outside the consuming component**

```javascript
const userPromise = fetch("/api/user").then((response) => {
  if (!response.ok) {
    throw new Error("Failed to load user");
  }

  return response.json();
});

function UserProfile() {
  const user = use(userPromise);

  return <h2>{user.name}</h2>;
}
```

For real applications, use a framework or cache that manages Promise identity, data reuse, errors, and invalidation.

## **15. Server Components vs SSR?**

These concepts are related but different.

**SSR (Server-Side Rendering):**

- Components are rendered on the server into HTML.
- The browser receives HTML.
- Client JavaScript hydrates interactive components.

**React Server Components (RSC):**

- Components execute on the server.
- Their component implementation is not shipped to the browser as client component JavaScript.
- Their rendered output and supported data references are transmitted through the React Server Component protocol.
- They can access server-side resources without exposing those resources to the browser.

### **Comparison**

| Feature           | SSR                                      | Server Components                             |
| ----------------- | ---------------------------------------- | --------------------------------------------- |
| Rendering         | Server generates HTML                    | Component executes on server                  |
| Client JavaScript | Needed for interactive components        | Server component implementation isn't shipped |
| Hydration         | Yes, for client components               | Server components themselves aren't hydrated  |
| Database access   | Through server-side rendering/data layer | Can access server-side data directly          |
| Interactivity     | Client components                        | Requires client components                    |

A framework can use SSR and Server Components together.

Example:

```javascript
// Server Component
async function ProductPage() {
  const product = await database.product.findFirst();

  return (
    <>
      <h1>{product.name}</h1>
      <AddToCartButton productId={product.id} />
    </>
  );
}
```

```javascript
// AddToCartButton.jsx
"use client";

function AddToCartButton({ productId }) {
  return <button onClick={() => addToCart(productId)}>Add to cart</button>;
}
```

The `AddToCartButton` is interactive client-side code; the server component is not.

## **16. What does 'use server' mark?**

`'use server'` marks a Server Function, commonly used as a Server Action in supported frameworks.

It does **not** mark a Server Component.

Server Components are the default in frameworks that support the React Server Components architecture, unless a client boundary is introduced.

### **Example**

```javascript
"use server";

export async function createUser(formData) {
  const name = formData.get("name");

  await database.user.create({
    data: { name },
  });
}
```

A client component can import and invoke a Server Function through supported framework integration.

### **Important security point**

Treat every Server Function as an exposed server endpoint:

- Authenticate the caller.
- Authorize every operation.
- Validate all inputs.
- Check resource ownership.
- Never trust client-provided roles or IDs.

A Server Function is not automatically secure just because it runs on the server.

## **17. Do we still need forwardRef?**

React 19 allows function components to receive `ref` as a normal prop.

### **Before React 19**

```javascript
const CustomInput = forwardRef(function CustomInput(props, ref) {
  return <input {...props} ref={ref} />;
});
```

### **React 19**

```javascript
function CustomInput({ ref, ...props }) {
  return <input {...props} ref={ref} />;
}
```

Parent:

```javascript
function App() {
  const inputRef = useRef(null);

  return (
    <>
      <CustomInput ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </>
  );
}
```

React 19 also supports callback refs that return cleanup functions:

```javascript
<div
  ref={(node) => {
    if (!node) return;

    const observer = new ResizeObserver(() => {
      console.log("Resized");
    });

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }}
/>
```

`forwardRef` is no longer necessary for ordinary function components that need to receive a ref in React 19. Existing code using it can still be encountered.

## **18. What did React 19 remove?**

Several older APIs and patterns were removed or are no longer supported.

| Old API / feature                      | Modern alternative                        |
| -------------------------------------- | ----------------------------------------- |
| `ReactDOM.render()`                    | `createRoot()`                            |
| `ReactDOM.hydrate()`                   | `hydrateRoot()`                           |
| String refs                            | `useRef` or callback refs                 |
| `findDOMNode()`                        | Direct refs                               |
| Legacy Context                         | `createContext` and `useContext`          |
| `propTypes` for function components    | TypeScript or another validation approach |
| `defaultProps` for function components | Default parameter values                  |

### **Example: defaultProps replacement**

Old:

```javascript
function Button(props) {
  return <button>{props.label}</button>;
}

Button.defaultProps = {
  label: "Submit",
};
```

Modern:

```javascript
function Button({ label = "Submit" }) {
  return <button>{label}</button>;
}
```

**Interview takeaway:** React 19 modernizes older APIs, but don't say every historical React feature was removed. Some APIs have been deprecated for a long time, while others were specifically removed in React 19.

## **19. What are useEffectEvent and Activity in React 19.2?**

These are two important additions in React 19.2.

### **A. useEffectEvent**

`useEffectEvent` lets an Effect call a function that sees the latest committed props and state without making those values dependencies of the Effect itself.

Consider this example:

```javascript
import { useEffect, useEffectEvent } from "react";

function ChatRoom({ roomId, theme }) {
  const onConnected = useEffectEvent(() => {
    showNotification(`Connected to ${roomId}`, theme);
  });

  useEffect(() => {
    const connection = createConnection(roomId);

    connection.on("connected", () => {
      onConnected();
    });

    connection.connect();

    return () => connection.disconnect();
  }, [roomId]);

  return <div>Chat room: {roomId}</div>;
}
```

Here:

- Changing `roomId` reconnects the chat.
- Changing `theme` does not reconnect the chat.
- The notification uses the latest committed theme.

Without this API, developers sometimes use refs to access the latest values inside effects.

**Important restrictions:**

- Effect Events are intended for use from Effects and other Effect Events.
- Don't use them to hide genuine dependencies.
- They are not a replacement for `useCallback`.
- They should not be called directly from ordinary event handlers.

### **B. Activity component**

`Activity` allows React to hide or show a section while preserving its component state.

```javascript
import { Activity, useState } from "react";

function Dashboard() {
  const [tab, setTab] = useState("profile");

  return (
    <>
      <button onClick={() => setTab("profile")}>Profile</button>

      <button onClick={() => setTab("settings")}>Settings</button>

      <Activity mode={tab === "profile" ? "visible" : "hidden"}>
        <Profile />
      </Activity>

      <Activity mode={tab === "settings" ? "visible" : "hidden"}>
        <Settings />
      </Activity>
    </>
  );
}
```

### **What happens in hidden mode?**

- The UI is hidden.
- Component state is preserved.
- Effects are cleaned up while hidden.
- Effects are recreated when the Activity becomes visible again.
- React can deprioritize rendering hidden content.

**Real-world use cases:**

- Tab navigation.
- Preserving form state.
- Dashboard panels.
- Temporarily hidden application sections.

## **20. Do we still need useMemo and useCallback with React Compiler?**

The React Compiler can automatically memoize values, functions, and component calculations.

This reduces the need for manually adding `useMemo`, `useCallback`, and `memo` everywhere.

### **Without memoization**

```javascript
function ProductList({ products, search }) {
  const filteredProducts = products.filter((product) =>
    product.name.includes(search),
  );

  return <List products={filteredProducts} />;
}
```

A parent render creates a new filtered array.

### **With manual memoization**

```javascript
function ProductList({ products, search }) {
  const filteredProducts = useMemo(() => {
    return products.filter((product) => product.name.includes(search));
  }, [products, search]);

  return <List products={filteredProducts} />;
}
```

### **With React Compiler**

When the compiler is enabled and can optimize the component, it can automatically apply appropriate memoization.

You should still understand manual memoization because:

- Not every project has the compiler enabled.
- Some code patterns cannot be optimized automatically.
- External libraries may have identity requirements.
- Manual memoization can still be useful for specific performance boundaries.
- Compiler optimization does not eliminate the need for profiling.

**Senior interview takeaway:** Don't add `useMemo` and `useCallback` everywhere by default. Profile first, understand dependencies, and use the compiler where supported.

# **Part 3: React 18 vs React 19 — Quick comparison**

| Feature                | React 18                                  | React 19                                                        |
| ---------------------- | ----------------------------------------- | --------------------------------------------------------------- |
| Concurrent rendering   | Introduced modern concurrent capabilities | Continues                                                       |
| Automatic batching     | Expanded                                  | Continues                                                       |
| `useTransition`        | Introduced                                | Improved Action integration                                     |
| `useDeferredValue`     | Introduced                                | Continues                                                       |
| `useId`                | Introduced                                | Continues                                                       |
| `useSyncExternalStore` | Introduced                                | Continues                                                       |
| Streaming SSR          | Introduced improvements                   | Continues                                                       |
| Actions                | Earlier transition primitives             | Enhanced form/Action model                                      |
| `useActionState`       | Not available                             | Introduced                                                      |
| `useFormStatus`        | Not available                             | Introduced                                                      |
| `useOptimistic`        | Not available                             | Introduced                                                      |
| `use()`                | Not available                             | Introduced                                                      |
| `ref` as prop          | `forwardRef` commonly used                | Supported                                                       |
| Callback ref cleanup   | Not supported                             | Supported                                                       |
| Server Components      | Experimental ecosystem support            | Stable React 19 integration for supported frameworks            |
| `useEffectEvent`       | Not available                             | React 19.2                                                      |
| `<Activity>`           | Not available                             | React 19.2                                                      |
| React Compiler         | Development work                          | Compiler released separately; adoption depends on configuration |

# **Part 4: Additional senior-level interview questions**

These are good follow-up questions after the 20 questions above.

01.Does concurrent rendering mean JavaScript runs on multiple threads?No. React's concurrent rendering is primarily cooperative scheduling on the JavaScript thread. It can yield between units of work; it does not automatically move rendering to a Web Worker.02.Can useTransition make an API request faster?No. It changes the priority of React updates, not network latency or backend execution time.03.Can useDeferredValue replace debouncing?No. Deferred rendering prioritizes UI work. Debouncing controls how frequently an operation, such as an API request, is initiated.04.Does Suspense automatically handle errors?No. Suspense handles pending work. Rejected promises and rendering errors need an appropriate Error Boundary.05.Does React 19 mean every component is a Server Component?No. This depends on the framework and its module boundaries. In supported RSC frameworks, components are server components by default unless marked as client components.06.Does useOptimistic guarantee a successful update?No. It provides temporary optimistic UI. The server remains authoritative, and failed operations need appropriate error handling.07.Does the React Compiler eliminate all re-renders?No. It can optimize unnecessary recalculation and rendering, but state changes, context updates, and necessary UI updates still cause renders.08.Why is useId not suitable for list keys?List keys should represent stable data identity across insertion, deletion, and reordering. useId is intended for accessibility and related DOM IDs.

## **My recommendation for senior React interviews**

Don't memorize only the definitions. Be ready to implement these five scenarios:

1. **Search dashboard:** `useTransition` vs `useDeferredValue`, debouncing, and virtualization.
2. **Large form:** `useActionState`, `useFormStatus`, and `useOptimistic`.
3. **External state management:** `useSyncExternalStore` and tearing.
4. **Server-rendered dashboard:** SSR, Suspense, hydration, Server Components, and client boundaries.
5. **Performance debugging:** React Profiler, React Compiler, memoization, and unnecessary renders.

These scenarios demonstrate that you understand not just what React 18 and 19 introduced, but when and why to use each feature.
