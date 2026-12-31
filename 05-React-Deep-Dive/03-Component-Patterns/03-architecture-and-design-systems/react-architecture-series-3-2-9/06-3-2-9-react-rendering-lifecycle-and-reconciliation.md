# **3.2.9. React — Rendering Lifecycle and Reconciliation**

**Topics:** Virtual DOM, Fiber Architecture, Render Phase vs Commit Phase, Reconciliation, Batching, Concurrent Rendering, and Why Components Re-render.

This is one of the most important topics for a senior React developer interview.

A common interview question is:

> When a user clicks a button and updates a state variable, what exactly happens internally in React? How does React decide which components to render, compare the old and new UI, and update the browser DOM?

To answer this confidently, you need to understand the React rendering pipeline.

## **1. What is React rendering?**

Rendering means React calls your components to determine what the UI should look like for the current props, state, and context.

Example:

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  console.log("Counter rendered");

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

When the user clicks Increment:

1. The event handler requests a state update.
2. React schedules an update.
3. React renders the component again.
4. React calculates the next UI.
5. React commits necessary DOM changes.
6. The browser paints the updated screen.

**Important:** Rendering does not necessarily mean updating the real DOM. React may render a component and determine that no DOM changes are required.

## **2. What is the Virtual DOM?**

The Virtual DOM is a commonly used term for React's in-memory representation of the UI.

For example:

```js
function UserProfile() {
  return (
    <div>
      <h1>Sudhir</h1>
      <p>React Developer</p>
    </div>
  );
}
```

Conceptually, React works with an element description similar to:

```text
{
  type: "div",
  props: {
    children: [
      {
        type: "h1",
        props: {
          children: "Sudhir"
        }
      },
      {
        type: "p",
        props: {
          children: "React Developer"
        }
      }
    ]
  }
}
```

This is an illustrative representation, not the exact internal Fiber structure.

React elements are lightweight descriptions of what should be rendered. React uses its internal data structures to manage component work and DOM updates.

### **Real DOM vs React element descriptions**

| Real DOM                                  | React element description               |
| ----------------------------------------- | --------------------------------------- |
| Browser DOM node                          | JavaScript object                       |
| Represents actual document structure      | Describes desired UI                    |
| DOM manipulation changes browser document | Creating an element does not update DOM |
| Managed by browser                        | Created by React code                   |

### **Example: State update**

Initially:

```html
<h1>Count: 0</h1>
```

After clicking:

```html
<h1>Count: 1</h1>
```

React calculates the new UI and commits the necessary change to the actual DOM.

**Conceptual React rendering pipeline**

**State / Props update**

**Render new React element descriptions**

**Reconciliation**

Determine what needs to change

**Commit necessary DOM changes**

**Browser paints the screen**

**Interview point:** The Virtual DOM is not automatically faster than direct DOM manipulation in every situation. Its main value is enabling React's declarative UI model and coordinating updates efficiently.

## **3. What is reconciliation?**

Reconciliation is the process React uses to determine how the next UI should differ from the previous UI.

React compares the previous rendered element tree with the next one and determines which parts of its internal tree need to be updated, reused, inserted, or removed.

Example:

Previous UI:

```js
function App() {
  return (
    <div>
      <h1>Welcome</h1>
      <p>React Developer</p>
    </div>
  );
}
```

Next UI:

```js
function App() {
  return (
    <div>
      <h1>Welcome</h1>
      <p>Senior React Developer</p>
    </div>
  );
}
```

Only the paragraph's text needs to change.

React does not need to replace the entire DOM tree.

### **Important reconciliation rules**

**Rule 1: Different element types**

```html
<div>
  <UserProfile />
</div>
```

Changes to:

```html
<section>
  <UserProfile />
</section>
```

Because the root element type changes, React replaces the corresponding subtree. The child component may be remounted.

**Rule 2: Same element type**

```jsx
<h1 className="title">Hello</h1>
```

Changes to:

```jsx
<h1 className="heading">Hello</h1>
```

React can preserve the DOM node and update the changed property.

**Rule 3: Component type changes**

```jsx
<UserProfile />
```

Changes to:

```jsx
<AdminProfile />
```

React treats these as different component types. The previous component is unmounted and the new component is mounted.

**Rule 4: Keys identify list items**

Consider:

```js
const users = [
  { id: 1, name: "Amit" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Sudhir" }
];

function UserList() {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

Keys help React match list items across renders.

If items are inserted, deleted, or reordered, stable keys help React preserve the correct component identity and state.

Avoid array indexes as keys when list items can be reordered, inserted, or deleted.

### **Why are keys important?**

Imagine this list:

```text
Previous:
Amit
Rahul
Sudhir

Next:
Rahul
Sudhir
```

With stable IDs, React can recognize that Amit was removed and Rahul and Sudhir are existing items.

With index keys, the identities may be associated with different records after removal, potentially causing incorrect component state to appear on the wrong item.

**Senior interview tip:** Keys are not just a performance optimization. They are part of React's component identity and state preservation rules.

## **4. What is Fiber Architecture?**

**React Fiber** is React's internal reconciliation architecture introduced in React 16.

It enables React to:

- Break rendering work into smaller units.
- Schedule rendering work according to priority.
- Pause and resume render work where appropriate.
- Abandon outdated render work.
- Support concurrent rendering.
- Coordinate updates with different priorities.

Before Fiber, React's older reconciliation algorithm performed rendering work synchronously in a recursive process. Large rendering tasks could occupy the main thread until that work completed.

Fiber introduced a more flexible architecture for scheduling and processing rendering work.

### **How Fiber works conceptually**

React maintains an internal Fiber node for each relevant element in the component tree.

A Fiber node contains information such as:

- Component or element type.
- Pending props and memoized props.
- State and update queue information.
- Child, sibling, and parent relationships.
- Effect flags describing work required during commit.
- References to the current and work-in-progress trees.

### **Fiber tree**

Consider:

```jsx
function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <Footer />
    </div>
  );
}
```

Conceptually, React maintains a tree:

**App**

**Header**

**MainContent**

**Footer**

Simplified component hierarchy, not the complete internal Fiber representation.

### **Current tree and work-in-progress tree**

React generally works with two versions of its Fiber tree:

1. **Current tree:** Represents the UI currently committed to the screen.
2. **Work-in-progress tree:** Represents the next version React is preparing.

When rendering finishes successfully, React commits the finished work and makes it the current tree.

This is commonly called double buffering.

**Fiber double buffering**

Current tree

**UI version A**

Currently committed

Work-in-progress

**UI version B**

Being prepared

**Commit completed work**

**UI version B becomes current**

The two trees are not necessarily completely independent copies of every object. React reuses and links Fiber structures where possible.

### **Interview question: Why was Fiber introduced?**

> **Answer:**

Fiber was introduced to make React rendering more flexible and schedulable. It allows React to divide work into units, prioritize updates, and support interruptible rendering. This is the foundation for React's concurrent rendering capabilities.

## **5. React Render Phase vs Commit Phase**

This is one of the most important topics for senior React interviews.

React rendering is broadly divided into two phases:

1. Render phase.
2. Commit phase.

### **A. Render phase**

During the render phase, React:

- Calls relevant function components.
- Processes state updates.
- Calculates the next UI.
- Performs reconciliation.
- Determines which changes need to be committed.

Example:

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  console.log("Render phase");

  return <h1>{count}</h1>;
}
```

When the state changes, React calls the component again to calculate its next output.

**Important characteristics:**

- Render work can be interrupted in concurrent rendering.
- React may restart or discard render work.
- A component may render more than once.
- Render logic must be pure.
- Do not perform side effects during rendering.

For example, avoid:

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  // Incorrect: side effect during rendering
  document.title = `Count: ${count}`;

  return <h1>{count}</h1>;
}
```

Instead, use an effect:

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return <h1>{count}</h1>;
}
```

### **B. Commit phase**

After React completes the render work and decides which changes to apply, it enters the commit phase.

React applies the necessary changes to the host environment, such as the browser DOM.

Commit work includes:

- Updating DOM nodes.
- Inserting or removing DOM nodes.
- Updating DOM properties.
- Running relevant layout effects.
- Processing refs and other commit-related work.

Unlike the render phase, the DOM mutation portion of a commit is synchronous and is not interrupted halfway through to display a partially committed tree.

### **Render vs Commit comparison**

| Feature                | Render phase                 | Commit phase                    |
| ---------------------- | ---------------------------- | ------------------------------- |
| Main purpose           | Calculate next UI            | Apply completed changes         |
| Calls components       | Yes                          | No                              |
| Reconciliation         | Yes                          | No new reconciliation           |
| DOM mutations          | No                           | Yes                             |
| Can be interrupted     | Yes, in concurrent rendering | No, commit is synchronous       |
| May run more than once | Yes                          | A completed commit is applied   |
| Side effects           | Must remain pure             | Commit-related effects run here |

### **C. What happens after commit?**

There are important effect timings to understand.

| API                  | Timing / purpose                                                               |
| -------------------- | ------------------------------------------------------------------------------ |
| `useInsertionEffect` | Runs before DOM mutations for CSS-in-JS integration                            |
| `useLayoutEffect`    | Runs after DOM mutations, before browser repaint                               |
| `useEffect`          | Generally runs after commit, with timing dependent on the update and scheduler |

A simplified sequence:

```text
Trigger state update
       |
       v
Render phase
       |
       v
Reconciliation
       |
       v
Commit phase
       |
       v
DOM mutations
       |
       v
Layout effects
       |
       v
Browser paint opportunity
       |
       v
Passive effects (useEffect)
```

This is a conceptual sequence. The exact scheduling of passive effects can vary. For example, effects caused by some interaction-driven updates may run before the browser paints.

### **useEffect vs useLayoutEffect**

**useEffect:**

```js
useEffect(() => {
  console.log("Effect executed");
}, []);
```

Used for:

- API subscriptions and synchronization.
- Event listeners.
- Timers.
- External systems.
- Non-layout-related side effects.

**useLayoutEffect:**

```js
useLayoutEffect(() => {
  const height = ref.current.getBoundingClientRect().height;

  console.log(height);
}, []);
```

Used when you need to measure or synchronously adjust layout before the browser paints.

**Interview tip:** Prefer `useEffect` by default. Use `useLayoutEffect` when an operation must happen before paint to avoid visible layout flickering.

## **6. What is React batching?**

Batching means React groups multiple state updates so that it can process them together and avoid unnecessary renders.

Consider:

```jsx
function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Sudhir");

  const handleClick = () => {
    setCount(count + 1);
    setName("Rahul");
  };

  console.log("Component rendered");

  return (
    <button onClick={handleClick}>
      {name} - {count}
    </button>
  );
}
```

When the button is clicked, both state updates are normally batched into one render rather than causing two separate renders.

### **Before automatic batching**

In older React versions, updates inside React event handlers were batched, but updates inside some asynchronous callbacks were not automatically batched.

For example:

```js
setTimeout(() => {
  setCount((c) => c + 1);
  setName("Rahul");
}, 1000);
```

In React 17 and earlier, these updates generally caused separate renders unless batching was explicitly enabled.

### **Automatic batching in React 18+**

React 18 introduced automatic batching with the modern root API (`createRoot`).

```jsx
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(<App />);
```

Now updates can be batched in:

- React event handlers.
- Promise callbacks.
- `setTimeout` callbacks.
- Native event handlers.
- Other asynchronous callbacks.

Example:

```jsx
function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Sudhir");

  const handleClick = () => {
    setTimeout(() => {
      setCount((c) => c + 1);
      setName("Rahul");
    }, 1000);
  };

  console.log("App rendered");

  return (
    <button onClick={handleClick}>
      {name} - {count}
    </button>
  );
}
```

With React 18+ and `createRoot`, these updates are automatically batched.

### **Functional updates vs direct updates**

Consider:

```js
const handleClick = () => {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
};
```

What is the final count?

If the initial count is zero, the result is one, not three.

Why?

Each expression reads the same `count` value from the current render.

All three updates request the value `1`.

### **Correct approach**

```js
const handleClick = () => {
  setCount((previous) => previous + 1);
  setCount((previous) => previous + 1);
  setCount((previous) => previous + 1);
};
```

Now the updates are processed in sequence, and the final count becomes three.

### **Batching vs flushSync**

Sometimes you may need React to synchronously flush pending updates.

React provides `flushSync()`:

```js
import { flushSync } from "react-dom";

function handleClick() {
  flushSync(() => {
    setCount((previous) => previous + 1);
  });

  // DOM has been updated for the flushed React work.
  console.log(document.querySelector("#count").textContent);
}
```

Use `flushSync()` sparingly. It can hurt performance and force React to flush work that would otherwise be batched.

## **7. What is Concurrent Rendering?**

Concurrent rendering is a React capability that allows React to prepare UI updates with different priorities.

It helps React remain responsive during expensive rendering work.

**Important:** Concurrent rendering does not mean JavaScript components run in parallel on multiple CPU threads.

React still runs JavaScript on the main thread in the browser, but it can yield between units of render work when appropriate.

### **Without interruptible rendering**

Imagine an application with:

- 10,000 transaction records.
- A complex filter.
- A search input.
- A large transaction table.

When the user types a character, an expensive synchronous rendering operation may delay the next interaction.

### **With concurrent rendering**

React can prioritize urgent updates, such as typing feedback, over less urgent updates, such as rendering a large filtered list.

Conceptually:

**Priority-based rendering**

Urgent update

User typing, clicking, immediate input feedback

Non-urgent update

Large filtered list, expensive visual update

React can prioritize urgent work and yield or restart non-urgent render work when appropriate.

### **A. useTransition()**

`useTransition()` allows you to mark some state updates as non-urgent transitions.

Example:

```jsx
import { useState, useTransition } from "react";

function TransactionSearch({ transactions }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSearch = (event) => {
    const value = event.target.value;

    // Urgent update
    setSearch(value);

    // Non-urgent update
    startTransition(() => {
      setFilter(value);
    });
  };

  const filteredTransactions = transactions.filter((transaction) =>
    transaction.description
      .toLowerCase()
      .includes(filter.toLowerCase())
  );

  return (
    <div>
      <input
        value={search}
        onChange={handleSearch}
        placeholder="Search transactions"
      />

      {isPending && <p>Updating results...</p>}

      <ul>
        {filteredTransactions.map((transaction) => (
          <li key={transaction.id}>
            {transaction.description}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

Here:

- `search` updates urgently to keep the input responsive.
- `filter` updates as a transition.
- React can prioritize the input update over the filtered-results update.

Note that `useTransition()` does not make the filtering computation faster or move it to another thread. It allows React to schedule rendering work differently.

### **B. useDeferredValue()**

`useDeferredValue()` lets you defer updating a value used by an expensive part of the UI.

```jsx
import { useState, useDeferredValue } from "react";

function TransactionSearch({ transactions }) {
  const [search, setSearch] = useState("");

  const deferredSearch = useDeferredValue(search);

  const filteredTransactions = transactions.filter((transaction) =>
    transaction.description
      .toLowerCase()
      .includes(deferredSearch.toLowerCase())
  );

  return (
    <>
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <TransactionList
        transactions={filteredTransactions}
      />
    </>
  );
}
```

The input can update immediately while the expensive result UI catches up.

### **useTransition vs useDeferredValue**

| Feature                     | useTransition                     | useDeferredValue                 |
| --------------------------- | --------------------------------- | -------------------------------- |
| What you control            | State update priority             | Value update priority            |
| API                         | `startTransition()`               | `useDeferredValue()`             |
| Typical use                 | Mark a state update as non-urgent | Defer an expensive UI dependency |
| Shows pending state         | Provides `isPending`              | No equivalent pending flag       |
| Runs work on another thread | No                                | No                               |

## **8. Why do React components re-render?**

This is a very important interview question.

There are several reasons why a component may render again.

### **Reason 1: State changes**

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  console.log("Counter rendered");

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}
```

When the state changes, React schedules a render.

However, if you set the same state value according to `Object.is`, React can skip rendering the component in many cases.

```text
setCount(0);
```

If the current count is already zero, React can bail out.

### **Reason 2: Parent component renders**

```jsx
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        {count}
      </button>

      <Child />
    </>
  );
}

function Child() {
  console.log("Child rendered");

  return <h2>Child component</h2>;
}
```

When the parent renders, React normally evaluates the child component again as part of rendering the subtree.

To optimize the child:

```js
const Child = React.memo(function Child() {
  console.log("Child rendered");

  return <h2>Child component</h2>;
});
```

### **Reason 3: Props change**

```jsx
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        {count}
      </button>

      <Child count={count} />
    </>
  );
}
```

When `count` changes, the child receives a different prop.

### **Reason 4: Context value changes**

```jsx
const UserContext = createContext();

function App() {
  const [user, setUser] = useState("Sudhir");

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <UserProfile />
    </UserContext.Provider>
  );
}

function UserProfile() {
  const context = useContext(UserContext);

  return <h2>{context.user}</h2>;
}
```

The provider value is a new object every time `App` renders.

Consumers can re-render when the provider value changes according to `Object.is`.

You can stabilize the value:

```js
const contextValue = useMemo(
  () => ({ user, setUser }),
  [user]
);
```

Then:

```jsx
<UserContext.Provider value={contextValue}>
  <UserProfile />
</UserContext.Provider>
```

Note that a context consumer can still render when the context value actually changes, even if it is wrapped in `React.memo()`.

### **Reason 5: External store updates**

Components using external stores can re-render when their subscribed data changes.

For example, React provides `useSyncExternalStore()` for subscribing to external stores safely.

### **Reason 6: Component remounting**

Changing component identity or its `key` can cause React to unmount the old component and mount a new one.

Example:

```jsx
function App() {
  const [userId, setUserId] = useState(1);

  return (
    <>
      <button onClick={() => setUserId(userId + 1)}>
        Change user
      </button>

      <UserProfile key={userId} userId={userId} />
    </>
  );
}
```

When `userId` changes, the key changes. React treats the component as a different identity and resets its local state.

### **Summary: Why components render**

| Reason                  | Example                         |
| ----------------------- | ------------------------------- |
| Local state update      | `setCount()`                    |
| Parent renders          | Parent state changes            |
| Props change            | New `user` prop                 |
| Context changes         | `useContext()` value changes    |
| External store changes  | `useSyncExternalStore()`        |
| Remount                 | Different component type or key |
| Development Strict Mode | Extra render checks             |

One important distinction: a component rendering does not necessarily mean its DOM is updated.

## **9. React StrictMode and double rendering**

This is another frequently asked interview question.

In development, React StrictMode performs additional checks to help identify bugs.

Example:

```jsx
import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

You may see a component's render log twice in development.

Why?

StrictMode intentionally re-runs certain functions and lifecycle-related work to expose impure rendering and missing effect cleanup.

For example:

```js
function App() {
  console.log("Component rendered");

  return <h1>Hello React</h1>;
}
```

In development with StrictMode, you may see the log twice during initial mounting.

Important points:

- This is a development-only behavior.
- It does not mean production always renders components twice.
- Effects receive an additional setup/cleanup cycle in development to expose cleanup issues.
- Do not remove StrictMode just to hide duplicate console logs.

## **10. React lifecycle: Class components vs Functional components**

Before Hooks, React developers commonly used class lifecycle methods.

| Class lifecycle           | Functional component equivalent                            |
| ------------------------- | ---------------------------------------------------------- |
| `componentDidMount`       | `useEffect(..., [])` in common cases                       |
| `componentDidUpdate`      | `useEffect()` with dependencies                            |
| `componentWillUnmount`    | Effect cleanup                                             |
| `shouldComponentUpdate`   | `React.memo()` for function components                     |
| `getSnapshotBeforeUpdate` | `getSnapshotBeforeUpdate` remains a class lifecycle method |
| `componentDidCatch`       | Error Boundary class lifecycle                             |

Example class component:

```js
class UserProfile extends React.Component {
  componentDidMount() {
    console.log("Component mounted");
  }

  componentDidUpdate() {
    console.log("Component updated");
  }

  componentWillUnmount() {
    console.log("Component unmounted");
  }

  render() {
    return <h2>User Profile</h2>;
  }
}
```

Functional component:

```jsx
function UserProfile() {
  useEffect(() => {
    console.log("Component mounted or effect synchronized");

    return () => {
      console.log("Effect cleanup");
    };
  }, []);

  return <h2>User Profile</h2>;
}
```

Be careful: `useEffect` is not an exact one-to-one replacement for every class lifecycle method. It represents synchronization with external systems and has its own dependency and cleanup semantics.

## **11. Complete rendering flow: Real-world banking dashboard**

Imagine a banking application with:

- Account balance.
- Transaction search.
- Transaction list.
- Customer profile.
- Notification count.

Component structure:

```text
BankingDashboard
│
├── AccountSummary
│
├── TransactionSearch
│
├── TransactionList
│
├── CustomerProfile
│
└── NotificationCount
```

Suppose the user types into the transaction search input.

What happens?

1. The input event handler executes.
2. React receives a state update.
3. React schedules rendering work.
4. The relevant component tree is evaluated.
5. Reconciliation determines which parts of the UI need changes.
6. React completes the render work.
7. React commits necessary DOM changes.
8. Effects run according to their scheduling.
9. The browser paints the updated UI.

If `CustomerProfile` receives unchanged props and is memoized, React may skip rendering it.

If `TransactionList` receives a changed filter, it needs to render the updated results.

This is how React coordinates updates while avoiding unnecessary work.

## **12. Performance debugging: How to identify unnecessary renders**

For a senior React developer, knowing the theory is not enough. You should also know how to investigate performance problems.

### **A. React DevTools Profiler**

[Discover practical tips for enhancing React app performance on TV platforms using memoization, CSS techniques and React DevTools.](https://images.openai.com/static-rsc-4/bRO6fP40rXqlVp0yxTrK5rxmEZSgboAczuy7RjgQf7iNMiDghz_tCszISiL9b9xcUiZTAUQpCWKp0VwtFJ_OQDbf93UvvK5olrj6rneL-uYNRn92PrOdH2gaLnbUGv7OAVkagzyhLxNjI_HpMceH8DEQvQMgwo4Qt0AAyQcD_hs?purpose=inline)

[Understanding Reconciliation: React Rendering Phases - DEV Community](https://images.openai.com/static-rsc-4/elNJcnkXqRF9nscsxtVWhdTuT3dSOq_VTeA_7l6qdKWyRcN83ZOp0ZbiZsOvjppus7PwBvh6mDBfS3YapenstH8XLJ1Dcc3BZn7L8wAmRQBiVSPk3MsL4OgrWvcoaQw5quN23f7hfGei_rmY1v6HCo_fSeLcj2gdEYnXTiGApYI?purpose=inline)

[How to optimize React using React DevTools • lik.ai](https://images.openai.com/static-rsc-4/wy01WXvTY35aYBhsvMbGH2dsZjrbZ74s15dyQD72DIpyG6hhIlWQIroqUVjZkDqgHdMDM5FyotTXZBlrVEOHuSyttsv-xZN9sfJG-8-qDUUpMD-JV8sG3sfwp5_mjFyUV2vXhJYLNUNha2Qk2weS5zXugvEjvpQwQylf92E7C6E?purpose=inline)

7

Use React DevTools Profiler to investigate:

- Which components rendered.
- How long rendering took.
- Which components rendered because of their parent.
- Which components rendered because of changed props or state.
- Whether memoization helps.

### **B. React Profiler API**

You can also use the Profiler component:

```jsx
import { Profiler } from "react";

function onRender(
  id,
  phase,
  actualDuration,
  baseDuration,
  startTime,
  commitTime
) {
  console.log({
    id,
    phase,
    actualDuration,
    baseDuration,
    startTime,
    commitTime
  });
}

function App() {
  return (
    <Profiler id="BankingDashboard" onRender={onRender}>
      <BankingDashboard />
    </Profiler>
  );
}
```

Important metrics:

| Metric           | Meaning                                          |
| ---------------- | ------------------------------------------------ |
| `id`             | Profiler tree identifier                         |
| `phase`          | `"mount"` or `"update"`                          |
| `actualDuration` | Time spent rendering this update                 |
| `baseDuration`   | Estimated time without memoization optimizations |
| `startTime`      | When React began rendering                       |
| `commitTime`     | Time associated with the commit                  |

### **C. Practical optimization checklist**

- Avoid unnecessary state updates.
- Keep state as close as practical to where it is used.
- Use stable keys for lists.
- Use React.memo when profiling shows benefit.
- Use useMemo for expensive calculations or useful stable values.
- Use useCallback when stable function identity matters.
- Avoid unnecessary context updates.
- Split large components into focused components.
- Use list virtualization for very large lists.
- Use transitions for non-urgent UI updates.
- Avoid expensive calculations directly during rendering when they can be optimized or moved elsewhere.

## **13. Important senior-level interview questions**

**Q1. What is the difference between rendering and reconciliation?**

Rendering calculates the next UI by evaluating components. Reconciliation determines how the next element tree relates to the previous one and what needs to change.

**Q2. Does every React render update the real DOM?**

No. React may render components and determine that no host DOM changes are required.

**Q3. What is Fiber?**

Fiber is React's internal reconciliation architecture that enables incremental rendering work, scheduling, prioritization, and concurrent rendering.

**Q4. Can React interrupt the commit phase?**

No. React's commit work is synchronous. Render work can be interrupted, but a commit is applied synchronously.

**Q5. What is the difference between render and commit phases?**

Render calculates the next UI and identifies necessary work. Commit applies the completed work to the DOM and processes commit-related effects.

**Q6. What is automatic batching?**

React groups multiple state updates into fewer renders. With React 18+ and `createRoot`, automatic batching applies to updates from asynchronous callbacks as well as React events.

**Q7. What is concurrent rendering?**

It allows React to prioritize, pause, resume, or abandon rendering work so urgent interactions can remain responsive.

**Q8. Does concurrent rendering use multiple JavaScript threads?**

No. It is scheduling and interruptible rendering on the JavaScript execution thread, not automatic multithreading.

**Q9. Why does React.memo sometimes fail?**

Because props may contain newly created objects, arrays, or functions with different references. Context or the component's own state can also trigger rendering.

**Q10. Why are keys important?**

Keys help React identify component and element identity among siblings, preserving or resetting state correctly when lists change.

**Q11. What is the difference between useTransition and useDeferredValue?**

`useTransition` marks state updates as non-urgent. `useDeferredValue` allows a value used by part of the UI to lag behind its latest value.

**Q12. Why does StrictMode render components twice in development?**

It performs extra development checks to expose impure rendering and missing cleanup. This behavior does not mean production always renders twice.

## **14. Final revision cheat sheet**

| Topic                 | Key takeaway                                    |
| --------------------- | ----------------------------------------------- |
| Virtual DOM           | Conceptual in-memory UI representation          |
| React elements        | Descriptions of desired UI                      |
| Reconciliation        | Determines what changes between renders         |
| Fiber                 | Internal rendering and scheduling architecture  |
| Current tree          | Currently committed UI                          |
| Work-in-progress tree | UI React is preparing                           |
| Render phase          | Calculates next UI                              |
| Commit phase          | Applies completed changes                       |
| useEffect             | Synchronizes with external systems after commit |
| useLayoutEffect       | Runs after DOM mutations, before repaint        |
| Batching              | Groups state updates                            |
| Concurrent rendering  | Supports prioritized, interruptible rendering   |
| useTransition         | Marks updates as non-urgent                     |
| useDeferredValue      | Defers a value for less urgent UI               |
| React.memo            | Can skip rendering when props are unchanged     |
| StrictMode            | Additional development checks                   |

## **15. Test your senior React knowledge**

**React rendering interview quiz**

8/8 answered

**Q1. What happens during the render phase?**

React updates the browser DOM immediately

React calculates the next UI

Browser paints the screen

useEffect always executes

**Correct answer: React calculates the next UI**

The render phase calculates the next UI and determines the work needed.

**Q2. Which phase applies DOM mutations?**

Render phase

Reconciliation phase

Commit phase

Scheduling phase

**Correct**

The commit phase applies completed changes to the host environment.

**Q3. What is React Fiber?**

A CSS rendering engine

An internal reconciliation and scheduling architecture

A state management library

A browser API

**Correct**

Fiber enables React's incremental work and scheduling architecture.

**Q4. What happens when three functional state updates are queued?**

Always three renders

They may be batched into one render

React ignores all three

The browser performs three paints

**Correct answer: They may be batched into one render**

React batches updates where possible. Functional updaters are processed in sequence.

**Q5. Does concurrent rendering mean multiple JavaScript threads?**

Yes, always

No, it supports scheduling and interruptible work

Yes, through Web Workers automatically

Only in production

**Correct**

Concurrent rendering is not automatic multithreading.

**Q6. Why might a React.memo child render again?**

Only because React.memo is broken

Because its props, context, or own state changed

Because JSX always forces a render

Because keys are optional

**Correct answer: Because its props, context, or own state changed**

Memo compares props, but state and context updates can still cause rendering.

**Q7. What is the purpose of stable keys?**

Make CSS faster

Identify elements and preserve correct component identity

Prevent all re-renders

Avoid using state

**Correct**

Keys help React match list items across renders.

**Q8. What does useTransition do?**

Moves rendering to another CPU thread

Marks state updates as non-urgent

Prevents all rendering

Automatically caches API responses

**Correct**

Transitions let React prioritize urgent UI work over non-urgent updates.

