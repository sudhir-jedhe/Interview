***classComponentLifeCycle.md***

The **component lifecycle** refers to the stages a React class component goes through from birth (mounting) to updates (re-rendering) and finally death (unmounting). React provides built-in lifecycle methods that allow you to run code at specific points during these phases.

---

### The Three Phases of a Component Lifecycle

```
[ Mounting ] ---> [ Updating ] ---> [ Unmounting ]

```

---

## 1. Mounting (The Birth Phase)

This phase occurs when a component is being created and inserted into the DOM for the first time. The methods run in this exact order:

1. **`constructor(props)`**

- **Purpose:** Used for initializing local state and binding event handlers.
- *Note:* Avoid side effects (like data fetching) here.

1. **`static getDerivedStateFromProps(props, state)`**

- **Purpose:** A rare lifecycle method used when state depends directly on changes in props over time. It returns an object to update the state, or `null` to update nothing.

1. **`render()`**

- **Purpose:** **Required.** Examines `this.props` and `this.state` and returns the JSX markup to display. It must be a pure function.

1. **`componentDidMount()`**

- **Purpose:** Runs immediately *after* the component is inserted into the DOM.
- **When to use:** Ideal for making network requests (API calls), setting up subscriptions, or initializing DOM measurements.

---

## 2. Updating (The Growth Phase)

This phase occurs when a component's props or state change, triggering a re-render. The methods run in this order:

1. **`static getDerivedStateFromProps(props, state)`** *(Also runs here before every render when new props are received).*
2. **`shouldComponentUpdate(nextProps, nextState)`**

- **Purpose:** Gives you explicit control over performance. By returning `true` or `false`, you tell React whether the component needs to re-render when props or state change. (Usually handled automatically by `React.PureComponent`).

1. **`render()`**

- **Purpose:** Re-runs to generate the new Virtual DOM tree.

1. **`getSnapshotBeforeUpdate(prevProps, prevState)`**

- **Purpose:** Runs right *before* the changes from the virtual DOM are actually committed to the real DOM. It allows your component to capture some information from the DOM (like scroll position) before it changes. Whatever value this returns is passed as an argument to `componentDidUpdate`.

1. **`componentDidUpdate(prevProps, prevState, snapshot)`**

- **Purpose:** Runs immediately after updates are flushed to the DOM.
- **When to use:** Perfect for performing DOM operations based on updated state/props, or making network requests (provided you guard them with a condition comparing `prevProps` to avoid infinite loops).

---

## 3. Unmounting (The Death Phase)

This phase occurs when a component is being removed from the DOM.

1. **`componentWillUnmount()`**

- **Purpose:** Runs immediately before a component is unmounted and destroyed.
- **When to use:** Essential for cleanup tasks—such as invalidating timers, canceling active network requests, or cleaning up event listeners and subscriptions to prevent memory leaks.

---

### Quick Summary Reference Table

| Lifecycle Method            | Phase               | Runs Every Render?         | Common Use Case                                    |
| --------------------------- | ------------------- | -------------------------- | -------------------------------------------------- |
| **`constructor`**           | Mounting            | Once                       | Initialize state, bind methods.                    |
| **`render`**                | Mounting & Updating | Yes                        | Return JSX markup.                                 |
| **`componentDidMount`**     | Mounting            | Once                       | Fetch data, set up subscriptions.                  |
| **`shouldComponentUpdate`** | Updating            | Yes (on prop/state change) | Performance optimization (prevent re-renders).     |
| **`componentDidUpdate`**    | Updating            | Yes (after re-render)      | Post-update DOM manipulation, conditional fetch.   |
| **`componentWillUnmount`**  | Unmounting          | Once                       | Cleanup timers, cancel requests, remove listeners. |

Here is a complete, working example of a React class component that demonstrates the entire lifecycle—from mounting and updating to unmounting—complete with console logs so you can see when each method fires.

---

### Lifecycle Demo Component

```jsx
import React, { Component } from "react";

class LifecycleDemo extends Component {
  // 1. MOUNTING: Constructor
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    console.log("1. constructor(): Component is being initialized.");
  }

  // 2. MOUNTING & UPDATING: getDerivedStateFromProps
  static getDerivedStateFromProps(props, state) {
    console.log("-> getDerivedStateFromProps(): Synchronizing props to state.");
    return null; // Return null if no state changes from props are needed
  }

  // 3. MOUNTING: componentDidMount
  componentDidMount() {
    console.log(
      "3. componentDidMount(): Component has mounted to the DOM. Perfect for API calls.",
    );

    // Simulating a timer setup
    this.timer = setInterval(() => {
      console.log("⏱️ Timer tick...");
    }, 5000);
  }

  // --- UPDATING PHASE ---

  // 4. UPDATING: shouldComponentUpdate
  shouldComponentUpdate(nextProps, nextState) {
    console.log("4. shouldComponentUpdate(): Deciding whether to re-render.");
    // Return true to allow re-rendering, false to block it
    return true;
  }

  // 5. UPDATING: getSnapshotBeforeUpdate
  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log(
      "5. getSnapshotBeforeUpdate(): Capturing DOM state right before commit.",
    );
    return null;
  }

  // 6. UPDATING: componentDidUpdate
  componentDidUpdate(prevProps, prevState, snapshot) {
    console.log(
      `6. componentDidUpdate(): Component updated! Previous count was ${prevState.count}.`,
    );
  }

  // --- UNMOUNTING PHASE ---

  // 7. UNMOUNTING: componentWillUnmount
  componentWillUnmount() {
    console.log(
      "7. componentWillUnmount(): Cleaning up timers, subscriptions, or listeners.",
    );
    clearInterval(this.timer); // Clear interval to prevent memory leaks
  }

  // --- RENDER METHOD (Required for Mounting & Updating) ---
  render() {
    console.log("2/3. render(): Generating Virtual DOM markup.");

    return (
      <div
        style={{ padding: "20px", border: "2px solid #ccc", margin: "10px" }}
      >
        <h3>Class Component Lifecycle Demo</h3>
        <p>Current Count: {this.state.count}</p>

        {/* Button to trigger the Updating phase */}
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment Count
        </button>
      </div>
    );
  }
}

// Parent component to control mounting and unmounting
export default class AppContainer extends Component {
  state = { showComponent: true };

  render() {
    return (
      <div>
        {/* Button to trigger Mounting and Unmounting */}
        <button
          onClick={() =>
            this.setState({ showComponent: !this.state.showComponent })
          }
        >
          {this.state.showComponent ? "Unmount Component" : "Mount Component"}
        </button>

        {this.state.showComponent && <LifecycleDemo />}
      </div>
    );
  }
}
```

---

### What to Watch for in Your Console

1. **When the component first loads (Mounting):**

- `constructor()` runs.
- `getDerivedStateFromProps()` runs.
- `render()` runs.
- `componentDidMount()` runs.

1. **When you click "Increment Count" (Updating):**

- `getDerivedStateFromProps()` runs.
- `shouldComponentUpdate()` runs (returns `true`).
- `render()` runs.
- `getSnapshotBeforeUpdate()` runs.
- `componentDidUpdate()` runs.

1. **When you click "Unmount Component" (Unmounting):**

- `componentWillUnmount()` runs immediately to clean up the timer and clear the component from the DOM.

Another common real-world use case for React lifecycle management (or functional equivalents using `useEffect`) is **auto-saving drafts or form synchronization**.

---

### Scenario: Auto-Saving a User's Draft

Imagine building a long form, a blog post editor, or a settings page where users type continuously. You want to automatically save their progress to a backend server or `localStorage` every few seconds without forcing them to manually click a "Save" button.

#### How the Lifecycle Applies

1. **Mounting (`componentDidMount` / `useEffect` with `[]`):**

- When the editor opens, you fetch any previously saved draft from an API or local storage to populate the initial state.
- You can also set up a background interval (`setInterval`) or debounced auto-save trigger.

1. **Updating (`componentDidUpdate` / `useEffect` with dependency tracking):**

- Every time the user updates the input text, the component re-renders.
- By tracking the content state, you can trigger a background save operation whenever changes accumulate.

1. **Unmounting (`componentWillUnmount` / `useEffect` cleanup return):**

- When the user navigates away from the page, the cleanup function fires.
- This is vital to clear out timers or pending auto-save intervals, and optionally push one final "flush" save to ensure no last-second keystrokes are lost.

---

[React Class Component Lifecycle Methods: A Deep Dive](https://www.youtube.com/watch?v=w6m9J64xh80)

This video provides a deep dive into React class component lifecycles and practical handling of side effects across different phases.

# **React Class Component Lifecycle – Senior Developer Review**

Your lifecycle notes cover the three main phases correctly: **Mounting, Updating, and Unmounting**.

For a senior React interview, I would make a few important corrections:

1. `getDerivedStateFromProps` does not run only when new props arrive; it runs before every render during mounting and updating.
2. `shouldComponentUpdate` can prevent rendering and the subsequent commit lifecycle methods.
3. `getSnapshotBeforeUpdate` runs after `render()` but immediately before React commits DOM changes.
4. `componentDidUpdate` must use conditional checks before updating state or triggering another API request.
5. React Strict Mode can cause additional lifecycle activity in development.

Let's break these down.

## **1. Complete lifecycle execution order**

**Mounting phase**

1. `constructor(props)`
2. `static getDerivedStateFromProps(props, state)`
3. `render()`
4. `componentDidMount()`

**Updating phase**

1. `static getDerivedStateFromProps(props, state)`
2. `shouldComponentUpdate(nextProps, nextState)`
3. `render()`
4. `getSnapshotBeforeUpdate(prevProps, prevState)`
5. `componentDidUpdate(prevProps, prevState, snapshot)`

**Unmounting phase**

1. `componentWillUnmount()`

Note: `getDerivedStateFromProps` and `shouldComponentUpdate` have special behavior. The latter can stop the normal update path before rendering.

## **2. Important lifecycle corrections**

### **A.&#x20;**`getDerivedStateFromProps`

Your explanation is mostly correct, but this method is often misused.

It is a static method, so it cannot access `this`.

```javascript
static getDerivedStateFromProps(props, state) {
  if (props.userId !== state.previousUserId) {
    return {
      previousUserId: props.userId,
      userData: null,
    };
  }

  return null;
}
```

It runs:

- During initial mounting.
- Before rendering on subsequent updates.

**Senior recommendation:** Avoid copying props into state unless there is a specific synchronization requirement. Prefer deriving values directly from props.

### **B.&#x20;**`shouldComponentUpdate`

This lifecycle method helps avoid unnecessary rendering.

```javascript
shouldComponentUpdate(nextProps, nextState) {
  return nextState.count !== this.state.count;
}
```

If it returns `false`, React skips the normal render and commit lifecycle for that update.

Important:

- It is a performance optimization, not a correctness mechanism.
- `React.PureComponent` provides shallow comparison automatically.
- It does not prevent updates caused by context changes in the same way a props/state comparison might suggest.

### **C.&#x20;**`getSnapshotBeforeUpdate`

This method is particularly useful when you need to capture DOM information before React updates the DOM.

A common example is preserving scroll position in a chat window.

```javascript
getSnapshotBeforeUpdate(prevProps) {
  if (prevProps.messages.length < this.props.messages.length) {
    const list = this.listRef.current;

    if (list.scrollTop === 0) {
      return list.scrollHeight;
    }
  }

  return null;
}
```

Then:

```javascript
componentDidUpdate(prevProps, prevState, snapshot) {
  if (snapshot !== null) {
    const list = this.listRef.current;

    list.scrollTop = list.scrollHeight - snapshot;
  }
}
```

This is useful when older messages are inserted at the top and you want to preserve the user's viewing position.

### **D.&#x20;**`componentDidUpdate`

Your note correctly mentions conditional API calls. Here's a practical example:

```javascript
componentDidUpdate(prevProps) {
  if (prevProps.userId !== this.props.userId) {
    this.fetchUser(this.props.userId);
  }
}
```

Without the condition, calling `setState()` or triggering another update carelessly can create an infinite update loop.

## **3. Problems in your lifecycle demo code**

There are three improvements I would make.

### **Problem 1: State updates should use functional setState**

Your code:

```javascript
<button
  onClick={() =>
    this.setState({ count: this.state.count + 1 })
  }
>
  Increment Count
</button>
```

Better:

```javascript
<button
  onClick={() =>
    this.setState(prevState => ({
      count: prevState.count + 1
    }))
  }
>
  Increment Count
</button>
```

Why?

React can batch state updates. The functional updater uses the latest pending state instead of relying on a potentially stale value.

### **Problem 2: AppContainer should also use functional updates**

Your code:

```javascript
this.setState({
  showComponent: !this.state.showComponent
});
```

Better:

```javascript
this.setState(prevState => ({
  showComponent: !prevState.showComponent
}));
```

### **Problem 3: Understand Strict Mode behavior**

In development, React Strict Mode can intentionally repeat certain lifecycle operations to help detect unsafe side effects.

For example, with a Strict Mode root, you may observe:

```plaintext
constructor
render
componentDidMount
componentWillUnmount
componentDidMount
```

This development-only behavior helps verify that mounting and cleanup logic are safe.

Do not interpret every repeated lifecycle log as a production bug.

## **4. Improved lifecycle demo**

Here is a cleaner version of your example.

```javascript
import React, { Component } from "react";

class LifecycleDemo extends Component {
  state = {
    count: 0
  };

  timer = null;

  constructor(props) {
    super(props);
    console.log("constructor");
  }

  static getDerivedStateFromProps(props, state) {
    console.log("getDerivedStateFromProps");
    return null;
  }

  componentDidMount() {
    console.log("componentDidMount");

    this.timer = setInterval(() => {
      console.log("Timer running...");
    }, 5000);
  }

  shouldComponentUpdate(nextProps, nextState) {
    console.log("shouldComponentUpdate");

    return nextState.count !== this.state.count;
  }

  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log("getSnapshotBeforeUpdate");

    return null;
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    console.log("componentDidUpdate");

    console.log("Previous count:", prevState.count);
    console.log("Current count:", this.state.count);
  }

  componentWillUnmount() {
    console.log("componentWillUnmount");

    clearInterval(this.timer);
  }

  increment = () => {
    this.setState(prevState => ({
      count: prevState.count + 1
    }));
  };

  render() {
    console.log("render");

    return (
      <div>
        <h2>Lifecycle Demo</h2>

        <p>Count: {this.state.count}</p>

        <button onClick={this.increment}>
          Increment
        </button>
      </div>
    );
  }
}

export default LifecycleDemo;
```

The `shouldComponentUpdate` implementation above only compares the count because this demo has no meaningful changing props. In a real component, account for every prop and state value that affects its output.

## **5. Lifecycle methods and their functional component equivalents**

This is one of the most frequently asked React interview questions.

| Class component              | Function component                                                   |
| ---------------------------- | -------------------------------------------------------------------- |
| `constructor()`              | `useState` initial value / initialization logic                      |
| `componentDidMount()`        | `useEffect(() => {}, [])`                                            |
| `componentDidUpdate()`       | `useEffect` with dependencies                                        |
| `componentWillUnmount()`     | `useEffect` cleanup                                                  |
| `getSnapshotBeforeUpdate()`  | No exact direct equivalent; sometimes `useLayoutEffect` with refs    |
| `shouldComponentUpdate()`    | `React.memo`                                                         |
| `getDerivedStateFromProps()` | Usually derive values during render; sometimes state synchronization |
| `componentDidCatch()`        | No built-in function-component equivalent for an error boundary      |

### **Example: componentDidMount equivalent**

Class:

```javascript
componentDidMount() {
  fetchUsers();
}
```

Function:

```javascript
useEffect(() => {
  fetchUsers();
}, []);
```

### **Example: componentDidUpdate equivalent**

Class:

```javascript
componentDidUpdate(prevProps) {
  if (prevProps.userId !== this.props.userId) {
    fetchUser(this.props.userId);
  }
}
```

Function:

```javascript
useEffect(() => {
  fetchUser(userId);
}, [userId]);
```

### **Example: componentWillUnmount equivalent**

Class:

```javascript
componentWillUnmount() {
  clearInterval(this.timer);
}
```

Function:

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    console.log("Running...");
  }, 5000);

  return () => {
    clearInterval(timer);
  };
}, []);
```

**Important:** `useEffect` is not an exact one-to-one replacement for every class lifecycle method. Effects synchronize components with external systems, and their cleanup runs before an effect is re-established and when the component unmounts.

## **6. Real-world scenario: Auto-saving a draft**

Your auto-save example is a good practical use case. However, there is an important production consideration.

Suppose a user types a document and the application automatically saves it after two seconds of inactivity.

A class implementation might look like this:

```javascript
class DraftEditor extends React.Component {
  state = {
    content: ""
  };

  saveTimer = null;

  handleChange = (event) => {
    const content = event.target.value;

    this.setState({ content }, () => {
      clearTimeout(this.saveTimer);

      this.saveTimer = setTimeout(() => {
        this.saveDraft(this.state.content);
      }, 2000);
    });
  };

  saveDraft = async (content) => {
    try {
      await fetch("/api/drafts", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ content })
      });
    } catch (error) {
      console.error("Draft save failed", error);
    }
  };

  componentWillUnmount() {
    clearTimeout(this.saveTimer);
  }

  render() {
    return (
      <textarea
        value={this.state.content}
        onChange={this.handleChange}
      />
    );
  }
}
```

This demonstrates debounced saving, but it has limitations:

- A pending save is discarded when the component unmounts.
- Network requests can finish out of order.
- A failed request needs retry handling.
- Unmounting does not guarantee that the last draft is saved.

For production, I would also consider:

1. Saving drafts locally as the user types.
2. Using request IDs or versions to prevent stale saves overwriting newer content.
3. Keeping save status visible.
4. Implementing retry and reconciliation.
5. Using a backend mechanism that supports version checks.

**Important:** Don't rely on `componentWillUnmount()` to guarantee a final network save. Browser navigation or termination does not guarantee that asynchronous work will complete.

## **7. Deprecated lifecycle methods**

Senior interviews often ask about older lifecycle methods.

| Deprecated method             | Recommended alternative                                                      |
| ----------------------------- | ---------------------------------------------------------------------------- |
| `componentWillMount()`        | `constructor()` for initialization or `componentDidMount()` for side effects |
| `componentWillReceiveProps()` | `getDerivedStateFromProps()` or better state/prop design                     |
| `componentWillUpdate()`       | `getSnapshotBeforeUpdate()` or `componentDidUpdate()` depending on purpose   |

These older methods were marked unsafe because their timing can conflict with modern React rendering behavior.

You may see their renamed versions:

```javascript
UNSAFE_componentWillMount()
UNSAFE_componentWillReceiveProps()
UNSAFE_componentWillUpdate()
```

Avoid using them in new code.

## **8. Senior-level lifecycle interview questions**

These are important real-world scenarios to prepare.

| #   | Interview question                                      | Main concept                       |
| --- | ------------------------------------------------------- | ---------------------------------- |
| 1   | Does componentDidMount run after every render?          | Mounting vs updating               |
| 2   | Does componentDidUpdate run on initial render?          | Lifecycle execution                |
| 3   | What happens if shouldComponentUpdate returns false?    | Render optimization                |
| 4   | Can setState be called inside componentDidUpdate?       | Conditional updates                |
| 5   | Why is getSnapshotBeforeUpdate needed?                  | DOM measurement                    |
| 6   | What happens if an API request completes after unmount? | Async cleanup                      |
| 7   | Why does Strict Mode repeat lifecycle activity?         | Development checks                 |
| 8   | What happens when a component's key changes?            | Unmount and remount                |
| 9   | Where should event listeners be registered?             | Mounting and cleanup               |
| 10  | Difference between useEffect and useLayoutEffect?       | Post-commit effects and DOM timing |
| 11  | How do you prevent duplicate API calls?                 | Idempotency and effect design      |
| 12  | How do error boundaries work?                           | Error handling lifecycle           |

## **9. Important scenario: What happens when a component's key changes?**

Consider:

```javascript
<UserProfile key={userId} userId={userId} />
```

When `userId` changes, React treats this as a different component identity.

The old component is unmounted, and a new component is mounted.

Conceptually:

```plaintext
Old UserProfile
      |
      v
componentWillUnmount()
      |
      v
New UserProfile
      |
      v
constructor()
      |
      v
render()
      |
      v
componentDidMount()
```

This is useful when you intentionally want to reset component-local state, but changing keys unnecessarily can cause lost state and repeated API requests.

## **10. Final interview answer**

**Question: Explain the React class component lifecycle.**

"The React class component lifecycle consists of three main phases: mounting, updating, and unmounting.

During mounting, React calls the constructor, getDerivedStateFromProps, render, and componentDidMount.

During updating, React calls getDerivedStateFromProps, shouldComponentUpdate, render, getSnapshotBeforeUpdate, and componentDidUpdate, subject to the update path and optimization decisions.

During unmounting, componentWillUnmount runs so we can clean up timers, event listeners, subscriptions, and other external resources.

For API calls, I generally use componentDidMount for initial fetching and componentDidUpdate for conditional fetching when relevant props change. I use componentWillUnmount for cleanup.

In modern React, function components and Hooks are preferred for new development, but understanding class lifecycle methods is important for maintaining existing applications and debugging their behavior."

**My recommendation:** Pay special attention to `componentDidUpdate`, `getSnapshotBeforeUpdate`, `shouldComponentUpdate`, and `componentWillUnmount`. These four methods frequently appear in senior-level scenario-based interviews.
