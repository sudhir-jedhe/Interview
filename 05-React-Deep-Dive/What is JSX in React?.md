# **What is JSX in React?**

**JSX (JavaScript XML)** is a syntax extension of JavaScript that allows us to write HTML-like code inside JavaScript.

React uses JSX to describe what the UI should look like.

JSX is not HTML. It is converted into JavaScript using a compiler such as Babel or the React JSX transform.

### **1. Basic example**

**Without JSX:**

```javascript
import React from "react";

function App() {
  return React.createElement("h1", null, "Hello React");
}
```

**With JSX:**

```javascript
function App() {
  return <h1>Hello React</h1>;
}
```

Both represent the same UI.

### **2. How JSX works internally**

**JSX code**

`<h1>Hello React</h1>`

**Babel / JSX compiler**

**JavaScript output**

`jsx("h1", { children: "Hello React" })`

**React renders UI**

Modern React uses the automatic JSX runtime, so you generally don't need to import React just to write JSX.

# **Rules of JSX**

There are several important rules to follow.

## **Rule 1: Return a single parent element**

JSX must return one root element.

Incorrect

```javascript
function App() {
  return (
    <h1>Hello</h1>
    <p>Welcome to React</p>
  );
}
```

Correct

```javascript
function App() {
  return (
    <div>
      <h1>Hello</h1>
      <p>Welcome to React</p>
    </div>
  );
}
```

Alternatively, use React Fragment:

```javascript
function App() {
  return (
    <>
      <h1>Hello</h1>
      <p>Welcome to React</p>
    </>
  );
}
```

**Interview point:** Fragments group elements without introducing an additional DOM node.

## **Rule 2: Close all JSX tags**

Every element must be properly closed.

Incorrect:

```javascript
<img src="profile.png">
<input type="text">
```

Correct:

```javascript
<img src="profile.png" />
<input type="text" />
```

## **Rule 3: Use camelCase for attributes**

JSX uses camelCase for most DOM properties and event handlers.

| HTML       | JSX         |
| ---------- | ----------- |
| `class`    | `className` |
| `for`      | `htmlFor`   |
| `onclick`  | `onClick`   |
| `onchange` | `onChange`  |
| `tabindex` | `tabIndex`  |
| `readonly` | `readOnly`  |

Example:

```javascript
function App() {
  return (
    <button className="primary-btn" onClick={() => console.log("Clicked")}>
      Submit
    </button>
  );
}
```

## **Rule 4: Use curly braces for JavaScript expressions**

Use `{}` to embed JavaScript expressions inside JSX.

```javascript
function App() {
  const name = "Sudhir";
  const age = 30;

  return (
    <div>
      <h1>Hello {name}</h1>
      <p>Age: {age}</p>
      <p>Next year: {age + 1}</p>
    </div>
  );
}
```

You can use:

- Variables
- Function calls
- Ternary operators
- Arithmetic expressions
- Array methods

Remember: JSX accepts expressions, not statements such as `if`, `for`, or `switch` directly.

## **Rule 5: Use ternary operators for conditional rendering**

Incorrect:

```javascript
return (
  <div>
    {if (isLoggedIn) {
      <h1>Welcome</h1>
    }}
  </div>
);
```

Correct:

```javascript
return <div>{isLoggedIn ? <h1>Welcome</h1> : <h1>Please Login</h1>}</div>;
```

You can also use logical AND:

```javascript
{
  isLoggedIn && <h1>Welcome</h1>;
}
```

**Important interview point:** Be careful with `&&` when the left side can be `0`.

```javascript
{
  items.length && <List />;
}
```

If `items.length` is zero, React can render `0`.

Safer:

```javascript
{
  items.length > 0 && <List />;
}
```

## **Rule 6: Use map() to render lists**

When rendering multiple elements, use `map()`.

```javascript
function Users() {
  const users = [
    { id: 1, name: "John" },
    { id: 2, name: "David" },
    { id: 3, name: "Mike" },
  ];

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**Important:** Always provide a stable and unique key among siblings.

Avoid array indexes as keys when items can be added, removed, or reordered.

## **Rule 7: Use className instead of class**

```javascript
function App() {
  return (
    <div className="container">
      <h1 className="title">React JSX</h1>
    </div>
  );
}
```

Reason: `class` is a JavaScript reserved keyword.

## **Rule 8: Inline styles use JavaScript objects**

HTML:

```html
<h1 style="color: red; font-size: 20px;">Hello</h1>
```

JSX:

```javascript
function App() {
  return (
    <h1
      style={{
        color: "red",
        fontSize: "20px",
      }}
    >
      Hello
    </h1>
  );
}
```

Remember:

- Style must be a JavaScript object.
- CSS properties use camelCase.
- CSS values are generally strings, except certain numeric properties.

## **Rule 9: Event handlers receive functions**

Incorrect:

```javascript
<button onClick={handleClick()}>Click</button>
```

Correct:

```javascript
function handleClick() {
  console.log("Button clicked");
}

function App() {
  return <button onClick={handleClick}>Click</button>;
}
```

Passing `handleClick` gives React the function to execute when the event occurs.

## **Rule 10: JSX must have valid syntax**

You cannot write arbitrary HTML or JavaScript syntax inside JSX.

For example:

```javascript
const element = (
  <div>
    <h1>Hello</h1>
    {/* This is a JSX comment */}
  </div>
);
```

Use `{/* ... */}` for comments inside JSX.

# **Advanced JSX interview concepts**

These are important for senior React developer interviews.

| Concept                 | Explanation                                                  |
| ----------------------- | ------------------------------------------------------------ |
| JSX vs HTML             | JSX is JavaScript syntax extension; HTML is markup language. |
| JSX transformation      | Compiler converts JSX into JavaScript calls.                 |
| React Fragment          | Groups elements without an extra DOM node.                   |
| Expression embedding    | `{}` allows JavaScript expressions.                          |
| Key prop                | Helps React identify list elements across renders.           |
| dangerouslySetInnerHTML | Inserts raw HTML; requires trusted/sanitized content.        |
| Conditional rendering   | Uses ternary, `&&`, or other JavaScript expressions.         |
| Component composition   | JSX allows components to be nested and composed.             |
| Props                   | Pass data to components using JSX attributes.                |

## **Example: Combining multiple JSX rules**

```typescript
type User = {
  id: number;
  name: string;
  active: boolean;
};

function UserList() {
  const users: User[] = [
    { id: 1, name: "John", active: true },
    { id: 2, name: "David", active: false }
  ];

  return (
    <div className="user-container">
      <h2>User List</h2>

      {users.map(user => (
        <div key={user.id}>
          <h3>{user.name}</h3>

          {user.active ? (
            <span>Active</span>
          ) : (
            <span>Inactive</span>
          )}
        </div>
      ))}
    </div>
  );
}
```

# **Test your JSX knowledge**

**JSX knowledge check**

5/5 answered

**1. What does JSX stand for?**

JavaScript XML

Java Syntax Extension

JavaScript XHR

Correct

JSX stands for JavaScript XML.

**2. Can JSX return two adjacent elements without a parent?**

Yes

No

Correct

Use a parent element or Fragment.

**3. How do you write a CSS class attribute in JSX?**

class

className

cssClass

Correct

React uses className.

**4. What happens when you write onClick={handleClick()}?**

Function is passed to React

Function executes during rendering

Function executes only on click

Correct

The function is invoked immediately during rendering. Pass onClick={handleClick} instead.

**5. Why do we use key in map()?**

For CSS styling

To identify list elements across renders

To create unique DOM IDs

Incorrect

Keys help React track element identity during reconciliation.

**Score: 4/5**

Retry quiz

**Senior-level interview follow-up:** The next important topic is how JSX gets converted into React elements and how React uses those elements during reconciliation and rendering.

# **How JSX converts into React Elements and how React uses them during Reconciliation and Rendering**

This is an important senior React developer interview topic.

To understand it properly, follow these five stages:

1. JSX compilation
2. React element creation
3. Fiber tree creation
4. Reconciliation (diffing)
5. Render and commit phases

## **1. JSX compilation: How JSX becomes JavaScript**

Consider this React component:

```javascript
function App() {
  const name = "Sudhir";

  return (
    <div className="container">
      <h1>Hello {name}</h1>
      <button onClick={() => alert("Clicked")}>Submit</button>
    </div>
  );
}
```

The browser does not directly understand JSX syntax.

A compiler such as Babel or the build tool's JSX transform converts JSX into JavaScript.

With the modern automatic JSX runtime, the approximate output is:

```javascript
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

function App() {
  const name = "Sudhir";

  return _jsxs("div", {
    className: "container",
    children: [
      _jsx("h1", {
        children: `Hello ${name}`,
      }),
      _jsx("button", {
        onClick: () => alert("Clicked"),
        children: "Submit",
      }),
    ],
  });
}
```

**Important:**

- `jsx()` creates an element with a single child.
- `jsxs()` creates an element with multiple static children.
- These functions create React element descriptions, not DOM nodes.
- `jsx` and `jsxs` are compiler-generated runtime functions.

## **2. What is a React Element?**

A React element is a lightweight JavaScript object describing what should appear in the UI.

For example:

```javascript
const element = <h1 className="title">Hello</h1>;
```

Conceptually, the resulting object looks like:

```javascript
{
  type: "h1",
  key: null,
  props: {
    className: "title",
    children: "Hello"
  }
}
```

This is a simplified representation, not the complete internal structure.

### **Important React element properties**

| Property | Purpose                                 |
| -------- | --------------------------------------- |
| `type`   | HTML tag or React component             |
| `key`    | Identifies an element among siblings    |
| `props`  | Contains properties and children        |
| `ref`    | Reference information, where applicable |

For example:

```javascript
const element = <User name="John" age={30} />;
```

Conceptually:

```javascript
{
  type: User,
  key: null,
  props: {
    name: "John",
    age: 30
  }
}
```

Notice something important:

`type` is the actual `User` function, not the string `"User"`.

### **Three different things you must understand**

| Concept       | Meaning                      |
| ------------- | ---------------------------- |
| JSX           | Syntax written by developers |
| React Element | JavaScript description of UI |
| DOM Element   | Actual browser DOM node      |

These are not the same thing.

## **3. How React Element becomes a Fiber Node**

Now the important part: React does not directly use React elements as its complete rendering mechanism.

React uses an internal architecture called **React Fiber**.

A Fiber node represents a unit of work associated with a component or element.

React creates and maintains a Fiber tree to manage rendering, updates, priorities, and scheduling.

### **React Element vs Fiber Node**

| React Element                      | Fiber Node                                          |
| ---------------------------------- | --------------------------------------------------- |
| Describes what UI should look like | Tracks work required to render UI                   |
| Immutable description              | Internal mutable structure                          |
| Created when JSX executes          | Created and maintained by React                     |
| Contains type, key, props          | Contains state, props, child, sibling, return, etc. |
| Short-lived description            | Can persist across renders                          |

### **Fiber tree example**

Consider:

```javascript
function App() {
  return (
    <div>
      <Header />
      <Main />
      <Footer />
    </div>
  );
}
```

Conceptually, React builds a tree:

**App**

**div**

**Header**

**Main**

**Footer**

Each Fiber node contains internal information such as:

- `type`: Component or element type.
- `key`: Identity among siblings.
- `pendingProps`: New props being processed.
- `memoizedProps`: Previously processed props.
- `memoizedState`: State associated with the Fiber.
- `child`: First child Fiber.
- `sibling`: Next sibling Fiber.
- `return`: Parent Fiber.
- `alternate`: Corresponding Fiber in the other tree.
- `flags`: Work that needs to happen during commit.

**Important interview point:** Fiber is both a data structure and a unit of work in React's rendering architecture.

## **4. What is Reconciliation?**

Reconciliation is the process React uses to determine what needs to change when a component produces a new React element tree.

Suppose initially:

```javascript
function App() {
  return (
    <div>
      <h1>Hello</h1>
      <p>Welcome</p>
    </div>
  );
}
```

After an update:

```javascript
function App() {
  return (
    <div>
      <h1>Hello React</h1>
      <p>Welcome</p>
    </div>
  );
}
```

React compares the previous tree with the new tree.

Conceptually:

**Previous React tree**

**div**

h1

Hello

p

Welcome

**Reconciliation**

**New React tree**

h1

**Hello React**

Changed

p

Welcome

Unchanged

React determines that:

- The `div` is still the same type.
- The `h1` is still the same type, but its text changed.
- The `p` is still the same type and its content did not change.

React can preserve the existing DOM nodes and update only the changed text.

### **Important reconciliation rules**

**Rule 1: Different element types**

Previous:

```javascript
<div>Hello</div>
```

New:

```javascript
<section>Hello</section>
```

React treats these as different element types. It replaces the relevant subtree and mounts the new one.

**Rule 2: Same element type**

Previous:

```javascript
<button className="primary">Submit</button>
```

New:

```javascript
<button className="secondary">Submit</button>
```

React preserves the button DOM node and updates the changed property.

**Rule 3: Component type changes**

Previous:

```javascript
<Profile />
```

New:

```javascript
<Dashboard />
```

React treats these as different component types and replaces the relevant subtree.

**Rule 4: Keys identify list elements**

Consider:

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
];
```

Rendering:

```javascript
{
  users.map((user) => <input key={user.id} defaultValue={user.name} />);
}
```

Now suppose the list becomes:

```javascript
[
  { id: 2, name: "David" },
  { id: 1, name: "John" },
];
```

With stable keys, React can match the existing elements to their corresponding items despite the order change.

Without stable keys, React may associate component state with the wrong item when using array indexes.

**Senior interview point:** Keys are not simply performance optimizations. They help React preserve the correct component identity and state.

## **5. Render Phase and Commit Phase**

This is one of the most important React Fiber concepts.

React rendering has two major phases.

Phase 1

**Render Phase**

- Execute component functions.
- Calculate the next React element tree.
- Reconcile previous and next trees.
- Build the work-in-progress Fiber tree.
- Identify required changes.

Phase 2

**Commit Phase**

- Apply necessary DOM mutations.
- Update refs.
- Run relevant layout effects.
- Schedule passive effects.

### **A. Render Phase**

Example:

```javascript
function Counter() {
  const [count, setCount] = React.useState(0);

  console.log("Component rendering");

  return <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>;
}
```

When `setCount` is called:

1. React schedules an update.
2. React executes the component again.
3. A new React element is created.
4. React reconciles the new tree with the previous tree.
5. React determines the required changes.

**Important:** The render phase should be pure. React may pause, restart, or abandon rendering work, so side effects should not happen during component rendering.

### **B. Commit Phase**

Once React has completed the required render work and the update is ready to commit:

1. React applies the required DOM changes.
2. React updates affected refs.
3. `useLayoutEffect` runs after DOM mutations and before the browser repaints.
4. `useEffect` runs as a passive effect, generally after the browser has had an opportunity to paint.

Example:

```javascript
function Counter() {
  const [count, setCount] = React.useState(0);

  React.useLayoutEffect(() => {
    console.log("Layout effect");
  }, [count]);

  React.useEffect(() => {
    console.log("Passive effect");
  }, [count]);

  return <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>;
}
```

Note: Exact scheduling of passive effects depends on the update and browser scheduling. Do not assume `useEffect` always runs at one exact point relative to paint.

## **6. What is the difference between Current Fiber and Work-in-Progress Fiber?**

This is an important React Fiber interview question.

React generally maintains two connected Fiber trees:

1. **Current Fiber Tree:** Represents the currently committed UI.
2. **Work-in-Progress Fiber Tree:** Represents the next UI React is calculating.

They are connected through the `alternate` property.

Current Fiber Tree

Currently committed UI

**App**

count = 0

alternate relationship

Work-in-Progress Fiber Tree

Next UI being calculated

**App**

count = 1

Simplified conceptual representation.

When the update is committed, the finished work-in-progress tree becomes the current tree.

This architecture helps React prepare updates without immediately changing the currently visible UI.

### **Why does React need two trees?**

Consider a large dashboard with many components.

When state changes:

- React starts calculating the next UI.
- It can prioritize more urgent work.
- It can pause and resume rendering work.
- It can abandon outdated work.
- It commits completed work when ready.

This is one of the foundations of React Concurrent Rendering.

## **7. How Concurrent Rendering works**

Suppose you have a dashboard with:

- Search input
- 10,000 transaction records
- Charts
- Notifications

The user types into the search box.

You want the input to remain responsive while the large transaction list updates.

React provides `useTransition` for marking certain updates as non-urgent.

```javascript
import { useState, useTransition } from "react";

function Dashboard({ transactions }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSearch(event) {
    const value = event.target.value;

    // Urgent update
    setQuery(value);

    // Non-urgent update
    startTransition(() => {
      setFilter(value);
    });
  }

  const filteredTransactions = transactions.filter((tx) =>
    tx.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <>
      <input value={query} onChange={handleSearch} />

      {isPending && <p>Updating results...</p>}

      <TransactionList transactions={filteredTransactions} />
    </>
  );
}
```

Here:

- Input updates are urgent.
- Filtering state is a transition.
- React can prioritize urgent rendering work.
- Non-urgent rendering can be interrupted by more urgent work.

Important: `useTransition` does not automatically make the filtering calculation faster. For large datasets, you may also need virtualization, efficient indexing, workers, or server-side filtering.

## **8. What happens when React re-renders a component?**

Consider:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>

      <Child />
    </>
  );
}

function Child() {
  console.log("Child rendered");

  return <h2>Child Component</h2>;
}
```

When you click Increment:

1. Parent state updates.
2. Parent executes again.
3. Parent returns new React elements.
4. React reconciles the updated tree.
5. Child is normally executed again because its parent rendered.
6. React determines whether DOM changes are required.
7. If Child produces the same output, React may have no DOM mutation to perform for it.

**Important distinction:**

Component re-rendering does not necessarily mean DOM updating.

For example:

```javascript
function Child() {
  console.log("Child rendered");

  return <h2>Hello</h2>;
}
```

Even if Child executes multiple times, React does not need to update the DOM if the resulting UI is unchanged.

### **How can React prevent unnecessary component rendering?**

Use `React.memo` when appropriate.

```javascript
const Child = React.memo(function Child() {
  console.log("Child rendered");

  return <h2>Hello</h2>;
});
```

Now Child can skip rendering when its props are unchanged according to React's shallow prop comparison, provided no other update requires it to render.

Remember that `React.memo` is an optimization, not a guarantee that a component will never render again.

# **9. Complete React rendering lifecycle**

Let's connect all the concepts.

## **React rendering pipeline**

1. **Developer writes JSX**

   `<h1>Hello</h1>`

2. **JSX Transformation**

   JSX compiler converts syntax into JavaScript runtime calls.

3. **React Element Creation**

   Creates JavaScript descriptions of the UI.

4. **Fiber Reconciliation**

   React processes the new tree against the current Fiber tree.

5. **Render Phase**

   Calculates the work required and prepares the next Fiber tree.

6. **Commit Phase**

   Applies necessary changes to the actual DOM.

7. **Browser Paint**

   Browser performs the necessary rendering and painting.

# **10. Senior React interview questions**

These are common follow-up questions interviewers can ask.

| Interview question                                | What you should explain                                       |
| ------------------------------------------------- | ------------------------------------------------------------- |
| Does JSX directly create DOM elements?            | No, it creates React element descriptions.                    |
| What is Fiber?                                    | React's internal data structure and unit of work.             |
| What is reconciliation?                           | Determining the changes needed between UI trees.              |
| What is the difference between render and commit? | Calculation vs applying changes.                              |
| Can React render without updating the DOM?        | Yes.                                                          |
| Why does React use keys?                          | To preserve correct identity among siblings.                  |
| Can render phase be interrupted?                  | Yes, concurrent rendering can pause, restart or abandon work. |
| Is commit phase interruptible?                    | React commits a completed update synchronously.               |
| What is an alternate Fiber?                       | The corresponding Fiber in the other tree.                    |
| Does React.memo prevent every re-render?          | No, it is a performance optimization.                         |

## **11. Test your understanding with a practical scenario**

Consider this code:

```javascript
function App() {
  const [count, setCount] = useState(0);

  console.log("App rendered");

  return (
    <div>
      <h1>Count: {count}</h1>

      <button onClick={() => setCount(count + 1)}>Increment</button>

      <User />
    </div>
  );
}

function User() {
  console.log("User rendered");

  return <h2>John</h2>;
}
```

**What happens when the user clicks Increment?**

**Choose the correct answer:**

Only App renders again; User never renders again.

App and User execute again, but React only updates the necessary DOM content.

The entire browser DOM is destroyed and recreated.

Only the h1 element executes again.

Check answer

Not quite

**Correct answer: B**

App executes again because its state changed. User normally executes again because it is a child of App and is not memoized.

React reconciles the new tree and updates the changed heading text. It does not recreate the entire DOM.

## **My recommended next topic**

For senior React interviews, study these topics in this order:

1. React Fiber architecture in depth.
2. How React schedules updates using lanes and priorities.
3. How `React.memo`, `useMemo`, and `useCallback` affect rendering.
4. Batching and automatic batching in React 18+.
5. Concurrent rendering, Suspense, and transitions.
6. Why keys affect component state preservation.
7. Render phase vs commit phase with real debugging scenarios.

**The most important concept to remember:**

JSX describes the UI, React Elements represent that description, Fiber manages the work, reconciliation determines what changes, and the commit phase applies those changes to the DOM.

# **Advanced React Internals – Senior React Developer Interview Preparation**

These seven topics are interconnected. Instead of treating them as separate concepts, let's understand how React works internally, how it decides which updates to process, and how it optimizes rendering.

We'll use practical examples from a financial dashboard with transactions, charts, filters, and live updates.

# **1. React Fiber Architecture in Depth**

## **1.1 What problem did Fiber solve?**

Before Fiber, React used a synchronous reconciliation approach.

Consider a dashboard containing:

- 10,000 transaction records.
- Multiple charts.
- Search and filters.
- Live notifications.
- Several nested components.

When an update occurred, React could spend significant time processing the component tree.

This could delay other important work, such as responding to user interactions.

React Fiber introduced an architecture that allows React to:

1. Break rendering work into units.
2. Schedule work based on priority.
3. Pause rendering work.
4. Resume rendering work.
5. Abandon outdated rendering work.
6. Prioritize urgent updates.

**Important:** Fiber was introduced in React 16. Concurrent rendering capabilities were subsequently developed on top of Fiber.

## **1.2 What exactly is a Fiber?**

A Fiber is an internal JavaScript object representing a component or element in React's rendering tree.

Simplified Fiber structure:

```javascript
const fiber = {
  // Identity
  type: App,
  key: null,

  // Props and state
  pendingProps: {},
  memoizedProps: {},
  memoizedState: null,

  // Tree relationships
  child: null,
  sibling: null,
  return: null,

  // Alternate tree
  alternate: null,

  // Update information
  flags: 0,
  lanes: 0,
  childLanes: 0,
};
```

This is a conceptual example, not the complete React Fiber implementation.

### **Important Fiber properties**

| Property        | Purpose                               |
| --------------- | ------------------------------------- |
| `type`          | Component or element type             |
| `key`           | Component identity among siblings     |
| `pendingProps`  | Incoming props for processing         |
| `memoizedProps` | Previously processed props            |
| `memoizedState` | Current state information             |
| `child`         | First child Fiber                     |
| `sibling`       | Next sibling Fiber                    |
| `return`        | Parent Fiber                          |
| `alternate`     | Corresponding Fiber in alternate tree |
| `flags`         | Work required during commit           |
| `lanes`         | Update priority information           |
| `childLanes`    | Pending work in descendants           |

## **1.3 Fiber tree structure**

Example:

```javascript
function App() {
  return (
    <Dashboard>
      <Header />
      <TransactionList />
      <Footer />
    </Dashboard>
  );
}
```

Conceptually:

**App**

**Dashboard**

Header

TransactionList

Footer

Conceptual Fiber tree. Child and sibling links represent the relationships.

React uses three important relationships:

- `child`: Navigate to the first child.
- `sibling`: Navigate to the next sibling.
- `return`: Navigate to the parent.

These relationships allow React to traverse the tree without relying on ordinary recursive component calls for the entire rendering process.

## **1.4 Current Fiber and Work-in-Progress Fiber**

React maintains two connected versions of the Fiber tree.

**Current Fiber Tree**

Represents the UI that React has committed.

**Work-in-Progress Fiber Tree**

Represents the next UI React is preparing.

Example:

Current

**Counter**

# **5**

Committed state

Work in progress

**Counter**

# **6**

Next state

Connected through alternate

After a successful commit, the completed work-in-progress tree becomes the current tree.

Why is this useful?

Imagine React is preparing a large dashboard update, but the user enters another search query.

React can abandon outdated rendering work and calculate the newer result without first committing the outdated UI.

### **1.5 How Fiber performs work**

At a high level, Fiber processing has two important operations:

**Begin work**

- Processes a Fiber.
- Checks its incoming props and pending updates.
- Determines what child work is required.
- Creates or reuses child Fibers.

**Complete work**

- Completes processing of a Fiber.
- Prepares necessary host changes.
- Bubbles relevant flags and pending lane information toward the parent.

Conceptual flow:

Begin Work

Process Child Fibers

Complete Work

Prepare Completed Work

The scheduler determines when rendering work should run and whether it can yield to other work.

**Senior interview point:** Fiber does not mean every component update happens in a separate thread. React rendering normally runs on the JavaScript main thread, with cooperative scheduling.

# **2. How React schedules updates using Lanes and Priorities**

This is one of the most important advanced React topics.

## **2.1 What are lanes?**

Lanes are an internal React mechanism for tracking pending updates and their priorities.

Think of lanes as priority categories that tell React which updates should be processed first.

Example:

A banking dashboard has three updates:

1. User types into a search box.
2. User changes a large transaction filter.
3. Background data refresh arrives.

These updates do not necessarily have equal urgency.

React can prioritize them differently.

## **2.2 Understanding update priorities**

Simplified priority examples:

| Update type              | Typical priority               |
| ------------------------ | ------------------------------ |
| Synchronous work         | Highest urgency                |
| User input               | High                           |
| Continuous interactions  | High                           |
| Default state updates    | Normal                         |
| Transition updates       | Lower than urgent interactions |
| Deferred background work | Depends on update type         |

These are conceptual categories. Actual React lane assignments and scheduler priorities are implementation details and can vary between versions and rendering modes.

## **2.3 Real-world example**

```javascript
import { useState, useTransition } from "react";

function Search({ transactions }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");

  const [isPending, startTransition] = useTransition();

  function handleChange(event) {
    const value = event.target.value;

    // Urgent update
    setQuery(value);

    // Transition update
    startTransition(() => {
      setFilter(value);
    });
  }

  const filtered = transactions.filter((tx) =>
    tx.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <>
      <input value={query} onChange={handleChange} />

      {isPending && <p>Updating...</p>}

      <TransactionList transactions={filtered} />
    </>
  );
}
```

What happens?

1. User types a character.
2. React schedules the input state update.
3. React schedules the filter state update as transition work.
4. Urgent input rendering receives priority.
5. React can interrupt or restart transition rendering when necessary.
6. React eventually commits the completed transition.

## **2.4 What happens when a higher-priority update arrives?**

Suppose:

- React is rendering a large transaction list.
- A transition is updating the list.
- The user types another character.

React can:

1. Pause the lower-priority rendering work.
2. Process the urgent input update.
3. Restart or continue the transition using the latest relevant state.

This is called interruptible rendering.

## **2.5 What are&#x20;**`lanes`**&#x20;and&#x20;**`childLanes`**?**

At a high level:

- `lanes` tracks work associated with a Fiber.
- `childLanes` tracks pending work somewhere in its descendants.

React uses this information to determine where pending work exists and which work should be processed.

This is also useful for avoiding unnecessary traversal of subtrees without relevant work.

**Interview question: Why does React use lanes instead of a single priority number?**

Because React needs to track multiple categories of pending work, combine updates, retain work that was not processed, and coordinate different priorities. Lanes are represented using bitmasks, which make these operations efficient.

# **3. React.memo vs useMemo vs useCallback**

These three are frequently confused.

All three are related to optimization, but they solve different problems.

## **3.1 React.memo**

`React.memo` is a higher-order component that can skip rendering a component when its props are unchanged.

Example without memo:

```javascript
function Child({ name }) {
  console.log("Child rendered");

  return <h2>{name}</h2>;
}

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <Child name="John" />
    </>
  );
}
```

When Parent updates, Child normally executes again.

With React.memo:

```javascript
const Child = React.memo(function Child({ name }) {
  console.log("Child rendered");

  return <h2>{name}</h2>;
});
```

Now Child can skip rendering when `name` remains unchanged.

React.memo performs shallow comparison of props by default using `Object.is` semantics.

### **Important edge case**

```javascript
<Child user={{ name: "John" }} />
```

Every parent render creates a new object.

Therefore:

```javascript
Object.is({ name: "John" }, { name: "John" }); // false
```

React.memo sees a changed prop reference and normally renders Child again.

## **3.2 useMemo**

`useMemo` caches the result of a calculation between renders.

Example:

```javascript
function Dashboard({ transactions }) {
  const [query, setQuery] = useState("");

  const filteredTransactions = useMemo(() => {
    console.log("Filtering transactions");

    return transactions.filter((tx) =>
      tx.name.toLowerCase().includes(query.toLowerCase()),
    );
  }, [transactions, query]);

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />

      <TransactionList transactions={filteredTransactions} />
    </>
  );
}
```

React can reuse the previous calculation when dependencies have not changed.

Without useMemo, the filtering calculation runs on every render.

**Important:** `useMemo` is a performance optimization, not a semantic guarantee. React may discard cached values in certain situations.

## **3.3 useCallback**

`useCallback` caches a function reference between renders.

Example:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Clicked");
  }, []);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <MemoizedChild onClick={handleClick} />
    </>
  );
}

const MemoizedChild = React.memo(function Child({ onClick }) {
  console.log("Child rendered");

  return <button onClick={onClick}>Child Button</button>;
});
```

Without `useCallback`, a new function would normally be created on every Parent render, causing the memoized Child to receive a different prop reference.

## **3.4 Comparison**

| Feature          | React.memo                   | useMemo                   | useCallback                 |
| ---------------- | ---------------------------- | ------------------------- | --------------------------- |
| Purpose          | Memoizes component rendering | Memoizes calculated value | Memoizes function reference |
| Used for         | Components                   | Expensive calculations    | Stable callbacks            |
| Returns          | Memoized component           | Cached value              | Cached function             |
| Dependency array | No                           | Yes                       | Yes                         |

Remember:

```javascript
useCallback(fn, dependencies);
```

is conceptually similar to:

```javascript
useMemo(() => fn, dependencies);
```

## **3.5 Common senior-level mistake**

Overusing memoization:

```javascript
const name = useMemo(() => "John", []);

const handleClick = useCallback(() => {
  console.log("Hello");
}, []);
```

These operations are cheap. Memoizing everything adds complexity and dependency-management overhead.

Use memoization when there is a measurable performance benefit or a specific need for stable references.

# **4. Batching and Automatic Batching in React 18+**

## **4.1 What is batching?**

Batching means React groups multiple state updates together and performs fewer rendering/commit operations.

Consider:

```javascript
function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("John");

  function handleClick() {
    setCount((c) => c + 1);
    setName("David");
  }

  return (
    <>
      <h2>{count}</h2>
      <p>{name}</p>
      <button onClick={handleClick}>Update</button>
    </>
  );
}
```

Without batching, multiple state updates could cause multiple renders.

With batching, React groups the updates into one render.

## **4.2 Before React 18**

React traditionally batched updates inside React event handlers.

However, updates inside asynchronous callbacks were not automatically batched in the same way.

Example:

```javascript
function handleClick() {
  setTimeout(() => {
    setCount((c) => c + 1);
    setName("David");
  }, 1000);
}
```

With older React rendering behavior, these updates could cause separate renders.

## **4.3 React 18 automatic batching**

With React 18 and the modern `createRoot` API, automatic batching also applies to updates originating from:

- Promise callbacks.
- setTimeout.
- Native event handlers.
- React event handlers.

Example:

```javascript
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(<App />);
```

Now:

```javascript
function handleClick() {
  setTimeout(() => {
    setCount((c) => c + 1);
    setName("David");
  }, 1000);
}
```

Both state updates can be batched into one render.

**Before React 18 legacy rendering behavior**

setCount()

Render 1

setName()

Render 2

**React 18+ with createRoot**

setCount()

setName()

One render

## **4.4 Important: Batching does not mean one state update**

Consider:

```javascript
function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}
```

What is the result?

If count is initially zero, the result is one, not three.

Why?

All three updates read the same `count` value from the current render.

Each update effectively requests:

```javascript
setCount(1);
```

Correct implementation:

```javascript
function handleClick() {
  setCount((c) => c + 1);
  setCount((c) => c + 1);
  setCount((c) => c + 1);
}
```

Now React processes the updater functions in order:

```plaintext
Initial state = 0

First updater  = 1
Second updater = 2
Third updater  = 3

Final state = 3
```

## **4.5 What is flushSync?**

Sometimes you need React to commit an update immediately before continuing with imperative DOM work.

React provides `flushSync`:

```javascript
import { flushSync } from "react-dom";

function handleClick() {
  flushSync(() => {
    setCount((c) => c + 1);
  });

  // React has committed the update here.
  console.log(document.getElementById("count").textContent);
}
```

Use this sparingly.

It can force synchronous work and reduce React's ability to batch and schedule updates efficiently.

**Senior interview question:** Does automatic batching mean React only renders once per event?

No. It groups eligible updates, but different priority updates, separate events, Suspense behavior, and other scheduling conditions can still result in multiple renders.

# **5. Concurrent Rendering, Suspense and Transitions**

These three concepts are closely related but solve different problems.

## **5.1 What is Concurrent Rendering?**

Concurrent rendering allows React to prepare UI updates without blocking the main thread for the entire rendering process.

React can:

- Pause rendering.
- Resume rendering.
- Restart rendering.
- Abandon outdated rendering work.
- Prioritize urgent updates.

Important: Concurrent rendering is not multithreaded rendering. React can cooperatively yield control to the browser between units of work.

### **Example: Without concurrent rendering**

Imagine:

```plaintext
User types into search

        ↓

Large list rendering begins

        ↓

Main thread remains busy

        ↓

Input becomes less responsive
```

### **With concurrent rendering**

```plaintext
User types into search

        ↓

Urgent input update

        ↓

Background transition rendering

        ↓

New urgent input arrives

        ↓

React prioritizes urgent work

        ↓

Latest results are rendered
```

## **5.2 What is useTransition?**

`useTransition` allows you to mark some state updates as non-urgent.

Example:

```javascript
import { useState, useTransition } from "react";

function Search({ transactions }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");

  const [isPending, startTransition] = useTransition();

  function handleChange(event) {
    const value = event.target.value;

    // Urgent
    setQuery(value);

    // Non-urgent
    startTransition(() => {
      setFilter(value);
    });
  }

  const results = transactions.filter((tx) =>
    tx.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <>
      <input value={query} onChange={handleChange} />

      {isPending && <p>Loading results...</p>}

      <TransactionList transactions={results} />
    </>
  );
}
```

Important points:

1. `startTransition` marks state updates as transitions.
2. `isPending` indicates pending transition work.
3. Urgent interactions can interrupt transition rendering.
4. Transition updates can be restarted with newer state.

Do not put the controlled input's state update inside a transition. Input updates need to remain urgent.

## **5.3 What is useDeferredValue?**

`useDeferredValue` allows a part of the UI to use a deferred version of a changing value.

Example:

```javascript
import { useState, useDeferredValue, memo } from "react";

function Search({ transactions }) {
  const [query, setQuery] = useState("");

  const deferredQuery = useDeferredValue(query);

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />

      <MemoizedResults transactions={transactions} query={deferredQuery} />
    </>
  );
}

const MemoizedResults = memo(function Results({ transactions, query }) {
  const results = transactions.filter((tx) =>
    tx.name.toLowerCase().includes(query.toLowerCase()),
  );

  return <TransactionList transactions={results} />;
});
```

The input can update immediately while the expensive result list catches up.

`useDeferredValue` does not debounce the value and does not guarantee a fixed delay.

## **5.4 useTransition vs useDeferredValue**

| useTransition                             | useDeferredValue                             |
| ----------------------------------------- | -------------------------------------------- |
| Marks state updates as transitions        | Defers a value                               |
| Used when you control the state update    | Useful when receiving a value from elsewhere |
| Returns `isPending` and `startTransition` | Returns deferred value                       |
| Controls update priority                  | Allows UI to lag behind urgent updates       |

## **5.5 What is Suspense?**

Suspense allows React to display fallback UI while a child component is not ready to render because it suspends.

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

Here:

1. React encounters the lazy Dashboard component.
2. Its JavaScript module is not yet available.
3. Dashboard suspends while loading.
4. Suspense displays the fallback.
5. Once the module is available, React retries rendering.
6. Dashboard can appear.

**Suspense rendering flow**

React renders Dashboard

Suspended

Dashboard module is loading

Display fallback UI

Module becomes available

Render Dashboard

## **5.6 Suspense with data fetching**

Suspense can also work with supported Suspense-enabled data sources.

Conceptual example:

```javascript
<Suspense fallback={<p>Loading transactions...</p>}>
  <TransactionDashboard />
</Suspense>
```

Important distinction:

- `React.lazy` supports Suspense for code loading.
- Suspense can support data loading through compatible frameworks and libraries.
- Fetching data inside a normal `useEffect` does not automatically activate Suspense.

For example, don't assume this will suspend:

```javascript
useEffect(() => {
  fetch("/api/transactions");
}, []);
```

## **5.7 Suspense vs Error Boundary**

These solve different problems.

| Suspense                                   | Error Boundary                             |
| ------------------------------------------ | ------------------------------------------ |
| Handles suspended rendering                | Handles render errors                      |
| Shows loading fallback                     | Shows error fallback                       |
| Can retry after resource becomes available | Can reset/retry after an error is resolved |

Example:

```javascript
<ErrorBoundary fallback={<p>Something went wrong</p>}>
  <Suspense fallback={<p>Loading...</p>}>
    <Dashboard />
  </Suspense>
</ErrorBoundary>
```

For a dashboard, this separation is useful:

- Suspense handles pending content.
- Error Boundary handles rendering failures.

# **6. Why keys affect component state preservation**

This is a very important topic for senior React interviews.

## **6.1 What is component identity?**

React uses several factors to determine whether a component is the same component between renders:

1. Element type.
2. Position in the rendered tree.
3. Key, when provided.

When React identifies a component as the same component, it can preserve its state.

When its identity changes, React can unmount the previous component and mount a new one.

## **6.2 Example: Index key problem**

Consider:

```javascript
function UserList() {
  const [users, setUsers] = useState([
    { id: 1, name: "John" },
    { id: 2, name: "David" },
    { id: 3, name: "Mike" },
  ]);

  return (
    <>
      {users.map((user, index) => (
        <User key={index} user={user} />
      ))}
    </>
  );
}

function User({ user }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <h3>{user.name}</h3>

      <button onClick={() => setExpanded((v) => !v)}>Toggle</button>

      {expanded && <p>User details</p>}
    </div>
  );
}
```

Suppose the user expands David.

Then the list changes from:

```javascript
[
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Mike" },
];
```

To:

```javascript
[
  { id: 2, name: "David" },
  { id: 1, name: "John" },
  { id: 3, name: "Mike" },
];
```

With index keys:

```plaintext
Before:

key=0 → John  → expanded=false
key=1 → David → expanded=true
key=2 → Mike  → expanded=false

After:

key=0 → David → expanded=false
key=1 → John  → expanded=true
key=2 → Mike  → expanded=false
```

The state is associated with the position-based component identity, not the user.

This can cause the expanded state to appear on the wrong user.

## **6.3 Correct implementation**

```javascript
{
  users.map((user) => <User key={user.id} user={user} />);
}
```

Now React can match the components using their stable IDs.

```plaintext
Before:

key=1 → John
key=2 → David → expanded=true
key=3 → Mike

After:

key=2 → David → expanded=true
key=1 → John
key=3 → Mike
```

The state stays associated with David.

## **6.4 Keys can intentionally reset state**

This is another important interview concept.

```javascript
function ProfilePage({ userId }) {
  return <ProfileForm key={userId} userId={userId} />;
}
```

When `userId` changes:

- The previous ProfileForm is unmounted.
- A new ProfileForm is mounted.
- Its local state is initialized again.

This is useful when changing from one user's profile to another and you want to reset form state.

## **6.5 Can keys be used outside lists?**

Absolutely.

Example:

```javascript
function App() {
  const [version, setVersion] = useState(1);

  return (
    <>
      <button onClick={() => setVersion((v) => v + 1)}>Reset form</button>

      <Form key={version} />
    </>
  );
}
```

Changing the key forces a new component identity.

**Senior interview point:** A key is not merely a list optimization. It is part of React's component identity and state preservation mechanism.

# **7. Render Phase vs Commit Phase with Real Debugging Scenarios**

Let's understand this through actual production problems.

## **7.1 Scenario 1: Component renders twice**

Code:

```javascript
function App() {
  console.log("App rendered");

  const [count, setCount] = useState(0);

  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}
```

You see two render logs during development.

Why?

One possible reason is React Strict Mode.

In development, Strict Mode deliberately invokes render logic more than once to help detect impure rendering.

This does not mean React necessarily commits the DOM update twice.

**Debugging approach:**

- Check whether Strict Mode is enabled.
- Check component state updates.
- Check parent component renders.
- Use React DevTools Profiler.
- Check whether expensive calculations are running unnecessarily.

Do not remove Strict Mode simply to hide duplicate logs.

## **7.2 Scenario 2: useEffect executes twice in development**

Example:

```javascript
function App() {
  useEffect(() => {
    console.log("API called");

    fetch("/api/users");
  }, []);

  return <h1>Users</h1>;
}
```

In development with Strict Mode, React can perform an additional Effect setup/cleanup cycle.

This helps identify missing cleanup logic.

A safer implementation:

```javascript
function App() {
  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const response = await fetch("/api/users", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data = await response.json();

        console.log(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    loadUsers();

    return () => {
      controller.abort();
    };
  }, []);

  return <h1>Users</h1>;
}
```

This allows the previous request to be cancelled during cleanup.

For operations that create or modify server data, use appropriate idempotency and server-side safeguards rather than assuming Effect cleanup reverses a completed request.

## **7.3 Scenario 3: DOM measurement gives incorrect results**

Consider:

```javascript
function App() {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(ref.current.offsetHeight);
  }, [count]);

  return <div ref={ref}>Count: {count}</div>;
}
```

Suppose you need to measure the updated DOM before the browser paints.

Use `useLayoutEffect`:

```javascript
function App() {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useLayoutEffect(() => {
    console.log(ref.current.offsetHeight);
  }, [count]);

  return <div ref={ref}>Count: {count}</div>;
}
```

Why?

`useLayoutEffect` runs after DOM mutations but before the browser repaints.

Use it when layout measurement or synchronous visual correction is genuinely necessary.

## **7.4 Scenario 4: API response arrives after component unmounts**

Problem:

```javascript
function User() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("/api/user")
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);

  return <div>{user?.name}</div>;
}
```

The request can finish after the component has been unmounted.

A better implementation:

```javascript
function User() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUser() {
      try {
        const response = await fetch("/api/user", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch user");
        }

        const data = await response.json();

        setUser(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    fetchUser();

    return () => controller.abort();
  }, []);

  return <div>{user?.name}</div>;
}
```

This prevents the component from continuing an obsolete request when it unmounts.

## **7.5 Scenario 5: Render phase executes multiple times**

Consider:

```javascript
function App() {
  const [count, setCount] = useState(0);

  const value = calculateExpensiveValue();

  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}
```

`calculateExpensiveValue()` executes on every render.

If the calculation is expensive and its inputs do not change, consider:

```javascript
const value = useMemo(() => {
  return calculateExpensiveValue();
}, []);
```

Remember that the dependency array must include every reactive value used by the calculation.

Also, `useMemo` does not prevent the component itself from rendering.

# **8. Complete practical example: React performance dashboard**

Let's combine the concepts in one architecture.

## **Financial dashboard architecture**

**Dashboard**

Root component and state management

**SearchBar**

Urgent input

**Filters**

Transition updates

**TransactionList**

Memo + virtualization

**Analytics**

Lazy loading + Suspense

**LiveNotifications**

Independent update handling

Example implementation:

```typescript
import {
  Suspense,
  lazy,
  memo,
  useMemo,
  useState,
  useTransition
} from "react";

const Analytics = lazy(() => import("./Analytics"));

type Transaction = {
  id: number;
  name: string;
  amount: number;
};

const TransactionList = memo(function TransactionList({
  transactions
}: {
  transactions: Transaction[];
}) {
  return (
    <ul>
      {transactions.map(tx => (
        <li key={tx.id}>
          {tx.name} - {tx.amount}
        </li>
      ))}
    </ul>
  );
});

function Dashboard({
  transactions
}: {
  transactions: Transaction[];
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");

  const [isPending, startTransition] = useTransition();

  function handleSearch(value: string) {
    setQuery(value);

    startTransition(() => {
      setFilter(value);
    });
  }

  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx =>
      tx.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [transactions, filter]);

  return (
    <div>
      <input
        value={query}
        onChange={e => handleSearch(e.target.value)}
      />

      {isPending && <p>Updating transactions...</p>}

      <TransactionList
        transactions={filteredTransactions}
      />

      <Suspense fallback={<p>Loading analytics...</p>}>
        <Analytics />
      </Suspense>
    </div>
  );
}

export default Dashboard;
```

### **Architecture decisions**

| Requirement                    | Solution       | Reason                                  |
| ------------------------------ | -------------- | --------------------------------------- |
| Avoid unnecessary list renders | React.memo     | Skip rendering when props are unchanged |
| Cache filtering result         | useMemo        | Avoid repeated calculations             |
| Keep input responsive          | useTransition  | Separate urgent and non-urgent updates  |
| Reduce initial JS bundle       | React.lazy     | Load analytics on demand                |
| Handle module loading          | Suspense       | Display fallback UI                     |
| Preserve transaction identity  | Stable keys    | Correct component state association     |
| Render large lists             | Virtualization | Reduce mounted DOM nodes                |

Note that this example is a starting point, not a complete 50,000-record production solution. A real dashboard would also need virtualization, request management, normalized data, and efficient filtering.

# **9. Senior-level interview revision sheet**

| Topic                | One-line interview answer                                                         |
| -------------------- | --------------------------------------------------------------------------------- |
| Fiber                | Internal architecture that enables React to organize and schedule rendering work. |
| Reconciliation       | Determines how the next UI tree differs from the current tree.                    |
| Lanes                | Track pending updates and their priorities.                                       |
| React.memo           | Skips rendering when props are unchanged, subject to other updates.               |
| useMemo              | Caches a calculation result.                                                      |
| useCallback          | Caches a function reference.                                                      |
| Batching             | Groups state updates to reduce rendering work.                                    |
| Concurrent rendering | Allows React to interrupt and prioritize rendering work.                          |
| Suspense             | Displays fallback UI when children suspend.                                       |
| useTransition        | Marks state updates as non-urgent.                                                |
| useDeferredValue     | Defers updating a value-dependent part of the UI.                                 |
| Keys                 | Help React preserve component identity and state.                                 |
| Render phase         | Calculates the next UI.                                                           |
| Commit phase         | Applies changes to the host environment.                                          |

# **10. Test your senior React knowledge**

Try these scenario-based questions without looking at the explanations.

**Senior React assessment**

0/7 answered

**1. A transition is rendering a large list. The user types another character. What can React do?**

Always finish the list first

Prioritize urgent input work and restart or resume transition work

Move rendering to another JavaScript thread

Immediately destroy the current DOM

**2. A memoized child receives an object created inline by its parent. Why can it render again?**

React.memo does not work with objects

The new object has a different reference

Objects cannot be props

React always ignores object references

**3. What happens when a component's key changes?**

Only its CSS changes

Its state is always preserved

React treats it as a new component identity

Only its event handlers are reset

**4. Which phase applies DOM mutations?**

Render phase

Commit phase

Compilation phase

Scheduling phase

**5. What does automatic batching do?**

Combines multiple state updates into fewer renders

Combines all API requests into one

Prevents every component from rerendering

Makes JavaScript execute on multiple threads

**6. Does useMemo guarantee that a calculation will never run again?**

Yes

No, it is a performance optimization

Only in production

Only with React.memo

**7. Does Suspense automatically handle errors from a failed API request?**

Yes, every fetch error is handled

No, Suspense and Error Boundaries solve different problems

Only with useEffect

Only with React.memo

Evaluate my answers

## **11. What to build to become confident with these concepts**

I recommend implementing these five mini-projects:

1. **Fiber and rendering demo:** Build a component tree and inspect render counts using React DevTools Profiler.
2. **Memoization demo:** Compare React.memo, useMemo and useCallback with stable and unstable references.
3. **Concurrent search:** Build a search over 10,000 records using useTransition and useDeferredValue.
4. **Suspense dashboard:** Lazy-load three independent widgets with separate Suspense boundaries and Error Boundaries.
5. **Key preservation demo:** Build editable lists with index keys versus stable IDs and observe how local state behaves after reordering.

**Final interview takeaway:** A senior React developer should be able to explain not only how to optimize rendering, but also why an update happens, what priority it receives, whether React can interrupt it, how component identity is maintained, and when actual DOM changes occur.
