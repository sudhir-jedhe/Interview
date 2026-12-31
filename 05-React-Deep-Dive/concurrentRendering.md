***concurrentRendering.md***

The core concept is **Concurrent React** (specifically powered by **Concurrent Rendering** and **Time Slicing**).

---

## How It Works

Before React 18, rendering was **synchronous and un-interruptible**. If React started rendering a component tree, it had to finish processing the entire tree before giving control back to the browser. If rendering a complex component took 100ms, the main thread froze, resulting in dropped frames and input lag.

In Concurrent React, React splits large rendering tasks into smaller chunks of work using **Time Slicing**:

1. **Work In Chunks:** React works on a chunk of the component tree for a few milliseconds ($\sim 5\text{ms}$).
2. **Yield Control:** React pauses rendering and checks if the browser has higher-priority tasks queued (like a mouse click, keypress, or animation frame).
3. **Handle Interruptions:**

- If an urgent user interaction occurred, React yields control to let the browser paint the update immediately.
- Once the user input is handled, React resumes, restarts, or discards the in-progress background render.

---

## Core Features Powered by Concurrent Rendering

This pause-and-yield capability enables several built-in React features:

- **`useTransition`:** Marks state updates as non-urgent background transitions so heavy renders don't freeze input fields.
- **`useDeferredValue`:** Defers updating heavy subtrees until higher-priority renders complete.
- **`<Suspense>`:** Allows React to pause rendering a component branch while waiting for code or data to load asynchronously, without blocking the rest of the application.

Your explanation captures the main idea of Concurrent React, but I would make a few technical corrections before using it in a senior React interview.

The most important distinction is that **Concurrent Rendering is interruptible, but React does not guarantee fixed 5 ms chunks or interrupt JavaScript in the middle of a component function.**

## **1. How Concurrent Rendering works**

### **Before React 18**

With the legacy rendering model, React performed rendering work synchronously.

Once rendering started, React generally continued until that rendering work finished.

For example:

- A dashboard contains 50,000 records.
- The user changes a filter.
- React performs expensive rendering work.
- The browser may not get an opportunity to respond promptly.
- The user experiences input lag.

### **React 18 and Concurrent Rendering**

React introduced concurrent capabilities that allow rendering work to be interruptible.

Conceptually:

**Concurrent rendering workflow**

1. **Start rendering**

   React begins preparing the updated component tree.
2. **Yield control**

   React can give the main thread back to the browser between units of work.
3. **Urgent update arrives**

   A new user interaction can receive higher priority.
4. **Resume or restart**

   React can continue or discard outdated rendering work.
5. **Commit**

   React applies the completed update to the DOM.

## **2. Important corrections to your notes**

| Your statement                                    | More accurate explanation                                                          |
| ------------------------------------------------- | ---------------------------------------------------------------------------------- |
| React processes work in approximately 5 ms chunks | No guaranteed fixed chunk duration. React's scheduler controls yielding.           |
| React interrupts a component function             | It cannot interrupt arbitrary synchronous JavaScript halfway through execution.    |
| React checks for mouse clicks and keypresses      | The browser and React scheduler coordinate opportunities for higher-priority work. |
| React resumes the exact previous position         | React may resume, restart, or discard work depending on the update.                |
| Suspense pauses an entire application             | Suspense boundaries allow specific parts of the tree to suspend independently.     |

### **Important: Time slicing**

Time slicing is a useful conceptual explanation of how React can divide rendering work into smaller units.

However, don't describe it as a guaranteed fixed 5 ms execution interval.

Also, a synchronous calculation like this cannot be interrupted halfway through:

```javascript
function HeavyComponent() {
  const result = performHeavyCalculation();

  return <div>{result}</div>;
}
```

If `performHeavyCalculation()` takes 500 ms, it can still block the browser's main thread.

For that situation, optimize the calculation, split it into smaller tasks, or use a Web Worker.

## **3. Features powered by concurrent rendering**

### **A.&#x20;**`useTransition`

Marks a state update as non-urgent.

```javascript
const [isPending, startTransition] = useTransition();

function handleChange(value) {
  startTransition(() => {
    setSelectedTab(value);
  });
}
```

Useful for expensive navigation and content updates.

### **B.&#x20;**`useDeferredValue`

Defers the value used by an expensive subtree.

```javascript
const [search, setSearch] = useState("");

const deferredSearch = useDeferredValue(search);

return (
  <>
    <input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <SearchResults query={deferredSearch} />
  </>
);
```

The input can update urgently while the results use the deferred value.

### **C. Suspense**

Suspense handles rendering that suspends because a supported asynchronous resource is not ready.

```javascript
<Suspense fallback={<p>Loading dashboard...</p>}>
  <Dashboard />
</Suspense>
```

Important distinction:

- `useTransition` controls update priority.
- `useDeferredValue` defers a value.
- Suspense handles suspended rendering and fallback UI.

Suspense does not automatically handle ordinary `fetch()` calls inside `useEffect`.

## **4. Additional senior-level concept: Render vs Commit**

This is especially important when explaining Concurrent React.

| Render phase           | Commit phase                                   |
| ---------------------- | ---------------------------------------------- |
| Calculates the next UI | Applies changes to the DOM                     |
| Can be interrupted     | Not interruptible in the same way              |
| Can be restarted       | Applies completed rendering work               |
| Must remain pure       | Runs commit-related effects and DOM operations |

React can abandon an unfinished render without changing the currently visible DOM.

This is one of the most important reasons render logic must be pure.

## **5. Interview-ready answer**

> Concurrent Rendering is a capability introduced in React 18 that allows React to prepare UI updates using interruptible rendering.
>
> React can prioritize urgent updates, yield between units of rendering work, and resume or restart less urgent work when necessary.
>
> This enables features such as `useTransition` and `useDeferredValue`, which help maintain responsiveness during expensive UI updates.
>
> Suspense complements this by handling loading states for supported asynchronous rendering.
>
> Importantly, concurrent rendering does not mean JavaScript executes in parallel, and React cannot interrupt a synchronous component function halfway through its execution.

**One final distinction to remember:** Concurrent Rendering is the underlying capability; `useTransition` and `useDeferredValue` are APIs that let developers take advantage of it.
