***Concurrent Rendering in React.md***

### **Concurrent Rendering in React 18:**

Concurrent rendering is one of the significant new features introduced in **React 18** that allows React to work on multiple tasks at the same time, without blocking the user interface (UI). It improves the responsiveness and performance of React applications by enabling **non-blocking rendering**.

In traditional React rendering, when a state or props change, React would re-render the component tree, potentially blocking the UI if the tree was large or involved heavy computations. With concurrent rendering, React can **interrupt rendering** when new, more important updates come in and resume it later, avoiding UI freezes.

**How it improves performance:**

- **Non-blocking Updates**: React can now prioritize updates based on their importance. For example, user interactions like typing are more important and are processed first, while less critical updates like rendering a background image or processing less visible content can be deferred.
- **Background Rendering**: React can continue rendering parts of the UI in the background, so the user can interact with the application while the rendering work continues.
- **Faster Load Times**: By deferring certain updates, React can improve the loading performance of an app, keeping the UI responsive while waiting for heavy computations or network requests.

### **Automatic Batching in React 18:**

Automatic batching is another improvement introduced in React 18, which allows React to group state updates that happen in the same synchronous block of code into a single re-render. Prior to React 18, state updates inside different event handlers or promises would trigger separate re-renders, even if they were logically related.

**How it works in React 18:**

- React 18 automatically batches multiple state updates into a single render. This applies not only to user interactions but also to asynchronous tasks like promises or `setTimeout`.
- By batching these updates, React reduces the number of renders and improves performance.

**Example:**

```jsx
// React 17 and earlier: Separate renders for each update
setState1(true);
setState2(true);

// React 18: These updates are batched into one render
setState1(true);
setState2(true);
```

### **Transition API in React 18:**

The **Transition API** in React 18 allows developers to mark certain updates as **transitions**, which can be deferred or interrupted if needed. This is particularly useful for UI updates that are not immediately critical, such as when the user is navigating between views or performing non-urgent tasks.

When an update is wrapped in a transition, React gives priority to **urgent** updates like user interactions (clicks, typing, etc.) and keeps the UI responsive by delaying non-urgent updates.

**How it's used:**

```jsx
import { startTransition } from "react";

const handleClick = () => {
  startTransition(() => {
    // This is a non-urgent update that can be deferred
    setStateHeavyUpdate(true);
  });
};
```

- **startTransition** marks the update as non-urgent. React can then work on it in the background and keep the UI responsive.

**Benefits of the Transition API:**

- **Prioritize urgent updates**: User interactions like clicks or typing get processed immediately, while rendering non-critical content (e.g., page transitions) is deferred.
- **Improved user experience**: The UI remains responsive even during complex or long-running operations like data fetching or heavy calculations.

### **Improved Suspense in React 18:**

**Suspense** in React is a feature that allows you to "suspend" the rendering of a component tree until certain data is available, such as data fetched from an API or dynamic imports. React 18 improves **Suspense** by enabling it for **server-side rendering (SSR)**, which allows for **more efficient rendering** of pages.

#### **Key Improvements in Suspense:**

1. **Concurrent Server-Side Rendering (SSR)**: React 18 improves the Suspense API by making it work better for SSR. This allows components to be rendered on the server and streamed to the client without blocking, which results in **faster page loads** and better user experience.
2. **Concurrent Data Fetching**: Suspense now enables **data fetching** to be declarative. You can wrap a component in a `Suspense` boundary, and React will know how to handle the loading state when data is not ready, improving the way loading states are managed.

3. **Streaming Suspense**: React 18 introduces the ability to **stream the rendering of components** while they are suspended. This allows the server to send partial HTML to the browser and continue streaming the remaining content as it's fetched.

4. **`use` Hook for Suspense**: React 18 introduces a new `use` hook for Suspense. This hook allows components to suspend execution until asynchronous operations (such as data fetching) are complete, simplifying the way developers use Suspense for data fetching.

```jsx
import { Suspense } from "react";

const MyComponent = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <SomeChildComponent />
  </Suspense>
);
```

**Benefits of Suspense improvements:**

- **Faster page loads**: By enabling more efficient server-side rendering and streaming of components, React 18 can send content faster to the browser.
- **Simplified loading states**: Suspense improves how loading states are managed, making it easier to handle asynchronous data fetching and rendering in React apps.
- **Seamless user experience**: Suspense enables content to be loaded as needed, so users see a page as soon as possible, with less loading and jank.

---

### **Summary of React 18 Features:**

- **Concurrent Rendering**: Allows React to interrupt rendering and work on multiple tasks simultaneously, improving performance and responsiveness.
- **Automatic Batching**: Groups state updates to minimize the number of renders and improve performance.
- **Transition API**: Allows developers to mark updates as transitions, enabling React to prioritize user interactions over non-urgent tasks.
- **Improved Suspense**: Enhances the use of Suspense for server-side rendering and data fetching, improving page load times and user experience.

Your notes cover four important React 18 concepts: **Concurrent Rendering, Automatic Batching, Transitions, and Suspense**.

The overall explanation is good, but there are several technical inaccuracies that are important for senior React interviews, especially around concurrent rendering, the `use` API, and data fetching.

Let's refine the notes.

# **1. Concurrent Rendering in React 18**

Important senior interview topic

Concurrent Rendering allows React to prepare UI updates in an interruptible way.

React can:

1. Start rendering an updated component tree.
2. Pause rendering when more urgent work arrives.
3. Process the urgent update.
4. Resume or restart the previous rendering work.
5. Commit the completed update to the DOM.

### **Example: Without concurrent rendering**

Imagine a dashboard containing:

- 10,000 transaction rows.
- Complex charts.
- Multiple filters.
- Search functionality.

When a user types into a search input, rendering an expensive filtered list could make the interface less responsive.

### **With concurrent rendering**

React can prioritize urgent updates over non-urgent rendering work.

**Conceptual scheduling example**

1. **User types a character**

   Urgent update

   Update the input immediately.
2. **React starts rendering filtered results**

   Non-urgent update

   Prepare the updated result list.
3. **Another keystroke arrives**

   React can interrupt or restart the background rendering work.
4. **React completes the latest rendering work**

   The updated results are committed to the DOM.

### **Important correction**

Concurrent rendering does not mean React executes multiple JavaScript tasks simultaneously on separate threads.

React generally performs rendering work on the JavaScript thread, scheduling and yielding between units of work when appropriate.

Also:

- React can interrupt render work, not arbitrary JavaScript in the middle of a component function.
- The commit phase is not interruptible in the same way.
- Concurrent rendering does not automatically make expensive calculations faster.

**Interview answer:**

Concurrent Rendering allows React to prioritize and interrupt rendering work so urgent updates can be processed without waiting for less important rendering work to finish.

# **2. Automatic Batching in React 18**

Automatic batching groups multiple state updates into fewer rendering passes.

### **Before React 18**

With the legacy React rendering API, updates inside promises, timers, and native event handlers were not automatically batched in the same way as React event-handler updates.

```javascript
function handleClick() {
  setTimeout(() => {
    setCount((prev) => prev + 1);
    setFlag((prev) => !prev);
  }, 1000);
}
```

In a legacy React 17 root, these updates could result in two separate renders.

### **React 18**

With a React 18 root created using `createRoot`, automatic batching also applies to updates inside promises, timers, and native event handlers.

```javascript
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(
  <App />
);
```

Now:

```javascript
function handleClick() {
  setTimeout(() => {
    setCount((prev) => prev + 1);
    setFlag((prev) => !prev);
  }, 1000);
}
```

React can batch these updates into one render.

### **More practical example**

```javascript
function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  async function fetchData() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/transactions");

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const result = await response.json();

      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return <div>Dashboard</div>;
}
```

Updates occurring together can be batched, reducing unnecessary renders.

### **Important interview distinction**

| Feature              | Purpose                                                 |
| -------------------- | ------------------------------------------------------- |
| Automatic batching   | Groups state updates                                    |
| Concurrent rendering | Allows rendering work to be interrupted and prioritized |
| `startTransition`    | Marks updates as non-urgent                             |
| `useDeferredValue`   | Defers a value used for rendering                       |

These features are related but solve different problems.

### **What about&#x20;**`flushSync`**?**

Sometimes you need React to synchronously commit an update.

```javascript
import { flushSync } from "react-dom";

flushSync(() => {
  setCount(10);
});

// DOM has been updated by this point.
```

Use this sparingly because it can reduce the benefits of batching and concurrent scheduling.

# **3. Transition API in React 18**

Transitions allow you to mark certain state updates as non-urgent.

There are two commonly used APIs:

- `startTransition`
- `useTransition`

## **A.&#x20;**`startTransition`

Useful when you don't need the pending state returned by the Hook.

```javascript
import { startTransition, useState } from "react";

function Tabs() {
  const [tab, setTab] = useState("home");

  function handleTabChange(nextTab) {
    startTransition(() => {
      setTab(nextTab);
    });
  }

  return (
    <div>
      <button onClick={() => handleTabChange("home")}>
        Home
      </button>

      <button onClick={() => handleTabChange("reports")}>
        Reports
      </button>

      <button onClick={() => handleTabChange("settings")}>
        Settings
      </button>

      <TabContent tab={tab} />
    </div>
  );
}
```

The tab update is marked as non-urgent.

## **B.&#x20;**`useTransition`

Useful when you want to display a pending indicator.

```javascript
import { useState, useTransition } from "react";

function SearchPage() {
  const [input, setInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    const value = e.target.value;

    // Urgent update
    setInput(value);

    // Non-urgent update
    startTransition(() => {
      setSearchQuery(value);
    });
  }

  return (
    <div>
      <input
        value={input}
        onChange={handleChange}
        placeholder="Search transactions"
      />

      {isPending && <p>Updating results...</p>}

      <TransactionList query={searchQuery} />
    </div>
  );
}
```

### **Why two state variables?**

Because the input should update immediately, while the expensive result rendering can be deferred.

| State         | Priority   |
| ------------- | ---------- |
| `input`       | Urgent     |
| `searchQuery` | Non-urgent |

### **Important limitations**

1. A Transition does not make a synchronous expensive calculation execute faster.
2. It does not automatically fetch data.
3. State updates after an `await` need to be wrapped in another `startTransition` when you want them treated as transition updates.
4. Input state controlling a text input should not itself be updated inside a Transition.

**Senior interview scenario:** A user types quickly while a 20,000-row table is being filtered. How would you keep typing responsive?

Answer: Keep the input state urgent and use `useDeferredValue` or a Transition for the expensive results.

# **4. Improved Suspense in React 18**

Suspense allows React to display fallback UI when a supported child suspends rendering.

Example:

```javascript
import { Suspense, lazy } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  return (
    <Suspense fallback={<p>Loading dashboard...</p>}>
      <Dashboard />
    </Suspense>
  );
}
```

When the lazy-loaded module is not ready, React displays the fallback.

### **Important correction: Suspense does not automatically support every fetch call.**

This is a common interview mistake.

The following does not automatically suspend:

```javascript
useEffect(() => {
  fetch("/api/users")
    .then((response) => response.json())
    .then(setUsers);
}, []);
```

This is ordinary effect-based data fetching.

Suspense needs a supported source that integrates with its rendering mechanism, such as:

- `React.lazy()`.
- Framework-supported Suspense data fetching.
- A compatible cached Promise/resource.
- React 19's `use()` API.

## **Suspense with multiple boundaries**

```javascript
function Dashboard() {
  return (
    <div>
      <Header />

      <Suspense fallback={<p>Loading profile...</p>}>
        <UserProfile />
      </Suspense>

      <Suspense fallback={<p>Loading transactions...</p>}>
        <TransactionList />
      </Suspense>
    </div>
  );
}
```

Each boundary can display its own fallback.

This allows different parts of the UI to become available independently.

# **5. Important correction: React 18 did not introduce the&#x20;**`use()`**&#x20;Hook**

Your notes say:

> React 18 introduces a new `use` hook for Suspense.

This is incorrect.

The `use()` API was introduced in **React 19**.

Example:

```javascript
import { Suspense, use } from "react";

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

The Promise should be created and cached outside the rendering component or supplied by a framework/data layer. Don't create a new Promise on every render.

If the Promise rejects, Suspense alone does not handle the error. Use an Error Boundary or framework error handling.

# **6. React 18 Suspense and Streaming SSR**

React 18 introduced important improvements to server rendering.

Two important APIs are:

- `renderToPipeableStream` for Node.js streams.
- `renderToReadableStream` for Web Streams environments.

### **Traditional SSR**

A server might need to wait for the entire page to finish rendering before sending the HTML response.

### **Streaming SSR**

React can send available HTML while waiting for suspended sections.

**Conceptual streaming example**

**First HTML response**

Header and page shell are sent.

**Suspended content**

A fallback is sent while the server prepares the delayed section.

**Remaining HTML**

The completed section can be streamed to the browser.

This can improve perceived loading performance because users don't necessarily have to wait for every part of the page.

**Important:** Streaming HTML does not mean every part of the page is immediately interactive. Hydration and JavaScript loading still matter.

# **7. React 18 vs React 19**

| Feature                           | React 18                | React 19 |
| --------------------------------- | ----------------------- | -------- |
| Concurrent rendering architecture | Yes                     | Yes      |
| Automatic batching                | Yes                     | Yes      |
| `startTransition`                 | Yes                     | Yes      |
| `useTransition`                   | Yes                     | Yes      |
| `useDeferredValue`                | Yes                     | Yes      |
| Suspense                          | Yes                     | Yes      |
| Streaming SSR                     | Yes                     | Yes      |
| `use()` API                       | No                      | Yes      |
| `useActionState`                  | No                      | Yes      |
| `useOptimistic`                   | No                      | Yes      |
| Form Actions                      | No React 19 Actions API | Yes      |

# **8. Senior-level interview scenarios**

These are the questions I would prioritize for your preparation.

1. A user types into a search box while React is rendering 50,000 records. How would you prevent input lag?
2. What happens if a new urgent update arrives while a Transition is rendering?
3. Can React interrupt a component function halfway through its execution?
4. Can concurrent rendering result in a component function executing multiple times?
5. Does automatic batching guarantee that an event handler causes exactly one render?
6. What is the difference between `startTransition` and `useTransition`?
7. Why should controlled input updates not be wrapped in `startTransition`?
8. Does Suspense automatically handle API requests made inside `useEffect`?
9. What happens when a Promise used with Suspense rejects?
10. How do Suspense boundaries behave when navigating between already-visible and previously unseen content?
11. What is the difference between `useDeferredValue` and `useTransition`?
12. How does streaming SSR improve perceived performance?
13. Can React perform rendering work in the background without changing the currently visible DOM?
14. Why can concurrent rendering cause render-phase side effects to execute more than once?
15. When would you use `flushSync` despite automatic batching?

# **9. Interview-ready answer**

> React 18 introduced important improvements around concurrent rendering and scheduling.
>
> Concurrent rendering allows React to interrupt and prioritize rendering work so urgent updates can remain responsive.
>
> Automatic batching groups multiple state updates into fewer renders, including updates from promises and timers when using the modern root API.
>
> The Transition API allows us to mark non-urgent updates using `startTransition` or `useTransition`.
>
> Suspense provides declarative fallback handling for supported asynchronous rendering, and React 18 improved its integration with streaming server-side rendering.
>
> These features improve scheduling and user experience, but they don't automatically make expensive JavaScript calculations faster. We still need appropriate architecture, profiling, virtualization, and optimization.

## **Five critical points to remember**

- Concurrent rendering is interruptible rendering, not parallel JavaScript execution.
- Automatic batching reduces rendering passes; it doesn't eliminate all renders.
- Transitions prioritize responsiveness, not raw computation speed.
- Suspense requires a supported suspending source; ordinary `useEffect` fetching does not automatically suspend.
- React 19 introduced `use()`, not React 18.

**My recommendation for senior interviews:** Pay particular attention to the difference between render phase and commit phase, urgent and non-urgent updates, and Suspense versus ordinary API fetching. These distinctions frequently separate a basic React explanation from a strong architectural answer.

# **15 Senior React Interview Questions: Concurrent Rendering**

## **1. A user types into a search box while React is rendering 50,000 records. How would you prevent input lag?**

**Answer:** Separate urgent input updates from expensive result rendering.

Use `useDeferredValue` or `useTransition` so React can prioritize typing while deferring the expensive list update.

### **Example using&#x20;**`useDeferredValue`

```javascript
import { useState, useDeferredValue, useMemo } from "react";

function SearchPage({ records }) {
  const [search, setSearch] = useState("");

  const deferredSearch = useDeferredValue(search);

  const filteredRecords = useMemo(() => {
    return records.filter((record) =>
      record.name
        .toLowerCase()
        .includes(deferredSearch.toLowerCase())
    );
  }, [records, deferredSearch]);

  return (
    <>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search records"
      />

      <RecordList records={filteredRecords} />
    </>
  );
}
```

**Additional optimizations:**

- Virtualize 50,000 records using `@tanstack/react-virtual`.
- Debounce server-side search when appropriate.
- Use Web Workers for CPU-intensive calculations.
- Keep input state local.
- Profile using React DevTools Profiler.

**Senior point:** `useDeferredValue` improves scheduling, not filtering speed. `useMemo` avoids recalculating when its dependencies haven't changed, but doesn't make a calculation intrinsically faster.

## **2. What happens if a new urgent update arrives while a Transition is rendering?**

React can interrupt the lower-priority rendering work to process the urgent update.

Example:

```javascript
function Search() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    const value = e.target.value;

    setInput(value);

    startTransition(() => {
      setResults(filterResults(value));
    });
  }

  return (
    <>
      <input value={input} onChange={handleChange} />

      {isPending && <p>Updating...</p>}

      <Results data={results} />
    </>
  );
}
```

Suppose React starts rendering results for `"Re"`.

Before finishing, the user types `"React"`.

React can prioritize the urgent input update and abandon or restart outdated rendering work.

**Important:** React does not necessarily finish every intermediate rendering attempt. Only completed work is committed.

## **3. Can React interrupt a component function halfway through its execution?**

**No. React cannot interrupt arbitrary JavaScript execution in the middle of a component function.**

Consider:

```javascript
function HeavyComponent() {
  const result = performHeavyCalculation();

  return <div>{result}</div>;
}
```

React cannot pause `performHeavyCalculation()` halfway through and execute another component's JavaScript on the same thread.

React can yield between units of rendering work, such as Fiber work units, when control returns to React's scheduler.

If a calculation takes 500 milliseconds synchronously, it can still block the main thread.

**Solution:**

- Optimize the calculation.
- Break work into smaller chunks.
- Use a Web Worker for CPU-intensive tasks.
- Avoid expensive work during rendering.

## **4. Can concurrent rendering result in a component function executing multiple times?**

Yes

Yes. A component can render multiple times before React commits the final result.

Reasons include:

- A higher-priority update interrupts existing rendering.
- React restarts rendering with newer state.
- Suspense causes rendering to suspend and retry.
- Development Strict Mode intentionally performs additional renders to detect impure rendering logic.

Example:

```javascript
function Counter({ count }) {
  console.log("Component rendered");

  return <h2>{count}</h2>;
}
```

The log can appear multiple times even if the user sees only one final UI update.

**Important:** Rendering should be pure.

Avoid side effects inside the component body:

```javascript
// Incorrect
function Component() {
  localStorage.setItem("visited", "true");

  return <div>Hello</div>;
}
```

Use an appropriate effect or event handler instead.

## **5. Does automatic batching guarantee that an event handler causes exactly one render?**

**No.**

Automatic batching groups eligible state updates into fewer rendering passes, but it does not guarantee exactly one component render per event handler.

Example:

```javascript
function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  function handleClick() {
    setCount((prev) => prev + 1);
    setName("React");
  }

  return <button onClick={handleClick}>Update</button>;
}
```

With React 18's modern root API, these updates are normally batched.

However, additional renders may occur because of:

- Other state updates.
- Context changes.
- Parent updates.
- Suspense retries.
- Strict Mode development checks.
- Separate scheduling and commits.

**Interview takeaway:** Batching reduces unnecessary rendering work; it does not promise an exact render count.

## **6. What is the difference between&#x20;**`startTransition`**&#x20;and&#x20;**`useTransition`**?**

Both mark state updates as non-urgent.

| `startTransition`              | `useTransition`                                  |
| ------------------------------ | ------------------------------------------------ |
| Standalone function            | React Hook                                       |
| No pending state returned      | Returns `isPending`                              |
| Useful for marking updates     | Useful when UI needs pending feedback            |
| Can be used outside components | Must be called inside a component or custom Hook |

### `startTransition`

```javascript
import { startTransition } from "react";

function handleClick() {
  startTransition(() => {
    setTab("reports");
  });
}
```

### `useTransition`

```javascript
import { useTransition } from "react";

function Tabs() {
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    startTransition(() => {
      setTab("reports");
    });
  }

  return (
    <>
      <button onClick={handleClick}>Reports</button>
      {isPending && <p>Loading reports...</p>}
    </>
  );
}
```

**Use&#x20;**`useTransition`**&#x20;when you need pending UI. Use&#x20;**`startTransition`**&#x20;when you only need to mark an update.**

## **7. Why should controlled input updates not be wrapped in&#x20;**`startTransition`**?**

Because controlled inputs must update synchronously from the perspective of their event handling.

Incorrect:

```javascript
function Search() {
  const [search, setSearch] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    startTransition(() => {
      setSearch(e.target.value);
    });
  }

  return <input value={search} onChange={handleChange} />;
}
```

React does not support using Transition updates to control text inputs. The input may not behave correctly.

Correct:

```javascript
function Search() {
  const [search, setSearch] = useState("");
  const [resultsQuery, setResultsQuery] = useState("");

  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    const value = e.target.value;

    // Urgent
    setSearch(value);

    // Non-urgent
    startTransition(() => {
      setResultsQuery(value);
    });
  }

  return (
    <>
      <input
        value={search}
        onChange={handleChange}
      />

      {isPending && <p>Updating results...</p>}

      <SearchResults query={resultsQuery} />
    </>
  );
}
```

**Remember:** Input state is urgent; expensive result rendering can be non-urgent.

## **8. Does Suspense automatically handle API requests made inside&#x20;**`useEffect`**?**

**No.**

Suspense does not automatically detect ordinary asynchronous requests inside `useEffect`.

Example:

```javascript
function UserProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("/api/user")
      .then((res) => res.json())
      .then(setUser);
  }, []);

  return user ? <h2>{user.name}</h2> : <p>Loading...</p>;
}
```

Here, the loading state is managed manually.

Suspense does not automatically display its fallback just because the request is running.

Suspense works with supported suspending sources, including:

- `React.lazy()`.
- Framework-integrated data fetching.
- Compatible Suspense data sources.
- React 19's `use()` API.

## **9. What happens when a Promise used with Suspense rejects?**

Suspense handles the pending state, not the rejected error.

A rejected Promise needs error handling, typically through an Error Boundary.

```javascript
import { Suspense, use } from "react";

function UserProfile({ userPromise }) {
  const user = use(userPromise);

  return <h2>{user.name}</h2>;
}

function App({ userPromise }) {
  return (
    <ErrorBoundary fallback={<h2>Unable to load user.</h2>}>
      <Suspense fallback={<p>Loading user...</p>}>
        <UserProfile userPromise={userPromise} />
      </Suspense>
    </ErrorBoundary>
  );
}
```

The expected behavior:

| Promise status | React behavior                   |
| -------------- | -------------------------------- |
| Pending        | Suspense fallback                |
| Resolved       | Render component                 |
| Rejected       | Error Boundary handles the error |

This example assumes a compatible `ErrorBoundary` implementation and a stable Promise supplied by a cache or data layer.

## **10. How do Suspense boundaries behave when navigating between already-visible and previously unseen content?**

React generally tries to avoid replacing already-visible content with a loading fallback during a Transition.

Consider two scenarios.

**Scenario A: Initial navigation**

```javascript
<Suspense fallback={<Loading />}>
  <Dashboard />
</Suspense>
```

If Dashboard suspends before it has been revealed, React can display the fallback.

**Scenario B: Transition to new content**

Suppose the user is viewing Dashboard and clicks Reports.

```javascript
startTransition(() => {
  setPage("reports");
});
```

If Reports suspends inside an already-revealed boundary, React can keep the existing Dashboard visible while preparing Reports.

This avoids unnecessary loading-screen flashes.

**Important:** A newly introduced, previously unrevealed Suspense boundary can still show its fallback. Nested boundaries also control their own fallback behavior.

## **11. What is the difference between&#x20;**`useDeferredValue`**&#x20;and&#x20;**`useTransition`**?**

Both help prioritize rendering, but they solve the problem differently.

| `useDeferredValue`                                | `useTransition`                         |
| ------------------------------------------------- | --------------------------------------- |
| Defers a value                                    | Marks a state update                    |
| Useful when receiving a value from props or state | Useful when controlling the update      |
| Doesn't require a setter callback                 | Uses a state setter inside a Transition |
| No direct pending flag                            | Provides `isPending`                    |

### `useDeferredValue`

```javascript
function Search({ items }) {
  const [query, setQuery] = useState("");

  const deferredQuery = useDeferredValue(query);

  const results = items.filter((item) =>
    item.name.includes(deferredQuery)
  );

  return (
    <>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <Results items={results} />
    </>
  );
}
```

### `useTransition`

```javascript
function Search({ items }) {
  const [query, setQuery] = useState("");
  const [resultsQuery, setResultsQuery] = useState("");

  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    const value = e.target.value;

    setQuery(value);

    startTransition(() => {
      setResultsQuery(value);
    });
  }

  return (
    <>
      <input
        value={query}
        onChange={handleChange}
      />

      {isPending && <p>Updating...</p>}

      <Results query={resultsQuery} items={items} />
    </>
  );
}
```

**Rule of thumb:**

- Use `useDeferredValue` when you want to defer consuming a changing value.
- Use `useTransition` when you control the state update and want to mark it as non-urgent.

## **12. How does streaming SSR improve perceived performance?**

Traditional SSR often waits for the complete HTML response before sending the rendered page.

Streaming SSR allows the server to send HTML progressively.

Example:

```javascript
import { renderToPipeableStream } from "react-dom/server";

const { pipe } = renderToPipeableStream(<App />, {
  onShellReady() {
    response.statusCode = 200;
    response.setHeader("Content-Type", "text/html");
    pipe(response);
  },
});
```

With Suspense boundaries, React can stream available page content while waiting for slower sections.

**Benefits:**

- Users can receive the page shell earlier.
- Important content can appear before slower sections finish.
- Slow sections can stream later.
- It can improve perceived loading performance.

However, early HTML delivery doesn't guarantee immediate interactivity. JavaScript loading and hydration still matter.

## **13. Can React perform rendering work in the background without changing the currently visible DOM?**

Yes

This is one of the important ideas behind concurrent rendering.

React can prepare a new UI tree without immediately changing the currently visible DOM.

Example:

A user is viewing the Reports page and clicks Analytics.

React starts rendering Analytics in the background.

Until the new rendering work is ready to commit, the existing Reports page can remain visible.

Conceptually:

**Current UI**

Reports page

Visible

**Work in progress**

Analytics page

Rendering

When ready, React commits the update

**New UI**

Analytics page

Visible

Important: React does not promise a literal second DOM tree hidden in the browser. It prepares work using its internal rendering structures.

## **14. Why can concurrent rendering cause render-phase side effects to execute more than once?**

Because React may start rendering, interrupt it, discard that work, and render again.

For example:

```javascript
function Dashboard() {
  // Incorrect side effect during rendering
  analytics.track("Dashboard rendered");

  return <h1>Dashboard</h1>;
}
```

If React retries rendering, the analytics event may be sent more than once.

### **Correct approach**

```javascript
function Dashboard() {
  useEffect(() => {
    analytics.track("Dashboard mounted");
  }, []);

  return <h1>Dashboard</h1>;
}
```

However, development Strict Mode can also run effect setup and cleanup more than once to test whether effects are resilient.

For operations that must happen exactly once, such as creating an order or processing a payment, don't rely on component rendering or effect execution counts.

Use:

- Event-driven operations.
- Backend idempotency keys.
- Appropriate cleanup.
- Server-side transaction guarantees.

**Interview takeaway:** Render must be pure because React controls when and how often rendering occurs.

## **15. When would you use&#x20;**`flushSync`**&#x20;despite automatic batching?**

Use `flushSync` when an external integration or browser interaction requires the DOM to be updated synchronously before the next statement.

Example:

```javascript
import { flushSync } from "react-dom";

function handleAdd() {
  flushSync(() => {
    setItems((prev) => [...prev, "New item"]);
  });

  // DOM update has been committed here.
  listRef.current?.lastElementChild?.scrollIntoView();
}
```

Without `flushSync`, React may batch or defer the update, so the newly added element may not yet exist in the DOM.

### **Real-world scenarios**

- Integrating with third-party DOM libraries.
- Browser APIs that immediately inspect the updated DOM.
- Certain imperative focus or scrolling operations.
- Maintaining compatibility with legacy integrations.

### **Why avoid frequent use?**

`flushSync`:

- Forces synchronous work.
- Can reduce batching benefits.
- Can hurt responsiveness.
- May cause pending Suspense boundaries to display fallbacks.
- Can flush more work than the update inside its callback.

It should be a last resort rather than a normal state-management technique.

# **Final revision sheet**

| Question | Key concept                                           |
| -------- | ----------------------------------------------------- |
| 1        | `useDeferredValue`, virtualization                    |
| 2        | Urgent updates interrupt transitions                  |
| 3        | JavaScript functions aren't interrupted mid-execution |
| 4        | Render can execute multiple times                     |
| 5        | Batching doesn't guarantee exactly one render         |
| 6        | `startTransition` vs `useTransition`                  |
| 7        | Controlled inputs require urgent updates              |
| 8        | `useEffect` fetching doesn't automatically suspend    |
| 9        | Rejected Promise → Error Boundary                     |
| 10       | Previously revealed content can remain visible        |
| 11       | Deferred value vs transition update                   |
| 12       | Progressive HTML delivery                             |
| 13       | Background rendering before commit                    |
| 14       | Render-phase purity                                   |
| 15       | Synchronous DOM commit with `flushSync`               |

**The most important senior-level concept:** React rendering is not the same as DOM updating. React can render, pause, retry, or discard work before committing the final result. That's why components must be pure during rendering, state updates must be designed with priorities in mind, and side effects must be handled separately.
