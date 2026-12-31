# **Part 3: React Fiber, reconciliation and state management (26–45)**

## **26. Explain how React Fiber changed reconciliation internally.**

Before Fiber, React's reconciliation work was primarily synchronous and recursive. A large render could occupy the main thread until the work completed.

Fiber introduced a new internal architecture where each unit of work is represented by a Fiber node.

A Fiber node stores information such as:

- Component type and key.
- Pending and memoized props.
- State and update queues.
- Child, sibling and return pointers.
- Effect flags.
- Scheduling information.

Conceptually, a component tree is represented as a linked structure:

```plaintext
App
 |
 +-- Header
 |
 +-- Dashboard
      |
      +-- Chart
      |
      +-- Table
```

Fiber allows React to work on rendering in units, pause between units, prioritize updates and restart or discard incomplete render work.

**Important distinction:** Fiber is an implementation architecture, not a separate JavaScript thread.

**Senior interview takeaway:** Fiber made rendering work schedulable and interruptible. The browser's JavaScript execution is still single-threaded in the main thread.

## **27. What problem does concurrent rendering solve?**

Concurrent rendering helps React keep urgent interactions responsive when rendering large or complex component trees.

Imagine typing into a search field that filters 50,000 records.

Without prioritization, the filtering and rendering work may delay input updates.

With a transition:

```javascript
import { useState, useTransition } from "react";

function Search({ items }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleChange(event) {
    const value = event.target.value;

    setQuery(value);

    startTransition(() => {
      setFilter(value);
    });
  }

  const results = items.filter((item) =>
    item.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <>
      <input value={query} onChange={handleChange} />

      {isPending && <p>Updating results...</p>}

      {results.map((item) => (
        <p key={item.id}>{item.name}</p>
      ))}
    </>
  );
}
```

React treats the transition update as non-urgent relative to the immediate input update.

**What it does not do:**

- It does not move JavaScript to another thread.
- It does not automatically make filtering faster.
- It cannot interrupt an individual synchronous calculation in the middle of execution.

For very expensive calculations, consider a Worker or a more efficient algorithm.

## **28. Why can React render a component multiple times before committing?**

React may render more than once because:

- A parent renders.
- State updates arrive.
- Context changes.
- Concurrent rendering restarts work.
- Strict Mode performs additional development checks.

Example:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  console.log("Render");

  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

A render means React calculates what the UI should look like. It doesn't mean the DOM has changed.

During concurrent rendering, React can abandon an incomplete render if newer work becomes more important.

**Important:** Rendering must be pure.

Avoid side effects inside component bodies:

```javascript
function Component() {
  // Bad: side effect during render
  localStorage.setItem("visited", "true");

  return <div>Hello</div>;
}
```

Use event handlers or effects for side effects, depending on their purpose.

## **29. Difference between render phase and commit phase in React.**

| Render phase                    | Commit phase                                      |
| ------------------------------- | ------------------------------------------------- |
| Calculates the next UI          | Applies necessary changes                         |
| Reconciliation happens          | DOM mutations happen                              |
| Can be interrupted or restarted | Commit work is not interruptible in the same way  |
| Should remain pure              | Applies mutations and runs commit-related effects |

Example:

```javascript
function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Effect after commit");
  }, [count]);

  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}
```

Sequence:

1. Click schedules an update.
2. React renders the component.
3. React determines what changed.
4. React commits DOM updates.
5. React runs the passive effect according to its scheduling rules.

`useLayoutEffect` runs synchronously after DOM mutations and before the browser paints that update. `useEffect` generally runs after paint, although timing can vary for interaction-driven updates.

## **30. Explain tearing in React state management.**

Tearing occurs when different parts of the UI observe inconsistent versions of shared state during rendering.

Imagine a real-time trading dashboard:

- The price panel displays a new price.
- The portfolio summary displays an older price.
- Both are supposed to represent the same logical state.

This can happen with poorly integrated external mutable stores during concurrent rendering.

**How React addresses this:**

For external stores, React provides `useSyncExternalStore`.

```javascript
import { useSyncExternalStore } from "react";

function usePriceStore(store) {
  return useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
}
```

The store must provide stable snapshots and notify subscribers correctly.

**Senior takeaway:** For shared mutable state, use an integration mechanism designed to support concurrent rendering rather than reading arbitrary mutable globals during render.

## **31. What happens internally when setState is called?**

Example:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  return <button onClick={increment}>{count}</button>;
}
```

Conceptually:

1. `setCount` creates or schedules a state update.
2. React associates the update with the relevant hook/Fiber.
3. The update enters React's update processing system.
4. React schedules rendering work.
5. React processes the update queue.
6. React calculates the new component output.
7. React commits required changes.

**Functional updater:**

```javascript
setCount((previous) => previous + 1);
```

This is safer when the new value depends on previous state, especially when multiple updates are queued.

React state is a render snapshot. Calling a setter does not mutate the variable inside the currently executing render.

## **32. Why does React batch updates?**

Batching groups multiple state updates so React can avoid unnecessary intermediate renders.

```javascript
function handleClick() {
  setFirstName("Alex");
  setLastName("Smith");
  setAge(30);
}
```

Rather than committing an intermediate UI for each setter, React can process the updates together.

React 18 introduced broader automatic batching for updates from many asynchronous contexts when using the modern root API.

Benefits:

- Fewer renders.
- Less reconciliation work.
- Fewer DOM commits.
- More consistent UI updates.

**Important:** Batching doesn't mean all state updates in an application are combined into one update. Different priorities, flush boundaries and separate events can produce separate renders.

## **33. Explain how React scheduling priorities work.**

React internally uses priority information and lanes to determine which updates should be processed first.

Conceptually:

| Update type     | Example                                               |
| --------------- | ----------------------------------------------------- |
| Urgent          | Typing, clicking                                      |
| Transition      | Filtering a large list                                |
| Deferred        | Non-urgent UI derived from changing values            |
| Background work | Work that can wait for a more appropriate opportunity |

Example:

```javascript
const [query, setQuery] = useState("");
const [filter, setFilter] = useState("");

const [isPending, startTransition] = useTransition();

function handleChange(event) {
  const value = event.target.value;

  setQuery(value);

  startTransition(() => {
    setFilter(value);
  });
}
```

The input update remains urgent while the results update is lower priority.

**Senior interview takeaway:** React prioritizes UI responsiveness, but scheduling doesn't eliminate the cost of expensive work.

## **34. Why do stale closures happen in hooks?**

Each React render creates new values and functions.

A callback created during one render closes over that render's state.

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log(count);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}
```

The interval callback captures the initial `count`, so it keeps logging the old value.

**Fix 1: Include dependencies.**

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    console.log(count);
  }, 1000);

  return () => clearInterval(timer);
}, [count]);
```

**Fix 2: Use a functional update when updating state.**

```javascript
setCount((previous) => previous + 1);
```

**Fix 3:** For some non-reactive event logic, use a ref or the appropriate latest-value event pattern.

Don't add dependencies blindly without understanding the effect's synchronization purpose.

## **35. Explain how React detects hook order mismatches.**

React associates hook state with the order of hook calls within a component.

Correct:

```javascript
function Example({ enabled }) {
  const [name, setName] = useState("");

  if (enabled) {
    console.log("Enabled");
  }

  const [age, setAge] = useState(0);

  return null;
}
```

Incorrect:

```javascript
function Example({ enabled }) {
  if (enabled) {
    const [name, setName] = useState("");
  }

  const [age, setAge] = useState(0);

  return null;
}
```

If `enabled` changes, the sequence of hooks changes.

React's hook bookkeeping expects consistent ordering between renders. In development, it can detect many hook-order mismatches and report errors.

**Rule:** Call hooks at the top level of function components or custom hooks, not inside conditions, loops or nested functions.

## **36. Why can **`useMemo`** sometimes worsen performance?**

`useMemo` caches a calculated value between renders when dependencies haven't changed.

```javascript
const filtered = useMemo(() => {
  return items.filter((item) => item.active);
}, [items]);
```

It has costs:

- Dependency comparison.
- Memory retention.
- Cache bookkeeping.
- Additional code complexity.
- Potentially stale or incorrect dependencies.

If the calculation is trivial, memoization can cost more than simply recalculating.

**Good use case:**

```javascript
const expensiveResult = useMemo(() => calculateLargeReport(data), [data]);
```

Use it when the calculation is measurably expensive or when stable identity helps a memoized child avoid unnecessary work.

**Senior takeaway:** Memoization is a performance optimization, not a correctness requirement.

## **37. What exactly happens when a key changes in React?**

React uses element type, position and key information to match children across renders.

Example:

```javascript
<UserProfile key={userId} userId={userId} />
```

If `userId` changes, React treats the new keyed element as a different identity.

Consequences:

- The old component is unmounted.
- Its local state is discarded.
- Its effects are cleaned up.
- A new component instance is mounted.
- New effects run.

This can be useful to reset a form when switching users.

```javascript
<UserForm key={selectedUser.id} user={selectedUser} />
```

**Important:** Changing a key is not just a performance hint. It changes component identity and state preservation.

## **38. Why should keys not be indexes in dynamic lists?**

Consider:

```javascript
items.map((item, index) => <TodoItem key={index} item={item} />);
```

Suppose the first item is removed.

React may reuse the component instance previously associated with index 1 for the new item at index 0.

This can cause:

- Input values appearing under the wrong item.
- Local state being associated with another record.
- Incorrect component reuse.
- Confusing animation behavior.

**Better:**

```javascript
items.map((item) => <TodoItem key={item.id} item={item} />);
```

Use stable unique identifiers whenever possible.

Index keys can be acceptable for genuinely static lists that never reorder, insert or delete items.

## **39. Explain hydration mismatch in Next.js applications.**

Hydration is the process of attaching client-side React behavior to HTML that was generated on the server.

A mismatch occurs when the initial client render doesn't match the server-generated markup.

Example:

```javascript
function Clock() {
  return <p>{new Date().toLocaleTimeString()}</p>;
}
```

The server and browser can render different times.

Other causes:

- Random values.
- Browser-only APIs.
- Different locale/timezone.
- Different initial data.
- Invalid HTML nesting.
- Conditional markup based on `window`.
- Different feature flags between server and client.

**Fix:**

Render deterministic initial content, then update browser-specific values after mounting when appropriate.

```javascript
function Clock() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    setTime(new Date().toLocaleTimeString());
  }, []);

  return <p>{time ?? "Loading time..."}</p>;
}
```

In Next.js, also investigate server/client component boundaries and data consistency.

## **40. How does React event delegation work internally?**

React generally uses event delegation for many supported events.

Rather than attaching a separate native listener to every individual element, React registers listeners at the root container and dispatches events through its event system.

Conceptually:

```plaintext
Browser event
     |
Root event listener
     |
React event system
     |
Find target Fiber
     |
Build propagation path
     |
Invoke handlers
```

This helps centralize event handling.

**Important:** Not every event is handled identically. Some events have special handling or use different native listener strategies.

React portals also have propagation behavior based on the React tree, not just the physical DOM tree.

## **41. Explain synthetic events vs native events deeply.**

A native event is created and dispatched by the browser.

A React synthetic event is a React-provided event interface that normalizes event properties and behavior across environments.

Example:

```javascript
function Button() {
  function handleClick(event) {
    console.log(event.type);
    console.log(event.target);
    console.log(event.currentTarget);
    console.log(event.nativeEvent);
  }

  return <button onClick={handleClick}>Click</button>;
}
```

Differences:

| Native event                 | React synthetic event              |
| ---------------------------- | ---------------------------------- |
| Browser-created              | React-dispatched wrapper           |
| Browser event API            | React event interface              |
| Native listener registration | React event props                  |
| DOM propagation              | React-managed propagation behavior |

React 17 removed the old event pooling behavior for the web, so developers generally no longer need to call `persist()` to retain an event for asynchronous access.

**Important:** `stopPropagation()` on a React event affects React's event propagation behavior, but interactions with native listeners and portals require careful understanding of the event path.

## **42. What happens internally during React hydration?**

A simplified hydration process:

1. Server sends HTML.
2. Browser parses HTML into the DOM.
3. JavaScript bundles load.
4. React initializes the application.
5. React walks the existing DOM and matches it to the expected component output.
6. React attaches event handling and establishes component state.
7. Subsequent updates use normal React rendering and commits.

Hydration tries to reuse existing server-rendered DOM rather than replacing it wholesale.

**Potential problems:**

- Mismatched text or attributes.
- Missing or extra elements.
- Different initial state.
- Incorrect server/client data.
- Browser-specific rendering differences.

**Optimization:**

- Reduce JavaScript shipped to the client.
- Use appropriate streaming and selective hydration capabilities.
- Keep server and client output deterministic.
- Avoid unnecessary client-side components.

## **43. Why can Context cause unnecessary re-renders?**

Consider:

```javascript
<AuthContext.Provider value={{ user, login, logout }}>
  {children}
</AuthContext.Provider>
```

Every render creates a new object.

Even if the user hasn't changed, the provider value has a new reference.

Consumers of the Context can therefore update.

**Improvement:**

```javascript
const login = useCallback(() => {
  // Login logic
}, []);

const logout = useCallback(() => {
  // Logout logic
}, []);

const value = useMemo(
  () => ({
    user,
    login,
    logout,
  }),
  [user, login, logout],
);

return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
```

Other solutions:

- Split large Contexts.
- Separate frequently changing state from stable services.
- Use selector-based state libraries.
- Keep state close to where it is needed.

`React.memo` alone does not prevent a component from updating when a Context it consumes changes.

## **44. Explain selector-based state optimization.**

A selector allows a component to subscribe to only the piece of state it needs.

Example state:

```javascript
const state = {
  user: { name: "Alex" },
  cart: { count: 3 },
  notifications: { unread: 5 },
};
```

A component displaying cart count should not necessarily rerender when unread notification count changes.

Conceptually:

```javascript
const cartCount = useSelector((state) => state.cart.count);
```

A selector-based store compares the selected result and notifies the component when that selected value changes.

Benefits:

- Smaller update scope.
- Fewer unnecessary renders.
- Better separation of state concerns.

**Important:** Selectors returning new objects every time can defeat equality checks.

Use memoized selectors when deriving expensive or composite values.

## **45. What problem does **`useTransition`** solve internally?**

`useTransition` marks updates as non-urgent so React can prioritize more urgent updates.

Example:

```javascript
const [query, setQuery] = useState("");
const [filter, setFilter] = useState("");
const [isPending, startTransition] = useTransition();

function handleChange(event) {
  const value = event.target.value;

  setQuery(value);

  startTransition(() => {
    setFilter(value);
  });
}
```

The input updates immediately while React can schedule the larger results update at lower priority.

Internally, React assigns scheduling priority information to transition updates and can interrupt or restart rendering work.

**Don't confuse:**

- `useTransition`: marks state updates as transitions.
- `useDeferredValue`: allows a derived value to lag behind an urgent value.
- Debouncing: waits for a time period before updating.
- Web Workers: move computation to another thread.

