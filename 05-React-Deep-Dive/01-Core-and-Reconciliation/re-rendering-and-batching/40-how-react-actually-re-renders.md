# **How React Actually Re-renders — Deep Dive for Senior React Developers**

Your explanation is a good starting point. But there are several important details to correct before using it in a senior React interview.

The biggest concept to understand is:

**A React re-render does not necessarily mean a DOM update.**

React can execute a component again, calculate a new React element tree, compare it with the previous tree, and discover that no DOM changes are required.

Let's understand the complete process.

## **1. The actual React rendering pipeline**

**1. Update is triggered**

State · Props · Context · External store

**2. Scheduling**

React assigns priority using lanes

**3. Render phase**

Execute components · Reconciliation · Calculate changes

**4. Commit phase**

Apply DOM changes · Run relevant effects and lifecycle work

**5. Browser rendering**

Style calculation · Layout · Paint · Composite as needed

One nuance: React's render phase is not simply comparing two completed UI trees. It executes components and reconciles their returned elements against the existing Fiber tree to determine the work required.

Also, React's commit phase and browser painting are separate. React commits DOM changes; the browser subsequently processes the visual update.

## **2. What actually triggers a re-render?**

Let's examine each trigger.

### **A. useState update**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  console.log("Counter rendered");

  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

When the user clicks:

1. `setCount` requests an update.
2. React queues the state update.
3. React schedules the Fiber for processing.
4. React executes the component again.
5. The new element is reconciled with the previous one.
6. React updates the text node if necessary.

Important: calling a setter does not synchronously update the DOM.

### **B. Parent component re-render**

Consider this example:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  console.log("Parent rendered");

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <Child message="Hello" />
    </>
  );
}

function Child({ message }) {
  console.log("Child rendered");

  return <p>{message}</p>;
}
```

When `count` changes:

```plaintext
Parent state changes
       |
       v
Parent renders again
       |
       v
New Child React element created
       |
       v
Child is reconciled
       |
       v
Child function executes
```

Even though `message` is still `"Hello"`, the child normally renders because its parent rendered.

**Important correction:** The child does not need new prop values to render. A parent rendering can cause descendants to be reconciled and executed unless React can bail out.

### **C. React.memo prevents some child renders**

Now wrap the child with `React.memo`.

```javascript
const Child = React.memo(function Child({ message }) {
  console.log("Child rendered");

  return <p>{message}</p>;
});
```

When the parent updates `count`:

```plaintext
Parent renders
     |
     v
Child receives message = "Hello"
     |
     v
Previous message = "Hello"
     |
     v
Shallow prop comparison
     |
     v
Props are equal
     |
     v
Child can skip rendering
```

By default, `React.memo` compares each prop using `Object.is`.

This is a shallow comparison, not a deep comparison.

For example:

```javascript
const Child = React.memo(({ user }) => {
  console.log("Child rendered");
  return <p>{user.name}</p>;
});

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <Child user={{ name: "John" }} />
    </>
  );
}
```

Here, the child renders again because every parent render creates a new object.

Although the contents are identical:

```javascript
Object.is({ name: "John" }, { name: "John" }); // false
```

Solution:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const user = useMemo(() => ({ name: "John" }), []);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <Child user={user} />
    </>
  );
}
```

Now the `user` reference remains stable between renders, allowing `React.memo` to skip the child render when its other conditions also permit a bailout.

### **D. Context value changes**

```javascript
const UserContext = createContext(null);

function Parent() {
  const [user, setUser] = useState({
    name: "John",
  });

  return (
    <UserContext.Provider value={user}>
      <Profile />
    </UserContext.Provider>
  );
}

const Profile = React.memo(function Profile() {
  const user = useContext(UserContext);

  return <h2>{user.name}</h2>;
});
```

When the Provider value changes:

- React detects the changed context value.
- Context consumers are scheduled for an update.
- `React.memo` does not block updates caused by a consumed context change.

This is a common senior-level interview question.

**Why?** `React.memo` optimizes parent-prop-driven rendering. It does not prevent updates caused by the component's own state or consumed context.

### **E. External store updates**

React provides `useSyncExternalStore` for subscribing to external stores.

```javascript
const listeners = new Set();

let count = 0;

function subscribe(callback) {
  listeners.add(callback);

  return () => listeners.delete(callback);
}

function getSnapshot() {
  return count;
}

function increment() {
  count++;

  listeners.forEach((callback) => callback());
}

function Counter() {
  const value = useSyncExternalStore(subscribe, getSnapshot);

  return <button onClick={increment}>Count: {value}</button>;
}
```

When the store changes, subscribers are notified. React checks the snapshot and updates components when the snapshot differs.

This is an important foundation behind integrations with external state-management libraries.

## **3. What does NOT trigger a re-render?**

Your notes are mostly correct, but let's clarify some subtle cases.

| Operation                      | Re-render?            | Explanation                             |
| ------------------------------ | --------------------- | --------------------------------------- |
| `ref.current = value`          | No                    | Ref mutation is not reactive            |
| Local variable changes         | No                    | React doesn't track ordinary variables  |
| `setState` with same primitive | Usually bails out     | React uses `Object.is`                  |
| Mutating state object          | Not reliably          | Same reference can cause bailout        |
| `useMemo` recalculates         | No, by itself         | It runs during a render                 |
| `useCallback` returns callback | No, by itself         | It caches a function reference          |
| Parent renders                 | Usually yes for child | Unless React bails out                  |
| Context changes                | Yes for consumers     | Context subscription                    |
| Effect executes                | Not inherently        | Its state updates may trigger rendering |

### **Important: same state reference**

Consider:

```javascript
function User() {
  const [user, setUser] = useState({
    name: "John",
  });

  function updateUser() {
    user.name = "David";

    setUser(user);
  }

  return (
    <>
      <h2>{user.name}</h2>
      <button onClick={updateUser}>Update</button>
    </>
  );
}
```

This is incorrect.

Why?

```javascript
Object.is(previousUser, user); // true
```

React may bail out because the reference hasn't changed.

Correct approach:

```javascript
setUser((previous) => ({
  ...previous,
  name: "David",
}));
```

Now:

```javascript
Object.is(previousUser, newUser); // false
```

React can detect the changed state and render the component.

**Interview point:** Never mutate React state directly. Use immutable updates so React can correctly detect changes.

### **Important nuance about same-value state updates**

React uses `Object.is` to determine whether a state update can be skipped. However, don't promise that the component function can never be called: React may invoke it before deciding to bail out of further work.

## **4. useMemo vs useCallback vs React.memo**

These three are frequently confused.

**React.memo**

Component optimization

Prevents some component renders when its props are unchanged.

```javascript
const Child = React.memo(ChildComponent);
```

**useMemo**

Value optimization

Caches a calculated value between renders.

```javascript
const result = useMemo(() => calculate(data), [data]);
```

**useCallback**

Function optimization

Caches a function reference between renders.

```javascript
const handleClick = useCallback(() => {
  saveData();
}, []);
```

### **Combined example**

```javascript
const Child = React.memo(function Child({ items, onSelect }) {
  console.log("Child rendered");

  return <button onClick={() => onSelect(items[0])}>Select item</button>;
});

function Parent() {
  const [count, setCount] = useState(0);

  const items = useMemo(() => ["React", "JavaScript"], []);

  const handleSelect = useCallback((item) => {
    console.log(item);
  }, []);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>

      <Child items={items} onSelect={handleSelect} />
    </>
  );
}
```

When `count` changes:

1. Parent renders.
2. `items` retains its reference.
3. `handleSelect` retains its reference.
4. Child receives the same props.
5. `React.memo` can skip executing Child.

**Remember:** `useMemo` and `useCallback` do not stop the parent component from rendering. They help stabilize values and references passed to other components.

## **5. React Fiber: What happens internally?**

This is where a senior React interview becomes more interesting.

React uses Fiber as its internal reconciliation architecture.

Each component instance is represented by a Fiber node containing information such as:

- Component type and key.
- Props and state.
- Child, sibling and return relationships.
- Update queues.
- Priority-related lane information.
- Flags describing work required during commit.

React maintains two important Fiber trees:

**Current Fiber Tree**

Represents the committed UI

Work-in-progress reconciliation

**Work-in-Progress Fiber Tree**

React calculates the next UI here

**Commit**

Apply completed changes to the host environment

Simplified internal sequence:

```plaintext
setState()
   |
   v
enqueueUpdate()
   |
   v
scheduleUpdateOnFiber()
   |
   v
Choose work based on lanes
   |
   v
Render work-in-progress tree
   |
   v
Reconciliation
   |
   v
Complete render work
   |
   v
Commit phase
   |
   v
DOM mutations
```

### **Why does React use Fiber?**

Before Fiber, React's older reconciliation approach was more difficult to interrupt and prioritize.

Fiber enables React to:

1. Split rendering work into units.
2. Prioritize urgent and non-urgent updates.
3. Pause and resume rendering work.
4. Abandon outdated rendering work.
5. Support concurrent rendering capabilities.

**Critical distinction:** Concurrent rendering does not mean React executes JavaScript components simultaneously on multiple threads. React can interrupt and resume rendering work cooperatively.

## **6. Render phase vs Commit phase**

This is one of the most important distinctions.

### **Render phase**

React:

- Executes component functions.
- Processes state updates.
- Calculates the next React element tree.
- Reconciles children.
- Determines which changes need committing.

Example:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  console.log("Render phase");

  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}
```

The component function executes during rendering.

**Important:** Render must be pure. Don't perform API calls, DOM mutations or other side effects directly inside the component body.

### **Commit phase**

React applies the completed work to the host environment.

For React DOM, this can include:

- Inserting DOM nodes.
- Updating DOM properties and text.
- Removing DOM nodes.
- Updating refs.
- Running layout effects.
- Scheduling passive effects.

Example:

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

Simplified sequence:

```plaintext
Component renders
       |
       v
React calculates changes
       |
       v
DOM commit
       |
       v
useLayoutEffect
       |
       v
Browser paint (when scheduled)
       |
       v
useEffect (usually after paint)
```

Note that passive effects are not guaranteed to execute strictly after a paint in every scheduling situation. For example, interaction-triggered effects may run before paint.

## **7. Concurrent rendering and interrupted renders**

Consider a dashboard with:

- A search input.
- 50,000 transaction records.
- Expensive filtering and rendering.

When the user types, the input should remain responsive even if filtering takes significant time.

React provides `useTransition` to mark some updates as non-urgent.

```javascript
function TransactionSearch({ transactions }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSearch(event) {
    const value = event.target.value;

    // Urgent update
    setSearch(value);

    // Non-urgent update
    startTransition(() => {
      setFilter(value);
    });
  }

  const filteredTransactions = transactions.filter((transaction) =>
    transaction.description.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <>
      <input
        value={search}
        onChange={handleSearch}
        placeholder="Search transactions"
      />

      {isPending && <p>Updating results...</p>}

      <TransactionList transactions={filteredTransactions} />
    </>
  );
}
```

Here:

- Input updates are urgent.
- Filter updates are transition updates.
- React can prioritize urgent work.
- Outdated transition rendering can be interrupted and restarted.

For a real 50,000-record dashboard, you should also consider virtualization, indexing, debouncing where appropriate, and moving expensive computations to a Web Worker.

**Interview question:** Does `useTransition` make the filtering computation itself faster?

No. It changes update priority. It does not make expensive JavaScript calculations inherently faster.

## **8. Real-world debugging scenarios**

These are the scenarios I would prepare for a senior React interview.

### **Scenario 1: Child renders even though its props haven't changed**

**Problem:**

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <Child />
    </>
  );
}
```

**Reason:** Parent renders, so React normally renders the child too.

**Solution:** Consider `React.memo` if profiling shows that skipping the child's render is worthwhile.

### **Scenario 2: React.memo doesn't prevent rendering**

```javascript
const Child = React.memo(() => {
  const theme = useContext(ThemeContext);

  return <div>{theme}</div>;
});
```

**Reason:** Context changes can independently trigger the consumer.

**Solution:** Split contexts by update responsibility or move context consumption into a small wrapper component.

### **Scenario 3: useCallback doesn't prevent rendering**

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Clicked");
  }, []);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <Child onClick={handleClick} />
    </>
  );
}
```

**Reason:** `useCallback` stabilizes the function reference, but doesn't memoize `Child`.

<details><summary>Show Solution</summary>


```javascript
const Child = React.memo(function Child({ onClick }) {
  return <button onClick={onClick}>Click</button>;
});
```


</details>

### **Scenario 4: Component renders twice in development**

```javascript
function App() {
  console.log("App rendered");

  return <h1>Hello</h1>;
}
```

You might see multiple render logs in development.

One possible reason is `React.StrictMode`.

Strict Mode intentionally performs additional development checks, including extra component renders, to help expose impure rendering logic.

Don't conclude that production will behave identically.

### **Scenario 5: An effect causes repeated rendering**

```javascript
function User() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser({ name: "John" });
  }, [user]);

  return <p>{user?.name}</p>;
}
```

Problem:

1. Component renders.
2. Effect runs and creates a new object.
3. State changes because the object reference is new.
4. Component renders again.
5. Effect runs again.
6. The cycle continues.

Correct:

```javascript
useEffect(() => {
  setUser({ name: "John" });
}, []);
```

In a real application, fetch the user from an appropriate data source and handle loading, cancellation and errors.

## **9. How to identify unnecessary renders**

Use React Developer Tools.

[Discover practical tips for enhancing React app performance on TV platforms using memoization, CSS techniques and React DevTools.](https://images.openai.com/static-rsc-4/bRO6fP40rXqlVp0yxTrK5rxmEZSgboAczuy7RjgQf7iNMiDghz_tCszISiL9b9xcUiZTAUQpCWKp0VwtFJ_OQDbf93UvvK5olrj6rneL-uYNRn92PrOdH2gaLnbUGv7OAVkagzyhLxNjI_HpMceH8DEQvQMgwo4Qt0AAyQcD_hs?purpose=inline)

**React DevTools Profiler**

Helps identify which components rendered, how long rendering took, and which updates contributed to the work.

Use the Profiler to measure before optimizing.

Recommended debugging process:

1. Open React DevTools.
2. Navigate to the Profiler tab.
3. Start recording.
4. Perform the interaction that causes the slowdown.
5. Stop recording.
6. Inspect the component render flamegraph.
7. Identify expensive components and their update causes.
8. Apply an optimization.
9. Record again and compare.

Don't optimize every render. Rendering is a normal part of React's operation. Focus on unnecessary work that creates measurable performance problems.

## **10. Senior-level interview questions**

| Interview question                                    | What you should explain                            |
| ----------------------------------------------------- | -------------------------------------------------- |
| Does every re-render update the DOM?                  | No, reconciliation may find no host changes.       |
| Does React.memo prevent all renders?                  | No, state and context updates still matter.        |
| Why does a child render when props are unchanged?     | Parent rendering can cause child rendering.        |
| Why does mutating state not work reliably?            | Reference identity can remain unchanged.           |
| What is Fiber?                                        | React's unit-of-work reconciliation architecture.  |
| What are lanes?                                       | Internal priority and update-tracking mechanisms.  |
| Can rendering be interrupted?                         | Concurrent rendering allows interruptible work.    |
| What is the difference between render and commit?     | Calculation versus applying completed changes.     |
| Does useCallback prevent parent rendering?            | No, it stabilizes a function reference.            |
| Does StrictMode cause duplicate production rendering? | Its extra development checks are development-only. |

## **11. Test your understanding**

**React rendering quiz**

0/5 answered

**1. A parent re-renders. Its child is wrapped in React.memo and receives the same primitive props. What happens?**

Child must always render

Child can skip rendering

Entire DOM is recreated

Context is automatically invalidated

**2. What happens when a component updates useRef.current?**

React automatically renders it

React commits immediately

No render is triggered by the ref mutation

All children render

**3. Which phase calculates the next React tree?**

Commit phase

Render phase

Browser paint

Layout phase

**4. Can React interrupt concurrent rendering?**

Yes, rendering work can be paused or abandoned

No, rendering is always atomic from start to finish

Only during DOM mutation

Only when using Redux

**5. A memoized component consumes a Context whose value changes. Will it update?**

No, memo blocks everything

Yes, context changes can trigger it

Only if its parent changes

Only after a page refresh

Check answers

## **Final takeaway**

Remember these five principles:

1. **Render is not DOM update.** React can render without changing the DOM.
2. **Parent rendering can cause child rendering.** `React.memo` can optimize this.
3. **Reference identity matters.** Immutable state updates and stable props help React identify changes.
4. **Context and state updates can bypass memoization.** Memoization is not a universal render blocker.
5. **Fiber enables scheduling and prioritization.** React can interrupt render work and prioritize urgent updates.

The next important topic to master is **React Fiber architecture, reconciliation, lanes, and scheduling** — these explain what happens behind the rendering pipeline at an internal level.

![alt text](../../../Assets/images/How%20React%20Actually%20Re-renders%201.jpeg)
