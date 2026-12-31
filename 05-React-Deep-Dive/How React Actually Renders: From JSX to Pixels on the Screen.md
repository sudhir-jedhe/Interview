# **How React Actually Renders — Senior React Developer Deep Dive**

Your cheat sheet describes the overall flow correctly. However, several details need clarification to understand React internals accurately, especially for senior-level interviews.

The most important distinction:

**React rendering is not the same as browser rendering.**

- React rendering calculates what the UI should look like.
- React reconciliation determines what needs to change.
- React commit applies changes to the host environment (usually the DOM).
- The browser performs style calculation, layout, painting and compositing.

Let's follow one state update through the entire process.

# **1. Complete React rendering architecture**

[How React Actually Re-Renders: Virtual DOM, Reconciliation, and State Batching](https://images.openai.com/static-rsc-4/iT-NlDidhulyyOl9XkgJZR_3S3aK0_2oQgibWNCrmZrj5FwC0YHjsv_RC8xJ2Vee0-33YSeWr8sgW58RKSoNS764Vh6jJAu-Dti96tGTZzBXAaMfuujZh-cLKvQOYgKw_jE0AsO1d7Q0ruGWWe5Xnu5f4SsRIQgiz6cen8eMkkc?purpose=inline)

[blog.anands.dev](https://blog.anands.dev/how-react-actually-re-renders-virtual-dom-reconciliation-and-state-batching?utm_source=chatgpt.com)

**1. JSX**

Developer writes React components

**2. JSX Transformation**

Babel / TypeScript compiler transforms JSX

**3. React Elements**

JavaScript descriptions of UI

**4. Fiber + Update Scheduling**

Tracks component work, state, priorities and relationships

**5. Render Phase**

Execute components · Reconcile children · Prepare effects

Can be interrupted in concurrent rendering

**6. Commit Phase**

Apply host changes · Run layout effects

Not interruptible

**7. Browser Rendering**

Style · Layout · Paint · Composite

**8. Pixels on Screen**

One correction: React does not necessarily perform a complete tree comparison on every update. It uses Fiber relationships, update information, component identity, keys and bailout optimizations to limit work.

# **2. JSX compilation — what actually happens?**

Consider:

```javascript
const element = <button className="btn">Click</button>;
```

A common modern JSX transformation produces:

```javascript
import { jsx as _jsx } from "react/jsx-runtime";

const element = _jsx("button", {
  className: "btn",
  children: "Click",
});
```

Older JSX transformation:

```javascript
React.createElement("button", { className: "btn" }, "Click");
```

Both create React element descriptions.

**Important interview clarification:**

JSX is not directly converted into DOM elements.

The compiler transforms JSX into JavaScript expressions. React uses the resulting element descriptions to manage rendering.

React 17+ commonly uses the automatic JSX runtime, so `React.createElement()` is not necessarily the generated code.

# **3. React Element vs Virtual DOM vs Fiber**

These three concepts are frequently confused.

| Concept       | Meaning                                                  |
| ------------- | -------------------------------------------------------- |
| JSX           | Syntax used to describe UI                               |
| React Element | Immutable description of a UI element                    |
| Virtual DOM   | Common term for React's in-memory UI representation      |
| Fiber         | Internal data structure representing units of React work |

### **React Element example**

```javascript
const element = {
  type: "button",
  key: null,
  props: {
    className: "btn",
    children: "Click",
  },
};
```

This is a conceptual representation. Actual React element objects contain implementation-specific fields and should not be manually constructed.

### **Fiber example**

A Fiber node contains information such as:

```javascript
{
  type,
  key,
  pendingProps,
  memoizedProps,
  memoizedState,

  stateNode,

  child,
  sibling,
  return,

  alternate,

  flags,
  subtreeFlags,

  lanes,
  childLanes
}
```

The exact internal structure can change between React versions.

**Important distinctions:**

- `stateNode` can point to a DOM node for a host component.
- `alternate` connects the current and work-in-progress Fiber versions.
- `child`, `sibling` and `return` represent the Fiber tree relationships.
- `lanes` track pending update priorities.
- `flags` describe work required during commit.

Fiber is not simply a linked list. It is a tree represented using linked relationships.

# **4. Fiber Architecture — Current Tree and Work-in-Progress Tree**

This is one of the most important React interview topics.

React maintains two related Fiber trees:

1. Current Fiber tree — represents the committed UI.
2. Work-in-progress Fiber tree — represents the next UI being calculated.

[React Fiber 架构React 16 的 Fiber 架构 ： React 15 中的虚拟 DOM 和 Diff - 掘金](https://images.openai.com/static-rsc-4/UN5q6S2YP6EDf8HxmrkVrXX3kDrhxGtbPp-7WdI8Lo847ywuYKBcIEH031fdT_7GqnVDwBGVBAWWIUAeuft69xhjNL1cM9DH3FltoR7qwJjv1yjB63cU4UIefTYidNZPszggC8jMgtHyzVSFm08rfKV6qSnF6Syq2fe_bM0ZD7E?purpose=inline)

[juejin.cn](https://juejin.cn/post/7194658887059013669?utm_source=chatgpt.com)

Example:

```plaintext
CURRENT TREE                 WORK-IN-PROGRESS TREE

App                          App
 ├── Header                   ├── Header
 ├── Sidebar                  ├── Sidebar
 └── Dashboard                └── Dashboard
      ├── Chart                    ├── Chart
      └── Table                    └── Table
```

The corresponding Fiber nodes are connected through `alternate`.

### **Why two trees?**

Suppose the dashboard state changes.

React can:

1. Keep the current committed UI intact.
2. Build the next tree.
3. Reconcile the changes.
4. Commit the completed work.

This is sometimes described as double buffering.

**Interview question: What happens if rendering is interrupted?**

React can abandon or restart unfinished work without exposing a partially committed UI.

This does not mean all component calculations are automatically reversible. Components must remain pure during render.

# **5. Scheduler and Lanes**

React needs to decide which updates should receive priority.

For example:

```javascript
function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleChange = (event) => {
    const value = event.target.value;

    setQuery(value);

    startTransition(() => {
      setResults(filterLargeDataset(value));
    });
  };

  return (
    <>
      <input value={query} onChange={handleChange} />

      <Results data={results} />
    </>
  );
}
```

Here:

- Updating the input is urgent.
- Updating expensive results can be non-urgent.

React can prioritize the urgent update and interrupt transition rendering when necessary.

### **Lanes**

React uses a lane-based priority model to track update work.

Think of lanes as categories of pending work rather than a simple FIFO queue.

They help React:

- Prioritize urgent updates.
- Group compatible updates.
- Track suspended work.
- Resume or retry rendering.
- Handle transitions.

### **Important correction**

Not every user click, network request or animation is automatically a particular React priority.

React prioritizes React updates based on its scheduling rules. Network requests are not themselves React scheduler tasks.

# **6. Render Phase — what happens?**

Consider:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  console.log("Rendering");

  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}
```

When the component initially renders:

1. React invokes `Counter`.
2. React initializes its hooks.
3. React receives the returned React element.
4. React reconciles the result with its existing tree.
5. React prepares the required commit work.

When the button is clicked:

1. The event handler dispatches a state update.
2. React schedules the update.
3. React invokes the component again when processing it.
4. React calculates the next UI.
5. React determines what must change.

**Render phase does not directly mutate the DOM.**

Also, a component function may execute more than once in development Strict Mode. Never perform side effects directly inside render.

# **7. Reconciliation and Diffing**

Reconciliation determines how the new element tree relates to the existing Fiber tree.

React uses heuristics rather than an exhaustive comparison of every possible tree transformation.

### **Rule 1: Different element types**

Old:

```javascript
<div>
  <Counter />
</div>
```

New:

```javascript
<section>
  <Counter />
</section>
```

React replaces the host element and its affected subtree. The previous `Counter` state is not preserved through that replacement.

### **Rule 2: Same element type**

Old:

```javascript
<div className="old">Hello</div>
```

New:

```javascript
<div className="new">Hello</div>
```

React can reuse the existing DOM element and update the changed class.

### **Rule 3: Keys identify list children**

Old:

```javascript
[
  { id: "a", name: "A" },
  { id: "b", name: "B" },
  { id: "c", name: "C" },
];
```

New:

```javascript
[
  { id: "a", name: "A" },
  { id: "c", name: "C" },
  { id: "d", name: "D" },
];
```

React can identify:

- A remains.
- B is removed.
- C remains.
- D is inserted.

Correct implementation:

```javascript
items.map((item) => <User key={item.id} user={item} />);
```

### **Why index keys can cause bugs**

```javascript
items.map((item, index) => <User key={index} user={item} />);
```

Suppose the first item is removed. The remaining items shift positions.

React may associate existing component state with a different logical item.

This can cause incorrect input values, selection state and other UI behavior.

**Remember:** Keys are about component identity and state preservation, not simply reducing DOM operations.

# **8. Commit Phase — how DOM changes happen**

After React finishes rendering the selected work, it can commit that work.

The commit process includes important operations:

1. Before-mutation work, including relevant snapshots.
2. Host mutations, such as inserting, removing or updating DOM nodes.
3. Layout effects and relevant ref attachment work.
4. Passive effects are scheduled and run separately.

The commit phase itself is not interruptible in the same way as concurrent rendering.

### **Example**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useLayoutEffect(() => {
    console.log("Layout effect");
  }, [count]);

  useEffect(() => {
    console.log("Passive effect");
  }, [count]);

  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}
```

A simplified sequence:

```plaintext
State update
    ↓
Render phase
    ↓
Commit phase
    ↓
DOM mutations
    ↓
useLayoutEffect
    ↓
Browser gets an opportunity to paint
    ↓
useEffect (passive effect)
```

One important nuance: `useEffect` is not guaranteed to run strictly after a visible paint in every situation. React may run passive effects before paint for certain interaction-related updates.

# **9. useEffect vs useLayoutEffect**

| Feature     | useEffect                    | useLayoutEffect     |
| ----------- | ---------------------------- | ------------------- |
| Timing      | After commit                 | After DOM mutations |
| Paint       | Usually does not block paint | Runs before paint   |
| Use case    | Fetching, subscriptions      | Measuring DOM       |
| Performance | Usually preferable           | Can block painting  |
| Cleanup     | Supported                    | Supported           |

### **Example: Measure an element before painting**

```javascript
function Tooltip() {
  const ref = useRef(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const rect = ref.current.getBoundingClientRect();

    setHeight(rect.height);
  }, []);

  return <div ref={ref}>Tooltip height: {height}</div>;
}
```

Use `useLayoutEffect` when a DOM measurement or synchronous visual correction must happen before the browser paints.

Do not use it for ordinary data fetching.

# **10. Browser Rendering — React is not responsible for pixels**

After React updates the DOM, the browser handles the visual rendering process.

[Critical JavaScript Path - Speaker Deck](https://images.openai.com/static-rsc-4/-pt0Lo5aIfeSmypqeiKxgEmoAAYCAqs_fzWUd234HQZiDnecJCDnNlwDdNyodoGsPDY2hJBmwX8xCQF5xYm3nUJi3qiayhjeoX9VUYVl4VVs5LKRDzTKXjn_wwJyV1pJEO86Rv_gb-t6mgyuPk5IBM9c5LLDIlMM8eQ01ov80t0?purpose=inline)

[speakerdeck.com](https://speakerdeck.com/jonthanfielding/critical-javascript-path?utm_source=chatgpt.com)

Typical conceptual sequence:

```plaintext
DOM
 +
CSSOM
  ↓
Style Calculation
  ↓
Layout
  ↓
Paint
  ↓
Composite
  ↓
Pixels
```

| Stage     | What happens                        |
| --------- | ----------------------------------- |
| DOM       | Represents document structure       |
| CSSOM     | Represents CSS rules                |
| Style     | Calculates computed styles          |
| Layout    | Determines positions and dimensions |
| Paint     | Draws visual content                |
| Composite | Combines layers for display         |

Not every DOM update requires all these stages.

For example:

- Changing `width` can trigger layout and paint.
- Changing `background-color` generally requires paint.
- Changing `transform` may be composited without layout, depending on the browser and circumstances.

This distinction is essential for frontend performance optimization.

# **11. State updates and batching**

Consider:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  return <button onClick={increment}>{count}</button>;
}
```

All three calls use the same render's `count` value.

If `count` starts at zero, the result is one, not three.

Correct:

```javascript
function increment() {
  setCount((c) => c + 1);
  setCount((c) => c + 1);
  setCount((c) => c + 1);
}
```

Now React processes the updater functions in sequence, resulting in three.

### **Automatic batching**

React 18+ with `createRoot` supports automatic batching across many asynchronous contexts.

```javascript
async function handleClick() {
  const response = await fetch("/api/data");
  const data = await response.json();

  setData(data);
  setLoading(false);
}
```

React can batch the state updates from the same asynchronous continuation.

However, batching does not mean an entire application always performs exactly one render or one commit. Separate updates, priorities, Suspense and other scheduling behavior can produce additional work.

# **12. Memoization — what it actually prevents**

Three important tools:

| API         | Purpose                                          |
| ----------- | ------------------------------------------------ |
| React.memo  | Can skip a child render when props are unchanged |
| useMemo     | Cache a calculation result                       |
| useCallback | Cache a function reference                       |

### **React.memo**

```javascript
const User = React.memo(function User({ name }) {
  console.log("User rendered");

  return <div>{name}</div>;
});
```

If the parent renders but `name` is unchanged, React can skip rendering this child.

By default, React.memo uses shallow prop comparison.

### **useMemo**

```javascript
const filteredUsers = useMemo(() => {
  return users.filter((user) => user.name.includes(search));
}, [users, search]);
```

It can avoid repeating expensive calculations when dependencies remain unchanged.

### **useCallback**

```javascript
const handleClick = useCallback(() => {
  console.log("Clicked");
}, []);
```

It preserves the function reference between renders while dependencies remain unchanged.

**Senior-level warning:** Memoization is not free. It adds comparison and memory costs. Profile before adding it.

# **13. Context updates**

Example:

```javascript
const AuthContext = createContext(null);

function App() {
  const [user, setUser] = useState(null);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      <Dashboard />
    </AuthContext.Provider>
  );
}
```

When the provider value changes, components consuming that context are eligible to update.

A subtle issue:

```javascript
value={{ user, setUser }}
```

This creates a new object on every render.

Possible improvement:

```javascript
const authValue = useMemo(() => ({ user, setUser }), [user]);

return (
  <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>
);
```

However, `React.memo` does not prevent a component from receiving a context update that it consumes.

For large applications, separate frequently changing state from relatively stable state when that improves update behavior.

# **14. Concurrent rendering**

Concurrent rendering allows React to prepare UI work with more flexible scheduling.

It does not mean React renders everything simultaneously across multiple JavaScript threads.

The JavaScript execution model is still fundamentally single-threaded for normal React rendering.

### **startTransition**

```javascript
function Search({ users }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");

  function handleChange(event) {
    const value = event.target.value;

    setQuery(value);

    startTransition(() => {
      setFilter(value);
    });
  }

  const filteredUsers = users.filter((user) => user.name.includes(filter));

  return (
    <>
      <input value={query} onChange={handleChange} />

      <UserList users={filteredUsers} />
    </>
  );
}
```

The input update is urgent. The expensive list update is non-urgent.

Use `useTransition` when you also need pending-state information.

### **Suspense**

```javascript
const Reports = React.lazy(() => import("./Reports"));

function App() {
  return (
    <Suspense fallback={<p>Loading reports...</p>}>
      <Reports />
    </Suspense>
  );
}
```

Suspense can display a fallback while a supported child suspends, such as during lazy component loading.

It does not automatically handle every ordinary asynchronous request.

### **Streaming SSR and selective hydration**

These are advanced server-rendering features.

- Streaming SSR allows the server to send HTML progressively.
- Selective hydration allows React to prioritize hydration work for different parts of the page.

These capabilities improve the experience of server-rendered applications, especially when parts of the page load independently.

# **15. Complete real-world example: Follow one state update**

Consider a dashboard with a counter.

```javascript
function Dashboard() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Dashboard</h1>

      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>
    </div>
  );
}
```

What happens when the user clicks?

1. **Browser event**

   Browser dispatches the click event and React processes the handler.

2. **State update**

   `setCount` queues an update.

3. **Scheduling**

   React determines when to process the update based on its scheduling rules.

4. **Render**

   React calls `Dashboard` and calculates the new element tree.

5. **Reconciliation**

   React identifies that the button's text needs updating.

6. **Commit**

   React updates the relevant DOM text.

7. **Browser rendering**

   The browser performs the required visual work and displays the updated value.

The entire component function can execute again even though only one text node needs changing.

That is why component execution and DOM mutation must not be confused.

# **16. Common senior-level interview traps**

| Interview statement                             | Correct understanding                                                                               |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Every React render updates the DOM.             | False. React may calculate a new tree without host mutations.                                       |
| React always compares the complete Virtual DOM. | False. It uses reconciliation heuristics and bailouts.                                              |
| Fiber runs on multiple threads.                 | False. Concurrent rendering provides cooperative scheduling, not ordinary parallel React rendering. |
| useEffect always runs after paint.              | Not guaranteed in every interaction scenario.                                                       |
| React.memo prevents all rerenders.              | False. State and consumed context updates can still cause renders.                                  |
| Keys are only for performance.                  | False. They help establish component identity and preserve state.                                   |
| setState immediately changes the variable.      | False. It schedules an update; the current render's state remains unchanged.                        |
| Suspense handles every API request.             | False. Only supported suspending work is handled.                                                   |
| Batching guarantees one render.                 | False. It groups compatible updates but does not guarantee one render for the entire application.   |
| Concurrent rendering means parallel rendering.  | False. It allows React to schedule, pause and restart work.                                         |

# **17. Test your understanding**

**React rendering quiz**

0/8 answered

**1. What is the difference between React render and commit?**

Both directly update DOM

Render calculates the next UI; commit applies host changes

Render paints pixels; commit creates JSX

Commit runs before reconciliation

**2. Why does React maintain alternate Fiber nodes?**

To store CSS

To represent current and work-in-progress trees

To create multiple browser threads

To store API responses

**3. Which phase can be interrupted in concurrent rendering?**

DOM mutation phase

Render phase

Browser paint

Layout effect execution

**4. What happens when a list uses unstable index keys and items are removed?**

React always crashes

Component state can become associated with another item

React disables reconciliation

Browser automatically fixes the keys

**5. Which hook is appropriate for a measurement that must happen before paint?**

useEffect

useMemo

useLayoutEffect

useCallback

**6. Does React.memo prevent a component from rerendering when its consumed Context changes?**

Yes, always

No

Only in production

Only when keys are stable

**7. What does startTransition do?**

Creates a new thread

Marks updates as non-urgent

Delays every network request

Prevents all component renders

**8. Why can three setCount(count + 1) calls result in only one increment?**

React drops two calls

Each call uses the same render snapshot

The browser batches click events

The DOM only accepts one update

Check answers

## **Final revision: Five concepts to master**

1. **JSX → React Elements:** Understand how JSX becomes JavaScript descriptions.
2. **Fiber → Scheduler:** Understand current/work-in-progress trees, lanes and scheduling.
3. **Render → Reconciliation:** Understand component execution, keys, state preservation and bailouts.
4. **Commit → Browser Paint:** Understand DOM mutations, effects, layout and painting.
5. **Concurrent Features:** Understand transitions, Suspense, batching and interruptible rendering.

For senior React interviews, the most valuable next exercise is to trace a complex state update through Fiber, lanes, reconciliation and commit, including what happens when a higher-priority update arrives during rendering.
