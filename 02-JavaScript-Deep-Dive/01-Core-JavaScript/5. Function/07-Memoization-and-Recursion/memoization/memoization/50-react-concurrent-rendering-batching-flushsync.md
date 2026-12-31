# **React Concurrent Rendering, Batching, **`flushSync`**, **`useTransition`**, **`useDeferredValue`**, and the Event Loop**

These topics are closely connected. They explain how React keeps the UI responsive when multiple state updates happen, how it schedules rendering work, and how JavaScript execution interacts with React.

For a senior React interview, focus on understanding **when updates are queued, when React renders, when the DOM changes, and which updates should receive priority.**

## **1. React concurrent rendering**

### **What is concurrent rendering?**

Concurrent rendering is a React capability that allows React to prepare UI updates without blocking the browser for the entire rendering process.

React can:

- Start rendering an update.
- Pause rendering when necessary.
- Allow more urgent work to be handled.
- Resume rendering later.
- Abandon outdated rendering work and start again.

**Important:** Concurrent rendering does not mean JavaScript executes multiple React renders simultaneously on multiple threads. JavaScript execution is still generally single-threaded on the main thread.

React uses scheduling and interruptible rendering to improve responsiveness.

### **Example: Without prioritizing updates**

Imagine an application displaying 10,000 products.

When the user types into a search box:

1. The input state changes.
2. React filters the products.
3. React renders the matching list.
4. The browser eventually paints the updated UI.

If filtering and rendering are expensive, typing may feel slow.

### **Example: With concurrent features**

You can make the input update urgent and the result-list update non-urgent.

```javascript
import { useState, useTransition } from "react";

function ProductSearch({ products }) {
  const [search, setSearch] = useState("");
  const [filteredSearch, setFilteredSearch] = useState("");
  const [isPending, startTransition] = useTransition();

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(filteredSearch.toLowerCase())
  );

  function handleChange(event) {
    const value = event.target.value;

    // Urgent update: keep the input responsive.
    setSearch(value);

    // Non-urgent update: update the results.
    startTransition(() => {
      setFilteredSearch(value);
    });
  }

  return (
    <>
      <input value={search} onChange={handleChange} />

      {isPending && <p>Updating results...</p>}

      <ProductList products={filteredProducts} />
    </>
  );
}
```

Here:

- `search` updates immediately.
- `filteredSearch` is updated as a transition.
- React can prioritize urgent updates over transition rendering.
- React may interrupt an outdated transition render if a newer urgent update arrives.

**Interview point:** Concurrent rendering improves scheduling and responsiveness. It does not automatically make an expensive filtering algorithm faster.

## **2. React batching**

### **What is batching?**

Batching means React groups multiple state updates together so that it can process them in fewer rendering passes.

Consider:

```javascript
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("John");

  function handleClick() {
    setCount(count + 1);
    setName("David");
  }

  console.log("Component rendered");

  return (
    <>
      <p>{count}</p>
      <p>{name}</p>
      <button onClick={handleClick}>Update</button>
    </>
  );
}
```

When the button is clicked, React normally batches these updates into one render rather than rendering separately for each setter.

Conceptually:

```plaintext
Click event
   |
   |-- setCount()
   |
   |-- setName()
   |
   v
React processes queued updates
   |
   v
One component render
   |
   v
Commit required DOM changes
```

### **Why does React batch updates?**

Without batching:

```plaintext
setCount()  -> Render 1
setName()   -> Render 2
setAge()    -> Render 3
```

With batching:

```plaintext
setCount()
setName()
setAge()
     |
     v
  One render
```

This reduces unnecessary rendering work.

### **Important: State updates are not immediately visible**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);

    console.log(count);
  }

  return <button onClick={handleClick}>Increment</button>;
}
```

The console prints the value from the current render, not the newly requested state.

If `count` is initially `0`, it prints `0`.

For multiple updates based on previous state, use functional updates:

```javascript
function handleClick() {
  setCount((previous) => previous + 1);
  setCount((previous) => previous + 1);
  setCount((previous) => previous + 1);
}
```

The result increases by 3.

Why? Each updater receives the result of the preceding queued updater.

Compare this:

```javascript
function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}
```

This usually increases the count by only 1 because all three expressions use the same `count` value captured by the current render.

## **3. Automatic batching in React 18+**

Before React 18, batching was generally applied to updates inside React-managed event handlers.

Updates inside callbacks such as timers and Promise handlers were not automatically batched in the same way.

### **Before React 18**

```javascript
function handleClick() {
  setTimeout(() => {
    setCount((count) => count + 1);
    setName("David");
  }, 1000);
}
```

In a React 17 application using the legacy rendering API, these updates could cause separate renders.

### **React 18+ with **`createRoot`

```javascript
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(<App />);
```

With the modern root API, React automatically batches updates from more sources, including:

- React event handlers.
- `setTimeout`.
- Promise callbacks.
- Native event handlers.
- Other asynchronous callbacks.

Example:

```javascript
function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("John");

  function handleClick() {
    setTimeout(() => {
      setCount((previous) => previous + 1);
      setName("David");
    }, 1000);
  }

  console.log("Rendered");

  return <button onClick={handleClick}>Update</button>;
}
```

With React 18+ and `createRoot`, the two state updates are normally batched into one render.

Senior interview point

Automatic batching is enabled by using the React 18+ modern root API (`createRoot`). Merely upgrading the React package while retaining the legacy `ReactDOM.render` API does not enable all the new automatic batching behavior.

### **Does batching mean only one render will ever happen?**

No.

React can still render multiple times because:

- Separate events trigger separate updates.
- Updates may have different priorities.
- A transition can be interrupted and restarted.
- An update may be scheduled after another render has already occurred.

Batching groups eligible updates; it does not guarantee one render for an entire user interaction or application workflow.

## **4. **`flushSync`

### **What is **`flushSync`**?**

`flushSync` is an API from `react-dom` that forces React to synchronously flush updates inside its callback, so the resulting DOM changes are committed before the next line executes.

Normally, React controls when updates are processed.

Sometimes, an external API or browser operation requires the DOM to be updated immediately.

### **Example without **`flushSync`

```javascript
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);

    console.log(document.getElementById("count").textContent);
  }

  return (
    <>
      <p id="count">{count}</p>
      <button onClick={handleClick}>Increment</button>
    </>
  );
}
```

The console may still show the previous DOM value because React has not committed the update yet.

### **Example with **`flushSync`

```javascript
import { useState } from "react";
import { flushSync } from "react-dom";

function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    flushSync(() => {
      setCount((previous) => previous + 1);
    });

    console.log(document.getElementById("count").textContent);
  }

  return (
    <>
      <p id="count">{count}</p>
      <button onClick={handleClick}>Increment</button>
    </>
  );
}
```

Now the DOM has been updated before the `console.log` executes.

### **Real-world use cases**

- Integrating React with a third-party DOM library that immediately reads the DOM.
- Updating the DOM before browser APIs that depend on the latest layout.
- Certain focus, measurement, and scrolling integrations.

### **Important limitations**

- `flushSync` can hurt performance.
- It may force pending work to be flushed as well.
- It can cause Suspense boundaries to show their fallback.
- It should not be used routinely to solve state timing problems.
- It should not be called during rendering or inside an effect.

**Interview answer:** `flushSync` opts out of normal deferred batching behavior for a particular update, forcing React to commit the relevant DOM changes synchronously.

## **5. **`useTransition`

### **What is **`useTransition`**?**

`useTransition` is a React hook that lets you mark certain state updates as non-urgent.

It returns:

1. `isPending` – tells you whether a transition is pending.
2. `startTransition` – marks state updates inside its callback as transition updates.

```javascript
const [isPending, startTransition] = useTransition();
```

### **Real-world example: Search dashboard**

Suppose a dashboard has:

- A search input.
- A large list of customer records.
- A filter operation that causes expensive rendering.

The user should be able to type without waiting for the entire list to update.

```javascript
import { useState, useTransition } from "react";

function CustomerDashboard({ customers }) {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(query.toLowerCase())
  );

  function handleSearch(event) {
    const value = event.target.value;

    // Urgent update
    setInput(value);

    // Non-urgent update
    startTransition(() => {
      setQuery(value);
    });
  }

  return (
    <div>
      <input value={input} onChange={handleSearch} />

      {isPending && <p>Updating customer results...</p>}

      <ul>
        {filteredCustomers.map((customer) => (
          <li key={customer.id}>{customer.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

### **What happens internally?**

```plaintext
User types "John"
       |
       v
setInput("John")
       |
       v
Urgent input update
       |
       v
startTransition()
       |
       v
setQuery("John")
       |
       v
Non-urgent rendering work
       |
       v
React can yield to urgent work
       |
       v
Render and commit results when ready
```

Suppose the user quickly types:

```plaintext
J -> Jo -> Joh -> John
```

React may abandon an outdated transition render and work on the latest query instead.

### **Important rules**

**1. State updates must be inside **`startTransition`**.**

```javascript
startTransition(() => {
  setQuery("React");
});
```

**2. Controlled input updates should remain urgent.**

Do not put the state update controlling the input itself inside a transition.

```javascript
function handleChange(event) {
  const value = event.target.value;

  setInput(value);

  startTransition(() => {
    setQuery(value);
  });
}
```

**3. **`startTransition`** does not delay the callback itself.**

```javascript
startTransition(() => {
  setQuery("React");
});
```

The callback runs immediately. React marks the state updates scheduled inside it as transition updates.

**4. Updates after an **`await`** need special handling.**

```javascript
async function handleSearch(value) {
  const result = await fetchResults(value);

  startTransition(() => {
    setResults(result);
  });
}
```

This is valid: the state update after the `await` is wrapped in a new transition.

**5. It does not make expensive JavaScript calculations faster.**

If filtering 10 million records blocks the main thread, `useTransition` cannot interrupt an ordinary synchronous JavaScript loop. You may need a better algorithm, a Web Worker, or server-side filtering.

### `useTransition`** vs normal state updates**

| Normal update                                  | Transition update                      |
| ---------------------------------------------- | -------------------------------------- |
| Treated as urgent by default                   | Treated as non-urgent                  |
| Suitable for typing and immediate interactions | Suitable for expensive UI updates      |
| React prioritizes it over transition work      | React can interrupt it for urgent work |
| No transition pending indicator                | Provides `isPending`                   |

## **6. **`useDeferredValue`

### **What is **`useDeferredValue`**?**

`useDeferredValue` lets a component defer updating a value when rendering with the latest value would be expensive.

Syntax:

```javascript
const deferredValue = useDeferredValue(value);
```

It returns a value that may temporarily lag behind the latest value while React works on the newer rendering.

### **Example: Search without **`useDeferredValue`

```javascript
function ProductSearch({ products }) {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <ProductList products={filteredProducts} />
    </>
  );
}
```

The input and product list both depend on `search`.

If the list is expensive to render, typing may feel sluggish.

### **Improved example using **`useDeferredValue`

```javascript
import { useState, useDeferredValue, memo } from "react";

const ProductList = memo(function ProductList({ products, search }) {
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ul>
      {filteredProducts.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
});

function ProductSearch({ products }) {
  const [search, setSearch] = useState("");

  const deferredSearch = useDeferredValue(search);

  const isStale = search !== deferredSearch;

  return (
    <>
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <div style={{ opacity: isStale ? 0.5 : 1 }}>
        <ProductList products={products} search={deferredSearch} />
      </div>
    </>
  );
}
```

### **How does it work?**

Suppose the user types `React`.

```plaintext
Current search       Deferred search
------------------------------------
R                    Previous value
Re                   R
Rea                  R
Reac                 Re
React                Rea
React                React
```

This is illustrative. React controls the actual scheduling, so the exact sequence and timing are not guaranteed.

The input can reflect the latest value while the expensive list continues rendering using an older value.

### **Important: Why use **`React.memo`** here?**

`ProductSearch` renders whenever `search` changes.

Without `React.memo`, React would normally call `ProductList` again during each parent render, even if `deferredSearch` has not changed.

With `React.memo`, React can skip that child render when its props are unchanged.

### **When should you use **`useDeferredValue`**?**

- Large search result lists.
- Expensive charts.
- Data tables.
- Complex filtering interfaces.
- Expensive visual previews.

### `useTransition`** vs **`useDeferredValue`

This is a common senior-level interview question.

| `useTransition`                                 | `useDeferredValue`                                               |
| ----------------------------------------------- | ---------------------------------------------------------------- |
| Marks state updates as non-urgent               | Defers the value used by part of the UI                          |
| You control which state updates are transitions | You provide a value and receive a deferred version               |
| Returns `isPending` and `startTransition`       | Returns a deferred value                                         |
| Useful when you control the state update        | Useful when you receive a value from another component or source |
| Often used in event handlers                    | Often used when passing values to expensive child components     |

**Simple way to remember:**

- `useTransition`: "I want this state update to have lower priority."
- `useDeferredValue`: "I want this part of the UI to catch up with this value when React can render it."

Neither hook is a debounce or throttle. They do not guarantee a fixed delay or a specific update frequency.

## **7. JavaScript Event Loop**

To understand React scheduling, you need to understand how JavaScript executes tasks.

JavaScript generally executes on a single main thread in the browser.

The event loop coordinates:

- Synchronous JavaScript.
- The call stack.
- Task queues.
- Microtasks.
- Browser rendering opportunities.

### **Basic event loop flow**

**1. Call Stack**

Executes synchronous JavaScript

**2. Microtask Queue**

Promises, queueMicrotask

**3. Task Queue**

Timers, user events, other tasks

**4. Browser Rendering Opportunity**

Style calculation, layout, paint and compositing as needed

Conceptual overview: the browser's event loop and rendering pipeline are more detailed than this simplified diagram.

### **Example: Execution order**

```javascript
console.log("1. Start");

setTimeout(() => {
  console.log("2. Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise");
});

queueMicrotask(() => {
  console.log("4. Microtask");
});

console.log("5. End");
```

<details><summary>Show Output</summary>


```plaintext
1. Start
5. End
3. Promise
4. Microtask
2. Timeout
```

Why?

1. Synchronous code executes first.
2. Promise callbacks and `queueMicrotask` callbacks run as microtasks.
3. The timer callback runs as a later task.

Microtasks are processed until the microtask queue is empty before the event loop proceeds to another task. Browser rendering may happen between tasks when the browser has a rendering opportunity.


</details>

### **Example: Why **`setTimeout(0)`** does not execute immediately**

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer");
}, 0);

console.log("End");
```

Output:

```plaintext
Start
End
Timer
```

`setTimeout(0)` schedules a timer callback. It does not execute the callback immediately.

### **Event loop and React**

Consider:

```javascript
function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    console.log("Before update");

    setCount((previous) => previous + 1);

    console.log("After update");
  }

  console.log("Component render");

  return <button onClick={handleClick}>{count}</button>;
}
```

When clicked, a simplified sequence is:

```plaintext
User clicks
    |
    v
React event handler executes
    |
    |-- Before update
    |-- State update is queued
    |-- After update
    |
    v
React schedules/processes the update
    |
    v
Component renders
    |
    v
React commits DOM changes
    |
    v
Browser gets an opportunity to paint
```

The exact scheduling details depend on the update priority and React's internal scheduler.

**Important:** A state setter does not synchronously change the state variable or DOM. React schedules the update and processes it according to its rendering and scheduling rules.

## **8. How all these concepts work together**

Consider a banking application with:

- A search input for customer accounts.
- A table containing thousands of customer records.
- A loading indicator.
- A button that updates account information.

Each concept has a different responsibility.

| Concept              | Responsibility                                        | Banking application example                            |
| -------------------- | ----------------------------------------------------- | ------------------------------------------------------ |
| Event loop           | Executes JavaScript tasks                             | Handles click and input events                         |
| Batching             | Groups state updates                                  | Updates account details and status together            |
| Automatic batching   | Batches updates across asynchronous callbacks too     | Groups updates inside Promise callbacks                |
| Concurrent rendering | Allows React to schedule and interrupt rendering work | Keeps the UI responsive during large updates           |
| `flushSync`          | Forces a synchronous DOM commit                       | External integration needs the updated DOM immediately |
| `useTransition`      | Marks updates as non-urgent                           | Refreshes a large account table                        |
| `useDeferredValue`   | Lets expensive UI use an older value temporarily      | Defers search results while the input stays responsive |

### **A practical senior-level scenario**

**Question:** You have 50,000 customer records. When a user types in the search field, the input becomes slow. How would you optimize it?

Recommended approach:

1. Keep the input state urgent.
2. Use `useDeferredValue` or `useTransition` to deprioritize expensive result rendering.
3. Use `React.memo` where it prevents unnecessary child rendering.
4. Optimize the filtering algorithm.
5. Use list virtualization to render only visible records.
6. Consider server-side search or a Web Worker if the data processing is expensive.

Remember: React scheduling cannot make a synchronous, CPU-intensive JavaScript calculation magically interruptible.

## **9. Important interview differences**

### **Batching vs Concurrent rendering**

| Batching                               | Concurrent rendering                                  |
| -------------------------------------- | ----------------------------------------------------- |
| Groups multiple state updates          | Controls scheduling of rendering work                 |
| Reduces unnecessary render passes      | Helps keep urgent UI responsive                       |
| Can happen without a transition        | Supports interruptible rendering                      |
| Example: multiple setters in one event | Example: prioritizing typing over a large list update |

### `flushSync`** vs **`startTransition`

| `flushSync`                                     | `startTransition`                       |
| ----------------------------------------------- | --------------------------------------- |
| Forces relevant updates to commit synchronously | Marks updates as non-urgent             |
| Can reduce scheduling flexibility               | Allows React to prioritize other work   |
| Use rarely                                      | Use for expensive non-urgent UI updates |
| Imported from `react-dom`                       | Imported from `react`                   |

### `useMemo`** vs **`useDeferredValue`

| `useMemo`                                                 | `useDeferredValue`                                |
| --------------------------------------------------------- | ------------------------------------------------- |
| Caches a calculated value                                 | Defers the value used by rendering                |
| Helps avoid recalculation when dependencies are unchanged | Helps prioritize urgent updates over expensive UI |
| Does not schedule lower-priority updates                  | Uses React's concurrent scheduling capabilities   |
| Performance optimization                                  | Scheduling optimization                           |

## **10. Common senior React interview questions**

### **Q1. Does concurrent rendering mean React executes multiple components simultaneously?**

**Answer:** No. JavaScript generally runs on one main thread. React can pause, resume, restart, or abandon rendering work to prioritize updates. It is not parallel execution of component functions.

### **Q2. Does batching prevent multiple component renders?**

**Answer:** Batching groups eligible updates into fewer render passes. It does not guarantee that a component renders only once throughout an interaction.

### **Q3. What is automatic batching in React 18?**

**Answer:** React 18 with `createRoot` automatically batches updates from React events, Promise callbacks, timers, and native event handlers, among other sources.

### **Q4. What happens when we call three state setters inside one click handler?**

```javascript
setCount((prev) => prev + 1);
setAge((prev) => prev + 1);
setName("John");
```

**Answer:** React normally batches these updates and processes them together in a render.

### **Q5. Why would you use **`flushSync`**?**

**Answer:** When an integration needs the DOM to reflect a state update immediately before the next line of code executes. It should be used sparingly because it can hurt performance.

### **Q6. Can **`useTransition`** make an expensive JavaScript loop faster?**

**Answer:** No. It helps React prioritize rendering work. A long synchronous JavaScript loop still blocks the main thread.

### **Q7. Can we use **`useTransition`** for a controlled input?**

**Answer:** The state controlling the input should remain urgent. Use a separate transition state for the expensive results.

### **Q8. What is the difference between **`useDeferredValue`** and debounce?**

**Answer:** Debounce waits for a specified quiet period before executing work. `useDeferredValue` allows React to defer rendering work based on scheduling priority. It does not guarantee a fixed delay.

### **Q9. Does **`useDeferredValue`** prevent a child component from rendering?**

**Answer:** Not by itself. If the parent renders, the child may render too. `React.memo` can help skip the child render when its props remain unchanged.

### **Q10. Why does Promise execute before **`setTimeout`**?**

**Answer:** Promise callbacks are microtasks, whereas timer callbacks are tasks. After synchronous JavaScript finishes, the event loop processes microtasks before moving to another task.

### **Q11. Does React render immediately after calling **`setState`**?**

**Answer:** No. A state setter queues an update. React decides when to render and commit it based on scheduling and priority.

### **Q12. Does **`startTransition`** execute its callback later?**

**Answer:** No. The callback executes immediately. It marks the state updates scheduled inside it as transition updates.

## **11. Interview practice – test your understanding**

**Senior React knowledge check**

10/10 answered

**1. What is the primary purpose of React concurrent rendering?**

Run multiple components in parallel threads

Allow React to prioritize and interrupt rendering work

Prevent all component re-renders

Update the DOM immediately

**Correct**

Concurrent rendering makes rendering work interruptible and allows React to prioritize urgent updates.

**2. In React 18 with createRoot, which updates can be automatically batched?**

Only click handlers

Only useEffect updates

Updates in timers and Promise callbacks too

Only updates inside flushSync

**Incorrect — Updates in timers and Promise callbacks too**

Automatic batching covers more sources, including timers, Promise callbacks and native events.

**3. What is the main purpose of flushSync?**

Delay an update

Force relevant DOM changes to commit synchronously

Make a component render in a worker

Prevent state updates

**Incorrect — Force relevant DOM changes to commit synchronously**

flushSync forces React to flush updates and commit relevant DOM changes before continuing.

**4. Which state should remain urgent in a search input using useTransition?**

The expensive result list state

The input's controlled state

All state should be transitions

Neither state

**Correct**

The controlled input should update urgently to keep typing responsive.

**5. Does useTransition make a synchronous CPU-intensive loop interruptible?**

Yes, always

Only in Strict Mode

No

Only when using React.memo

**Incorrect — No**

React cannot interrupt arbitrary synchronous JavaScript execution.

**6. What does useDeferredValue return?**

A Promise

A debounced value after a fixed delay

A value that may temporarily lag behind the latest value

A callback

**Incorrect — A value that may temporarily lag behind the latest value**

React can defer rendering with the older value while working on the latest one.

**7. Which callback normally executes first?**

setTimeout callback

Promise.then callback

Both always execute simultaneously

Neither

**Incorrect — Promise.then callback**

Promise.then schedules a microtask, which runs before the next timer task.

**8. What does startTransition do?**

Delays its callback execution

Marks state updates inside its callback as non-urgent

Flushes the DOM immediately

Creates a Web Worker

**Correct**

The callback runs immediately, but its state updates are scheduled as transition work.

**9. What is the main difference between batching and concurrent rendering?**

They are identical

Batching groups updates; concurrent rendering controls scheduling

Batching only works with class components

Concurrent rendering disables batching

**Incorrect — Batching groups updates; concurrent rendering controls scheduling**

They solve different problems: grouping updates versus scheduling rendering work.

**10. What is the best solution when rendering 100,000 table rows?**

Use flushSync for every row

Use setTimeout for every row

Consider virtualization and optimize data processing

Wrap every setter in useTransition

**Incorrect — Consider virtualization and optimize data processing**

Virtualization limits DOM work to visible rows; scheduling alone does not eliminate expensive rendering.

